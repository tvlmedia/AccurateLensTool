/* Opt-in internal API, not a chart renderer. Cancel terminates in-flight workers. */
(function(root){
'use strict';
function startDiagnostic(options,onProgress=()=>{}){
 const C=root.AccurateLensRenderCore,s=C.settings(options);
 if(!Number.isFinite(s.objectZ)||s.objectZ>=0)throw Error('Finite negative objectZ in lens units required');
 if(!s.sensor||![s.sensor.width,s.sensor.height].every(v=>Number.isFinite(v)&&v>0))throw Error('Valid sensor required');
 if(s.width*s.height*(s.spectral==='monochromatic'?20:44)>512*1024*1024)throw Error('Diagnostic accumulation exceeds 512 MiB limit');
 const warnings=new Set(),workers=[],sum=new Float32Array(s.width*s.height),squares=new Float32Array(sum.length),acceptance=new Float32Array(sum.length),throughput=new Float32Array(sum.length),reference=new Float32Array(sum.length),tiles=C.tiles(s.width,s.height,8);
 const rgb=s.spectral==='monochromatic'?null:new Float32Array(sum.length*3),referenceRGB=rgb?new Float32Array(rgb.length):null;
 const count=Math.max(1,Math.min(s.kind==='chart'?2:4,Math.trunc(s.workers||((navigator.hardwareConcurrency||2)-1))));
 const start=performance.now();let next=0,pass=0,completed=0,attempted=0,accepted=0,settled=false,resolve,reject;
 const promise=new Promise((a,b)=>{resolve=a;reject=b;});
 const close=()=>workers.forEach(w=>w.terminate());
 function fail(error){if(settled)return;settled=true;close();reject(error);}
 function dispatch(worker){
  if(settled)return;
  if(next>=tiles.length)return;
  const tile=tiles[next++],sampleCount=Math.min(4,s.samples-pass);
  worker.postMessage({type:'tile',job:{tile,sampleStart:pass,sampleCount,width:s.width,height:s.height,sensor:s.sensor,sensorOffset:s.sensorOffset||0,objectZ:s.objectZ,seed:s.seed,plane:s.plane,geometry:s.geometry,backgroundRadiance:s.backgroundRadiance,backgroundRGB:s.backgroundRGB,transmission:s.transmission,absorb:s.absorb}});
 }
 function snapshot(){return {spectral:s.spectral,rgb:rgb?Float32Array.from(rgb,v=>v/pass):null,referenceRGB:referenceRGB?Float32Array.from(referenceRGB,v=>v/pass):null,reference:Float32Array.from(reference,v=>v/pass),warnings:[...warnings],throughput:Float32Array.from(throughput,v=>v/pass),values:Float32Array.from(sum,v=>v/pass),acceptance:Float32Array.from(acceptance,v=>v/pass),standardError:Float32Array.from(sum,(v,i)=>pass>1?Math.sqrt(Math.max(0,(squares[i]-v*v/pass)/(pass-1))/pass):0),samples:pass,width:s.width,height:s.height};}
 function report(result){
  const elapsed=Math.max(.001,(performance.now()-start)/1000),total=s.width*s.height*s.samples;
  onProgress({progress:attempted/total*100,raysPerSecond:attempted/elapsed,etaSeconds:attempted?elapsed*(total-attempted)/attempted:null,attempted,accepted,samplesCompleted:pass,tile:result?.tile,elapsedSeconds:elapsed});
 }
 for(let i=0;i<count;i++){
  const worker=new Worker(new URL('render-worker.js?v=20261228-imgana1',s.baseUrl||new URL('js/',document.baseURI)));workers.push(worker);
  worker.onerror=e=>fail(Error(e.message||'Render worker failed'));
  worker.onmessage=e=>{try{
   const message=e.data;if(settled)return;
   if(message.type==='error'){fail(Error(message.error));return;}
   if(message.type==='ready'){for(const warning of message.warnings||[])warnings.add(warning);dispatch(worker);return;}
   if(message.type!=='tile')throw Error('Unknown worker response');
   const r=message.result;for(let y=0;y<r.tile.height;y++)for(let x=0;x<r.tile.width;x++){const i=(r.tile.y+y)*s.width+r.tile.x+x,j=y*r.tile.width+x;sum[i]+=r.data[j];squares[i]+=r.squares[j];acceptance[i]+=r.acceptance[j];throughput[i]+=r.throughput[j];reference[i]+=r.reference[j];if(rgb)for(let c=0;c<3;c++){rgb[i*3+c]+=r.rgb[j*3+c];referenceRGB[i*3+c]+=r.referenceRGB[j*3+c];}}
   attempted+=r.attempted;accepted+=r.accepted;completed++;
   if(completed===tiles.length){
    pass+=r.sampleCount;report(r);
    // Expose an independent progressive snapshot at a completed pass only.
    if(options.onPass)options.onPass(snapshot());
    if(pass===s.samples){settled=true;close();resolve({...snapshot(),attempted,accepted,relativeExposure:true});return;}
    completed=0;next=0;for(const w of workers)dispatch(w);
   }else{report(r);dispatch(worker);}
  }catch(error){fail(error);}};
  worker.postMessage({type:'init',lens:s.lens,zoom:s.zoom,objectZ:s.objectZ,catalogs:s.catalogs,transmission:s.transmission,absorb:s.absorb,texture:s.texture,kind:s.kind,spectral:s.spectral});
 }
 return {promise,cancel(){if(settled)return;settled=true;close();resolve({cancelled:true,attempted,accepted});}};
}
root.AccurateLensRenderPool={start:startDiagnostic,startDiagnostic};
})(typeof window!=='undefined'?window:globalThis);
