# Phase 3A — Measurement reliability

Build `20261211-dna3a`. Scope: numerical reliability only. Phase 3B and later features are not implemented. Baseline commit `6d658169face8d448e499d0d0666c95af49fc5be` remains intact in `phase2/`.

## Audit and architecture

Reviewed Phase 0/1/2 documents, registry, snapshots, recipes, planner, scheduler, adapters and original profiles. `js/optical-dna/context.js` owns immutable physical configuration/private LLE runtime; `backend.js` loads existing LLE and bokeh-core. `adapters.js` uses LLE for first order/MTF/PSF/illumination and bokeh-core for forward distributions. `convergence.js` evaluates explicit refinements and retains all consecutive comparisons. `optical-dna-maker/evaluate.js` privately reduces the iris and constructs a shared reference-wavelength sensor plane. `planner.js` deduplicates contexts/tasks; `scheduler.js` assigns private context units to workers. None of these create a second ray tracer.

## Baseline and actual new reference evaluation

Pre-change exact replay: Quick 1.647 s, Full 52.904 s; **zero value differences and zero status differences** for both. See `phase3a/baseline-reproduction.json`. New runs reuse the same source and recipe hashes, metric set and tolerances. Denominators remain Quick 101 / Full 6130. Optical-response descriptors remain separate and never inflate these totals.

| Measurement status | Quick before | Quick after | Full before | Full after |
|---|---:|---:|---:|---:|
| valid | 61 | 61 | 3675 | 3830 |
| unconverged | 18 | 18 | 1226 | 1241 |
| insufficient_sampling | 14 | 14 | 874 | 912 |
| calculation_failed | 0 | 0 | 210 | 0 |
| not_evaluated | 2 | 2 | 145 | 147 |
| unsupported | 6 | 6 | 0 | 0 |

| Transition | Full measurements |
|---|---:|
| valid → valid | 3670 |
| unconverged → unconverged | 1219 |
| not_evaluated → not_evaluated | 145 |
| valid → unconverged | 5 |
| insufficient_sampling → insufficient_sampling | 872 |
| insufficient_sampling → valid | 2 |
| unconverged → valid | 7 |
| calculation_failed → valid | 151 |
| calculation_failed → unconverged | 17 |
| calculation_failed → not_evaluated | 2 |
| calculation_failed → insufficient_sampling | 40 |


New Node Quick 2.841 s and Full 27.466 s, workers 2. Full requested/executed 22,364,160/22,364,160 primary attempts, accepted 5,264,996, rejected 17,099,164. Old Full executed 21,159,936, below requested 22,364,160 because 21 aiming failures executed no primary rays. Timing includes runtime scheduling/assembly but export/import separately; OS warmup/concurrent study workloads differ, so no controlled speedup claim. Browser timings/parity are in the browser artifacts.

All 210 formerly failed metrics now have verified source aiming:151 valid,17 unconverged,40 insufficient,2 undefined orientation. Additional legacy roots returned sensor residuals up to 1.79349 mm despite a nominal result; strict verification corrects these too. **881 values/qualities change**, all carrying verified radial-fallback provenance. Of previously available results,7 unconverged and 2 insufficient becomevalid, while **5 valid becomeunconverged** (4 orientations and 1 centroid). The full lossless per-measurement change ledger includes conditions, old/new values/flags and solver trace. This is corrected geometry, not looser convergence. Other families and Quick values are unchanged.

## Source immutability and scope

Original supplied ZMX SHA256 `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5`. No edits to that file. Physical apertures and recipe identities preserved. Numerical controls are opt-in. Default LLE MTF/PSF matches the Phase 2 engine bit-for-bit at center/10°/20° in `engine-parity.cjs`. Existing Image Simulation and Bokeh regressions remain required.

## Delivery artifacts and reproduction

- `phase3a/reference-evaluation.json`: actual counts/budgets/timing/sizes/high-water memory.
- `phase3a/helios-{quick,full}.compact.json.gz`: scientific reference profiles, strict lossless import.
- `phase3a/helios-full-changes.json.gz`: every changed metric, with unchanged denominator.
- `phase3a/mtf-psf-study.json`, `source-aiming-investigation.json`, `aperture-study.json`, `storage-benchmark.json`.
- `scripts/optical-dna-reliability/`: study/evaluation/regression scripts; baseline script intentionally describes the **pre-change** replay and should not be expected to match new corrected geometry.

Use `npm test`. Baseline/Full studies are retained artifacts rather than silently expensive test-time reruns. Reliability checks cover actual worker termination and acknowledged result retention, no fabricated exact work count after lost workers. See companion reports for remaining numerical limits. No independent physical validation, master designation, comparator, scores or optimizer.


## Browser provenance distinction

The imported UI snapshot and the preserved headless Phase 2 Full snapshot have different content hashes (UI metadata), so they are not silently normalized. Reference before/after comparison uses the exact preserved source; browser parity reruns each browser-exported source snapshot and recipe verbatim in Node. Current Quick and Full agree in all values/quality within abs/rel 1e-10; see separate parity artifacts. A preceding verified browser Full run completed in 81.80 s with 2 workers; final-run timing is retained in browser-full-validation.json. Main-process Node timings are not a browser performance guarantee.

## Recommended Phase 3B gate

Before advanced bokeh descriptors, validate full-support weighted kernels under ray/refinement/rotation changes; implement explicitly defined finite-conjugate magnification and central-defocus bracket solvers for B/C protocols, with branch/reachability reporting. Resolve memory pressure with measured streaming approaches and independently qualify raw-center MTF denominators. Contour/swirl/cat-eye scores, dashboard, comparator and merit/optimizer remain out of this delivery.

Companion reports: [reliability and protocols](MEASUREMENT_RELIABILITY.md), [MTF/PSF convergence](MTF_PSF_CONVERGENCE.md), [source aiming](SOURCE_AIMING_VALIDATION.md), [storage benchmarks](PROFILE_STORAGE_BENCHMARKS.md).

The final publication also versions the worker bootstrap URLs to avoid mixing cached Phase 2 loaders with new modules. Retained numerical artifacts precede this bootstrap-only change; their exact producer hashes remain intact. Engine/core/definition identities and scientific values are unchanged by URL cache versioning. The final live Quick workflow is checked separately after publication.
