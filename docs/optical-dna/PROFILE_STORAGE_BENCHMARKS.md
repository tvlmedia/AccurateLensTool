# Profile storage and benchmark

Lossless compact envelope 3.0.0 / `dna-dag/1.0.0`; scientific payload remains 2.0.0 (or historic 1.0.0). `js/optical-dna-maker/storage.js` structurally interns repeated objects/arrays into bottom-up stable node references. Array order, IEEE-double values, units, provenance, source/recipe identity, convergencehistory, quality and every optical array recover unchanged. No precision rounding, optical data deletion or profile scientific reinterpretation. Tagged prescription snapshots preserve special-number semantics; plain JSON follows existing−0→0 behavior.

Strict decode checks exact envelope keys/version/checksum, node shapes, sorted unique object keys, backward-only references, bounds, no cycles, max depth 256/max nodes 2 million and max expanded JSON 512MiB. Scientific payload then passes existing strict identity/plan/measurement/quality/accounting validator. Phase 1/2 JSONimports still accepted; checksum remains original. Optional browsergzip viaCompressionStream/DecompressionStream; absence raises an explicitunsupported error. Headless`serializeProfile(profile,{format:'legacy'})` exports scientific JSON; defaultcompact. `deserializeProfile` accepts allsupported representations; gzip wrapper decoded by caller. Compressed scientific information is not discarded.

Largest duplication: full condition/configuration/snapshot DTOs, repeated convergence/request metadata, task optical-response sidecars and identical per-component raw results. New solver search histories multiply the legacy JSON size; node interning shares identical histories. `data.js` canonicalization/freezing/JSONvalidation visitshared subtrees once; profile validation caches reconstructed context config once per unit. Canonical string/hash semantics unchanged.

## Same preserved Phase 2 Full, current strict codecs

| Measure | Actual |
|---|---:|
| Original / canonicallegacyJSON | 72,955,281 bytes |
| CompactJSON | 19,203,675 bytes |
| Legacygzip | 4,398,464 bytes |
| Compactgzip | 3,315,007 bytes |
| Legacyexport | 2.794 s |
| Compactexport | 3.189 s |
| Legacyimport | 2.245 s |
| Compactimport | 1.487 s |
| Standalonevalidation | 1.875 s |
| Mainprocess high-water RSS | 2717.5MiB |

Same scientific canonicalJSON and profileHash verifiedequal. Compact export alone is not always faster than optimized legacy export because structural interning costs time; importandstorage improve. Historical Phase 2 strict export/validation≈28 s is an earlier implementation/machine-run observation, **not** a controlled paired benchmark with these timings.

## Newly generated profiles (more diagnostics)

| Profile | Scientific JSON bytes | Compact bytes | Gzip bytes | Export | Import | Validation |
|---|---:|---:|---:|---:|---:|---:|
| quick | 1,763,092 | 308,081 | 58,214 | 0.036 s | 0.033 s | 0.029 s |
| full | 148,634,984 | 22,503,304 | 4,002,567 | 3.501 s | 3.487 s | 1.494 s |

Node evaluation/export benchmark high-water RSS reached 2235.5 MiB in the retained final run (earlier repeated runs reached about 4 GB). This is cumulative **main process** high water including historical profile, new profile, decoded copy, canonical strings and change ledger; worker heaps excluded. It is not a measured total process-tree/browserpeak and not a promise of low-memory operation. The new legacyDTO is 148.6MB because it retains extensive aiming/convergencediagnostics; compact is 22.5MB, gzip 4.0MB. Full profile operations still require substantial transient memory. BrowserFull was actuallygenerated/exported, browser RSS remainsunmeasured. Streaming content hashing/export, incremental normalization and process-tree memory profiling remain recommended before Reference-sized productionworkloads. No memoryimprovementclaim is made from file size alone.
