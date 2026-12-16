# Phase13 extraction, interoperability and regression validation

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Prerequisite:59 existing programs passed. New stages are validated separately:13A registry/encoding/spatial/radiometric/uncertainty and image codecs;13B analytical bokeh/SFR/distortion/illumination/chromatic/flare/spectral extraction;13C compatibility/uncertainty/targets/bounded calibration/held-out checks;13D sessions/persistence/reports/prepared projects.

Synthetic tests cover Gaussian/circular/elliptical/aniso moments, annulus/center depression, clipping/saturation/overlap, noise/threshold/bin/resolution sensitivity, known slanted edges, known-pose distortion grids, illumination gradients, ghost ratios, compatible/incompatible exposure brackets and spectral units/calibration guards. All are labeled synthetic; no actual lens measurements were added.

Actual native Helios response→float TIFF→image processing→descriptor round-trip agrees with original raster diameter to1.22310783723e-09mm. Direct continuous-ray moments, raster moments, physical pixel sampling and segmentation effects are reported separately. This validates interchange/extraction, not independent manufactured-lens agreement. [Round-trip record](phase13/simulation-roundtrip.json).

[Fresh browser evidence](phase13/browser-evidence.json), [exact browser/Node profile/map/pixel parity](phase13/browser-parity.json), [browser throughput](phase13/browser-performance.json), [actual previous render regressions](phase13/browser-render-regression.json). Physical workspace, actual supported file import, calibration fields, candidate/ROI analysis, blocked missing-metadata comparison, synthetic Master protection, project dependency diagnostics and cancellation are exercised. Optical editor remains unchanged. Existing Bokeh/Image/Dashboard/Spectral renders execute in Chrome.

The aperture defect changes comparison qualification intentionally. Original Phase4/6 evidence remains untouched; fresh actual Chrome corrected-policy comparator/target records are stored in phase13 and replayed against Node. Legacy Phase12 family definitions import as explicitly stale; raw compatible measurements remain reusable. New current family exports/recheck evidence are separate. Tests isolate coating-only staleness using the current reevaluated family instead of an already-stale legacy family.

Final complete suite is68programs (59existing +9new), with actual result recorded in release-validation.json/release-tests.txt. Tests remain required before commit/publication. No actual physical validation or production qualification is claimed.
