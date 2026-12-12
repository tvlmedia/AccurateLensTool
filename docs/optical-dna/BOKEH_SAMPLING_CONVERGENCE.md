# Bokeh sampling convergence

Study conditions: original preserved Helios snapshot, Mini LF36.70×25.54mm, nominalF2 with locked original physical apertures, focus800mm, source10000mm, point emitter diameter0mm, 587.5618nm, transmission none. Source-plane position and sensor-plane focus stay fixed. Deterministic shifted-Halton seeds7/42/123 are all retained; these are deterministic shifts, not claimed independent IID samples. Primary attempt budgets4096/16384/65536/262144; centre/corner additionally1048576 because the native128² map had not stabilized. Every condition has fixed pilot-derived physical bounds across budgets. Uncertainty is the observed between-seed range, not a confidence interval.

Corner, seed42:

| Attempted | Optically accepted | Direct moment-equivalent diameter mm | Sensor-contained diameter mm | TV vs previous on32² grid |
| --- | --- | --- | --- | --- |
| 4096 | 705 | 1.214249 | 0.492673 | not compared |
| 16384 | 2852 | 1.218044 | 0.498746 | 0.194285 |
| 65536 | 11427 | 1.218160 | 0.496142 | 0.077339 |
| 262144 | 45707 | 1.218128 | 0.496231 | 0.031582 |
| 1048576 | 182836 | 1.218132 | 0.496176 | 0.008456 |

A stable moment diameter does not establish a stable spatial distribution. At1048576 attempts, seed42 native128² TV changes are 0.033971 at centre and 0.062903 at corner. Both remain unconverged under the study's3% TV target. Explicitly area-coarsened32² maps pass this target at that budget for both fields and all three seeds. The saved32-qualified maps are **32² maps**, not finer maps falsely qualified from a coarse comparison.

## Declared study error budget

These are interpretable study targets, not universal optical thresholds: per-attempt energy relative change≤1%; centroid change≤.002mm; max covariance component change≤.001mm²; aspect absolute change≤.01; defined axial orientation change≤.2°; max EE fraction change≤.01; unit-energy map TV≤.03 at the map's own resolution; final optical effective samples≥4096. Raster centroid allowance is quarter maximum pitch and covariance allowance maximum pitch², with measured errors retained separately. TV bounds the change in probability assigned to any event on that declared cell grid. A3% target is a chosen error budget, not evidence that a future contour or rim metric tolerates3%.

Encircled energy fractions retain the total physical contribution as denominator when available; the returned numerical capture fraction makes truncation explicit rather than rescaling it to100%. It uses common physical radii and current direct centroid when comparing maps; cell-centre discretization has radial uncertainty up to half a cell diagonal. Undefined orientation on both nearly isotropic maps is recorded as undefined, not angle zero. A defined/undefined mismatch cannot pass the angle gate. Finite accepted counts do not guarantee convergence. Single captures always start unconverged/insufficient; native map TV, numerical support and direct/raster agreement must be checked before promotion. Sensor maps require their own qualification.

Practical guidance from these cases:4096/16384 are diagnostic attempts, often too few accepted rays for maps;65536 is useful for preliminary direct moments but not a reference intensity map;262144 with128² provides inspectable distributions with explicit map-noise flags;1048576 with32² passed the declared coarse-map criteria. Native128² would require more refinement or a differently declared spatial measurement scale; this API's current explicit per-pass ceiling is1048576, so higher-budget capability remains future work rather than silently increasing it. No advanced-descriptor minimum is certified.

See `seed-spread.json`, `qualification.json` and `sampling.json` for every value and failure flag. Physical pupil acceptance is distinct from effective weighted samples and from sensor capture. Zero numerical loss in these tested rays is not a proof of complete continuous response support.
