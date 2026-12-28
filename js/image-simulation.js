/* Object-space setup only. This module does not render an optical image. */
(function(root){
'use strict';
function positive(v){return Number.isFinite(v)&&v>0;}
function sensorPixel(width,height,nx,ny,x,y){
 if(![width,height,nx,ny].every(positive)||!Number.isInteger(nx)||!Number.isInteger(ny)||x<0||y<0||x>=nx||y>=ny)throw Error('Invalid pixel coordinates');
 return [(x+.5)/nx*width-width/2,height/2-(y+.5)/ny*height];
}
function fitChart(sensor,aspect,magnification,overscan=0,mode='cover'){
 if(!positive(sensor.width)||!positive(sensor.height)||!positive(aspect)||!positive(Math.abs(magnification))||!Number.isFinite(overscan)||overscan<0)throw Error('A finite object distance and nonzero magnification are required');
 if(!['cover','contain','height'].includes(mode))throw Error('Explicit chart framing mode required');
 const width=(mode==='height'?sensor.height*aspect:mode==='contain'?.94*Math.min(sensor.width,sensor.height*aspect):Math.max(sensor.width,sensor.height*aspect))/Math.abs(magnification)*(1+overscan/100);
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
 const el=id=>document.getElementById(id);let image=null,summary=null,sequence=0,lastDistanceUnit='m',diagnostics=null,cachedTexture=null,focusToken=0,sourceChartId=null;
 const number=id=>Number(el(id).value),distance=()=>number('simDistance')*(el('simDistanceUnit').value==='m'?1000:1);
 function rasterGeometry(){return root.AccurateLensGeometry.frame(getSensor(),number('simResX'),number('simResY'),{match:el('simMatchSensor').checked,mode:el('simRasterMode').value});}
 function syncRaster(){
  el('simResY').disabled=el('simMatchSensor').checked;el('simRasterMode').disabled=el('simMatchSensor').checked;
  try{const f=rasterGeometry();if(f.match)el('simResY').value=f.height;el('simPixelGeometry').textContent=`${f.width} × ${f.height} px · gate ${f.gateWidth.toFixed(3)} × ${f.gateHeight.toFixed(3)} mm · physical pixel ${f.pitchX.toFixed(6)} × ${f.pitchY.toFixed(6)} mm · pixel aspect ${f.pixelAspect.toFixed(6)} · ${f.mode}`;}catch(error){el('simPixelGeometry').textContent=error.message;}
 }
 function configuration(){if(el('simFocus').dataset.pending==='true')throw Error('Best focus is being measured. Wait for the focus result before rendering.');const geometry=rasterGeometry();return {sourceVersion:sequence,distance:distance(),width:number('simWidth'),height:number('simHeight'),offsetX:number('simX'),offsetY:number('simY'),tiltX:number('simTiltX'),tiltY:number('simTiltY'),overscan:number('simOverscan'),background:el('simBackground').value,sensor:getSensor(),resolution:{width:geometry.width,height:geometry.height},sensorOffset:number('simFocusOffset'),render:{resolution:el('simResolution').value,width:geometry.width,height:geometry.height,geometry,samples:number('simSamples'),spectral:el('simSpectral').value,exposure:el('simExposure').value,seed:number('simSeed')}};}

 function lensAtDistance(){const lens=getLens();if(!lens)throw Error('Load a lens first');const copy=JSON.parse(JSON.stringify(lens)),scale={M:1,C:10,I:25.4}[copy.dim]||1;if(!positive(distance()))throw Error('Enter a positive finite object distance');copy.surfaces[0].t=distance()/scale;const sys=engine.buildSystem(copy,{zoom:Number(el('zoomSel').value)||0,firstOrderOnly:true});if(sys.errors.length)throw Error(sys.errors.join('; '));return {sys,scale};}
 function refreshParaxial(){if(el('simFocus').value==='paraxial'){try{const {sys,scale}=lensAtDistance();el('simFocusOffset').value=((sys.par.imgDist-sys.par.imgZ)*scale).toFixed(6);}catch(error){el('simMessage').textContent=error.message;}}}
 function update(){syncRaster();focusToken++;el('simFocus').dataset.pending='false';el('simSweep').disabled=false;el('simSweepCancel').disabled=true;if(diagnostics)diagnostics.invalidate();refreshParaxial();
  const sensor=getSensor();el('simSensorSummary').textContent=sensor?`${sensor.name}: ${sensor.width} × ${sensor.height} mm`:'Select a valid sensor in Lens data → Sensor mode.';
  el('simOptics').textContent=summary?`Current prescription: EFL ${summary.efl.toFixed(3)} lens units · f/${summary.fno.toFixed(2)}. Object setup below is independent of the loaded focus.`:'Load a valid lens.';
  el('simFit').disabled=!image||!sensor;el('simSourceInfo').textContent=image?`${image.width} × ${image.height} px · original source preview`:'Loading Timo’s Lens Lab chart V4, or import your own image.';
  if(el('simFocus').value==='best'&&getLens())runSweep(true);
 }
 async function installSource(blob,name,chartId=null){
  const token=++sequence,bitmap=await createImageBitmap(blob);if(token!==sequence){bitmap.close();return false;}
  if(image)image.close();image=bitmap;cachedTexture=null;sourceChartId=chartId;
  const cv=el('simSource');cv.width=bitmap.width;cv.height=bitmap.height;cv.getContext('2d').drawImage(bitmap,0,0,cv.width,cv.height);
  if(el('simAspect').checked)el('simHeight').value=(number('simWidth')*image.height/image.width).toFixed(4);
  el('simMessage').textContent=name+' loaded locally.';update();if(diagnostics)diagnostics.sourceChanged();return true;
 }
 async function getTexture(){
  if(cachedTexture)return cachedTexture;if(!image)throw Error('Import a source image first');
  const bitmap=image,cv=el('simSource');
  const context=cv.getContext('2d',{willReadFrequently:true,colorSpace:'srgb'});context.drawImage(bitmap,0,0);
  const bytes=context.getImageData(0,0,cv.width,cv.height).data,data=new Uint16Array(cv.width*cv.height),channels=Array.from({length:3},()=>new Uint16Array(data.length)),lut=Float64Array.from({length:256},(_,i)=>root.AccurateLensSpectral.srgbToLinear(i/255));
  for(let y=0;y<cv.height;y++){
   for(let x=0;x<cv.width;x++){const i=y*cv.width+x,j=i*4;for(let c=0;c<3;c++)channels[c][i]=Math.round(65535*lut[bytes[j+c]]*bytes[j+3]/255);data[i]=Math.round(65535*(.2126*lut[bytes[j]]+.7152*lut[bytes[j+1]]+.0722*lut[bytes[j+2]])*bytes[j+3]/255);}
   if(y%128===0)await new Promise(resolve=>setTimeout(resolve,0));
  }
  if(image!==bitmap)throw Error('Source changed during preparation');
  cachedTexture={width:cv.width,height:cv.height,data,channels};return cachedTexture;
 }
 el('simFile').addEventListener('change',async()=>{const file=el('simFile').files[0];if(!file)return;try{if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Use JPEG, PNG or WebP');await installSource(file,file.name);}catch(error){el('simMessage').textContent=error.message;}});
 for(const id of ['simWidth','simHeight'])el(id).addEventListener('input',()=>{if(!image||!el('simAspect').checked)return;if(id==='simWidth')el('simHeight').value=(number(id)*image.height/image.width).toFixed(4);else el('simWidth').value=(number(id)*image.width/image.height).toFixed(4);});
 el('simAspect').addEventListener('change',()=>{if(image&&el('simAspect').checked)el('simHeight').value=(number('simWidth')*image.height/image.width).toFixed(4);});
 el('simFit').addEventListener('click',()=>{try{const {sys}=lensAtDistance();const gate=rasterGeometry();const size=fitChart({width:gate.gateWidth,height:gate.gateHeight},el('simAspect').checked?image.width/image.height:number('simWidth')/number('simHeight'),sys.par.mag,number('simOverscan'),sourceChartId==='timos-lens-lab/v4'?'height':'cover');el('simWidth').value=size.width.toFixed(4);el('simHeight').value=size.height.toFixed(4);el('simMessage').textContent='Chart fitted '+(sourceChartId==='timos-lens-lab/v4'?'to fill the full sensor height without an added margin':'to cover the sensor')+' using paraxial magnification at the specified distance. Distortion, tilt and offsets can affect edge framing. Lens prescription unchanged.';}catch(e){el('simMessage').textContent=e.message;}});
 el('simFocus').addEventListener('change',()=>{if(el('simFocus').value==='best'){runSweep(true);return;}cancelFocus();try{if(el('simFocus').value==='current')el('simFocusOffset').value=0;else if(el('simFocus').value==='paraxial'){const {sys,scale}=lensAtDistance();el('simFocusOffset').value=((sys.par.imgDist-sys.par.imgZ)*scale).toFixed(6);}el('simMessage').textContent='Focus sets a pending sensor-plane offset in mm; no lens elements were moved and no image was rendered.';}catch(e){el('simMessage').textContent=e.message;}});
 el('simDistanceUnit').addEventListener('change',()=>{const unit=el('simDistanceUnit').value;const mm=number('simDistance')*(lastDistanceUnit==='m'?1000:1);el('simDistance').value=mm/(unit==='m'?1000:1);lastDistanceUnit=unit;refreshParaxial();});
 el('simDistance').addEventListener('input',()=>{focusToken++;el('simFocus').dataset.pending='false';el('simSweep').disabled=false;el('simSweepCancel').disabled=true;refreshParaxial();});
 el('simDistance').addEventListener('change',()=>{if(el('simFocus').value==='best')runSweep(true);});
 async function runSweep(applyBest){
  const token=++focusToken;el('simFocus').dataset.pending=String(applyBest);el('simSweep').disabled=true;el('simSweepCancel').disabled=false;el('simSweepResults').textContent='Offset mm / on-axis geometric RMS (mm)';
  try{const {sys,scale}=lensAtDistance();const centerMm=applyBest?(sys.par.imgDist-sys.par.imgZ)*scale:number('simFocusOffset');
   const result=await root.AccurateLensFocus.scan(engine,getLens(),{distanceMm:distance(),zoom:Number(el('zoomSel').value)||0,centerMm,rangeMm:number('simFocusRange'),refine:applyBest,cancelled:()=>focusToken!==token,onSample:row=>{el('simSweepResults').textContent+='\n'+row.offsetMm.toFixed(5)+' / '+row.rmsMm.toFixed(6);}});
   if(result.cancelled)return;el('simFocus').dataset.pending='false';if(applyBest){el('simFocusOffset').value=result.best.offsetMm.toFixed(6);if(diagnostics)diagnostics.invalidate();}
   el('simMessage').textContent=`Best sampled on-axis sensor offset: ${result.best.offsetMm.toFixed(5)} mm.${result.boundary?' Minimum is at sweep boundary; enlarge range.':''} Lens elements unchanged.`;
  }catch(error){el('simMessage').textContent=error.message;}finally{if(token===focusToken){el('simFocus').dataset.pending='false';el('simSweep').disabled=false;el('simSweepCancel').disabled=true;}}
 }
 el('simSweep').addEventListener('click',()=>runSweep(false));
 function cancelFocus(){focusToken++;el('simFocus').dataset.pending='false';el('simSweep').disabled=false;el('simSweepCancel').disabled=true;}
 el('simSweepCancel').addEventListener('click',()=>{cancelFocus();el('simFocus').value='manual';});
 el('simFocusOffset').addEventListener('input',()=>{cancelFocus();el('simFocus').value='manual';});
 el('simApertureApply').addEventListener('click',()=>{const value=number('simAperture');if(!positive(value)){el('simMessage').textContent='Enter a positive f-number';return;}try{setAperture(value);}catch(error){el('simMessage').textContent=error.message;return;}el('simMessage').textContent='The prescription aperture specification was changed through the existing lens editor. Undo is available in Lens data. Explicit fixed clear apertures still apply.';});
 el('simResolution').addEventListener('change',()=>{const width=root.AccurateLensGeometry.widths[el('simResolution').value];if(width)el('simResX').value=width;syncRaster();});
 for(const id of ['simResX','simResY'])el(id).addEventListener('input',()=>{el('simResolution').value='custom';syncRaster();});
 for(const id of ['simMatchSensor','simRasterMode'])el(id).addEventListener('change',syncRaster);
 el('simSamplesPreset').addEventListener('change',()=>{if(el('simSamplesPreset').value!=='custom')el('simSamples').value=el('simSamplesPreset').value;});
 el('simSamples').addEventListener('input',()=>el('simSamplesPreset').value='custom');
 diagnostics=root.AccurateLensDiagnostics.init({getLens,getConfiguration:configuration,getTexture});
 document.addEventListener('accuratelens-sensor-change',update);update();
 fetch(root.AccurateLensDefaultChart.current.source.file).then(response=>{if(!response.ok)throw Error('Default chart could not be loaded');return response.blob();}).then(async blob=>{if(!image&&sequence===0){const installed=await installSource(blob,'Timo’s Lens Lab chart V4 (default)',root.AccurateLensDefaultChart.current.chartId);if(!installed)return;if(getLens()&&getSensor())el('simFit').click();}}).catch(error=>{el('simMessage').textContent=error.message;});
 return {update(value){summary=value;update();},configuration};
}
const api={sensorPixel,fitChart,planeUV,init};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensImageSetup=api;
})(typeof window!=='undefined'?window:globalThis);
