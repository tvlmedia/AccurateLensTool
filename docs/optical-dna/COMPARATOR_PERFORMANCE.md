# Comparator measured performance

Actual sequential Node measurements from `phase4/node-performance.json` (milliseconds):

| Measurements/profile | Strict load | Compatibility | Alignment | Scalars/curves/full result | Bounded view | Exact filter comparison | Map | Strict serialize |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 238 | 117.2 | 0.09 | 3.7 | 76.8 | 1.1 | 12.1 | 6.0 | 67.2 |
| 2070 | 1264.1 | 0.03 | 45.5 | 1518.1 | 4.0 | 29.1 | 11.2 | 1431.0 |

The benchmark uses original238 and large2070 profiles, references existing immutable objects and includes actual conservative map processing. Units/scopes and serialized byte counts are in raw JSON. Whole sequential Node peak RSS reached 1913.6 MiB across strict parsing, result construction, serialization buffers and garbage collection. This is not isolated retained-map memory, browser worker RAM, steady-state DOM RAM or a calibrated GPU-paint benchmark. Full large comparison exports remain substantial; there is no claimed constant-memory complete export.

Initial UI testing exposed repeated full convergence payloads and metadata per curve point. The result now stores bounded convergence summaries with original measurement references, compact measured curve points and selected meaningful scalar progressions; the inspector retrieves complete source evidence on demand. This changes representation, not scientific values or tolerances. The UI transfers bounded views and one selected map, not the complete serialized result. Filter changes trace no rays. Profile strict validation remains a significant cold-load cost.

Actual browser measurements, including initial comparison, exact filter changes, conservative map work and large-profile loading/rendering, are recorded in `browser-evidence.json.gz`; inspected UI status reports include roundtrip/render preparation rather than pure optical computation. Main-JS-heap readings explicitly exclude worker/process RSS. Export timing and tooling download delays must not be conflated. The final implementation report records the measured browser values after the last run.

## Final Chromium worker run

| Operation | Measured ms |
|---|---:|
| reference-load | 1075.1 |
| self-comparison-view | 375.0 |
| cross-comparison-view | 174.9 |
| conservative-map | 48.9 |
| large-2070-profile-load | 13688.0 |
| large-2070-comparison-bounded-view | 8142.8 |
| large-exact-filter-change | 170.5 |
