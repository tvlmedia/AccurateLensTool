(function(root){
'use strict';
function init({engine:E,getLens,getSensor,getZoom}){
 const el=id=>document.getElementById(id),B=root.AccurateLensBokehCore,Scenes=root.AccurateLensBokehScenes,G=root.AccurateLensGeometry,Q=root.AccurateLensBokehQuality,num=id=>Number(el(id).value);
 let active=null,last=null,A=null,generation=0,sceneKey=null,metrics=null;
 const mount=el('bkViewerMount'),copy=el('imageViewer').cloneNode(true);for(const node of [copy,...copy.querySelectorAll('[id]')])if(node.id){node.dataset.viewerId=node.id;node.id='bkV'+node.id;}
 mount.append(copy);const ve=id=>mount.querySelector('[data-viewer-id="'+id+'"]'),output=ve('diagCanvas'),reference=ve('simSource');reference.width=reference.height=1;
 ve('sourceViewerLabel').textContent='Stored render A';ve('viewerReference').querySelector('[value=original]').textContent='Stored A';ve('viewerReference').querySelector('[value=registered]').textContent='Stored A · comparison';copy.querySelector('p.muted').textContent='Raw sensor coordinates and relative irradiance are retained. A/B compares captured render configurations. PNG contains full render metadata and excludes the overlay.';
 const overlay=document.createElement('canvas');overlay.style.pointerEvents='none';ve('renderViewport').append(overlay);
 new MutationObserver(()=>{overlay.style.cssText=output.style.cssText+';pointer-events:none;';}).observe(output,{attributes:true,attributeFilter:['style']});
 const viewer=root.AccurateLensImageViewer.init({output,source:reference,scope:mount,inspect:(x,y)=>{if(!last)return 'No bokeh buffer';const i=ve('diagUpright').checked?last.values.length-1-(y*last.width+x):y*last.width+x,rx=i%last.width,ry=Math.floor(i/last.width);return `Pixel ${x}, ${y} · sensor ${((rx+.5)/last.width-.5)*last.configuration.sensor.width} / ${( .5-(ry+.5)/last.height)*last.configuration.sensor.height} mm · linear relative irradiance ${last.values[i].toPrecision(6)}`;}});
 ve('viewerCompare').value='render';ve('viewerCompare').dispatchEvent(new Event('change'));
 function message(t){el('bkStatus').textContent=t;}
 function scene(){const p={scene:el('bkScene').value,seed:num('bkSeed')};for(const [key,id]of Object.entries({cols:'Cols',rows:'Rows',border:'Border',spacingX:'SpacingX',spacingY:'SpacingY',distance:'Distance',diameter:'Diameter',intensity:'Intensity',near:'Near',far:'Far',depthStep:'DepthStep',frontX:'FrontX',backX:'BackX',frontY:'FrontY',backY:'BackY',frontIntensity:'FrontIntensity',backIntensity:'BackIntensity',pointX:'PointX',pointY:'PointY'}))p[key]=num('bk'+id);return p;}
 function takingLens(){
  if(el('bkTaking').value!=='helios')return getLens();
  const sample=root.LL_SAMPLES.find(s=>s.file==='Helios-44_59mm_F2.zmx');
  if(!sample)throw Error('Missing Helios 59 mm sample');
  return E.parseZmx(sample.text,sample.file);
 }
 function configuration(){const sensor=getSensor();if(!sensor)throw Error('Valid shared sensor required');const {width,height}=Q.raster(num('bkWidth'),num('bkHeight'),sensor),s=scene();let c={width,height,stockPair:B.stockPairs[el('bkFront').value]?el('bkFront').value:null,frontSqueeze:num('bkFront')||1,samples:num('bkSamples'),workers:num('bkWorkers'),seed:num('bkSeed'),focusDistance:num('bkFocusDistance'),focusMode:el('bkFocusMode').value,sensorOffset:num('bkSensorOffset'),fNumber:num('bkFNumber')||null,wavelength:num('bkWavelength'),transmission:el('bkTransmission').value,absorb:el('bkAbsorb').checked,sensor:B.clone(sensor),sources:Scenes.sources(s),selected:num('bkSelected'),zoom:el('bkTaking').value==='helios'?0:getZoom()||0,scene:s,renderQuality:{resolution:el('bkResolution').value,detail:el('bkQuality').value}};
  if(A){if(el('bkLockScene').checked){c.sources=B.clone(A.configuration.sources);c.scene=B.clone(A.configuration.scene);}if(el('bkLockSeed').checked)c.seed=A.configuration.seed;if(el('bkLockCamera').checked)for(const k of ['focusDistance','focusMode','sensorOffset'])c[k]=A.configuration[k];}
  if(!Number.isInteger(c.selected)||c.selected<0||c.selected>=c.sources.length)throw Error('Selected source index outside scene');return B.validate(c);
 }
 function renderSettings(applyQuality=false){
  try{
   const sensor=getSensor();if(!sensor)return;
   const raster=Q.raster(num('bkWidth'),num('bkHeight'),sensor);
   for(const option of el('bkResolution').options){if(!Q.resolutions[option.value])continue;let supported=false;try{supported=Q.raster(Q.resolutions[option.value],0,sensor).supported;}catch{}option.disabled=!supported;}
   if(applyQuality&&el('bkQuality').value!=='custom')el('bkSamples').value=Q.samples(el('bkQuality').value,raster.width,raster.height);
   const count=A&&el('bkLockScene').checked?A.configuration.sources.length:Scenes.sources(scene()).length,samples=num('bkSamples');
   el('bkRenderPlan').textContent=`${raster.width.toLocaleString()} × ${raster.height.toLocaleString()} px · ${sensor.name||'Custom sensor'} · ${samples.toLocaleString()} rays / source · ${count.toLocaleString()} light sources · ${(count*samples).toLocaleString()} total ray attempts.${raster.supported?'':' This resolution exceeds the render memory budget; choose a lower resolution.'}${samples<Q.samples('balanced',raster.width,raster.height)?' Low ray density: choose Balanced or Smooth for cleaner circles.':''}`;
  }catch(error){el('bkRenderPlan').textContent=error.message;}
 }
 el('bkResolution').addEventListener('change',()=>{const width=Q.resolutions[el('bkResolution').value];if(width){el('bkWidth').value=width;el('bkHeight').value=0;}renderSettings(true);});
 el('bkQuality').addEventListener('change',()=>renderSettings(true));
 for(const id of ['bkWidth','bkHeight'])el(id).addEventListener('input',()=>{el('bkResolution').value='custom';renderSettings(true);});
 el('bkSamples').addEventListener('input',()=>{el('bkQuality').value='custom';renderSettings();});
 for(const type of ['input','change'])el('pane-bokeh').addEventListener(type,()=>renderSettings());
 function gainFor(v){if(A&&el('bkLockExposure').checked)return A.gain;const gain=num('bkGain');if(!(gain>0&&Number.isFinite(gain)))throw Error('Positive display gain required');return gain*(el('bkExposure').value==='auto'?root.AccurateLensRenderCore.exposureGain('auto',v):1);}
 function image(values,width,height,gain,upright){const context=output.getContext('2d'),im=context.createImageData(width,height);for(let i=0;i<values.length;i++){const linear=Math.max(0,values[upright?values.length-1-i:i]*gain),encoded=linear<=.0031308?linear*12.92:1.055*linear**(1/2.4)-.055,b=Math.round(Math.min(1,encoded)*255);im.data[4*i]=im.data[4*i+1]=im.data[4*i+2]=b;im.data[4*i+3]=255;}return im;}
 function draw(){if(!last)return;try{
  const upright=ve('diagUpright').checked;last.gain=gainFor(last.values);output.width=last.width;output.height=last.height;output.getContext('2d').putImageData(image(last.values,last.width,last.height,last.gain,upright),0,0);
  const ratio=last.configuration.frontSqueeze;
  el('bkWide').hidden=ratio===1;
  el('bkWideSave').disabled=!last.complete;
  if(ratio>1){
   const wide=el('bkWideCanvas'),sensor=last.configuration.sensor;
   const aspect=ratio*sensor.width/sensor.height;
   wide.width=Math.min(8192,Math.round(last.height*aspect),Math.round(last.width*ratio));
   wide.height=Math.max(1,Math.round(wide.width/aspect));
   wide.getContext('2d').drawImage(output,0,0,wide.width,wide.height);
   el('bkWideTitle').textContent=Number(ratio.toFixed(3))+'× desqueeze · '+aspect.toFixed(2)+':1'+(last.complete?'':' · preview');
  }
  root.AccurateLensRenderLabel.draw(output,last.label);
  const sensor=last.configuration.sensor,frame=G.frame(sensor,last.width,last.height,{match:false,mode:'nonsquare'});last.frame=frame;
  const compatible=A&&A.width===last.width&&A.height===last.height;let ref=null;if(compatible){ref=image(A.values,A.width,A.height,A.gain,upright);reference.width=A.width;reference.height=A.height;reference.getContext('2d').putImageData(ref,0,0);root.AccurateLensRenderLabel.draw(reference,A.label);ref=reference.getContext('2d').getImageData(0,0,reference.width,reference.height);}
  viewer.update({frame,referenceFrame:A?.frame||frame,referencePixels:ref,referenceAvailable:!!compatible});if(A&&!compatible)message('A/B requires matching output raster dimensions; A configuration retained.');
  ve('sourceViewerLabel').textContent=A?'Stored A · '+A.configuration.sensor.name:'Store a completed render as A';
  metrics=root.AccurateLensBokehMetrics.measure(last.selectedValues,last.values,last.width,last.height,sensor,last.stats[last.configuration.selected]);const f=v=>Number.isFinite(v)?v.toPrecision(6):'undefined';el('bkMetrics').textContent=metrics.centroidMm?[`Source ${last.configuration.selected} · ${metrics.reliable?'sampling checks passed':'UNRELIABLE / inspect flags'}`, ...metrics.flags,`Centroid X/Y: ${metrics.centroidMm.map(f).join(' / ')} mm`,`Equivalent diameter: ${f(metrics.equivalentDiameterMm)} mm · major/minor: ${f(metrics.majorMm)} / ${f(metrics.minorMm)} mm`,`Horizontal/vertical threshold extent: ${metrics.extentMm.map(f).join(' / ')} mm`,`Aspect: ${f(metrics.aspect)} · orientation: ${f(metrics.orientationDeg)}° · circularity: ${f(metrics.circularity)}`,`Captured relative power: ${f(metrics.energy)} · ray acceptance: ${f(metrics.acceptance*100)}% · sensor acceptance: ${f(metrics.sensorAcceptance*100)}%`,`Edge / centre irradiance: ${f(metrics.edgeCentre)}`,`Rejected at surfaces: ${Object.entries(metrics.clip).map(([k,v])=>'S'+k+': '+v).join(', ')||'none'}`,`Full linear metrics and radial profile are included in configuration export.`].join('\n'):metrics.flags.join('\n');drawPupil();drawProfile();drawOverlay();ve('diagExport').disabled=!last.complete;el('bkCapture').disabled=!last.complete;el('bkConfigExport').disabled=false;
 }catch(error){message(error.message);}}
 function drawOverlay(){overlay.width=output.width;overlay.height=output.height;overlay.style.cssText=output.style.cssText+';pointer-events:none;';if(!el('bkOverlay').checked||!metrics?.centroidMm)return;const ctx=overlay.getContext('2d'),s=last.configuration.sensor,flip=ve('diagUpright').checked?-1:1,x=(flip*metrics.centroidMm[0]/s.width+.5)*last.width,y=(.5-flip*metrics.centroidMm[1]/s.height)*last.height;ctx.strokeStyle='#ffbb33';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-8,y);ctx.lineTo(x+8,y);ctx.moveTo(x,y-8);ctx.lineTo(x,y+8);ctx.stroke();ctx.save();ctx.translate(x,y);ctx.scale(last.width/s.width,last.height/s.height);ctx.rotate(-metrics.orientationDeg*Math.PI/180);ctx.lineWidth=s.width/last.width;ctx.beginPath();ctx.ellipse(0,0,metrics.majorMm/2,metrics.minorMm/2,0,0,2*Math.PI);ctx.stroke();ctx.restore();}
 function drawPupil(){const cv=el('bkPupil'),ctx=cv.getContext('2d');ctx.fillStyle='#101216';ctx.fillRect(0,0,cv.width,cv.height);const bound=last.bound*last.unit*2,k=Math.min(cv.width,cv.height)/(2*bound);let outside=0;for(const [x,y,ok]of last.pupil){if(Math.abs(x)>bound||Math.abs(y)>bound){outside++;continue;}ctx.fillStyle=ok?'#58d4a0':'#ee666688';ctx.fillRect(cv.width/2+x*k,cv.height/2-y*k,2,2);}ctx.fillStyle='#ddd';ctx.fillText(`±${bound.toFixed(2)} mm · ${last.pupil.length} directions · ${outside} outside plot`,6,14);}
 function drawProfile(){const cv=el('bkProfile'),ctx=cv.getContext('2d');ctx.fillStyle='#101216';ctx.fillRect(0,0,cv.width,cv.height);if(!metrics?.profile)return;const max=Math.max(...metrics.profile.map(b=>b.meanIrradiance||0));ctx.strokeStyle='#58d4a0';ctx.beginPath();metrics.profile.forEach((b,i)=>{const x=20+i*(cv.width-40)/11,y=cv.height-25-(b.meanIrradiance||0)/Math.max(1e-30,max)*(cv.height-45);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();ctx.fillStyle='#ddd';ctx.fillText('Radial relative irradiance · r / equivalent radius: 0 → 2',6,cv.height-6);}
 function cancel(reason='Cancelled; preview incomplete.'){if(active){active.cancel();active=null;generation++;if(last)last.complete=false;el('bkWideSave').disabled=true;el('bkWide').hidden=true;el('bkRun').disabled=false;el('bkCancel').disabled=true;message(reason);ve('diagExport').disabled=true;el('bkCapture').disabled=true;}}
 async function absorption(){if(!el('bkAbsorb').checked)return;if(!root.LL_ABSORB)await new Promise((resolve,reject)=>{const tag=document.createElement('script');tag.src='data/absorb.js';tag.onload=resolve;tag.onerror=()=>reject(Error('Could not load absorption catalogue'));document.head.append(tag);});E.setAbsorption(root.LL_ABSORB);}
 el('bkRun').addEventListener('click',async()=>{cancel();const token=++generation;try{
  await absorption();if(token!==generation)return;const c=configuration(),raw=B.clone(takingLens()),prepared=B.prepare(E,raw,c);if(c.stockPair)c.frontSqueeze=prepared.adapter.ratio;last=null;metrics=null;viewer.begin();el('bkRun').disabled=true;el('bkCancel').disabled=false;el('bkCapture').disabled=true;ve('diagExport').disabled=true;el('bkProgress').value=0;el('bkWarnings').textContent=prepared.warnings.join(' ');message(`Tracing ${c.sources.length} physical emitters; ${c.sources.length*c.samples} primary attempts. ${A?'Comparison locks applied as selected.':''}`);
  let catalogs={};try{catalogs=JSON.parse(localStorage.getItem('ll-usercat')||'{}');}catch{}
  const label=root.AccurateLensRenderLabel.describe(E,prepared.adapter?raw:prepared.lens,c.sensor,c.zoom,{apertureChanged:c.fNumber!==null});
  if(prepared.adapter)label.lens+=' · '+Number(prepared.adapter.ratio.toFixed(3))+'× front';
  el('bkWide').hidden=true;
  const adopt=r=>{last={...r,label,configuration:c,rawLens:raw,effectiveLens:prepared.lens,warnings:prepared.warnings,bound:prepared.bound,unit:prepared.unit,complete:!!r.complete,build:'20261211-timos1',timestamp:new Date().toISOString()};draw();};
  active=root.AccurateLensBokehPool.start({lens:raw,configuration:c,catalogs,onPass:r=>{if(token===generation)adopt(r);},onProgress:p=>{if(token!==generation)return;el('bkProgress').value=p.percent;el('bkStats').textContent=`${p.percent.toFixed(1)}% · ${Math.round(p.raysPerSecond).toLocaleString()} attempts/s · ${Math.round(p.acceptedPerSecond).toLocaleString()} accepted/s · ETA ${p.eta===null?'—':p.eta.toFixed(1)+' s'} · ${p.attempted.toLocaleString()} attempts`;}});
  const result=await active.promise;if(token!==generation)return;active=null;if(!result.cancelled){adopt(result);message(`Complete · ${c.sources.length} sources · ${(result.elapsedMs/1000).toFixed(2)} s · estimated accumulation/buffer footprint ${(result.memoryBytes/1048576).toFixed(1)} MiB (not whole browser memory). Geometric monochrome; independent accuracy validation pending.`);}
 }catch(error){if(token===generation)message(error.message);}finally{if(token===generation){active=null;el('bkRun').disabled=false;el('bkCancel').disabled=true;}}});
 el('bkCancel').addEventListener('click',()=>cancel());el('bkCapture').addEventListener('click',()=>{if(!last?.complete)return;A={...last,values:last.values.slice(),selectedValues:last.selectedValues.slice(),configuration:B.clone(last.configuration),rawLens:B.clone(last.rawLens),effectiveLens:B.clone(last.effectiveLens),gain:last.gain};message('A captured with complete prescription/configuration and linear image. Change a setting or lens, then render B.');draw();});
 const metadata=()=>({build:last.build,timestamp:last.timestamp,complete:last.complete,label:last.label,configuration:last.configuration,loadedPrescription:last.rawLens,effectiveRenderPrescription:last.effectiveLens,warnings:last.warnings,display:{gain:last.gain,upright:ve('diagUpright').checked},diagnostics:metrics,samples:last.samples,stats:last.stats});
 function download(bytes,type,name){const url=URL.createObjectURL(new Blob([bytes],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
 el('bkWideSave').addEventListener('click',()=>{
  if(!last?.complete||!(last.configuration.frontSqueeze>1))return;
  const data={...metadata(),view:'nominal desqueeze'},ratio=last.configuration.frontSqueeze;
  el('bkWideCanvas').toBlob(async blob=>download(root.AccurateLensBokehExport.pngConfig(new Uint8Array(await blob.arrayBuffer()),data),'image/png','Bokeh-'+ratio+'x-desqueezed.png'));
 });
 el('bkFrontDemo').addEventListener('click',()=>demo(false));
 el('bkHeliosDemo').addEventListener('click',()=>demo(true));
 function demo(helios){
  if(helios){
   el('bkTaking').value='helios';
   el('bkAbsorb').checked=false;
   el('bkWavelength').value=587.5618;
   el('bkIntensity').value=1;
   el('bkLockExposure').checked=false;
   el('bkExposure').value='auto';
   update();
  }
  for(const key of ['bkLockScene','bkLockCamera'])el(key).checked=false;
  const settings={Front:helios?"wide":2,Scene:'grid',Cols:5,Rows:3,SpacingX:750,SpacingY:650,Distance:10000,Diameter:0,FocusMode:'paraxial',FocusDistance:2000,SensorOffset:0,Selected:7,Resolution:'preview',Width:960,Height:0,Quality:'custom',Samples:65536,FNumber:0};
  for(const [key,value] of Object.entries(settings))el('bk'+key).value=value;
  el('bkFront').dispatchEvent(new Event('change',{bubbles:true}));
  message('2× front · 5 × 3 point sources at 10 m · focus 2 m. Click Render bokeh.');
 }
 el('bkConfigExport').addEventListener('click',()=>{if(last)download(JSON.stringify(metadata(),null,2),'application/json','Timos-Lens-Lab-bokeh-config.json');});
 ve('diagExport').addEventListener('click',()=>{if(!last?.complete)return;const data=metadata(),frame=last.frame;output.toBlob(async blob=>{if(!blob)return;const physical=G.pngPhysical(new Uint8Array(await blob.arrayBuffer()),frame.pitchX,frame.pitchY);download(root.AccurateLensBokehExport.pngConfig(physical,data),'image/png','Timos-Lens-Lab-bokeh.png');},'image/png');});
 for(const id of ['bkGain','bkExposure','bkLockExposure','bkOverlay'])el(id).addEventListener('change',draw);ve('diagUpright').addEventListener('change',draw);
 el('bkScene').addEventListener('change',()=>{const p=Scenes.presets[el('bkScene').value];for(const k of ['cols','rows','spacingX','spacingY'])el('bk'+k[0].toUpperCase()+k.slice(1)).value=p[k];el('bkSelected').value=0;message('Physical scene preset selected; no sensor fit applied.');});
 function magnification(){const c=configuration(),P=B.prepare(E,takingLens(),c),lens=B.clone(P.lens);
 if(P.adapter){
  const D=num('bkDistance')/P.unit;
  return [0,1].map(axis=>{
   const hit=(x,u)=>{const a=Math.atan(u),v=Math.sin(a),r=E.traceRay(P.S,0,axis?0:x,axis?x:0,-D,axis?0:v,axis?v:0,Math.cos(a),0,{rec:true,defocus:c.sensorOffset/P.unit});
    if(!r.ok)throw Error('Cannot estimate front-adapter framing');
    return [r.path[P.S.stop][axis],axis?r.y:r.x];};
   const a=hit(.01,0),b=hit(0,.01/D);
   return Math.abs((a[1]-b[1]*a[0]/b[0])/.01);
  });
 }
 lens.surfaces[0].t=num('bkDistance')/P.unit;const S=E.buildSystem(lens);if(S.errors.length)throw Error(S.errors.join('; '));return [Math.abs(S.par.mag),Math.abs(S.par.mag)];}
 el('bkFit').addEventListener('click',()=>{try{if(A&&el('bkLockScene').checked)throw Error('Unlock scene to A before changing geometry');const p=scene(),mag=magnification(),fit=Scenes.fit(getSensor(),mag[0],p);el('bkSpacingX').value=fit.spacingX;el('bkSpacingY').value=Scenes.fit(getSensor(),mag[1],p).spacingY;message('Physical spacing explicitly fitted to 90% of the sensor using paraxial magnification. Prescription unchanged; off-axis aberrations can alter framing.');}catch(error){message(error.message);}});
 el('bkPlace').addEventListener('click',()=>{try{const sensor=getSensor(),mag=magnification(),p=el('bkPosition').value,xy={center:[0,0],mid:[.5,0],horizontal:[1,0],vertical:[0,1],corner:[1,1]}[p];el('bkPointX').value=xy[0]*sensor.width/2/mag[0];el('bkPointY').value=xy[1]*sensor.height/2/mag[1];message('Single-source physical position explicitly set by paraxial projection.');}catch(error){message(error.message);}});
 function bokehLayout(){
  const pane=el('frontLayout');if(!pane)return;
  pane.hidden=el('bkFront').value==='1';
  el('layoutFrontState').textContent=pane.hidden?'Bokeh · front adapter off':'Bokeh · X / Y';
  if(pane.hidden)return;
  try{
   const c=configuration(),p=B.prepare(E,takingLens(),c);
   root.AccurateLensFrontLayout.draw(E,{sys:p.S,scale:p.unit,front:p.adapter},c.sensorOffset,c.sensor,'Bokeh');
  }catch(e){el('frontDiagram').replaceChildren();el('frontCaption').textContent=e.message;}
 }
 el('pane-bokeh').addEventListener('change',event=>{
  if(['bkTaking','bkFront','bkFocusMode','bkFocusDistance','bkSensorOffset','bkFNumber','bkWavelength'].includes(event.target.id))bokehLayout();
 });
 el('bkRun').addEventListener('click',bokehLayout);
 el('layoutBk')?.addEventListener('click',bokehLayout);
 el('bkShowLayout')?.addEventListener('click',()=>{document.querySelector('[data-tab="layout"]').click();bokehLayout();el('layoutHelios').scrollIntoView({block:'nearest'});});
 el('bkTaking').addEventListener('change',update);
 function update(){const lens=takingLens(),sensor=getSensor();el('bkLens').textContent=lens?`${lens.title||'Loaded lens'} · ${sensor?.name||'custom sensor'} ${sensor?.width} × ${sensor?.height} mm · physical geometry never refitted by sensor choice.`:'Load a lens';const key=JSON.stringify({lens,sensor});if(sceneKey&&sceneKey!==key){cancel('Lens/sensor changed; old preview is stale. Render again.');if(last){last.complete=false;el('bkWideSave').disabled=true;el('bkWide').hidden=true;el('bkCapture').disabled=true;ve('diagExport').disabled=true;}}sceneKey=key;renderSettings(true);}
 el('pane-bokeh').addEventListener('input',event=>{if(event.target.closest('#bkViewerMount')||['bkGain','bkExposure','bkOverlay','bkLockExposure'].includes(event.target.id))return;cancel('Settings changed; render again.');if(last){last.complete=false;el('bkWideSave').disabled=true;el('bkWide').hidden=true;ve('diagExport').disabled=true;el('bkCapture').disabled=true;}});
 el('pane-bokeh').addEventListener('change',event=>{if(event.target.closest('#bkViewerMount')||['bkGain','bkExposure','bkOverlay','bkLockExposure'].includes(event.target.id))return;cancel('Settings changed; render again.');if(last){last.complete=false;el('bkWideSave').disabled=true;el('bkWide').hidden=true;ve('diagExport').disabled=true;el('bkCapture').disabled=true;}});
 document.addEventListener('accuratelens-sensor-change',update);return {update};
}
root.AccurateLensBokehUI={init};
})(typeof window!=='undefined'?window:globalThis);
