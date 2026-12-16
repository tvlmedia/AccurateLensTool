# Reflected optical traversal

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Transport.prepare installs traceSpectralPath into an isolated existing LLE context. Every encounter uses LLE.buildSystem refractive indices, intersect, surfNormal and native physical aperture definitions. The adapter supplies a validated direction/medium state machine and reflection branching; it is not a separate sag/intersection/glass engine. Native optical sources are unchanged.

For later interface j and earlier i, supported lens ghost sequence is forward transmission → reflect j → reverse traversal → reflect i → forward to image. Optional sensor→i paths use the actual planar sensor rectangle. Actual adjacent media are selected separately on forward/reverse encounters. R branches keep the current medium; T branches enter the adjacent medium through Snell refraction. Real segment lengths accumulate geometric distance, nL and absorption.

A shared nonnegative branch tree accounts incident power once. Missing required spherical intersections escape; unsupported/aspheric numerical failures and nonmonotone traversal order remain unresolved. Native clipping and explicit absorbing planar baffles are distinct losses. Selected pairs, omitted pairs and higher-order energy remain explicit. No heuristic energy pruning hides paths. Primary-only mode still records untraced reflection energy.

Path identities bind ordered surfaces, evaluated prescription, full configuration including coatings/materials/source/stop/sensor/seed/budget/λ and extension version. For finite sets of traced roots, a blocked sample is not a proof that a whole continuous path is absent.

Only validated centered refractive spherical/conic/even geometry and planar image coordinates are admitted. No transformed/decentered/diffractive/reflective surfaces, barrel reflection, arbitrary encounter reordering or cover-glass topology is invented. Some Helios all-pair branches violate supported order: their unresolved energy is preserved and affected descriptors remain unqualified.

Response maps reuse existing weighted ResponseMap/Moments; one root's contributions across wavelengths and branches are grouped before reporting ESS=(sum w)²/sum w². No artificial brightening improves ESS. Compact exports reuse the existing DAG storage to deduplicate maps/records.

Phase10 geometry/envelopes remain inspectable through Mechanics.fromManufacturing. Actual native clear apertures and explicitly declared planar baffles affect ray energy. Unknown housing/camera regions and general Phase10 volume-clearance reports are **not** silently converted into black barrel geometry.
