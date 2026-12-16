# Optical DNA roadmap and approval gates

Phases0–13 have software implementations with the scientific limitations documented in each delivery. Phase13 adds physical-image extraction, calibration metadata, comparison and validation preparation. Actual physical lens validation remains pending; no production-ready matched family is established. See [Phase13 delivery](PHASE_13_IMPLEMENTATION.md). No further software phase is started. Historical acceptance plans below remain for context.

| Phase | Intended result | Exit gate / dependency |
|---|---|---|
| 0 — Technical Audit | Five reports, capability/evidence inventory, supplied-Helios benchmark, risks | Actual source/functions, reproducible measurements, passing existing tests, audit-only diff and commit. |
| 1 — Optical DNA Core | Headless contracts, small registry, qualified evaluation wrappers and reproducibility | Acceptance criteria below; no Profile Maker/Comparator/Optimizer. Requires user approval after Phase0. |
| 2 — DNA Profile Maker | Explicit capture recipes for lens/focus/field/source/sampling states | Profiles reproduce conditions; no silent fitting, aperture changes or missing-node filling. |
| 3A — Measurement Reliability | Verified aiming, convergence studies, sampling/accounting and compact storage | Quantified failure causes, preserved baselines, full regressions; this delivery. |
| 3B — Advanced Bokeh Character DNA | Qualified contour and character definitions, B/C protocol solvers | Explicit approval; independent sampling, rotation and reachability validation. |
| 3C — Optical DNA Dashboard | Read-only visualization of qualified measurements | Units, missing fields, uncertainty and evidence visible; explicit approval. |
| 4 — DNA Comparator | Declared cross-focal protocols and absolute/normalized residuals | Frame/condition alignment, uncertainty/invalid nodes and normalization tests pass. |
| 5 — Lens Scaling | Explicit similarity transforms and candidate provenance | Correct scaling of dimensions/conjugates/apertures, wavelengths distinguished; no claim that scaling preserves fixed-gate wave-optical character or manufacturability. |
| 6 — DNA Target Editor | Editable character targets/tolerances, physical requirements kept separate | User targets versioned; raw reference immutable; unsupported values cannot be invented. |
| 7 — Character Merit Function | Unit-aware, confidence-gated residuals, robust loss, artistic weights | Sensitivity/normalization/zero-reference tests; no benefit from invalid/missing fields or clipping aliases. |
| 8 — Manual Optimization | Reproducible parameter experiments and comparisons | Bounds/feasibility checks, replayable histories, full-profile verification. |
| 9 — Automatic Optimization | Bounded search using qualified evaluator and physical feasibility | Finite-difference/step stability, held-out samples/fields, reproducible runs, no invalid-geometry exploitation. |
| 10 — Manufacturing Constraints | Detailed packaging, glass availability, edge/center/air thickness, mount and tolerance systems | Actual supplied mechanical/material constraints and appropriate analytic/sampled/independent checks. Minimum feasibility checks must already gate Phases8–9; this phase adds manufacturing depth, not permission to optimize impossible lenses earlier. |
| 11 — Spectral and Flare DNA | Actual spectral response and multi-path/scatter categories | Required coating/extinction/sensor/source data plus separate validated transport; no fabricated ghost/color values. |
| 12 — Lens Family Manager | Reference and 35/58.6/85 mm family states, profiles, targets and run lineage | Immutable references/versioned groups, reproducible comparison protocols across the family. |
| 13 — Physical Validation | Matching independent solver and manufactured-lens measurements | Traceable setup/uncertainties, prescription/material/mechanical correspondence; documented discrepancy budget. |

## Recommended Phase 1 scope

Build the **headless evaluation boundary** first. Include canonical immutable input snapshots and content fingerprints, explicit unit/frame/field/focus/aperture policies, a versioned registry/result/error schema and a minimal numerical scheduler adapter. Reuse E.buildSystem/summary/fieldState/spot/mtf and BC.prepare/batch/deposit/values plus qualified BM moments. Do not add a second tracer.

Initial metrics: first-order raw values with nominal/working F/# labels, track and explicit stop dimensions; a few fixed physical sensor fields; sampled spots; MTF at declared frequencies with convergence flags; one isolated foreground and one background response with centroid/covariance/energy, confidence and clipping metadata. Exclude an unchecked PSF-derived objective, contour circularity, swirl score, measured T-stop, colour and flare. Existing raw PSF may be retained as an AVAILABLE diagnostic only if sampling limits are propagated.

The authoritative reference is the supplied `Helios-44_59mm_F2.zmx`, hash recorded in the audit. Do not silently replace its model glasses with a custom-catalogue reconstruction. Initial target sensor: Mini LF36.70×25.54 mm. Reference capture must not assert exact manufactured Helios behavior or automatic equivalence of 85/35 mm lenses.

## Explicit Phase 1 acceptance criteria

1. **No UI dependency:** a documented Node invocation evaluates the approved minimal profile without DOM/localStorage/canvas/Worker. Browser workers use the same numerical adapter. No DNA UI, Profile Maker, Comparator or Optimizer is included.
2. **Immutability:** input prescription, physical clear apertures and original reference file bytes remain unchanged on success/failure/cancellation. Sensor/field/profile changes cannot infer larger physical lens elements. Auto apertures are rejected or captured by an explicit, recorded policy.
3. **Identity:** every result stores engine/catalogue/prescription/definition hashes, exact wavelengths/weights/reference, physical sensor/plane, field convention, source definition, focus mechanism, stop geometry and sampling details. No dependency on an unbumped caller lens-version cache key.
4. **Nominal vs physical pupil:** preserve imported F2 and stop radius as independent inputs; detect/report the supplied reference inconsistency. Do not resize STOP or rewrite F/# to make the profile look correct. A later reconciliation strategy needs an explicit approved policy.
5. **Typed validity:** each metric has definition, units, output shape, value/status and evidence. Missing/unsupported/failed/insufficient-sampling/FFT-limited outputs cannot be serialized as valid zeros. Chief failure is not proof of no light; no silent index-table wavelength fallback or missing-absorption transparency.
6. **Bounded numerical evidence:** tests include independent analytic first-order cases/units, known aperture clipping, finite-source defocus, scalar Fresnel/Beer–Lambert where data exist, covariance/energy formulas, physical-coordinate orientation and source isolation. Existing regression suite remains green; merely adding smoke tests is not enough.
7. **Convergence contract:** sample/grid/resolution refinement is recorded for included measurements. Define tolerances in the approved recipe before using values as scores. A provisional engineering gate could require <1% change in integrated energy and equivalent diameter across sample refinements and <0.01 absolute MTF change across two pupil refinements, but these thresholds are **proposals**, not current achievements or universal optical standards. The measured Helios48→96 MTF discrepancy fails that proposed gate.
8. **Uncertainty/orientation:** nearly circular bokeh orientation is undefined or confidence-gated using eigengap and perturbation tests. Raw unweighted acceptance is labelled proposal-dependent. Insufficient counts, clipping, overlap and pixel undersampling survive export. No new contour/circularity validity claim is made without rotation/resolution/threshold tests.
9. **Determinism:** fixed seeds/source IDs/sample ranges reproduce raw values to specified floating tolerances across partitioning/worker counts; different seeds are available for holdout verification. Results and sampling masks are hashed/tested; wall times are excluded from equality.
10. **Radiometry/display:** changing display exposure/zoom/theme cannot change raw metrics. State relative source units, emission model and transport convention. Keep raw energy alongside any unit-energy shape descriptor. No per-ball brightness normalization in raw measurements.
11. **Performance:** measure minimal-profile time, invalid-case cost, allocation and cache behavior against Phase0 on the same hardware/fixture. Document job granularity/cancellation/memory limits. No promised throughput based on empty/cached/early-rejected work.
12. **Independent validation boundary:** record external-reference tests as pending until matching inputs/results exist. Phase1 completion may certify the headless contract and bounded numerical tests; it must not claim complete Helios/OMIT physical-character validation.

## Before later optimization

Add explicit parameter dependencies and feasible bounds, robust geometric collision/edge-thickness/airgap tests, mount data where packaging is constrained, actual focus-group states where needed and independent optical references. Separate a reference-matching goal from a manufacturer-feasible candidate. Reject constraints/fidelity failures before applying artistic weights; otherwise a search can improve a score by losing rays, failing a field or aliasing a raster.

Stop after Phase0. User approval is required before starting Phase1.


## Phase 3A reliability update — 20261211-dna3a

See [Phase 3A implementation](PHASE_03A_IMPLEMENTATION.md), [reliability contract](MEASUREMENT_RELIABILITY.md), [MTF/PSF study](MTF_PSF_CONVERGENCE.md), [source aiming](SOURCE_AIMING_VALIDATION.md) and [lossless storage benchmarks](PROFILE_STORAGE_BENCHMARKS.md). Original Phase 0–2 findings above are historical; Phase3A values supersede current failure counts. Scientific schema2 remains compatible; default storage envelope3 is lossless, gzip optional. Numerical controls require recipe1.1.0; originalrecipes1.0.0 unchanged. No independently validated real-lens accuracy or match/optimizer feature.

Roadmap: **3A Measurement Reliability (this delivery)** →3B Advanced Bokeh Character DNA →3C Optical DNA Dashboard →4 Comparator →5 Lens Scaling →6 Target Editor →7 Character Merit Function →8 Manual Optimization →9 Automatic Optimizer. Stop after3A; later phases need userapproval.

## Phase 3B.1 response-map foundation

Phase3A remains complete. Phase3B.1 numerical response-map foundation and bounded qualification infrastructure are now implemented and validated; Phase3B.2 advanced descriptors remain unimplemented and require approval. Recommended next scope: descriptor-specific convergence definitions using retained linear maps, without artistic weighting, comparator or optimization. Native128² sampling noise, absence of continuous support/reachability certificates, model radiometry and physical validation limits remain explicit. See [implementation and readiness](PHASE_03B1_IMPLEMENTATION.md).


## Phase 3B.2 update — 20261212-dna3b2

Phase3B.2 is implemented and validated under this explicit authorization. This supersedes historical statements above that advanced descriptors are unimplemented. Basic measurement previews and protocol controls are included, not a full3C dashboard or4Comparator. [Readiness](BOKEH_OPTIMIZATION_READINESS.md): proceed with3C only after approval;4has mathematical primitives but no artistic weighting/combined score. Contour/peak and global feasibility limitations remain. Stop after3B.2.


## Phase 3C update — 20261213-dna3c

Phase3C is implemented and validated under explicit authorization: one-profile Optical DNA dashboard, bounded data windows, physical response inspection, measured focus transitions, quality/history, targeted ray/pupil refinement and scientific exports. See [implementation](PHASE_03C_IMPLEMENTATION.md) and [Phase4 architecture/acceptance recommendations](DASHBOARD_ARCHITECTURE.md). Historical statements above remain scoped to their original delivery. Stop after3C; Comparator/targets/merit/optimization require separate approval.

## Phase 4 update — 20261214-dna4

Phase 4 Comparator is implemented under explicit authorization, superseding historical approval gates above for this phase. See [delivery](PHASE_04_IMPLEMENTATION.md), [mathematical definitions](COMPARISON_METRIC_DEFINITIONS.md) and [actual validation](COMPARISON_VALIDATION.md). Explicit independent roles, strict compatibility, deterministic alignment, scalar/curve/map residuals, protocol B/C acquisition checks, quality/completeness and reviewed task execution are available. Temporary scaling/perturbations are validation fixtures only. No user Lens Scaling Tool, target editor, merit function, weights, optimizer or manufacturing system was added. Future phases still require separate approval; Phase 5 preparation can consume qualified pinned residuals but must preserve missing/uncertain components. Stop after Phase 4.

## Phase 5 update — 20261214-scaling5

Phase5 Optical Lens Scaling is implemented under explicit authorization. Headless dimensional registry, supported even-asphere transformation, fixed/full-similarity modes, target EFL/physical iris, focus/geometry/mechanical screens, immutable candidates and reviewed DNA/Comparator integration are delivered. See [implementation](PHASE_05_IMPLEMENTATION.md) and [actual validation](SCALING_VALIDATION_RESULTS.md).35/85 candidates are starting prescriptions, not optimized or production-certified. Original reference is unchanged. No target editor, merit/weights/optimizer or complete manufacturing/family system is implemented. Phase6 should pin independent target/condition/quality definitions to immutable candidate/profile IDs and requires separate approval. Stop after Phase5.


## Phase6 — Optical DNA Target Editor

Build20261214-target6 adds independent desired-target schema1.0.0, immutable minimal reference dependencies, typed objectives/constraints, eligibility, focal overrides and individual previews. Scientific profile schemas and optical definitions remain unchanged. See [Phase6 implementation](PHASE_06_IMPLEMENTATION.md) and [target validation](TARGET_EDITOR_VALIDATION.md). Phase7 merit/optimization remains unimplemented and requires separate approval.


## Phase7 — Character Merit

Build20261215-merit7 adds independent merit contract/result schema1.0.0, fixed hierarchical normalized losses, separate hard constraints and explicit numerical completeness. Optical engine, metric definitions, measured profiles and Phase5 prescriptions remain unchanged. See [Phase7 implementation](PHASE_07_IMPLEMENTATION.md), [actual validation](MERIT_VALIDATION_RESULTS.md) and [Phase8 readiness](OPTIMIZER_API_REQUIREMENTS.md). No optimizer/search or manual parameter workspace is implemented.


## Phase8 — Manual Optical Optimizer

Build20261215-manual8 adds independent session1.0.0, typed bounded variables/locks/dependencies, explicit compensators, screened manual candidate evaluation and finite studies. Scientific metric definitions and original prescriptions remain unchanged. The optional hashed recipe.evaluationConvention explicitly preserves the prescribed plane/iris; existing missing-field recipe behavior is retained. See [Phase8](PHASE_08_IMPLEMENTATION.md), [actual validation](SENSITIVITY_VALIDATION.md) and [Phase9 readiness](AUTOMATIC_OPTIMIZER_READINESS.md). No autonomous optimizer or search is implemented.

## Phase9 bounded autonomous optimization

Build20261215-auto9 adds bounded coordinate/pattern/multi-start search with immutable targets/parameters, explicit budgets, geometry/constraints/qualification, paired fidelity verification and resumable settled checkpoints. Scientific profile schema2/compact3 remains unchanged. See [Phase9](PHASE_09_IMPLEMENTATION.md), [actual validation](OPTIMIZATION_VALIDATION_RESULTS.md) and [checkpoint contract](OPTIMIZATION_CHECKPOINT_SCHEMA.md). Full OMIT85/35 qualification and independent four-goal Helios verification remain unestablished. Phase10 manufacturing is recommendation only.

## Phase10 engineering and conditional tolerancing

Build20261216-engineering10 adds explicit sourced manufacturing profiles, actual sag thickness/clearance, declared axisymmetric envelopes, unsupported-aware seeded tolerances and bounded robust hooks. Original optical/metric models remain unchanged; scientific profile schema2/compact3 is unchanged. See [Phase10](PHASE_10_IMPLEMENTATION.md), [validation](MANUFACTURING_VALIDATION_RESULTS.md) and [tolerance contract](TOLERANCE_MODEL.md). No camera/supplier/production qualification is inferred. Phase11 is recommendation only.


## Phase11 — Spectral & Flare DNA (20261216-spectral11)

Implemented within the explicitly approved Phase11 scope: validated spectral power/coating foundation, native directional double-reflection/sensor paths, response maps, source sweeps, scoped spectral/flare targets and merit, bounded synthetic coating search, and native multi-wave image rendering. See [Phase11 delivery](PHASE_11_IMPLEMENTATION.md) for actual tests, studies, performance and unsupported mechanisms. All-pair ghosts with unresolved encounter order remain unqualified; T estimates are provisional; no physical/manufacturing validation is claimed. Original prescriptions remain unchanged.

Phase12 Lens Family Manager is a recommendation only: immutable source/candidate membership; versioned geometric/spectral/flare/engineering fingerprints; explicit comparison protocols; missing-condition coverage; target priorities and independent verification. **Not implemented; requires approval after Phase11.**
