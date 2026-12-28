/* Explicitly a unit-source geometric diagnostic, not an imported-image renderer. */
(function(root){
'use strict';
function init({getLens,getConfiguration,getTexture}){
 const el=id=>document.getElementById(id);let active=null,last=null,sequence=0,preparing=false,autoTimer=null,lastFingerprint=null;
 const viewer=root.AccurateLensImageViewer.init({output:el('diagCanvas'),source:el('simSource'),inspect:(x,y)=>{if(!last)return 'No render buffer';const rawX=el('diagUpright').checked?last.width-1-x:x,rawY=el('diagUpright').checked?last.height-1-y:y;const point=last.geometry?root.AccurateLensGeometry.sensorPoint(last.geometry,rawX+.5,rawY+.5):null;const value=last.values[rawY*last.width+rawX];return `Pixel ${x}, ${y} · raw sensor pixel ${rawX}, ${rawY} · ${point?`sensor ${point[0].toFixed(4)}, ${point[1].toFixed(4)} mm`:'letterbox / no sensor coordinate'} · linear relative luminance ${value.toPrecision(6)}`;}});
 function message(text){el('diagStatus').textContent=text;}
 function cancel(){if(active||preparing){if(active)active.cancel();active=null;preparing=false;sequence++;el('diagCancel').disabled=true;el('diagRun').disabled=false;message('Cancelled. Any preview is incomplete.');}}
 function clearWide(){if(el('simWide')){el('simWide').hidden=true;el('simWideSave').disabled=true;}}
 el('simWideSave')?.addEventListener('click',()=>{
  if(!last?.complete||!last.front)return;
  const name='Lens-Lab-'+Number(last.front.ratio.toFixed(3))+'x-desqueezed.png';
  el('simWideCanvas').toBlob(blob=>{
   if(!blob)return;
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  });
 });
 function draw(){
  if(!last)return;el('diagAssumptions').textContent=(last.warnings||[]).join(' ');const view=el('diagView').value,C=root.AccurateLensRenderCore;
  const values=view==='acceptance'?last.acceptance:view==='convergence'?last.standardError:view==='irradiance'?last.throughput:last.values;
  let gain=1;
  try{
   if(view==='irradiance'||view==='image'){
    const mode=last.exposure;
    const center=C.centerReference(last.throughput,last.width,last.height);
    gain=C.exposureGain(mode,values,center);
   }else if(view==='convergence'){const max=values.reduce((a,b)=>Math.max(a,b),0);gain=max>0?1/max:1;}
  }catch(error){message(error.message);return;}
  const cv=el('diagCanvas');cv.width=last.width;cv.height=last.height;
  const context=cv.getContext('2d'),image=context.createImageData(cv.width,cv.height);
  for(let i=0;i<values.length;i++){
   const sourceIndex=el('diagUpright').checked?values.length-1-i:i;const linear=Math.max(0,values[sourceIndex]*gain),encoded=linear<=.0031308?12.92*linear:1.055*Math.pow(linear,1/2.4)-.055;
   const byte=Math.round(Math.min(1,encoded)*255);for(let c=0;c<3;c++){const v=view==='image'&&last.rgb?Math.max(0,last.rgb[sourceIndex*3+c]*gain):linear;image.data[4*i+c]=Math.round(Math.min(1,root.AccurateLensSpectral.linearToSrgb(v))*255);}image.data[4*i+3]=255;
  }
  context.putImageData(image,0,0);
  if(last.front&&last.kind==='chart'&&view==='image'&&!last.stale){
   const f=last.front,wide=el('simWideCanvas'),aspect=last.width/last.height*last.geometry.pixelAspect*f.ratio;
   const height=Math.min(last.height,8192/aspect,Math.sqrt(24000000/aspect));
   wide.width=Math.max(1,Math.round(height*aspect));wide.height=Math.max(1,Math.round(height));
   wide.getContext('2d').drawImage(cv,0,0,wide.width,wide.height);
   el('simWideTitle').textContent=Number(f.ratio.toFixed(3))+'× desqueeze · '+aspect.toFixed(2)+':1 · '+wide.width+' × '+wide.height+(last.complete?'':' · preview');
   el('simWide').hidden=false;el('simWideSave').disabled=!last.complete;
  }else clearWide();
  root.AccurateLensRenderLabel.draw(cv,last.label);
  const referenceImage=context.createImageData(cv.width,cv.height);
  for(let i=0;i<values.length;i++){const j=el('diagUpright').checked?values.length-1-i:i,v=Math.max(0,last.reference?.[j]||0),e=v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055,b=Math.round(Math.min(1,e)*255);for(let c=0;c<3;c++)referenceImage.data[i*4+c]=last.referenceRGB?Math.round(Math.min(1,root.AccurateLensSpectral.linearToSrgb(Math.max(0,last.referenceRGB[j*3+c])))*255):b;referenceImage.data[i*4+3]=255;}
  viewer.update({frame:last.geometry,referencePixels:referenceImage,referenceAvailable:last.kind==='chart'});
  el('diagLegend').textContent=view==='image'?`Geometric ${last.spectral==='monochromatic'?'monochrome':last.spectral+' colour'} image · ${last.exposure} relative exposure · linear-light source approximation`:view==='irradiance'?`Relative irradiance · ${last.exposure} exposure · display gain ${gain.toPrecision(4)} · display clips above white`:view==='acceptance'?'Ray acceptance: black = 0%, white = 100%':(last.samples<2?'Insufficient samples for a variation indicator.':'Sampling variation indicator, normalized to this preview maximum. QMC samples are correlated: this is not a statistical confidence interval.');
  el('diagExport').disabled=false;
 }
 el('diagView').addEventListener('change',draw);el('diagUpright').addEventListener('change',draw);el('simApproach').addEventListener('change',()=>{cancel();el('diagView').value=el('simApproach').value==='chart'?'image':'irradiance';});
 el('diagExport').addEventListener('click',()=>{if(!last)return;const snapshot=last,view=el('diagView').value;el('diagCanvas').toBlob(async blob=>{if(!blob)return;const raw=new Uint8Array(await blob.arrayBuffer()),frame=snapshot.geometry,bytes=frame?root.AccurateLensGeometry.pngPhysical(raw,frame.pitchX,frame.pitchY):raw;const url=URL.createObjectURL(new Blob([bytes],{type:'image/png'})),a=document.createElement('a');a.href=url;a.download=`Timos-Lens-Lab-${snapshot.kind==='chart'?'geometric-chart':'diagnostic'}-${view}-${snapshot.complete?'complete':'partial'}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},'image/png');});
 el('diagCancel').addEventListener('click',cancel);
 el('diagTransmission').addEventListener('change',()=>invalidate());
 el('diagRun').addEventListener('click',async()=>{
  const token=++sequence;
  try{
   const configuration=getConfiguration(),lens=getLens();if(!lens||!configuration.sensor)throw Error('Load a valid lens and sensor');
   const settings=root.AccurateLensRenderCore.settings(configuration.render);lastFingerprint=JSON.stringify({lens,configuration,transmission:el('diagTransmission').value});
   const label=root.AccurateLensRenderLabel.describe(root.LLE,lens,configuration.sensor,configuration.zoom??(Number(el('zoomSel').value)||0));
   const kind=el('simApproach').value==='chart'?'chart':'diagnostic';
   if(!Number.isFinite(configuration.distance)||configuration.distance<=0||!Number.isFinite(configuration.sensorOffset))throw Error('Invalid object distance or sensor offset');
   const copy=JSON.parse(JSON.stringify(lens)),scale={M:1,C:10,I:25.4}[copy.dim]||1;copy.surfaces[0].t=configuration.distance/scale;
   el('diagRun').disabled=true;el('diagCancel').disabled=false;el('diagProgress').value=0;last=null;clearWide();el('diagExport').disabled=true;el('diagCanvas').getContext('2d').clearRect(0,0,el('diagCanvas').width,el('diagCanvas').height);
   viewer.begin();
   message(kind==='chart'?'Preparing the source in linear light…':'Tracing a uniform monochromatic source…');
   preparing=kind==='chart';const texture=kind==='chart'?await getTexture():null;preparing=false;if(token!==sequence)return;
   active=root.AccurateLensRenderPool.startDiagnostic({...settings,kind,texture,plane:configuration,backgroundRadiance:background(configuration.background),backgroundRGB:[1,3,5].map(i=>root.AccurateLensSpectral.srgbToLinear(parseInt(configuration.background.slice(i,i+2),16)/255)),lens:copy,zoom:configuration.zoom??(Number(el('zoomSel').value)||0),catalogs:readCatalogs(),sensor:configuration.sensor,sensorOffset:configuration.sensorOffset,objectZ:-configuration.distance/scale,transmission:el('diagTransmission').value,
    onPass:pass=>{if(token!==sequence)return;last={...pass,front:configuration.front,label,kind,geometry:settings.geometry,exposure:settings.exposure,complete:false};draw();}},p=>{
     if(token!==sequence)return;el('diagProgress').value=p.progress;el('diagStats').textContent=`${p.progress.toFixed(1)}% · ${Math.round(p.raysPerSecond).toLocaleString()} ray attempts/s · ${p.attempted.toLocaleString()} attempts · ETA ${p.etaSeconds===null?'—':p.etaSeconds.toFixed(1)+' s'}`;
    });
   const result=await active.promise;if(token!==sequence)return;active=null;
   if(!result.cancelled){last={...result,front:configuration.front,label,kind,geometry:settings.geometry,exposure:settings.exposure,complete:true};draw();message(kind==='chart'?'Geometric chart render complete. No diffraction; RGB/spectral colour uses an approximate channel response. Accuracy is limited to the supported lens model.':'Uniform-source diagnostic complete.');}
  }catch(error){if(token===sequence)message(error.message);}
  finally{if(token===sequence){active=null;preparing=false;el('diagRun').disabled=false;el('diagCancel').disabled=true;}}
 });
 function background(hex){const channel=i=>root.AccurateLensSpectral.srgbToLinear(parseInt(hex.slice(i,i+2),16)/255);return .2126*channel(1)+.7152*channel(3)+.0722*channel(5);}
 function readCatalogs(){try{return JSON.parse(localStorage.getItem('ll-usercat')||'{}');}catch{return {};}}
 // Freeze settings per run. Edits invalidate the preview and terminate active work.
 document.addEventListener('input',event=>{if(event.target.closest('#pane-simulation')&&!event.target.closest('#diagnosticOutput'))invalidate();});
 document.addEventListener('change',event=>{if(event.target.closest('#pane-simulation')&&!event.target.closest('#diagnosticOutput'))invalidate();});
 function invalidate(){
  let fingerprint;try{fingerprint=JSON.stringify({lens:getLens(),configuration:getConfiguration(),transmission:el('diagTransmission').value});}catch(error){cancel();clearWide();if(last)last.stale=true;message(error.message);return;}
  if(fingerprint===lastFingerprint)return;
  cancel();clearWide();if(last){last.stale=true;last.complete=false;el('diagExport').disabled=true;message('Settings changed; the shown image is stale. Render again.');}
  if(el('diagAuto').checked){clearTimeout(autoTimer);autoTimer=setTimeout(()=>{if(!active&&!preparing)el('diagRun').click();},750);}
 }
 return {invalidate,sourceChanged:()=>viewer.sourceChanged()};
}
root.AccurateLensDiagnostics={init};
})(typeof window!=='undefined'?window:globalThis);
