# Physical bokeh extraction and response maps

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Source candidates use8-connected threshold components with recorded threshold/noise heuristic/minimum area/padding/budgets. Automatic median/MAD is a segmentation heuristic, not calibrated read noise. Candidate source identity remains null until reviewed. Manual ROIs/source IDs/masks, overlap flags and tracking proposals are supported. Tracking requires manual confirmation; ambiguous/unmatched features remain explicit. No synthetic source detection is invented.

Weighted pixels reuse optical-dna/character-math and Character.value: W=Σw, centroid=Σw x/W, covariance=Σw(x−c)(x−c)ᵀ/W; widths4√eigenvalue, equivalent diameter4 det(C)¼. Radial/tangential axes use the stated optical center and measured field position. A=(Ctt−Crr)/(Ctt+Crr), width ratio=√(Crr/Ctt). Orientation/eigengap are separate; the center radial frame is undefined without an explicit axis. Anisotropy is not a complete perceived-swirl score.

Supported descriptors: moments/major/minor/aspect, directional widths and covariance, anisotropy/orientation, supported higher moments/asymmetry, normalization, radial/projected distributions, finite-bin quantiles, encircled energy, center/edge densities, center depression/edge enhancement and integrated relative intensity. No reliable pupil acceptance is inferred from intensity. Chief/ideal image-point displacement remains unknown unless an actual ideal point is supplied; zero displacement is not fabricated.

Raw physical maps use the existing response-map accumulator and physical sensor coordinates, marked sensor-observed. They retain relative integrated pixel values, map support/pitch, original image and calibration identities, clipping, normalization and uncertainty. Camera pixels are an observation of the sensor response, not an unclipped intrinsic optical distribution. Native raster quality remains separately unqualified until justified; a qualified direct pixel descriptor does not automatically qualify a coarse resampled map.

Qualification is descriptor specific: unknown linearity/spatial calibration, insufficient signal/resolution, sensor/ROI clipping, declared overlap, saturation, rotated-cell integration, excessive threshold sensitivity or declared-noise bias block or downgrade affected quantities. A saturated response can expose a separately labeled provisional binary-threshold shape; it cannot masquerade as weighted moment/intensity data. Contours/peaks remain unsupported/unqualified. Radial quantile bin width must satisfy the existing finite-bin convention.

Sensitivity studies vary resolution/bin count/threshold/noise, include annuli, clipping/saturation and overlap. Threshold changes alone can miss noise bias; a conservative positive-noise moment bound was added. This bound is a qualification guard, not a fabricated statistical uncertainty. Raw negative/background data remain available in the processing buffer. Unknown uncertainty stays unknown.

Map comparisons explicitly choose physical coordinates, centroid alignment or one isotropic shape normalization via native conservative map primitives. Absolute totals remain alongside shape-only TV/JS. No independent peak brightness normalization, anisotropic stretching, major-axis alignment or missing-map reconstruction is applied.

The default coordinate origin is the declared sensor center. A physical optical-center measurement and its uncertainty are needed for stronger physical swirl interpretation; a default center is not a measured optical axis. Valid extraction under a declared frame is not proof of calibrated physical-axis accuracy.
