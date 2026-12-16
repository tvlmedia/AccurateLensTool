# Phase 1 validation results

Development validation on 2026-12-11. These are mathematical, internal engine consistency and bounded numerical tests. No independent LensSim, manufactured Helios, OMIT design, measured coating/dispersion or complete optical-bench certification has been performed. A valid measurement is not a claim of absolute physical accuracy.

## Automated coverage

Final `npm test` completed with exit code0. The existing optical report explicitly says partial/pending checks are NOT passed; those limitations remain and are not upgraded by a successful regression-run exit code. The external original ZMX SHA-256 was rechecked after the final run and still matches the authoritative hash below.

`npm test` invokes all existing application checks plus optical-dna/check.cjs, scaling.cjs, check-workers.cjs and check-browser-reference.cjs. Existing syntax/dependency/sample, sensor, fixed-aperture, physical image geometry, forward/backward reciprocity, spectral, radiometric, wave-kernel, chart-render and bokeh checks remain in the suite. package.json has no separate build/lint command; syntax checks cover the new modules. The test runner is the only modified existing code file.

New checks cover registry integrity and frozen stable IDs/units; typed failures and reserved IDs; exact JSON-safe contracts; strict schema/version/hash/tamper rejection; independent snapshot restoration including undefined/NaN/Infinity/negative zero/BigInt/Date/sparse arrays/typed arrays; nested source immutability after success/failure/cancellation; analytic thick-lens EFL; deterministic configuration/seed identities; axis-specific field normalization; circular/near-circular undefined orientation; known ring and rotated filled-ellipse centroid/covariance/axes; valid zero energy versus missing moments; finite near-zero/angular convergence; explicit non-power-of-two request17 remaining17; FFT-limit rejection; forbidden material fallback and CA NO; cancellation mid-ray-loop; independent single metric isolation; and fully scaled versus fixed-gate reference cases.

Rotated uniform-ellipse tests validate covariance rotation mathematics independently of optics. Optical radial reuse is restricted to rotationally symmetric prescriptions/pupils, not asserted for decentered mechanics. Existing full 3D ray tests remain the optical foundation; this does not add a new independently certified arbitrary-field MTF model.

Node one/two worker_threads and reversed field/metric order produce exact equal values, quality, cache identities and measurement hashes within that runtime. The actual Chromium157 browser same-source worker run also passed one/two-worker exact equality. Its committed artifact agrees with Node at abs/rel1e-10: observed maximum absolute difference3.3306690738754696e-16 and relative difference4.1571229008947064e-14. This is measured parity on six representative nodes, not a universal cross-platform bitwise guarantee. Portable SHA-256 agrees with Node on known ASCII/Unicode/long vectors.

## Helios demonstration

Original ZMX SHA-256 `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5` is unchanged. The parsed lossless reference and full development profile are committed in fixtures. Source glasses remain approximate nd/Vd models. Wavelength587.5618nm differs from the Phase0 original reference589.3nm; the small EFL difference is not a lens edit.

Gate36.70×25.54mm; diagonal0/.5/1; focus800mm by sensor-plane paraxial placement; isolated zero-size emitter10000mm; intensity1; physical circles unchanged; seed42. No raster grid image is used to measure bokeh. The emitter is independent of analysis focus/object distance.

The profile contains 94 results, 658,916 serialized UTF-8 bytes. Quality counts: 65 valid, 18 unconverged, 1 not_evaluated, 8 insufficient_sampling, 2 unsupported. Strict export/import round trip passes. Unsupported nodes remain null with explicit status.

| First-order quantity | Result |
|---|---:|
| EFL at587.5618nm | 58.598948545943mm |
| Nominal F-number | 2 |
| Physical-stop paraxial equivalent | 2.026299268734 |
| Finite working stop equivalent | 2.185257093699 |
| Nominal EPD | 29.299474272972mm |
| Entrance pupil from S1 | 25.676172454245mm |
| Nominal exit pupil diameter | 28.653329582143mm |
| Exit pupil from last surface | −19.228426831570mm |
| BFL | 38.078232332716mm |
| S1-to-evaluation sensor at800mm focus | 82.352477574777mm |
| Paraxial magnification | −0.076524329418 |
| Nominal paraxial NA | .25 |

Stop radius9.575mm differs from nominal marginal height≈9.7015mm; the discrepancy is flagged, not corrected. The actual F-number ID explicitly means the documented paraxial physical-stop proxy. Real-ray effective F-number remains unsupported.

| Diagonal field | Major / minor moment axes mm | Equivalent moment diameter mm | Shape status | Captured relative energy | Energy status |
|---|---|---:|---|---:|---|
| center | 2.135248656 / 2.133326015 | 2.134287119 | valid | 6.62197064769e-06 | valid |
| diagonal-0.5 | 2.009623306 / 1.552563699 | 1.766371476 | valid | 4.75085298456e-06 | valid |
| diagonal-1 | 0.686967031 / 0.361639267 | 0.498431794 | insufficient_sampling | 4.78657242354e-07 | insufficient_sampling |

The corner distribution is cropped by the detector and has low accepted support. Its reported partial moments are diagnostic, not full bokeh-contour character. Center orientation is null (eigengap .000900835 < .05). Half-diagonal orientation≈−55.0273° is identifiable but unconverged at .1° tolerance; its consecutive changes≈.484°/.111° fail. A moment orientation alone does not establish swirly character.

## Convergence evidence

Bokeh levels4096/8192/16384 use exactly28,672 attempts per field (the sum of the three explicit passes), or86,016 over three fields, shared by compatible derived metrics. Each level records its actual counts. Separate geometric pupil/count requests add49,152 attempts. Eighteen MTF calls and one PSF call are recorded; no automatic budget adaptation occurs.

Center captured power at4096/8192/16384 =6.621057650223177e−6 /6.619231655284261e−6 /6.621970647692396e−6; raw transmitted counts1813/3625/7253. Energy and center/half moment axes pass the stated unit-specific development tolerances. Some earlier levels have low support; their quality remains recorded. The current gate requires sufficient final support and passing consecutive numerical differences, rather than automatically vetoing every result with a low-support earlier level. A stricter production recipe can require sufficient support at every level.

| Field | Max absolute MTF change48→96 | Required tolerance | Result |
|---|---:|---:|---|
| Center | .0110382143514 | .01 | unconverged |
| Half diagonal | .0208220160953 | .01 | unconverged |
| Corner | .0147352957250 | .01 | unconverged |

Comparisons24→48 also fail. Phase0's≈.024 observation is a warning benchmark, not an accepted tolerance. Full curves at5/10/20/40/80lp/mm remain in JSON. Corner PSF at cap512 is sampling-limited and returns null/unconverged; raising the cap is not presumed to fix it. beamOmega raw geometric illumination remains unconverged because boundary refinement is not exposed; an explicit convergence request for it is unsupported.

## Temporary geometric similarity tests

No user-facing scaling tool or finished35/85mm designs were added. The test-only spherical fixture transform scales radii, thicknesses/gaps, clear apertures, offsets/obscurations/mechanical edges and linear fields; full similarity also scales gate/conjugate distances. Glass and nominalF2 stay fixed, and the original source hash stays unchanged. Aspherical/transformed cases outside this spherical recipe are rejected.

| Target | Scale | EFL mm | Nominal EPD mm | BFL mm | Stop-equivalent F/# |
|---|---:|---:|---:|---:|---:|
| 35mm | .597280341516 | 35.000000000000014 | 17.5 | 22.743379612011 | 2.026299268734 |
| 85mm | 1.450537972253 | 84.99999999999997 | 42.5 | 55.233921914883 | 2.026299268734 |

Full-similarity moment size follows k (relative tolerance1e-7), covariance follows k² (absolute tolerance1e-8mm²), integrated relative energy ratio1 and proposal acceptance difference0. EFL/pupils/BFL relative tolerance1e-10; F-number/magnification absolute1e-10. These are numerical similarity assertions, not a declaration that all raw bokeh nodes are converged.

With the same fixed Mini LF gate and unscaled800/10000mm conjugates, half-diagonal moment diameters are .468831037mm (35mm) and4.108428710mm (85mm), aspects1.763736818 and1.156319311. They correctly differ, and remain raw/unconverged. Infinity FOV diagonals≈65.1365° and29.4716°. Fixed-lp/mm MTF or diffraction at unchanged wavelength is not expected to be geometrically invariant and is not certified by these tests.

## Measured performance

Apple M4 Max, Nodev24.16.0, single thread. Two warmups, repeated medians; setup excluded except context creation. Full raw repetitions/ranges/runtime/configuration are in fixtures/phase1-benchmark.json. Fresh context in a row label means raw component caches are cold, not that setup time is included.

| Operation | Median ms | Repeats |
|---|---:|---:|
| context creation including private backend/snapshots/hashes/builds | 5.41054 | 11 |
| single first-order metric existing context | 0.26021 | 31 |
| direct LLE first-order build matched wavelength | 0.00692 | 51 |
| single MTF metric nrd48 monochrome center fresh context | 5.43483 | 11 |
| direct LLE MTF nrd48 matched center | 5.19692 | 11 |
| single bokeh second moments 4096 attempts fresh context | 6.94771 | 11 |
| registry 10000 getMetric lookups | 0.03737 | 11 |
| three selected metrics end-to-end fresh context | 11.59867 | 7 |
| three-metric profile generation fresh context | 16.84971 | 7 |
| profile assembly with component ray caches already populated | 6.01704 | 11 |
| bokeh energy convergence 4096/8192/16384 full work | 30.37854 | 7 |
| numeric convergence comparison only (three scalar levels) | 0.00100 | 51 |
| small profile strict serialization including hashes/validation | 3.82654 | 11 |
| 94-result demo serialization including hashes/validation | 23.51225 | 7 |
| 94-result demo deserialize and strict validation | 16.65837 | 7 |

Phase0 reported direct first-order .01371ms, three-wavelength edgeMTF48 6.33192ms and one4096-attempt bokeh source4.03025ms. Those were different wavelengths, focus, fields, finite source and raster workflow. They are retained as historical baseline, not a matched speedup comparison. The table therefore includes matched direct monochrome LLE builds/MTF alongside core costs. Matched direct/core MTF medians are close; timer/JIT variability prevents interpreting small differences as an engine speedup. First-order wrapper overhead pays explicit metadata/hashing/validation; it does not calculate unrelated expensive metrics. The profile assembly and strict JSON costs are real additional work. Registry lookup is a hot microbenchmark, not a throughput guarantee.

## Limitations and Phase2 gate

No manufacturing constraints/collision solver; no invented focus groups or missing mechanical apertures; no coating substitutes; model glass dispersion is approximate. Finite-gate captured moments differ from intrinsic untruncated source shape. No complete real-ray F-number, transmission-weighted beamOmega, stable contours/circularity/cat-eye/swirl scores. No certified edge PSF or silently relaxed MTF tolerance. Deterministic sampling does not supply statistical confidence intervals. Existing bokeh power is relative isotropic-source transport, not absolute photometric calibration. Synchronous legacy calls cannot be interrupted mid-call. Cross-runtime parity evidence is bounded.

Recommended Phase2: versioned approved explicit Profile Maker recipes, persistent worker execution, cache/memory limits, cancellation/progress and auditable export. Acceptance: immutable source/design, exact documented budgets, no promotion of limited nodes, unchanged units/normalization, deterministic order-independent results, convergence and held-out verification, tests/build checks still passing. No Comparator/Target Editor/Optimizer/weights until separately approved. Phase1 stops at a local commit; no push or Phase2 work.

## Phase 2 validation and measured development profiles — 2026-12-11

Build `20261211-dna2`. The complete existing+new `npm test` run exited0. There are no separate package build/lint commands; syntax/dependency/sample checks are in the suite. Existing optical report partial/pending checks remain partial/pending and are not converted into physical validation. All original Image Simulation/Bokeh/optical regressions remain in the test runner. The original external Helios ZMX SHA-256 was rechecked unchanged:6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5.

New tests cover recipe validation/editing/hash, presets, deterministic plan/task IDs, category matrices, shared-center dependency and duplicate elimination, exact primary budgets, actual Node worker1/2 reproducibility, progressive callbacks, cancellation/incomplete profiles, isolated task failures, preserved source snapshots, strict profile export/import, Phase1 read-only compatibility, optical versus detector moments, unchanged physical apertures, raw bounds not affecting ray intersections/physical clipping, shared color focus plane, defocus protocol metadata, per-condition summaries, targeted partial reruns and structural35/85 compatibility using the same recipe identity. No physical target matching, factory lens validation or artistic scoring is claimed.

### Actual Helios profile results

These are actual generated profiles, not Phase0/1 extrapolations. Complete means every planned task reached a terminal state; limited/failed optical nodes remain present. No profile is designated final OMIT Master DNA.

| Quantity | Quick (2 workers) | Full (2 workers) |
|---|---:|---:|
| Core measurements | 101 | 6,130 |
| Optical-window descriptors | 60 | 3,900 |
| Valid core measurements | 61 | 3,675 |
| Unconverged | 18 | 1,226 |
| Insufficient sampling | 14 | 874 |
| Calculation failed | 0 | 210 |
| Not evaluated | 2 | 145 |
| Unsupported | 6 | 0 |
| Requested primary attempts | 36,864 | 22,364,160 |
| Executed primary attempts | 36,864 | 21,159,936 |
| Accepted primary rays | 10,814 | 4,959,237 |
| Rejected primary rays | 26,050 | 16,200,699 |
| Execution wall seconds | 0.441 | 51.519 |
| Export JSON bytes | 1,102,804 | 72,955,281 |
| Observed process RSS MiB | 225.7 | 752.7 |

Artifacts: phase2/helios-quick.json and phase2/helios-full.json.gz (ordinary JSON after gzip decompression). Full is ~73MB uncompressed; compression is for repository storage, not a change of measurement content. Full failures are21 impossible source-aiming task conditions ×10 requested metrics =210 calculation_failed results. Their missing21×(8192+16384+32768)=1,204,224 primary attempts are explicitly not executed. No successful measurement silently reduces its budget; source aiming failure is not inferred zero energy. The paired optical descriptors independently retain the same failures.

Full core status counts and optical-window status counts are separate. The Full unclipped descriptors contain2373 valid,645 unconverged,518 insufficient,154 not-evaluated and210 calculation-failed results. Quick optical descriptors contain37 valid,7 unconverged,14 insufficient and2 not-evaluated results. The aggregate summaries are not optical quality scores.

Reference planning produces16048 core measurements,2608 tasks,81 contexts and444,530,688 requested primary attempts. phase2/reference-plan.json is the actual generated execution plan. The complete Reference run was not executed: this workload plus quadratures, convergence/FFT and large JSON retention/export merits review first. It is not labelled completed or a master reference. No Reference runtime is falsely claimed as measured.

### Sensor clipping investigation

At Mini LF corner,800mm sensor focus,10000mm point source, same original fixed19.15mm stop, N8192: 1429 of8192 rays transmit, only293 land inside the detector; 1136 are detector losses. Captured moment diameter0.490193635mm versus all-transmitted optical diameter1.219855651mm. The image plane stays at82.352477575mm from S1. These raw sensitivity values are not a physical contour or independently converged result. Continuous unbounded moments avoid numerical crop losses without enlarging lens apertures or recentering the source. Tests change numerical window dimensions and find identical raw trace outcomes/weights and physical clip decisions.

### MTF and PSF findings

The existing engine is unchanged. MTF refinements expose pupil-grid/raster discretization, not stochastic bokeh-ray convergence. Many Full nodes remain unconverged; their settings and every comparison remain in JSON. The Phase1≈.011/.021/.015 monochrome48→96 changes are not excused by the earlier≈.024 observation. Physical vignetting and clipped chiefs are separately visible. No arbitrary field remapping for asymmetric pupils is invented. A common focus plane at the recipe reference wavelength prevents wavelength-by-wavelength refocusing from hiding chromatic aberration.

The diagnostic PSF retains explicit256/512 FFT caps (Reference512/1024 plan). An unusable clipped/capped PSF remains null/unconverged rather than an accepted kernel. Geometric detector membership is not the reason for every FFT clipping flag; pupil sampling, FFT support and truncation remain separate unresolved limits. No optical-engine correction was necessary or silently made. Independent field/MTF/PSF physical reference testing remains pending.

### Actual performance

Node single process, Apple M4 Max / Nodev24.16.0. One cold run per recipe/worker cell, not a claimed statistical median. Context/evaluation columns sum measured worker-local time and can overlap with multiple workers. Serialization includes strict validation/checksums. Planning and complete raw measurements/runtime conditions are in phase2/node-benchmark.json.

| Recipe / workers | Plan ms | Execute wall ms | Context sum ms | Evaluation+contracts sum ms | Strict JSON serialize ms | Observed process RSS MiB |
|---|---:|---:|---:|---:|---:|---:|
| quick / 1 | 7778.70 | 9266.17 | 69.59 | 352.03 | 434.81 | 151.5 |
| quick / 2 | 10.54 | 440.89 | 106.81 | 373.02 | 434.78 | 225.7 |
| full / 1 | 267.75 | 77237.19 | 1561.69 | 70533.93 | 29986.50 | 399.2 |
| full / 2 | 143.34 | 51519.23 | 1620.41 | 80811.74 | 27951.52 | 752.7 |

Quick1's cold9.27s includes unusually slow workspace/worker-source loading; intermittent filesystem read timeouts were observed during development and unsuccessful setup runs were discarded as failures, not benchmarked as successful measurements. Do not interpret9.27s versus .44s as a23× parallel optical speedup. Worker constructor/factory-return timing is recorded separately but does not measure full module-ready/IPC latency. Total execution does include those costs. Full2 execution wall51.52s versus Full1 77.24s is an actual pair of complete runs; no GPU or optical-accuracy tradeoff is involved.

Whole-process memory is sampled every50ms and at the end of validation/import; short peaks can be missed. The benchmark process runs cells sequentially, so prior retained data/GC can contribute. This is not a clean per-profile minimum memory requirement. The Full plan's154MiB allowance is not a hard limit and underestimated observed whole-process RSS(~753MiB in the two-worker cell), including snapshots/JSON/validation copies. Browser RSS was not measured. Large-profile export/validation cost and memory need future streaming/hash-cache work; no claim of production-scale Reference memory optimization is made.

Control measurements (phase2/overhead-controls.json):

- quick instrumentation-only scheduling/profile-seal control: median22.875ms over3 repetitions. All control task values are absent/unsupported; these are not fabricated lens measurements.
- full instrumentation-only scheduling/profile-seal control: median124.094ms over3 repetitions. All control task values are absent/unsupported; these are not fabricated lens measurements.
- Actual single-source control with levelsfinal-only: 32,768 attempts, wall125.287ms, evaluation/contracts41.954ms, stateunconverged.
- Actual single-source control with levels[8192, 16384, 32768]: 57,344 attempts, wall143.514ms, evaluation/contracts70.263ms, stateunconverged.

Control overhead cannot simply be subtracted from the real Full wall time: data size, convergence, IPC and validation differ. Cache effectiveness is evidenced by actual primary-attempt totals equalling unique successful field/refinement passes despite10 core bokeh metrics plus optical-window descriptors; no cache-disabled speedup benchmark is claimed. Phase0/1 timings remain historical different-workload baselines, not fabricated Phase2 measured estimates.

### Actual browser verification

Chromium157/macOS. Quick and Full generation, progressive task/category indicators, input responsiveness while working, cancellation to a clearly incomplete export, preset/JSON/numeric recipe edits, exact updated work estimate, naming/export/import, visible quality summaries and existing Layout/Image Simulation/Bokeh tab navigation were exercised. New Update measurement plan button was verified: Quick4096→8192 doubles exact planned primary attempts36,864→73,728. Advanced Full32768→65536 similarly changes22,364,160→44,728,320. No developer-side synthetic click results are claimed as physical lens validation.

Final observed Quick browser execution: 1.461s with2 workers. Full browser execution: 95.997s with2 workers,6130 measurements and the same aggregate statuses as Node. Browser timings are separate from Node, not assumed equal. The final browser-exported Quick JSON imports strictly in Node; re-execution of its exact source snapshot/recipe has matching source/recipe/cache identities and quality. 95 numeric core values compare at abs/rel1e-10, maximum absolute difference4.9737991503207e-14. Original fileName and sensor display-name metadata are hashed too; tests use exact browser-exported data rather than silently normalizing those names.

Browser artifacts: phase2/browser-checks.json, browser-quick-validation.json, browser-full-validation.json, compressed actual browser Quick export, and screenshots browser-quick.jpg/browser-full.jpg/browser-workspace.jpg. Core same-source one/two browser worker parity was rerun after the additive core change. This is bounded tested-browser evidence, not all browsers/platforms or absolute radiometry certification.

### Remaining limitations and Phase3 gate

B/C protocols remain deferred; no contour/circularity/swirl, complete real-ray F/# or transmission-weighted beamOmega is fabricated. Physical clear apertures must exist or be explicitly frozen from estimates. A circular imported iris is required for aperture sweeps; opening beyond it is rejected. Sensor-plane focusing is supported, not invented internal element motion. Extreme real-image source aiming can fail and must remain visible. Legacy synchronous calls cannot stop mid-call. Raw rays/full image response rasters are not retained, only configurable linear moment/power summaries. No worker-process crash/restart recovery guarantee or cross-browser RSS guarantee is claimed; individual task failures and cooperative cancellation are tested. Strict JSON validation/export can take tens of seconds for73MB Full data, in a worker. Reference full execution and independent physical validation remain pending.

Phase3 recommendation: operational read-only chart/dashboard views, linked condition/response-mode filters, explicit quality masks and provenance, and large-profile streaming/export ergonomics. Acceptance must preserve identical raw values under display/exposure changes, responsive bounded-memory navigation, no mixing of defocus protocols or detector/optical windows, no missing-value zero fill, and existing tests. No comparator, match percentage, artistic weights, targets or optimizer until separately approved.


## Phase 3A reliability update — 20261211-dna3a

See [Phase 3A implementation](PHASE_03A_IMPLEMENTATION.md), [reliability contract](MEASUREMENT_RELIABILITY.md), [MTF/PSF study](MTF_PSF_CONVERGENCE.md), [source aiming](SOURCE_AIMING_VALIDATION.md) and [lossless storage benchmarks](PROFILE_STORAGE_BENCHMARKS.md). Original Phase 0–2 findings above are historical; Phase3A values supersede current failure counts. Scientific schema2 remains compatible; default storage envelope3 is lossless, gzip optional. Numerical controls require recipe1.1.0; originalrecipes1.0.0 unchanged. No independently validated real-lens accuracy or match/optimizer feature.

Roadmap: **3A Measurement Reliability (this delivery)** →3B Advanced Bokeh Character DNA →3C Optical DNA Dashboard →4 Comparator →5 Lens Scaling →6 Target Editor →7 Character Merit Function →8 Manual Optimization →9 Automatic Optimizer. Stop after3A; later phases need userapproval.

Phase 3A completed suite: `npm test` exited 0; all 20 test scripts passed, including existing optical rendering / physical apertures / Bokeh / worker regressions. [Retained test output](phase3a/test-results.txt). [Browser interaction evidence](phase3a/browser-interactions.json), [current Quick parity](phase3a/browser-checks.json), [current Full parity](phase3a/full-browser-parity.json), [browser screenshot](phase3a/browser-full.jpg). Tested Chromium 157; browser memory and independent physical accuracy remain unvalidated. Input ZMX hash rechecked unchanged.

`engine-parity.cjs` compares default engine results against Git commit `6d658169face8d448e499d0d0666c95af49fc5be`. A shallow clone must fetch that baseline commit before running the complete suite; it is not replaced with self-generated expected values.

## Phase 3B.1 response-map foundation

The complete suite passes with two new response foundation/browser-parity scripts. Reproduced prerequisite numeric results exactly (timings excluded); added110 synthetic cases,50 raster cells,68 optical sampling/foreground records and35 rotation records. Relative synthetic energy residual≤6.661e-16. Actual same-source browser/Node raw-cell parity is tested. Native128² map convergence is not claimed;32² centre/corner maps meet the declared criteria at1048576 attempts across seeds7/42/123. [Current report](PHASE_03B1_IMPLEMENTATION.md), [retained tests](phase3b1/test-results.txt). Original ZMX hash unchanged.


## Phase 3B.2 update — 20261212-dna3b2

Phase3B.2: all24 scripts passed (22 existing plus2character suites). Actual Chromium/Node new character numerical maximum difference5.684341886080802e−14. New synthetic and original Helios studies preserve separate physical/normalization/raster quality. See [current validation](BOKEH_CHARACTER_VALIDATION.md), [convergence](BOKEH_DESCRIPTOR_CONVERGENCE.md) and [benchmarks](BOKEH_OPTIMIZATION_READINESS.md). Historical results above retain their original scope.


## Phase 3C update — 20261213-dna3c

Phase3C adds two suites for profile-to-visualization/condition/units/quality/immutability/refinement/window mapping and actual Chromium/Node view-model parity. All26scripts pass. Actual2070-measurement Helios demonstration,35/85fixtures,21browser screenshots, native gzip input, lossless profile export, CSV/SVG/PNG exports, real MTF48→96targeted rerun, small28/28profile generation and existing Bokeh/Image Simulation were exercised. Unsupported/unconverged values remain explicit. See [dashboard report](PHASE_03C_IMPLEMENTATION.md) and [measured performance](DASHBOARD_PERFORMANCE.md).

## Phase 4 Comparator — 20261214-dna4

All 26 prerequisite suites and all 30 release suites passed. Actual self/independent-sampling/35/85/S1-radius perturbation, B/C solve/acquire, geometry and reviewed targeted rerun evidence is in [comparison validation](COMPARISON_VALIDATION.md). Current Chromium/Node parity covered 134640 numeric components (existing 1e-10 absolute/relative tolerance), maximum absolute difference 3.469446951953614e-18; source conditions/identities/eligibility and request keys agree exactly. Exact result hashes retain runtime and numerical provenance. Original Helios file/prescription hashes are unchanged. Unconverged native maps/sweep moments and unresolved 35mm C background remain explicit. No physical/manufacturing validation is claimed. [Evidence and complete test output](phase4/).

## Phase 5 scaling — 20261214-scaling5

All30 existing suites passed before implementation. New actual35/85 preserve/target-F2 candidates, six geometric factors, native/external roundtrips,101-position radial sag test, controlled geometry failures and Maker/Comparator integration are recorded in [scaling validation](SCALING_VALIDATION_RESULTS.md). Real Chromium parity and measurements are stored under phase5. Fixed-gate35mm corner limitations and unresolved background matching are preserved; passing spherical geometry does not establish manufacturing or camera-envelope compatibility. Original source hashes remain unchanged.


## Phase6 — Optical DNA Target Editor

Build20261214-target6 adds independent desired-target schema1.0.0, immutable minimal reference dependencies, typed objectives/constraints, eligibility, focal overrides and individual previews. Scientific profile schemas and optical definitions remain unchanged. See [Phase6 implementation](PHASE_06_IMPLEMENTATION.md) and [target validation](TARGET_EDITOR_VALIDATION.md). Phase7 merit/optimization remains unimplemented and requires separate approval.


## Phase7 — Character Merit

Build20261215-merit7 adds independent merit contract/result schema1.0.0, fixed hierarchical normalized losses, separate hard constraints and explicit numerical completeness. Optical engine, metric definitions, measured profiles and Phase5 prescriptions remain unchanged. See [Phase7 implementation](PHASE_07_IMPLEMENTATION.md), [actual validation](MERIT_VALIDATION_RESULTS.md) and [Phase8 readiness](OPTIMIZER_API_REQUIREMENTS.md). No optimizer/search or manual parameter workspace is implemented.


## Phase8 — Manual Optical Optimizer

Build20261215-manual8 adds independent session1.0.0, typed bounded variables/locks/dependencies, explicit compensators, screened manual candidate evaluation and finite studies. Scientific metric definitions and original prescriptions remain unchanged. The optional hashed recipe.evaluationConvention explicitly preserves the prescribed plane/iris; existing missing-field recipe behavior is retained. See [Phase8](PHASE_08_IMPLEMENTATION.md), [actual validation](SENSITIVITY_VALIDATION.md) and [Phase9 readiness](AUTOMATIC_OPTIMIZER_READINESS.md). No autonomous optimizer or search is implemented.

## Phase9 autonomous optimizer validation

Build20261215-auto9 adds bounded coordinate/pattern/multi-start search with immutable targets/parameters, explicit budgets, geometry/constraints/qualification, paired fidelity verification and resumable settled checkpoints. Scientific profile schema2/compact3 remains unchanged. See [Phase9](PHASE_09_IMPLEMENTATION.md), [actual validation](OPTIMIZATION_VALIDATION_RESULTS.md) and [checkpoint contract](OPTIMIZATION_CHECKPOINT_SCHEMA.md). Full OMIT85/35 qualification and independent four-goal Helios verification remain unestablished. Phase10 manufacturing is recommendation only.

## Phase10 manufacturing validation

Build20261216-engineering10 adds explicit sourced manufacturing profiles, actual sag thickness/clearance, declared axisymmetric envelopes, unsupported-aware seeded tolerances and bounded robust hooks. Original optical/metric models remain unchanged; scientific profile schema2/compact3 is unchanged. See [Phase10](PHASE_10_IMPLEMENTATION.md), [validation](MANUFACTURING_VALIDATION_RESULTS.md) and [tolerance contract](TOLERANCE_MODEL.md). No camera/supplier/production qualification is inferred. Phase11 is recommendation only.
