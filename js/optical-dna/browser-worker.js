/* Headless worker bridge. Same CommonJS core sources; no DOM, canvas, UI or scheduler. */
'use strict';
const modules=['data','fields','backend','registry','context','moments','adapters','quality','convergence','schema','index','sha256','browser-worker','aiming','sampling','reliability','response-map','response-capture','character','character-math','character-contours','character-definitions','character-protocols','character-compare'],engineFiles=['data/glass.js','data/absorb.js','js/engine.js','js/render-core.js','js/apertures.js','js/focus-search.js','js/bokeh-core.js'];
const normalize=(...parts)=>{const a=[];for(const p of parts.join('/').split('/')){if(!p||p==='.')continue;if(p==='..')a.pop();else a.push(p);}return '/'+a.join('/');};
const texts=new Map(),loaded=new Map(),contexts=new Map(),jobs=new Map();let DNA;
self.setImmediate=fn=>setTimeout(fn,0);
const ready=(async()=>{
 const paths=[...engineFiles,...modules.map(n=>'js/optical-dna/'+n+'.js')];await Promise.all(paths.map(async p=>{const response=await fetch(new URL('../../'+p,self.location.href));if(!response.ok)throw Error('Missing core dependency '+p);texts.set('/'+p,await response.text());}));
 function load(name,dir='/js/optical-dna'){
  if(name==='node:path')return {join:normalize};if(name==='node:fs')return {readFileSync:p=>{const v=texts.get(normalize(p));if(v===undefined)throw Error('Unknown source '+p);return v;}};
  if(name==='node:crypto')return {createHash(algorithm){
   if(algorithm!=='sha256')throw Error('Unsupported content hash');let text='';
   const object={update(value){text+=value;return object;},digest(format){if(format!=='hex')throw Error('Only hex identity supported');return load('./sha256',dir).sha256(text);}};return object;
  }};
  const path=normalize(dir,name.endsWith('.js')?name:name+'.js');if(loaded.has(path))return loaded.get(path).exports;const text=texts.get(path);if(text===undefined)throw Error('Missing module '+path);const module={exports:{}};loaded.set(path,module);new Function('require','module','exports','__dirname',text)(n=>load(n,path.slice(0,path.lastIndexOf('/'))),module,module.exports,path.slice(0,path.lastIndexOf('/')));return module.exports;
 }
 DNA=load('./index');return DNA;
})();
self.onmessage=async event=>{const m=event.data;if(m.action==='cancel'){const token=jobs.get(m.target);if(token)token.aborted=true;self.postMessage({id:m.id,result:{cancelRequested:!!token}});return;}
 const token={aborted:false};jobs.set(m.id,token);try{await ready;let result;if(m.action==='create'){const context=DNA.createContext(m.prescription,m.configuration||{});contexts.set(context.id,context);result={contextId:context.id,identity:context.identity,readiness:context.readiness};}
 else if(m.action==='list')result=DNA.listMetrics();else if(m.action==='restore')result=DNA.restoreSnapshot(m.snapshot);else{const context=contexts.get(m.contextId);if(!context)throw Error('Unknown worker context');const hooks={signal:token,onProgress:p=>self.postMessage({id:m.id,progress:p})};if(m.action==='response')result=await DNA.responseMaps.capture(context,m.options||{},hooks);else if(m.action==='metric')result=await DNA.evaluateMetric(context,m.metricId,m.options||{},hooks);else if(m.action==='group')result=await DNA.evaluateGroup(context,m.metricIds,m.options||{},hooks);else if(m.action==='profile')result=await DNA.generateProfile(context,m.requests,hooks);else if(m.action==='release')result={released:contexts.delete(m.contextId)};else throw Error('Unknown core worker action');}self.postMessage({id:m.id,result});
 }catch(error){self.postMessage({id:m.id,error:error.message});}finally{jobs.delete(m.id);}};
