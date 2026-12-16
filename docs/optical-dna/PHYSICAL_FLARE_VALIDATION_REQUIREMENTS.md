# Physical measurements still required

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Complete-lens bench measurements:

- Wavelength-dependent transmission versus stop, field and focus, with source/detector/exposure calibration.
- Controlled source SPD, angle/position, finite distance, angular/emitter size and calibrated intensity.
- Linear RAW acquisition with black-level/response linearity, exposure and gain documented; no tone-mapped intensity comparison.
- Repeated primary and individual ghost energies, positions, covariance/size and spectra, including weak/no-signal detection thresholds and uncertainty.
- On/off-field and aperture sweeps, sensor clipping, veiling-glare/contrast measurements and repeatability.
- Actual mechanical barrel/baffle, iris and camera/mount clearance geometry.

Individual elements, supplier or camera component data:

- Actual glass identity/melt dispersion, valid range, thickness and wavelength-dependent internal transmission.
- Per-interface coating reflectance/transmission/absorption versus wavelength, incidence and polarization, including cemented interfaces.
- Sensor reflectivity and actual cover-glass layer geometry/indices; measured camera spectral sensitivities separately.
- Internal blackening/adhesive/barrel BRDF/BSDF, surface roughness and bulk scatter with energy normalization.
- Iris blade/opening geometry, actual housing dimensions and manufacturing tolerances.

Match simulated and measured conditions before fitting parameters. Use independent held-out source/stop/wavelength states and uncertainty/error budgets. A pleasant flare image is insufficient for radiometric or manufacturing validation. No such physical validation has been performed here.

Phase12 architecture recommendation only: Lens Family Manager should compose immutable source/candidate identities, versioned geometric/spectral/flare/engineering profiles, explicit F1/F2/F3 and A/B/C protocols, qualified condition coverage, target priorities and per-lens independent verification records. Keep missing conditions visible, source data provenance and candidate history separate from a master designation. It must not infer feasibility or manufacture readiness from a similarity score. **Phase12 is not implemented.**
