/* Relative radiometry and deterministic sampling. */
(function(root){
'use strict';
const resolutions={draft:[480,320],preview:[960,640],fullhd:[1920,1280],high:[1920,1280],ultra:[3840,2560],reference:[6000,4000],chart:[6000,4000]};
function settings(value){
 const r={...value};if(!r.geometry&&resolutions[r.resolution]) [r.width,r.height]=resolutions[r.resolution];
 for(const [key,max] of [['width',6000],['height',12000],['samples',65536]])if(!Number.isInteger(r[key])||r[key]<1||r[key]>max)throw Error(`Invalid ${key}`);
 if(!['monochromatic','rgb','spectral','high'].includes(r.spectral))throw Error('Invalid spectral mode');
 if(!['physical','center','auto'].includes(r.exposure))throw Error('Invalid exposure mode');
 if(!Number.isInteger(r.seed)||r.seed<0||r.seed>4294967295)throw Error('Invalid seed');
 return r;
}
function hash(v){v=Math.imul(v^(v>>>16),0x7feb352d);v=Math.imul(v^(v>>>15),0x846ca68b);return (v^(v>>>16))>>>0;}
function radical(index,base){let result=0,factor=1/base;while(index){result+=(index%base)*factor;index=Math.floor(index/base);factor/=base;}return result;}
// Cranley-Patterson shifted Halton sequence; sample IDs never depend on tile order.
function sample(pixel,index,seed){return [2,3,5,7].map((base,d)=>(radical(index+1,base)+hash((pixel^seed^Math.imul(d+1,0x9e3779b9))>>>0)/4294967296)%1);}
function hemisphere(u,v){const r=Math.sqrt(u),phi=2*Math.PI*v,cosine=Math.sqrt(1-u);return {direction:[r*Math.cos(phi),r*Math.sin(phi),-cosine],pdf:cosine/Math.PI,cosine};}
function contribution({blocked=false,radiance=1,transmission=1,cosine,pdf,nSensor=1,nObject=1}){
 if(blocked)return 0;
 if(![radiance,transmission,cosine,pdf,nSensor,nObject].every(Number.isFinite)||radiance<0||transmission<0||transmission>1||cosine<0||cosine>1||pdf<=0||nSensor<=0||nObject<=0)throw Error('Invalid radiometric sample');
 return radiance*transmission*(nSensor/nObject)**2*cosine/pdf;
}
function mean(sum,attempted){if(!Number.isFinite(sum)||sum<0||!Number.isInteger(attempted)||attempted<1)throw Error('Invalid accumulator');return sum/attempted;}
function exposureGain(mode,values,centerReference){
 if(mode==='physical')return 1;
 if(mode==='center'){if(!(centerReference>0)||!Number.isFinite(centerReference))throw Error('Nonzero uniform-source centre reference required');return 1/centerReference;}
 if(mode!=='auto')throw Error('Invalid exposure mode');
 let sum=0;for(const value of values){if(!Number.isFinite(value)||value<0)throw Error('Invalid image value');sum+=value;}
 return sum>0?.18/(sum/values.length):1;
}
// Uniform-source throughput, averaged near the optical axis. One noisy pixel
// must not set the brightness of an entire image or change gain on every pass.
function centerReference(values,width,height){
 if(values.length!==width*height)throw Error('Invalid throughput raster');
 const radius=Math.min(15,Math.max(1,Math.floor(Math.min(width,height)*.025))),cx=Math.floor(width/2),cy=Math.floor(height/2);
 let sum=0,count=0;
 for(let y=Math.max(0,cy-radius);y<=Math.min(height-1,cy+radius);y++)for(let x=Math.max(0,cx-radius);x<=Math.min(width-1,cx+radius);x++){
  const v=values[y*width+x];if(!Number.isFinite(v)||v<0)throw Error('Invalid throughput value');sum+=v;count++;
 }
 return sum/count;
}
function tiles(width,height,size=16){if(!Number.isInteger(size)||size<1)throw Error('Invalid tile size');const result=[];for(let y=0;y<height;y+=size)for(let x=0;x<width;x+=size)result.push({x,y,width:Math.min(size,width-x),height:Math.min(size,height-y)});return result;}
// Diagnostic only: a unit-radiance infinite plane behind the lens, monochromatic.
// This measures geometric throughput, not the imported chart or a colour image.
function diagnosticTile(engine,S,job){
 const {tile,width,height,sensor,sensorOffset=0,objectZ,sampleStart,sampleCount,seed}=job;
 const scale=S.unitMM,data=new Float32Array(tile.width*tile.height),squares=new Float32Array(data.length),acceptance=new Float32Array(data.length);let attempted=0,accepted=0;
 for(let y=0;y<tile.height;y++)for(let x=0;x<tile.width;x++){
  const px=tile.x+x,py=tile.y+y,pixel=py*width+px;let sum=0,sum2=0,passed=0;
  for(let n=sampleStart;n<sampleStart+sampleCount;n++){
   const q=sample(pixel,n,seed),h=hemisphere(q[2],q[3]);
   const point=job.geometry?root.AccurateLensGeometry.sensorPoint(job.geometry,px+q[0],py+q[1]):[((px+q[0])/width-.5)*sensor.width,(.5-(py+q[1])/height)*sensor.height];if(!point){attempted++;continue;}
   const origin=[point[0]/scale,point[1]/scale,S.zpos[S.N]+sensorOffset/scale];
   const result=engine.traceBackward(S,job.wavelengthIndex??S.ref,origin,h.direction,{objectZ,transmission:job.transmission||'none',absorb:!!job.absorb,record:false});attempted++;
   if(result.ok){accepted++;passed++;const value=contribution({cosine:h.cosine,pdf:h.pdf,transmission:result.transmission,nSensor:Math.abs(S.n[S.N-1][job.wavelengthIndex??S.ref]),nObject:Math.abs(S.n[0][job.wavelengthIndex??S.ref])});sum+=value;sum2+=value*value;}
   else if(!['clip','miss','tir','object-plane-miss'].includes(result.why))throw Error(result.why);
  }
  data[y*tile.width+x]=sum;squares[y*tile.width+x]=sum2;acceptance[y*tile.width+x]=passed;
 }
 return {tile,data,squares,acceptance,attempted,accepted,sampleCount};
}
const api={resolutions,settings,sample,hemisphere,contribution,mean,exposureGain,centerReference,tiles,diagnosticTile};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensRenderCore=api;
})(typeof self!=='undefined'?self:globalThis);
