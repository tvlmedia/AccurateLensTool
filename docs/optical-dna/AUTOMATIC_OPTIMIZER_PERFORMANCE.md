# Measured automatic optimizer performance

Environment v24.16.0; build20261215-auto9. These are actual wall-clock measurements, not projected optimizer throughput. Full data:phase9/performance.json. Source optical code is unchanged.

| Routine | Repetitions | Median ms | P95 ms |
|---|---:|---:|---:|
| decode-physical-coordinates | 1000 | 0.001209 | 0.002000 |
| geometry-cached-candidate-generation | 20 | 3.270666 | 10.592083 |
| geometry-screen-direct | 20 | 2.631959 | 3.171458 |
| first-order-screen | 20 | 0.002417 | 0.176917 |
| existing-bounded-focus-compensator | 5 | 20.092333 | 70.445417 |
| search-poll-overhead | 1000 | 0.004292 | 0.006167 |
| acceptance-overhead | 1000 | 0.000167 | 0.000250 |
| checkpoint-portable-serialization | 5 | 485.831208 | 511.222083 |
| checkpoint-semantic-resume-validation | 5 | 475.216125 | 480.063167 |

| Actual run | Candidate workers | New optical acquisitions | Acquisitions/s | Primary attempts/s |
|---|---:|---:|---:|---:|
| helios-coordinate | 1 | 36 | 3.076 | 95886.5 |
| helios-pattern | 1 | 60 | 2.108 | 56688.4 |
| omit-85-coordinate | 2 | 31 | 0.972 | 127930.9 |
| omit-85-pattern | 2 | 43 | 0.944 | 111189.6 |
| omit-35-coordinate | 2 | 23 | 1.900 | 282829.8 |

Full run throughput includes actual candidate generation, screening, profile validation/history hashing, refinement and verification. Individual Fast/Refined/Reference optical/total timings are separately retained for every acquired candidate. Refined comparisons do not substitute for independent verification. Cache repeat executes **0** new primary attempts and **0** new acquisitions. Cache lookup/validation is not zero CPU cost.

Measured checkpoint size 4491825 UTF8 bytes. Node process peak maxRSS **1290784KiB**, including loaded optical modules, multiple scientific profiles, histories, hashing/serialization and benchmark copies. This is not incremental search-only allocation. Process.memoryUsage snapshots are retained. The declared512MiB policy limits estimated concurrent acquisition buffers, not process RSS; larger total process memory is explicitly possible. No claimed hard browser heap cap exists. Browser requestAnimationFrame/heap observations are separately recorded, without equating page memory to whole-browser peak.

Parameter decoding/search polling are measured separately from ray tracing. Geometry direct screening and inexpensive first-order rejection are separate routines. The existing bounded focus solver is measured on an actually shifted physical image plane; Phase9 integration also runs an explicitly focus/F2-compensated optical search in tests. The main recovery example uses declared recipe refocus/iris rather than introducing a new solver. Existing Phase8 solver is unchanged and remains bounded/validated. No unsupported large-scale extrapolation or universal algorithm throughput claim is made.
