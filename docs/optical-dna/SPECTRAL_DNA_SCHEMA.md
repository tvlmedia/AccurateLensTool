# Spectral DNA schema and qualification

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Profiles preserve source/evaluated prescription snapshots and hashes, complete configuration, engine identity, transmission spectrum, per-wave primary loss factors/geometry, raw weighted maps, detector integration and actual work. Spectral DNA records integrated transmission, conditional optical throughput, illustrative/explicit detector channels and provisional T-number metadata.

A scoped Registry delegates existing Optical DNA definitions and adds versioned spectral.transmission, spectral.transmission_curve, spectral.t_number and flare definitions. The legacy registry/hash and saved target/profile schemas remain unchanged. The extension has its own combined definition hash and exact configuration contracts; it does not reinterpret first-order metrics as spectral measurements.

Scalar energy qualification requires complete execution, positive observed sensor contribution, enough effective roots, stable nested-prefix energy and no affected unresolved branch. Spectral curves require each wavelength to pass. Provisional T never becomes an eligible optimizer objective. Zero accepted rays and unknown material domains stay missing/unqualified.

SPD supports equal-energy, explicit tables and Planck blackbody500–30000K, not an assertion that any LED matches CCT. Detector supports ideal, synthetic broad triangular RGB, or sourced nonnegative RGB/XYZ tables. XYZ→linear sRGB uses the explicit D65 matrix; other white points are rejected. Raw negative out-of-gamut linear RGB values are preserved. Manual WB gains are explicit and never automatically erase a color difference. No official camera response or standard-illuminant table is fabricated.

Spectral curve targets use exact nm-grid contracts and explicit dimensionless scale/loss; no automatic resampling/extrapolation. Configuration/profile roundtrips validate hashes, snapshots and existing map contracts. [analysis-validation.json](phase11/analysis-validation.json), [browser-parity.json](phase11/browser-parity.json).
