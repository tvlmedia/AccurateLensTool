# Bokeh accumulation validation

Reproduce: `node scripts/optical-dna-response/check.cjs`; numerical study: `node scripts/optical-dna-response/study.cjs`. Raw evidence: `phase3b1/synthetic.json`, `raster.json`, `sampling.json`, `capture-work.json`, retained maps and full test log.

Eleven deterministic polar-quadrature distributions are used: uniform disk, ellipse, rotated ellipse, nearly circular ellipse, annulus, bright rim, centre bright, asymmetric support, separated multiple peaks, nonuniform weighted disk and sparse samples. Additional sensor-truncated and numerically truncated tests are distinct. Quadrature uses equal-area radial bins and uniform angles (32768 samples in the main synthetic study); mathematical validation is not physical lens validation.

Independent expectations: unit disk covariance diag(1/4,1/4); ellipse semi-axes(1.6,1) covariance diag(.64,.25); annulus r∈[.6,1] variance .34 per axis; disk weight r² gives variance1/3; weight1−r² gives variance1/6; disk weight1+.8x gives centroid x=.2. Radial quadrature introduces O(radialBins⁻²) error in nonconstant weights; tests bound that error explicitly. Disk encircled fraction is min(1,r²), annulus is clamp((r²−.36)/.64,0,1). Direct weighted Welford moments and raster moments are computed separately. Major/minor moment diameters are 4√eigenvalue, equivalent diameter 4(det covariance)^(1/4); these are not contours.

Both kernels conserve the supported contribution. Maximum measured relative synthetic conservation residual: **6.661e-16**. Production accounting records total accepted = numerical inside + numerical outside and total accepted = sensor inside + sensor outside, plus the sensor/numerical intersection. No loss is renormalized away. The checked floating-point bound is 128·epsilon·max(1,attempts)·total contribution; it is conservative accumulation-error allowance, not a sampling confidence interval. Actual residuals are much smaller. Cell arrays and stored totals/moments are revalidated on import. Recomputed transcendental moment components allow 128·epsilon absolute/relative roundoff for JS-engine portability; browser atan2 differed by about7.1e−15 degrees. This is not a relaxed optical convergence tolerance.

Nearest-cell versus bilinear, ellipse at128²:

| Kernel | Centroid max error mm | Covariance max error mm² | Aspect error | Measured accumulation + summary ms |
| --- | --- | --- | --- | --- |
| nearest | 4.247e-16 | 1.623e-4 | 3.106e-4 | 2.698 |
| bilinear | 4.002e-16 | 3.677e-4 | 7.177e-4 | 3.539 |

Bilinear has excellent interior centroid preservation but higher covariance error for this smooth quadrature case due to its tent spread. Nearest-cell was selected as the transparent unsmoothed default, not because it always minimizes every error. Both remain available with method/version metadata.

For nearest-cell every represented location moves by at most δ=half cell diagonal. The weighted centroid error is at mostδ; a conservative second-moment perturbation bound is2Rδ+δ² for support radiusR about the direct centroid. Bilinear has the interior covariance addition described in the foundation document. Errors are numerical detector errors; optical intersections remain untouched.

Tests also exercise exact per-intersection invariance across changed bounds/kernels, source/stop/sensor-plane preservation, deterministic repeat arrays, cancellation, support replay accounting, explicit budget/memory rejection, bare-interface weighted energy, invalid geometry, corrupt map rejection, omitted-map retention and compact/profile-extension round trips. Sparse and empty cases do not become valid merely because an array can be allocated.
