from pathlib import Path
import json
root=Path('docs/optical-dna'); data=root/'phase4'
v=json.loads((data/'validation.json').read_text()); perf=json.loads((data/'node-performance.json').read_text())
def write(name,text): (root/name).write_text(text.strip()+'\n')
write('COMPARATOR_ARCHITECTURE.md', '''# Optical DNA Comparator architecture — Phase 4

Application build `20261214-dna4`; comparator and comparison schema `1.0.0`. Scientific profile schema 2.0.0 / lossless compact storage schema 3 remain unchanged. The scientific backend retains its `20261213-dna3c` identity: no optical engine, numerical definitions, tolerances or material data were modified just to label a UI release.

`js/optical-dna-comparator/index.js` is the CommonJS headless API. It separates profile compatibility, deterministic measurement alignment, pair eligibility, scalar/curve residuals, measured sweep alignment, map transformations and strict hashed serialization. It imports the existing dashboard index and validated `character-compare` primitives. It never imports an alternative tracer or traces on filter changes.

`service.js` owns explicit Reference and Candidate keys into the existing worker-resident immutable Repository. Role changes/swap invalidate the result; they never replace the optical editor prescription. Imported/generated profiles retain their own prescription snapshot/hash, profile/revision ID, recipe, conditions, engine, definitions, sampling and quality. Scientific arrays remain owned by their original profiles. Comparison results contain references and numerical residuals, not duplicated complete prescriptions or raw map libraries.

The production coordinator exposes Comparator operations on the existing RPC connection, alongside unchanged Dashboard/Maker operations. `ui.js` implements a dedicated DNA Comparator application tab. It uses existing chart components, original native maps, explicit display exposure and paired sensor-space moment representations. Side-by-side chart ordinates share a vertical range; actual source/focus conditions stay labelled. Overlays alone do not certify measurement compatibility. Scientific differences come from aligned headless results, never from subtracting chart array positions.

Bounded views transfer 30 pair rows, two initial scientific charts/two condition series per side, with explicit Show more measured charts up to16, a bounded selection of paired curve residuals, and requested maps only. Full JSON/CSV serialization is explicit and can still be expensive. The synchronous and asynchronous headless APIs produce identical SHA-256 identities within the same runtime; cross-runtime request identity is separate from exact result-content identity. The production worker uses native WebCrypto when available, avoiding slow pure-JavaScript hashing of the full result without changing canonical bytes or residuals. The first headless full comparison prepares complete supported residuals; large initial full comparisons are not constant-time. Compact sweep views omit large profile arrays from DOM construction. A selected pair can retrieve the full original convergence/component evidence on demand. No optical values are rounded in scientific exports; the table uses seven significant figures for readability.

Reviewed execution reuses Maker.plan, targetedRecipe and Maker.run. Missing tasks and increased ray/pupil budgets are reviewed by task IDs, primary-attempt ceiling and memory estimate, then executed as a separate partial profile with parent/plan history. Other planned tasks remain explicit missing-measurement placeholders. Zero primary Monte Carlo attempts for deterministic MTF/first-order tasks does not mean zero internal LLE optical work. No automatic merge, requalification, optimization or full-profile rerun on filtering occurs.

Protocol B/C solving uses existing LLE solvers. Explicit solved-condition acquisition is a separate reviewed plan, with one source distance across all fields. The UI solver uses the original recorded prescriptions and first reference focus/aperture anchor, with stored physical-iris binding checked against acquired conditions; it does not silently apply an arbitrary aperture filter to the iris. Inspect physical stop, focus and verification records. Unsupported custom conjugate/iris conventions remain unsupported.

## Headless use / future Phase 5

```js
const Comparator = require('../../js/optical-dna-comparator');
const result = Comparator.compare(referenceProfile, candidateProfile, {
  protocol: 'A', coordinates: 'normalized-sensor',
  filters: {aperture: 2, wavelength: 587.5618}
});
Comparator.validate(result);
const restored = Comparator.deserialize(Comparator.serialize(result));
// Consume individual result.pairs[].scalars / curves, never an aggregate match score.
```

Future merit-function work should consume metric/path/unit/condition residuals together with eligibility, actual coverage and source evidence. Only `eligibleForFutureOptimization` qualified scalar residuals are currently candidates; that flag is numerical eligibility, not artistic desirability or independent lens validation. Provisional/unconverged/maps/contours need their own qualification before optimization use. Keep missing edges explicit, declare targets and transformations, verify correlated-sampling behavior, and test objective invariances before adding any weights or penalties. No Phase 5 tools, target editor or merit function exist in this release.
''')
write('COMPARISON_COMPATIBILITY.md', '''# Comparison compatibility and alignment

Default OMIT convention: identical normalized sensor coordinates on the same Mini LF 36.70 × 25.54 mm format. Physical coordinates and recorded optical field angles are explicit alternate alignment modes. Angle, physical height and normalized position are never substituted. Different sensor dimensions are incompatible in this release; no sensor-format transformation is invented.

Slot keys contain metric, selected actual coordinate, nominal aperture, wavelength and defocus branch. Matching prefers identical focus/source/seed and response mode; all final pairs are checked independently. Units, metric definition versions, engine/material versions and hashes, scientific request options, weighting, wavelength lists/weights, focus model/criterion, emitter size/intensity and actual acquisition protocol are checked. Geometric/diffraction request/method mismatches are rejected. Different core identities are explicitly limited and cannot become fully qualified merely because engine names match. Profile names and display order do not align measurements.

Missing conditions remain missing. Planned but unexecuted tasks contribute missing placeholders and condition-level completeness; they do not acquire optical values. Duplicate sequences are not averaged. Different seeds, descriptor resolutions/budgets and calculated paraxial F/# are limitations, with actual values preserved. Nominal F2 is not a claim of identical real-ray aperture or calibrated T-stop.

Protocol A requires equal recorded physical focus/source, sensor, aperture and wavelength. B/C require converged solver evidence bound to both prescription identities and the appropriate branch; actual candidate measurements must have been acquired at the solved distances and label the solved protocol. Historical solver metadata does not relabel A measurements. B preserves equivalent magnification, not equal defocus. C preserves a single solved central-source distance across fields; foreground/background stay separate. Unresolved 35mm background is unresolved within the observed domain, not globally impossible.

Compatibility classifications distinguish direct, documented limitations, explicitly transformed maps, incompatible, missing, unsupported and unqualified. Eligibility separately distinguishes qualified, provisional, unconverged, insufficient sampling, unsupported, missing, incompatible, unresolved protocol, calculation failure and invalid geometry. Both source statuses and original component evidence remain accessible. Identical invalid measurements never become qualified through self-comparison.

Strict compact import validates original profiles. Comparison schema 1 rejects unknown top-level fields, wrong version/identity, malformed/nonfinite results, invalid eligibility and inconsistent pair count. The stable comparisonKey pins source profile revisions, comparator version and the exact configuration. comparisonId is a separate SHA-256 of the actual result content, including its declared calculation runtime. Comparison-operation timing is excluded; immutable source revisions retain their recorded creation/runtime provenance. Runtime Math.log last bits may differ without changing source/alignment identity; those values are retained, never rounded to force equal content hashes. Recreating a new source profile revision legitimately changes identity. Saved results pin original profiles by identity, and do not silently load prescriptions into the editor.
''')
write('COMPARISON_METRIC_DEFINITIONS.md', r'''# Comparison mathematical definitions

Residual convention is Candidate minus Reference. Positive does not mean better. No aggregate optical score, artistic weighting or match percentage is calculated.

## Scalars

For reference a and candidate b: signed difference d=b−a; absolute difference |d|; relative difference d/|a|; ratio b/a. Relative quantities are null when |a| ≤ the declared positive floor (default 1e−10 in the component's unit), or for axial orientation. Relative difference is a fraction; multiply by 100 for percent. A difference of values whose unit is `%` is percentage points. Undefined/missing values remain null. Mathematical anisotropy range [−1,1] and explicitly identified acceptance/fraction ranges [0,1] are retained as metadata, never clamped to make a residual valid.

Axial orientation uses shortest signed difference `((b−a+90) mod 180)−90` in [−90,90). Degenerate/approximately isotropic orientation is not compared. No radial/tangential center convention is fabricated. Tensor, radial/tangential variance/covariance, moment widths, aspect, directional/quantile widths, asymmetry, centroid and pupil-acceptance components retain their own names/units. Intervals and numerical-uncertainty metadata are evidence, not automatically treated as optical objectives.

Original per-budget/component convergence changes are numerical evidence, not confidence intervals. The result retains empirical changes and labels differences that do not exceed the sum of those observed changes as unresolved beyond that evidence. Where recorded finite-bin quantile intervals are available, the difference retains [candidateLow−referenceHigh, candidateHigh−referenceLow]. This is a conservative interval for recorded binned-sample quantiles, not a population confidence interval; these components remain excluded from automatic future-objective eligibility until interval-aware handling exists. This is not a proven physical bound or independence assumption; no RSS propagation or fabricated confidence interval is used. Physical optical significance remains unproven from simulation alone.

## Curves and progressions

Default pairing uses exact recorded coordinate intersections, retaining the union's missing samples. No optical samples are interpolated. MTF sagittal/tangential absolute fractions remain distinct from center-normalized ratios. Internal intensity density is separate from integrated annular contribution. Radius mm, circular/elliptical rho, projected normalized coordinate, frequency lp/mm, sensor half-diagonal, requested F/#, wavelength and object vergence are distinct domains.

On adjacent intervals with two actually paired finite endpoints, differences are represented piecewise linearly for numerical integration. For span h and endpoint differences u,v: signed-difference square integral h(u²+uv+v²)/3; absolute integral h(|u|+|v|)/2 when signs agree, otherwise h(u²+v²)/(2(|u|+|v|)). MAE is absolute integral / covered coordinate span; RMS is sqrt(square integral / covered span). Maximum absolute difference uses paired knots. Covered span and missing count are explicit; gaps are not bridged. Uneven sampling therefore does not get point-count weighting.

Explicit interpolation enables the existing exact piecewise-linear curve primitive only for equal endpoint domains and finite strictly increasing measured coordinates. Original points are retained, derived knots labelled, with no crop/extrapolation or invented optical response frames. Histogram comparison uses exact overlapping piecewise-constant mass bins, unit-captured-contribution L1/L2/JS/TV and exact 1D CDF Wasserstein-1 in the declared coordinate. Circular/elliptical frames remain separate. Focus comparisons use actually measured foreground/background sweeps and explicit object-vergence offsets, not arbitrary equal object-distance offsets or interpolated intensity rasters.

## Retained response maps

Inputs are native linear integrated-cell contributions, never tone-mapped previews. Absolute inputs are divided by the recorded primary sample count to compare the per-emitter Monte Carlo mean; original totals/counts remain recorded. Physical map support/translation stays in mm. Energy mode divides by total supported contribution, retaining numerical capture/truncation separately. Shape mode subtracts measured centroid and divides both axes by the same existing isotropic moment radius (equivalentMomentDiameter/2); aspect/asymmetry/orientation remain. Field mode explicitly rotates into the measured radial/tangential frame and refuses an undefined center frame. No major-axis rotation, anisotropic stretch, per-field fitted scale or off-axis source rematching is automatic.

The existing conservative affine quadrilateral/axis-cell polygon-overlap primitive resamples both inputs onto their union support. Grid resolution, transforms, captured fractions and truncation remain explicit. Absolute L1 is sum of integrated-cell absolute differences; L2 density is sqrt(sum(cellDifference²)/cellArea); overlap is sum of minimum cell contributions; energy difference is difference of totals. Independently unit-normalized distribution L1, L2, TV and Jensen–Shannon (natural-log nats, [0,ln 2]) are reported separately. General 2D Wasserstein is not implemented/qualified; its result is null with reason. 1D profile Wasserstein is supported as above.

Map qualification is independent of valid direct moments. Current actual maps remain unconverged, and insufficient source samples stay insufficient; their displayed distances are exploratory, never promoted to qualified. Shared exposure is display-only, uses a common reference/candidate peak, and does not change numeric outputs. Display PNGs are explicitly labelled previews; scientific contribution arrays remain a headless map result/source-profile concern.

No individually qualified contour measurements exist in the current definition set. Contours and peak detection remain ineligible. No inferred coating/transmission/flare/T-stop, fabricated wavefront map or physical manufacturing validation is introduced. Existing aberration/chromatic definitions and common wavelength sensor-plane convention are retained; unsupported measurements stay unsupported.
''')
rows='\n'.join(f"| {r['candidate']} | {r['completeness']['totalRequestedPairs']} | {r['completeness']['qualified']} | {r['completeness']['counts']} |" for r in v['comparisons'])
protocol='\n'.join(f"| {r['candidate']} | {r['protocol']} | {r['branch']} | {r['solution']['status']} | {r['solution'].get('candidateSubjectMm',r['solution'].get('focusDistanceMm'))} | {r['solution'].get('candidateSourceMm')} | {r['solution'].get('residualMm',r['solution'].get('residual'))} |" for r in v['protocols'])
write('COMPARISON_VALIDATION.md', f'''# Actual comparison validation — Phase 4

The Phase 3C prerequisite was verified at commit bb061fb25e86cfc611f7d41fd77a2986db4a0260, build 20261213-dna3c. Its implementation/architecture, Phase 3B.2 implementation/character validation, actual dashboard modules and compact scientific/transport schema were reviewed. All 26 existing scripts passed again before implementing Phase 4. No prerequisite blocker was found.

Original file SHA-256 remains `{v['originalSourceSha256']}` and imported prescription hash `{v['originalPrescriptionHash']}`. All new scientific profiles use the existing Maker/LLE engine. Actual recorded data and solver logs are in [phase4](phase4/), including strict compressed profiles, versioned comparison results, validation/performance JSON, browser worker evidence and screenshots. Temporary 35/85 spherical scaling and S1 radius +0.1% are validation fixtures only. No candidate optimization or independent manufactured-lens validation occurred.

| Candidate against Helios | Requested pairs | Qualified | Eligibility counts |
|---|---:|---:|---|
{rows}

The acquisition has 238 scientific measurements/profile at requested F2/F2.8, positions 0/0.5/1, Mini LF, 587.5618nm, physical focus800mm and foreground400/background10000mm. Detailed character uses 16384/65536 budget levels and retained native32² center/corner maps; MTF uses24/48 pupil grids. Source qualities stay visible. A new measured low-budget vergence sweep is retained for original/35/85 fixtures; these sweep moments remain unconverged.

Self-comparison gives exact zero for compatible finite scalar/curve residuals. Identical maps give exact zero in synthetic/native self replay where expected. Missing, unsupported, unconverged and invalid inputs do not become qualified because identities match. Independent seed7 versus seed42 preserves identical first-order EFL but nonzero stochastic moment/profile changes. Component-wise observed budget changes are retained beside residuals; they are empirical numerical evidence, not statistical confidence intervals or independent-error propagation. Representative numbers/qualities are in `validation.json` and the complete comparison artifacts; missing corner measurements never become zero.

The controlled S1 radius +0.1% fixture has a distinct prescription identity, no invalid-geometry status in the executed profile, and traced nonzero residuals. `geometry-validation.json` also checks axis/edge gap extrema analytically for these coaxial spherical clear domains, including iris-adjacent spaces; this is not a mechanical housing/tolerance certification. Direction was measured, not assumed. The reference object/file hash remains unchanged. This demonstrates sensitivity only, not a recommended optical design.

| Candidate | Protocol | Branch | Solver status | Candidate focus mm | Candidate source mm | Residual |
|---|---|---|---|---:|---:|---:|
{protocol}

Every converged B/C solution has an actually generated candidate profile at the solved focus/source conditions. C uses exactly one source across all remaining fields. The 35mm background condition remains unresolved within the searched domain, with no fabricated matched profile. Scalar/map eligibility remains independent of solver convergence. B magnification residual units differ from C diameter residual mm; this table does not rank them.

Tests exercise exact units/definitions, sensor/angle coordinate separation, physical distances, axial wrap/degeneracy, near-zero handling, missing/planned slots, invalid/unsupported/unconverged flags, irregular spacing and gaps, opt-in derived knots, conservative shape/energy map invariance, strict identities/serialization, original-profile immutability and actual source sampling/sensitivity. Actual reviewed scheduler execution increases MTF48→96 and fills an explicit unexecuted first-order task and acquires one missing Character task from a minimal Quick profile without generating the whole profile. `targeted-execution.json` records exact primary accounting and parent history. Existing Image Simulation/Bokeh/DNA/Dashboard regressions remain in the full suite.

Actual Chromium worker evidence is generated by `phase4/browser-validation.html`, downloaded from the browser and imported using the supplied script. Node does not manufacture browser results. It compares headless self/cross results with exact source conditions/quality/alignment/configuration identity and derived numbers within the existing abs/rel1e−10 parity tolerance, maps, unresolved protocol, role swap and strict comparison roundtrip. Screenshots are actual app views, not synthetic optical values.

Reproduce from repository root:

```sh
npm test
node scripts/optical-dna-comparator/demo.cjs
node scripts/optical-dna-comparator/refresh-results.cjs
node scripts/optical-dna-comparator/benchmark.cjs
python3 -m http.server 8000
# Open phase4/browser-validation.html; run and download actual evidence.
node scripts/optical-dna-comparator/import-browser.cjs /absolute/path/to/actual-download.json
npm test
python3 scripts/optical-dna-comparator/write-docs.py
```

`demo.cjs` reuses recorded profile acquisitions when present; its per-profile timing then includes load/validation/metadata revision, not a fresh tracing benchmark. Solver calls are actual evaluations on every demonstration run. Use the independent benchmark for scoped load/alignment/comparison/serialization measurements.
''')
pr='\n'.join(f"| {r['measurements']} | {r['loadMs']:.1f} | {r['compatibilityMs']:.2f} | {r['alignmentMs']:.1f} | {r['scalarCurveComparisonMs']:.1f} | {r['boundedViewMs']:.1f} | {r['filteredComparisonMs']:.1f} | {r['mapComparisonMs'] or 0:.1f} | {r['serializationMs']:.1f} |" for r in perf['rows'])
write('COMPARATOR_PERFORMANCE.md', f'''# Comparator measured performance

Actual sequential Node measurements from `phase4/node-performance.json` (milliseconds):

| Measurements/profile | Strict load | Compatibility | Alignment | Scalars/curves/full result | Bounded view | Exact filter comparison | Map | Strict serialize |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
{pr}

The benchmark uses original238 and large2070 profiles, references existing immutable objects and includes actual conservative map processing. Units/scopes and serialized byte counts are in raw JSON. Whole sequential Node peak RSS reached {max(r['peakRssMiB'] for r in perf['rows']):.1f} MiB across strict parsing, result construction, serialization buffers and garbage collection. This is not isolated retained-map memory, browser worker RAM, steady-state DOM RAM or a calibrated GPU-paint benchmark. Full large comparison exports remain substantial; there is no claimed constant-memory complete export.

Initial UI testing exposed repeated full convergence payloads and metadata per curve point. The result now stores bounded convergence summaries with original measurement references, compact measured curve points and selected meaningful scalar progressions; the inspector retrieves complete source evidence on demand. This changes representation, not scientific values or tolerances. The UI transfers bounded views and one selected map, not the complete serialized result. Filter changes trace no rays. Profile strict validation remains a significant cold-load cost.

Actual browser measurements, including initial comparison, exact filter changes, conservative map work and large-profile loading/rendering, are recorded in `browser-evidence.json.gz`; inspected UI status reports include roundtrip/render preparation rather than pure optical computation. Main-JS-heap readings explicitly exclude worker/process RSS. Export timing and tooling download delays must not be conflated. The final implementation report records the measured browser values after the last run.
''')
write('COMPARATOR_USER_GUIDE.md', '''# DNA Comparator user guide

Open the **DNA Comparator** tab. Import scientific JSON/gzip or open actual measured demonstrations, then explicitly choose **Reference profile** and **Candidate profile**. Profile loading, replacing a role and Swap do not alter the optical editor. New role selection clears stale results and requires a rebuilt comparison. Generate current lens profile opens the existing recipe planner; review its budget and refresh the Comparator library after generation.

Default alignment is Protocol A and the same normalized positions on the same sensor. Choose F/#, focus, wavelength, position, direction, branch, response mode, quality and seed conditions. All recorded means separate conditions, never an average. For different focal lengths, an equal optical angle is not an equal sensor position. Build comparison plan calculates recorded residuals only and reports completeness, incompatibilities, missing/planned rows and quality. It is not a similarity percentage.

Navigate Overview/fingerprint, Sharpness, Bokeh, Swirl and Cat-eye, Intensity Distribution, Focus Transition, Illumination, Aberrations, Chromatic Behavior, Aperture Behavior and Measurement Quality. Paired ordinates share a range where appropriate; overlays/differences keep actual source/focus metadata. Tables show the selected component; inspect a pair for every residual, source quality, request and full convergence evidence. Select one metric family/component before sorting by magnitude. Unrelated units cannot be globally ranked.

Select a bokeh pair with Inspect pair, choose a response normalization, then Inspect measured response pair. Native maps use linear data; missing rasters show moment-only representations, never fabricated detail. Absolute preserves mm and contribution per attempted ray. Shape uses one isotropic moment radius, Energy uses total supported contribution and Field explicitly uses radial/tangential orientation. Undefined center field alignment is refused. Shared exposure changes the preview only. A map may remain unconverged while direct moments are valid.

For Protocol B/C, open the explicit solver workspace, choose protocol/branch/sample plan and run. Inspect magnification/diameter target and achieved values, physical distances, residual, uncertainty and feasibility. A converged solver alone does not relabel the loaded profile. Preview solved-condition acquisition, review exact task IDs/budget, then Execute reviewed task plan. C35 background remains unresolved; no matched prescription is invented. Solvers use the first recorded reference focus/aperture anchor on the original prescription; arbitrary aperture-filter iris changes are not silently assumed.

For missing/unconverged/insufficient rows, inspect the additional measurement plan, select execution role and a compatible larger ray or pupil budget (or original budget to fill missing tasks), then Preview selected task work. Execution creates separate partial history and leaves the original open; unexecuted tasks remain missing. Rebuild comparison explicitly. Unsupported refinement axes/conventions remain unsupported. No filter change automatically generates measurements.

Export comparison JSON for strict reproducible results, CSV for all component rows/conditions/quality, shown comparison SVG/PNG for charts/fingerprint, and response display PNG for labelled preview maps. CSV/JSON preserve full numeric precision, identities, units, conditions, uncertainty and protocol information. PNG/exposure is not raw scientific response data. Open comparison JSON validates its schema/hash; load referenced profiles separately for new calculations or native-map inspection. The profile library is session memory, not an automatic persistent asset database. There is no complete PDF report system in this phase.
''')
write('PHASE_04_IMPLEMENTATION.md', '''# Phase 4 — Optical DNA Comparator

Application build **20261214-dna4**. Live URL: https://tvlmedia.github.io/AccurateLensTool/ . The delivery message records the final published commit; this document does not invent a self-referential commit hash.

Phase 3C prerequisite verification and source integrity are in [Validation](COMPARISON_VALIDATION.md). Scientific core/profile/compact identities remain compatible: no engine refactor or original Helios prescription change. The new headless comparison API, worker service and dedicated UI provide explicit roles, compatibility, deterministic alignment, qualified/provisional residuals, completeness, actual B/C condition checks, curve/map differences, side-by-side views, reviewed targeted execution and versioned exports. No combined score, artistic weights or Phase 5 tools were added.

## Delivered files and methods

Created `js/optical-dna-comparator/index.js`, `service.js`, `protocols.js`, `ui.js`, `assets/optical-dna-comparator.css`, reproduction/validation/benchmark/browser/doc scripts under `scripts/optical-dna-comparator`, these seven reports and actual evidence under `phase4`. Modified HTML, existing DNA UI bridge, coordinator/browser manifest/worker delivery URLs, test runner and relevant roadmap/schema/validation documentation. The delivery commit provides the exact file list. Unrelated user lens exports/screenshots are excluded.

- [Architecture / headless use / Phase 5 readiness](COMPARATOR_ARCHITECTURE.md)
- [Compatibility and coordinate alignment](COMPARISON_COMPATIBILITY.md)
- [Mathematical methods, transformations and quality](COMPARISON_METRIC_DEFINITIONS.md)
- [Self, independent sampling, 35/85, A/B/C and perturbation evidence](COMPARISON_VALIDATION.md)
- [Actual performance and memory scope](COMPARATOR_PERFORMANCE.md)
- [User guide / planning / refinement / persistence / exports](COMPARATOR_USER_GUIDE.md)

Implemented scalar signed/absolute/relative/ratio and axial residuals; exact-coordinate curves with spacing-weighted MAE/RMS/integrals/maxima; opt-in labelled derived knots; conservative profile L1/L2/JS/TV/Wasserstein1; response-map absolute per-attempt and normalized distribution differences, overlap and energy; measured focus sweeps; original moment/directional/intensity/MTF/illumination/aberration/chromatic/aperture descriptors. Missing and unqualified components remain visible. Exact contours/general 2D transport/coating/flare/calibrated transmission remain unavailable rather than fabricated.

All 11 dashboard section families have comparator views. Source values, actual conditions, eligibility, uncertainty and planned coverage are inspectable. Actual browser screenshots and worker exports are retained under `phase4`. Full automated test output is retained as `phase4/test-results.txt` after the release run; the final delivery states its outcome.

## Remaining limits / readiness

Current actual retained maps and focus-sweep moments remain unconverged; edge intensity and contour/peak descriptors are not blanket qualified. C35 background remains unresolved, not proven impossible. Cross-focal comparisons commonly stay provisional because equal requested nominal apertures have different calculated paraxial F/# or numerical qualification. No independent physical lens validation or manufacturing readiness is claimed. Curve/map transformations are explicit, not aesthetic alignment. Large full initial comparisons/serialization can consume substantial transient memory; UI views are bounded and chart filters do not trace rays. The library remains session-resident. No unrequested physical source, wavelength, unit or focus transformation is guessed.

Phase 5 can reuse individual pinned residuals, compatibility/eligibility and missing-field coverage. Before building any merit function, validate descriptor-specific uncertainty, domain/normalization invariance, correlated sampling, expected optical sensitivity and complete edge coverage. Preserve provisional components instead of rewarding missing data. Artist targets, weights, penalties and optimization require separate approval.

Stop after Phase 4 and wait for approval.
''')
# Release evidence is kept separate from historical snapshots.
import gzip
browser=json.loads(gzip.decompress((data/'browser-evidence.json.gz').read_bytes()))
parity=json.loads((data/'browser-parity-validation.json').read_text())
with (root/'COMPARATOR_PERFORMANCE.md').open('a') as f:
 f.write('\n## Final Chromium worker run\n\n| Operation | Measured ms |\n|---|---:|\n'+''.join('| '+r['operation']+' | '+format(r['ms'],'.1f')+' |\n' for r in browser['times']))
with (root/'COMPARISON_METRIC_DEFINITIONS.md').open('a') as f:
 f.write('\nWavelength coordinates, recorded pupil/field coordinates, normalization divisors, field-frame metadata and orientation thresholds are not scalar optical objectives. Actual longitudinal and lateral chromatic curves retain sorted recorded wavelength coordinates and millimetre residuals. Distortion component percent differences are percentage points.\n')
with (root/'COMPARISON_VALIDATION.md').open('a') as f:
 f.write('\n## Final release checks\n\nAll 30 automated suites passed; see [complete test output](phase4/test-results.txt). Chromium/Node source identities, alignment, conditions, eligibility and request keys agree exactly. '+str(parity['numericalComponents'])+' numeric components agree within existing absolute/relative 1e-10 tolerance; maximum observed absolute difference '+str(parity['maximumAbsoluteDifference'])+'. Exact result-content hashes are individually verified; runtime and last-bit numeric differences are retained.\n\nThe narrow-viewport override was not applied by the browser integration: actual width stayed 1728 pixels. Desktop layout was inspected; an independently verified narrow mobile breakpoint is a remaining manual check. The screenshot name reflects the actual desktop test.\n\n![Reference and candidate fingerprint](phase4/screenshots/02-fingerprint.jpg)\n\n![Native response comparison](phase4/screenshots/13-shape-energy-response.jpg)\n')
with (root/'PHASE_04_IMPLEMENTATION.md').open('a') as f:
 f.write('\n## Release evidence\n\nAll 30 automated suites passed. Browser/Node parity covered '+str(parity['numericalComponents'])+' numeric components with maximum absolute difference '+str(parity['maximumAbsoluteDifference'])+'; source metadata and configuration identity matched exactly. Actual worker cold load of 2070 measurements took 13.688 s, full comparison with bounded view 8.143 s, subsequent exact-filter comparison 170.5 ms. Node full comparison took '+format(perf['rows'][-1]['scalarCurveComparisonMs'],'.1f')+' ms; complete sequential peak RSS '+format(perf['rows'][-1]['peakRssMiB'],'.1f')+' MiB. These are different runtime/scopes, not a tracing-speed comparison. See detailed performance report.\n\nSixteen actual browser screenshots are retained under phase4/screenshots. Narrow-viewport emulation was not honored by the integration; actual 1728-pixel desktop layout was checked. Exports include full-precision scientific JSON/CSV and display-only SVG/PNG. Prepared export links remain available until the next export, so a save dialog does not depend on a two-second object URL lifetime. Earlier downloaded display artifacts are retained as historical browser evidence, not proof of the final expanded SVG layout; final prepared SVG link and 31 shown chart nodes were inspected. Native save/download automation intermittently stalled, and the final expanded SVG/PNG saved-file roundtrip remains a manual check.\n\n![Comparator fingerprint](phase4/screenshots/02-fingerprint.jpg)\n')
print('Wrote seven Phase 4 reports from actual recorded evidence.')
