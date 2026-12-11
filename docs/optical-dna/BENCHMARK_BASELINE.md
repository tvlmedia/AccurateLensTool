# Optical DNA Phase 0 — benchmark baseline

These are audit measurements, not DNA product-performance promises. The authoritative fixture is the user-supplied `Helios-44_59mm_F2.zmx`, SHA-256 `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5`. It uses approximate nd/Vd model glasses. No prescription, physical aperture or optical calculation was edited.

## Reproduction and conditions

```sh
node docs/optical-dna/benchmark.cjs /absolute/path/Helios-44_59mm_F2.zmx
npm test
```

The fixture is a user-owned local/untracked file, not newly distributed in this commit. `BENCHMARK_RAW.json` records its path/hash, engine hash, runtime, exact settings, raw repetitions and output status. An optional second CLI argument supplies HELIOS44.AGF for the separate earlier three-index variant; do not silently substitute that variant. `BENCHMARK_THREE_INDEX_SUPPLEMENT.json` is the preliminary run, explicitly superseded by the user reference; its recipe lacks the later 96/1024 refinements.

Current measured machine: **Apple M4 Max, 14 logical CPUs, 36 GiB memory, Darwin 24.6.0 arm64; Node v24.16.0**. Functions were loaded in the host JS realm, not a VM context that adds global-lookup overhead. Node is one thread. Two warmups precede each timing group; preparation is outside timing except named build/prepare rows. First-order/cached-field timings are extremely small and include timer/JIT effects; do not extrapolate them to complete job latency.

Analysis fields are center, half and full Mini LF sensor half-diagonal in paraxial image-height coordinates, gate 36.70×25.54 mm. Original physical surfaces/openings remain fixed. Analysis wavelengths are the supplied three active lines, with the original reference 589.3 nm and equal weights. Bokeh uses 589.3 nm only, sensor paraxially focused at 2 m, sources at 10 m, 5 mm disks, constant per-source intensity 1, seed 42, no Fresnel/absorption losses. Grid 13×9, 400 mm spacing, 480×334 detector raster. These are explicit measurement conditions, not universal reference-profile defaults.

## Fresh Node measurements on supplied reference

| Operation | Median ms | Range ms | Repetitions |
|---|---:|---:|---:|
| first-order build | 0.01371 | 0.00908–0.11479 | 101 |
| full build incl three field auto-bounds | 0.11654 | 0.09421–0.23504 | 21 |
| individual cold edge fieldState | 0.04233 | 0.03850–0.26004 | 51 |
| individual cached edge fieldState | 0.00013 | 0.00008–0.00058 | 101 |
| spot edge nrd32 three wavelengths | 3.59667 | 3.39025–3.81133 | 7 |
| MTF edge nrd48 three wavelengths five frequencies | 6.33192 | 5.84171–6.84800 | 7 |
| MTF edge nrd96 three wavelengths five frequencies | 15.95413 | 15.61012–17.30363 | 5 |
| PSF edge maxN512 three wavelengths | 63.24083 | 58.59412–66.24925 | 5 |
| PSF edge maxN1024 three wavelengths | 180.11587 | 177.77804–186.58637 | 3 |
| relative illumination n9 three wavelengths | 136.98508 | 136.41121–137.39538 | 5 |
| bokeh preparation single monochrome | 0.12233 | 0.10979–0.39054 | 11 |
| single bokeh source 4096 attempts | 4.03025 | 3.77892–5.40871 | 11 |
| single bokeh source 65536 attempts | 58.43512 | 57.82638–59.77792 | 5 |
| full grid 117x4096 attempts no raster deposit | 393.73617 | 391.32296–395.90608 | 5 |
| single source deposit and metrics 480x334 | 13.91988 | 12.99529–18.14558 | 11 |

The 4096-attempt isolated source accepts 1812 rays; the 65536-attempt source accepts 28999. Full grid 479,232 attempts accepts 158995 and deposits 158995 on the sensor. Grid timing includes ray/sample generation and sparse hit arrays but excludes raster deposit, metrics, workers, image display and PNG. Deposit/metrics timing includes the 65536-sample source deposition into a 480×334 raster and metric scans; the scan cost can exceed a low-sample trace. These row costs must not be added as if all caches/preparations were independent in a production scheduler.

### Validity matters more than a fast return

- Supplied reference EFL 58.6002269859 mm, BFL 38.0794965132 mm, S1-to-image 77.8694965132 mm. These are nominal/model engine outputs, not factory metrology.
- Physical stop radius 9.575 mm versus nominal F2 marginal height 9.7015202712 mm exposes a pupil-definition inconsistency; values were not forced to agree.
- Edge PSF at 512 **and 1024** returns `ok:true, clipped:true`. Their timing is measured, but their PSF/EE/Strehl cannot be admitted as valid DNA samples. No claim that 1024 resolves the reference.
- Edge MTF five requested frequencies at nrd48 versus 96 differs by up to 0.023869 absolute. This is a grid-sensitivity probe, not proof that 96 is converged.

## Profile workload estimates — no DNA profiles implemented

The following recipes are **proposals** and timing sums are estimates from the rows above, not actual measured profile runs. They exclude parsing/hash IO, future contour/convergence/feasibility checks, independent references, UI and any unknown manufacturing constraint cost. Unconverged nodes must be marked invalid, not accepted to meet the budget. Bokeh is monochrome; analysis MTF/spots use the three supplied wavelengths.

| Proposed recipe | Representative work | Single-thread arithmetic estimate |
|---|---|---:|
| Quick DNA | 5 fields: spot32 + MTF48 at 5 frequencies; 5 isolated sources at 4096 attempts; 5 deposit/metric passes | ~0.14 s |
| Full DNA | 9 fields: spot32 + MTF96; 27 sources = 9 fields×3 source depths at 16,384 attempts (ray cost extrapolated from 65,536/4); 27 metric passes; 9-point illumination | ~1.08 s |
| Reference DNA | 21 fields: spot32 + MTF96; 315 source evaluations = 21 fields×5 depths×3 seed shifts at 65,536 attempts; 315 metric passes; 21-point illumination cost linearly extrapolated | ~23.5 s |

PSF is excluded from accepted profile budgets until a valid sampling policy exists. Attempting 9 capped 1024 PSFs adds ~1.62 s; 21 adds ~3.78 s, while still producing sampling-limited nodes in this tested condition. Higher valid FFT sizes/costs have not been measured. Reference DNA is therefore a fidelity/validation target, not a promise of a complete valid profile in the estimated time.

### Repeated optimization implications

1000 independent spot32 calls cost roughly 3.6 s at this field/configuration; 1000 MTF48 calls ~6.3 s; 1000 source 4096 calls ~4.0 s; 1000 source 65536 calls ~58.4 s; 1000 nine-field illumination calls ~137 s. These estimates follow ms×1000/1000 and are not new repeated-run measurements.

1000 proposed Quick evaluations are ~139 s before future overhead; 1000 Full ~1 thousand seconds; 1000 Reference ~6.5 hours. A 20-parameter central finite-difference step may require 41 evaluations; 100 iterations multiply the cost by 4100, and a three-lens family multiplies again. First-order feasibility and selected deterministic single-source/MTF primitives are plausible hundreds/thousands-times workloads; full grids and sampling-limited PSFs are poor inner-loop defaults. Stage fidelity and holdout checks are required; do not trade physical clipping or brightness for speed.

## Browser measurements

Fresh browser measurements on the **same supplied file** are recorded separately in `BENCHMARK_BROWSER.json`; the audit-only instrument is `browser-benchmark.html`. Choose the local reference file, click Measure, and compare its SHA-256 to the authoritative fixture. No data is posted to a server. Main-thread timings and cold-start worker wall times are different categories; browser timer quantization prevents meaningful interpretation of tiny first-order medians. Worker costs include startup, tracing, ordered merge and linear snapshots but exclude viewer/metric drawing.

### Fresh browser results on the supplied reference

Chromium 157 / macOS, 14 reported logical CPUs; exact user-agent and timestamps are in the raw file. Analysis cases use the same reference wavelengths/field settings as Node. Browser timer resolution is approximately 0.1 ms here: a first-order median reported as 0 means **below the timer quantum**, not zero computational cost.

| Browser main-thread analysis | Median ms |
|---|---:|
| first-order build | <0.1 (quantized) |
| cold edge fieldState | 0.10 |
| MTF edge nrd48 3wl five lp/mm | 7.10 |
| PSF edge maxN512 3wl | 63.70 |
| relative illumination n9 3wl | 90.80 |

The 512 PSF is still sampling-limited. Worker timings use three complete cold-start runs per setting:

| Sources × attempts | Workers | Median ms | Attempts/s | Accepted/s | Accepted rays |
|---|---:|---:|---:|---:|---:|
| 1 ×4096 | 1 | 73.80 | 55,501 | 24,553 | 1812 |
| 117 ×4096 | 1 | 366.40 | 1,307,948 | 433,938 | 158995 |
| 117 ×4096 | 4 | 156.80 | 3,056,327 | 1,013,999 | 158995 |

A single source is startup-dominated (~74 ms wall versus ~4 ms Node tracing); a persistent optimizer worker service should avoid creating workers for every scalar evaluation. The 117-source grid is ~1.31 M attempts/s with one worker and ~3.06 M with four on this fixture. Estimated linear/worker buffers are about 5.2 MB, not whole-process memory. No implication of the same speed for another lens, source count, transport mode or valid larger FFT.

The earlier `docs/BOKEH-BROWSER-BENCHMARK.json` measured the **sample Gauss** (~4.01 M attempts/s with four workers for 117×4096) on a different case. It is historical context, not a Helios measurement and not substituted for the fresh Phase 0 results. The older Node 1.49 M attempts/s audit likewise used a pupil-coordinate Gauss proposal with a very different acceptance rate; it is not directly comparable to physical-source sampling.

## Tests

`npm test` exited 0. All existing syntax/dependency/sample, sensor, aperture, physical image geometry, reciprocal tracing, spectral preparation, radiometry, wave adapter, chart integrator and bokeh tests pass. No separate lint/build task exists in package.json. Tests are bounded numerical/internal evidence, not independent full-system LensSim/real-lens validation. Runtime/prescription files remain unchanged.
