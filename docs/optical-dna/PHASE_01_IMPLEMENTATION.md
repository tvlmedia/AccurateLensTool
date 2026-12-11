# Optical DNA Core — Phase 1

Implemented 2026-12-11 against the approved Phase 0 audit (3e88456). This is a headless measurement subsystem, not the finished OMIT Master DNA or a statement of physical lens accuracy. Existing application optical/runtime/UI files are unchanged. Only the aggregate test runner integrates the new checks.

## Architecture

| Source under `js/optical-dna/` | Responsibility |
|---|---|
| `index.js` | Individual/group evaluation, explicit small profile assembly, public API |
| `context.js` | Frozen configuration and prescription, isolated evaluation system, focus/aperture gates |
| `backend.js` | Private LLE/material namespace, existing source compilation and content identities |
| `data.js`, `sha256.js` | Canonical configuration, lossless snapshots, deterministic SHA-256 |
| `fields.js` | Sensor millimeters, axis-specific normalized coordinates and azimuth |
| `registry.js` | 54 versioned definitions: 45 adapters and nine reserved identifiers |
| `adapters.js` | Calls existing optical engine and bokeh core; no second ray tracer |
| `moments.js` | Continuous weighted sensor moments, explicitly derived descriptors |
| `quality.js`, `convergence.js` | Typed quality states, safe numerical comparisons, explicit refinements |
| `schema.js` | Draft 2020-12 schema plus strict semantic validation and serialization |
| `browser-worker.js` | Same CommonJS core in a browser worker; read-only dependency loader |

Reused optical sources: `js/engine.js` (buildSystem, fieldState, tracePupil, mtf, beamOmega, seidel, fieldCurves, lateralColor, psf), `js/bokeh-core.js` (prepare, trace), `js/apertures.js`, and their existing material/render/focus dependencies. The wrapper computes covariance/eigenvalue descriptors and a labelled paraxial physical-stop F-number proxy; it does not replace surface intersections, Snell refraction, glass dispersion, ray aiming or directional transport.

The audit's raster bokeh descriptors are deliberately not reused as continuous moment measurements: raster thresholds, resolution and image crop can alter them. DNA accumulates existing bokeh trace intercepts/weights directly, records sensor truncation and keeps moment axes separate from contours. The existing beamOmega refinement knobs are not public; geometric illumination is available but cannot be certified converged through this adapter. Full real-ray F-number and transmission-weighted illumination remain reserved rather than silently promoting paraxial/geometric results.

A context owns private cloned LLE/material state, prepared focus, caches and telemetry in a WeakMap. Public context/configuration/snapshot/registry/results are frozen. Code compilation can be reused; optical caches are context-local. Individual first-order evaluation does not run MTF, PSF or bokeh profiles. Hashes distinguish original prescription, measurement configuration, implementation sources, catalogue data and definition versions. See PROFILE_SCHEMA.md for exact identity semantics.

## Node API

```js
const DNA = require('./js/optical-dna');
// prescription is the existing application's parsed lens object.
const context = DNA.createContext(prescription, {
  sensor: {name: 'ARRI ALEXA Mini LF Open Gate', width: 36.7, height: 25.54},
  fields: DNA.fieldCoordinates.line(undefined, 'diagonal', [0, .5, 1]),
  focus: {model: 'sensor-plane', criterion: 'paraxial', distanceMm: 800},
  objectDistanceMm: 800,
  bokeh: {sourceDistanceMm: 10000, sourceDiameterMm: 0, intensity: 1},
  sampling: {seed: 42, rays: 4096, minAccepted: 100}
});
const definitions = DNA.listMetrics();
const one = await DNA.evaluateMetric(context, 'first_order.efl');
const selected = await DNA.evaluateGroup(context,
  ['bokeh.centroid', 'bokeh.second_moments'], {field: 'diagonal-0.5'});
const refined = await DNA.runConvergence(context, 'bokeh.relative_energy', {
  field: 'center', convergence: {levels: [4096, 8192, 16384]}
});
const abort = new AbortController();
const profile = await DNA.generateProfile(context, [
  'first_order.efl', {metricId: 'bokeh.moment_axes', options: {field: 'center'}}
], {signal: abort.signal, onProgress: progress => console.log(progress)});
const json = DNA.serializeProfile(profile);
const restored = DNA.deserializeProfile(json);
DNA.validateProfile(restored); // {valid, errors}
```

Other exports: `getMetric`, `validateMeasurement` (throws on invalid contract), `snapshot`, `restoreSnapshot`, `hash`, `measureMoments`, `compareConvergence`, `contextStats`, `schema`. Evaluation accepts `{signal,onProgress}` as a fourth argument; signals/callbacks never enter cache identities. Unknown IDs and malformed contexts are programmer errors; invalid optical geometry produces typed measurement failures. Long ray loops yield between configured batches; synchronous legacy MTF/PSF/boundary calls are only cancellable between calls. Do not promise interruption inside them. Profiles are explicit 1–1000 request lists, not an automatic test matrix.

## Browser worker API

```js
const worker = new Worker('js/optical-dna/browser-worker.js');
worker.postMessage({id: 1, action: 'create', prescription, configuration});
// Reply: {id: 1, result: {contextId, identity, readiness}}
worker.postMessage({id: 2, action: 'metric', contextId,
  metricId: 'bokeh.second_moments', options: {field: 'center'}});
worker.postMessage({id: 3, action: 'cancel', target: 2});
worker.postMessage({id: 4, action: 'release', contextId});
```

Wait for creation before requests. `list`, `group` (metricIds), and `profile` (requests) are also supported. Progress messages carry the original id and `progress`; completed messages contain `result` or `error`. Each worker owns its contexts. The bridge fetches the same trusted repository code and supplies restricted path/fs/hash shims; it has no DOM, canvas, UI state or full scheduler. Application CSP must allow existing dynamic source compilation. This phase adds no production UI route.

## Scope and next approval gate

No comparator, match percentage, artistic weights, target editor, optimizer, merit function, manufacturing engine, flare, scaling UI or full Profile Maker was added. Physical lens validation remains outstanding. Phase 2 recommendation: approved explicit Profile Maker recipes, persistent worker orchestration, bounded memory/cache lifecycle, progress/cancellation and export. Acceptance should require frozen recipe versions, exact budgets, reproducible node identities, preserved invalid/unconverged nodes, held-out fields and the existing qualified engine. Do not add artistic scoring or start optimization under that scope. Stop here for user approval; this commit is local only.
