/* Object-space setup only. This module does not render an optical image. */
(function(root){
'use strict';
function positive(v){return Number.isFinite(v)&&v>0;}
function sensorPixel(width,height,nx,ny,x,y){
 if(![width,height,nx,ny].every(positive)||!Number.isInteger(nx)||!Number.isInteger(ny)||x<0||y<0||x>=nx||y>=ny)throw Error('Invalid pixel coordinates');
 return [(x+.5)/nx*width-width/2,height/2-(y+.5)/ny*height];
}
function fitChart(sensor,aspect,magnification,overscan=0){
 if(!positive(sensor.width)||!positive(sensor.height)||!positive(aspect)||!positive(Math.abs(magnification))||!Number.isFinite(overscan)||overscan<0)throw Error('A finite object distance and nonzero magnification are required');
 const width=Math.max(sensor.width,sensor.height*aspect)/Math.abs(magnification)*(1+overscan/100);
 return {width,height:width/aspect};
}
// Rotated planar chart, +V down in the source image, normal nominally +Z.
function planeUV(origin,direction,plane){
 const {distance,width,height,offsetX=0,offsetY=0,tiltX=0,tiltY=0}=plane;
 if(![distance,width,height].every(positive)||![offsetX,offsetY,tiltX,tiltY,...origin,...direction].every(Number.isFinite))throw Error('Invalid object plane');
 const ax=tiltX*Math.PI/180,ay=tiltY*Math.PI/180;
 const u=[Math.cos(ay),0,-Math.sin(ay)],v=[Math.sin(ay)*Math.sin(ax),Math.cos(ax),Math.cos(ay)*Math.sin(ax)];
 const n=[Math.sin(ay)*Math.cos(ax),-Math.sin(ax),Math.cos(ay)*Math.cos(ax)],center=[offsetX,offsetY,-distance];
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),den=dot(direction,n);if(Math.abs(den)<1e-12)return null;
 const t=dot(center.map((x,i)=>x-origin[i]),n)/den;if(t<0)return null;
 const delta=origin.map((x,i)=>x+t*direction[i]-center[i]);const U=.5+dot(delta,u)/width,V=.5-dot(delta,v)/height;
 return {u:U,v:V,inside:U>=0&&U<=1&&V>=0&&V<=1,t};
}
function init({engine,getLens,getSensor,setAperture}){
 const el=id=>document.getElementById(id);let image=null,summary=null,sequence=0,lastDistanceUnit='m',diagnostics=null;
 const number=id=>Number(el(id).value),distance=()=>number('simDistance')*(el('simDistanceUnit').value==='m'?1000:1);
 function configuration(){return {distance:distance(),width:number('simWidth'),height:number('simHeight'),offsetX:number('simX'),offsetY:number('simY'),tiltX:number('simTiltX'),tiltY:number('simTiltY'),overscan:number('simOverscan'),background:el('simBackground').value,sensor:getSensor(),resolution:{width:number('simResX'),height:number('simResY')},sensorOffset:number('simFocusOffset'),render:{resolution:el('simResolution').value,width:number('simResX'),height:number('simResY'),samples:number('simSamples'),spectral:el('simSpectral').value,exposure:el('simExposure').value,seed:number('simSeed')}};}
 function lensAtDistance(){const lens=getLens();if(!lens)throw Error('Load a lens first');const copy=JSON.parse(JSON.stringify(lens)),scale={M:1,C:10,I:25.4}[copy.dim]||1;if(!positive(distance()))throw Error('Enter a positive finite object distance');copy.surfaces[0].t=distance()/scale;const sys=engine.buildSystem(copy,{zoom:Number(el('zoomSel').value)||0,firstOrderOnly:true});if(sys.errors.length)throw Error(sys.errors.join('; '));return {sys,scale};}
 function refreshParaxial(){if(el('simFocus').value==='paraxial'){try{const {sys,scale}=lensAtDistance();el('simFocusOffset').value=((sys.par.imgDist-sys.par.imgZ)*scale).toFixed(6);}catch(error){el('simMessage').textContent=error.message;}}}
 function update(){if(diagnostics)diagnostics.invalidate();refreshParaxial();
  const sensor=getSensor();el('simSensorSummary').textContent=sensor?`${sensor.name}: ${sensor.width} × ${sensor.height} mm`:'Select a valid sensor in Lens data → Sensor mode.';
  el('simOptics').textContent=summary?`Current prescription: EFL ${summary.efl.toFixed(3)} lens units · f/${summary.fno.toFixed(2)}. Object setup below is independent of the loaded focus.`:'Load a valid lens.';
  el('simFit').disabled=!image||!sensor;el('simSourceInfo').textContent=image?`${image.width} × ${image.height} px · source preview only`:'Import a source image. No optical image has been rendered.';
 }
 el('simFile').addEventListener('change',async()=>{const token=++sequence,file=el('simFile').files[0];if(!file)return;try{
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Use JPEG, PNG or WebP');
  const bitmap=await createImageBitmap(file);if(token!==sequence){bitmap.close();return;}
  if(image)image.close();image=bitmap;const cv=el('simSource'),factor=Math.min(1,800/bitmap.width,500/bitmap.height);cv.width=Math.max(1,Math.round(bitmap.width*factor));cv.height=Math.max(1,Math.round(bitmap.height*factor));cv.getContext('2d').drawImage(bitmap,0,0,cv.width,cv.height);
  if(el('simAspect').checked)el('simHeight').value=(number('simWidth')*image.height/image.width).toFixed(4);
  el('simMessage').textContent='Source loaded locally. This preview is the texture for a physical object plane, not a sensor simulation.';update();
 }catch(error){el('simMessage').textContent=error.message;}});
 for(const id of ['simWidth','simHeight'])el(id).addEventListener('input',()=>{if(!image||!el('simAspect').checked)return;if(id==='simWidth')el('simHeight').value=(number(id)*image.height/image.width).toFixed(4);else el('simWidth').value=(number(id)*image.width/image.height).toFixed(4);});
 el('simAspect').addEventListener('change',()=>{if(image&&el('simAspect').checked)el('simHeight').value=(number('simWidth')*image.height/image.width).toFixed(4);});
 el('simFit').addEventListener('click',()=>{try{const {sys}=lensAtDistance();const size=fitChart(getSensor(),el('simAspect').checked?image.width/image.height:number('simWidth')/number('simHeight'),sys.par.mag,number('simOverscan'));el('simWidth').value=size.width.toFixed(4);el('simHeight').value=size.height.toFixed(4);el('simMessage').textContent='Chart fitted using paraxial magnification at the specified distance. Distortion, tilt and offsets can affect edge framing. Lens prescription unchanged.';}catch(e){el('simMessage').textContent=e.message;}});
 el('simFocus').addEventListener('change',()=>{try{if(el('simFocus').value==='current')el('simFocusOffset').value=0;else if(el('simFocus').value==='paraxial'){const {sys,scale}=lensAtDistance();el('simFocusOffset').value=((sys.par.imgDist-sys.par.imgZ)*scale).toFixed(6);}el('simMessage').textContent='Focus sets a pending sensor-plane offset in mm; no lens elements were moved and no image was rendered.';}catch(e){el('simMessage').textContent=e.message;}});
 el('simDistanceUnit').addEventListener('change',()=>{const unit=el('simDistanceUnit').value;const mm=number('simDistance')*(lastDistanceUnit==='m'?1000:1);el('simDistance').value=mm/(unit==='m'?1000:1);lastDistanceUnit=unit;refreshParaxial();});
 el('simDistance').addEventListener('input',refreshParaxial);
 el('simFocusOffset').addEventListener('input',()=>el('simFocus').value='manual');
 el('simApertureApply').addEventListener('click',()=>{const value=number('simAperture');if(!positive(value)){el('simMessage').textContent='Enter a positive f-number';return;}setAperture(value);el('simMessage').textContent='The prescription aperture specification was changed through the existing lens editor. Undo is available in Lens data. Explicit fixed clear apertures still apply.';});
 el('simResolution').addEventListener('change',()=>{const size=root.AccurateLensRenderCore.resolutions[el('simResolution').value];if(size){el('simResX').value=size[0];el('simResY').value=size[1];}});
 for(const id of ['simResX','simResY'])el(id).addEventListener('input',()=>el('simResolution').value='custom');
 el('simSamplesPreset').addEventListener('change',()=>{if(el('simSamplesPreset').value!=='custom')el('simSamples').value=el('simSamplesPreset').value;});
 el('simSamples').addEventListener('input',()=>el('simSamplesPreset').value='custom');
 diagnostics=root.AccurateLensDiagnostics.init({getLens,getConfiguration:configuration});
 document.addEventListener('accuratelens-sensor-change',update);update();
 return {update(value){summary=value;update();},configuration};
}
const api={sensorPixel,fitChart,planeUV,init};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensImageSetup=api;
})(typeof window!=='undefined'?window:globalThis);
