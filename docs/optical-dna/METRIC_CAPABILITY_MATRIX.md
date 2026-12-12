# Optical DNA capability matrix

Baseline `847fc2f`, 11 December 2026. **Status belongs to the stated definition/scope, not to the physical accuracy of a whole lens.** VALIDATED = meaningful mathematical/analytic or bounded numerical evidence for that subclaim; AVAILABLE = implemented but insufficient validation; PARTIAL = only some ingredients exist; MISSING = new implementation needed; UNSUPPORTED = additional physical data or simulation capability required. No independently measured Helios/OMIT character metric is certified here.

## Source, input, output and cost keys

Every source abbreviation below maps to the actual file; function identifiers are public unless an internal name is given. A row using an internal field identifies its producing function too.

- **E**: [`js/engine.js`](../../js/engine.js). `buildSystem/Pe`, `parTrace/ve`, `ln`, `summary/wn`, `fieldState/ue`, `traceRay/Ce`, `tracePupil/we`, `pupilFunction/Ke`, `mtf/bs`, `psf/Fn`, `encircled/xs`, `seidel/Bn`, `fieldCurves/En`, `rayFan/In`, `focalShift/jn`, `lateralColor/Xn`, `distortionGrid/Yn`, `relIllum/Tn`, `beamOmega/As`, `footprint/Un`, `interfaceT/Rt`, absorption `Xt`, aperture test `bn`.
- **BC**: [`js/bokeh-core.js`](../../js/bokeh-core.js): `prepare/trace/batch/deposit/values`; **BM**: [`js/bokeh-metrics.js`](../../js/bokeh-metrics.js): `measure`.
- **FC**: [`js/focus-search.js`](../../js/focus-search.js): `scan/setAperture`; **AP**: [`js/apertures.js`](../../js/apertures.js); **SP**: [`js/spectral.js`](../../js/spectral.js).
- **S** input = private built optical system with known units, wavelengths/weights/reference, fixed physical apertures, fields and focus. **L** = prescription + glass catalogue/version; **F** = field definition/index and coordinate convention. **B** = physical emitter/configuration + sensor raster + samples/seed, source intensity and transmission convention. **V** = isolated linear source raster, total raster, physical sensor/raster dimensions and ray statistics.
- Outputs named in monospace are actual fields, not proposed DNA names. Length LU = lens units (multiply by `unitMM` for mm); angles below are degrees unless stated otherwise. New descriptors have **no existing output**, explicitly stated.
- **FO** O(surface×wavelength), first-order build ~0.0137 ms; **FS** chief aiming iterative O(iterations×surface), cold edge ~0.0423 ms; **SPOT** O(wavelength×pupilSamples×surface), ~3.60 ms at nrd32; **MTF** O(wavelength×pupilGrid×surface + wavelength×frequencyCount×pupilGrid), ~6.33/15.95 ms at nrd48/96, five frequencies; **PSF** O(ray grid×surface + wavelength×FFTsize² log FFTsize), ~63.24/180.12 ms at 512/1024 but both clipped in this Helios case; **RI** boundary/quadrature tracing, ~136.99 ms for nine fields/three wavelengths; **BQ** O(attempts×surface), ~4.03 ms/4096 or 58.44 ms/65536 for one source; **PX** O(rasterPixels), ~13.92 ms for deposit+metrics at 480×334. These Node medians are workload examples, not per-function guarantees. See [baseline](BENCHMARK_BASELINE.md).
- Validation references: **Tbase** `scripts/check.cjs` (syntax/parse/sample smoke; not independent optics); **Tgeom** `check-sensor.cjs`, `check-image-setup.cjs`, `check-image-geometry.cjs`; **Tap** `check-apertures.cjs`; **Trev** `check-backward.cjs`; **Trad** `check-radiometry.cjs`, `check-chart-render.cjs`; **Topt** `validate-optics.cjs` (explicit partial inventory); **Tb** `check-bokeh.cjs`; **Tw** `check-wave-kernel.cjs`; **BB** recorded browser worker benchmark. Test filenames are under `scripts/`.

The cost and evidence in each row are part of its qualification. “Candidate” optimization suitability means only after its stated validity/sampling restrictions; it is not an implemented optimizer objective.

## First-order optics

| Metric / status | Source/function; definition and units | Required inputs → existing output | Cost | Validation, limitations and optimization suitability |
|---|---|---|---|---|
| Effective focal length — **AVAILABLE** | E.`buildSystem/ln`: inverse paraxial power from basis ray; LU | L, reference λ → `S.par.efl` | FO | Tbase checks finite/nominal examples; local GOI agreement is not a broad independent matrix validation. Ignores decenter in first order. Good candidate hard target after analytic multi-unit/reference tests. |
| F-number — **PARTIAL** | E.`ln/summary`: nominal abs(f)/EPD and working 1/(2NA), dimensionless | S + pupil prescription/conjugate → `fno`, `workFno`, summary `fnoInf` | FO | Nominal values do not reconcile imported physical stop; supplied Helios discrepancy documented. Must distinguish nominal, working and effective aperture before optimizing. |
| Entrance pupil diameter/position — **AVAILABLE** | E.`ln`: paraxial stop conjugate, EPD selected from pupil specification; LU | L, stop, pupil/conjugate → `par.epd/enp` | FO | No independent real-pupil characterization; EPD may contradict actual clipping. Telecentric infinities warned. Candidate references, not physical visible-pupil boundary. |
| Exit pupil diameter/position — **AVAILABLE** | E.`ln/summary`: chief conjugate and marginal height at that conjugate; LU | S → `par.xpd/exp`; summary `exp=par.exp−par.imgZ` | FO | Par.exp measured from last optical surface; summary from image plane. No independent pupil reference; cannot mix frames. Candidate after convention tests. |
| Back focal length — **AVAILABLE** | E.`ln`: −y/u of collimated paraxial marginal at last surface; LU | S reference λ → `par.bfl` | FO | Tbase/source agreement, not independent broad optics certification. Candidate scalar/clearance ingredient. |
| Total optical track — **VALIDATED** (geometry bookkeeping only) | E.`buildSystem/ln`: prescribed centered S1-to-image sum, LU | Surface vertex spacings/image offset → `zpos[N]`, `par.ttl` | FO | Tgeom/unit mapping and explicit vertex-position construction. Includes sensor extension; not glass-stack-only length or barrel length. Cheap geometric constraint; physical packaging still missing. |
| Chief ray angle — **AVAILABLE** | E.`summary`: acos(abs(N)), degrees at final local surface | S,F, aimed chief → `fields[].cra`, `clipped` | FS | Trev validates representative paths, not all chief aiming/angles. Chief may be clipped; no result if aiming fails. Candidate when framed and clipped flags retained. |
| Numerical aperture — **AVAILABLE** | E.`ln`: paraxial/finite-conjugate n sinθ mapping; dimensionless | S reference λ and pupil → `par.na` | FO | Approximate and prescription-pupil driven; not a measured high-NA accepted cone. Candidate bounded paraxial constraint only. |
| Magnification — **AVAILABLE** | E.`ln`: finite-conjugate basis-ray/invariant relation, signed dimensionless | Finite L → `par.mag` (0 infinity) | FO | Tgeom checks mapping/fit; not global nonparaxial field magnification. Candidate for framing with chief-map verification. |
| Geometric coverage — **PARTIAL** | E.`traceRay/beamOmega`, AP required/coverage UI: sampled accepted bundles, not image-circle formula; mm, fractions | Fixed S + full sensor fields → traces/illumination; no certified coverage object | FS/RI/BQ | Tap/Trev sample clipping. Failed chief ≠ no light, successful chief ≠ coverage; Auto geometry invalidates cross-sensor comparisons. Requires explicit sampled field/energy criterion and uncertainty. |

## Sharpness, contrast and wavefront

| Metric / status | Source/function; definition and units | Required inputs → existing output | Cost | Validation, limitations and optimization suitability |
|---|---|---|---|---|
| Sagittal MTF — **AVAILABLE** | E.`mtf/bs,Qe`: magnitude of normalized complex OTF sagittal cut, 0…1 | S,F, frequencies,nrd,defocus → `sag[]` | MTF | Tbase/Topt are insufficient MTF reference tests. Pupil scaling/apodization assumptions and sampled rim limits. Candidate after convergence/reference gates. |
| Tangential MTF — **AVAILABLE** | E.`mtf/bs,Qe`: perpendicular OTF cut, 0…1 | Same → `tan[]` | MTF | Same; arbitrary transformed-field direction is not validated. Candidate with explicit axes. |
| MTF 5/10/20/40/80 lp/mm — **AVAILABLE** | E.`mtf({freqs:[5,10,20,40,80]})`; frequencies are absolute image-space lp/mm | S,F + frequency vector → `freqs,sag,tan` | MTF | Directly benchmarked; max abs(Δ)≈0.02387 for nrd48→96 at Helios edge, no convergence certification. Do not equate array existence with accurate optimization scores. |
| Center-to-edge fall-off — **PARTIAL** | E.`mtfSweep/kn`/`spotSweep`: raw field curves; future absolute/relative degradation descriptor | S, matched field grid → rows with h/MTF or spot; no DNA fall-off definition | O(fields×MTF/SPOT) | No full-image sharpness reference. Need fixed field/focus/normalization and missing-field policy before comparing. |
| PSF — **AVAILABLE** | E.`psf/Fn`: abs(FFT(complex pupil))², wavelength-weighted, unit sum; pitch LU | S,F,λ weights,defocus,maxN → `I,N,d,clipped,strehl` | PSF | Tw proves adapter normalization/units, not wave-optical field accuracy. Supplied Helios edge clipped at 512 and1024. Reject clipped/nonconverged kernels; no current safe blanket PSF objective. |
| Encircled energy — **AVAILABLE** | E.`encircled/xs`: cumulative normalized PSF energy in circles, fraction vs diameter LU | Valid PSF + center convention → `levels`, `diam` (diameters at levels), `D/E` (diameter/energy curve); center is an input option | O(FFTpixels×radius search) | Tw checks unit normalization, not independent EE curves. Clipped PSF contaminates EE; center options change result. Candidate once PSF valid. |
| Low-frequency contrast — **PARTIAL** | E.`mtf`: normalized MTF at chosen low frequency; no scene contrast/veiling model | S,F + explicit lp/mm → MTF samples only | MTF | MTF at zero normalized to unity masks throughput; low-frequency MTF is not stray-light contrast. Must define band/integration, no artistic weighting yet. |
| Field-dependent resolution — **PARTIAL** | E.`mtfSweep/spotSweep`: field samples; no stable threshold-crossing resolver | S + fields/frequency scan → raw curves only | O(fields×freq×pupil work) | Aberrated MTF can be nonmonotone; no unique MTF50/resolution criterion or confidence. New descriptor/gates needed. |
| Wavefront RMS/PV (additional) — **AVAILABLE** | E.`wfeSweep/$n`, `pupilFunction/Ke`: OPD in waves after LS piston/tilt removal | S,F,λ,nrd,reference sphere → per-wave `rms,pv`, raw W/mask | O(fields×λ×pupilSamples×surfaces) | No independent interferometric/Zernike validation. Useful candidate if aperture weighting, sphere and fitting convention fixed. |
| Strehl (additional) — **AVAILABLE** | E.`psf`: interpolated peak divided by corresponding ideal-pupil peak | Valid sampled PSF → `strehl` | PSF | Depends on FFT support/pixel phase/pupil normalization; clipped Helios output is not valid evidence. Do not optimize unchecked. |

## Bokeh and defocus

All BM rows require **V**, not an sRGB PNG. BC single-source evaluation needs **B** and a fixed aperture prescription. Physical output lengths are mm. `source.id`, attempted samples, proposal and transport convention are necessary provenance.

| Metric / status | Source/function; definition and units | Required inputs → existing output | Cost | Validation, limitations and optimization suitability |
|---|---|---|---|---|
| Absolute bokeh diameter — **PARTIAL** | BM.`measure` threshold extent/covariance; BC ray intercepts. No unique absolute outer-support diameter | V → `extentMm`/raw pixels; no absolute diameter definition | BQ+PX | Tb thin-lens check validates a limited moment diameter, not an outer contour. Define support/energy/threshold convention first. |
| Equivalent diameter — **VALIDATED** (moment definition) | BM.`measure`: D=√(major·minor), area-equivalent covariance ellipse, mm | V → `equivalentDiameterMm` | PX after BQ | Synthetic ellipse arithmetic and nearly paraxial doublet/thin-lens within stated15% (Tb). Not arbitrary Helios boundary fidelity. Candidate with truncation/sampling gates. |
| Major/minor axes — **VALIDATED** (moment definition) | BM.`measure`: 4√λmax/min of energy covariance, mm | V → `majorMm,minorMm` | PX | Tb uniform ellipse ratio and centroid; limited validation of estimator, not all bokeh physics. Preserve covariance and eigengap; candidate smooth moments. |
| Aspect ratio — **VALIDATED** (moment arithmetic) | BM.`measure`: major/minor, dimensionless | V → `aspect` | PX | Tb ellipse ratio; near-zero minor axis invalid. Cannot distinguish astigmatism from clipping alone. Candidate, confidence-gated. |
| Circularity — **AVAILABLE** | BM.`measure`: 4πA/P² on 1%-peak binary mask, pixel-edge perimeter | V → `circularity` | PX | Tb bound checks are not rotation/resolution/threshold robustness. Grid/noise bias and topology jumps. Unsafe merit objective currently. |
| Contour coordinates — **MISSING** | No ordered/subpixel contour implementation; BM temporary mask is not exposed as contours | Raw linear raster → no contour output | Future O(PX+boundary) | Need threshold/energy policy, holes/islands, interpolation, sampling confidence and rotation tests. |
| Normalized shape — **PARTIAL** | Raw BC/BM image, centroid/axes available; no normalized descriptor | V → ingredients only | Future PX/resampling | Need scale/rotation/energy normalization without erasing measured absolute values. No existing validation. |
| Radial/tangential orientation — **PARTIAL** | BM raw axis θ=½atan2(2Cxy,Cxx−Cyy), degrees; field-relative transform absent | V + chosen field azimuth → raw `orientationDeg` only | PX + future frame transform | No eigengap gate; undefined circular/on-axis limit; moduloπ required. Unsafe naked angular residual. |
| Cat-eye progression — **MISSING** (descriptor) | BC can render clipped shapes; no progression classifier/curve | Multiple fields with pupil/contours → none | Future fields×BQ | No independent character references. Need distinguish clipping from astigmatic ellipse and detector clipping. |
| Swirl progression — **MISSING** (descriptor) | BC 3D ray paths can yield rotating anisotropy; no robust field-azimuth summary | Matched fields/depth/focus → none | Future fields×depths×BQ | Nearly circular orientation unstable; no validated Helios swirl metric. Do not impose procedural swirl. |
| Radial intensity distribution — **AVAILABLE** | BM.`measure`: 12 annuli r/R=0…2, widthR/6, mean irradiance | V → `profile[{r0,r1,energy,pixels,meanIrradiance}]` | PX | No independent radial-profile validation; pixels/empty bins and anisotropy matter. Candidate with enough hits/resolution. |
| Edge-to-center ratio — **AVAILABLE** | BM.`measure`: bins5–6 (5/6…7/6R) mean divided by bin0 (0…R/6) | V → `edgeCentre`, null if undefined center | PX | Strong dependence on R/threshold/pixel phase; not a validated “bubble” score. New uncertainty and ring tests needed. |
| Centroid displacement — **PARTIAL** | BM.`measure`: weighted absolute centroid mm; displacement from a specified chief/ideal reference is not packaged | V + future reference map → `centroidMm`, no displacement vector contract | PX+FS | Synthetic centroid validated, reference/sign/frame not yet standardized. Candidate after coordinate registration. |
| Asymmetry — **MISSING** | No skewness, antipodal contour or reflected-image residual metric | V/contour + frame → none | Future PX | Axis ratio and centroid do not define asymmetry. Need physical definition and validation before weighting. |
| Pupil acceptance — **AVAILABLE** | BC.`batch`, BM.`measure`: accepted/attempted, dimensionless | B/stats → `acceptance`, `sensorAcceptance` | BQ | Tb/Tap test clipping/counts. Unweighted rate is proposal-dependent, not a physical fractional solid angle; do not compare unqualified across lenses. |
| Integrated relative energy — **VALIDATED** (relative estimator/bookkeeping) | BC.`values`, BM.`measure`: Σirradiance·pixelArea, equivalent Σ I·T/pdf / attempts | B,V → `energy` | BQ+PX | Trad/Tb PDF, flux-deposit identity, intensity doubling and bounded convergence. Air/isotropic/geometric model; no absolute calibration or complete coating model. Candidate with identical emission/camera-window conventions. |
| Clipping surface statistics — **VALIDATED** (simple aperture identification) | E.`bn/Ce`, BC.`batch`: first rejecting physical surface k, count per surface | S + B → `stats.clip[k]` | BQ | Tap/Tb artificial narrow surface and shared clipping. Counts depend on proposal and identify first obstruction only; not loss allocation through all surfaces. Candidate diagnostic, weighted-loss metric new. |

## Aberrations

| Metric / status | Source/function; definition and units | Required inputs → existing output | Cost | Validation, limitations and optimization suitability |
|---|---|---|---|---|
| Spherical aberration — **AVAILABLE** | E.`seidel/Bn`: S1/W040 third-order terms; E.`rayFan/In`: transverse pupil fans LU | S,reference λ,F,max field → `sum.s1`, `wave.w040` (waves), `ray.tsa`, fans | FO/real-ray fan | Topt singlet stop/RMS trend, not independent coefficient or high-order decomposition. Seidel is not full aberrated bokeh. Candidate paraxial diagnostic + real-ray validation. |
| Coma — **AVAILABLE** | E.`seidel/Bn`: S2/W131; off-axis real-ray fans/spots | S,F → `sum.s2,wave.w131,ray.tco` | FO/SPOT | No dedicated independent coma reference; high-order/field scaling matters. Candidate qualified coefficient, not shape guarantee. |
| Astigmatism — **AVAILABLE** | E.`seidel/Bn` S3; E.`fieldCurves/En`: separation zt−zs | S,F,small pupil perturbation → `s3,w222,zt,zs` | FO + O(fields×few rays) | No independent astigmatic focus reference. Small-pupil curvature vs full-aperture RMS/MTF focus differ. Candidate with explicit definition. |
| Sagittal field curvature — **AVAILABLE** | E.`fieldCurves/En`: z intersection from small sagittal perturbation relative to image plane, LU | S,field sweep → rows.`zs` | FS + few rays/field | Clipped chiefs/samples invalidate rows; no independent field focus reference. Candidate low-order diagnostic only. |
| Tangential field curvature — **AVAILABLE** | E.`fieldCurves/En`: intercept of ±0.02 tangential pupil rays, LU | S,field sweep → rows.`zt` | Same | Same; not an optimizer-ready best-focus map until convergence/axis tests. |
| Longitudinal chromatic aberration — **AVAILABLE** | E.`focalShift/jn`: paraxial image-distance shift vs λ, LU | L + wavelength interval/conjugate → `[nm,ΔimageDistance]` | O(wavelengths×FO) | Topt demonstrates nonzero singlet focus spread, not exact real/aperture best-focus shifts. Model glasses particularly uncertain. Candidate paraxial spectral constraint. |
| Lateral chromatic aberration — **AVAILABLE** | E.`lateralColor/Xn`: wavelength chief displacement relative to reference λ, LU | S,F,wl → rows.`d[]`/h | O(fields×λ×FS) | Clipping handled, independent calibrated chromatic reference missing. Candidate with same field mapping/focus. |
| Distortion — **AVAILABLE** | E.`fieldCurves/En`: 100(hreal−hpar)/hpar and f-theta option; `distortionGrid/Yn`: ideal/real grid, mm/LU and % | S,F,projection convention → `dist/distFtheta`, `ideal/real/worst` | O(fields×FS) | Topt small doublet grid+reciprocity, not full rendered-grid extraction. Chief-referenced definitions and axis limit must be explicit. Candidate after reference/convergence tests. |

## Illumination and transmission

| Metric / status | Source/function; definition and units | Required inputs → existing output | Cost | Validation, limitations and optimization suitability |
|---|---|---|---|---|
| Relative illumination — **AVAILABLE** | E.`beamOmega/relIllum`: projected-solid-angle response, normalized by field maximum | S,F + optional losses → `om,omT,ri,riT` (% normalized) | RI | Topt three doublet fields agree with backward integrator <1%; shared-engine consistency, not all-lens independent validation. Sampled pupil topology can fail. Candidate keeping raw denominator/status. |
| Optical vignetting — **PARTIAL** | E/BC physical clipping and illumination; no universal separated optical-vignetting scalar | S + physical fields → acceptance/energy/maps | RI/BQ | Representative clipping/flux tests. Auto/incomplete openings and different proposals confound attribution. Need reference unvignetted transport/definition. |
| Mechanical clipping — **VALIDATED** (prescribed aperture test) | E.`bn/Ce`, BC: circular/rectangular/elliptical/obscured openings reject intersections | S + rays → `why:'clip',k` | O(rays×surface) | Tap/Tb/Trev simple physical apertures. Does not include unknown barrel/baffle solids. Good feasibility diagnostic within defined aperture geometry. |
| Geometric pupil acceptance — **AVAILABLE** | E.`vt/traceEP`, BC visibility/counts | S,F or B → sampled rim/visibility/stats | FS+ray grid/BQ | No complete arbitrary pupil topology validation. Proposal fraction and visible pupil area/solid angle must not be conflated. New normalized descriptor required. |
| Fresnel transmission — **VALIDATED** (scalar bare-interface law) | E.`Ce` physicalTransmission bare; `traceBackward`: 1−(Rs²+Rp²)/2 per interface | Air/media n(λ),angle → `transmission` | O(ray interfaces) | Analytic normal plate .9216 and Trad cases, not full evolving polarization/coatings. Older `interfaceT` cement convention differs. Candidate if transport mode fixed. |
| Material absorption — **VALIDATED** (known-data Beer–Lambert law) | E.`Xt/glassK/Ce/traceBackward`: exp(−Σαℓ), α=4πk/λ | Known extinction vsλ, physical glass path → `ta`/combined transmission | O(ray interfaces) | Trad analytic Beer–Lambert/missing-data guards. Does not validate absent Helios material data; generic engine's missing-data-zero fallback must be rejected. Candidate only with data coverage. |
| Relative transmission — **PARTIAL** | E.`relIllum` optional losses; BC weighted energy with none/bare/absorb | S,B + same source/no-loss reference → component energy/`tr,ta` | RI/BQ | Model-dependent and mixes geometry with losses unless reference held fixed. No standardized DNA T ratio yet. |
| Calibrated T-stop — **UNSUPPORTED** | No calibrated throughput/emission/sensor response pipeline | Measured spectral coating/absorption, physical pupil and calibration → none | Not available | F-number is not T-stop. Cannot fabricate from default gain or ray acceptance. Additional data and calibration implementation required. |

## Focus behavior

| Metric / status | Source/function; definition and units | Required inputs → existing output | Cost | Validation, limitations and optimization suitability |
|---|---|---|---|---|
| Focus shift — **PARTIAL** | FC.`scan`, BC.`prepare`, E.`focalShift`: shifts of chosen best/paraxial plane in LU/mm | Fixed criterion + aperture/λ/conjugates → scan rows/best or chromatic shift | O(focus samples×SPOT) | Topt defocus/scan minima and Tb stop trend. No unified stop-dependent focus-shift curve; focus criterion must be fixed. |
| Focus breathing — **PARTIAL** | E.`ln/fieldState`, sensor-position/conjugate changes | Multiple actual focus states/group positions → magnifications/chief maps; no breathing metric | FO/FS per state | No physical focusing mechanism defined; sensor extension is not invented internal focus. Must distinguish apparent framing changes and real group movements. |
| Foreground defocus — **AVAILABLE** | BC direct source distance closer than selected focus; linear response | Fixed camera + near B → raw source image/stats/metrics | BQ+PX | Tb finite foreground diameter check, not independent arbitrary-lens shape validation. Good candidate moments/energy with gates. |
| Background defocus — **AVAILABLE** | BC source distance beyond focus; same integration | Fixed camera + far B → same | BQ+PX | Tb thin-lens/doublet and convergence evidence limited. Do not assume same absolute diameter as foreground or another focal length. |
| Focus-dependent aberrations — **PARTIAL** | E analyses at multiple provided prescriptions/conjugates; BC plane choices | Real focus-state sequence → raw analyses, no DNA series | O(states×analysis cost) | Fixed-sensor or sensor-motion calculations available; no mechanical focus-group state family or independent focus-series validation. |

## Flare and spectral characteristics

| Metric / status | Source/function; definition and units | Required inputs → existing output | Cost | Validation, limitations and optimization suitability |
|---|---|---|---|---|
| Ghost positions — **UNSUPPORTED** | E can trace a prescribed sequential mirror; no multi-bounce ghost-path enumeration | Actual interfaces/coatings/sensor reflection model → none | Future paths×rays | A mirror flag is not a lens ghost solver. Additional simulation required. |
| Ghost shapes — **UNSUPPORTED** | No nonsequential/ghost source-image formation | Ghost paths + stops/baffles → none | Future path imaging | No independent data/validation. |
| Ghost intensities — **UNSUPPORTED** | Bare transmission != reflection-path radiometry | Measured reflectivity, polarization, coating/sensor spectra → none | Future path radiometry | No substitute using arbitrary artistic intensity. |
| Coating reflectivity — **UNSUPPORTED** (actual lens) | E.`interfaceT` has a simple MgF2 assumption, no actual stack registry | Measured R/T(λ,angle,pol) or true layers → no actual-lens coefficient output | Future interface evaluation | Generic uncoated Fresnel exists; it cannot identify OMIT/Helios coatings. Data+implementation needed. |
| Sensor reflections — **UNSUPPORTED** | No sensor stack/back-reflection path model | Sensor coverglass/microlens/filter R(λ,angle) → none | Future nonsequential | No manufactured sensor reflection inputs. |
| Veiling glare — **UNSUPPORTED** | No scatter/BRDF/roughness/stray-light transport | Housing/lens scatter/scene illumination → none | Future stray-light integration | Normalized low-frequency MTF does not provide glare. |
| Spectral transmission — **PARTIAL** | SP.`prepare`, E index/extinction and per-λ Fresnel, BC monochrome tracing | Known materials/coatings+per-λ geometry → individual monochrome transport only | O(wavelengths×BQ/RI) | Spectral modes are helpers; Helios extinction/coatings absent. Need integrated spectra, data provenance and wavelength quadrature. |
| Color rendering — **UNSUPPORTED** (physical lens/camera identity) | SP sRGB transfer functions/dispersion exist; spectral source reconstruction and sensor response absent | Source SPD, material spectra, camera response/color transform → none | Future spectral integration | RGB channel shifting is not a substitute. Data plus actual spectral colour integration/validation required. |

## Manufacturing/optimization readiness supplement

| Requirement | Current state and source | Phase-0 conclusion |
|---|---|---|
| Programmatic evaluation | E and BC headless demonstrated by audit harness; FC helpers | Available, but dependency adapter/error/schema work needed. |
| Parameterization | Surface r/t/glass/coefficients/apertures, E editing helpers | Mutable editable DTOs, not an optimizer parameter graph. |
| Invalid geometry | E missing-index/pupil errors, NaN/miss/TIR/back rejection, sag domains | Partial numerical failure detection; no general feasibility certificate. |
| Surface collision | No solid intersection solver | MISSING. |
| Minimum center/edge thickness | r/t and sag available, no enforcement | MISSING; edge minima require sag/frame domain checks. |
| Minimum airgap | Vertex spacings available, no global min-clearance test | MISSING. |
| Aperture constraints | AP locking/required sampling, E physical point clipping | PARTIAL; constraints must preserve prescribed dimensions and completeness. |
| Mount clearance | No mount/housing geometry/constraint evaluator | UNSUPPORTED without mechanical data and new solver. |
| Focal length constraint | EFL scalar | PARTIAL, no equality solver or bounds registry. |
| F-number constraint | Nominal/working values + explicit stop edits | PARTIAL; reconcile real physical pupil first. |
| Sensor coverage constraint | Physical sensor mapping and sampled rays/illumination | PARTIAL; no guaranteed continuous/quality-defined image circle. |
| Optimizer/cache | Tasks version cache, per-system caches, workers | No optimizer; add content hashes, feasibility/status rules and fidelity policy before one. |


## Phase 1 implementation addendum — 2026-12-11

The Phase 0 rows above remain historical audit classifications. Headless adapters now exist in `js/optical-dna/`, with 54 stable IDs:45 implemented and nine reserved unsupported. See [METRIC_DEFINITIONS.md](METRIC_DEFINITIONS.md) for all IDs/units/conditions and [VALIDATION_RESULTS.md](VALIDATION_RESULTS.md) for bounded evidence.

| Family | Actual Phase1 status | Qualification |
|---|---|---|
| First order/pupils | Implemented | Paraxial; physical-stop F-number is explicitly a proxy; full real-ray F-number reserved |
| Sagittal/tangential MTF | Implemented | Existing complex-pupil OTF, five frequencies; Helios24/48/96 refinement fails.01; not certified converged |
| Geometric illumination | Implemented/raw | Existing beamOmega; boundary refinement not exposed; unconverged |
| Acceptance/counts/clipping | Implemented | Same physical bokeh trace; proposal dependence explicit; acceptance needs refinement |
| Seidel/field curvature/distortion/chromatic | Implemented | Existing audited order/axis/material restrictions retained |
| Continuous bokeh moments | Implemented; mathematics independently tested | Raw weighted intercepts; finite sensor clipping flagged; moment axes are not contours |
| Bokeh orientation | Implemented with eigengap gate | Near-circle undefined; half-field example still unconverged; no swirl claim |
| Relative captured power | Implemented | Existing PDF/transport weights, all attempts denominator; not calibrated absolute photometry |
| PSF diagnostic | Implemented; gated | Clipped FFT returns null/unconverged; edge reference unresolved |
| Contours/circularity/cat-eye/radial intensity/edge-center/swirl/elongation progression | Reserved unsupported | Seven stable IDs, no placeholders |
| Transmission-weighted illumination and full real-ray F-number | Reserved unsupported | Two stable IDs; no geometric/paraxial substitutions |
| Full scheduler/comparator/targets/optimization/UI | Not implemented | Outside approved Phase1 scope |

JSON-safe contracts, immutable snapshots, provenance/configuration identities, explicit convergence, strict serialization and Node/browser headless worker parity are implemented and tested. This does not upgrade the underlying optical engine to independent physical validation. Runtime optical/UI files and the original reference prescription remain unchanged.

## Phase 2 addendum — Profile Maker

- Versioned editable recipes, category-specific planning, shared-context worker execution, explicit budgets, quality breakdowns, cancellation/partial profiles, targeted reruns, local JSON persistence and the Optical DNA tab are implemented.
- The45 core metrics and nine reserved IDs remain. No contour/circularity/swirl, real-ray F-number or transmission-weighted beamOmega value is fabricated.
- Paired unclipped geometric bokeh descriptors are added as separate local_response.* definitions, using the same physical rays and continuous moments. Physical vignetting remains; detector truncation is separated. No new optical tracer or synthesized response is introduced.
- MTF pupil-grid refinement and PSF FFT-cap refinement are recipe-controlled. Failed refinement, bounded PSF, invalid source aiming, missing geometry and uncertain samples remain visible. Geometric detector uncropping does not establish a valid wave PSF.
- ProtocolA (identical physical distances) is supported for separate foreground/background sources. ProtocolB andC are reserved unsupported; no framing/defocus solver is claimed.
- Full and Quick execution/benchmark artifacts and a Reference plan are development data. Complete execution is distinct from valid optical nodes or independent physical validation. Comparator, targets, scoring, dashboard and optimization remain outside Phase2.


## Phase 3A reliability update — 20261211-dna3a

See [Phase 3A implementation](PHASE_03A_IMPLEMENTATION.md), [reliability contract](MEASUREMENT_RELIABILITY.md), [MTF/PSF study](MTF_PSF_CONVERGENCE.md), [source aiming](SOURCE_AIMING_VALIDATION.md) and [lossless storage benchmarks](PROFILE_STORAGE_BENCHMARKS.md). Original Phase 0–2 findings above are historical; Phase3A values supersede current failure counts. Scientific schema2 remains compatible; default storage envelope3 is lossless, gzip optional. Numerical controls require recipe1.1.0; originalrecipes1.0.0 unchanged. No independently validated real-lens accuracy or match/optimizer feature.

Roadmap: **3A Measurement Reliability (this delivery)** →3B Advanced Bokeh Character DNA →3C Optical DNA Dashboard →4 Comparator →5 Lens Scaling →6 Target Editor →7 Character Merit Function →8 Manual Optimization →9 Automatic Optimizer. Stop after3A; later phases need userapproval.

| Phase 3A capability | Implemented | Validation / limitation |
|---|---|---|
| Verified finite-source aiming | Yes, existing LLE in both directions | 21 historical failures corrected; final stop/sensor residual gates; centered symmetry only for fallback |
| Global physical unreachability proof | No | Bounded numerical failure remains unresolved, never mislabeled optical obstruction |
| Sampling ESS and energy variance | Yes | Descriptive weighted statistics, no QMC confidence interval or moment uncertainty guarantee |
| Numerical MTF / PSF controls | Yes, opt-in | 83 / 17 studied cases; default values preserved; corner FFT PSF still unreliable |
| Compact / gzip profile storage | Yes | Scientific data lossless; schema 1/2 compatible; high transient memory remains |
| Worker-loss acknowledgment retention | Yes | Unknown in-flight work explicit; no automatic recovery/replay |
| Matching eligibility | Contract only | Normalized MTF requires independent denominator evidence; no comparator or score |

## Phase 3B.1 response-map foundation

Build20261212-dna3b1 adds the headless `DNA.responseMaps` numerical detector API and optional diagnostic/profile retention. No advanced metric identifier is promoted or reinterpreted. Fixed/pilot/bounded replay support, sensor/optical separation, inverse-PDF relative weights, moments/EE validation and conservative resampling are implemented. Native map reliability is conditional on measured sampling/raster/support criteria. Full128² maps remain unconverged in the reported maximum-budget cases;32² qualification is explicitly separate. See [implementation](PHASE_03B1_IMPLEMENTATION.md).


## Phase 3B.2 update — 20261212-dna3b2

Current extension: direct weighted character tensors, anisotropy, normalization, profiles, quantiles, energy and region intensity are implemented with individual sampling gates. HDR contours/peaks remain experimental/unqualified. Equivalent framing and matched central defocus are supported in the declared finite-conjugate model; global reachability is not certified. See [convergence](BOKEH_DESCRIPTOR_CONVERGENCE.md) and [protocols](CROSS_FOCAL_LENGTH_PROTOCOLS.md).
