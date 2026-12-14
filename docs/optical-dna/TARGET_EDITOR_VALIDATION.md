# Phase6 validation and actual results

Build **20261214-target6**, schema **1.0.0**. Original prerequisite suite: 33 passed. All **36 release suites pass**. Release suite now includes three additional target suites (contracts/integration, advanced references/distributions and actual browser Worker parity). See `phase6/test-results.txt` for the final complete run and `phase6/browser-evidence.json` for actual Chrome checks; no synthetic browser results are substituted.

Helios Character Reference contains 15 explicitly selected objectives: 10 qualified reference-derived, 3 unconverged, 1 provisional field progression with undefined center source and 1 inactive unsupported flare requirement. The OMIT experimental copy contains 16 objectives, including an explicit pending Protocol C background objective. Illustrative edits are -15% background anisotropy, +15% selected recorded absolute sagittal MTF at 20 lp/mm (actual recorded aperture/wavelength retained), and 25% corner light-loss reduction using an unconverged source kept visibly ineligible. Historical rich Helios and focus sources have their own source prescription hashes. They are never presented as measurements of the Phase5 source hash.

The 35/85 focal configurations share one experimental master targetId. At 589.3 nm their native EFLs remain 35.000000/85.000000 mm, explicitly adjusted calculated F2. BFL/track remain about22.7436/46.5089 mm and55.2346/112.9502 mm. Native source and candidates are unchanged. Geometry screening passes within its original declared-domain limits; mount/camera compatibility remains unverified. Four-corner coverage is missing/unqualified and cannot pass. 35mm background C remains unresolved. Native 35mm LPL rear optical intrusion is21.2563615 mm; no camera-envelope clearance is invented. Other apertures still clip.

Actual candidate previews retain individual signed deviations, including provisional or unconverged values, without a combined score. Rich wavelength/condition objectives absent from Phase5 candidate data remain missing. For the illustrative background anisotropy target0.2145936460, the35mm signed deviation is+0.3001532771 and85mm is−0.0707208797. Both are provisional because calculated aperture conventions differ; these are neither match percentages nor qualified design achievements. Full outputs: `phase6/35-preview.json`, `85-preview.json` and `demonstration.json`. Only numericalDecisionQualified rows may establish qualified numerical target decisions; exploratory signed differences do not imply achievement.

Actual browser checks: demonstrations, scalar bounds rejection preserving previous revision, scalar/priority/tolerance save, control-point edit, family35/85 previews, missing corners/unresolved C, downloaded JSON import roundtrip, overlays and existing source scaling calculation. Existing DNA/Dashboard, Comparator, Bokeh and Image Simulation workspace visibility and initialization are exercised; their scientific/render engines also retain the existing automated regression suites. A separate actual Chrome run completed a256-attempt point-source Bokeh render, a32px-wide geometric Image Simulation chart render and loaded the2070-measurement Dashboard successfully; see `phase6/browser-render-regression.json`. A separate production coordinator Worker imports actual profiles and produces target/previews exactly equal to Node. Screenshots are actual browser captures under phase6. No optical remeasurement is triggered by editing targets.

Automated target scenarios cover strict schema/hash/version checks, deterministic roundtrip/revisions, source immutability, scalar/relative/absolute/loss/axial semantics, near-zero handling, metric bounds, priorities/tolerances, curves/gaps/envelopes/monotonic energy, integrated-mass normalization, actual compatible blending and incompatible units/versions/physical/protocol conditions, synthetic axial fixture explicitly labeled, external dependency resolution, geometry/mechanical/coverage constraints, contradictions, family inheritance/duplication, redundancy warnings, actual previews and unsupported/unconverged sources.

## Performance

Measured Node wall-clock benchmarks (20 iterations; lookup1000) on this host. Source:2070 measurements,22246160 expanded bytes. Portable experimental target about180KB; only required components are embedded, not the22MB source profile. Measurement/render work is absent from target edits. Full machine-readable timings: `phase6/performance.json`.

| Operation | Median ms | P95 ms |
|---|---:|---:|
| empty-target-creation | 0.0358 | 0.7181 |
| large-profile-index-2070-records | 0.4448 | 2.5668 |
| indexed-reference-lookup | 0.0001 | 0.0001 |
| metric-selection | 0.0740 | 1.9794 |
| reference-target-creation | 1.0047 | 1.7856 |
| strict-target-validation | 3.1420 | 3.8763 |
| curve-edit-validation | 13.2348 | 14.0072 |
| compatible-reference-blending | 1.2630 | 1.8788 |
| dependency-inspection | 3.5695 | 4.8612 |
| candidate-individual-preview-large-profile | 6.4450 | 11.0764 |
| portable-serialization | 4.2572 | 4.6658 |
| strict-portable-import | 3.6872 | 4.3615 |

## Limits

No physical feasibility proof, calibrated transmission, camera compatibility, manufacturing certification, unsupported contour/peak/flare promotion, merit aggregation, optimization or complete family manager. Source valid is numerical qualification only. Existing focus sweeps remain unconverged; they cannot provide a qualified focus-transition goal. The current imported-sweep convenience editor exposes recorded moment diameter/aspect/axes only; other focus-dependent components can use explicitly selected measured profile progressions where available. Exact source acquisition conventions remain required. JSON advanced forms expose engineering details; dedicated visual mechanical planning and mobile certification are deferred.
