# Measured spectral and flare performance

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

| Actual operation | Iterations / roots | Wall ms |
| --- | --- | --- |
| Original catalog/approximate dispersion evaluation | 10000 | 1.295458 |
| Fresnel unpolarized + S/P | 10000 | 0.93375 |
| Explicit Beer-Lambert absorption | 10000 | 0.210709 |
| Synthetic coating evaluate | 10000 | 1.962708 |
| Ghost path enumeration | 1000 | 13.9965 |
| Spectral integration | 10000 | 2.528542 |
| Primary only | 2048 | 50.226667 |
| Selected double path | 2048 | 59.060583 |
| Two path flare | 2048 | 55.047667 |
| All45 paths | 2048 | 221.21904 |
| Exact configuration cache | see evidence | 66.71725 |
| Three-source sweep including worker startup | 6144 | 152.11679 |
| Three-source sweep including worker startup | 6144 | 212.84742 |
| Actual two-parameter coating search | 270336 | see evidence |

Nodev24.16.0,darwin/arm64. Figures are actual local wall clocks, not a scalable throughput forecast. The selected-vs-all-pair rows separate primary cost from reflected traversal/map cost. Exact cache hits execute zero new roots; map copies/hashing still cost time. One-worker and two-worker sweeps include startup, and two workers can be slower at this size. No nested ray-worker fanout is introduced.

Process memory: maximum recorded heap snapshot 61.24575MiB; RSS 196.67188MiB. These include retained profiles/V8 allocator effects, not isolated module allocation. Preflight map estimates and actual compact JSON byte counts are recorded separately.512MB estimated raster cap, per-scene root/interaction/runtime budgets and64 sweep-frame cap bound release workloads.

Configuration cache is bounded to8 complete error-free entries and keys original prescription plus full configuration/engine versions. Coating changes invalidate all scientifically dependent path weights; geometry-only partial cache reuse is not claimed. Source sweeps reuse cached identical scenes in one-worker mode; two-worker cold evaluations are separate isolated contexts. Display exposure never calls the tracer.

[performance.json](phase11/performance.json). Browser workload and native image parity: [browser-evidence.json](phase11/browser-evidence.json), [browser-parity.json](phase11/browser-parity.json).
