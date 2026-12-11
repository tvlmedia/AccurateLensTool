# MTF and PSF convergence study

Actual 83 MTF cases and 17 FFT PSF cases: `phase3a/mtf-psf-study.json`. `scripts/optical-dna-reliability/convergence.cjs` uses original Helios prescription and Maker focus construction. Raw frequency samples 5/10/20/40/80 lp/mm, sagittal and tangential, center/half/corner. Plots in `phase3a/mtf-convergence.png`.

## MTF method and isolated factors

LLE`mtf` (`bs` in original minified engine) computes **direct complex-pupil autocorrelation**, not a PSF raster FFT. Therefore FFT padding, PSF raster bounds and Monte Carlo ray method cannot explain this MTF's convergence; changing them has no code path intoMTF. Rectangular pupil discretization, physical clipping boundary sampling, OPD phases and wavelength reference do. `pupilFunction` (`Ke`) and `dnaPupilDiagnostics` expose actual rectangular dimensions, valid/blocked/accepted samples, maximum adjacent phase step. Phase>0.5 waves is a numerical warning, not a complete Nyquist/convergence proof.

Base sweep changes only requested pupil grid 24,48,64,96,128,192,256,384,512 at F2,focus 1500 mm,587.5618 nm. Physical-factor study changes only wavelength 486.1/656.3 nm, aperture 2.8/4 or focus 800/3000 at a time; each has grids 96/192/256. Two polychromatic cases isolate shared reference vs per-wavelength own reference at corner/grid 192. All actual curves and pupil visibility diagnostics retained. No user optical geometry changed to improve curves.

| Field | Δ64→96 | Δ96→128 | Δ128→192 | Δ384→512 |
|---|---:|---:|---:|---:|
| 0 | 0.002281 | 0.003306 | 0.000969 | 0.000116 |
| 0.5 | 0.013206 | 0.006364 | 0.000806 | 0.000616 |
| 1 | 0.011022 | 0.004816 | 0.001714 | 0.000342 |


Δ is maximum absolute change across both directions and five frequencies; threshold **0.01 unchanged**. Coarse 48/96 default Full refinements are insufficient at somefields. Center-normalized ratios become particularly unstable when central MTF approacheszero (ratios>1 are mathematically possible); comparing only center-normalized unity is no proof that underlying raw MTF converged. The denominator must remain eligible independently for future matching.

Recommendations (not silently applied to original recipes): Quick remains a diagnostic low-cost 24/48/64-style assessment and must show unresolved flags; current Quick/Full baseline definitions untouched. Full numerical refinement should opt into 96/192/256 with all consecutive comparisons and phase diagnostics. Reference/future optimization should verify 192/256/384/512, common physical plane and exact wavelength definition, requiring stability of raw and normalized curves plus well-conditioned denominator. Phase warning may require more pupil density even where frequency deltas pass. Passing this tested Helios set does not establish a universal grid for arbitrary aberrated lenses. No alternate ray-sampling method was added to this deterministic grid-based MTF.

## FFT PSF support

LLE`psf` (`Fn`) uses pupil OPD, FFT image formation, and a unit-energy normalized raster. Spatial pitch derives fromλ/(2 n×pupil direction span); target support derives from 2.6×geometric extent+16×Airy scale, rounded to power-of-two and capped. `clipped` means required numerical support exceeds cap, not sensor crop. Default pupil resolution couples to selectedN. Explicit`psfPupilGrid` decouples it for one-factor study; optional`psfPitchScale`,`psfPaddingFactor`,`psfMinN` make numerical changes explicit with recipeVersion 1.1.0`metricOptions`. Existingdefaults unchanged.

Support-only study fixes pupil 128 and pitchScale 1, variesmaxN256/512/1024/2048 withminN256. Required center 256,half 512,corner 1024. At adequate caps, outer 5% energy≈0.000298/0.000255/0.00000973 respectively; normalization to 1 does **not** establish negligible truncation or physical throughput. At pupil 128 phase maxima 0.251/0.639/0.880 waves: half/corner remain phase-underresolved warnings after support clipping disappears. Additional corner cases separately alter pupil 64/256, pitch 0.5/2, or padding 2. A largermaxN 2048 need not use 2048 whenrequestedN 1024; padding 2 is the explicit forced enlargement. Pitch 2 is a coarse sampling sensitivity test, not a recommended repair.

The original bounded corner PSF remains **unconverged/FFT_sampling_limited** in both reference profiles. Extending geometric detector boundaries does not repair it. New metadata records required/requested/actualN, pitch, half-width, extent, Airy scale, pupil/phase/clipping and outer energy. More FFT support can remove the cap flag while leaving pupil aliasing and field/reference issues; no automatic promotion. Geometric moments and diffraction PSFs remain different definitions. Off-axis scalar-pupil coordinate/amplitude approximations and external physical PSF validation remain open; the diagnostics do not prove their correctness.
