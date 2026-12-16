# Glass absorption and dispersion

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

The existing LLE glassIndex and original glass records remain the only dispersion implementation. Air is assumed n=1; original approximate nd/Vd, existing catalogue equations and exact imported index samples retain their identities. No modern replacement glass is chosen. Exact-index tables reject absent wavelengths. Catalogue domains use their existing micrometre limits converted to nm; approximate original glasses require the explicit declared400–700nm assumption. Models without a documented domain require user evidence/range instead of extrapolation.

Supported absorption: explicit lossless assumption; alpha(lambda) in mm^-1; documented internal transmission at a known reference thickness L0 converted with alpha=-ln(T0)/L0. Segment transmission is exp(-alpha·actual geometric material distance in mm). The conversion excludes interface reflection. Reflection paths use their longer actual material distances. Planar baffle interception accounts absorption up to interception, then the remaining energy is mechanically blocked.

Unknown absorption is visibly an assumption, not measured perfect transmission. Existing absorption/catalogue data are not silently extrapolated beyond known tables or converted into invented historic Helios data.

Analytical0.1/mm,5mm plate: primary material factor exp(-0.5); double reflection makes three material crossings. Existing catalogue N-BK7 gives n587.5618=1.5168, agreeing with embedded nd1.5168 within5e-5. This validates that code/catalogue path, not independent melt metrology.

[catalog-validation.json](phase11/catalog-validation.json), [material-domain.json](phase11/material-domain.json), [path-validation.json](phase11/path-validation.json).
