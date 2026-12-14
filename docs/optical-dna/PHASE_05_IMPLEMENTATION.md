# Phase 5 — Optical Lens Scaling

Application build **20261214-scaling5**, headless scaling/candidate schema1.0.0. Live application: https://tvlmedia.github.io/AccurateLensTool/ . The delivery message records the published commit.

Implemented separate configuration/property registry, immutable prescription transformation, LLE optical recalculation, geometry screening, mechanical interface handling, independent candidate creation, scheduler/Dashboard/Comparator integration and dedicated user workspace. No second ray tracer, optimization, target editor, artistic weights, match score, glass substitution, automatic repair, advanced manufacturing system or family manager was added.

New files: five modules under `js/lens-scaling` (registry/geometry/index/service/UI), scaling CSS, regression/validation/benchmark/browser/doc scripts, seven reports and actual candidate/profile/comparison/browser evidence under phase5. Updated application HTML/build delivery, small editor-replacement bridge, existing shared worker manifest/coordinator, DNA UI initialization and test runner. Comparator adds one explicit guard for requesting B/C acquisition from a Quick recipe. Roadmap, schema and validation reports are updated. The delivery commit gives the complete file list; unrelated user exports are excluded.

- [Scaling mathematics and conventions](LENS_SCALING_MATHEMATICS.md)
- [Audited property transformations](SCALING_PROPERTY_REGISTRY.md)
- [Geometry methods / controlled failures / guardrails](SCALING_GEOMETRY_VALIDATION.md)
- [Mechanical interface assumptions](SCALING_MECHANICAL_INTERFACES.md)
- [Prerequisites, actual35/85, DNA, similarity, browser and performance results](SCALING_VALIDATION_RESULTS.md)
- [User guide and persistence/export/integration](LENS_SCALING_USER_GUIDE.md)

Actual deliverables include35/85mm starting prescriptions with both preserved original physical aperture and explicitly adjusted paraxial F2. All retain original glasses/topology and reach target EFL at589.3 nm. Original Helios prescription and supplied file hashes are unchanged. The35mm does not establish Mini LF coverage: corner estimates/acceptance are unqualified or insufficient, and matched-background defocus remains unresolved. The85mm has measured corner support/illumination estimates but is not a certified full-gate production lens.

All 33 release suites pass: all 30 prerequisite suites plus scaling contracts/integration (including actual B solved-acquisition planning at the explicit587.5618 nm convention), actual recorded validation and real Chromium parity. Full release output is retained in phase5/test-results.txt. Native snapshots roundtrip exactly; existing external writer precision is reported separately. Seven actual browser screenshots and worker evidence are retained. A temporary browser disconnection was recovered; the retained actual regression screenshots were subsequently saved. No mobile-layout certification is claimed.

## Limits and Phase 6 architecture recommendation

Only coaxial spherical/conic/conventional even-polynomial optical scaling is qualified; decenter translations can be transformed but complex geometry and other aspheric representations block candidate creation. Polynomial geometry uses numerical radial screening, not certified intervals. Unknown outer mechanics/camera envelopes, material approximations, sampling/convergence, sensor-plane focus, diffraction and external export precision limits remain explicit. Nominal/physical-stop-equivalent F/# is not calibrated T-stop or guaranteed unobstructed aperture. Candidate library is session memory and source/profile/candidate artifacts must be exported for persistence.

Phase 6 should consume immutable candidate IDs, source hashes and scaling configuration as provenance, and pin qualified measured profile/Comparator components with exact conditions/units. A future target schema should distinguish physical constraints, artistic targets, numerical quality and unsupported values. Do not equate scaled geometry or absent measurements with an achieved target. Weights/merit/optimization need their own approval and validation. No Phase 6 feature is implemented here.

Stop after Phase 5 and wait for approval.
