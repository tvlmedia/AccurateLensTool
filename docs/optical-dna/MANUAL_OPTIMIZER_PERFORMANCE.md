# Actual performance

Build20261215-manual8; Node v24.16.0. Actual wall-clock measurements, not optimizer-throughput extrapolation. Most routines20 iterations; parameter/coordinate routines1000; import/compensator5. Source data and complete timings:phase8/performance.json.

| Routine | Median ms | P95 ms |
|---|---:|---:|
| parameter-transform | 0.079459 | 0.083541 |
| candidate-generation-cached-screen | 3.168958 | 7.069458 |
| geometry-screen-direct | 0.636917 | 1.035625 |
| first-order-native | 0.349791 | 0.842750 |
| normalized-parameter-roundtrip | 0.000208 | 0.000333 |
| bounded-focus-compensator | 19.289708 | 63.467000 |
| session-external-serialization | 87.803125 | 92.281042 |
| session-import-validation | 81.092625 | 82.702375 |

| Actual85mm study | Points | Elapsed ms |
|---|---:|---:|
| 85mm sensitivity | 17 | 8147.921 |
| 85mm sweep | 5 | 2982.818 |
| 85mm grid | 9 | 5336.159 |

Fast/refined/repeat evaluation totals, optical scheduling time, exact requested/executed primary attempts and cache reuse are retained separately in performance.json. The repeat executes0 new primary attempts. Geometry/first-order costs are separate; full profile validation, immutable history cloning/hashing and serialization are current overheads. The portable85 session is larger because it embeds deduplicated actual profiles; dependency-only export is smaller.

Candidate concurrency is explicitly1or2 with one measurement worker each. Actual sequential/parallel numerical determinism is tested; finite grid elapsed time is measured, not inferred peak throughput. Process memory before/after and process.resourceUsage maxRSS(KiB) report actual Node memory including source/profile/code; snapshots are not isolated browser allocation. Browser real Worker evaluation/transfer is separately recorded in browser-evidence; layout/landscape interaction does not retrace optics.

No precise cross-prescription runtime estimate or automatic search throughput is claimed. Compensator trial counts and requested primary budgets exclude internal LLE work not exposed by the engine; logs distinguish these scopes.
