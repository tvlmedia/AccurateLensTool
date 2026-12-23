'use strict';
// Display projection only: all light comes from the evaluated spectral sensor maps.
const Color=require('./color'),Density=require('./density');
// Sensor maps already reject off-sensor rays. Boundary cells therefore contain power
// only within their intersection with the sensor. Normalize overlap by that clipped
// area, otherwise a generic crop would discard real energy at the sensor edge.
function resampleSensor(map,sensor,width,height){
 const out=new Float64Array(width*height),xmin=-sensor.width/2,ymin=-sensor.height/2,dx=sensor.width/width,dy=sensor.height/height;
 if(!map.values)throw Error('Sensor map values are not retained');
 for(let j=0;j<map.height;j++)for(let i=0;i<map.width;i++){
  const power=map.values[j*map.width+i];if(!power)continue;
  const x0=Math.max(xmin,map.boundsMm[0]+i*map.pitchMm[0]),x1=Math.min(-xmin,map.boundsMm[0]+(i+1)*map.pitchMm[0]);
  const y0=Math.max(ymin,map.boundsMm[1]+j*map.pitchMm[1]),y1=Math.min(-ymin,map.boundsMm[1]+(j+1)*map.pitchMm[1]),area=(x1-x0)*(y1-y0);
  if(x1<=x0||y1<=y0)continue;
  for(let y=Math.max(0,Math.floor((y0-ymin)/dy));y<Math.min(height,Math.ceil((y1-ymin)/dy));y++)for(let x=Math.max(0,Math.floor((x0-xmin)/dx));x<Math.min(width,Math.ceil((x1-xmin)/dx));x++){
   const overlap=Math.max(0,Math.min(x1,xmin+(x+1)*dx)-Math.max(x0,xmin+x*dx))*Math.max(0,Math.min(y1,ymin+(y+1)*dy)-Math.max(y0,ymin+y*dy));
   out[y*width+x]+=power*overlap/area;
  }
 }
 return {values:out};
}
function project(profile,{width=128,height,mode='ghost',pathKey,reconstruction='none'}={}){
 const c=profile.configuration;
 if(!Number.isInteger(width)||width<4||width>256)throw Error('Preview dimensions must be integers 4–256');
 if(height===undefined){const ratio=c.sensor.height/c.sensor.width;if(width*ratio>256)width=Math.max(4,Math.floor(256/ratio));height=Math.max(4,Math.min(256,Math.round(width*ratio)));}
 if(![width,height].every(n=>Number.isInteger(n)&&n>=4&&n<=256))throw Error('Preview dimensions must be integers 4–256');
 if(!['ghost','primary','combined','path'].includes(mode))throw Error('Unknown preview mode');
 if(mode==='path'&&!profile.paths.some(p=>p.key===pathKey))throw Error('Select an evaluated ghost path');
 if(!['none','density'].includes(reconstruction))throw Error('Unknown preview reconstruction');
 const keys=mode==='primary'?['primary']:mode==='path'?[pathKey]:[...(mode==='combined'?['primary']:[]),...profile.paths.map(p=>p.key)];
 const area=c.sensor.width*c.sensor.height/(width*height);
 const kernels=Object.fromEntries(keys.map(key=>{const p=profile.paths.find(p=>p.key===key);return [key,reconstruction==='density'&&p?Density.bandwidth(p.response?.sensor,p.quality,c.sensor,width,height):0];}));
 const spectra=profile.wavelengths.map(w=>{
  const values=new Float64Array(width*height);
  for(const key of keys){const map=w.maps[key]?.sensor;if(!map)continue;const raster=resampleSensor(map,c.sensor,width,height);const flux=kernels[key]>0?Density.reconstruct(raster.values,width,height,kernels[key]):raster.values;for(let i=0;i<values.length;i++)values[i]+=flux[i]/area;}
  return values;
 });
 const rgb=new Float64Array(width*height*3),fractions=Color.spectrum(c),sens=c.wavelengthsNm.map(w=>Color.sensitivity(c,w));
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const src=(height-1-y)*width+x,channels=[0,0,0];
  // Missing wavelengths in a cancelled evaluation contribute zero, without renormalization.
  for(let w=0;w<spectra.length;w++)for(let k=0;k<3;k++)channels[k]+=fractions[w]*spectra[w][src]*sens[w][k];
  rgb.set(Color.linear(c,channels),(y*width+x)*3);
 }
 return {width,height,rgb,configurationHash:profile.configurationHash,profileHash:profile.profileHash,mode,pathKey:mode==='path'?pathKey:null,completionStatus:profile.completionStatus,units:'Relative irradiance / mm²; no per-path normalization',coordinateConvention:'Physical sensor: +x right, +y up; display row 0 at top',colorModel:c.detector.type,calibrated:false,cellAreaMm2:area,reconstruction:{method:reconstruction,bandwidthCells:kernels,changesRawMeasurements:false,limitation:'Density reconstruction reduces sampling noise and biases spatial detail by the reported kernel. It is not physical scatter, diffraction or proof of convergence.'},resampling:'Power-preserving overlap of sensor-clipped cells; cell resolution limits spatial detail'};
}
module.exports={project,resampleSensor};
