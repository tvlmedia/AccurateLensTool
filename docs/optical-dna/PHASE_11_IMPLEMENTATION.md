# Phase 11 delivery and implementation

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Phase11A spectral foundation,11B directional ghost traversal and11C analysis/integration are implemented. The original LLE engine and existing legacy scientific registry/target schemas remain intact; new scoped modules reuse their sag/intersection/catalogue, ResponseMap/Moments, hashing/snapshots/compact storage, Character Merit weights/loss/completeness and Phase9 bounded search kernels. No Lens Family Manager is implemented.

## Architecture and files

New modules are under js/spectral-flare/: configuration, radiometry, coatings, transport, color, measure, registry, analysis, optimizer, image, scenes, mechanics, service, worker/scene-worker/Node transport, UI and CSS. Public API is index.js. Source files are fetched by the existing Maker browser-host loader; the new workspace has an isolated service worker, and two-worker sweeps distribute independent scenes. Existing core sources are unchanged. The explicit automatic-checkpoint compatibility allowlist now includes the Phase10 transport identity only when the unchanged scientific Maker source pin matches. No arbitrary saved hash is accepted.

Modified plumbing: index.html build/tab/script/style wiring; optical-dna-ui initialization and build URL; Maker browser-host/coordinator/worker-browser build/module transport; automatic-optimizer/compatibility; scripts/check-all; development roadmap. Twenty-one reports and reproducible evidence live here/phase11. No unrelated exports or candidate files are staged.

## Delivered capabilities

Versioned configuration; nm quadrature/SPD/detector models; original material dispersion and explicit absorption; validated Fresnel S/P power/TIR; four supported coating models and synthetic presets; interface assignments/locks; actual primary/double/sensor return paths; exclusive energy ledgers; map/pair inspection; source/stop/distance/spectral/sensor sweeps; partial/cancelled output; spectral and flare DNA; F1/F2/F3 comparison; scoped curve/scalar/path targets and hierarchical merit; bounded synthetic coating experiment; native multi-wave backward image rendering with raw buffers and linear ghost addition; actual browser/Node parity; measured performance.

T-number remains provisional; full polarization, thin films, scatter, veiling glare, barrel reflection, polygonal blade geometry, diffraction stars and cover-glass tracing remain unsupported. Nonmonotone directional encounters remain unresolved instead of being silently reordered. General Phase10 mechanical volume clearance is diagnostic; only native optical apertures and explicitly declared planar baffles clip this ray model. Source sampling is uniform reference-disk quadrature, not validated pupil importance sampling.

## Actual studies and results

| Synthetic model | Primary / incident disk | Conditional optical throughput | Provisional T | Ghost power diagnostic | Aggregate ghost gate |
| --- | --- | --- | --- | --- | --- |
| bare | 0.14752224 | 0.62726347 | 2.5584597 | 0.0040421339 | unqualified |
| neutral-low | 0.22589239 | 0.96047246 | 2.0675743 | 0.000059819027 | unqualified |
| warm-reflection | 0.19800612 | 0.84169416 | 2.2086476 | 0.00098813956 | unqualified |
| cool-reflection | 0.20805343 | 0.88481074 | 2.1541622 | 0.000568084 | unqualified |

All45-pair totals are diagnostic where unsupported branches occur. The selected-path convergence and coating optimization provide separately qualified model estimates, not measured lens validation. On-axis selected aggregate independently agrees closely; off-axis map/position convergence remains inadequate. See [convergence](FLARE_NUMERICAL_CONVERGENCE.md), [optimization](COATING_OPTIMIZATION.md), [85mm](OMIT_85_FLARE_STUDY.md), [35mm](OMIT_35_FLARE_STUDY.md) and [performance](SPECTRAL_FLARE_PERFORMANCE.md).

## Validation and release

Existing48 programs passed before changes. Release runner contains53 programs including5 new spectral/flare suites. Foundation7 groups; ghost paths7; analysis9; quality7; actual Chrome/Node parity. Fresh Chrome also exercises the new UI, source copy, spectrum/ghost maps, linear spectral chart, two-worker sweeps, frame playback, cancellation, cached exposure, persistence and11 existing tabs. Existing Bokeh/Image/DNA rendering is actually rerun. Automated browser fixture parity/replay is distinguished from those fresh browser runs. Screenshots: [browser-ghost-map.png](phase11/browser-ghost-map.png), [browser-ghost-inspector.png](phase11/browser-ghost-inspector.png), [browser-spectral-image.png](phase11/browser-spectral-image.png).

Raw evidence includes [foundation-validation.json](phase11/foundation-validation.json), [path-validation.json](phase11/path-validation.json), [analysis-validation.json](phase11/analysis-validation.json), [browser-evidence.json](phase11/browser-evidence.json), [browser-parity.json](phase11/browser-parity.json), [browser-render-regression.json](phase11/browser-render-regression.json), [performance.json](phase11/performance.json). Final test/deployment records are added after execution.

```sh
node scripts/check-all.cjs
node scripts/spectral-flare/study.cjs
node scripts/spectral-flare/check-quality.cjs
node scripts/spectral-flare/benchmark.cjs
# Local HTTP server + externally installed Playwright/Chrome:
node scripts/spectral-flare/browser-e2e.cjs
node scripts/spectral-flare/check-browser.cjs
node scripts/spectral-flare/document.cjs
```

## Preserved limitations and next phase

Original prescriptions and Phase5/9/10 candidates are unchanged. The six-element Helios retains approximate nd/Vd glasses and explicitly assumed lossless absorption. No historical coating, proprietary technology or camera sensitivity is inferred.

The 35/85 mm designs remain unqualified for complete optical feasibility and manufacturability. Mini LF coverage and corner/Protocol C background conditions remain unresolved for35. Rear optical intrusion is21.2563615106 mm behind the LPL flange; camera collision is unknown without its actual envelope. Phase10 had9/25 fully qualified experimental tolerance samples and16 incomplete, not factory yield. Decenter, tilt, wedge and glass tolerances remain unsupported. Robust optimization established no additional advantage.

Physical measurements required before calibration are listed in [physical validation requirements](PHYSICAL_FLARE_VALIDATION_REQUIREMENTS.md). Phase12 recommendation is immutable lens-family membership, versioned condition-qualified fingerprints and target/verification records; implementation requires new approval. Stop after Phase11.

## Delivery index (requested31 items)

1. Release commit: the Phase11 commit recorded in the delivery message; reproducible with git log -1 -- docs/optical-dna/PHASE_11_IMPLEMENTATION.md.
2. Build:20261216-spectral11.
3. Application: https://tvlmedia.github.io/AccurateLensTool/ .
4. Created/modified files: architecture list above; exact tracked inventory is the release commit diff.
5. Spectral architecture: [foundation](SPECTRAL_RADIOMETRIC_FOUNDATION.md).
6. Absorption: [explicit material path lengths/Beer-Lambert](GLASS_ABSORPTION_MODEL.md).
7. Fresnel: [analytical validation](FRESNEL_VALIDATION.md),7 foundation groups.
8. Coatings: [four supported power models](COATING_MODEL_SCHEMA.md), per-interface overrides/provenance/locks.
9. Thin films: [unsupported](THIN_FILM_MODEL.md).
10. Energy: [actual path ledger tests](phase11/path-validation.json), exclusive losses/escape/untraced balance.
11. Transmission: [spectral DNA](SPECTRAL_DNA_SCHEMA.md), geometric acceptance and loss factors separate.
12. T-number: provisional conditional-throughput estimate on axis only; no calibrated stop.
13. Ghost architecture: [native LLE directional adapter](GHOST_PATH_ARCHITECTURE.md).
14. Ghost validation: [7 analytical/native parity groups](GHOST_PATH_VALIDATION.md).
15. Sensor reflection: [optional generic specular power](SENSOR_REFLECTION_MODEL.md); cover glass unsupported.
16. Scatter/veiling glare: [unsupported](SCATTER_AND_VEILING_GLARE_LIMITATIONS.md).
17. Test bench: [source/stop/spectral/distance/sensor sweeps, maps, path isolation, cancellation](SPECTRAL_FLARE_USER_GUIDE.md).
18. Spectral DNA: [schema, curves, explicit SPD/detector integration](SPECTRAL_DNA_SCHEMA.md).
19. Flare DNA: [per-pair/aggregate descriptors, quality and raw maps](FLARE_DNA_SCHEMA.md).
20. Numerical convergence: [actual seed/budget/resolution study](FLARE_NUMERICAL_CONVERGENCE.md); off-axis spatial failures retained.
21. Helios: [four synthetic coating studies and source/stop diagnostics](HELIOS_FLARE_STUDY.md).
22. 85mm: [Phase5/9 diagnostics](OMIT_85_FLARE_STUDY.md); no complete feasibility claim.
23. 35mm: [clipping/coverage/intrusion limits preserved](OMIT_35_FLARE_STUDY.md).
24. Optimization: [two bounded synthetic coordinates, primary constraint and paired independent verification](COATING_OPTIMIZATION.md).
25. Benchmarks: [actual operation costs](SPECTRAL_FLARE_PERFORMANCE.md).
26. Memory: process heap/RSS snapshots and separate planned map/compact-storage bytes in [performance evidence](phase11/performance.json).
27. Screenshots: [ghost map](phase11/browser-ghost-map.png), [inspector](phase11/browser-ghost-inspector.png), [spectral image](phase11/browser-spectral-image.png).
28. Tests: [53-program release log](phase11/test-results.txt), [release record](phase11/release-validation.json), [fresh Chrome and Node parity](phase11/browser-parity.json).
29. Physical measurement requirements: [whole-lens and component/supplier measurements](PHYSICAL_FLARE_VALIDATION_REQUIREMENTS.md).
30. Remaining limitations: explicit unsupported mechanisms and preserved Phase10 limits above; no calibrated camera/color/flare, manufacturing readiness or independent physical validation.
31. Phase12 recommendation: immutable family/source/candidate identities, versioned condition-qualified fingerprints and target/verification records; [architecture recommendation only](PHYSICAL_FLARE_VALIDATION_REQUIREMENTS.md). Stop after Phase11.
