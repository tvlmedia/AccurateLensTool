# Bounded coating experiments

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

The existing Phase9 Coordinate and Adaptive Pattern poll kernels are reused with one to four independent grouped synthetic reflectivity coordinates. Parameters have explicit R bounds within[0,.2], initial values, surface groups and locks. Each coordinate derives T=1-R, A=0 under the declared constant reciprocal power model. There is no layer/material discovery or per-wavelength unconstrained fitting. Geometry is fixed and its identity exported.

Actual Helios experiment: selected11:9 ghost target40% of baseline, all other external surfaces synthetic R=.02, surfaces9 and11 adjustable .002–.04. Minimum primary is95% of baseline. Each objective must pass its own numerical gate before comparison; missing/unqualified data cannot win. Original geometric/manufacturing source qualifications are not upgraded.

| Measurement | Baseline | Selected |
| --- | --- | --- |
| R surface9 | 0.02 | 0.0124 |
| R surface11 | 0.02 | 0.0124 |
| Primary reference-disk fraction | 0.20004401 | 0.20315876 |
| Selected ghost sensor power | 0.000076848907 | 0.000030000679 |
| Character Merit extension | 0.36 | 0.000092443593 |

Both coordinate and pattern examples reached the same selected vector in the finite20-evaluation budget. Actual recorded cost is270336 root attempts including verification;18 search measurements. Independent paired verification uses seed113 and4096 roots/λ rather than seed42/2048. Verification baseline/selected merit=0.36124676 / 0.000084815139; primary remains above the constraint. ImprovementVerified=true. No global optimum or manufacturable coating claim.

[helios-coating-coordinate.json](phase11/helios-coating-coordinate.json), [helios-coating-pattern.json](phase11/helios-coating-pattern.json).
