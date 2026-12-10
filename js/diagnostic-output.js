/* Explicitly a unit-source geometric diagnostic, not an imported-image renderer. */
(function(root){
'use strict';
function init({getLens,getConfiguration}){
 const el=id=>document.getElementById(id);let active=null,last=null,zoom=1,sequence=0;
 function message(text){el('diagStatus').textContent=text;}
 function cancel(){if(active){active.cancel();active=null;sequence++;el('diagCancel').disabled=true;el('diagRun').disabled=false;message('Cancelled. Any preview is incomplete.');}}
 function draw(){
  if(!last)return;const view=el('diagView').value,C=root.AccurateLensRenderCore;
  const values=view==='acceptance'?last.acceptance:view==='convergence'?last.standardError:last.values;
  let gain=1;
  try{
   if(view==='irradiance'){
    const mode=last.exposure;
    const center=last.values[Math.floor(last.height/2)*last.width+Math.floor(last.width/2)];
    gain=C.exposureGain(mode,values,center);
   }else if(view==='convergence'){const max=values.reduce((a,b)=>Math.max(a,b),0);gain=max>0?1/max:1;}
  }catch(error){message(error.message);return;}
  const cv=el('diagCanvas');cv.width=last.width;cv.height=last.height;
  const context=cv.getContext('2d'),image=context.createImageData(cv.width,cv.height);
  for(let i=0;i<values.length;i++){
   const linear=Math.max(0,values[i]*gain),encoded=linear<=.0031308?12.92*linear:1.055*Math.pow(linear,1/2.4)-.055;
   const byte=Math.round(Math.min(1,encoded)*255);image.data[4*i]=image.data[4*i+1]=image.data[4*i+2]=byte;image.data[4*i+3]=255;
  }
  context.putImageData(image,0,0);cv.style.width=last.width*zoom+'px';cv.style.height=last.height*zoom+'px';
  el('diagLegend').textContent=view==='irradiance'?`Relative irradiance · ${last.exposure} exposure · display gain ${gain.toPrecision(4)} · display clips above white`:view==='acceptance'?'Ray acceptance: black = 0%, white = 100%':(last.samples<2?'Insufficient samples for a variation indicator.':'Sampling variation indicator, normalized to this preview maximum. QMC samples are correlated: this is not a statistical confidence interval.');
  el('diagExport').disabled=false;
 }
 el('diagView').addEventListener('change',draw);
 el('diagZoom').addEventListener('change',()=>{zoom=Number(el('diagZoom').value);draw();});
 el('diagOne').addEventListener('click',()=>{zoom=1;el('diagZoom').value='1';draw();});
 el('diagExport').addEventListener('click',()=>{if(!last)return;el('diagCanvas').toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`AccurateLens-${el('diagView').value}-diagnostic-${last.complete?'complete':'partial'}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},'image/png');});
 el('diagCancel').addEventListener('click',cancel);
 el('diagTransmission').addEventListener('change',cancel);
 el('diagRun').addEventListener('click',async()=>{
  const token=++sequence;
  try{
   const configuration=getConfiguration(),lens=getLens();if(!lens||!configuration.sensor)throw Error('Load a valid lens and sensor');
   const settings=root.AccurateLensRenderCore.settings(configuration.render);
   if(settings.spectral!=='monochromatic')throw Error('This diagnostic currently requires Monochromatic. RGB/spectral image integration is not implemented.');
   if(settings.width*settings.height*settings.samples>10000000)throw Error('Experimental diagnostic limit: 10 million attempted rays. Reduce resolution or samples.');
   if(!Number.isFinite(configuration.distance)||configuration.distance<=0||!Number.isFinite(configuration.sensorOffset))throw Error('Invalid object distance or sensor offset');
   const copy=JSON.parse(JSON.stringify(lens)),scale={M:1,C:10,I:25.4}[copy.dim]||1;copy.surfaces[0].t=configuration.distance/scale;
   el('diagRun').disabled=true;el('diagCancel').disabled=false;el('diagProgress').value=0;last=null;el('diagExport').disabled=true;el('diagCanvas').getContext('2d').clearRect(0,0,el('diagCanvas').width,el('diagCanvas').height);
   message('Tracing a uniform monochromatic source. The imported texture is NOT being rendered.');
   active=root.AccurateLensRenderPool.startDiagnostic({...settings,lens:copy,zoom:Number(el('zoomSel').value)||0,catalogs:readCatalogs(),sensor:configuration.sensor,sensorOffset:configuration.sensorOffset,objectZ:-configuration.distance/scale,transmission:el('diagTransmission').value,
    onPass:pass=>{if(token!==sequence)return;last={...pass,exposure:settings.exposure,complete:false};draw();}},p=>{
     if(token!==sequence)return;el('diagProgress').value=p.progress;el('diagStats').textContent=`${p.progress.toFixed(1)}% · ${Math.round(p.raysPerSecond).toLocaleString()} ray attempts/s · ${p.attempted.toLocaleString()} attempts · ETA ${p.etaSeconds===null?'—':p.etaSeconds.toFixed(1)+' s'}`;
    });
   const result=await active.promise;if(token!==sequence)return;active=null;
   if(!result.cancelled){last={...result,exposure:settings.exposure,complete:true};draw();message('Diagnostic complete. This is lens throughput under a uniform monochromatic source, not a simulated chart image.');}
  }catch(error){if(token===sequence)message(error.message);}
  finally{if(token===sequence){active=null;el('diagRun').disabled=false;el('diagCancel').disabled=true;}}
 });
 function readCatalogs(){try{return JSON.parse(localStorage.getItem('ll-usercat')||'{}');}catch{return {};}}
 // Freeze settings per run. Edits invalidate the preview and terminate active work.
 document.addEventListener('input',event=>{if(event.target.closest('#pane-simulation')&&!event.target.closest('#diagnosticOutput'))cancel();});
 document.addEventListener('change',event=>{if(event.target.closest('#pane-simulation')&&!event.target.closest('#diagnosticOutput'))cancel();});
 return {invalidate:cancel};
}
root.AccurateLensDiagnostics={init};
})(typeof window!=='undefined'?window:globalThis);
