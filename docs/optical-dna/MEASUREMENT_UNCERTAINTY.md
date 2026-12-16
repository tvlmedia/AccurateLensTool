# Uncertainty and repeatability policy

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Uncertainty records preserve standard, units, components, status and optional coverage factor. Unknown standard is null, never zero. Inputs may describe sensor dimensions/pitch, alignment/pose, distances/source size, aperture/pupil, exposure/noise/stability, segmentation, repeatability and instrument calibration. Metadata does not invent measured uncertainties.

Supported first-order propagation is u_y²=J Σ Jᵀ with an explicit Jacobian and compatible component units. Without covariance the implementation combines independently declared components in quadrature. Shared systematic component groups require explicit covariance; they do not silently become independent. Unknown input uncertainty propagates as unknown. Covariance dimensions/symmetry/Cauchy bounds and resulting negative variance are checked.

For a scalar physical−simulation residual, declared uncertainties are propagated with Jacobian[1,−1]. Agreement uses coverage factor2 only when a combined standard uncertainty is known. Unknown uncertainty returns uncertainty-unknown, not agreement. This is a declared uncertainty interval, not a fabricated population confidence distribution.

Repeatability reports count, mean, sample standard deviation and standard error, grouped by actual sessions, while keeping shared systematic uncertainty separate. Standard error shrinking does not remove a common camera/source calibration error. Within/between-session extraction variability is not absolute accuracy.

Threshold/bin/resolution/background/noise sensitivity is recorded as deterministic extraction sensitivity. Noise/segmentation bias guards and eigengap identifiability are not statistical uncertainty estimates. Finite-source extent, perspective and unknown processing may be systematic model error rather than white noise. No actual repeatability study has been acquired.
