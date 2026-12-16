# Measured family performance and memory

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

Actual one-process Node management benchmark:12 fixture members reference one immutable actual Helios numerical profile. No optical tracing was executed in these management timings. Machine/runtime noise and concurrent load affect timings; these are observations, not throughput guarantees.

| Operation | Measured ms |
|---|---:|
|emptyFamilyCreationMs|0.298|
|masterRevisionMs|1.472|
|twelveMemberAndTargetCreationMs|101.525|
|twelveSerialRecordedProfileEvaluationsMs|577.795|
|dependencyTracking12Ms|0.465|
|familyConsistencyColdMs|0.847|
|familyConsistencyWarmMs|0.420|
|pairwiseCachedMs|14.585|
|completeSerializationMs|123.576|
|compactSerializationMs|84.130|
|completeImportMs|91.366|
|compactImportMissingDependenciesMs|23.323|
|recordedVisualPreparationMs|2.229|
|queueConfigurationMs|0.668|
|twoSerialSpectralMeasurementsMs|52.895|
|twoConcurrentSpectralMeasurementsMs|32.057|

[Raw memory/cache/count/timing record](phase12/performance.json). Complete export 567295bytes; compact 141850bytes. One stored geometric profile for12 members. RSS before 65601536bytes and after 306102272bytes; heap used before 10697816 and after 66852728bytes. These are whole Node process snapshots, not isolated retained-project sizes or peak browser memory.

Actual queue validation reaches2 simultaneous jobs with individualworker1. Its F-number subset uses deterministic first-order evaluation, so root-ray counters can be0 despite nonzero optical calculation cost. Do not interpret that as zero computational work or an expensive full-family tracing throughput benchmark. Independent queue runtime/counters are recorded alongside serial recorded-profile evaluation timings; these are different workloads, not a claimed speedup.

Native comparison cache has bounded24 entries; geometric merit cache16, acquisition cache6, shared raw assets content addressed. Read-only chart windows are bounded (8 charts ×2 series/member),16 members maximum per visualization request; matrix DOM pages100 cells. Browser pagination timing is in [browser evidence](phase12/browser-evidence.json). Optical acquisition plans and shared coating root budgets are reported separately from metadata costs. Benchmark `node scripts/lens-family/benchmark.cjs`; browser benchmark `node scripts/lens-family/browser-e2e.cjs` against a running server. No unsupported large-family optimization extrapolation.

Separate fresh spectral measurements:2 sequential and2 concurrent existing async evaluators, mono550nm,256 roots, selected11:9 path. 2048 actual root attempts total; no cache. Concurrency is cooperative in one Node process, not a claim of two-core speedup. Timings are separately labeled in the table.
