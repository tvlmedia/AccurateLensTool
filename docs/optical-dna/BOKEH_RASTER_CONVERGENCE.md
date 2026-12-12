# Bokeh raster convergence

The same262144-attempt physical sample set is reused for every raster/kernel in each field. Intersections are retained temporarily **only in this explicitly instrumented debug study**, not in production profiles. Bounds and ray weights remain fixed. Resolutions32/64/128/256/512 are evaluated independently of sampling budgets. A512² map is a numerical comparison reference, not a claimed physical truth or a sampling-converged response.

Conservative resampling integrates exact source/destination cell overlap assuming uniform contribution within each original cell. The full common physical support is retained and overlap fractions are reported. This preserves mass but cannot recover subcell information. Different dimensions are never compared using raw pixel differences. The raster study uses a **47² nonaligned comparison grid**: an aligned32² grid would aggregate nested histogram bins identically and hide within-bin raster differences. Sampling comparisons separately state their grid size.

Corner, nearest cell:

| Raster | Centroid error mm | Max covariance error mm² | TV vs512² on47² grid | Direct moment ms | Raster moment ms |
| --- | --- | --- | --- | --- | --- |
| 32² | 5.837e-5 | 4.394e-4 | 0.067982 | 0.696 | 0.008 |
| 64² | 1.677e-5 | 4.686e-5 | 0.031486 | 0.696 | 0.024 |
| 128² | 6.545e-6 | 2.304e-5 | 0.015683 | 0.696 | 0.103 |
| 256² | 1.783e-5 | 5.691e-6 | 0.010125 | 0.696 | 0.400 |
| 512² | 7.041e-6 | 3.747e-6 | 0.000000 | 0.696 | 2.243 |

Moment errors generally decrease with finer pitch, but individual finite-sample centroid errors need not be monotone. Finer grids can show more sampling noise at fixed ray count. Bilinear comparison results remain separate because its kernel changes the numerical covariance. EE is cell-centre integration with an explicit half-cell radial error scale.

Two Float64 detectors require16·width·height bytes (128²:262144bytes;512²:4194304bytes), before returned arrays, moments, engine and codec copies. The API checks a64·width·height allocation allowance against an explicit limit; it does not pretend this is a hard process RSS cap. A memory-limited response returns a missing result with an explicit reason rather than reducing resolution or sampling silently.
