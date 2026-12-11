/* Explicit aperture design operations. Existing engine remains the clipping authority. */
(function(root){
'use strict';
const fixed=s=>!!((s.cir>0)||(s.rex>0&&s.rey>0));
function build(E,lens,zoom=0){const S=E.buildSystem(lens,{zoom});if(S.errors.length)throw Error(S.errors.join('; '));return S;}
function editable(lens){if(lens.zoom?.n>1)throw Error('Lock/apply requires a single configuration. Existing imported zoom apertures are preserved; edit their configuration explicitly.');}
function state(lens){const surfaces=lens.surfaces.slice(1,-1);return {mode:surfaces.every(fixed)?'fixed':'auto',fixed:surfaces.filter(fixed).length,total:surfaces.length};}
function lock(E,lens,zoom=0){editable(lens);const S=build(E,lens,zoom),changes=[];
 for(let k=1;k<S.N;k++)if(!fixed(lens.surfaces[k])){
  const radius=S.ap[k]?.r||S.semiDia[k];if(!(radius>0)||!Number.isFinite(radius))throw Error(`S${k}: aperture estimate incomplete; nothing locked`);changes.push([k,radius]);
 }
 for(const [k,radius] of changes){lens.surfaces[k].cir=radius;lens.surfaces[k].apertureLockSource='auto';}
 if(lens.ca==='NO')lens.ca='YES';return {changed:changes.length};
}
// Freeze the current lens before replacing the field bundle, never infer from the new sensor.
function withSensorFields(E,lens,fields,zoom=0){
 const copy=JSON.parse(JSON.stringify(lens));lock(E,copy,zoom);
 copy.fieldType='IM';copy.fields=JSON.parse(JSON.stringify(fields));return copy;
}
function unlock(lens){let changed=0;
 for(const s of lens.surfaces.slice(1,-1))if(s.apertureLockSource==='auto'&&!s.sto){delete s.cir;delete s.apertureLockSource;changed++;}
 return {changed};
}
function auto(lens,k){editable(lens);if(k<1||k>=lens.surfaces.length-1)throw Error('Invalid surface');
 const s=lens.surfaces[k];for(const key of ['cir','rex','rey','ell','apertureLockSource'])delete s[key];
}
function fix(E,lens,k,zoom=0){editable(lens);if(fixed(lens.surfaces[k]))return;const S=build(E,lens,zoom),r=S.ap[k]?.r||S.semiDia[k];if(!(r>0))throw Error('No complete aperture estimate');lens.surfaces[k].cir=r;lens.surfaces[k].apertureLockSource='auto';}
function required(E,lens,{zoom=0,margin=0,rings=6,angles=48}={}){
 if(!Number.isFinite(margin)||margin<0||margin>100)throw Error('Margin must be 0–100%');
 const base=build(E,lens,zoom),S={...base,cache:{},ap:base.ap.map((a,k)=>k===base.stop?a:null)},rows=Array.from({length:base.N-1},(_,i)=>({k:i+1,r:0,x:0,y:0,samples:0,complete:true}));
 let failures=0,stopRejected=0,attempted=0,passed=0;const points=[[0,0]];
 for(let r=1;r<=rings;r++)for(let a=0;a<angles;a++){const theta=2*Math.PI*a/angles;points.push([r/rings*Math.cos(theta),r/rings*Math.sin(theta)]);}
 for(let f=0;f<S.fieldDefs.length;f++)for(let w=0;w<S.nw;w++){
  if(!(S.wt[w]>0))continue;
  const field=E.fieldState(S,f,w);if(!field){failures++;for(const row of rows)row.complete=false;continue;}let bundle=0;
  for(const [u,v] of points){attempted++;const heights=[],ray=E.tracePupil(S,field,u,v,{clip:true,heights});
   if(!ray.ok&&ray.why==='clip'&&ray.k===S.stop){stopRejected++;continue;}
   if(!ray.ok){failures++;for(const row of rows)row.complete=false;}
   if(ray.ok){passed++;bundle++;}
   for(const row of rows){const h=heights[row.k];if(!h)continue;const ap=base.ap[row.k],x=Math.abs(h[0]-(ap?.adx||0)),y=Math.abs(h[1]-(ap?.ady||0));row.r=Math.max(row.r,Math.hypot(x,y));row.x=Math.max(row.x,x);row.y=Math.max(row.y,y);row.samples++;}
  }
  if(!bundle){failures++;for(const row of rows)row.complete=false;}
 }
 const factor=1+margin/100;
 for(const row of rows){const s=lens.surfaces[row.k];row.fixed=fixed(s);row.shape=s.rex&&s.rey?(s.ell?'ellipse':'rectangle'):'circle';row.current=s.rex&&s.rey?s.rey:s.cir||null;row.required=row.r*factor;row.requiredX=row.x*factor;row.requiredY=row.y*factor;row.complete=row.complete&&row.samples>0;
  row.sufficient=!row.complete||!row.fixed?null:s.rex&&s.rey?(s.ell?row.required/Math.min(s.rex,s.rey)<=1+1e-9:row.requiredX<=s.rex+1e-9&&row.requiredY<=s.rey+1e-9):row.required<=s.cir+1e-9;
  // Ellipse sufficiency is conservative using its inscribed circle, never an optimistic bounding rectangle.
  row.difference=row.current!==null?row.required-row.current:null;row.percent=row.current>0?100*row.difference/row.current:null;
 }
 const outlines=rows.filter(r=>r.complete).map(row=>{const frame=base.frames[row.k],ap=base.ap[row.k],cy=ap?.ady||0;const pts=[];for(let j=0;j<=40;j++){const y=cy-row.required+2*row.required*j/40,z=E.sag(base,row.k,0,y);if(!Number.isFinite(z))continue;pts.push([frame.R[4]*y+frame.R[5]*z+frame.O[1],frame.R[7]*y+frame.R[8]*z+frame.O[2]]);}return {k:row.k,pts};});
 return {rows,outlines,attempted,passed,failures,stopRejected,complete:failures===0&&rows.every(r=>r.complete),margin,unitMM:base.unitMM,stop:base.stop,method:`sampled ${points.length} pupil points per field and wavelength; not a continuous coverage guarantee`};
}
function apply(lens,result){editable(lens);if(!result.complete)throw Error('Incomplete aperture estimate cannot be applied');
 for(const row of result.rows){if(row.k===result.stop)continue;const s=lens.surfaces[row.k];if(s.rex&&s.rey){const factor=Math.max(row.requiredX/s.rex,row.requiredY/s.rey,s.ell?row.required/Math.min(s.rex,s.rey):0);s.rex*=factor;s.rey*=factor;}else s.cir=row.required;delete s.apertureLockSource;}
 if(lens.ca==='NO')lens.ca='YES';
}
function setPupil(E,lens,value,zoom=0){
 if(!Number.isFinite(value)||value<=0)throw Error('Invalid aperture value');
 const copy=JSON.parse(JSON.stringify(lens));copy.pupil.value=value;const S=E.buildSystem(copy,{zoom,firstOrderOnly:true});if(S.errors.length)throw Error(S.errors.join('; '));
 const stop=lens.surfaces[S.stop];if(fixed(stop)){editable(lens);const r=Math.abs(S.par.marg.y[S.stop]);if(!(r>0))throw Error('Cannot set physical stop');if(stop.rex&&stop.rey){const f=r/stop.rey;stop.rex*=f;stop.rey*=f;}else stop.cir=r;delete stop.apertureLockSource;}
 lens.pupil.value=value;
}
const api={withSensorFields,setPupil,fixed,state,lock,unlock,auto,fix,required,apply};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensApertures=api;
})(typeof window!=='undefined'?window:globalThis);
