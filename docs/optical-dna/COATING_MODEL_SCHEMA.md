# Coating records and assignment

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Versioned records contain name/type, wavelength and angular domains, interface assumptions, reciprocal scalar-power assumption, explicit provenance, coefficients/tables and deterministic coatingId. Supported: bare dielectric Fresnel; experimental constant R/T/A; tabulated wavelength R/T/A; tabulated wavelength+incidence angle R/T/A. Linear interpolation stays inside both declared and actual table support. R,T,A must be nonnegative and sum to1. TIR remains R=1.

Provenance is synthetic, user_assumption, measured or supplier_documented; the last two require a document. Synthetic presets: bare, low neutral R=.005, moderate neutral R=.02, warm/cool spectral reflection. These names describe experimental curves, never authentic manufacturer coatings. Reciprocal power tables do not establish a realizable multilayer.

Assignments are surface overrides on a separate configuration. Bulk external-air/glass assignment skips the stop and cemented interfaces. Cemented interfaces require a compatible explicit any-dielectric model. Locks prevent reassignment and optimizer selection; bulk reset rejects existing locks. Original lens glass/radii/spacing are untouched. Full reset/review is an explicit configuration edit.

Use Coatings.create/evaluate/assign/preset; Configuration.create canonicalizes records and hashes all assignments. UI supports the same explicit records and provenance. [foundation-validation.json](phase11/foundation-validation.json).
