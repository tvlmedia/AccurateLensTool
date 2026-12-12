# Bokeh response-map foundation

Build 20261212-dna3b1; response definition `bokeh-response-map/1.0.0`. This is a geometric linear detector foundation. No advanced character descriptors, contour boundaries, artistic scores, B/C solvers or optimizer are implemented.

## Optical and numerical separation

`response-capture.js` calls the existing `adapters.sourceState` and `bokeh-core.trace` on a private immutable LLE context. It does not duplicate intersection, refraction, source aiming, glass dispersion, Fresnel or absorption calculations. Existing renderers are unchanged. The detector in `response-map.js` receives only accepted physical (x,y,w) samples in millimeters. Optical and sensor-clipped maps are filled from those same intersections. Test instrumentation compares every accepted intersection/weight and rejected-ray reason across different bounds/kernels exactly.

For each accepted ray the physical sensor membership test is |x|≤W/2 and |y|≤H/2. Numerical membership is inclusive xmin≤x≤xmax, ymin≤y≤ymax. Sensor and numerical tests are independent. Sensor clipping never defines the intrinsic optical shape. Accepted intersections outside the numerical detector still enter direct optical moments and energy accounting.

## Supported contributions

The existing tracer returns w = emitter intensity × transmission / directional proposal PDF. The proposal is the existing 95% lens cone / 5% forward hemisphere mixture. Its full-support component avoids an artificial hard cone cutoff. With transmission `none`, this is still inverse-PDF-corrected relative emitter contribution, **not an unweighted geometric ray histogram**. `bare` adds existing scalar unpolarized interface Fresnel transmission. Existing absorption is supported only when engine material data are present; missing data are not invented. A uniform finite emitter disk averages spatial emission with constant total emitter intensity as its diameter changes.

Raw cells store sums of contributions, not tone-mapped brightness. Divide sums by attempted rays for the relative per-emitter estimator; rejected rays remain in the denominator. Optional area division would be needed to express a relative density. No absolute calibration, coating model, measured spectral radiometry or T-stop calibration is claimed. Sensor beamOmega/relative illumination is a different quantity and must not be silently substituted for this estimator.

## Detector conventions and methods

Bounds are [xmin,ymin,xmax,ymax] in physical image-plane mm. Row-major arrays have row zero at ymin; pitch is [(xmax−xmin)/width,(ymax−ymin)/height]. Cells hold integrated contribution. Raster-derived moments place each cell's contribution at its centre.

Default `nearest` means cell-membership histogram (floor index), not snapping the actual optical ray. It adds no reconstruction kernel. Optional `bilinear` splats onto four cell centres using nonnegative tensor-product tent weights summing to one. Outside taps of an inside sample clamp onto the nearest edge cell; an outside sample is never splatted back in. This conserves energy but introduces a documented numerical spread: away from edges the per-ray added diagonal covariance is f(1−f)·pitch² ≤ pitch²/4. It is not physical blur. Edge clamping can also introduce centroid bias; the half-cell position bound remains applicable. Physical sensor membership is tested before either kernel, so its cell-centre representation can extend up to half a cell beyond the sensor edge.

## Numerical support and budgets

Fixed bounds use exactly N trace attempts. Automatic support uses an explicit deterministic pilot, padded sampled extrema and a nonzero minimum span, then a fresh N-attempt accumulation pass. Optional bounded replay expands bounds using every sampled accepted intersection, including outliers. Replays retrace the same deterministic optical paths; they do not move the sensor/source/iris or edit glass. At most three final passes are supported. Every pilot and replay attempt, accepted/rejected work count, support history, final sample count and maximum work budget is recorded. Repeated prefixes still count as executed work. A too-small budget fails before any trace. Cancellation returns an explicit missing result plus exact completed primary work.

Pilot extrema do not certify continuous physical support. All final out-of-bounds rays and contribution are recorded. Exhausted support budgets remain numerically truncated/unconverged; missing regions are never reconstructed. The API does not infer a globally unreachable field from a failed chief solver or finite rejected sample set. A general physical reachability certifier remains unsupported.

Raster allocation allowance is checked before allocating two Float64 detectors. It is not a hard cap on engine/runtime/serialization RSS. Array precision is never rounded to reduce size. A zero-energy or rejected response is never a zero-valued valid measurement.

## Headless usage

`const DNA=require('./js/optical-dna');`

`const context=DNA.createContext(lens,{focus:{model:'sensor-plane',criterion:'paraxial',distanceMm:800},bokeh:{sourceDistanceMm:10000,sourceDiameterMm:0,intensity:1}});`

`const result=await DNA.responseMaps.capture(context,{field:'center',rays:262144,width:128,pilotAttempts:4096,margin:.2,maxPasses:2});`

The result has nullable `value`, existing Optical DNA `quality`, completed sampling counts and timing. A successful single capture starts unconverged; structural `validate(...).valid` means a well-formed record, **not** scientific convergence. Use `qualification(previous,current,explicitCriteria)` for increasing-budget same-seed tests. A coarse comparison cannot qualify a finer map. Sensor-map quality is independent and is not promoted by optical-map evidence.

## Retention and compatibility

`retain:false` keeps moments, accounting, support and metadata but returns values:null. It cannot be used for map-difference qualification. `serialize/deserialize` uses the existing lossless Phase 3A DAG envelope3, dedicated carrier kind `bokeh-response-map` (carrier schema2) and the explicit response version. It is deliberately rejected by a Profile Maker importer; use the response codec. Numbers retain IEEE-double precision.

`DNA.responseMaps.attach(profile,responses)` optionally stores validated maps under `extensions.responseMaps` of an existing scientific schema2 profile, without changing its recipe or scheduled measurement counters. Each capture records its separately executed diagnostic work, including pilots/replays; it must not be described as already included in the old scheduler budget. The extension validator checks prescription provenance against the source/evaluation snapshots. Existing scientific schemas1/2 and compact envelope3 remain supported. No legacy moment metric is reinterpreted as a raster or contour metric.

## Quality vocabulary

Reuse existing states: valid (only explicit qualified optical map), insufficient_sampling, unconverged, invalid_geometry, unsupported, calculation_failed, cancelled. Numerical truncation is an explicit `numerical_truncation` flag under unconverged, not a new incompatible global status. Unsupported weighting/material conditions return unsupported; memory/budget failures return calculation_failed with explicit reasons. Global physical unreachability is explicitly not certified. Future advanced-descriptor eligibility still requires its own convergence evidence.
