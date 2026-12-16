# Spectral and radiometric foundation

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Stage11A precedes reflected-path measurements. Configuration, material absorption, Fresnel power and coating energy tests pass before11B traversal is used. Stage11C tests then check measurement, quality, integration, targets and optimization.

Configuration: increasing nm samples, positive quadrature measures, explicit source SPD, material domains, coatings, detector, source geometry, physical sensor/stop/focus, mechanical assumptions and budgets. Canonical configuration hashes include those conditions and existing LLE/Core identities. Unit weights describe discrete representative wavelengths; the400–700nm grid uses trapezoidal25/50nm measures. These are independent of detector channel sensitivities.

Infinite-source roots sample a uniform axial reference disk with weight P/N. Angular disk extent is uniformly sampled in solid angle about the actual source direction. Finite extended sources are normalized distributions of isotropic point emitters, not an invented Lambertian fixture spectrum. The disk area, z position and radius are exported; this is a finite illumination experiment, not an asserted entrance pupil. Finite point-source roots carry I·area·cos(theta)/(N·distance²), in relative power. Extended emitters average equal total relative source intensity across their sampled area; no calibrated watts or proprietary source SPD.

Each wavelength traces unit spectral power so a zero-SPD sample still has a transmission measurement. Aggregate maps use normalized SPD×quadrature weights. Common root samples are reused across wavelengths. Exclusive terminal ledger entries sum to incident power; reflected/transmitted crossing traffic may count repeated encounters and is never added to that balance.

Transmission spectrum = primary power at the image plane / reference-disk incident power. Geometric acceptance is separately traced with losses disabled; physical refraction and clipping remain. Conditional material, coated-interface and bare-Fresnel means are inspectable; the mean of products is not a product of means. On-axis paraxial physical-stop N / sqrt(conditional optical throughput) is **provisional** only. Off-axis/finite-source T estimates are unavailable. This is not a calibrated photometric transmission normalization.

Raw response cells contain integrated power. Spectral chart rendering gives irradiance from object radiance using existing RenderCore cosine/PDF and n² factors. Ghost cells are divided by physical cell area before compositing with that irradiance. Exposure/tone mapping does not change ray weights.

[foundation-validation.json](phase11/foundation-validation.json), [analysis-validation.json](phase11/analysis-validation.json).
