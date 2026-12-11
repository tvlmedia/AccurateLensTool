'use strict';
const {parentPort,workerData}=require('node:worker_threads'),DNA=require('../../js/optical-dna');
(async()=>{const ctx=DNA.createContext(workerData.lens,workerData.configuration),results=[];for(const req of workerData.requests)results.push(await DNA.evaluateMetric(ctx,req.id,req.options));parentPort.postMessage(results);})().catch(error=>{throw error;});
