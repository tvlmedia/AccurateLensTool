# Measured image-pipeline performance

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Measured one-process synthetic benchmark, not actual lens measurements. Large fixture2048×2048 mono float TIFF (4,194,304pixels). The table includes actual decode/SHA, linear processing, extraction, comparison and persistence wall times; optical tracing is separate in the simulation round-trip.

| Operation | Measured ms |
|---|---:|
|largeFloatTIFFDecodeAndSHA256Ms|43.360|
|largeLinearBufferProcessingMs|193.462|
|largeIlluminationExtractionMs|16.691|
|bokehDetectionMs|1.975|
|bokehDescriptorsAndResponseMapMs|51.713|
|ghostDetectionAndExtractionMs|46.746|
|slantedEdgeSFRMs|2.668|
|distortionFitMs|0.631|
|physicalProfileGenerationMs|67.861|
|profileSerializationMs|12.334|
|profileImportMs|10.449|
|projectSerializationMs|13.920|
|structuredSimulationComparisonMs|0.498|

[Raw process counts/memory](phase13/performance.json): input16777350bytes, decodedFloat3216777216bytes, linear/mask working buffers25165824bytes. RSS before64978944 / after267239424bytes; these are whole-process snapshots, not peak memory or32Mpixel extrapolation. Original buffers are external to profiles; bounded ROI maps and a thumbnail are transferred/retained separately.

Actual Chrome small-workload pipeline: two identical256×192 analytic images, native production workers. Two-worker cold startup192.800ms; sequential two-image pipeline517.100ms; two independent workers270.100ms. Exact profile parity was verified. These measurements do not establish a general parallel speedup or large-image throughput. [Raw browser timings/heap counters](phase13/browser-performance.json).

Chrome memory counters report main-renderer JS heap only. Worker/whole-browser peak RSS is not claimed. Decode limits, chunked processing, detector/ROI/map/region limits and cancellation protect allocation and UI responsiveness. Long synchronous codec/descriptor segments settle at safe boundaries; cancellation does not guarantee preemption of an arbitrary external model callback.

Reproduce `node scripts/physical-validation/benchmark.cjs`; with a local server/Chrome/Playwright, run browser-performance.cjs. Calibration counters/timing are recorded in comparison-validation.json. No guessed production-lab throughput or memory estimate is presented as measured.
