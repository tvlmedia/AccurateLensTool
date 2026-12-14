# Target editor architecture and headless API

`contracts.js` classifies registered optical components; `references.js` captures immutable minimal reference data and reuses Comparator compatibility; `constraints.js` defines hard engineering requirements; `index.js` owns schema, hashing, revisions, transforms, blending, eligibility and family overlays; `curves.js` handles recorded progressions, existing focus sweeps and integrated-mass edits; `evaluate.js` reports individual deviations; `service.js` manages session targets against the existing Dashboard repository; `ui.js` renders the dedicated workspace. `api.js` is the documented UI-independent facade. No target module traces optical rays.

The existing coordinator hosts Target Service alongside Dashboard, Comparator and Scaling. The worker loader loads the same CommonJS modules used by Node. Comparator exposes its existing pure compatibility/condition/convergence helpers; comparison mathematics are unchanged. Scientific backend, metric definitions, engine/material files, original source, measured profiles and Phase5 candidate prescriptions are unchanged.

```js
const API = require('./js/dna-targets/api');
let t = API.empty({name:'Custom Master DNA'});
t = API.assignReferenceData(t, measuredProfile, '53', {component:''});
const id = t.objectives[0].id;
t = API.transform(t, id, {operation:'relative', amount:-0.15});
t = API.updateObjective(t, id, {
  priority:API.priority('high'), tolerance:{mode:'absolute',value:0.02}
});
t = API.addConstraint(t,{kind:'efl',type:'exact',value:85,tolerance:0.1});
t = API.familyConfiguration(t,{id:'85',name:'85 mm development',overrides:{hardConstraints:[]}});
const report = API.evaluate(t,candidateProfile,{focalConfigurationId:'85',candidate:nativeCandidate});
API.validate(t); const inspection = API.inspect(t);
const portable = API.serialize(t); const restored = API.deserialize(portable);
```

Other entry points: add/removeObjective, objective/priority/tolerance, revise/duplicate, fromReference, blend(target,objectiveIds,weights), curves.progression/copyCurve/fromSweep/editDistribution, resolveDependencies and effective. API errors explain invalid definitions; source objects remain untouched. Candidate geometry reports must match the measured candidate prescription hash. evaluate returns per-record rows, source/desired/candidate data, signed differences, qualification, units, conditions, uncertainty summaries and separate constraints. It contains no overall score or rank.

Target edits do not call Maker, scheduler or a solver. Additional measurements remain explicit actions in existing Maker/Dashboard. Browser target operations are serialized through the shared worker. Existing profile capacity is 12; reference selections are paginated 50 rows. Full target resident revision cap is 100; target schema caps 10000 objectives, curves 4096 points, imports 50 MB. Persist via JSON export; the latest portable target is also saved in localStorage. Multiple targets/revisions remain session resident; exporting named revisions is the durable archive.
