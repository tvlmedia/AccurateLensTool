# Phase7 — Optical Character Merit Function

Build **20261215-merit7**, merit engine/schema **1.0.0**. Published commit is reported in delivery/Git history. Live app:https://tvlmedia.github.io/AccurateLensTool/ . Phase7 only; no optimizer or automatic prescription editing.

Verified Phase6 commit4884bbae3eccc500f77ec080b91a8748e2092dff, target schema1.0.0, all36 prerequisite suites, actual registry/target/Comparator/geometry/mechanical contracts and known35/85 limitations. Scientific backend, metric definitions, original Helios and Phase5 candidate prescriptions remain unchanged. Only temporary validation copies are perturbed.

Architecture: `compile.js` versions/configuration/requirements/hierarchy; `math.js` residual/normalization/loss/curve/distribution mathematics; `constraints.js` independent constraints and feasibility-first ordering; `planning.js` existing Maker scheduler/acquisition cache; `index.js` qualification/aggregation/result integrity/result cache; `service.js` shared-worker/repository integration; `ui.js` dedicated Character Merit workspace. UI contains no optical calculations. No second ray tracer.

Features: exact/range/reference/relative/absolute/bounds/aspirations/curve/distribution/disabled semantics; explicit dimensional normalization; squared/absolute/Huber/one-sided/deadband losses; fixed hierarchical preferences/dependency warnings; quality/coverage/missing-data protections; separate numerical constraint violations; strict deterministic result identities/persistence; reviewed/cancellable selected optical acquisition and refinement; cached reweighting; sortable normalized breakdown and target/candidate/residual visualization.

New files:js/character-merit modules,assets/character-merit.css,scripts/character-merit validation/demo/browser/benchmark scripts,12 reports,phase7 actual targets/results/profiles/perturbation/stability/browser/screenshots/schema/performance/test evidence. Modified:HTML/build assets,shared worker manifest/coordinator,DNA UI initialization,release runner and roadmap/schema/validation references. The delivery commit provides the exhaustive file manifest. No unrelated user exports are staged.

## Headless usage

```js
const M=require('./js/character-merit');
const config={level:'fast',normalization:{method:'explicit',scale:0.02}};
const plan=M.compile(target,config);
const r=M.evaluateProfile(target,measuredCandidate,config,{candidate:nativeCandidate});
M.validate(r); const saved=M.serialize(r); const restored=M.deserialize(saved);
const workload=M.estimateWorkload(target,prescription,config,{recipe:explicitRecipe});
// Only after reviewing task IDs/budgets/conditions:
const measured=await M.evaluatePrescription(target,prescription,config,{
  recipe:explicitRecipe,plan:workload,signal,onProgress,cache:new M.AcquisitionCache()
});
const ordering=M.compare(resultA,resultB);
```

Other APIs: evaluateObjective,evaluateConstraints,math.scalar/curve/distribution/loss,aggregate,Cache,config and levels. Existing profile arithmetic performs source integrity validation; optical measurements are separate explicit actions. Cache statistics are operational telemetry, not merit semantics.

- [Residual mathematics](MERIT_FUNCTION_MATHEMATICS.md)
- [Normalization](MERIT_NORMALIZATION.md)
- [Loss functions](MERIT_LOSS_FUNCTIONS.md)
- [Hierarchical preferences/dependencies](MERIT_WEIGHTING.md)
- [Constraints and ordering](MERIT_CONSTRAINT_POLICY.md)
- [Quality/completeness/multi-fidelity](MERIT_QUALITY_AND_COMPLETENESS.md)
- [Result schema/identity](MERIT_EVALUATION_SCHEMA.md)
- [Actual validation and39 release suites](MERIT_VALIDATION_RESULTS.md)
- [Measured performance](MERIT_PERFORMANCE.md)
- [Workspace guide](MERIT_USER_GUIDE.md)
- [Phase8 readiness/recommendations](OPTIMIZER_API_REQUIREMENTS.md)

Qualified Helios self merit0; independent sampling yields nonzero finite variation. Six actual geometrically valid perturbation profiles and additional budget/seed/density measurements quantify sensitivity/stability.35/85 full experimental targets remain incomplete with null qualified merit; no missing objective is removed to improve them. No calibrated Match Index, full2D-map target, production feasibility/manufacturing engine, glass substitution, geometry repair, candidate search or manual optimization workspace is implemented.

**Readiness:** suitable for explicit Phase8 experiments on qualified fixed target subsets, with uncertainty/constraint gates. Full OMIT-family optimization is not ready until remaining coverage/protocol/measurement/mechanical limitations are resolved. Stop after Phase7 and wait for approval.
