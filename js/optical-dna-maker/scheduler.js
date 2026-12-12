'use strict';
const DNA=require('../optical-dna'),D=require('../optical-dna/data'),R=require('./recipes'),P=require('./planner'),Profile=require('./profile');
async function run(prescription,recipe,options={}){
 const t0=performance.now(),r=R.canonical(recipe),plan=options.plan||P.plan(prescription,r);
 if(plan.recipeHash!==R.hash(r)||plan.prescriptionHash!==DNA.snapshot(prescription).hash)throw Error('Stale plan/prescription');
 const workers=options.workers??r.execution.workers;
 if(!Number.isInteger(workers)||workers<1||workers>8)throw Error('Worker count must be 1–8');
 const selected=options.taskIds?new Set(options.taskIds):null,workUnits=plan.units.map(u=>({...u,taskIds:u.taskIds.filter(id=>!selected||selected.has(id))})).filter(u=>u.taskIds.length);
 const scheduledRayAttempts=plan.tasks.filter(t=>!selected||selected.has(t.taskId)).reduce((n,t)=>n+t.requestedRayAttempts,0),maxRayAttempts=options.maxRayAttempts??scheduledRayAttempts;if(!Number.isSafeInteger(maxRayAttempts)||maxRayAttempts<scheduledRayAttempts)throw Error('Plan exceeds explicit maximum ray budget');
 const factory=options.workerFactory||require('./transport-node').create,records=new Map(),unitResults=[],active=new Set(),taskMap=new Map(plan.tasks.map(t=>[t.taskId,t])),workerFailures=[];
 let cursor=0,cancelled=false,workerOverheadMs=0;
 function progress(extra={}){const complete=[...records.values()].filter(r=>r.state!=='cancelled').length,byCategory=Object.fromEntries(Object.keys(plan.workload.categories).map(c=>[c,{completed:[...records.keys()].filter(id=>taskMap.get(id).category===c).length,total:plan.workload.categories[c].tasks}])),elapsedMs=performance.now()-t0;options.onProgress?.({completedTasks:complete,totalTasks:plan.tasks.length,percent:plan.tasks.length?100*complete/plan.tasks.length:100,byCategory,elapsedMs,estimatedRemainingMs:null,estimateReason:'Heterogeneous optical tasks; no reliable calibrated remaining-time estimate',...extra});}
 const cancel=()=>{cancelled=true;for(const w of active)w.cancel();};if(options.signal?.aborted)cancel();options.signal?.addEventListener?.('abort',cancel,{once:true});
 async function lane(){let w;try{
  const ts=performance.now();w=await factory();workerOverheadMs+=performance.now()-ts;active.add(w);if(cancelled){w.cancel();return;}
  while(cursor<workUnits.length&&!cancelled&&!options.signal?.aborted){const unit=workUnits[cursor++],tasks=unit.taskIds.map(id=>taskMap.get(id));let prepared=null,checkpoint=null;
   try{const result=await w.run({prescription,unit,tasks,recipe:r},{
    onPrepared:p=>{prepared=p;},onCheckpoint:p=>{checkpoint=p;},
    onTask:row=>{records.set(row.taskId,row);options.onTask?.(row);progress({lastTaskId:row.taskId});},
    onProgress:p=>{if(p.totals)checkpoint={telemetry:p.totals,actualSampling:{accepted:p.totals.acceptedRays||0,rejected:p.totals.rejectedRays||0}};options.onRayProgress?.({...p,unitId:unit.unitId});}
   });unitResults.push(result);for(const row of result.records||[])records.set(row.taskId,row);
   }catch(e){
    workerFailures.push({unitId:unit.unitId,reason:e.message,recovery:'No automatic replay of unknown in-flight work; acknowledged measurements and provenance retained'});
    for(const t of tasks)if(!records.has(t.taskId))records.set(t.taskId,{taskId:t.taskId,state:cancelled?'cancelled':'failed',error:e.message,measurements:[],responses:[],runtimeMs:0});
    unitResults.push({unitId:unit.unitId,evaluationSnapshot:null,apertureAdjustment:null,contextMs:0,elapsedMs:0,...(prepared||{}),telemetry:checkpoint?.telemetry||{bokehAttempts:0,pupilAttempts:0},actualSampling:checkpoint?.actualSampling||{accepted:0,rejected:0},unacknowledgedWork:!!prepared,executionIntegrity:'worker_lost',records:[]});progress();break;
   }
  }
 }catch(e){workerFailures.push({unitId:null,reason:e.message,recovery:'Worker could not start; unscheduled tasks remain not evaluated'});}finally{if(w){active.delete(w);await w.close();}}}
 try{await Promise.all(Array.from({length:Math.min(workers,Math.max(1,workUnits.length))},lane));}finally{options.signal?.removeEventListener?.('abort',cancel);}
 cancelled=cancelled||!!options.signal?.aborted;
 const execution={workers,elapsedMs:performance.now()-t0,planningMs:plan.planningMs,workerStartupMs:workerOverheadMs,contextConstructionMs:unitResults.reduce((a,u)=>a+u.contextMs,0),opticalAndContractMs:unitResults.reduce((a,u)=>a+Math.max(0,u.elapsedMs-u.contextMs),0),cancelled,workerFailures,maximumRayAttempts:maxRayAttempts,scheduledRequestedRayAttempts:scheduledRayAttempts,executedUnits:unitResults.length,estimatedMemoryBytes:plan.workload.estimatedMemoryBytes,memoryEstimateMethod:plan.workload.memoryEstimateMethod,determinism:'Task order canonical; worker timings excluded from numerical comparisons',cachePolicy:'One private context per unit retained for all compatible tasks, then released; exact per-field/refinement component caches',adaptiveRefinement:false};progress();
 return Profile.make(prescription,r,plan,[...records.values()],unitResults.map(({records,...u})=>u).sort((a,b)=>a.unitId.localeCompare(b.unitId)),execution);
}
function targetedRecipe(recipe,overrides){for(const k of Object.keys(overrides))if(!['rays','pupilGrid','maxRayAttempts'].includes(k))throw Error('Unsupported refinement override '+k);const r=D.clone(recipe);if(overrides.rays!==undefined){const factor=overrides.rays/r.sampling.rays;r.sampling.rays=overrides.rays;r.convergence.bokehLevels=r.convergence.bokehLevels.map(n=>Math.round(n*factor));}if(overrides.pupilGrid!==undefined){const factor=overrides.pupilGrid/r.sampling.pupilGrid;r.sampling.pupilGrid=overrides.pupilGrid;r.convergence.mtfLevels=r.convergence.mtfLevels.map(n=>Math.round(n*factor));}return R.canonical(r);}
async function rerun(profile,taskIds,overrides={},options={}){
 if(profile.schemaVersion!=='2.0.0'||!Profile.validate(profile).valid)throw Error('Compatible scientific profile required');if(!Array.isArray(taskIds)||!taskIds.length||new Set(taskIds).size!==taskIds.length)throw Error('Choose unique task IDs');
 const lens=DNA.restoreSnapshot(profile.prescriptionSnapshot),recipe=targetedRecipe(profile.recipeSnapshot,overrides),full=P.plan(lens,recipe),chosen=taskIds.map(id=>{const t=profile.executionPlan.tasks.find(t=>t.taskId===id);if(!t)throw Error('Unknown rerun task');return t;}),key=t=>D.canonical([t.category,t.aperture,t.focus,t.wavelength,t.field,t.source]),tasks=full.tasks.filter(t=>chosen.some(o=>key(t)===key(o)));
 const result=await run(lens,recipe,{...options,plan:full,taskIds:tasks.map(t=>t.taskId),maxRayAttempts:overrides.maxRayAttempts??options.maxRayAttempts});
 return Profile.seal({...result,completionStatus:result.completionStatus==='cancelled'?'cancelled':'partial',extensions:{...result.extensions,rerunOf:profile.profileId,originalRecipeHash:profile.recipeHash,taskIds,overrides,scope:'Selected original conditions only; tolerances unchanged; no merge or promotion'}});
}
module.exports={run,rerun,targetedRecipe};
