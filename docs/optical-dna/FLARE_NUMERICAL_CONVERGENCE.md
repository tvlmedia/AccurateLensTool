# Actual numerical convergence

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Study: original Helios copy, selected pairs11:9,7:3,2:1; source angles0°,20°,40°;256/1024/4096 roots per wavelength; seeds42/113;32²/64² maps; three representative wavelengths; common30mm axial reference radius. Strong/broad, weak, near-axis/concentrated and off-axis/sensor-clipped contributions are retained. The complete45-pair study also exposes unsupported traversal branches.

4096-root seed42 compared with4096-root seed113, same32² map:

| Angle ° | Relative energy Δ | Centroid Δ mm | Size relative Δ | Map TV32 | Energy gate | Spatial gate |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0.00013767791 | 0.029753717 | 0.0036359052 | 0.068111206 | qualified-model-estimate | qualified-model-estimate |
| 20 | 0.0080998843 | 0.40017388 | 0.0021054413 | 0.25270074 | unqualified | unqualified |
| 40 | 0.029817061 | 0.4116055 | 0.012836303 | 0.68051334 | unqualified | unqualified |

These are finite numerical references, not physical ground truth. On-axis selected aggregate is stable; off-axis spatial differences remain substantial and descriptors unqualified. Zero/weak path observations do not prove absence. Per-wave and aggregate root ESS preserve common-root correlations across wavelengths/branches; individual scalar/spatial gates remain separate. Raw map total contribution and sensor loss are never renormalized for qualification.

Energy gate: complete, positive signal, ESS≥32, prefix relative energy difference≤.08, no affected unresolved errors. Spatial gate additionally uses centroid≤.1mm, size relative≤.15, coarse conservative map TV≤.15 and no numerical crop. Thresholds are explicit experimental tolerances, not universal accuracy guarantees. Orientation/peaks/contours are not independently certified. A prefix is not an independent seed; both forms of evidence are retained.

[convergence.json](phase11/convergence.json), [numerical-comparisons.json](phase11/numerical-comparisons.json). Responses at64² and32² retain actual support; map-TV checks use a common32² comparison grid rather than claiming subcell convergence.
