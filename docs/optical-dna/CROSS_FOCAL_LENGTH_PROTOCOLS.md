# Cross-focal measurement conditions

All temporary 35/85 mm models are spherical geometric fixture scalings of the original 58.600227 mm Helios; they are not designed OMIT lenses. Radii, thicknesses, physical clear apertures and iris scale together; glass identity does not change. Mini LF remains 36.70×25.54 mm. A separate complete geometric scale invariance test scales sensor and conjugates too; fixed-sensor character is intentionally not invariant. No optimization changes a prescription.

A uses identical focus800 mm and sources10000/background or400/foreground. B uses the LLE thick-system finite-conjugate paraxial magnification at reference subject800 mm, solves candidate focus on a log-distance domain100..100000 mm using bracket scan/bisection, and independently checks a real-chief central differential at image ±.01 mm. It requires positive real image conjugates. B preserves source/subject object-distance ratio from S1. It does not also match blur.

C holds focus800 mm, physical apertures, fixed constructed sensor plane, sensor, wavelength and point-source convention. Its central target is all-transmitted equivalent moment diameter. It scans17 object-vergence locations on each foreground/background branch, keeps all sampled sign-changing brackets, selects the first and bisects with safeguards, up to48 iterations. Sampling16384/search and262144/final; consistent seed42 during solve, final seed42 plus independent supported shift7, and independent reference seed7. Verification accepts only |residual|+max(seed diameter difference, reference seed difference)≤.001mm and both ESS>4096. This empirical difference is not a statistical confidence interval. Source distance is then shared by **all** off-axis fields. No field is resized, refocused or independently rematched.

| Candidate | B focus mm | B mag residual | C branch | C source mm | C status | C residual mm | seed uncertainty mm |
|---:|---:|---:|---|---:|---|---:|---:|
| 35 | 477.823916 | -5.98e-08 | background | — | unresolved | — | — |
| 35 | 477.823916 | -5.98e-08 | foreground | 209.24616 | converged | 0.00036740525 | 1.8989453e-05 |
| 85 | 1160.430311 | -4.59e-09 | background | 1390.5506 | converged | -6.3199522e-05 | 2.0527694e-05 |
| 85 | 1160.430311 | -4.59e-09 | foreground | 539.63739 | converged | 7.3063684e-05 | 2.9537354e-05 |


The 35mm background target is outside the **observed** scan range and remains `unresolved/outside_observed_range_not_global_proof`. Finite scanning is not a global feasibility certificate; physical impossibility is not fabricated. Generic bracket tests distinguish certified analytic range failures (`physically_unreachable`) from unbracketed numerical observations (`unresolved`). A positive-real-object vergence sweep explicitly marks nonpositive requested vergence physically unreachable on that defined branch. Invalid focus domains and unsupported focus construction are rejected. Only the supported paraxial sensor-plane focus model with zero offset is offered for these protocols.

Full records include identities, source/focus distances, magnifications/residuals, sampled ranges, every solver evaluation, all brackets, iteration counts, sampling budgets, verification values/ESS, physical iris, achieved sensor plane and executed primary work: [cross-focal-protocols.json.gz](phase3b2/cross-focal-protocols.json.gz). These include the per-condition central and off-axis moments, anisotropy, asymmetry, profiles, acceptance and sensor clipping for A/B/C, including unconverged statuses. An observed-but-unverified C solution never becomes a valid recipe condition.

Headless B/C accept supported base configurations and retain conventions through the context. Applying a solver result into the browser character recipe is deliberately narrower: default Mini LF,587.5618nm,point source,unit intensity,no transmission/absorption; candidate hash, branch, focus/source and nominal physical aperture must still match. Arbitrary custom protocol conventions cannot be applied through this recipe shortcut. Reference identity is explicit and candidate hash is rechecked after edits.

Vergence sweep records source vergence minus focus vergence offsets +.002,+.001,+.0002,0,−.0002,−.0008,−.00115 per mm, including actual object distance, image-space paraxial defocus, field measurements and physical metadata. Foreground/background are separate; equal physical distance offsets are not equated. The zero-offset response is geometric aberrated ray structure, **not** a diffraction PSF. See [focus-transition.json](phase3b2/focus-transition.json).
