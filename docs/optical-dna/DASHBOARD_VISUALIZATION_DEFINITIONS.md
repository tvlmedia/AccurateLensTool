# Dashboard visualization definitions

Charts consume recorded values and documented display representations. No artistic score, arbitrary radar normalization, invented contour or synthetic optical data is used. Scatter markers are measured sample coordinates; there is no smoothing or connection through invalid/missing values. Quality uses text and symbols as well as color: valid●, unconverged△, insufficient×, unsupported□, invalid/failure!, not-evaluated○. The quality badges summarize matching inspection records across categories; each plotted point retains its own status. Planned completeness is separately displayed.

| Section | Recorded inputs / representation |
|---|---|
| Overview / Fingerprint | First-order values and explicit units; MTF20lp/mm, illumination, anisotropy, radial/tangential width ratio, optical diameter, relative profiles, labelled measured center/outermost response previews. No combined score. |
| Sharpness | Recorded sagittal/tangential complex-pupil-autocorrelation MTF at available5/10/20/40/80lp/mm; absolute and separately labelled center-normalized values. Wavelength/method/conditions stay separate. |
| Bokeh | Sensor-space targets and4σ moment ellipses; selected retained linear raster; side-by-side foreground/background from the same profile with physical conjugates and quality. |
| Swirl and Cat-eye | A=(Ctt−Crr)/(Ctt+Crr) on[−1,1], radial/tangential variance, covariance, orientation/eigengap, aspect, widths, compression ratio, radial asymmetry, centroid displacement and proposal acceptance. |
| Intensity Distribution | Circular/moment-ellipse radial density, integrated fraction per bin, projected x/y/r/t density, encircled energy, region densities/ratios/depression/edge energy. Quantile intervals and raw candidates remain inspectable. |
| Focus Transition | Discrete stored vergence-sweep frames, geometric moment ellipses, actual conjugates/image defocus/iris/wavelength, diameter/anisotropy/intensity, finite-bin95% energy-radius estimates and radial skewness. |
| Illumination | Existing projected-solid-angle geometric illumination, center-normalized ratio, proposal acceptance, sensor fraction and raw clipping diagnostics. No sparse interpolated sensor heatmap. |
| Aberrations | Recorded third-order Seidel spherical/coma/astigmatism coefficients, sagittal/tangential differential focus, distortion; unsupported higher-order decomposition is not inferred. |
| Chromatic Behavior | Recorded EFL, MTF and bokeh variation with wavelength plus existing LCA/lateral-color sample points. Common recorded sensor plane is preserved; no renderer refocuses a wavelength. |
| Aperture Behavior | Available MTF20lp/mm, diameter/aspect/anisotropy/compression, illumination, edge/center and differential focus versus requested iris. Calculated optical F-number stays separate from nominal requests. |
| Measurement Quality |50-record pages, per-record units/conditions/status/flags, raw values, sampling/ESS, convergence, settings, numerical support and task history. |

## Response transforms

Absolute mode preserves physical image-plane millimeters and relative physical size on the sensor-space map. Shape mode translates by measured centroid and uses **one** isotropic scale s=D_equivalent/2=2(det C)¼, preserving aspect, asymmetry and orientation. Energy mode divides contributions by recorded optical weight while retaining physical spatial units. Field alignment uses the recorded optical radial/tangential convention; center field has no such direction unless explicitly recorded. No automatic major-axis alignment is used.

Moment axes are4√eigenvalue(C); rendered semi-axes are2√eigenvalue(C). The ellipse is a moment representation, not an intensity image, exact aperture support or certified energy-containment contour. Nearly circular orientation indicators are suppressed. Sensor-clipped and optical moments are distinct; a missing clipped descriptor is not replaced by an optical one. Selected retained rasters may replace their sensor-space ellipse preview; unselected/absent rasters remain clearly labelled ellipses. Measured points are not mirrored into unmeasured quadrants.

Preview pixels use recorded cell contributions and physical cell area. Relative per-attempt density and separately labelled unit-energy density are available. Display peak gain, exposure, gamma/log mapping and upscaling affect pixels only. Inspector auto-fit is a viewport operation, not a changed physical response. Response bounds, native raster resolution, numerical truncation and sensor loss stay available. Upscaled pixels add no measured optical detail. PNG previews are display-mapped images, not raw linear data; complete scientific JSON remains the raw-data export.

## Eligibility and limitations

Center radial/tangential anisotropy is null, not zero; nearly circular major-axis orientation is undefined. Unconverged/insufficient values remain visible with their status. Invalid, unsupported and missing values do not become valid curve points. Uniform radial density is distinguished from integrated annular energy; existing annular-area correction and normalization are preserved. Contours/peak detection remain unqualified; incomplete edge-intensity convergence is explicitly labelled. No bright-rim classification or swirl/cat-eye percentage is certified.

FOV is the recorded rectilinear approximation, not an image-circle coverage measurement. Relative contributions are not calibrated transmission/T-stop. In-focus geometric responses are not diffraction PSFs. Stored chromatic samples are not a calibrated color rendering. Wavefront/spot distributions, contour-relative profiles, iris-blade polygons, coating color/flare and interpolated full-sensor heatmaps are unavailable unless suitable explicitly supported measurements exist; this phase does not infer them from unrelated descriptors.
