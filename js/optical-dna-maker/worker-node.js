'use strict';
const {parentPort}=require('node:worker_threads'),{executeUnit}=require('./evaluate');let token;
parentPort.on('message',async m=>{if(m.action==='cancel'){if(token)token.aborted=true;return;}token={aborted:false};try{const i=m.input,value=await executeUnit(i.prescription,i.unit,i.tasks,i.recipe,{signal:token,onTask:value=>parentPort.postMessage({id:m.id,event:'task',value}),onProgress:value=>parentPort.postMessage({id:m.id,event:'progress',value})});parentPort.postMessage({id:m.id,value});}catch(e){parentPort.postMessage({id:m.id,error:e.message});}});
