# Optical DNA Comparator architecture — Phase 4

Application build `20261214-dna4`; comparator and comparison schema `1.0.0`. Scientific profile schema 2.0.0 / lossless compact storage schema 3 remain unchanged. The scientific backend retains its `20261213-dna3c` identity: no optical engine, numerical definitions, tolerances or material data were modified just to label a UI release.

`js/optical-dna-comparator/index.js` is the CommonJS headless API. It separates profile compatibility, deterministic measurement alignment, pair eligibility, scalar/curve residuals, measured sweep alignment, map transformations and strict hashed serialization. It imports the existing dashboard index and validated `character-compare` primitives. It never imports an alternative tracer or traces on filter changes.

`service.js` owns explicit Reference and Candidate keys into the existing worker-resident immutable Repository. Role changes/swap invalidate the result; they never replace the optical editor prescription. Imported/generated profiles retain their own prescription snapshot/hash, profile/revision ID, recipe, conditions, engine, definitions, sampling and quality. Scientific arrays remain owned by their original profiles. Comparison results contain references and numerical residuals, not duplicated complete prescriptions or raw map libraries.

The production coordinator exposes Comparator operations on the existing RPC connection, alongside unchanged Dashboard/Maker operations. `ui.js` implements a dedicated DNA Comparator application tab. It uses existing chart components, original native maps, explicit display exposure and paired sensor-space moment representations. Side-by-side chart ordinates share a vertical range; actual source/focus conditions stay labelled. Overlays alone do not certify measurement compatibility. Scientific differences come from aligned headless results, never from subtracting chart array positions.

Bounded views transfer 30 pair rows, two initial scientific charts/two condition series per side, with explicit Show more measured charts up to16, a bounded selection of paired curve residuals, and requested maps only. Full JSON/CSV serialization is explicit and can still be expensive. The synchronous and asynchronous headless APIs produce identical SHA-256 identities within the same runtime; cross-runtime request identity is separate from exact result-content identity. The production worker uses native WebCrypto when available, avoiding slow pure-JavaScript hashing of the full result without changing canonical bytes or residuals. The first headless full comparison prepares complete supported residuals; large initial full comparisons are not constant-time. Compact sweep views omit large profile arrays from DOM construction. A selected pair can retrieve the full original convergence/component evidence on demand. No optical values are rounded in scientific exports; the table uses seven significant figures for readability.

Reviewed execution reuses Maker.plan, targetedRecipe and Maker.run. Missing tasks and increased ray/pupil budgets are reviewed by task IDs, primary-attempt ceiling and memory estimate, then executed as a separate partial profile with parent/plan history. Other planned tasks remain explicit missing-measurement placeholders. Zero primary Monte Carlo attempts for deterministic MTF/first-order tasks does not mean zero internal LLE optical work. No automatic merge, requalification, optimization or full-profile rerun on filtering occurs.

Protocol B/C solving uses existing LLE solvers. Explicit solved-condition acquisition is a separate reviewed plan, with one source distance across all fields. The UI solver uses the original recorded prescriptions and first reference focus/aperture anchor, with stored physical-iris binding checked against acquired conditions; it does not silently apply an arbitrary aperture filter to the iris. Inspect physical stop, focus and verification records. Unsupported custom conjugate/iris conventions remain unsupported.

## Headless use / future Phase 5

```js
const Comparator = require('../../js/optical-dna-comparator');
const result = Comparator.compare(referenceProfile, candidateProfile, {
  protocol: 'A', coordinates: 'normalized-sensor',
  filters: {aperture: 2, wavelength: 587.5618}
});
Comparator.validate(result);
const restored = Comparator.deserialize(Comparator.serialize(result));
// Consume individual result.pairs[].scalars / curves, never an aggregate match score.
```

Future merit-function work should consume metric/path/unit/condition residuals together with eligibility, actual coverage and source evidence. Only `eligibleForFutureOptimization` qualified scalar residuals are currently candidates; that flag is numerical eligibility, not artistic desirability or independent lens validation. Provisional/unconverged/maps/contours need their own qualification before optimization use. Keep missing edges explicit, declare targets and transformations, verify correlated-sampling behavior, and test objective invariances before adding any weights or penalties. No Phase 5 tools, target editor or merit function exist in this release.
