# Phase10 — Manufacturing, mechanical envelopes and tolerancing

Build **20261216-engineering10**; manufacturing/profile/tolerance API **1.0.0**. Prerequisite commit **736c80383745bed33a9df50d25a9dd64c700b960**. Live: https://tvlmedia.github.io/AccurateLensTool/ . The delivery commit is the exhaustive created/modified-file manifest. Phase10 only.

New js/manufacturing/{profile,geometry,envelopes,catalog,constraints,distributions,statistics,tolerance,index,optimizer,service,ui}.js, assets/manufacturing.css, scripts/manufacturing tests/demo/browser/benchmarks, sixteen reports and phase10 actual evidence. Modified app asset delivery/shared Worker host/coordinator/DNA initialization/release runner. Automatic Optimizer adds an optional explicitly hashed engineering provider and acceptance/budget hooks; ordinary Phase9 configurations retain their numerical contract. No optical engine/core metrics/catalog coefficients or original prescriptions/candidates are overwritten.

Architecture separates manufacturing source/provenance, actual optical surfaces, explicit physical edges, axisymmetric envelopes, rule classes, catalog metadata, tolerance distributions/perturbations, independent virtual samples, statistics, robust comparison and UI. The existing LLE sag, Phase8 generator/compensators and Phase7 scheduling/qualification remain authoritative. No second ray tracer or complete mechanical CAD is introduced.

All45 prerequisite test programs passed. Release has48 programs: previous45 plus manufacturing geometry/statistics, actual optical/tolerance/robust guards and real browser/Node tolerance parity. Actual browser and old renderers are exercised. Historical Phase9 checkpoint compatibility is explicit and limited to transport-only changes: saved Maker hash90ebe4… is allowed only while every pinned scientific Maker source matches its Phase9 hash. Backend/target/algorithm/bounds checks remain. No general engine-identity bypass is introduced.

Actual demonstrations preserve original Helios/Phase5/Phase9 sources; reconstruct six physical optical elements per actual prescription, retain unknown physical glass edges, run25-sample studies and a bounded technical robustness experiment. All three provisional supplier/manufacturing profiles remain unverified. Full35/85 optical qualification and independent anisotropy qualification remain absent. Robust and nominal searches reach the same selected technical sample in this small experiment; no additional robustness advantage is demonstrated.

- [Manufacturing Profile Schema](MANUFACTURING_PROFILE_SCHEMA.md)
- [Manufacturing Constraints](MANUFACTURING_CONSTRAINTS.md)
- [Element Geometry Analysis](ELEMENT_GEOMETRY_ANALYSIS.md)
- [Mechanical Envelopes](MECHANICAL_ENVELOPES.md)
- [Iris Envelope Model](IRIS_ENVELOPE_MODEL.md)
- [Camera Clearance Validation](CAMERA_CLEARANCE_VALIDATION.md)
- [Glass Catalog Architecture](GLASS_CATALOG_ARCHITECTURE.md)
- [Tolerance Model](TOLERANCE_MODEL.md)
- [Monte Carlo Tolerancing](MONTE_CARLO_TOLERANCING.md)
- [Robust Optimization](ROBUST_OPTIMIZATION.md)
- [Manufacturing Validation Results](MANUFACTURING_VALIDATION_RESULTS.md)
- [Manufacturing Performance](MANUFACTURING_PERFORMANCE.md)
- [Manufacturing User Guide](MANUFACTURING_USER_GUIDE.md)
- [Omit 85 Manufacturing Study](OMIT_85_MANUFACTURING_STUDY.md)
- [Omit 35 Manufacturing Study](OMIT_35_MANUFACTURING_STUDY.md)

Required next inputs: supplier-confirmed element edge/center/diameter/surface capability limits, actual tolerance convention/melt data, documented material availability, iris/retaining/barrel geometry, mount/adapter/camera axial-radial drawings and physical prototype metrology. Phase11 should bind those verified sources into the existing provider and add a separately qualified 3D assembly model/measurement comparison. No Phase11 work or production certification is implemented. Stop after Phase10.
