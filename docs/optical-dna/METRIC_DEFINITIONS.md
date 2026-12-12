# Optical DNA Phase 1 metric definitions

Registry source: js/optical-dna/registry.js. All definitions are version1.0.0. IDs are a stable contract (fixtures/metric-ids.v1.json). There are 45 implemented adapters and nine reserved unsupported IDs. The runtime getMetric/listMetrics results are authoritative complete metadata. AVAILABLE means reusable audited calculation, not physical certification; VALIDATED_MATHEMATICAL refers only to the independently tested moment mathematics. Raw/derived/normalized_descriptor are separate from future artistic targets. No artistic weights or match score exist.

## Descriptor mathematics

For nonnegative transport weights w_i and continuous accepted in-sensor positions p_i, W=sum(w_i), centroid μ=sum(w_i p_i)/W, covariance C=sum(w_i(p_i−μ)(p_i−μ)^T)/W (population covariance; stable weighted Welford accumulation). Eigenvalues λmax≥λmin≥0 give major/minor axes 4√λ and equivalent moment diameter √(major×minor). These equal the full axes of a uniformly filled ellipse, not arbitrary bokeh contour diameters. Aspect ratio=√(λmax/λmin). θ=½atan2(2Cxy,Cxx−Cyy), modulo180°. Eigengap g=(λmax−λmin)/(λmax+λmin)=(aspect²−1)/(aspect²+1). Default g≤.05 makes orientation undefined (aspect≈1.0513 boundary); positive minor support is also required. This is identifiability, not a statistical confidence interval or a swirl measurement. A nearly circular cloud must not receive a meaningful-looking orientation.

Physical-stop F-number proxy: F_stop=F_nominal_paraxial × abs(nominal marginal stop height)/physical stop radius. It uses the actual fixed opening but is still paraxial, not a measured real-ray cone or T-stop. The finite working equivalent uses the finite-conjugate working F-number with the same radius ratio. Nominal EPD and nominal pupil diameters remain nominal and are labelled; no aperture is resized to make these agree.

Energy is sum(in-sensor I×T/directionalPDF)/attempts; proposal acceptance is transmitted/attempted. Neither acceptance nor unit-energy PSF is a universal physical throughput. MTF is the existing complex-pupil autocorrelation/OTF calculation, not geometric spot-density MTF, with five retained absolute frequencies5/10/20/40/80lp/mm. Infinity FOV=2atan(dimension/(2abs(EFL))), explicitly approximate. Seidel coefficients are third order, not a decomposition of all high-order aberrations.

## Registered definitions

### first_order.efl

Effective focal length. **first-order; raw; scalar; mm.**

Definition: Existing LLE paraxial inverse power at reference wavelength.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.f_number.nominal

Nominal F-number. **first-order; raw; scalar; f/#.**

Definition: Loaded FNO value if present, otherwise baseline paraxial f/nominal EPD.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.f_number.actual

Physical-stop paraxial F-number. **first-order; raw; scalar; f/#.**

Definition: Infinity paraxial f/(EPD_nominal × physicalStopRadius/nominalMarginalStopHeight); not real-ray effective F-number.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.f_number.working

Working stop-equivalent F-number. **first-order; raw; scalar; f/#.**

Definition: Existing finite-conjugate working F-number × nominal marginal stop height/physical stop radius.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.entrance_pupil.diameter

Nominal entrance pupil diameter. **first-order; raw; scalar; mm.**

Definition: Existing LLE paraxial pupil specification, physical discrepancy separately flagged.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.entrance_pupil.position

Entrance pupil position. **first-order; raw; scalar; mm from S1.**

Definition: Existing LLE entrance pupil conjugate relative to S1.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.exit_pupil.diameter

Nominal exit pupil diameter. **first-order; raw; scalar; mm.**

Definition: Existing LLE paraxial marginal diameter at exit-pupil conjugate.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.exit_pupil.position

Exit pupil position. **first-order; raw; scalar; mm from last optical surface.**

Definition: Existing LLE par.exp, not image-plane-relative summary.exp.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.bfl

Back focal length. **first-order; raw; scalar; mm.**

Definition: Existing LLE collimated paraxial marginal intercept from last optical surface.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.track_length

Prescribed S1-to-sensor track. **first-order; raw; scalar; mm.**

Definition: Existing system vertex coordinate of evaluation sensor plane.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.magnification

Paraxial magnification. **first-order; raw; scalar; 1.**

Definition: Existing signed finite-conjugate magnification.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.numerical_aperture

Nominal image-space numerical aperture. **first-order; raw; scalar; 1.**

Definition: Existing LLE paraxial working NA; not a measured real accepted cone.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Paraxial model; nominal pupils can disagree with actual physical clipping; F-number.actual is explicitly a stop-equivalent approximation, not calibrated T-stop or real-ray cone. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.chief_ray_angle

Chief ray angle. **first-order; raw; scalar; deg.**

Definition: acos(abs(final chief N)) in raw sensor frame; clipped chiefs rejected.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: iterative chief aiming. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: No complete manufacturing or independent lens-character certification. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### first_order.field_of_view

Paraxial infinity field of view. **first-order; derived; structured; deg.**

Definition: H/V/D = 2 atan(sensorDimension/(2 abs(EFL))); explicitly rectilinear infinity approximation.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(surfaces × wavelengths). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not real finite-focus FOV; distortion/focus mechanism not inferred. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### sharpness.mtf.curves

Sagittal and tangential MTF. **sharpness; raw; curve; MTF fraction at lp/mm.**

Definition: Existing LLE complex-pupil autocorrelation; wavelength-weighted incoherent OTF magnitude. Axisymmetric radial field mapped to engine Y cut; not geometric ray-density MTF..

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.01,"relativeTolerance":0,"nearZeroFloor":1e-12}}. Cost: O(pupilGrid² × surfaces + pupilGrid² × frequencies). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Unit-amplitude pupil and sampled field/rim assumptions; Frequency in absolute lp/mm; raster refinement required; Asymmetric pupils require an independently validated arbitrary-field MTF axis adapter. Optimization suitability: Only after sampling/convergence/validity gates.

### sharpness.mtf.sagittal

Sagittal MTF curve. **sharpness; raw; curve; MTF fraction at lp/mm.**

Definition: Existing LLE complex-pupil autocorrelation; wavelength-weighted incoherent OTF magnitude. Axisymmetric radial field mapped to engine Y cut; not geometric ray-density MTF..

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.01,"relativeTolerance":0,"nearZeroFloor":1e-12}}. Cost: O(pupilGrid² × surfaces + pupilGrid² × frequencies). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Unit-amplitude pupil and sampled field/rim assumptions; Frequency in absolute lp/mm; raster refinement required; Asymmetric pupils require an independently validated arbitrary-field MTF axis adapter. Optimization suitability: Only after sampling/convergence/validity gates.

### sharpness.mtf.tangential

Tangential MTF curve. **sharpness; raw; curve; MTF fraction at lp/mm.**

Definition: Existing LLE complex-pupil autocorrelation; wavelength-weighted incoherent OTF magnitude. Axisymmetric radial field mapped to engine Y cut; not geometric ray-density MTF..

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.01,"relativeTolerance":0,"nearZeroFloor":1e-12}}. Cost: O(pupilGrid² × surfaces + pupilGrid² × frequencies). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Unit-amplitude pupil and sampled field/rim assumptions; Frequency in absolute lp/mm; raster refinement required; Asymmetric pupils require an independently validated arbitrary-field MTF axis adapter. Optimization suitability: Only after sampling/convergence/validity gates.

### sharpness.mtf.center

Center MTF. **sharpness; raw; curve; MTF fraction at lp/mm.**

Definition: Existing LLE complex-pupil autocorrelation; wavelength-weighted incoherent OTF magnitude. Axisymmetric radial field mapped to engine Y cut; not geometric ray-density MTF..

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.01,"relativeTolerance":0,"nearZeroFloor":1e-12}}. Cost: O(pupilGrid² × surfaces + pupilGrid² × frequencies). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Unit-amplitude pupil and sampled field/rim assumptions; Frequency in absolute lp/mm; raster refinement required; Asymmetric pupils require an independently validated arbitrary-field MTF axis adapter. Optimization suitability: Only after sampling/convergence/validity gates.

### sharpness.mtf.field_absolute

Absolute field MTF. **sharpness; raw; curve; MTF fraction at lp/mm.**

Definition: Existing LLE complex-pupil autocorrelation; wavelength-weighted incoherent OTF magnitude. Axisymmetric radial field mapped to engine Y cut; not geometric ray-density MTF..

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.01,"relativeTolerance":0,"nearZeroFloor":1e-12}}. Cost: O(pupilGrid² × surfaces + pupilGrid² × frequencies). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Unit-amplitude pupil and sampled field/rim assumptions; Frequency in absolute lp/mm; raster refinement required; Asymmetric pupils require an independently validated arbitrary-field MTF axis adapter. Optimization suitability: Only after sampling/convergence/validity gates.

### sharpness.mtf.center_normalized

Center-normalized field MTF. **sharpness; normalized_descriptor; curve; MTF fraction at lp/mm.**

Definition: Existing LLE complex-pupil autocorrelation; wavelength-weighted incoherent OTF magnitude. Axisymmetric radial field mapped to engine Y cut; not geometric ray-density MTF..

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: per-frequency field/center; undefined when center is near zero.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.01,"relativeTolerance":0,"nearZeroFloor":1e-12}}. Cost: O(pupilGrid² × surfaces + pupilGrid² × frequencies). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Unit-amplitude pupil and sampled field/rim assumptions; Frequency in absolute lp/mm; raster refinement required; Asymmetric pupils require an independently validated arbitrary-field MTF axis adapter. Optimization suitability: Only after sampling/convergence/validity gates.

### illumination.geometric

Geometric projected solid angle. **illumination; raw; scalar; projected sr × n_image².**

Definition: Existing LLE.beamOmega with no reflection/absorption weighting.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: sampled directional pupil-boundary integration. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: No complete manufacturing or independent lens-character certification. Optimization suitability: Only after sampling/convergence/validity gates.

### illumination.relative

Field-maximum normalized geometric illumination. **illumination; normalized_descriptor; scalar; ratio.**

Definition: Selected field raw projected solid angle / maximum of configured fields.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: configured-field maximum.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: sampled directional pupil-boundary integration. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: No complete manufacturing or independent lens-character certification. Optimization suitability: Only after sampling/convergence/validity gates.

### illumination.center_normalized

Center-normalized geometric illumination. **illumination; normalized_descriptor; scalar; ratio.**

Definition: Selected field raw projected solid angle / center projected solid angle.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: center; undefined for zero/failed center.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: sampled directional pupil-boundary integration. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: No complete manufacturing or independent lens-character certification. Optimization suitability: Only after sampling/convergence/validity gates.

### illumination.acceptance

Proposal-dependent pupil acceptance. **illumination; raw; scalar; fraction.**

Definition: Transmitted/attempted, not a physical solid-angle transmission ratio.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"requestedBudget":"exact attempts","defaultConvergence":{"absoluteTolerance":0.002,"relativeTolerance":0.01,"nearZeroFloor":0.0001}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Counts and fractions depend on the directional proposal; do not identify universal physical pupil transmission. Optimization suitability: Only after sampling/convergence/validity gates.

### illumination.accepted_count

Accepted ray count. **illumination; raw; scalar; rays.**

Definition: Number of successful transmitted physical rays before sensor cropping.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"requestedBudget":"exact attempts","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Counts and fractions depend on the directional proposal; do not identify universal physical pupil transmission. Optimization suitability: Only after sampling/convergence/validity gates.

### illumination.rejected_count

Rejected ray count. **illumination; raw; scalar; rays.**

Definition: Attempts minus accepted.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"requestedBudget":"exact attempts","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Counts and fractions depend on the directional proposal; do not identify universal physical pupil transmission. Optimization suitability: Only after sampling/convergence/validity gates.

### illumination.clipping

First-rejection surface statistics. **illumination; raw; structured; ray counts by surface.**

Definition: Counts by first rejecting physical surface and separate miss/TIR/other reasons.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"requestedBudget":"exact attempts","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Counts and fractions depend on the directional proposal; do not identify universal physical pupil transmission. Optimization suitability: Only after sampling/convergence/validity gates.

### aberration.spherical

Third-order spherical aberration. **aberrations; raw; structured; structured waves/mm.**

Definition: Existing Seidel W040 and transverse spherical term.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: existing Seidel/chief/curvature evaluation. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Axisymmetric radial equivalent only; not a full high-order aberration decomposition; Reference focus and pupil scaling fixed; no independent Helios coefficient validation. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### aberration.coma

Third-order coma. **aberrations; raw; structured; structured waves/mm.**

Definition: Existing Seidel W131 and transverse coma term.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: existing Seidel/chief/curvature evaluation. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Axisymmetric radial equivalent only; not a full high-order aberration decomposition; Reference focus and pupil scaling fixed; no independent Helios coefficient validation. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### aberration.astigmatism

Third-order astigmatism. **aberrations; raw; structured; structured waves/mm.**

Definition: Existing Seidel W222 and tangential/sagittal third-order terms.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: existing Seidel/chief/curvature evaluation. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Axisymmetric radial equivalent only; not a full high-order aberration decomposition; Reference focus and pupil scaling fixed; no independent Helios coefficient validation. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### aberration.field_curvature

Paraxial-ray sagittal/tangential field curvature. **aberrations; raw; structured; mm.**

Definition: Existing fieldCurves small ±0.02 pupil perturbation intersections.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: existing Seidel/chief/curvature evaluation. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Axisymmetric radial equivalent only; not a full high-order aberration decomposition; Reference focus and pupil scaling fixed; no independent Helios coefficient validation. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### aberration.distortion

Chief-relative distortion. **aberrations; raw; structured; mm and percent.**

Definition: Existing fieldCurves ideal-vs-real radial image height; fractional distortion undefined on axis.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: existing Seidel/chief/curvature evaluation. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Axisymmetric radial equivalent only; not a full high-order aberration decomposition; Reference focus and pupil scaling fixed; no independent Helios coefficient validation. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### aberration.longitudinal_chromatic

Paraxial longitudinal chromatic shift. **aberrations; raw; curve; nm, mm.**

Definition: Existing LLE paraxial image distance differences at explicit wavelengths; no interpolated source-index fallback.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: wavelength/field sweeps. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: No complete manufacturing or independent lens-character certification. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### aberration.lateral_chromatic

Lateral chromatic shift. **aberrations; raw; curve; nm, mm.**

Definition: Existing lateralColor radial reference-chief displacement per wavelength.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: wavelength/field sweeps. Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: No complete manufacturing or independent lens-character certification. Optimization suitability: Qualified numerical primitive; no merit function implemented.

### bokeh.centroid

Weighted sensor centroid. **bokeh; raw; vector; mm.**

Definition: Weighted mean of continuous accepted in-sensor ray intercepts.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.0001,"relativeTolerance":0.01,"nearZeroFloor":0.0001}}. Cost: O(attempts × surfaces). Validation: VALIDATED_MATHEMATICAL; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.second_moments

Second central moments. **bokeh; raw; structured; mm².**

Definition: Weighted stable covariance of raw physical sensor intercepts.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":0.000001}}. Cost: O(attempts × surfaces). Validation: VALIDATED_MATHEMATICAL; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.moment_axes

Major/minor moment axes. **bokeh; derived; structured; mm.**

Definition: 4 sqrt(covariance eigenvalues); uniform-ellipse equivalent axes, not contour diameter.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.001,"relativeTolerance":0.01,"nearZeroFloor":0.001}}. Cost: O(attempts × surfaces). Validation: VALIDATED_MATHEMATICAL; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.moment_aspect

Moment aspect ratio. **bokeh; derived; scalar; 1.**

Definition: sqrt(lambdaMax/lambdaMin); undefined for degenerate support.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(attempts × surfaces). Validation: VALIDATED_MATHEMATICAL; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.moment_orientation

Moment orientation with eigengap. **bokeh; derived; structured; deg and dimensionless confidence.**

Definition: 0.5 atan2(2 Cxy,Cxx-Cyy), defined only if relative eigengap exceeds threshold and minor eigenvalue positive.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.1,"relativeTolerance":0,"nearZeroFloor":1e-12}}. Cost: O(attempts × surfaces). Validation: VALIDATED_MATHEMATICAL; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.relative_energy

Captured integrated relative power. **bokeh; raw; scalar; relative source-power units.**

Definition: Sum I × transmission / directionalPDF over in-sensor rays divided by all requested attempts.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":1e-10,"relativeTolerance":0.01,"nearZeroFloor":1e-12}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.accepted_count

Transmitted ray count. **bokeh; raw; scalar; rays.**

Definition: Successful optical paths, including rays outside detector.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.attempted_count

Attempted ray count. **bokeh; raw; scalar; rays.**

Definition: Exact requested primary ray attempts.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.pupil_acceptance

Proposal acceptance. **bokeh; raw; scalar; fraction.**

Definition: Accepted/attempted; proposal-dependent.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.002,"relativeTolerance":0.01,"nearZeroFloor":0.0001}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.clipping

First-rejection statistics. **bokeh; raw; structured; ray counts by surface.**

Definition: First blocking aperture surface plus separate geometric failure reasons.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":false,"minimumAccepted":"configuration minimum; shape gates count in-sensor rays","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(attempts × surfaces). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Continuous weighted moments, not contour descriptors or raster moment estimates; Circular orientation undefined; no swirl score; Sensor truncation and insufficient weighted support reported; Constant total intensity per finite disk emitter; isotropic emission, air media. Optimization suitability: Only after sampling/convergence/validity gates.

### sharpness.psf

Sampling-qualified PSF diagnostic. **sharpness; raw; structured; unit energy, mm pitch.**

Definition: Existing complex-pupil FFT PSF; capped/clipped outputs explicitly rejected.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: centered refractive single configuration; fixed physical apertures; explicit supported material data. Normalization: none.

Sampling: {"convergenceRequired":true,"requestedBudget":"recorded without silent changes","defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: O(FFT² log FFT + pupil rays). Validation: AVAILABLE; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not an initial optimization objective; Helios edge limited at 512 and 1024; Unit-energy PSF is not throughput. Optimization suitability: Only after sampling/convergence/validity gates.

### bokeh.contour.circularity

Contour-based circularity. **bokeh; raw; structured; 1.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.

### bokeh.contour.normalized

Normalized contour. **bokeh; raw; structured; normalized geometric coordinates.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.

### bokeh.cat_eye_asymmetry

Cat-eye asymmetry. **bokeh; raw; structured; 1.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.

### bokeh.radial_intensity

Radial intensity distribution. **bokeh; raw; structured; relative irradiance vs normalized radius.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.

### bokeh.edge_center_ratio

Edge-to-center intensity ratio. **bokeh; raw; structured; 1.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.

### bokeh.swirl_progression

Swirl progression. **bokeh; raw; structured; deg vs normalized field.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.

### bokeh.tangential_elongation_progression

Tangential elongation progression. **bokeh; raw; structured; normalized geometric coordinates.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.

### first_order.f_number.real_ray

Full real-ray effective F-number. **optics; raw; structured; f/#.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.

### illumination.transmission_weighted

Transport-qualified transmission-weighted illumination. **optics; raw; structured; projected sr × n_image² × T.**

Definition: Reserved identifier; no fabricated placeholder result.

Inputs: immutable prescription; material identity; sensor/field/focus/wavelength context. Supported: none. Normalization: none.

Sampling: {"convergenceRequired":false,"defaultConvergence":{"absoluteTolerance":0.000001,"relativeTolerance":0.01,"nearZeroFloor":1e-10}}. Cost: unavailable. Validation: UNSUPPORTED; Phase 0 capability audit; no independent manufactured-lens validation.

Limitations: Not implemented or sufficiently defined/validated in Phase 1. Optimization suitability: Unavailable.


## Phase 3B.2 update — 20261212-dna3b2

Fifteen new `bokeh.character.*` version1.0 definitions coexist with unchanged legacy metrics. All-transmitted direct measurements, field-domain nulls, finite-bin area density and unqualified HDR/peaks are specified in [Bokeh Character metrics](BOKEH_CHARACTER_METRICS.md).
