# Practical readiness and performance

Fast Character avoids profiles and all 2D maps: one streaming physical trace pass for each independent refinement budget, shared by its seven metrics. Detailed/Reference add a deterministic replay to accumulate profiles after the measured centroid/scale are known; primary work is2N per independent budget. Optional maps use that same replay. Requested attempts are different from accepted/ESS and from previously cached samples. Aiming/setup and unexposed internal LLE traces are not called primary Monte Carlo attempts. No optimizer throughput is inferred from these measurements.

| Recipe | elapsed ms | executed attempts | compact bytes | gzip bytes | valid / unconverged / insufficient / undefined |
|---|---:|---:|---:|---:|---|
| character-fast | 341.22 | 245760 | 383069 | 69716 | 23 / 39 / 17 / 5 |
| character-detailed | 3497.39 | 5898240 | 4103293 | 892058 | 235 / 178 / 36 / 19 |
| character-reference | 12375.57 | 16515072 | 9658035 | 1607082 | 60 / 24 / 0 / 6 |


Fast and Detailed rows are the complete supplied presets. Reference is an explicitly reduced representative recipe: F2,background,center/corner,seeds7/42/123, three refinements65536/262144/1048576,512 profile bins,128² retained maps. It is not the full Cartesian preset or an OMIT Master. Full serialized recipe and quality counts are included in [benchmarks.json](phase3b2/benchmarks.json). Serialization and strict validation times, worker counts and memory snapshots are retained there. Profile size includes provenance/refinement arrays and retained maps; gzip is lossless, not value rounding.

Whole-study sampled peak RSS was1276.6MiB; OS process peak was1326.9MiB. This includes many retained study cases, serialization/roundtrip comparisons and recipe worker heaps. It is **not per map**, a browser RSS measurement or a bounded optimizer evaluation allowance. Fast code retains streaming accumulators, not all rays; the evidence-generation process deliberately retains many result arrays.

Per-capture `runtime.traceMs` and `descriptorMs` separate measured trace calls from accumulation/profile finish; their sum excludes some setup/yields. `synthetic-study` isolates moment/profile, contour and conservative-map comparison timings. Synthetic 1000 profile comparisons are measured separately. Cross-focal records include isolated B/C solver elapsed time, every executed evaluation and independent verification work. Timings are local single-run observations with instrumentation and concurrent browser activity, not portable latency guarantees or optimizer throughput claims.

| Use | Ready now | Required restrictions |
|---|---|---|
| Phase3C characterization UI | Yes, for next approved phase | Preserve per-descriptor flags, foreground/background, physical versus normalized conditions and explicit unsupported contours |
| Fast future optimization primitives | Conditional | Use qualified direct moments/anisotropy/acceptance at an adequate measured budget; low-budget presets remain screening measurements, not guaranteed objective values |
| Refined character matching primitives | Conditional | Explicit normalization, profile/energy criteria, independent seeds and bin checks; preserve clipping/loss and source convention |
| Phase4 comparison infrastructure | Foundation available | No combined match score/merit weights yet; resolve task-specific tolerances and missing/unconverged treatment first |
| Contour/peak/intensity targets | Not generally ready | Contours/peaks unqualified; intensity lacks ensemble convergence in this study; no subjective bright-rim classification |
| Automatic optical optimization | Not implemented | Requires separate approval, valid geometry constraints and a validated objective strategy |

No artistic weighting, character merit function, Lens Family Manager, flare model, full3C dashboard, user-facing DNA Comparator or automatic prescription optimization is included. Scaling fixtures are validation only. Stop after3B.2 and await approval.
