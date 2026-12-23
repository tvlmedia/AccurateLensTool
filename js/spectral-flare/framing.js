'use strict';
const D=require('../optical-dna/data'),T=require('./transport'),Aim=require('../optical-dna/aiming');
const cache=new Map();
function contains(polygon,point){
 let inside=false;
 for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
  const a=polygon[j],b=polygon[i],cross=(point[0]-a[0])*(b[1]-a[1])-(point[1]-a[1])*(b[0]-a[0]);
  if(Math.abs(cross)<1e-8&&point[0]>=Math.min(a[0],b[0])-1e-8&&point[0]<=Math.max(a[0],b[0])+1e-8&&point[1]>=Math.min(a[1],b[1])-1e-8&&point[1]<=Math.max(a[1],b[1])+1e-8)return true;
  if((a[1]>point[1])!==(b[1]>point[1])&&point[0]<(b[0]-a[0])*(point[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;
 }
 return inside;
}
function frame(lens,c){
 const key=D.hash({lens:D.snapshot(lens).hash,sensor:c.sensor,focus:c.focus,stop:c.physicalStopRadiusMm,kind:c.source.kind,distance:c.source.distanceMm??null,wavelengths:c.wavelengthsNm});
 if(cache.has(key))return D.clone(cache.get(key));
 const rt=T.prepare(lens,c),copy=D.clone(rt.S.lens),nodes=[];
 for(let side=0;side<4;side++)for(let i=0;i<8;i++){const t=i/8;nodes.push(side===0?[-1+2*t,-1]:side===1?[1,-1+2*t]:side===2?[1-2*t,1]:[-1,1-2*t]);}
 copy.fieldType='RI';copy.fields=nodes.map(([x,y])=>({x:x*c.sensor.width/(2*rt.u),y:y*c.sensor.height/(2*rt.u),wt:1,vux:0,vlx:0,vuy:0,vly:0}));
 if(c.source.kind==='finite')copy.surfaces[0].t=c.source.distanceMm/rt.u;
 const S=rt.E.buildSystem(copy),boundary=[],residuals=[];let failed=0;
 for(let i=0;i<nodes.length;i++){
  try{const aimed=Aim.source(rt.E,S,i,{axisymmetric:true,unit:rt.u,toleranceMm:1e-7}),a=aimed.start;
   if(!a||aimed.diagnostics.finalResidualMm>1e-7){failed++;continue;}
   boundary.push(c.source.kind==='finite'?[Math.atan2(-a[0],S.t0),Math.atan2(-a[1],S.t0)].map(v=>v*180/Math.PI):[Math.atan2(a[3],a[5]),Math.atan2(a[4],a[5])].map(v=>v*180/Math.PI));
   residuals.push(aimed.diagnostics.finalResidualMm);
  }catch(_){failed++;}
 }
 let method='real-chief-sensor-boundary',note='Sensor boundary from unclipped chief rays. Vignetting and emitter extent are separate.';
 if(failed){const f=Math.abs(rt.S.par.efl*rt.u);if(!(Number.isFinite(f)&&f>0))return {available:false,reason:'Camera boundary could not be resolved'};const x=Math.atan(c.sensor.width/(2*f))*180/Math.PI,y=Math.atan(c.sensor.height/(2*f))*180/Math.PI;boundary.splice(0,boundary.length,[-x,-y],[x,-y],[x,y],[-x,y]);method='approximate-rectilinear';note='Approximate rectilinear field from focal length and sensor; chief boundary was not fully resolved.';}
 const body={available:true,method,boundaryDeg:boundary,sensor:c.sensor,sourceKind:c.source.kind,maxResidualMm:residuals.length?Math.max(...residuals):null,failedChiefNodes:failed,note};
 if(cache.size>=8)cache.delete(cache.keys().next().value);cache.set(key,D.clone(body));return body;
}
module.exports={frame,contains};
