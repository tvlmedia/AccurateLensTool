# Bokeh Character metric contract — Phase 3B.2

All fifteen `bokeh.character.*` definitions are version 1.0.0. Existing IDs and definitions are unchanged, including legacy sensor-clipped bokeh measurements. New measurements describe all transmitted ray intersections before sensor clipping; sensor moments and capture fraction are separately retained. They reuse `adapters.sourceState` and the existing `bokeh-core.trace`, including physical surface clipping, finite emitter size, relative emitter/PDF weights and supported transmission.

For positive ray weights w, W=Σw, centroid c=Σwx/W, C=Σw(x−c)(x−c)ᵀ/W and ESS=W²/Σw². Rejected primary attempts remain in the relative optical-power denominator. Streaming weighted Welford second moments are retained; compensated monomials through degree four about the first positive hit are translated to the centroid. This avoids large global-origin subtraction, but cannot eliminate every ill-conditioned/outlier case. Third/fourth moments are not absolute calibrated radiometry.

| Stable suffix | Definition / units | Availability |
|---|---|---|
| `moments` | Centroid mm; covariance mm²; axes 4√λ mm; equivalent diameter 4(det C)^¼ mm; aspect √(λmax/λmin) | Fast |
| `directional` | Radial/tangential projected variance, μ3/μ4, 4σ width, covariance C_rt; width ratio radial/tangent; centroid minus source chief, mm | Fast; center directional components null |
| `anisotropy` | (C_tt−C_rr)/(C_tt+C_rr), bounded [−1,1] | Fast; center null, true zero preserved |
| `orientation` | Major eigenvector angle modulo 180°, [cos2θ,sin2θ], eigenvalue-gap confidence, squared radial/tangential alignment | Null for eigengap ≤.05; confidence is not probability |
| `higher_moments` | Full central tensor through degree 4, directional skew μ3/variance^1.5, kurtosis μ4/variance² and excess−3 | ESS≥8192, refinement required; outlier flags |
| `normalization` | Recorded centroid, one isotropic moment radius, normalized covariance, optical energy divisor and field basis | Fast; degenerate scale null |
| `acceptance` | Accepted/attempted, relative mean optical/sensor contribution, sensor fraction | Proposal dependent; no T-stop or absolute flux claim |
| `radial_profiles` | Direct weighted circular and moment-ellipse radial bins; integrated fractions, area density, containment | Detailed/reference, two ray passes |
| `directional_profiles` | Signed x/y/radial/tangent projected bins at the shared isotropic scale | Detailed; center r/t null |
| `quantiles` | Weighted q05/q25/q50/q75/q95 finite-bin intervals; q95−q05 directional width | Bin midpoints are estimates; bounds retained |
| `energy_curve` | Centroid-centered circular radial CDF; all optical energy including overflow in denominator | Geometric, not diffraction PSF |
| `intensity` | Center rho≤.25; edge .75≤rho≤1; area densities, edge/center, center depression relative to mean interior rho≤1, edge energy fraction | Zero center ratio null; no single-pixel maximum |
| `asymmetry` | (positive-half−negative-half) optical contribution / total about centroid, separately x/y/r/t | Signed; no cat-eye score |
| `contours` | .5/.8/.95 highest-density captured-energy cell regions; ties, multiple loops/holes, area/perimeter/equivalent diameter/hull/solidity/convexity/circularity | Experimental, always unconverged |
| `peaks` | Unsmoothed finite-bin candidate maxima/minima and central-difference density gradient near rho=1 | Experimental, always unconverged; no certified peak count |

Radial direction is the outward optical image-field direction; tangential is +90°. Center direction remains undefined unless `externalAxisDeg` is explicitly supplied. Orientation is axial, so 179° and 1° differ by 2°. An ellipse alone does not establish a cat-eye, and anisotropy alone does not establish perceived photographic swirl. Individual measurements, physical rejection counts, finite-source conditions and optical-versus-sensor differences remain available without a combined score.

Each registry definition includes units, mathematical definition, required family/inputs, normalization, ESS minimum, convergence, quality eligibility, computational cost, validation evidence, limitations and future optimization suitability. No subjective label is a physical metric.
