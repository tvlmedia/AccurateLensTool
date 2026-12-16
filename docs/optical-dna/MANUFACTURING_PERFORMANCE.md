# Measured engineering performance

Environment v24.16.0, build20261216-engineering10. These are actual current-machine measurements, not projected production/large-scale throughput. Geometry uses actual LLE sag; no new ray tracer.

| Routine | Repetitions | Median ms | P95 ms |
|---|---:|---:|---:|
| actual-LLE-sag | 1000 | 0.000166 | 0.000209 |
| element-reconstruction-thickness-clearance-256 | 10 | 2.343458 | 5.177375 |
| element-reconstruction-thickness-clearance-1024 | 5 | 2.522958 | 2.927708 |
| manufacturing-rule-evaluation | 100 | 0.041125 | 0.055334 |
| mechanical-envelope-evaluation | 100 | 0.001083 | 0.004041 |
| 25-correlated-capable-draws | 100 | 0.121833 | 0.177500 |
| sample-generation-plus-Phase8-geometry | 10 | 22.312750 | 27.606542 |
| conditional-statistics | 100 | 0.031084 | 0.049583 |
| study-serialization | 5 | 15.797042 | 17.203167 |

| Actual3-sample study | Elapsed ms | New optical acquisitions | Exposed primary attempts | Cache hits |
|---|---:|---:|---:|---:|
| firstOrder | 326.164 | 3 | 0 | 0 |
| repeat | 161.533 | 0 | 0 | 3 |
| fast | 452.973 | 3 | 61440 | 0 |
| refined | 604.552 | 3 | 245760 | 0 |

First-order counts0 primary MC attempts because internal LLE traces are not exposed; it is not zero optical work. Fast/Refined character evaluations trace the recorded actual attempts and retain unqualified outcomes. Repeated compatible geometry/optical work uses the existing acquisition cache; no favorable value is inferred from a cache miss.

Full25-sample source runtimes and measured candidates/primary attempts per second are in performance.json, separately from geometry-only routines. The robust experiment records nominal versus small-tolerance nested costs; inner measurement workers are1 and the outer explicit budget reserves nominal+sample work. No large MonteCarlo study is automatically launched for every candidate.

Node peak maxRSS **283744KiB**, including loaded optical modules, source/profiles/history/serialization. Memory snapshots are actual process observations, not isolated incremental browser allocation. Sample/count/budget limits constrain work; no whole-process memory hard cap is claimed. Browser evidence is actual Worker execution and responsive UI operation, not a claimed browser heap peak.

Geometry sampling/assembly compensator work, rejected samples and profile validation are distinct from exposed primary rays. Workload previews are conservative planned task counts; scheduling time is not inferred optical throughput. No unsupported large-scale extrapolation is made.
