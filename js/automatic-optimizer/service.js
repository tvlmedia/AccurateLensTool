'use strict';
const X=require('./index'),O=require('../manual-optimizer'),D=require('../optical-dna/data');
class Service{
 constructor(repository,targets,manual){this.repository=repository;this.targets=targets;this.manual=manual;this.source=null;this.runInstance=null;}
 get(){if(!this.runInstance)throw Error('Create or import an automatic run first');return this.runInstance;}
 view(){const r=this.runInstance;return {run:r?r.view():null,best:r?r.best():null,readiness:r?r.data.readiness||r.inspectReadiness():null,source:this.source?{name:this.source.data.name,hash:this.source.data.baselineSnapshot.hash,settings:this.source.data.settings,parameters:this.source.data.parameters,dependencies:this.source.data.dependencies,compensators:this.source.data.compensators,locks:this.source.data.locks,target:this.source.data.target}:null,profiles:this.repository.list(),targets:this.targets.view().targets};}
 async run(op,i={},execution={}){
  if(op==='view')return this.view();
  if(op==='manualSource'){this.source=O.deserialize(O.serialize(this.manual.get(),{embedProfiles:true}));this.runInstance=null;return this.view();}
  if(op==='sessionImport'){this.source=O.deserialize(i.text);this.runInstance=null;return this.view();}
  if(op==='librarySource'){const profile=this.repository.get(i.profileKey).profile;this.targets.run('select',{id:i.targetId});this.source=new O.Session({lens:D.restore(profile.prescriptionSnapshot),recipe:profile.recipeSnapshot,target:this.targets.get(),name:i.name||'Automatic experiment source'});this.runInstance=null;return this.view();}
  if(op==='create'){if(this.runInstance?.busy)throw Error('Pause or stop the active run before reconfiguration');if(!this.source)throw Error('Select an independent Manual session or library source first');const source=O.deserialize(O.serialize(this.source,{embedProfiles:true}));for(const [id,settings]of Object.entries(i.settings||{}))source.configure(id,settings);if(i.dependencies)for(const d of i.dependencies)source.dependency(d);if(i.compensators)source.setCompensators(i.compensators);this.runInstance=new X.Run(source,i.configuration||{});return this.view();}
  if(op==='import'){if(this.runInstance?.busy)throw Error('Pause active run before import');this.runInstance=X.deserialize(i.text);this.source=O.deserialize(O.serialize(this.runInstance.session,{embedProfiles:true}));return this.view();}
  const r=this.get();
  if(op==='readiness'){r.data.readiness=r.inspectReadiness();return this.view();}
  if(op==='start'||op==='resume'){await r.run(execution);return this.view();}
  if(op==='pause'){r.pause();return this.view();}if(op==='stop'){r.cancel();return this.view();}
  if(op==='verify'){await r.verify(i.id,execution);return this.view();}
  if(op==='promote'){if(r.busy)throw Error('Pause before explicit promotion');const row=r.data.history.find(h=>h.id===i.id);if(!row)throw Error('Select a candidate');await r.promote(row,execution);return this.view();}
  if(op==='checkpoint')return r.checkpoint({embedProfiles:i.embedProfiles!==false});
  if(op==='candidateExport')return r.export(i.id,i.format||'native');
  if(op==='comparison')return {comparison:r.compare(i.id),layout:O.reporting.layout(r.session,r.session.data.candidates.find(c=>c.id===r.data.history.find(h=>h.id===i.id)?.candidateId)),parameters:O.reporting.table(r.session,r.session.data.candidates.find(c=>c.id===r.data.history.find(h=>h.id===i.id)?.candidateId))};
  if(op==='verificationExport')return D.canonical({runId:r.data.runId,configurationHash:r.config.configurationHash,verification:r.data.verification});
  if(op==='csv'){const rows=i.kind==='parameters'?r.data.history.flatMap(h=>(h.physicalValues||[]).map(p=>({candidate:h.id,order:h.order,...p}))):i.kind==='constraints'?r.data.history.flatMap(h=>(h.summary?.violations||[]).map(v=>({candidate:h.id,order:h.order,...v}))):r.data.history.map(h=>({id:h.id,parent:h.parentId,order:h.order,iteration:h.iteration,fidelity:h.fidelity,comparisonKey:h.summary?.comparisonKey,merit:h.summary?.merit??null,diagnostic:h.summary?.diagnostic??null,quality:h.summary?.quality,classification:h.summary?.classification,status:h.status,acceptance:h.acceptance,steps:h.steps,vector:h.vector,elapsedMs:h.elapsedMs,rayAttempts:h.executedRayAttempts}));return O.reporting.csv(rows);}
  throw Error('Unknown automatic optimizer operation');
 }
}
module.exports={Service};
