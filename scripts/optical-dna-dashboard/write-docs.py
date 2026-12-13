"""Repository documentation from recorded evidence; not a product report generator."""
import json
from pathlib import Path
root=Path('docs/optical-dna');out=root/'phase3c'
read=lambda name:json.loads((out/(name+'.json')).read_text())
def write(name,text):(root/(name+'.md')).write_text(text.strip()+'\n')
node=read('node-performance');browser=read('browser-performance');demo=read('demonstration-generation')
sections=['Overview','Sharpness','Bokeh','Swirl and Cat-eye','Intensity Distribution','Focus Transition','Illumination','Aberrations','Chromatic Behavior','Aperture Behavior','Measurement Quality']
table='| Input | Measurements | Strict load ms | Index ms | Filter ms | Response preparation ms | Full profile export ms |\n|---|---:|---:|---:|---:|---:|---:|\n'
for r in node['rows']:
 table+=f"| {Path(r['file']).name} | {r['measurements']} | {r['loadAndValidateMs']:.2f} | {r['indexMs']:.2f} | {r['filterMs']:.2f} | {r['responseMs']:.2f} | {r['exportMs']:.2f} |\n"
ops=browser['operations'];group=lambda key:[r['ms'] for r in ops if r['operation']==key]
render=[r['ms'] for r in ops if r['operation'].startswith('render-')]
heap=browser.get('mainHeap') or {}
write('DASHBOARD_ARCHITECTURE',r'''
# Optical DNA Dashboard architecture — Phase 3C

The existing Optical DNA tab now separates generation, inspection, visualization, quality and management. Generation lives in a collapsible workspace and still uses Profile Maker, the existing recipes, physical aperture rules, workers and scheduler. The dashboard never calculates optical rays or changes a prescription.

## Data ownership

`js/optical-dna-dashboard/model.js` builds a read-only index over a validated scientific profile. Records retain original conditions, units, quality, method, sampling, convergence and task identity. Legacy sensor-clipped measurements and unclipped local-response descriptors remain distinct. Retained sensor moments may appear as explicitly unconverged **inspection views**; they are not added as new scientific measurements. Counts distinguish scientific measurements, planned completeness and inspection records.

`repository.js` owns immutable profiles in the existing coordinator worker. One profile is active. The library stores at most12 open revisions and offers explicit close-from-memory; closing never deletes an exported file. Profiles are keyed by content hash, with scientific profile ID, prescription ID and recipe ID separately preserved. Renaming/reference designation creates another sealed revision; original profiles remain accessible. Inspection reference designation never sets an unqualified OMIT Master flag. Historic schema1 profiles stay read-only and can be exported unchanged.

`charts.js` produces SVG/CSV representations from prepared series. `response-view.js` renders retained maps and labelled moment ellipses, with display-only exposure/contrast. `ui.js` owns navigation, shared filters, visual settings, lazy DOM creation, exports and interaction. These layers do not import or call an alternative optical engine. Numerical algorithms, metric definitions, convergence tolerances and lens prescriptions are unchanged.

## Bounded data access

The browser requests one section at a time through the existing coordinator. A production view requests4 charts and3 condition series per chart by default. More-chart and previous/next-series controls explicitly request further windows. Radial/projected curves are windowed **before** point objects are constructed or transferred. Distinct conditions/methods/seeds are never averaged into one series. The headless full-view API remains available for tests and explicit complete data access.

Tables use50-record pages. Retained rasters are transferred on selection, rather than copying all map grids into initial dashboard state. Overview loads only explicitly labelled representative center/outermost responses. Section caches are bounded to8 entries and50000 total prepared-point allowance; individual views above25000 points are not retained. Scientific profiles are parsed/validated once per import, not on normal section/filter changes. Export and import validation still use the existing strict lossless schema/storage implementation.

## Shared condition selection

Filters cover active profile, requested nominal aperture, physical focus distance, wavelength, direction, position, defocus branch, protocol, sensor/optical response, character level, quality and seed. Conditions are exact string/numeric identities from stored records; `All recorded` means separate labelled series, not a representative substitute. Empty combinations show not-measured states. The active-condition summary remains visible with filters collapsed. Imported profile inspection is independent of the current lens editor and does not load/alter its prescription silently.

Focus sweeps are separately recorded diagnostic extensions, with evaluated context/source identity, actual iris, wavelength, source, sensor plane and executed work. Global compatible filters apply to retained sweeps; a F2 sweep is not substituted into F4 inspection. Sweep frames are measured frames only. Historical B/C solver evidence is labelled historical and is not applied unless the recipe explicitly records the solved conditions.

## Refinement and future reuse

Inspector links use stable measurement/task IDs. Bokeh refinement uses primary ray attempts; MTF refinement uses the existing pupil-grid axis. The interface refuses a metric whose existing scheduler exposes no compatible refinement axis. The user reviews original conditions, old/new budget, prior status, estimated planning allowance and primary-work ceiling. MTF internal optical trace count is not exposed: zero primary Monte Carlo attempts does not mean zero optical work. Existing targeted reruns create separate partial profiles with parent/recipe/override provenance; tolerances are unchanged and profiles are not automatically merged.

For Phase4, reuse the immutable index, exact condition selector, metric-eligibility rules, chart plans, bounded series windows, map display transforms, profile identity and display settings as separate modules. Add multi-profile state only in the approved Comparator phase. Do not mix calculation methods, normalization conventions or unmatched physical conjugates; do not score unavailable or unconverged components as zero.
''')
write('DASHBOARD_VISUALIZATION_DEFINITIONS',r'''
# Dashboard visualization definitions

Charts consume recorded values and documented display representations. No artistic score, arbitrary radar normalization, invented contour or synthetic optical data is used. Scatter markers are measured sample coordinates; there is no smoothing or connection through invalid/missing values. Quality uses text and symbols as well as color: valid●, unconverged△, insufficient×, unsupported□, invalid/failure!, not-evaluated○. The quality badges summarize matching inspection records across categories; each plotted point retains its own status. Planned completeness is separately displayed.

| Section | Recorded inputs / representation |
|---|---|
| Overview / Fingerprint | First-order values and explicit units; MTF20lp/mm, illumination, anisotropy, radial/tangential width ratio, optical diameter, relative profiles, labelled measured center/outermost response previews. No combined score. |
| Sharpness | Recorded sagittal/tangential complex-pupil-autocorrelation MTF at available5/10/20/40/80lp/mm; absolute and separately labelled center-normalized values. Wavelength/method/conditions stay separate. |
| Bokeh | Sensor-space targets and4σ moment ellipses; selected retained linear raster; side-by-side foreground/background from the same profile with physical conjugates and quality. |
| Swirl and Cat-eye | A=(Ctt−Crr)/(Ctt+Crr) on[−1,1], radial/tangential variance, covariance, orientation/eigengap, aspect, widths, compression ratio, radial asymmetry, centroid displacement and proposal acceptance. |
| Intensity Distribution | Circular/moment-ellipse radial density, integrated fraction per bin, projected x/y/r/t density, encircled energy, region densities/ratios/depression/edge energy. Quantile intervals and raw candidates remain inspectable. |
| Focus Transition | Discrete stored vergence-sweep frames, geometric moment ellipses, actual conjugates/image defocus/iris/wavelength, diameter/anisotropy/intensity, finite-bin95% energy-radius estimates and radial skewness. |
| Illumination | Existing projected-solid-angle geometric illumination, center-normalized ratio, proposal acceptance, sensor fraction and raw clipping diagnostics. No sparse interpolated sensor heatmap. |
| Aberrations | Recorded third-order Seidel spherical/coma/astigmatism coefficients, sagittal/tangential differential focus, distortion; unsupported higher-order decomposition is not inferred. |
| Chromatic Behavior | Recorded EFL, MTF and bokeh variation with wavelength plus existing LCA/lateral-color sample points. Common recorded sensor plane is preserved; no renderer refocuses a wavelength. |
| Aperture Behavior | Available MTF20lp/mm, diameter/aspect/anisotropy/compression, illumination, edge/center and differential focus versus requested iris. Calculated optical F-number stays separate from nominal requests. |
| Measurement Quality |50-record pages, per-record units/conditions/status/flags, raw values, sampling/ESS, convergence, settings, numerical support and task history. |

## Response transforms

Absolute mode preserves physical image-plane millimeters and relative physical size on the sensor-space map. Shape mode translates by measured centroid and uses **one** isotropic scale s=D_equivalent/2=2(det C)¼, preserving aspect, asymmetry and orientation. Energy mode divides contributions by recorded optical weight while retaining physical spatial units. Field alignment uses the recorded optical radial/tangential convention; center field has no such direction unless explicitly recorded. No automatic major-axis alignment is used.

Moment axes are4√eigenvalue(C); rendered semi-axes are2√eigenvalue(C). The ellipse is a moment representation, not an intensity image, exact aperture support or certified energy-containment contour. Nearly circular orientation indicators are suppressed. Sensor-clipped and optical moments are distinct; a missing clipped descriptor is not replaced by an optical one. Selected retained rasters may replace their sensor-space ellipse preview; unselected/absent rasters remain clearly labelled ellipses. Measured points are not mirrored into unmeasured quadrants.

Preview pixels use recorded cell contributions and physical cell area. Relative per-attempt density and separately labelled unit-energy density are available. Display peak gain, exposure, gamma/log mapping and upscaling affect pixels only. Inspector auto-fit is a viewport operation, not a changed physical response. Response bounds, native raster resolution, numerical truncation and sensor loss stay available. Upscaled pixels add no measured optical detail. PNG previews are display-mapped images, not raw linear data; complete scientific JSON remains the raw-data export.

## Eligibility and limitations

Center radial/tangential anisotropy is null, not zero; nearly circular major-axis orientation is undefined. Unconverged/insufficient values remain visible with their status. Invalid, unsupported and missing values do not become valid curve points. Uniform radial density is distinguished from integrated annular energy; existing annular-area correction and normalization are preserved. Contours/peak detection remain unqualified; incomplete edge-intensity convergence is explicitly labelled. No bright-rim classification or swirl/cat-eye percentage is certified.

FOV is the recorded rectilinear approximation, not an image-circle coverage measurement. Relative contributions are not calibrated transmission/T-stop. In-focus geometric responses are not diffraction PSFs. Stored chromatic samples are not a calibrated color rendering. Wavefront/spot distributions, contour-relative profiles, iris-blade polygons, coating color/flare and interpolated full-sensor heatmaps are unavailable unless suitable explicitly supported measurements exist; this phase does not infer them from unrelated descriptors.
''')
write('DASHBOARD_USER_GUIDE',r'''
# Optical DNA Dashboard user guide

1. Open **Optical DNA**. Use **Expand workspace** to focus on inspection. The lens editor remains independent: opening a profile does not change the current prescription.
2. Open compatible JSON/gzip, choose a recorded demonstration (Helios, temporary35/85mm fixtures or large Reference Character), or expand **Profile generation**. Generation still uses the existing scheduler. Lock/define physical apertures and review the recipe/workload before running.
3. Choose one active profile. The header shows recorded/planned completeness, source sensor and identity. The library can hold multiple revisions for selection; it does not compare them. Export before reload/close: the open library is in memory, not persistent autosave.
4. Set exact shared filters. `All recorded` displays separately labelled conditions/methods/seeds. Empty combinations are not measured; no other condition is substituted. Valid-only mode is optional and explicit. Collapse filters without losing the visible active-condition summary.
5. Navigate the11 sections. Four graphs and three condition series per graph are prepared initially. Request more charts or page series; no averaging or extra optical calculation occurs. Hover/select a measured marker or table row for raw data and provenance. Measurement tables page50 rows at a time.
6. In Bokeh, select a response. Its native raster loads if retained; otherwise inspect the labelled moment ellipse. Absolute, isotropic shape, energy and field-aligned modes preserve their stated conventions. Exposure/contrast never change stored measurements. Inspect optical and sensor-clipped responses separately. Foreground/background pair inspection does not imply matched central defocus.
7. In Focus Transition, use measured frames only. Choose field and stored sweep; source/focus/vergence/image defocus are shown. The geometric in-focus frame is not a diffraction PSF. To request a new sweep, choose an existing measured physical context and review its explicit seven-condition workload. It becomes a new profile revision with separate diagnostic work accounting.
8. Open the protocol inspector. Active A conditions and stored B/C results are distinct. Historical evidence is not applied automatically. `Unresolved within investigated range` is not physical impossibility. Solver residual, branch, target/achieved values, uncertainty and feasibility remain available.
9. Select an unconverged/insufficient record for targeted refinement. Inspect original settings, then preview a larger ray budget for bokeh or pupil grid for MTF. Unsupported numerical axes are refused rather than given fictitious refinement. Run only the reviewed request. Results are a separate partial profile; original data and tolerances remain unchanged. Other planned but unexecuted slots stay not-evaluated in completeness metadata; the table shows actual inspection records, not invented measurements.
10. Rename or designate an **inspection reference**. This creates a sealed revision and keeps the original; it does not certify an OMIT Master. Profile/recipe/context metadata and refinement parent IDs remain inspectable. Close removes a profile only from session memory.

## Exports

- Graph SVG/PNG and CSV export the displayed condition-series window, with lens/condition/units/quality labels. CSV preserves numerical values; text labels that could be interpreted as spreadsheet formulas are escaped.
- Fingerprint SVG requests representative measured small multiples explicitly; it is not a complete report system or a match score.
- Bokeh PNG is a labelled display preview, not raw linear radiometry. Keep full profile JSON for raw grids/moments/provenance.
- Full-profile compact JSON and optional gzip use existing lossless storage and strict validation. Display settings do not enter scientific values.
- Performance diagnostics export actual local UI/worker timings. Chromium main-isolate heap, when available, excludes workers/whole-browser RSS.

Use quality and convergence information before interpreting a physical characteristic. The Helios files are simulated development references with approximate model glasses, not independently validated manufactured-lens measurements. No automatic optimization, Comparator, Target Editor, merit weighting, Lens Scaling Tool or Lens Family Manager is present.
''')
write('DASHBOARD_PERFORMANCE',f'''
# Dashboard performance — measured Phase 3C results

Measurements use actual recorded profiles and the existing scientific validators. No portable throughput or optimizer claim is inferred. Commands: `node scripts/optical-dna-dashboard/benchmark.cjs`; browser diagnostics are exported through the dashboard after actual interaction.

## Node preparation / serialization

{table}

The production preparation case requests4 charts/3 series per chart. The2070-measurement overview prepares28 scalar sample points initially, not every intensity/profile chart. Curves are series-windowed before constructing/transferring points. Native retained rasters are decoded/transferred on demand;50-record tables and bounded8-entry/50000-point caches limit ordinary interaction work. Scientific profiles are not repeatedly deserialized during filters/navigation.

Node whole sequential benchmark peak RSS: **{node['peakRssBytes']/2**20:.1f}MiB**. This includes three profile parses, retained scientific/derived data, validation/serialization buffers and garbage from prior cases. It is not per response map, an isolated UI allocation or browser RSS. The full-view development baseline is retained separately in `node-performance-full-view-baseline.json`; it deliberately requests all chart data and is not the final default UI path. The current scientific serializer/strict validation can still allocate substantial transient memory for large payloads; this phase did not refactor optical storage/engine internals.

## Actual browser session

- Initial2070-measurement Helios import/index/render: **{group('profile-load-index-render')[0]:.1f}ms**, including gzip read, strict validation, worker startup when applicable and initial DOM view. Large profile validation runs in a worker; controls/status remain in the main UI.
- Recorded section/filter DOM update times in the final windowed session: **{min(render):.1f}–{max(render):.1f}ms**. These include query/transfer and SVG/table DOM creation, not a calibrated GPU-paint benchmark.
- Recorded response selection/preparation/display update: **{group('response-inspection')[0]:.1f}ms** for a64² retained map.
- Main JavaScript isolate heap snapshot: **{heap.get('usedJSHeapSize',0)/2**20:.1f}MiB**, scope exactly as reported by Chromium. It excludes coordinator/render workers, native image buffers and whole-browser RSS. It must not be interpreted as total dashboard memory.

[Current browser diagnostics](phase3c/browser-performance.json), [Node cases](phase3c/node-performance.json) and [full-view browser baseline](phase3c/browser-performance-full-view-baseline.json) retain the underlying values. The earlier baseline session also exercised large Reference Character imports (4.4/7.8s),35/85fixture imports (~450–464ms), partial-profile export317.5ms and CSV/SVG/PNG preparation1.1/1.0/16.9ms. These are different operation/session scopes and are not directly normalized A/B throughput measurements. Browser automation/native picker round-trip time is not counted as scientific calculation time.

Before the bounded-transfer revision, the same recorded2070-profile overview DOM update was737.6ms; the final cold-session update was42.2ms. This documents the tested local workload, not a general speed guarantee. Cold large-profile validation remains around10s in the tested browser; it has not been hidden or reported as instantaneous. Profile closing and explicit memory-library limits remain necessary for repeated large imports.
''')
quality='| Demonstration | Scientific measurements | Valid | Unconverged | Insufficient | Unsupported | Failed | Not evaluated |\n|---|---:|---:|---:|---:|---:|---:|---:|\n'
for r in demo['rows']:
 q=r['quality'];quality+=f"| {r['focal']} | {r['measurements']} | {q['valid']} | {q['unconverged']} | {q['insufficient_sampling']} | {q['unsupported']} | {q['calculation_failed']} | {q['not_evaluated']} |\n"
write('PHASE_03C_IMPLEMENTATION',f'''
# Phase 3C — Optical DNA Dashboard

Build **20261213-dna3c**. Live application: https://tvlmedia.github.io/AccurateLensTool/ . The final delivery message records the committed/published hash; no self-referential commit hash is invented in this report.

The existing tab is now an inspection workspace with all11 sections: {', '.join(sections)}. Generation remains separate and uses the existing scheduler. Scientific calculations, original metric definitions, numerical tolerances and optical prescriptions remain unchanged. The application build stamp is updated; backend physics sources are not refactored.

## Delivered architecture and definitions

- [Architecture / Phase4 reuse](DASHBOARD_ARCHITECTURE.md)
- [Visualization definitions and eligibility](DASHBOARD_VISUALIZATION_DEFINITIONS.md)
- [Measured performance and memory scope](DASHBOARD_PERFORMANCE.md)
- [User guide / import, refinement and export](DASHBOARD_USER_GUIDE.md)

Implemented: exact global filters; actual-condition overview and reusable fingerprint; MTF/frequency/field graphs; measured sensor-space response placement; physical/isotropic/energy/field display conventions; enlarged native-map inspector; optical-versus-sensor and foreground-versus-background inspection; swirl/cat-eye component progressions; area-corrected intensity/energy profiles; measured vergence frames; illumination/aberration/chromatic/iris views; quality/sampling/convergence inspection; explicit historical solver evidence; reviewed targeted ray/pupil refinement; immutable profile revisions/reference selection; lossless import/export; SVG/PNG/CSV/display-map/fingerprint exports. Tables, chart series and map transfers are bounded/lazy.

New files: five modules under `js/optical-dna-dashboard` (`model`, `repository`, `charts`, `response-view`, `ui`), `assets/optical-dna-dashboard.css`, six dashboard scripts (`demo`, `benchmark`, `check`, `check-browser`, `import-browser`, `write-docs`), these five reports, and recorded artifacts under `phase3c`. Existing HTML, Optical DNA UI bridge, coordinator/browser loader, build stamp, current browser checks, test runner and roadmap/validation docs are updated. The complete committed file list is available in the delivery commit.

## Actual demonstrations

{quality}

The Helios demonstration uses actual generated Mini LF36.70×25.54mm data, six diagonal positions, F2/F2.8/F4, focus800mm, sources400/10000mm and explicit486.1/587.5618/656.3nm conditions. Measured retained maps and direct character data support the dashboard. Historical B/C evidence is separate from active A measurements. The original source SHA-256 remains **6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5**. No fixture was optimized. The35mm fixture's8 stored calculation failures are intentionally visible; a successful UI does not make every optical measurement valid.

Browser inspection at F2/587.5618nm showed EFL58.5989mm, nominalF2 versus calculated paraxialF2.0263, entrance pupil29.2995mm, BFL38.0782mm and optical track82.3525mm. The first-order FOV is a rectilinear approximation, not verified usable coverage. Native64²/128² grids remain independently unqualified when no map-convergence evidence is present, even when direct moments are valid.

## Validation and browser evidence

All **26 scripts** pass: the24 existing suites plus dashboard mapping/integration and actual Chromium/Node view-model parity. Actual browser evidence covers six full/bounded section models, scientific export/import identities and unchanged core/character parity. New tests cover filters/units/missing/invalid values, center/orientation domains, sensor/optical selection, moment labels, display normalization, XML/CSV safety, strict profile roundtrips, reference/rename/history, real scheduled ray and pupil-grid refinement, source immutability and bounded-window equality to the full measured series. Full logs and source checksums are retained with the evidence.

Actual browser checks exercised all major sections; real2070-profile and large Reference Character inspection; exact filters and missing combinations; isolated raster/shape/sensor views; foreground/background; measured focus frames; original35/85profiles; unresolved35background solver evidence; rename/reference; actual gzip file input; SVG/PNG/CSV/fingerprint/map exports; reviewed MTF48→96 pupil refinement; and existing Bokeh/Image Simulation. The reviewed MTF rerun produced a separate partial profile with1valid and1unconverged result, leaving2068other planned slots not evaluated. Original data was preserved. A new small profile generated28/28measurements with0failures. Existing bokeh render completed in0.23s; the480×309 monochrome geometric chart render completed. No browser console errors were observed in the inspected run. CSS desktop viewports1440×1000 and1920×1080 were tested and temporary overrides reset.

Actual screenshots are in [the screenshot folder](phase3c/screenshots/); actual browser-export files were parsed/checked (PNG signatures/chunk CRCs, SVG XML and CSV quality/units). No screenshot was populated with fabricated optics. Browser artifacts were downloaded from actual UI/worker execution, not manufactured by Node.

![Helios dashboard](phase3c/screenshots/01-overview-fingerprint.jpg)
![Optical response inspector](phase3c/screenshots/17-final-optical-inspector.jpg)
![Unresolved solver evidence](phase3c/screenshots/16-protocol-unresolved.jpg)

Reproduce:

```sh
npm test
node scripts/optical-dna-dashboard/demo.cjs
node scripts/optical-dna-dashboard/benchmark.cjs
python3 -m http.server 8000
# Open the app and phase3c/browser-validation.html; run/download actual evidence.
node scripts/optical-dna-dashboard/import-browser.cjs /absolute/path/to/actual-download.json
npm test
python3 scripts/optical-dna-dashboard/write-docs.py
```

## Remaining limits / Phase4 acceptance recommendation

Contours/peak detection remain unqualified; edge intensity does not have blanket convergence.35mm background matched defocus is unresolved within the observed domain, not globally impossible. Relative weights are not calibrated radiometry; there is no T-stop/color/flare/manufactured-lens certification. Focus sweeps currently retain geometric moment representations/profiles rather than intensity rasters for every frame; no intermediate frames are invented. The dashboard does not invent raw spot/wavefront/contour/iris-blade visualizations. Cold large imports/exports still incur strict-validation/serialization cost. The profile library is session memory, and per-metric refinement remains limited to axes already exposed by the scheduler.

Phase4 can reuse the immutable index, condition selectors, bounded chart plans, map renderer, identity and eligibility modules. Require explicit matched units/definitions/calculation methods, validated normalization, declared A/B/C conditions and independent per-descriptor convergence. Missing/unqualified components must remain missing/unqualified, never zero or automatically scored. Add paired-profile state and comparison operations only after approval; validate equivalence/invariance and actual browser exports before acceptance. No user-facing Comparator, artistic weights, match percentage, Target Editor, merit function, optimizer, Lens Scaling Tool, manufacturing engine, flare or Lens Family Manager was implemented.

Stop after Phase3C and await approval.
''')
print('Created five Phase3C reports from actual recorded evidence.')
