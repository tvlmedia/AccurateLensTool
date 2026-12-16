# Measured engineering performance

Environment v24.16.0, build20261216-engineering10. These are actual current-machine measurements, not projected production/large-scale throughput. Geometry uses actual LLE sag; no new ray tracer.

| Routine | Repetitions | Median ms | P95 ms |
|---|---:|---:|---:|
| actual-LLE-sag | 1000 | 0.000166 | 0.000209 |
| element-reconstruction-thickness-clearance-256 | 10 | 2.015250 | 5.268916 |
| element-reconstruction-thickness-clearance-1024 | 5 | 2.020541 | 2.401083 |
| manufacturing-rule-evaluation | 100 | 0.038541 | 0.055167 |
| mechanical-envelope-evaluation | 100 | 0.001000 | 0.004042 |
| 25-correlated-capable-draws | 100 | 0.116500 | 0.178417 |
| sample-generation-plus-Phase8-geometry | 10 | 22.051791 | 33.826042 |
| conditional-statistics | 100 | 0.028750 | 0.052167 |
| study-serialization | 5 | 15.737583 | 16.714542 |

| Actual3-sample study | Elapsed ms | New optical acquisitions | Exposed primary attempts | Cache hits |
|---|---:|---:|---:|---:|
| firstOrder | 325.855 | 3 | 0 | 0 |
| repeat | 161.646 | 0 | 0 | 3 |
| fast | 452.183 | 3 | 61440 | 0 |
| refined | 607.903 | 3 | 245760 | 0 |

First-order counts0 primary MC attempts because internal LLE traces are not exposed; it is not zero optical work. Fast/Refined character evaluations trace the recorded actual attempts and retain unqualified outcomes. Repeated compatible geometry/optical work uses the existing acquisition cache; no favorable value is inferred from a cache miss.

Full25-sample source runtimes and measured candidates/primary attempts per second are in performance.json, separately from geometry-only routines. The robust experiment records nominal versus small-tolerance nested costs; inner measurement workers are1 and the outer explicit budget reserves nominal+sample work. No large MonteCarlo study is automatically launched for every candidate.

Node peak maxRSS **275328KiB**, including loaded optical modules, source/profiles/history/serialization. Memory snapshots are actual process observations, not isolated incremental browser allocation. Sample/count/budget limits constrain work; no whole-process memory hard cap is claimed. Browser evidence is actual Worker execution and responsive UI operation, not a claimed browser heap peak.

Geometry sampling/assembly compensator work, rejected samples and profile validation are distinct from exposed primary rays. Workload previews are conservative planned task counts; scheduling time is not inferred optical throughput. No unsupported large-scale extrapolation is made.
