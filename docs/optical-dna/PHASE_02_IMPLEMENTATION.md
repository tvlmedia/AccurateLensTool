# Phase 2 — Optical DNA Profile Maker

Build `20261211-dna2` adds the **Optical DNA** application tab and a headless versioned Profile Maker. It reuses Phase1 registry/contracts, immutable snapshots, hashes, engine adapters and convergence machinery. There is no second ray tracer. The original Helios ZMX and all physical non-stop clear apertures remain unchanged. No Comparator, artistic score, weighting, optimizer, full visualization dashboard or manufacturing engine is included.

## Files and API

`js/optical-dna-maker/recipes.js` defines editable Quick/Full/Reference recipes and strict runtime validation; `planner.js` resolves category matrices, fields, dependencies, contexts and exact primary budgets; `scheduler.js` executes context units on bounded worker pools; `evaluate.js` prepares isolated aperture/focus state and reuses core metrics; `profile.js` handles strict Phase2 profiles and read-only Phase1 compatibility. `schema.js` publishes structural JSON schemas; semantic validation adds identities, budgets, reference order and measurement/provenance checks. `identity.js` hashes actual Maker sources. Node and browser transports use the same headless modules. `coordinator.js` keeps planning, hashing, serialization and optical work off the UI thread. `js/optical-dna-ui.js` is the operational view.

```js
const Maker = require('./js/optical-dna-maker');
const recipe = Maker.preset('quick'); // editable plain data
const plan = Maker.plan(parsedPrescription, recipe);
console.log(plan.workload, plan.tasks, plan.preflight);
const controller = new AbortController();
const profile = await Maker.run(parsedPrescription, recipe, {
  plan, workers: 2, signal: controller.signal,
  onProgress: p => console.log(p.completedTasks, p.totalTasks),
  onRayProgress: p => console.log(p.attempted, p.total)
});
const text = Maker.serializeProfile(profile);
const restored = Maker.deserializeProfile(text);
const limited = restored.taskResults.filter(r =>
  r.measurementIndices.some(i => ['unconverged','insufficient_sampling']
    .includes(restored.measurements[i].quality.status)));
const rerun = await Maker.rerun(restored, limited.slice(0,1).map(t=>t.taskId),
  {rays: 65536}, {workers: 2});
```

A rerun is a separate **partial** profile, with original identity, selected task IDs and revised sampling recorded in extensions. It preserves physical conditions and tolerances and does not merge/promote the original profile. Ray or MTF budgets may be revised explicitly; refinement levels scale correspondingly and still must validate. No automatic tolerance relaxation or adaptive sampling exists.

The UI provides presets, existing sensor gates/custom dimensions, apertures, focus/wavelength/field/category selection, A/B/C protocol selection (B/C visibly unsupported), seed/budgets/tolerances/modes via recipe JSON, worker count, inspectable complete plan, progress, cancellation, elapsed time, quality counts, metadata, a first200-row results table, targeted reruns, naming, JSON export/import. Full data remains in export; no cloud persistence is required. Profile metadata has an explicit master-reference designation, initially false; these are development profiles.

## Optical additions and boundaries

The only core numerical extension is in `js/optical-dna/adapters.js`: the existing bokeh ray loop also accumulates continuous moments for **all transmitted rays** and tracks accepted/rejected totals. Sensor moments and their existing definitions remain unchanged. The loop is exported for the Maker's same-pass optical-response adapter. `backend.js` updates the build identity. Existing LLE intersection/refraction/MTF/PSF formulas and Bokeh/Image Simulation rendering code are unchanged.

Unclipped response descriptors use the separate `local_response.*` namespace, definition1.0.0, with sourceMetricId, physical conditions, units, quality, sampling and convergence. They are not relabelled Phase1 sensor metrics. They include centroid, covariance, moment axes/aspect/orientation, relative transmitted power, counts, acceptance and first physical clipping statistics. Finite-gate loss is recorded separately as sensorLostCount. No physical opening is enlarged, source recentered or missing ray reconstructed. FFT PSF detector-uncropping is not claimed; existing capped PSF limitations remain.

Aperture sweeps reduce only the imported explicit circular iris by `importedRadius × importedNominalF/requestedF`. Other physical apertures are retained; attempts to open beyond the imported nominal aperture fail explicitly. This is a declared nominal F-setting convention, not a real-ray F/# calibration. The original F2 vs stop-equivalent≈F2.0263 discrepancy remains. No element motions are invented.

Every wavelength of a color sweep shares the sensor position obtained by paraxial focus at the **recipe reference wavelength**. The private evaluation snapshot contains that image-space gap and iris setting; its context uses prescription focus at this precomputed position. `focusConstruction` records the originating paraxial/reference-wavelength operation. It does not refocus independently per color and thereby erase longitudinal color. The unchanged original prescription snapshot is also retained.

See DNA_RECIPES.md, ANALYSIS_SCHEDULER.md and the Phase2 addenda in measurement/schema/validation documents. Phase3 recommendation is a read-only visualization dashboard with condition filters, quality masks and linked sensor/optical response views. Acceptance should retain provenance, no silent missing-value fills, tested coordinate/color/focus conventions and bounded browser memory. Comparison, match scores, targets and optimization need separate approval.
