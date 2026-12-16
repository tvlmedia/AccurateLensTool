# Spectral and flare comparison protocols

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

F1 uses identical physical source direction and geometry. F2 uses equivalent normalized sensor coordinates through existing LLE real-chief RI aiming; angular directions are derived and stop/image residuals rechecked. F2 mapping metadata binds prescription hash and actual direction, so a stale field tag cannot excuse a different source. Unclipped chief mapping does not establish physical Mini LF coverage. F3 requires identical finite source geometry, including distance, extent, angle and power. No protocol is silently substituted.

Comparisons gate wavelength grid/measures, SPD, detector/WB, sensor, reflection model, mechanics, ray budget/seed, source conventions and common incident reference radius. Physical-stop-equivalent paraxial F numbers must agree within2%; otherwise an explicit aperture-conditioned study is required. Primary/ghost absolute energy is never unit-normalized away. Maps compare normalized shape with conservative cell overlap, separately from absolute energy. Spatial differences require spatial qualification. compareSweeps preserves explicit frame indices, per-frame protocol gates and unmatched frames; no missing trajectory is interpolated. relativeThroughput reports center-normalized sensor/reference-disk throughput with geometric and spectral factors separately; it is not calibrated cosine-weighted image irradiance or camera color shading.

Identical ordered refractive-medium/stop topology allows indexed pair matching. Different topology returns unmatched path lists and aggregate comparison; no surface-number analogy is invented. Even equal topology does not establish real measured element ancestry.

Helios/85/35 F2 at sensor point[0,.8] gives angles about9.876°,6.849°,16.220° respectively. Source-angle equality and image-field equality are distinct experiments. Current 35 clipping/corner limits survive either protocol.

Scoped Analysis.compare/target/evaluateTarget extends Comparator/Targets/Character Merit without changing legacy serializations. Hierarchical weights, loss/boundary semantics and required-completeness aggregation reuse existing Character Merit functions. Missing objectives leave merit null on the fixed denominator; provisional T/scatter cannot improve ranking. Fixed-geometry coating search additionally enforces an explicit positive minimum primary throughput. Geometric Optical DNA and manufacturing qualification remain separate unchanged requirements.
