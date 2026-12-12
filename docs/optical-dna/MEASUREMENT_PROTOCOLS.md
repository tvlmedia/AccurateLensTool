# Phase 1 measurement protocols

## Geometry and coordinates

Default gate is ARRI ALEXA Mini LF Open Gate 36.70 × 25.54 mm. `u=x/(width/2)`, `v=y/(height/2)`, with S1-centered engine +Z toward the detector. Utilities support absolute coordinates and horizontal `(p,0)`, vertical `(0,p)`, diagonal `(p,p)` fields. Default p is 0, .2, .4, .6, .8, .9, 1. Negative/arbitrary coordinates inside the rectangular gate are allowed. A horizontal edge, vertical edge and corner are three different physical image heights. `normalizedHalfDiagonal=h/(sensorDiagonal/2)`, `h=hypot(x,y)`. Azimuth atan2(y,x) is undefined (null) at center.

Sensor coordinates are real-image chief targets (LLE RI), not incoming angles. Conditions separately record the solved incoming chief direction angle, target and actual chief intercept. Chief failures are not no-light evidence. Sagittal/tangential MTF and audited radial aberrations use a +Y radial equivalent only for centered rotationally symmetric circular apertures; asymmetric cases are unsupported rather than incorrectly rotated.

Default focus is sensor-plane paraxial focus at 800 mm. The wrapper changes a private copy's final image-space gap, then applies explicit sensorOffsetMm. `criterion: prescription` preserves the loaded gap plus offset. This is not a moving-element focusing mechanism. Unit and internal-group focus requests return unsupported until actual mechanisms exist. objectDistanceMm defines analysis object distance separately; bokeh.sourceDistanceMm defines the independent emitter distance. Track length records the evaluation sensor position, BFL the collimated paraxial intercept.

Default aperture policy reject_auto requires explicit physical apertures. Optional freeze_auto is an explicit choice to freeze existing estimates from the loaded design; provenance and warnings remain. CA NO is rejected even under freeze_auto. No sensor/field/focus setting resizes the original elements. Imported/user metadata and locks are preserved in the snapshot. Preflight rejects obvious nonfinite/negative geometry, invalid sag domains and unsupported transformed/reflective/diffractive/freeform cases; it is not a manufacturing collision solver.

## Sampling, throughput and quality

Bokeh uses the existing shifted-Halton deterministic infrastructure, seed42 by default. Every request runs exactly its ray count (16–1,048,576); no rounding or hidden retry to meet accepted counts. Shared completed per-field/per-budget traces can supply multiple metrics without re-tracing; different refinement levels remain separate passes. Cancelled partial passes are not cached as completed. Source aiming/preparation uses the same fixed sensor plane. Successful physical paths outside the sensor count as transmitted but do not enter captured energy/moments. First rejection is recorded by surface; miss, TIR and other failure counts are separate.

Captured power = sum(in-sensor I × T / directionalPDF) / all attempts. Blocked rays contribute zero. This is isotropic point-source relative transport inherited from bokeh-core, not calibrated Lambertian chart radiometry or an absolute T-stop. Optional finite disk has constant total emitter intensity (not constant surface radiance); its finite size broadens the measured response. Default zero diameter isolates optical response. `transmission: none|bare` and available absorption are supported by that existing path; absent coating data are not invented. Illumination beamOmega is geometric projected solid angle, separate from transmission-weighted energy and proposal-dependent acceptance.

Sampling metadata records the actual method and requested/attempted/accepted counts; numerical quadratures record their actual grid instead of claiming the global Monte Carlo count. Unknown internal trace counts are explicit null plus reason, not zero. Default minimum accepted support is4096; development tests may explicitly lower it. Bokeh shape metrics flag sensor truncation, even with many rays. Energy over a cropped detector is meaningful but still needs minimum support and convergence. Zero-intensity energy is meaningful zero; moments with no positive energy are undefined.

Statuses are valid, insufficient_sampling, unconverged, invalid_geometry, unsupported, not_evaluated, calculation_failed, cancelled. A valid status means the definition's bounded numerical conditions passed, not independent lens certification. Clipped/failed reference chiefs and missing exact material indices cannot silently become zero or a fallback glass. Approximate nd/Vd model glass is explicitly warned.

## Convergence

Request 2–6 strictly increasing explicit levels via `convergence.levels`; supported axes are rays, pupilGrid or psfMaxN according to metric. All consecutive comparisons must pass, not just the final pair. Each level records value, budget, actual accepted/attempted counts, quality and sampling; each numeric component records absolute/relative difference and threshold. No measurements are invented between levels.

For scalars and numeric components, d=abs(a−b), s=max(abs(a),abs(b),nearZeroFloor), pass when d <= absoluteTolerance + relativeTolerance × s. Near-zero relative error is finite; absolute tolerance remains the deciding protection. Orientation uses shortest difference modulo180°, and only angle is compared with degree tolerance; eigengap/defined status are quality gates, not quantities to compare in degrees. Identical string/boolean/null metadata is ignored, but an entirely nonnumeric comparison cannot pass. A final-level insufficient or undefined node cannot be promoted by convergence. Earlier-level quality remains recorded; low support at an earlier level does not automatically veto a numerically stable result with sufficient final support. Inspect every level before adopting a stricter production recipe.

| Metric | Absolute tolerance | Relative tolerance | Floor |
|---|---:|---:|---:|
| MTF fractions | .01 | 0 | 1e-12 |
| Captured relative energy | 1e-10 | .01 | 1e-12 |
| Centroid mm | 1e-4 | .01 | 1e-4 |
| Covariance mm² | 1e-6 | .01 | 1e-6 |
| Moment axes mm | 1e-3 | .01 | 1e-3 |
| Orientation degrees | .1 | 0 | 1e-12 |
| Proposal acceptance fraction | .002 | .01 | 1e-4 |
| Other supported components | 1e-6 | .01 | 1e-10 |

These are versioned development criteria, not optical tolerances for every future lens. Caller overrides are explicit and hashed. N/2N/4N comparisons are numerical sensitivity tests, not statistical confidence intervals. Fixed beamOmega boundary search (120 spokes, radial step .08, search radius4, 24 bisections) exposes no adapter refinement axis: raw values remain unconverged and a requested convergence run is unsupported. Capped FFT PSFs are null/unconverged. Increasing an MTF grid does not itself establish convergence.

## Reference recipe and reproduction

Authoritative original Helios ZMX SHA-256: `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5`. The committed lossless parsed snapshot preserves this input's prescription; the original external file is unchanged. The source uses approximate nd/Vd model glasses, not verified factory dispersion/coatings. Do not substitute the separate earlier three-index variant.

Demo: Mini LF, diagonal0/.5/1, nominalF2, original explicit physical apertures, monochrome587.5618nm, sensor paraxially focused800mm, isolated zero-diameter source10000mm/intensity1, seed42. Chromatic-only adapters explicitly sample434,587.5618,656.3nm. MTF pupil grids24/48/96; bokeh4096/8192/16384 attempts; raw clipping/count nodes16384. Core default minimum4096 applies to the demo. This is a development fixture, not final Master DNA.

```sh
node scripts/optical-dna/check.cjs
node scripts/optical-dna/generate.cjs
node scripts/optical-dna/scaling.cjs --write
node scripts/optical-dna/check-workers.cjs
node scripts/optical-dna/benchmark.cjs
npm test
```

The browser audit-only file `scripts/optical-dna/browser-smoke.html` selects the local original ZMX and evaluates the same core inside one and two workers, reversing field/metric order. Its result is committed in fixtures/browser-worker-validation.json; `check-browser-reference.cjs` compares that observed browser artifact to Node at abs/rel1e-10 and rejects stale source identities. Refresh the browser artifact after changing core sources. Browser source upload remains local; no server submission exists.

## Phase 2 — paired detector and optical responses

The Phase1 sensor definitions remain unchanged. The same bokeh-core trace now also accumulates all transmitted intercepts continuously on the same physical image plane, without any numerical detector bound. This is equivalent to an unbounded local accumulation region for moments: no large image raster, recentering or artificial completion is needed. The source position, pupil proposal, stop, surface clear apertures and image-plane position are identical for both accumulators. Physical aperture clipping still removes rays from both; only detector membership differs.

Sensor results remain core `bokeh.*` measurements. Optical-window descriptors are separate `local_response.*` records with their own definition version and responseMode, inherited physical conditions, support counts and convergence. They must not be interpreted as historic Phase1 detector descriptors. sensorLostCount separates detector truncation from lens clipping. Noncircular optical moments can reflect actual aberration/vignetting; detector crop alone is not intrinsic cat-eye. Neither moment orientation nor axis ratio is a swirl score.

The regression tests compare original bokeh.trace outputs after changing only numerical sensor-window dimensions at fixed prepared source/system: intersections, directions/weights and physical clip decisions are identical. Accumulators differ only in which transmitted intercepts contribute. An actual camera sensor change remains a physical field/gate change in the main configuration; this test does not silently change the camera gate.

Maker aperture sweeps reduce only the explicit circular iris; original/source prescriptions are never mutated. Other clear apertures stay fixed. Aperture labels are nominal; the original paraxial-stop mismatch is retained. All color samples share the sensor focus constructed at the recipe reference wavelength; evaluated optical state uses the resulting prescribed sensor plane. `focusConstruction` documents this distinction. Source foreground/background distances remain explicit physical millimeters (ProtocolA). B/C are reserved unsupported.

Geometric detector-uncropping cannot solve a bounded complex-pupil FFT PSF. Its clipping flag concerns numerical FFT/pupil sampling, not simply rays landing outside the camera gate. The adapter retains null/unconverged capped PSFs. MTF refinement changes pupil/raster discretization, not an arbitrary geometric blur kernel; recorded refinements can fail. The optical engine is not altered to make them pass. Some extreme foreground/field combinations fail real-image source aiming; those null/calculation_failed responses are retained rather than treated as absence of light.


## Phase 3B.2 update — 20261212-dna3b2

B/C are no longer globally reserved: explicit finite-conjugate B, safeguarded/independently verified central-moment C, separate branches and fixed-condition vergence sweeps are implemented. Old recipes without explicit verified conditions remain unsupported. See [current protocol contract and actual35/85results](CROSS_FOCAL_LENGTH_PROTOCOLS.md).
