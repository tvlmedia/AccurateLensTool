'use strict';
// A numerical density estimate of the traced flux, not optical diffusion/scatter.
// Each source cell distributes only its own power; edge kernels are normalized.
function axis(values,width,height,sigma,horizontal){
 if(!(sigma>0))return Float64Array.from(values);
 const radius=Math.ceil(3*sigma),weights=Array.from({length:radius*2+1},(_,i)=>Math.exp(-.5*((i-radius)/sigma)**2)),out=new Float64Array(values.length),length=horizontal?width:height;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const power=values[y*width+x];if(!power)continue;const at=horizontal?x:y,lo=Math.max(-radius,-at),hi=Math.min(radius,length-1-at);let norm=0;
  for(let d=lo;d<=hi;d++)norm+=weights[d+radius];
  for(let d=lo;d<=hi;d++)out[(horizontal?y:y+d)*width+(horizontal?x+d:x)]+=power*weights[d+radius]/norm;
 }
 return out;
}
function bandwidth(response,quality,sensor,width,height){
 const cov=response?.directMoments?.covarianceMm2,n=quality?.effectiveOpticalSamples;
 if(!cov||!(n>0))return 0;
 const variance=.5*(cov[0][0]/(sensor.width/width)**2+cov[1][1]/(sensor.height/height)**2);
 if(variance<.0625)return 0; // Unresolved point: do not invent a broad ghost.
 return Math.min(2.5,Math.max(.65,.75*Math.sqrt(variance)*Math.pow(n,-1/6)));
}
function reconstruct(values,width,height,sigma){return axis(axis(values,width,height,sigma,true),width,height,sigma,false);}
module.exports={reconstruct,bandwidth};
