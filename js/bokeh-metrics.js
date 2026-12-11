(function(root){
'use strict';
function measure(values,total,width,height,sensor,stats){
 const dx=sensor.width/width,dy=sensor.height/height,area=dx*dy;let energy=0,x=0,y=0,max=0;
 for(let i=0;i<values.length;i++){const v=values[i]*area,X=((i%width+.5)/width-.5)*sensor.width,Y=(.5-(Math.floor(i/width)+.5)/height)*sensor.height;energy+=v;x+=v*X;y+=v*Y;max=Math.max(max,values[i]);}
 if(!(energy>0))return {reliable:false,flags:['No sampled energy on sensor'],energy:0};
 x/=energy;y/=energy;let xx=0,yy=0,xy=0,overlap=0,minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity,bins=0,perimeter=0;const mask=Float64Array.from(values,v=>v>=.01*max?1:0);
 for(let i=0;i<values.length;i++){const v=values[i]*area,X=((i%width+.5)/width-.5)*sensor.width-x,Y=(.5-(Math.floor(i/width)+.5)/height)*sensor.height-y;xx+=v*X*X;yy+=v*Y*Y;xy+=v*X*Y;if(values[i]>0)overlap+=Math.max(0,total[i]-values[i])*area;
  if(mask[i]){bins++;const col=i%width,row=Math.floor(i/width);minX=Math.min(minX,col);maxX=Math.max(maxX,col);minY=Math.min(minY,row);maxY=Math.max(maxY,row);if(col===0||!mask[i-1])perimeter+=dy;if(col===width-1||!mask[i+1])perimeter+=dy;if(row===0||!mask[i-width])perimeter+=dx;if(row===height-1||!mask[i+width])perimeter+=dx;}}
 xx/=energy;yy/=energy;xy/=energy;const disc=Math.sqrt((xx-yy)**2+4*xy*xy),major=4*Math.sqrt(Math.max(0,(xx+yy+disc)/2)),minor=4*Math.sqrt(Math.max(0,(xx+yy-disc)/2)),diameter=Math.sqrt(major*minor),radius=diameter/2,profile=Array.from({length:12},(_,i)=>({r0:i/6,r1:(i+1)/6,energy:0,pixels:0}));
 for(let i=0;i<values.length;i++){const X=((i%width+.5)/width-.5)*sensor.width-x,Y=(.5-(Math.floor(i/width)+.5)/height)*sensor.height-y,b=Math.floor(Math.hypot(X,Y)/Math.max(1e-12,radius)*6);if(b<profile.length){profile[b].energy+=values[i]*area;profile[b].pixels++;}}
 for(const b of profile)b.meanIrradiance=b.pixels?b.energy/(b.pixels*area):null;
 const centre=profile[0].meanIrradiance,edge=profile.slice(5,7).reduce((a,b)=>a+b.energy,0)/Math.max(area,profile.slice(5,7).reduce((a,b)=>a+b.pixels,0)*area),flags=[];
 if(stats.inside<4096)flags.push('Fewer than 4096 accepted sensor hits; noisy metrics');if(stats.accepted>stats.inside)flags.push('Sensor-edge loss; moments truncated');if(overlap>energy*.01)flags.push('Other sources overlap selected source pixels');if(minor<4*Math.max(dx,dy))flags.push('Minor axis under four pixels; undersampled image');if(bins<64)flags.push('Sparse threshold mask; circularity unreliable');
 return {reliable:!flags.length,flags,centroidMm:[x,y],equivalentDiameterMm:diameter,majorMm:major,minorMm:minor,aspect:minor>0?major/minor:null,orientationDeg:.5*Math.atan2(2*xy,xx-yy)*180/Math.PI,extentMm:[(maxX-minX+1)*dx,(maxY-minY+1)*dy],circularity:perimeter>0?4*Math.PI*bins*area/(perimeter*perimeter):null,energy,acceptance:stats.accepted/stats.attempted,sensorAcceptance:stats.inside/stats.attempted,clip:stats.clip,profile,edgeCentre:centre>0?edge/centre:null};
}
const api={measure};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensBokehMetrics=api;
})(typeof self!=='undefined'?self:globalThis);
