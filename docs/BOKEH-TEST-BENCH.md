# Physical Bokeh Test Bench — build 20261211-bokeh1

## Delivered scope

A separate Bokeh Simulator tab directly traces finite point/disk emitters through the currently loaded 3D optical engine. It does not convolve arbitrary bokeh shapes or add swirl, cat-eye masks, blur, distortion, glow or colour offsets. Scenes: Single Point, 13×9 Grid, 31×21 Frame with six-cell border, Depth Corridor, two independent foreground/background groups and deterministic Random Practicals. Distances/defaults are 10 m sources and 2 m focus, 5 mm diameter, black background. Physical spacing, counts, positions, diameter, depth and intensity are editable. Fit/position presets are explicit paraxial placement operations; sensor changes never refit sources.

Use the shared sensor controls for Mini, Mini LF, VENICE, GFX, Alexa 65, IMAX or custom dimensions. Output width/height are independent; height 0 follows sensor aspect. Exact custom rasters display their physical pixel aspect. The pixel grid is a physical box detector, not an added blur filter.

The existing lens prescription is read without mutation. Auto openings are frozen in a render snapshot **before** changing conjugates and prominently reported as estimates, not measured mechanics. Explicit aperture shapes are retained. The optional f-number override changes only the physical stop in that snapshot. Current-plane/manual modes retain the prescribed plane; paraxial and best modes move the sensor in the snapshot. Best focus is a bounded 33-position on-axis geometric RMS search; a boundary minimum is rejected. No internal focusing movement is invented. Manual offset is added to the selected plane and is reported in the configuration.

## Optical integration

`js/bokeh-core.js` prepares the same `LLE.buildSystem` and invokes `LLE.traceRay` for every primary sample. Source samples are uniform over a z-normal disk; zero diameter is a point. Every source has constant total relative radiant intensity I, distributed across its disk and isotropic in emission direction. Changing disk size preserves total emitter intensity rather than surface radiance. Emitters add incoherently and do not occlude one another. There is no model of bulb glass, filament shape or scatter.

Direction sampling uses a known mixture: 95% uniform solid-angle cone toward the front lens region plus 5% uniform forward hemisphere. The hemisphere provides full support even when the importance cone/bound is imperfect. Cone and hemisphere PDFs are **added** where they overlap. A transmitted ray contributes I × T / p(direction). Blocked/missed/TIR rays contribute zero. Divide by every attempted sample for that source, then by physical pixel area for relative irradiance. There is no successful-ray or per-ball normalization, no extra pupil-area factor and no duplicate sensor cosine. Uniform disk-area averaging already accounts for the specified constant-total-intensity spatial emission model.

Forward tracing has positive-path checks and the engine's exact surface intersection/refraction and aperture tests. Geometric aberrations, defocus and clipping therefore affect physical intercepts. The pupil visualization plots accepted/rejected sample lines on the first-surface vertex plane. This is an object-side directional visibility diagnostic, **not** an exact pupil conjugate or a fabricated stop silhouette. Points outside its plotted bound are counted. The displayed acceptance fraction is proposal-dependent; integrated energy is the radiometric measurement.

The engine adds an opt-in `physicalTransmission` result. `none` explicitly ignores Fresnel losses. `bare` multiplies scalar unpolarized bare dielectric Fresnel power transmission at the actual incident angles; it does not call the older assumed-cement interface model. Polarization evolution and measured coating stacks remain unsupported. Optional Beer–Lambert absorption uses known extinction data and rejects missing data rather than silently assuming transparency. Object and image media must be air for this transport estimator.

## Worker and viewer integration

`bokeh-worker.js` reuses the optical engine; `bokeh-pool.js` uses at most 2048 attempts per source job, ordered merging, progressive equal-sample passes, configurable workers and hard worker termination for cancellation. Sample IDs/seeds do not depend on execution order. Worker count is capped by source count: a single source currently uses one worker. Batches can later be parallelized per source without changing sample IDs. Global progress includes attempts/s, accepted/s and ETA. Linear accumulation is Float64; selected-source isolation is a separate linear buffer. Resolution is rejected if the conservative buffer budget exceeds 512 MiB. Estimates shown exclude the whole browser/engine heaps.

The existing image viewer now accepts an optional scope; its original Image Simulation behavior remains the default. Bokeh reuses zoom, pan, fullscreen, 1:1, split, A/B, pixel inspection and physical PNG metadata. Upright display is an explicit 180° sensor-image display transformation; raw coordinates remain available. A comparison captures the full loaded/effective prescription, source/camera/sensor configuration, samples/seed, transmission, raw image and global gain. Scene/seed/exposure/camera locks apply explicitly to B. Sensor and wavelength can vary independently. A/B currently requires matching output raster dimensions; differing physical sensor dimensions are allowed and each reference retains its own pixel aspect. A is retained in browser memory, not persisted across reloads. JSON exports and PNG iTXt embed the complete current render configuration. PNG contains the original render raster and excludes diagnostic overlays.

## Metrics: exact definitions

Metrics use the selected source's isolated **linear** sensor image, never display-encoded pixels. Let e_i = irradiance_i × pixelArea, E = Σe_i, and physical pixel centers p_i = (x_i,y_i).

- Integrated relative brightness: E, incident sampled power captured by this sensor, in relative units. It is not normalized per source.
- Centroid: μ = Σe_i p_i / E, in mm.
- Covariance: C = Σe_i(p_i−μ)(p_i−μ)^T/E. Eigenvalues λmax/min give major/minor diameters **4√λ**, matching a uniformly illuminated ellipse. These are moment-equivalent, not guaranteed outer support or fitted FWHM.
- Equivalent diameter: √(major × minor), the area-equivalent diameter of that covariance ellipse. Aspect ratio: major/minor. Orientation: ½ atan2(2Cxy,Cxx−Cyy), degrees from raw sensor +X toward +Y; orientation has little meaning near circular symmetry.
- Horizontal/vertical extent: bounding box of pixels at or above 1% of the source peak, including their full pixel widths. This is a thresholded sampled extent, not the extreme geometric ray envelope.
- Circularity: 4πA/P² of the same 1%-peak binary mask; A is pixel-count × pixelArea; P is the sum of exposed horizontal/vertical pixel edges with physical pitches. This digital perimeter is grid/noise-sensitive, not a smooth boundary estimator.
- Ray acceptance: transmitted rays / attempted rays, before sensor clipping. Sensor acceptance: deposited rays / attempted rays. Aperture rejection: counts by actual surface index. Miss/TIR are separate.
- Radial profile: 12 annuli of width equivalentRadius/6 spanning r/equivalentRadius = 0…2 around the energy centroid. Each mean is integrated energy / included pixel area, using pixel-center annulus membership.
- Edge-to-center ratio: mean irradiance in bins 5–6 (r/R = 5/6…7/6) divided by bin 0 (0…1/6). Undefined if the center has no positive sampled mean.

Flags identify fewer than 4096 sensor hits, a minor axis below four pixels, a threshold mask below 64 pixels, transmitted rays outside the sensor and other-source energy above 1% of selected energy on occupied selected pixels. The isolated buffer permits measurement despite overlap, but overlap is flagged for visual interpretation. Flags are heuristics, not confidence intervals. QMC samples are correlated. No error bar or convergence guarantee is inferred from appearance.

## Validation inventory

`npm test` was run after the six implementation stages, with follow-up reruns after fixes. `scripts/check-bokeh.cjs` covers:

1. Actual nearly paraxial doublet versus analytic thin-lens defocus diameter: 0.08424 mm measured versus 0.08850 mm reference, within the explicit 15% tolerance. The difference includes principal-plane/finite-lens and sampling/pixel effects; this is not an exact manufactured-lens reference.
2. Centered on-axis X/Y moment symmetry. Existing audit separately verifies rotated paired rays to ~1.2e−11 mm for centered circular Gauss data.
3. Smaller actual stop reduces defocus diameter and raw energy.
4. Deposited sensor power equals accepted in-sensor weighted power; doubling emitter intensity doubles raw energy. Sampled energy convergence has stated tolerances; browser image convergence is separately recorded.
5. A narrow non-stop physical opening rejects energy.
6. Changing sensor dimensions leaves the effective physical surfaces exactly unchanged and the input prescription untouched.
7. Fixed seed repeatability, split sample ranges and ordered worker merging.
8. Finite foreground/background distances give different defocus distributions.
9. Off-axis physical clipping reduces acceptance in the Gauss check.
10. Forward intercepts use the existing tracer directly; existing backward/forward reciprocity regressions continue to pass. **Independent LensSim reference comparison remains pending: matching reference renders/prescriptions/settings were not provided.**

Additional tests cover PDF solid-angle integration, bare normal-incidence Fresnel (.9216 through an air/1.5-glass/air plate), scene counts/geometry/random determinism, linear ellipse metrics, reliability flags and PNG UTF-8 metadata. Browser checks cover actual worker rendering, 117-source grid, 480-source frame, cancelling a million-sample frame, A/B split with locked exposure and a changed physical stop, full prescription JSON, and PNG size/configuration/CRC verification. The existing Image Simulation/viewer regressions are retained.

## Measured performance

Before implementation, `scripts/audit-forward.cjs` measured 86,016 pupil-coordinate forward rays per wavelength in ~57.6 ms (~1.49 M attempts/s) on the M4 Max using Node. The new physical emitter estimator has a different directional proposal and acceptance distribution; its timing is not interchangeable with that baseline.

Reproduce the browser workload at `/scripts/bokeh-worker-benchmark.html`. `docs/BOKEH-BROWSER-BENCHMARK.json` records browser, counts, actual wall time, accepted rates, summed worker tracing time, buffer estimates, optional page heap and convergence. It measures cold worker startup + tracing/accumulation, excluding viewer/metric drawing. One run per setting is diagnostic, not a statistical performance guarantee. A single-source run caps actual workers at one even if the request says 2/4.

The measured 117-source ×4096 workload has 479,232 attempts and 58,696 accepted rays. Representative rates are ~1.54 M attempts/s with one worker, ~2.6 M with two, ~4.0 M with four; four-worker accepted throughput ~0.49 M/s. Single-source timings are dominated by startup. The full UI 117-source Gauss grid at 960×617 and 16,384 attempts/source completed in ~1.59 s, including progressive view work. These are hardware/workload-specific measurements.

Against a 65,536-sample point reference, 4096 samples give relative integrated energy 0.99790 and normalized image L1 error 0.08848; 16,384 samples give 1.00037 and 0.02463. Serial/parallel image maximum difference is exactly zero in the measured test. Main-page JS heap samples exclude workers and native canvas memory; estimated buffers are not a process memory measurement. No GPU/WASM optimization was introduced before correctness checks.

## Remaining limitations and release status

This is an experimental geometric monochrome test bench, not an independently certified physically accurate product. LensSim/real-lens comparisons are still required, especially for strong off-axis, very large defocus, Helios/OMIT character, and clipping convergence. No OMIT/Helios optical prescription is bundled or inferred from a lens name. Bubble/swirl/cat-eye appearance can only emerge where the loaded prescription and known apertures produce it. Missing housing/baffles cannot be reconstructed.

Centered refractive single-configuration lenses are supported initially. Tilt/decenter, reflective/diffractive/freeform systems are rejected rather than simplified. No diffraction, interference, scatter, ghosts, flare, occlusion between emitters, polygon-blade geometry or measured coatings are supplied. Monochrome wavelength can be changed for separate comparisons; RGB/spectral image integration is future work. Metrics at low output resolution/sample count may be unreliable and are flagged. Large renders need lower resolution/sample counts within the memory budget. Independent validation remains the unfinished part of Phase 6; no general physical-accuracy claim is made.
