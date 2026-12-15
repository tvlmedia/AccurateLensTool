# Manual optimizer architecture and API

parameters.js defines typed physical variables/transformations; dependencies.js validates/orders linear graphs; geometry.js reuses Phase5 screening/first-order/mechanical reporting; compensators.js supplies bounded explicitly authorized roots; index.js owns immutable session/source/candidate state, evaluation, caches, history, locks and persistence; exploration.js plans/executes finite studies and derivatives; reporting.js reuses existing layouts/Comparator/exporters; service.js hosts worker operations; ui.js renders the dedicated workspace. No optical calculations are implemented in UI and no second ray tracer exists.

Measurement uses existing Phase7 planning, acquisition/result cache and Maker scheduler. An opt-in recipe.evaluationConvention=prescription branch preserves the actual sensor plane and physical iris, avoiding accidental automatic compensation during manual experiments. recipe-refocus-and-iris is an explicit alternative. The old missing-field default remains unchanged. This field is validated and hashed; scientific profile schema2/compact3 and metric definitions remain unchanged. Current source/reference profiles still validate.

```js
const O=require('./js/manual-optimizer');
const s=new O.Session({lens,target,recipe,meritConfiguration:{level:'fast',normalization:{method:'explicit',scale:1}}});
s.configure('surface:1:curvature',{lower:0.025,upper:0.027,step:0.00001,locked:false});
const candidate=s.edit('surface:1:curvature',0.0263);
const workload=s.plan(candidate); // review conditions/budgets before tracing
const result=await s.evaluate(candidate,{plan:workload,signal,onProgress});
const study=s.planStudy({kind:'sweep',axes:[{parameter:'surface:1:curvature',min:0.0262,max:0.0264,count:5}],compensated:false,maxCandidates:10});
const samples=await s.executeStudy(study,{signal,onProgress});
const portable=O.serialize(s,{embedProfiles:true});
const restored=O.deserialize(portable);
```

Other APIs: lock/lockScope,addGroup,dependency/removeDependency,setCompensators,generate,screen,evaluateBaseline,rebaseline,encode/decode,undo/redo/reset/restore,annotate/duplicate,best,planBatch/executeBatch,compare/exportCandidate. Exploration exports numerical difference/sensitivityMatrix/interaction. Reporting supplies tables/CSV/layout/reference comparison. Unsupported roles/parameters/configurations fail explicitly. Candidate source snapshots never mutate.

Cache keys bind prescription, recipe/convention, target/configuration, sampling/seed/protocol and engineering geometry/mount settings. Geometry/first-order screens are cached together; Phase7 handles optical measurement reuse. Weights/loss changes reuse compatible optics but invalidate merit identities and current baseline-evaluation binding. Visualization/sorting never invokes optical acquisition. Persisted measurements are deduplicated; bounded runtime caches are not invented after import.
