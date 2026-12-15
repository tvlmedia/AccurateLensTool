# Qualified optical parameter registry

Stable IDs use `surface:<index>:<kind>` or `group:<user-id>:displacement`. Each definition records surface/group, physical units, baseline/current values, mathematical domain, physical write paths, representation, eligibility and limitations. Numeric prescription metadata is not automatically adjustable.

| Parameter | Units / interpretation | Availability |
|---|---|---|
| radius | signed nonzero mm | Existing nonplanar optical surfaces; planar surfaces use curvature |
| curvature | signed mm^-1;1/R | Optical surfaces; native0 radius denotes a plane |
| center-thickness | positive mm | Existing glass segments |
| airgap | positive mm | Existing nonzero air segments except final image gap |
| optical-radius | positive mm | Explicit circular physical openings only |
| mechanical-radius | positive mm | Imported explicit mechanical edge only; absent housing is not invented |
| stop-radius | positive mm | Existing circular physical stop |
| stop-position | mm from first optical vertex | Existing stop between two airgaps; redistribution preserves total length |
| group-displacement | signed axial mm | User-declared contiguous group with two air boundaries |
| conic | dimensionless | Existing nonzero conic representation only |
| asphere2/4/6… | mm^-1/mm^-3/mm^-5… | Existing supported even-polynomial coefficients only |
| image-plane | positive mm after final optical surface | Sensor gap, explicitly not internal focusing |

Decenter/tilt and unsupported source representations are read-only because the qualified geometry screen is coaxial. Elliptical apertures retain their imported shape; no ineffective circular-radius variable is exposed for them. Object/image-surface shapes, glass, topology and representation creation are not adjustable. A spherical source is not automatically converted to an aspheric surface.

Lens-native M/C/I lengths are converted to physical millimeters using1/10/25.4. Polynomial coefficients follow their physical dimensions. Source stop, element ordering, glass identities, cemented/zero interfaces and supported representation sizes remain fixed. Whole-scope locks also protect axial positions; parameter aliases share physical write protection. Imported mechanical apertures and camera envelopes are distinct from optical clear openings.
