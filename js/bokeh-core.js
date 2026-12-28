/* Direct finite emitter → existing optical engine → sensor. No image-space lens effects. */
(function(root){
'use strict';
const clone=x=>JSON.parse(JSON.stringify(x));
function validate(c){
 for(const [key,min,max]of [['width',16,6000],['height',16,6000],['samples',16,16777216],['workers',1,8],['seed',0,4294967295]])if(!Number.isInteger(c[key])||c[key]<min||c[key]>max)throw Error('Invalid '+key);
 for(const key of ['focusDistance','wavelength'])if(!(Number.isFinite(c[key])&&c[key]>0))throw Error('Invalid '+key);
 if(!Number.isFinite(c.sensorOffset)||!['current','paraxial','best','manual'].includes(c.focusMode)||!['none','bare'].includes(c.transmission))throw Error('Invalid focus/transmission');
 if(!c.sensor||![c.sensor.width,c.sensor.height].every(v=>Number.isFinite(v)&&v>0&&v<=1000))throw Error('Invalid sensor');
 if(!Array.isArray(c.sources)||!c.sources.length||c.sources.length>3000)throw Error('Use 1–3000 sources');
 for(const s of c.sources)if(![s.x,s.y,s.distance,s.diameter,s.intensity].every(Number.isFinite)||s.distance<=0||s.diameter<0||s.intensity<0)throw Error('Invalid physical emitter');
 return c;
}
// Two plano-cylindrical elements. Only X has power. Distances are measured
// from the front vertex. Tune separation so both meridians share a conjugate.
const stockPairs={
 wide:['LK1431L1-A','LJ1629L2-A'],
 long:['LK1419L1-A','LJ1996L1-A'],
 medium:['LK1743L1-A','LJ1629L2-A'],
 mild:['LK1431L1-A','LJ1567L2-A'],
 compact:['LK1743L1-A','LJ1653L2-A']
};
function stockAdapter(E,lens,c,unit){
 const ids=stockPairs[c.stockPair];
 if(!ids||lens.zoom?.n>1)throw Error('Select one catalog pair and one lens configuration');
 const [neg,pos]=ids.map(id=>root.LL_FRONT_STOCK[id]);
 const glass=E.parseGlass(neg.glass),n=E.glassIndex(glass,c.wavelength,lens);
 if(!(n>1))throw Error('N-BK7 catalogue required');
 // Flat entrance, concave exit, then flat entrance and convex exit.
 const F=-neg.R/(n-1),G=pos.R/(n-1),D=c.focusDistance+neg.T/n,V=D*F/(D+F);
 const d=(Math.sqrt((D-V)**2+4*G*(D-V))-D-V)/2;
 const gap=d-pos.T/n;
 const sag=(p,x)=>x*x/(Math.abs(p.R)+Math.sqrt(p.R*p.R-x*x));
 const edge=neg.H/2;
 if(!(gap>sag(neg,edge)+.5))throw Error('Insufficient cylinder clearance. Increase focus distance.');
 const face=(p,r,t,inside)=>({label:p.sku,r:0,k:0,sto:false,rex:.45*p.H/unit,rey:.45*p.L/unit,
  cylinderX:r/unit,t:t/unit,glass:inside?glass:{kind:'air',name:''}});
 lens.surfaces.splice(1,0,face(neg,0,neg.T,true),face(neg,-neg.R,gap,false),face(pos,0,pos.T,true),face(pos,-pos.R,12,false));
 const ratio=G/F;
 lens.title=(lens.title||'Lens')+' · '+ids.join(' + ');
 return {ratio,gap,focusRatio:(1+d/V)/(1+d/D),parts:[neg,pos]};
}
function frontAdapter(E,lens,c,unit){
 if(c.stockPair)return stockAdapter(E,lens,c,unit);
 const m=c.frontSqueeze??1;
 if(m===1)return null;
 if(![1.33,1.5,1.8,2].includes(m)||lens.zoom?.n>1)throw Error('Choose a supported front ratio and a single configuration');
 const glass=E.parseGlass('N-BK7'),n=E.glassIndex(glass,c.wavelength,lens);
 if(!(n>1))throw Error('N-BK7 catalogue required');
 const F=240,D=c.focusDistance,T=7,R=36;
 // The negative cylinder creates a virtual object at distance V.
 // Solve 1/(V+d) - 1/(mF) = 1/(D+d) for reduced spacing d.
 const V=D*F/(D+F),d=(Math.sqrt((D-V)**2+4*m*F*(D-V))-D-V)/2;
 const gap=d-T/n;
 if(!(gap>1))throw Error('Increase focus distance for this front adapter');
 function element(f,air,label){
  const base={r:0,k:0,sto:false,cir:R/unit,zsd:R/unit};
  return [{...base,label,t:T/unit,glass,ff:{type:'XYP',R:R/unit,c:{4:R*R/(2*f*(n-1)*unit)}}},
          {...base,t:air/unit,glass:{kind:'air',name:''}}];
 }
 lens.surfaces.splice(1,0,...element(-F,gap,'Front negative X'),...element(m*F,12,'Front positive X'));
 lens.title=(lens.title||'Lens')+' · '+m+'× front';
 return {ratio:m,gap,focusRatio:(1+d/V)/(1+d/D)};
}
function prepare(E,raw,c){
 validate(c);const lens=clone(raw),A=root.AccurateLensApertures,locked=A.lock(E,lens,c.zoom||0),unit={M:1,C:10,I:25.4}[lens.dim]||1;
 // Freeze BEFORE changing conjugates. Explicit stop adjustment is isolated to the copy.
 if(c.fNumber!==null&&c.fNumber!==undefined)root.AccurateLensFocus.setAperture(E,lens,c.fNumber,c.zoom||0);
 lens.wl=[c.wavelength];lens.wt=[1];lens.ref=0;lens.fieldType='OB';lens.fields=[{x:0,y:0,wt:1,vux:0,vlx:0,vuy:0,vly:0}];lens.surfaces[0].t=c.focusDistance/unit;
 const adapter=frontAdapter(E,lens,c,unit);
 let S=E.buildSystem(lens,{zoom:c.zoom||0});if(S.errors.length)throw Error(S.errors.join('; '));
 if(S.rel||S.refl.some(Boolean)||S.dif?.some(Boolean)||S.asp.some((a,i)=>a&&a.ff&&!(adapter&&(i===1||i===3))))throw Error('Bokeh v1 supports centered refractive systems; transformed/reflective/diffractive/freeform systems require separate validation');
 if(Math.abs(S.n[0][0]-1)>1e-8||Math.abs(S.n[S.N-1][0]-1)>1e-8)throw Error('Air object and image media required by this radiometric implementation');
 if(c.focusMode==='paraxial'||c.focusMode==='best'){
  if(adapter){
   // The engine's scalar ABCD approximation collapses XY freeforms.
   const D=lens.surfaces[0].t,a=.01/unit/D;
   const ray=E.traceRay(S,0,0,0,-D,0,Math.sin(a),Math.cos(a),0,{clip:true});
   const t=lens.surfaces.at(-2).t-ray.y*ray.N/ray.M;
   if(!ray.ok||!Number.isFinite(t)||t<=0)throw Error('No real front-adapter focus at this distance');
   lens.surfaces.at(-2).t=t;
  }else lens.surfaces.at(-2).t=S.par.imgDist;
 }
 S=E.buildSystem(lens,{zoom:c.zoom||0});
 if(c.focusMode==='best'){
  let best=null;const span=Math.max(.2,Math.min(10,Math.abs(S.par.imgDist)*.04));
  for(let i=0;i<33;i++){const offset=-span/2+span*i/32,spot=E.spot(S,0,{nrd:12,defocus:offset});if(spot.ok&&(!best||spot.rms<best.rms))best={offset,rms:spot.rms,index:i};}
  if(!best||best.index===0||best.index===32)throw Error('Best-focus search has no interior minimum; use paraxial/manual or focus sweep');
  lens.surfaces.at(-2).t+=best.offset;S=E.buildSystem(lens,{zoom:c.zoom||0});
 }
 const probe=E.traceRay(S,0,0,0,-lens.surfaces[0].t,0,0,1,0,{clip:true,absorb:!!c.absorb,physicalTransmission:c.transmission});
 if(c.absorb&&S.noAbs?.length)throw Error('Missing absorption data: '+S.noAbs.join(', '));
 const warnings=[...(S.warnings||[]),...(S.approx||[]).map(v=>'Approximate glass: '+v.glass)];if(locked.changed)warnings.push(locked.changed+' Auto openings frozen from loaded fields in the render snapshot; estimated, not measured.');
 if(adapter)warnings.push(`Experimental front · ${adapter.ratio}× nominal · ${adapter.focusRatio.toFixed(3)}× paraxial at focus · ${adapter.gap.toFixed(2)} mm air gap. Surface numbers include four adapter faces.`);
 if(adapter?.parts)warnings.push(adapter.parts.map(p=>p.sku).join(' + ')+'. Rectangular clear apertures assumed at 90% of height and length. Rear air gap 12 mm. Coatings not modeled.');
 if(raw.ca==='NO')warnings.push('Physical aperture clipping explicitly enabled in render snapshot (loaded analysis CA was NO).');
 if(c.transmission==='bare')warnings.push('Scalar unpolarized bare-interface Fresnel approximation; no coating or invented cement layer.');
 const radius=S.ap[1]?.r||Math.hypot(S.ap[1]?.rex||0,S.ap[1]?.rey||0)||S.semiDia[1];
 const sag=E.sag(S,1,radius,0),bound=1.2*(radius+Math.abs(Number.isFinite(sag)?sag:0));
 if(!(bound>0&&Number.isFinite(bound)))throw Error('Invalid front-surface proposal bound');
 for(const source of c.sources)if(source.distance/unit<=bound+source.diameter/unit)throw Error('Emitter is too close to/intersects the lens proposal region');
 return {S,lens,adapter,unit,bound,warnings,sensorZ:S.zpos[S.N]+c.sensorOffset/unit,probe};
}
// Known solid-angle PDF: 95% lens cone + 5% forward hemisphere. Hemisphere gives full support.
function direction(origin,bound,u,v){
 const D=Math.hypot(...origin),axis=origin.map(a=>-a/D),cosMax=D>bound?Math.sqrt(Math.max(0,1-(bound/D)**2)):0,solid=2*Math.PI*(1-cosMax),mix=.95;let d;
 if(u<mix){const z=1-u/mix*(1-cosMax),r=Math.sqrt(Math.max(0,1-z*z)),phi=2*Math.PI*v,a=Math.abs(axis[2])<.9?[0,0,1]:[0,1,0],cross=[a[1]*axis[2]-a[2]*axis[1],a[2]*axis[0]-a[0]*axis[2],a[0]*axis[1]-a[1]*axis[0]],length=Math.hypot(...cross),b=cross.map(x=>x/length),cc=[axis[1]*b[2]-axis[2]*b[1],axis[2]*b[0]-axis[0]*b[2],axis[0]*b[1]-axis[1]*b[0]];d=axis.map((x,i)=>x*z+r*(b[i]*Math.cos(phi)+cc[i]*Math.sin(phi)));}
 else{const z=(u-mix)/(1-mix),r=Math.sqrt(Math.max(0,1-z*z)),phi=2*Math.PI*v;d=[r*Math.cos(phi),r*Math.sin(phi),z];}
 const dot=d.reduce((s,x,i)=>s+x*axis[i],0),pdf=(d[2]>=0?(1-mix)/(2*Math.PI):0)+(dot>=cosMax-1e-12?mix/solid:0);
 return {d,pdf};
}
function sourceSample(source,q,unit){const r=Math.sqrt(q[0])*source.diameter/2/unit,a=2*Math.PI*q[1];return [source.x/unit+r*Math.cos(a),source.y/unit+r*Math.sin(a),-source.distance/unit];}
function trace(E,prepared,c,source,index){
 const q=root.AccurateLensRenderCore.sample(source.id,index,c.seed),origin=sourceSample(source,q,prepared.unit),proposal=direction(origin,prepared.bound,q[2],q[3]),r=E.traceRay(prepared.S,0,...origin,...proposal.d,0,{clip:true,aim:true,defocus:c.sensorOffset/prepared.unit,physicalTransmission:c.transmission,absorb:!!c.absorb});
 // Total per-emitter radiant intensity is held constant when diameter changes; disk samples average spatial emission.
 return {r,origin,d:proposal.d,weight:r.ok?source.intensity*r.transmission/proposal.pdf:0,pupil:[origin[0]-origin[2]*proposal.d[0]/proposal.d[2],origin[1]-origin[2]*proposal.d[1]/proposal.d[2]]};
}
function batch(E,P,c,sourceId,start,count){
 const source=c.sources[sourceId],pixels=[],weights=[],stats={attempted:count,accepted:0,inside:0,miss:0,tir:0,clip:{},energy:0,selected:sourceId===c.selected},pupil=[];
 for(let i=start;i<start+count;i++){
  const hit=trace(E,P,c,source,i),r=hit.r;
  if(stats.selected&&i<4096)pupil.push([hit.pupil[0]*P.unit,hit.pupil[1]*P.unit,r.ok?1:0,r.k||0]);
  if(!r.ok){if(r.why==='clip')stats.clip[r.k]=(stats.clip[r.k]||0)+1;else stats[r.why]=(stats[r.why]||0)+1;continue;}
  stats.accepted++;const x=r.x*P.unit,y=r.y*P.unit,px=(x/c.sensor.width+.5)*c.width,py=(.5-y/c.sensor.height)*c.height;
  if(px<0||py<0||px>=c.width||py>=c.height)continue;
  stats.inside++;stats.energy+=hit.weight;
  // Box detector pixels integrate incident power without added blur or per-source normalization.
  pixels.push(Math.floor(py)*c.width+Math.floor(px));weights.push(hit.weight);
 }
 return {sourceId,start,count,pixels:Uint32Array.from(pixels),weights:Float64Array.from(weights),stats,pupil};
}
function deposit(sum,sourceSum,result){for(let i=0;i<result.pixels.length;i++){sum[result.pixels[i]]+=result.weights[i];if(result.stats.selected&&sourceSum)sourceSum[result.pixels[i]]+=result.weights[i];}}
function values(sum,attemptsPerSource,pixelArea){return Float64Array.from(sum,x=>x/attemptsPerSource/pixelArea);}
// Thin-lens paraxial reference only, never used to generate the rendered rays.
function thinDiameter(f,pupil,focus,source){const image=s=>1/(1/f-1/s);return Math.abs(pupil*(1-image(focus)/image(source)));}
const api={frontAdapter,stockPairs,validate,prepare,direction,sourceSample,trace,batch,deposit,values,thinDiameter,clone};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensBokehCore=api;
})(typeof self!=='undefined'?self:globalThis);
