# Flare DNA schema

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

A complete fingerprint binds prescription snapshots, optical topology identity, coatings/material assumptions, sensor response/reflection, source angle/distance/extent/SPD, physical aperture/focus, mechanics, reflection scope, deterministic sampling and version.

Aggregate values: sensor ghost power, primary sensor power, ghost/primary ratio, weighted response map and descriptor-specific quality. Per pair: deterministic pathId, ordered reflecting surfaces, reflection order, sensor power, optical/sensor clipping and numerical loss, centroid/covariance/moment diameter/axes/orientation, per-wave power and qualification, plus recorded actual interaction examples. Unobserved paths remain listed, never silently zero-qualified.

Scoped merit descriptors include path power, centroid x/y, moment diameter and explicitly selected wavelength ratio. Spatial targets require the spatial gate. A spectral ratio requires both explicit grid indices, positive denominator and per-wave qualified energy. Orientation is raw existing moment metadata, not an independently qualified artistic target; contours/peaks/scatter remain unavailable.

Nested-prefix energy/centroid/size/coarse-map checks are reported separately from independent seed/budget studies. Source-sweep frames retain actual configurations and are displayed without interpolation. Bounded compact persistence reuses Maker DAG storage and existing ResponseMap validation. Partial/cancelled runs preserve executed work, not fabricated completion.
