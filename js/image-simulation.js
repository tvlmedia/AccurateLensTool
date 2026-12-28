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
// Trace the horizontal edge back through the real glass. Anamorphic distortion
// can move this intercept substantially beyond the first-order field.
function fitFrontWidth(E,p,gate,aspect,overscan=0){
 const {sys:S,front,scale}=p,k=S.N-1;
 const r=S.ap[k]?.r||S.ap[k]?.rex||S.semiDia[k],half=gate.gateWidth/2/scale;
 const originZ=S.zpos[S.N]+front.offset/scale;
 if(!positive(aspect)||!positive(half)||!Number.isFinite(overscan)||overscan<0)throw Error('Invalid chart size or overscan');
 let span=0,edge=false;
 for(const fraction of [1,.99,.96,.9,.8,.65]){
  const x=half*fraction;
  for(let i=-256;i<=256;i++){
   const h=i*r/256,z=S.zpos[k]+E.sag(S,k,h,0);
   if(!Number.isFinite(z))continue;
   const hit=E.traceBackward(S,S.ref,[x,0,originZ],[h-x,0,z-originZ],{objectZ:-S.t0,record:false});
   if(hit.ok)span=Math.max(span,Math.abs(hit.x)*scale);
  }
  if(span>0){edge=fraction===1;span/=fraction;break;}
 }
 const width=2*(span||half*scale/Math.abs(front.magX))*(1+overscan/100);
 return {width,height:width/aspect,edge};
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
// Derive paraxial focus and chart magnification from two physical meridians.
function frontSystem(E,raw,key,mm,zoom=0){
 const lens=JSON.parse(JSON.stringify(raw)),scale={M:1,C:10,I:25.4}[lens.dim]||1;
 if(!positive(mm))throw Error('Enter a positive finite object distance');
 const B=root.AccurateLensBokehCore;
 root.AccurateLensApertures.lock(E,lens,zoom);
 const D=mm/scale;
 lens.surfaces[0].t=D;
 lens.fieldType='OB';lens.fields=[{x:0,y:0,wt:1,vux:0,vlx:0,vuy:0,vly:0}];
 const adapter=B.frontAdapter(E,lens,{stockPair:B.stockPairs[key]?key:null,frontSqueeze:Number(key),focusDistance:mm,wavelength:lens.wl[lens.ref]},scale);
 for(const i of [1,3])if(lens.surfaces[i].ff)lens.surfaces[i].imageFrontQuadratic=true;
 const sys=E.buildSystem(lens,{zoom});
 if(sys.errors.length)throw Error(sys.errors.join('; '));
 const a=.01/scale/D;
 const axial=E.traceRay(sys,sys.ref,0,0,-D,0,Math.sin(a),Math.cos(a),0,{clip:true});
 const defocus=-axial.y*axial.N/axial.M;
 if(!axial.ok||!Number.isFinite(defocus)||sys.t[sys.N-1]+defocus<=0)throw Error('No real focus at this distance');
 const mags=[0,1].map(axis=>{
  const x=.01/scale;
  const r=E.traceRay(sys,sys.ref,axis?0:x,axis?x:0,-D,0,0,1,0,{clip:true,defocus});
  if(!r.ok)throw Error('Cannot compute image magnification');
  return (axis?r.y:r.x)/x;
 });
 const front={...adapter,magX:mags[0],magY:mags[1],offset:defocus*scale};
 return {sys,scale,lens,front};
}
function init({engine,getLens,getSensor,setAperture}){
 const el=id=>document.getElementById(id);let image=null,summary=null,sequence=0,lastDistanceUnit='m',diagnostics=null,cachedTexture=null,focusToken=0,sourceChartId=null;
 const number=id=>Number(el(id).value),distance=()=>number('simDistance')*(el('simDistanceUnit').value==='m'?1000:1);
 const zoom=()=>el('simTaking')?.value==='helios'?0:Number(el('zoomSel').value)||0;
 const frontKey=()=>el('simFront')?.value||'1';
 let preset=null;
 function taking(){
  if(el('simTaking')?.value!=='helios')return getLens();
  if(!preset){
   const file=root.LL_SAMPLES.find(s=>s.file==='Helios-44_59mm_F2.zmx');
   preset=engine.parseZmx(file.text,file.file);
  }
  return preset;
 }
 function renderingLens(){return frontKey()==='1'?taking():lensAtDistance().lens;}
 function offset(p){return p.front?p.front.offset:(p.sys.par.imgDist-p.sys.par.imgZ)*p.scale;}
 if(el('simFront')){
  for(const name of ['Front','Taking'])el('sim'+name).innerHTML=el('bk'+name).innerHTML;
  function viewLayout(){document.querySelector('[data-tab="layout"]').click();showFront();el('layoutHelios').scrollIntoView({block:'nearest'});}
  el('simShowLayout').onclick=viewLayout;
  el('layoutSim').onclick=showFront;
  el('layoutHelios').onclick=()=>el('simHeliosDemo').click();
  el('diagRun').addEventListener('click',showFront);
  function changed(){
   update();showFront();
   if(image)el('simFit').click();
   if(diagnostics)diagnostics.invalidate();
  }
  for(const id of ['simFront','simTaking'])el(id).addEventListener('change',changed);
  el('simHeliosDemo').onclick=()=>{
   preset=null;el('simTaking').value='helios';el('simFront').value='wide';
   el('simFocus').value='paraxial';el('simApproach').value='chart';el('diagView').value='image';
   el('simDistance').value=el('simDistanceUnit').value==='m'?2:2000;
   el('simAspect').checked=true;
   changed();
   el('simMessage').textContent='Helios 59 mm F2 · 2× front · 2 m. Click Render for the desqueezed image and raw sensor view.';
  };
 }
 function showFront(){
  if(!el('simFront'))return;
  const info=el('simAdapterInfo'),pane=el('frontLayout');
  pane.hidden=frontKey()==='1';
  el('simFit').textContent=pane.hidden?'Fit chart to sensor':'Fit chart to width';
  el('layoutFrontState').textContent=pane.hidden?'Image Simulation · front adapter off':'Image Simulation · X / Y';
  el('simApertureApply').textContent=el('simTaking').value==='helios'?'Apply to Helios preset':'Apply aperture to lens';
  if(el('simTaking').value==='helios')el('simOptics').textContent='Helios 44-2 · GOI 59 mm model · approximate glasses. The main editor stays unchanged.';
  if(pane.hidden){info.textContent='Front adapter off.';return;}
  try{
   const p=lensAtDistance(),f=p.front;
   info.textContent=Number(f.ratio.toFixed(3))+'× nominal · '+Math.abs(f.magY/f.magX).toFixed(3)+'× at focus · '+f.gap.toFixed(2)+' mm air gap · 12 mm behind adapter';
   root.AccurateLensFrontLayout.draw(engine,p,number('simFocusOffset'),getSensor());
  }catch(e){info.textContent=e.message;el('frontDiagram').replaceChildren();el('frontCaption').textContent=e.message;}
 }
 function rasterGeometry(){return root.AccurateLensGeometry.frame(getSensor(),number('simResX'),number('simResY'),{match:el('simMatchSensor').checked,mode:el('simRasterMode').value});}
 function syncRaster(){
  el('simResY').disabled=el('simMatchSensor').checked;el('simRasterMode').disabled=el('simMatchSensor').checked;
  try{const f=rasterGeometry();if(f.match)el('simResY').value=f.height;el('simPixelGeometry').textContent=`${f.width} × ${f.height} px · gate ${f.gateWidth.toFixed(3)} × ${f.gateHeight.toFixed(3)} mm · physical pixel ${f.pitchX.toFixed(6)} × ${f.pitchY.toFixed(6)} mm · pixel aspect ${f.pixelAspect.toFixed(6)} · ${f.mode}`;}catch(error){el('simPixelGeometry').textContent=error.message;}
 }
 function configuration(){if(el('simFocus').dataset.pending==='true')throw Error('Best focus is being measured. Wait for the focus result before rendering.');const geometry=rasterGeometry();return {zoom:zoom(),front:frontKey()!=="1"?lensAtDistance().front:null,sourceVersion:sequence,distance:distance(),width:number('simWidth'),height:number('simHeight'),offsetX:number('simX'),offsetY:number('simY'),tiltX:number('simTiltX'),tiltY:number('simTiltY'),overscan:number('simOverscan'),background:el('simBackground').value,sensor:getSensor(),resolution:{width:geometry.width,height:geometry.height},sensorOffset:number('simFocusOffset'),render:{resolution:el('simResolution').value,width:geometry.width,height:geometry.height,geometry,samples:number('simSamples'),spectral:el('simSpectral').value,exposure:el('simExposure').value,seed:number('simSeed')}};}

 function lensAtDistance(){const lens=taking();if(frontKey()!=="1")return frontSystem(engine,lens,frontKey(),distance(),zoom());if(!lens)throw Error('Load a lens first');const copy=JSON.parse(JSON.stringify(lens)),scale={M:1,C:10,I:25.4}[copy.dim]||1;if(!positive(distance()))throw Error('Enter a positive finite object distance');copy.surfaces[0].t=distance()/scale;const sys=engine.buildSystem(copy,{zoom:zoom(),firstOrderOnly:true});if(sys.errors.length)throw Error(sys.errors.join('; '));return {sys,scale};}
 function refreshParaxial(){if(el('simFocus').value==='paraxial'){try{el('simFocusOffset').value=offset(lensAtDistance()).toFixed(6);}catch(error){el('simMessage').textContent=error.message;}}}
 function update(){syncRaster();focusToken++;el('simFocus').dataset.pending='false';el('simSweep').disabled=false;el('simSweepCancel').disabled=true;if(diagnostics)diagnostics.invalidate();refreshParaxial();
  const sensor=getSensor();el('simSensorSummary').textContent=sensor?`${sensor.name}: ${sensor.width} × ${sensor.height} mm`:'Select a valid sensor in Lens data → Sensor mode.';
  el('simOptics').textContent=summary?`Current prescription: EFL ${summary.efl.toFixed(3)} lens units · f/${summary.fno.toFixed(2)}. Object setup below is independent of the loaded focus.`:'Load a valid lens.';
  el('simFit').disabled=!image||!sensor;el('simSourceInfo').textContent=image?`${image.width} × ${image.height} px · original source preview`:'Loading Timo’s Lens Lab chart V4, or import your own image.';
  if(!el('frontLayout')||!el('layoutFrontState').textContent.startsWith('Bokeh'))showFront();
  if(el('simFocus').value==='best'&&taking())runSweep(true);
 }
 async function installSource(blob,name,chartId=null){
  const token=++sequence,bitmap=await createImageBitmap(blob);if(token!==sequence){bitmap.close();return false;}
  if(image)image.close();image=bitmap;cachedTexture=null;sourceChartId=chartId;
  const cv=el('simSource');cv.width=bitmap.width;cv.height=bitmap.height;cv.getContext('2d').drawImage(bitmap,0,0,cv.width,cv.height);
  if(el('simAspect').checked)el('simHeight').value=(number('simWidth')*image.height/image.width).toFixed(4);
  el('simMessage').textContent=name+' loaded locally.';update();if(diagnostics)diagnostics.sourceChanged();if(frontKey()!=='1'&&!chartId){manualSize=false;fitSource();}return true;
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
 let manualSize=false;
 function fitSource(){
  if(!image||!getSensor())return;
  try{
   const p=lensAtDistance(),gate=rasterGeometry(),v4=sourceChartId==='timos-lens-lab/v4';
   const aspect=el('simAspect').checked?image.width/image.height:number('simWidth')/number('simHeight');
   const size=p.front?fitFrontWidth(engine,p,gate,aspect,number('simOverscan')):
    fitChart({width:gate.gateWidth,height:gate.gateHeight},aspect,p.sys.par.mag,number('simOverscan'),v4?'height':'cover');
   el('simWidth').value=size.width.toFixed(4);el('simHeight').value=size.height.toFixed(4);
   el('simMessage').textContent=p.front?
    'Chart fitted to the horizontal field. Top and bottom crop with wide framing.'+(size.edge?'':' Optical clipping at the edge. Width estimated from the inner field.'):
    (v4?'Chart fitted to fill the full sensor height without an added margin.':'Chart fitted to cover the sensor.');
   diagnostics?.invalidate();
  }catch(e){el('simMessage').textContent=e.message;}
 }
 el('simFit').addEventListener('click',()=>{manualSize=false;fitSource();});
 for(const id of ['simWidth','simHeight'])el(id).addEventListener('input',()=>{manualSize=true;});
 for(const id of ['simDistance','simOverscan','simMatchSensor','simResX','simResY','simRasterMode','simResolution','simAspect'])
  el(id).addEventListener('change',()=>{if(frontKey()!=='1'&&!manualSize)fitSource();});
 document.addEventListener('accuratelens-sensor-change',()=>{if(frontKey()!=='1'&&!manualSize)fitSource();});
 el('simFocus').addEventListener('change',()=>{if(el('simFocus').value==='best'){runSweep(true);return;}cancelFocus();try{if(el('simFocus').value==='current')el('simFocusOffset').value=0;else if(el('simFocus').value==='paraxial'){el('simFocusOffset').value=offset(lensAtDistance()).toFixed(6);}el('simMessage').textContent='Focus sets a pending sensor-plane offset in mm; no lens elements were moved and no image was rendered.';}catch(e){el('simMessage').textContent=e.message;}});
 el('simDistanceUnit').addEventListener('change',()=>{const unit=el('simDistanceUnit').value;const mm=number('simDistance')*(lastDistanceUnit==='m'?1000:1);el('simDistance').value=mm/(unit==='m'?1000:1);lastDistanceUnit=unit;refreshParaxial();});
 el('simDistance').addEventListener('input',()=>{focusToken++;el('simFocus').dataset.pending='false';el('simSweep').disabled=false;el('simSweepCancel').disabled=true;refreshParaxial();});
 el('simDistance').addEventListener('change',()=>{if(el('simFocus').value==='best')runSweep(true);});
 async function runSweep(applyBest){
  const token=++focusToken;el('simFocus').dataset.pending=String(applyBest);el('simSweep').disabled=true;el('simSweepCancel').disabled=false;el('simSweepResults').textContent='Offset mm / on-axis geometric RMS (mm)';
  try{const centerMm=applyBest?offset(lensAtDistance()):number('simFocusOffset');
   const result=await root.AccurateLensFocus.scan(engine,renderingLens(),{distanceMm:distance(),zoom:zoom(),centerMm,rangeMm:number('simFocusRange'),refine:applyBest,cancelled:()=>focusToken!==token,onSample:row=>{el('simSweepResults').textContent+='\n'+row.offsetMm.toFixed(5)+' / '+row.rmsMm.toFixed(6);}});
   if(result.cancelled)return;el('simFocus').dataset.pending='false';if(applyBest){el('simFocusOffset').value=result.best.offsetMm.toFixed(6);showFront();if(diagnostics)diagnostics.invalidate();}
   el('simMessage').textContent=`Best sampled on-axis sensor offset: ${result.best.offsetMm.toFixed(5)} mm.${result.boundary?' Minimum is at sweep boundary; enlarge range.':''} Lens elements unchanged.`;
  }catch(error){el('simMessage').textContent=error.message;}finally{if(token===focusToken){el('simFocus').dataset.pending='false';el('simSweep').disabled=false;el('simSweepCancel').disabled=true;}}
 }
 el('simSweep').addEventListener('click',()=>runSweep(false));
 function cancelFocus(){focusToken++;el('simFocus').dataset.pending='false';el('simSweep').disabled=false;el('simSweepCancel').disabled=true;}
 el('simSweepCancel').addEventListener('click',()=>{cancelFocus();el('simFocus').value='manual';});
 el('simFocusOffset').addEventListener('input',()=>{cancelFocus();el('simFocus').value='manual';});
 el('simApertureApply').addEventListener('click',()=>{const value=number('simAperture');if(!positive(value)){el('simMessage').textContent='Enter a positive f-number';return;}try{if(el('simTaking')?.value==='helios'){
   root.AccurateLensFocus.setAperture(engine,taking(),value,0);update();el('simMessage').textContent='Applied to Image Simulation Helios only.';return;
  }setAperture(value);}catch(error){el('simMessage').textContent=error.message;return;}el('simMessage').textContent='The prescription aperture specification was changed through the existing lens editor. Undo is available in Lens data. Explicit fixed clear apertures still apply.';});
 el('simResolution').addEventListener('change',()=>{const width=root.AccurateLensGeometry.widths[el('simResolution').value];if(width)el('simResX').value=width;syncRaster();});
 for(const id of ['simResX','simResY'])el(id).addEventListener('input',()=>{el('simResolution').value='custom';syncRaster();});
 for(const id of ['simMatchSensor','simRasterMode'])el(id).addEventListener('change',syncRaster);
 el('simSamplesPreset').addEventListener('change',()=>{if(el('simSamplesPreset').value!=='custom')el('simSamples').value=el('simSamplesPreset').value;});
 el('simSamples').addEventListener('input',()=>el('simSamplesPreset').value='custom');
 for(const id of ['simFocus','simDistance','simDistanceUnit','simFocusOffset','simSweepCancel'])el(id).addEventListener('change',showFront);
 diagnostics=root.AccurateLensDiagnostics.init({getLens:renderingLens,getConfiguration:configuration,getTexture});
 document.addEventListener('accuratelens-sensor-change',update);update();
 fetch(root.AccurateLensDefaultChart.current.source.file).then(response=>{if(!response.ok)throw Error('Default chart could not be loaded');return response.blob();}).then(async blob=>{if(!image&&sequence===0){const installed=await installSource(blob,'Timo’s Lens Lab chart V4 (default)',root.AccurateLensDefaultChart.current.chartId);if(!installed)return;if(getLens()&&getSensor())el('simFit').click();}}).catch(error=>{el('simMessage').textContent=error.message;});
 return {update(value){summary=value;update();},configuration};
}
const api={fitFrontWidth,frontSystem,sensorPixel,fitChart,planeUV,init};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensImageSetup=api;
})(typeof window!=='undefined'?window:globalThis);
