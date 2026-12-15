# Actual performance measurements

Build20261215-merit7. Measured Node v24.16.0 wall-clock, not optimizer-throughput extrapolation. Most routines30 iterations; workload10; scalar/curve/distribution/aggregation/cache1000. Full values and actual RSS/heap snapshots: `phase7/performance.json`. Whole-process memory includes profile validation, source data and library initialization; it is not isolated browser memory.

| Routine | Median ms | P95 ms |
|---|---:|---:|
| target-compilation | 1.877334 | 2.310625 |
| evaluation-workload-planning | 7.955542 | 11.890583 |
| scalar-residual | 0.000625 | 0.000917 |
| curve-residual | 0.009666 | 0.022042 |
| distribution-residual | 0.001250 | 0.003875 |
| constraint-evaluation | 0.032584 | 0.052917 |
| profile-validation-alignment-and-merit | 22.226375 | 25.151250 |
| merit-aggregation | 0.000750 | 0.001125 |
| result-serialization | 0.473833 | 0.680834 |
| result-import | 0.388584 | 0.447875 |
| cached-result-lookup | 0.001583 | 0.002125 |

| Optical acquisition | ms | Requested primary attempts | Executed primary attempts |
|---|---:|---:|---:|
| seed7 | 109.475 | 20480 | 20480 |
| refined | 166.573 | 81920 | 81920 |
| reference-budget-262144 | 386.683 | 344064 | 344064 |
| dense-fields | 111.554 | 20480 | 20480 |

Optical times are actual scheduled work and worker/profile assembly; merit arithmetic is benchmarked separately. Primary MC counts exclude LLE aiming/MTF/illumination internal work not exposed by the engine. Full profile validation/alignment is currently a larger arithmetic cost than raw residual calculation; retain provenance safety before introducing validated immutable index caches. Current result serialization size: 32923 bytes. Cache lookup is measured separately; changing only weights/losses reuses optical profiles and acquisitions when their physical task identities match.

Actual first production browser Worker merit RPC, including source validation/alignment/transfer: 72 ms. See browser-evidence for actual requested/executed acquisition, cancellation and cache hits. Worker startup metrics are retained in optical-validation/performance artifacts; they are host-specific and not whole browser overhead. No response-map raster-resolution benchmark is claimed because qualified selected targets are1D/ray-domain rather than2D map objectives.
