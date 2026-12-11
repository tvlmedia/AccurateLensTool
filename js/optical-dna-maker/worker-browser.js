'use strict';
importScripts('browser-host.js');let token;
self.onmessage=async({data:m})=>{if(m.action==='cancel'){if(token)token.aborted=true;return;}token={aborted:false};try{const {evaluate}=await self.loadDNAMaker,i=m.input,value=await evaluate.executeUnit(i.prescription,i.unit,i.tasks,i.recipe,{signal:token,onTask:value=>postMessage({id:m.id,event:'task',value}),onProgress:value=>postMessage({id:m.id,event:'progress',value})});postMessage({id:m.id,value});}catch(e){postMessage({id:m.id,error:e.message});}};
