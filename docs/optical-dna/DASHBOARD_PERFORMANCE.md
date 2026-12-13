# Dashboard performance — measured Phase 3C results

Measurements use actual recorded profiles and the existing scientific validators. No portable throughput or optimizer claim is inferred. Commands: `node scripts/optical-dna-dashboard/benchmark.cjs`; browser diagnostics are exported through the dashboard after actual interaction.

## Node preparation / serialization

| Input | Measurements | Strict load ms | Index ms | Filter ms | Response preparation ms | Full profile export ms |
|---|---:|---:|---:|---:|---:|---:|
| browser-quick.json.gz | 101 | 48.03 | 0.43 | 0.22 | 0.00 | 35.54 |
| character-reference.json.gz | 90 | 701.30 | 0.25 | 0.31 | 1.07 | 828.16 |
| helios-dashboard.json.gz | 2070 | 1297.55 | 3.07 | 0.26 | 2.98 | 1474.51 |


The production preparation case requests4 charts/3 series per chart. The2070-measurement overview prepares28 scalar sample points initially, not every intensity/profile chart. Curves are series-windowed before constructing/transferring points. Native retained rasters are decoded/transferred on demand;50-record tables and bounded8-entry/50000-point caches limit ordinary interaction work. Scientific profiles are not repeatedly deserialized during filters/navigation.

Node whole sequential benchmark peak RSS: **1574.7MiB**. This includes three profile parses, retained scientific/derived data, validation/serialization buffers and garbage from prior cases. It is not per response map, an isolated UI allocation or browser RSS. The full-view development baseline is retained separately in `node-performance-full-view-baseline.json`; it deliberately requests all chart data and is not the final default UI path. The current scientific serializer/strict validation can still allocate substantial transient memory for large payloads; this phase did not refactor optical storage/engine internals.

## Actual browser session

- Initial2070-measurement Helios import/index/render: **10428.6ms**, including gzip read, strict validation, worker startup when applicable and initial DOM view. Large profile validation runs in a worker; controls/status remain in the main UI.
- Recorded section/filter DOM update times in the final windowed session: **7.8–42.2ms**. These include query/transfer and SVG/table DOM creation, not a calibrated GPU-paint benchmark.
- Recorded response selection/preparation/display update: **12.6ms** for a64² retained map.
- Main JavaScript isolate heap snapshot: **35.9MiB**, scope exactly as reported by Chromium. It excludes coordinator/render workers, native image buffers and whole-browser RSS. It must not be interpreted as total dashboard memory.

[Current browser diagnostics](phase3c/browser-performance.json), [Node cases](phase3c/node-performance.json) and [full-view browser baseline](phase3c/browser-performance-full-view-baseline.json) retain the underlying values. The earlier baseline session also exercised large Reference Character imports (4.4/7.8s),35/85fixture imports (~450–464ms), partial-profile export317.5ms and CSV/SVG/PNG preparation1.1/1.0/16.9ms. These are different operation/session scopes and are not directly normalized A/B throughput measurements. Browser automation/native picker round-trip time is not counted as scientific calculation time.

Before the bounded-transfer revision, the same recorded2070-profile overview DOM update was737.6ms; the final cold-session update was42.2ms. This documents the tested local workload, not a general speed guarantee. Cold large-profile validation remains around10s in the tested browser; it has not been hidden or reported as instantaneous. Profile closing and explicit memory-library limits remain necessary for repeated large imports.
