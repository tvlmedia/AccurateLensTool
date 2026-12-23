(function(root){
'use strict';
function start({lens,configuration:c,catalogs={},onPass=()=>{},onProgress=()=>{}}){
 root.AccurateLensBokehCore.validate(c);const N=c.width*c.height;if(N*64>512*1024*1024)throw Error('Bokeh buffers exceed 512 MiB budget; reduce output resolution');
 const sum=new Float64Array(N),selected=new Float64Array(N),workers=[],pending=new Map(),stats=c.sources.map(()=>({attempted:0,accepted:0,inside:0,miss:0,tir:0,clip:{},energy:0})),pupil=[];
 const begin=performance.now(),batchSize=2048;let lastPreview=0,next=0,commit=0,pass=0,target=Math.min(batchSize,c.samples),totalJobs=c.sources.length,done=0,attempted=0,accepted=0,settled=false,resolve,reject,traceMs=0;
 const promise=new Promise((a,b)=>{resolve=a;reject=b;}),close=()=>workers.forEach(w=>w.terminate());
 function snapshot(){const area=c.sensor.width*c.sensor.height/N,B=root.AccurateLensBokehCore;return {values:B.values(sum,pass,area),selectedValues:B.values(selected,pass,area),stats:JSON.parse(JSON.stringify(stats)),pupil:pupil.slice(),samples:pass,width:c.width,height:c.height,pixelArea:area,configuration:c,attempted,accepted,elapsedMs:performance.now()-begin,workerTraceMs:traceMs,memoryBytes:N*32+workers.length*2048*16};}
 function progress(){const elapsed=(performance.now()-begin)/1000,total=c.sources.length*c.samples;onProgress({attempted,accepted,percent:attempted/total*100,raysPerSecond:attempted/Math.max(.001,elapsed),acceptedPerSecond:accepted/Math.max(.001,elapsed),eta:attempted?elapsed*(total-attempted)/attempted:null,elapsed,workerTraceMs:traceMs});}
 function fail(error){if(settled)return;settled=true;close();reject(error);}
 function dispatch(){
  for(const w of workers)if(w.ready&&!w.busy&&next<totalJobs&&next-commit<2*workers.length){const id=next++,sourceId=id;w.busy=true;w.postMessage({type:'batch',id,sourceId,start:pass,count:target-pass});}
 }
 function receive(data){pending.set(data.id,data);traceMs+=data.traceMs;
  while(pending.has(commit)){const {result:r}=pending.get(commit);pending.delete(commit++);root.AccurateLensBokehCore.deposit(sum,selected,r);const s=stats[r.sourceId];for(const k of ['attempted','accepted','inside','miss','tir','energy'])s[k]+=r.stats[k]||0;for(const [k,v]of Object.entries(r.stats.clip))s.clip[k]=(s.clip[k]||0)+v;pupil.push(...r.pupil);attempted+=r.stats.attempted;accepted+=r.stats.accepted;done++;}
  progress();if(done===totalJobs){pass=target;if(pass===c.samples||performance.now()-lastPreview>=500){onPass(snapshot());lastPreview=performance.now();}if(pass===c.samples){settled=true;close();resolve({...snapshot(),complete:true});return;}target=Math.min(c.samples,pass+batchSize);next=commit=done=0;pending.clear();}
  dispatch();
 }
 const workerCount=Math.min(c.workers,c.sources.length);
 for(let i=0;i<workerCount;i++){const w=new Worker(new URL('bokeh-worker.js?v=20261223-quality',c.workerBase||new URL('js/',document.baseURI)));w.ready=false;w.busy=false;workers.push(w);w.onerror=e=>fail(Error(e.message||'Bokeh worker error'));w.onmessage=e=>{if(settled)return;try{const m=e.data;if(m.type==='error')throw Error(m.error);if(m.type==='ready'){w.ready=true;dispatch();}else if(m.type==='batch'){w.busy=false;receive(m);}else throw Error('Unexpected worker response');}catch(error){fail(error);}};w.postMessage({type:'init',lens,configuration:c,catalogs});}
 return {promise,cancel(){if(settled)return;settled=true;close();resolve({cancelled:true});}};
}
root.AccurateLensBokehPool={start};
})(typeof window!=='undefined'?window:globalThis);
