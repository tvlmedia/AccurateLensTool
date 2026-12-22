/* One-dimensional sensor-plane focus search; no lens group motion. */
(function(root){
'use strict';
async function scan(engine,lens,{distanceMm,zoom=0,centerMm=0,rangeMm=2,steps=25,refine=false,onSample=()=>{},cancelled=()=>false}={}){
 if(!Number.isFinite(distanceMm)||distanceMm<=0||!Number.isFinite(centerMm)||!Number.isFinite(rangeMm)||rangeMm<=0||!Number.isInteger(steps)||steps<3||steps>101)throw Error('Invalid focus sweep settings');
 const copy=JSON.parse(JSON.stringify(lens)),scale={M:1,C:10,I:25.4}[copy.dim]||1;copy.surfaces[0].t=distanceMm/scale;copy.fieldType='OB';copy.fields=[{x:0,y:0,wt:1,vux:0,vlx:0,vuy:0,vly:0}];
 const S=engine.buildSystem(copy,{zoom});if(S.errors.length)throw Error(S.errors.join('; '));
 const rows=[];for(let i=0;i<steps;i++){
  if(cancelled())return {cancelled:true,rows};
  const offsetMm=centerMm-rangeMm/2+i*rangeMm/(steps-1),spot=engine.spot(S,0,{nrd:16,defocus:offsetMm/scale});
  if(spot.ok&&Number.isFinite(spot.rms)){const row={offsetMm,rmsMm:spot.rms*scale};rows.push(row);onSample(row);}
  await new Promise(resolve=>setTimeout(resolve,0));
 }
 if(!rows.length)throw Error('No valid on-axis spots');
 let best=rows.reduce((a,b)=>a.rmsMm<b.rmsMm?a:b);
 const boundary=best===rows[0]||best===rows[rows.length-1];
 if(refine&&!boundary){const center=best.offsetMm,step=rangeMm/(steps-1),refined=[];
  for(let i=0;i<17;i++){
   if(cancelled())return {cancelled:true,rows};
   const offsetMm=center-step+2*step*i/16,spot=engine.spot(S,0,{nrd:24,defocus:offsetMm/scale});
   if(spot.ok&&Number.isFinite(spot.rms)){const row={offsetMm,rmsMm:spot.rms*scale};rows.push(row);refined.push(row);onSample(row);}
   await new Promise(resolve=>setTimeout(resolve,0));
  }
  // Compare only the refined samples, all with the same pupil sampling density.
  if(refined.length)best=refined.reduce((a,b)=>a.rmsMm<b.rmsMm?a:b);
 }
 return {rows,best,boundary,criterion:'minimum sampled polychromatic on-axis geometric RMS spot'};
}
function setAperture(engine,lens,value,zoom=0){
 if(!Number.isFinite(value)||value<=0)throw Error('Invalid f-number');
 const copy=JSON.parse(JSON.stringify(lens));copy.pupil={type:'FNO',value};
 const S=engine.buildSystem(copy,{zoom,firstOrderOnly:true});if(S.errors.length)throw Error(S.errors.join('; '));
 if(lens.zoom&&lens.zoom.n>1)throw Error('Explicit aperture changes across zoom configurations are not implemented');
 const index=S.stop,radius=Math.abs(S.par.marg.y[index]);if(!(radius>0)||!Number.isFinite(radius))throw Error('Cannot determine physical stop radius');
 const stop=lens.surfaces[index];
 lens.pupil={type:'FNO',value};
 if(stop.rex&&stop.rey){const factor=radius/stop.rey;stop.rex*=factor;stop.rey*=factor;}else stop.cir=radius;
 return radius;
}
const api={scan,setAperture};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensFocus=api;
})(typeof window!=='undefined'?window:globalThis);
