/* Geometric chart image formation; uses the existing optical tracer. */
(function(root){
'use strict';
function bilinear(texture,u,v,background=0){
 if(u<0||u>1||v<0||v>1)return background;
 const x=Math.max(0,Math.min(texture.width-1,u*texture.width-.5)),y=Math.max(0,Math.min(texture.height-1,v*texture.height-.5)),ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;
 const at=(a,b)=>texture.data[Math.min(texture.height-1,b)*texture.width+Math.min(texture.width-1,a)]/65535;
 return (1-fy)*((1-fx)*at(ix,iy)+fx*at(ix+1,iy))+fy*((1-fx)*at(ix,iy+1)+fx*at(ix+1,iy+1));
}
function lensDirection(engine,S,origin,u,v){
 const C=root.AccurateLensRenderCore,k=S.N-1,rad=S.semiDia?.[k]||S.ap[k]?.r||Math.abs(S.par?.epd||1),sag=engine.sag(S,k,rad,0);
 // Guide towards the exit pupil, not a sphere around the last lens. A fast,
 // nearby rear element can enclose the sensor in that sphere and previously
 // disabled importance sampling entirely. The hemisphere component retains
 // full support even when the paraxial pupil is an imperfect guide.
 const pupilZ=S.zpos[k]+S.par?.exp,pupilRadius=Math.abs(S.par?.xpd||0)/2;
 const usePupil=Number.isFinite(pupilZ)&&pupilRadius>0&&pupilZ<origin[2];
 const R=usePupil?1.15*pupilRadius:1.1*(rad+Math.abs(Number.isFinite(sag)?sag:0)),delta=[-origin[0],-origin[1],(usePupil?pupilZ:S.zpos[k])-origin[2]],D=Math.hypot(...delta);
 if(!(D>R&&R>0))return C.hemisphere(u,v);
 const axis=delta.map(a=>a/D),cosMax=Math.sqrt(1-(R/D)**2),mix=.9,solid=2*Math.PI*(1-cosMax);
 let dir;
 if(u<mix){const z=1-(u/mix)*(1-cosMax),r=Math.sqrt(Math.max(0,1-z*z)),phi=2*Math.PI*v;
  const a=Math.abs(axis[2])<.9?[0,0,1]:[0,1,0],cross=[a[1]*axis[2]-a[2]*axis[1],a[2]*axis[0]-a[0]*axis[2],a[0]*axis[1]-a[1]*axis[0]],length=Math.hypot(...cross),b=cross.map(x=>x/length),c=[axis[1]*b[2]-axis[2]*b[1],axis[2]*b[0]-axis[0]*b[2],axis[0]*b[1]-axis[1]*b[0]];
  dir=axis.map((a,i)=>a*z+r*(b[i]*Math.cos(phi)+c[i]*Math.sin(phi)));
 }else dir=C.hemisphere((u-mix)/(1-mix),v).direction;
 const cosine=Math.max(0,-dir[2]),inCone=dir.reduce((s,x,i)=>s+x*axis[i],0)>=cosMax-1e-12;
 return {direction:dir,cosine,pdf:(1-mix)*cosine/Math.PI+(inCone?mix/solid:0)};
}
function tile(engine,S,job,texture){
 const C=root.AccurateLensRenderCore,P=root.AccurateLensImageSetup;
 const {tile,width,height,sensor,sensorOffset=0,sampleStart,sampleCount,seed,plane}=job;
 const scale=S.unitMM,data=new Float32Array(tile.width*tile.height),squares=new Float32Array(data.length),acceptance=new Float32Array(data.length),throughput=new Float32Array(data.length),reference=new Float32Array(data.length);let attempted=0,accepted=0;
 for(let y=0;y<tile.height;y++)for(let x=0;x<tile.width;x++){
  const px=tile.x+x,py=tile.y+y,pixel=py*width+px,index=y*tile.width+x;let sum=0,sum2=0,passed=0,flux=0,ideal=0;
  for(let n=sampleStart;n<sampleStart+sampleCount;n++){
   const q=C.sample(pixel,n,seed),point=job.geometry?root.AccurateLensGeometry.sensorPoint(job.geometry,px+q[0],py+q[1]):[((px+q[0])/width-.5)*sensor.width,(.5-(py+q[1])/height)*sensor.height];
   if(!point){attempted++;continue;}
   const origin=[point[0]/scale,point[1]/scale,S.zpos[S.N]+sensorOffset/scale];
   const mag=plane.front?.magY??S.par.mag,idealHit=Number.isFinite(mag)&&Math.abs(mag)>1e-12?P.planeUV([0,0,0],[point[0]/(plane.front?.magX??mag),point[1]/mag,-plane.distance],plane):null;
   ideal+=idealHit?bilinear(texture,idealHit.u,idealHit.v,job.backgroundRadiance||0):0;
   const h=lensDirection(engine,S,origin,q[2],q[3]);attempted++;
   if(h.direction[2]>=0)continue;
   const ray=engine.traceBackward(S,job.wavelengthIndex??S.ref,origin,h.direction,{objectZ:job.objectZ,toObject:false,transmission:job.transmission||'none',absorb:!!job.absorb,record:false});
   if(!ray.ok){if(!['miss','clip','tir'].includes(ray.why))throw Error(ray.why);continue;}
   const hit=P.planeUV([ray.x*scale,ray.y*scale,ray.z*scale],[ray.L,ray.M,ray.N],plane);if(!hit)continue;
   passed++;accepted++;
   const weight=C.contribution({cosine:h.cosine,pdf:h.pdf,transmission:ray.transmission,nSensor:Math.abs(S.n[S.N-1][job.wavelengthIndex??S.ref]),nObject:Math.abs(S.n[0][job.wavelengthIndex??S.ref])});
   flux+=weight;const value=weight*bilinear(texture,hit.u,hit.v,job.backgroundRadiance||0);sum+=value;sum2+=value*value;
  }
  data[index]=sum;squares[index]=sum2;acceptance[index]=passed;throughput[index]=flux;reference[index]=ideal;
 }
 return {tile,data,squares,acceptance,throughput,reference,attempted,accepted,sampleCount};
}
const api={bilinear,lensDirection,tile};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensChartRender=api;
})(typeof self!=='undefined'?self:globalThis);
