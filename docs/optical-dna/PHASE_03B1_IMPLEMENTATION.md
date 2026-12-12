# Phase 3B.1 — Bokeh response-map foundation and validation

Build **20261212-dna3b1**. Scope complete for the bounded foundation/validation delivery described here. **Phase3B.2 has not started.** Local implementation only; no GitHub Pages push/publish was requested or performed.

## Prerequisites and root cause

Reviewed the prerequisite audit, Phase3A reliability/convergence/source-aiming/storage documentation and existing core, engine, scheduler, schema and rendering code. The original prerequisite experiment was reproduced before edits: all eight numerical rows exactly match after excluding timing. The blocker was missing detector-map representation and qualification evidence, not a demonstrated LLE/refraction defect. Phase3A already had all-transmitted moments and relative energy, but not a versioned full optical raster with separately measured numerical bounds and sampling/raster/rotation validation.

Original supplied ZMX SHA-256 remains `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5`. It was not edited. Engine/bokeh/render code is unchanged; the existing source-state adapter is reused. No second ray tracer or artificial optical effects were added.

## Delivered components and files

- New `js/optical-dna/response-map.js`: conservative histogram/bilinear detectors; physical/sensor/numerical accounting; direct/raster moments and EE validation; conservative area resampling; structural/energy validation.
- New `js/optical-dna/response-capture.js`: existing-tracer headless capture, explicit pilot/replay work, support/memory/budget limits, opt-in qualification, compact response codec and optional profile extension.
- Core adapter/API/backend/browser-worker loaders expose the foundation without new advanced metric IDs or changes to existing registry definitions.
- Profile Maker validates retained response extensions. Existing recipes/scheduler/measurement totals remain unchanged. New captures are explicitly separate diagnostic work, not silently included in a legacy plan's budget.
- Minimal Optical DNA diagnostic controls: resolution/budget/kernel/field/conjugates/source diameter, optical/sensor response selection, linear versus log display previews, raw export, bounds/accounting/quality metadata. Previews never enter calculations. No complete dashboard.
- New `scripts/optical-dna-response/{synthetic,check,study,check-browser,import-browser,document}.cjs` and `plot.py`; full suite includes new response and actual-browser parity regressions.
- Six phase documents plus capability/schema/validation/roadmap updates. The exact delivery file list is in `phase3b1/CHANGED_FILES.txt`. Numerical artifacts, raw compact maps, browser evidence and test output live in `docs/optical-dna/phase3b1/`.

## Actual validation

110 synthetic kernel/resolution cells,50 fixed-ray raster cells,68 sampling/foreground records and35 synthetic/physical rotation records are retained. The final study executed **85 captures / 15,261,696 primary attempts**, including pilots, replay work and explicit debug retraces (see `capture-work.json`). Tests compare actual paths across detector changes, not screenshots.

Maximum synthetic relative conservation residual: 6.661e-16. Weighted disk/ellipse/annulus/bright-rim/centre-bright/asymmetric/multiple-peak/sparse and separate numerical/sensor truncation cases pass documented analytic/direct tests. Original foreground and background are separate physical source conditions;400mm foreground is not described as an equal-defocus counterpart to10000mm background.

Reference measurements, seed42,262144 attempts,128²:

![Linear optical and sensor-clipped response previews; display gain is separate from measurement data](phase3b1/helios-response-maps.png)

| Condition | Diagonal field | Accepted | Optical moment diameter mm | Sensor-contained diameter mm | Numerical lost contribution |
| --- | --- | --- | --- | --- | --- |
| background10000mm | 0 | 116023 | 2.134255 | 2.134255 | 0 |
| background10000mm | 0.5 | 85848 | 1.765877 | 1.765877 | 0 |
| background10000mm | 0.75 | 67371 | 1.512135 | 1.512135 | 0 |
| background10000mm | 0.9 | 55088 | 1.342976 | 1.342976 | 0 |
| background10000mm | 1 | 45707 | 1.218128 | 0.496231 | 0 |
| foreground-400mm | 0 | 99090 | 1.960639 | 1.960639 | 0 |
| foreground-400mm | 1 | 39908 | 1.431940 | 0.495695 | 0 |

The optical corner is about1.218mm while its captured sensor piece is about.496mm: crop must not be interpreted as intrinsic bokeh shape. Original prerequisite corner numbers differ slightly because this five-field study assigns a different deterministic source index than the earlier six-field probe; the earlier exact eight-row probe was separately reproduced, not silently relabelled.

At1048576 attempts, the centre/corner32² maps meet the declared qualification criteria for all three seeds. Native128² maps remain unconverged under the same3% TV error target. This is a measured limitation, not a failing accumulator or fabricated universal sampling minimum. None of these results validates future contours, rim structure or a physical manufactured Helios.

## Performance and memory

This final actual study took 16.296s. Instrumented262144-attempt128² captures in retained reference cases took 196.77–252.52ms. These are local single-run times, include per-ray timing overhead and context/cache effects, and are not universal browser promises. Detailed tracing, pilot/bounds, accumulation, moment, energy, resampling/comparison, EE and codec timings are retained separately.

The seven retained reference maps use compact 161,990–228,566bytes and gzip 10,770–13,630bytes per optical/sensor pair. Codec times: export 6.23–9.36ms; import 4.13–7.08ms. This is lossless storage, not precision reduction.

Study OS high-water RSS: 442.97MiB;10ms sampled RSS and heap/array-buffer readings are also retained. This single process includes stored study rows, transient debug intersections, maps and codec copies across prior conditions. It is not a per-capture minimum or a browser/process-tree memory cap. Browser absolute RSS is unmeasured.

## Browser and regression evidence

Actual Chromium core and Profile Maker workers generated six core results, a16384-final-attempt64² response (+4096 pilot), a101-measurement Quick profile and exact browser export/import identity. Current same-source Node replay agrees at abs/rel1e−10 for existing measurements; response cell differences are below1e−16 and direct response moments agree at the tested tolerance. The retained evidence is an actual browser download, not Node-generated expected data. Historic Phase3A browser artifacts remain untouched; current regression fixtures live in phase3b1.

The app diagnostic was exercised with the built-in f35 sample: unspecified apertures were explicitly rejected; after explicitly locking that sample's inferred apertures, capture produced10842/65536 accepted final rays,69632 total attempts including pilot, zero numerical/sensor loss and an unconverged preview. Window selection and existing Bokeh/Image Simulation navigation were checked. This sample UI test is not presented as an original-Helios UI import or physical lens validation. The native reference file chooser stalled; original-reference measurements instead used the preserved, hash-verified snapshot in actual browser workers.

`npm test` passes the existing20 scripts plus the two new response scripts. Retained full output: `phase3b1/test-results.txt`. Existing LLE engine parity, Image Simulation, Bokeh Simulator, apertures, strict old/new profiles, budgets, cancellation, workers and source aiming remain covered. A tiny cross-JS-engine atan2 roundoff mismatch found during response import was corrected with a numerical-roundoff tolerance while keeping raw values lossless.

## Reproduction

1. `node docs/optical-dna/phase3b-prerequisite/probe.cjs`
2. `node scripts/optical-dna-response/check.cjs`
3. `node scripts/optical-dna-response/study.cjs`
4. `node scripts/optical-dna-response/document.cjs`
5. `python scripts/optical-dna-response/plot.py` (NumPy/Pillow; display previews only)
6. `python3 -m http.server 8000`, open `docs/optical-dna/phase3b1/browser-validation.html`, run and download actual evidence; import it with `node scripts/optical-dna-response/import-browser.cjs /path/to/download.json`. The app diagnostic is under Optical DNA.
7. `npm test`; current browser fixtures must be refreshed from real browser execution after a core change, not reconstructed in Node.

## Remaining limits and readiness for3B.2

The foundation is ready for **separately approved, descriptor-specific** Phase3B.2 work. It does not supply a blanket reliable high-resolution intensity map: native128² remained noisy at the tested maximum; finer512² cells at the same ray budget cannot be treated as more reliable merely because they look smooth. A sampling/refinement error budget and independent seed evidence remain mandatory for each future descriptor.

Finite pilot/final rays cannot certify complete continuous optical support or globally unreachable fields. Only sampled truncation is quantified. Weighted-QMC seed spread is empirical, not a rigorous uncertainty interval. Bare Fresnel/absorption remain engine-limited relative models. Original Helios glasses are approximate; no manufactured-lens validation or final OMIT Master designation exists. No unsupported metric is filled with a fabricated zero. Profile response retention is opt-in and separate from legacy scheduled counts. These limitations are visible rather than conditions for silently expanding this phase.

No Phase3B.2 contours, circularity/cat-eye/swirl/artistic descriptors, framing/matched-defocus solvers, comparator, match percentage, merit function, automatic optimizer or full dashboard was implemented. Stop here and await approval.
