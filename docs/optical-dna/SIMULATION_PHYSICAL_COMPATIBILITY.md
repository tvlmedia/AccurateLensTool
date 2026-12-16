# Physical versus simulation compatibility

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Compatibility returns named checks and reasons rather than silently transforming data. It requires matching metric/version/units and qualified descriptors, actual sensor/field coordinates, wavelength/SPD/detector, source extent/geometry, actual measured/model-compatible aperture evidence, stated distance reference, processing history and explicit pixel observation model. Unknown metadata blocks a qualified residual. Nominal focus/aperture/focal-length markings are not measurements.

A requires actual equal physical focus/source distances and source position. B requires measured equivalent magnification/framing. C requires measured central defocus. F1 uses identical physical source angle, F2 verified equivalent normalized field mapping, F3 identical finite geometry. Explicit deviations/tolerances remain in diagnostics; no protocol fallback. Distance/defocus tolerance is in physical mm with only floating-point roundoff added, not a hidden relative tolerance.

Observation sampling uses existing exact cell-overlap resampling of the simulated response onto explicitly declared camera pixel cells. This is piecewise-constant numerical integration, not an arbitrary fitted blur, camera deconvolution or guarantee of continuous optical convergence. Pixel pitch/crop/source extent and sensor transfer must remain explicit. Camera-system SFR comparisons require an actual supported camera-system model; uncorrected optical MTF does not qualify.

Scalar/component residual=physical−simulated; normalized residual divides by an explicit positive metric scale. Existing curve primitives compare actual common domains without corner/wavelength extrapolation. Map modes explicitly retain physical coordinates, centroid alignment or isotropic shape normalization; raw energies remain separate from shape-only TV/JS. Absolute intensity additionally requires compatible calibrated reference units. There is no universal physical-accuracy percentage.

Prescription identity may be unknown for measured reference lenses. It remains reported and no manufacturer prescription is inferred. Compatibility is not agreement; agreement needs declared uncertainty and independent verification. Missing uncertainty stays unknown.

Aperture defect investigation: Phase12 compared actual calculated F-number with strict JavaScript inequality.58.6 reference2.0264272107035546 and85mm2.0264272107035524 differ by2.22e−15. Actual scale/rebuild tests demonstrate roundoff, not a physical mismatch. The only correction is64·Number.EPSILON·max(1,|a|,|b|) for finite positive values;1e−12 and true aperture mismatches remain rejected. No physical tolerance or other protocol requirement was bypassed.

Separate [actual recheck](phase13/aperture-family-recheck.json): family-aware baseline is now evaluable, partial merit0.1396794931139905, but no independently reproduced family improvement. Individual technical merit remains0.2793589862→0.1387341860, independently numerically verified. New current family exports are separate from immutable Phase12 reports; full coverage/mechanical/production qualification remains absent.

Response observation scope is checked explicitly: sensor-observed camera data cannot silently compare with an unclipped intrinsic optical response. Missing scope blocks a qualified residual.
