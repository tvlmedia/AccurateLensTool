from pathlib import Path
import json
r=Path('docs/optical-dna');d=r/'phase5';v=json.loads((d/'validation.json').read_text());perf=json.loads((d/'performance.json').read_text());browser=json.loads((d/'browser-parity.json').read_text())
def write(name,text):(r/name).write_text(text.strip()+'\n')
write('LENS_SCALING_MATHEMATICS.md','''# Optical lens scaling mathematics

Headless `js/lens-scaling/index.js`, version `lens-scaling/1.0.0`, candidate schema 1.0.0, application build `20261214-scaling5`. Uses the existing LLE engine and lossless DNA snapshots; no second ray tracer.

At the explicitly recorded physical reference wavelength, calculate infinity EFL f from the source prescription. Set s = targetEFL / f. A radius R becomes sR; a plane uses R=0 and remains a plane. Derived curvature becomes c/s. All supported local optical dimensions (center thickness, air spaces, circular/rectangular aperture dimensions/offsets/obscuration, optical edge radius, imported semi-diameter and coordinate translations) multiply by s in their existing length unit. Derived surface/group positions follow transformed thicknesses/coordinate translations. Units M/C/I remain unchanged; reported physical quantities are converted to mm through LLE.unitMM.

LLE conventional sag is c r²/(1+sqrt(1−(1+k)c²r²)) + a2 r² + Σ asp[j] r^(4+2j). Therefore a2 divides by s, asp[j] multiplies by s^(−3−2j), and dimensionless conic k is unchanged. For corresponding x,y, z_scaled(sx,sy)=s z_original(x,y). Numerical tests sample 101 corresponding radial locations on a conic plus A2/A4/A6/A8 example. Normalized Q surfaces, odd-power arrays, freeforms/Zernike, diffractives and special surfaces have different conventions and are explicitly unsupported in this release, not treated as conventional coefficients. Translations in supported decenter DTOs transform, angles do not; complete transformed geometry/DNA qualification remains unsupported and candidate creation is blocked for them.

Glass objects, private/catalogue dispersion, exact index tables, refractive indices, physical wavelengths/weights, topology, ordering, stop identity and material transitions are retained. The object-infinity sentinel remains infinity rather than a scaled physical finite object. No diffraction invariance is claimed: wavelengths are unchanged, absolute fixed-lp/mm MTF and wavefront error in waves need not be invariant.

Mode A scales the selected sensor, physical object/source distances, finite emitter size and selected sensor offset along with the optics. Mode B preserves the selected physical sensor and measurement conditions; imported finite object distance is preserved unless an explicit new focus convention is selected. Height-defined prescription fields scale in A; angles stay angles. Actual DNA fields use the selected physical gate, without inventing image-circle coverage.

EFL agreement tolerance is 1e−8 × max(1,targetEFLmm) mm. Current six-factor and 35/85 examples meet this directly to floating precision, so no factor correction or individual-radius fitting is applied. Explicit iris changes and sensor-plane refocusing are recorded separate operations and are not claimed reversible by reciprocal geometric scaling.

F-number conventions: requested nominal, original nominal, original/scaled physical-stop-equivalent paraxial F/#, physical stop radius, nominal pupil EPD and physical-stop-equivalent EPD are distinct. LLE gives nominal marginal ray height h at the stop and nominal F/# N; the physical-stop equivalent is N|h|/r_stop. Its corresponding paraxial pupil diameter is EFL/N_stop. Target mode multiplies only the scaled circular stop radius by N_stop/N_target, then rebuilds and verifies it to absolute 1e−9. Other openings are never enlarged. The paraxial on-axis bundle is checked against those openings; clipping remains a reported limitation even when the stop-equivalent target is reached. This is neither a real-ray unobstructed aperture nor a calibrated T-stop.

Focus modes: preserve the geometrically scaled prescription plane; infinity paraxial refocus; paraxial sensor-plane refocus at a physical object distance; equivalent object distance × s; or an explicit sensor offset. Original, scaled and selected image-plane positions and subsequent movement are reported separately. There is no invented internal focusing mechanism or realistic breathing model. A DNA recipe separately records its actual paraxial focus; it does not silently inherit arbitrary preview defocus.
''')
write('SCALING_PROPERTY_REGISTRY.md','''# Scaling property registry

The executable source of truth is `js/lens-scaling/registry.js`; transformations and unknown-property checks are in `index.js`. All native data is cloned losslessly. Unknown properties are retained unchanged, explicitly listed as unsupported, and block candidate creation; arbitrary opaque `metadata` / `extensions` are preserved without assigning optical meaning.

| Category | Properties | Rule |
|---|---|---|
| Linear surface dimensions | r, t, cir, rex, rey, obs, adx, ady, edg, zsd | × s; object t is external finite/infinity condition as documented; r=0 remains plane |
| Inverse length | a2, derived curvature 1/r | / s |
| Higher dimensional coefficients | asp[j] = A_(4+2j) | × s^(−3−2j) |
| Dimensionless / topology | k, sto, ell, pim, zfix, decType, retTo | preserve; zfix is imported aperture-mode flag, not axial position |
| Coordinate translations | dec.XDE/YDE/ZDE and XOD/YOD/ZOD | × s; geometry qualification of decentered systems unsupported |
| Angles | dec.ADE/BDE/CDE; AN field x/y | preserve |
| Field heights | OB/IM/RI field x/y | × s only for geometric-similarity prescription conditions |
| Field metadata | wt, vux, vlx, vuy, vly | dimensionless, preserve |
| Chief-aim coordinates | cra[].x/y | × s; cra surface/field/wavelength/zoom indices preserve |
| Pupil specification | EPD | × s; FNO/NA/NAO dimensionless preserve; unsupported types reject |
| Materials | glass, gcat, glassSubs, indexTable, prv | preserve complete material/dispersion records |
| External spectral conditions | wl, wtw, ref | physical nm / weights / index preserve |
| Lens model and flags | dim, ca, apMode, fieldType, tel, wid, hasImage | preserve; M/C/I supported, CA and aperture semantics not replaced |
| Unsupported optical forms | qbfs, qcon, odd, oddR, ff, dif, sps; reflective folds | explicit unsupported; no guessed coefficients |
| Multiple configurations / imported focus table | zoom.n > 1, nonnull focus table | unsupported; no interpolation of zoom/group motion |
| Native provenance | title, fileName, info, warnings, label, apertureLockSource, zenvd, zoom metadata | retain; candidate title changes only on explicit independent creation |
| Standard mechanical interfaces | mount configuration outside prescription | never × s; PL/LPL fixed flange or explicit custom setting |
| Unknown fields / surface / lens / pupil / decenter entries | any unclassified property | preserve and block until classified |

A cemented material transition is a shared surface whose glass-after changes to the next material. Its identity/order is preserved, rather than inserting an air space. Derived z positions, BFL and track are recalculated, not treated as arbitrary cached source numbers. Unknown stored cached positions are not guessed.
''')
write('SCALING_GEOMETRY_VALIDATION.md','''# Scaling geometry validation and guardrails

`geometry.js` uses LLE.buildSystem and LLE.sag. It never repairs, clamps, takes absolute thicknesses or enlarges apertures to make a lens pass. Candidate creation reruns geometry/property checks, EFL and declared mechanical checks; source snapshots remain immutable.

Checks cover finite dimensional inputs, single explicit stop, positive glass center thickness, nonnegative ordered air spacings, positive finite circle/rectangle openings, obscuration, edge-radius containment including aperture offset, sag validity across the declared radius, glass-to-glass/material and air/iris clearances, and user guardrails. An iris must have air before and after it; it cannot be inside a glass medium. The source Helios shared cemented interfaces remain intact.

For adjacent coaxial spherical surfaces, the sag-difference derivative has constant sign on a shared radial domain; minimum separation occurs at axis or edge. Both endpoints are evaluated, including iris-adjacent spaces. For conic/even-polynomial surfaces 4097 radial locations screen the entire common declared radial domain; individual sag domains use 1025 locations. Numerical screens are not interval certificates between samples. Offset openings use an enclosing radial domain so checks are conservative over possible overlap. Unseen mounting rings, unknown outer diameters and annuli outside common declared domains remain unverified. Clear optical semi-diameter is not asserted to be the manufactured edge.

Results distinguish invalid_geometry, intersecting_geometry, unsupported, guardrail_failure and valid_mechanically_unverified. Passing does not establish manufacturing feasibility. Coincident air boundaries are warnings; zero glass thickness and surface/air/iris collisions are failures. Complex/decentered unsupported geometry blocks candidate creation.

Optional user limits: minimum center/edge thickness, airgap, absolute radius and rear clearance; maximum diameter/track. Blank means no invented universal manufacturing threshold. A required rear clearance with no supplied envelope is unverified and blocks creation. Values apply to the stated optical/edge domains and chosen physical plane, not an unknown production housing. These are screening guardrails, not a full manufacturing constraint system.

Actual temporary failure fixtures are recorded in [controlled-failures.json](phase5/controlled-failures.json): positive-center near-zero edge thickness, intersecting surfaces, invalid spherical sag, negative air spacing, too-small declared mechanical diameter, unsupported odd coefficients, declared rear-envelope interference and iris inside glass. Each failure leaves its original source unchanged and blocks creation or raises an explicit validation error.
''')
write('SCALING_MECHANICAL_INTERFACES.md','''# Scaling mechanical camera interfaces

Optical distances use an S1-centered +Z frame. The report separately gives optical BFL, rear surface vertex, sampled furthest optical extent, selected sensor plane and mount flange plane. Flange position = selected sensor plane − flange focal distance. Rear intrusion is max(0, furthest declared optical extent − flange position). User axial clearance = allowed camera rear depth − intrusion. The extent uses 257 radial sag samples per declared optical/edge surface; complex extrema between samples are not certified.

PL flange focal distance stays 52 mm and LPL stays 44 mm, independent of s. Source: [ARRI LPL Mount specifications](https://www.arri.com/en/cine-systems/cine-camera-components/lens-mounts-and-adapters/lpl-mount). A custom mount requires explicit physical dimensions. Flange distance is not optical BFL; no radius/gap is forced to make them equal. A rear group may extend behind the flange if an actual camera envelope permits it.

No Mini LF camera-side radial housing/filter/adapter envelope is supplied. Therefore default mechanical compatibility is unverified. A supplied axial envelope can detect interference or pass only that declared axial screen; it does not certify mount compatibility. Selecting a rear clearance limit without an envelope blocks candidate creation as unverified. Glass geometrical clearance and unverified mechanical packaging are separate statuses. Neither a PL/LPL name nor a positive BFL establishes production readiness.
''')
rows='\n'.join('| '+c['name']+' | '+format(c['scale'],'.10f')+' | '+format(c['achieved']['eflMm'],'.8f')+' | '+format(c['achieved']['calculatedParaxialFNumber'],'.8f')+' | '+format(c['achieved']['physicalStopEquivalentEntrancePupilDiameterMm'],'.6f')+' | '+format(c['achieved']['bflMm'],'.6f')+' | '+format(c['achieved']['trackMm'],'.6f')+' | '+format(c['achieved']['maxOpticalDiameterMm'],'.6f')+' |' for c in v['candidates'])
dna='\n'.join('| '+c['name']+' | '+str(c['dna']['measurements'])+' | '+str(c['dna']['quality']['valid'])+' | '+str(c['dna']['comparisonCompleteness']['counts'])+' |' for c in v['candidates'])
bench='\n'.join('| '+x['operation']+' | '+format(x['medianMs'],'.3f')+' | '+format(x['p95Ms'],'.3f')+' |' for x in perf['rows'])
write('SCALING_VALIDATION_RESULTS.md',f'''# Actual scaling validation — Phase 5

Prerequisites: Phase 3C implementation/validation and Phase 4 implementation/validation were reviewed, including actual Dashboard, Comparator, existing spherical fixture transform and earlier similarity study. Starting commit 843be08d47d4d3e576621a548782ec9587df9dba, build 20261214-dna4. All 30 pre-existing suites passed before implementation. Existing individual measurement limitations and prior browser-export/narrow-viewport limitations are retained, not prerequisites for new optical qualification.

Scientific profile schema 2.0.0, lossless compact envelope 3 and comparison schema 1.0.0 are unchanged. Optical/material/core identities stay unchanged; the scientific backend retains its existing 20261213-dna3c build identity. New independent candidate schema is 1.0.0, scaling version lens-scaling/1.0.0, application build 20261214-scaling5.

Original file SHA-256 `{v['originalFileSha256']}` and original prescription hash `{v['sourceHash']}` remain unchanged. Actual candidates use the supplied original glass records/topology. Current source reference wavelength is 589.3 nm: EFL58.6002269859 mm, nominal F2, calculated physical-stop equivalent F2.0264272107. Earlier 587.5618 nm DNA results are different conditions, not conflicting focal-length calculations.

| Candidate / aperture mode | Scale | EFL mm | Stop-equivalent F/# | Equivalent EPD mm | BFL mm | Track mm | Maximum optical diameter mm |
|---|---:|---:|---:|---:|---:|---:|---:|
{rows}

Native candidate JSON, compatible existing ZMX/SEQ exports, individual reports and surface CSVs are in [phase5](phase5/). Names identify starting prescriptions, never final production OMIT designs. Native JSON preserves exact snapshots/provenance/hash and has strict roundtrip validation. Existing external exporters may round model-glass coefficients/numbers: separate external roundtrip relative EFL tolerance is 1e−5, not a relaxation of the native scaling tolerance. Exporter notes remain attached in UI. External software interoperability is not independently certified.

All four candidates pass the declared spherical optical-domain geometry screen with mechanical compatibility unverified. Explicit paraxial F2 changes only the physical iris. Both modes show other apertures limiting the on-axis paraxial bundle; equal stop-equivalent F2 does not certify an unobstructed F2 lens.

| Candidate | Actual DNA measurements | Valid source measurements | Comparison eligibility counts |
|---|---:|---:|---|
{dna}

Acquisitions use existing Fast Character plus Quick first-order/MTF/illumination/aberration metrics, F2, fixed Mini LF, diagonal0/0.5/1, physical focus800mm, sources400/10000mm and589.3 nm. They are actual newly executed scheduler work, with sampling statistics stored, not relabelled Phase 4 profiles. Full profiles and strict comparator results are retained. A valid source measurement does not automatically make a cross-condition pair qualified. Current comparisons remain provisional/unconverged/unsupported/missing as appropriate.

35mm corner: retained illumination estimate is zero with unconverged engine-boundary sampling; Character acceptance at both source branches is insufficient_sampling/no_positive_optical_contribution. There is no claimed complete Mini LF coverage or proof of globally zero light. 85mm corner center-normalized illumination estimate is approximately0.6031, still unconverged; foreground proposal acceptance≈0.24066 (valid under that definition), background≈0.28015 (unconverged). Proposal acceptance is not calibrated throughput or sensor coverage. Aperture target changes do not eliminate clipping. BFL35≈22.7436mm creates rear intrusion behind a nominal flange; actual camera envelope remains unverified. The newly executed 35mm matched-background search is still `{v['new35MatchedBackground']['status']}`; not globally proven impossible.

Geometric similarity at s=0.5/0.75/1/1.25/1.5/2 verifies EFL, nominal EPD and BFL scale; physical-stop F/# and magnification stay invariant; normalized recorded ray paths, distortion percent, covariance/s², moment diameter/s and pupil acceptance stay consistent at matched physical conditions. All use fixed589.3 nm. Direct scalar relative tolerance1e−10; ray-path absolute normalized tolerance1e−7; geometric moment/covariance/distortion tests1e−7. Original→35/85→original dimensions agree within1e−9 lens units. Scale2→0.5 returns exact source fields in its direct test. A2/even-polynomial sag correspondence is checked to1e−12 relative scale at101 radii, with conic/material preservation and exact native asphere serialization. These geometric tests do not assert diffraction or fixed-sensor character invariance.

## Performance

Thirty sequential Node trials per operation; milliseconds. Existing LLE layout preparation is included in complete preview, browser paint is excluded.

| Operation | Median ms | P95 ms |
|---|---:|---:|
{bench}

Actual browser preview/roundtrip timings and measured DNA job timing are in browser-evidence.json. Initial inspected full UI preview took56.5ms including worker and rendering. Four final worker roundtrips are recorded individually. These are not tracing-only or calibrated browser-memory benchmarks. Full/reference DNA remains explicitly reviewed expensive work.

Actual Chromium/Node parity: {browser['checkedComponents']} checked numeric components, maximum observed absolute difference {browser['maximumAbsoluteDifference']}; source/prescription/preview hashes exact. Tolerance remains existing1e−10 absolute/relative. Four browser native export/import roundtrips, ZMX/CSV exports, real101-measurement candidate acquisition with36864 primary attempts, original source acquisition and Comparator provenance pass. Native UI export was downloaded and strictly validated. Browser checked overlay, normalized display, fixed/full sensor, physical F2, blocked edge guardrail and explicit editor replacement. Existing bokeh render completed1source/4096attempts in0.10s; existing480×309 monochrome chart render completed. No observed app console errors in inspected runs. Seven actual screenshots were saved. The browser disconnected during the final batch; retained actual image bytes were subsequently recovered and saved after reconnection. The final explicit B/C wavelength selector and workload were checked in the UI. No narrow mobile breakpoint is independently certified.

Reproduce: `npm test`; `node scripts/lens-scaling/validate.cjs`; `node scripts/lens-scaling/benchmark.cjs`; `python3 scripts/lens-scaling/browser-server.py`, then open localhost:8001/docs/optical-dna/phase5/browser-validation.html, Run and Save actual worker evidence; `node scripts/lens-scaling/check-browser.cjs`; `python3 scripts/lens-scaling/write-docs.py`. The collector is loopback-only, explicit and development-only; no production telemetry or automatic upload.

![85mm absolute overlay](phase5/screenshots/02-85mm-overlay.jpg)
![35mm explicit paraxial F2](phase5/screenshots/03-35mm-paraxial-f2.jpg)
''')
write('LENS_SCALING_USER_GUIDE.md','''# Lens Scaling user guide

Open **Lens Scaling**. Choose/load original supplied Helios, current optical editor or active DNA profile prescription. A private immutable source snapshot is created; it does not replace the editor. Native candidate JSON can be imported separately into the session candidate library.

Set target EFL and record the reference wavelength (blank uses imported reference). Choose Mode B fixed selected sensor for lens development, or Mode A scaled sensor/test distances for geometric similarity. Mini LF defaults to36.70×25.54mm; presets, current selected sensor and custom width/height are available. Choose original aperture preservation or explicit calculated paraxial F/# target. Nominal requested F/# is kept distinct from imported and calculated aperture. Other clear openings stay unchanged.

Select scaled prescription plane, infinity/physical/equivalent-object sensor-plane refocus or offset. Mechanical mount settings are independent; PL/LPL flange distances stay fixed. Only enter camera allowed rear depth and engineering limits if you intend those assumptions. Unknown camera envelope stays unverified. Blank guardrails mean no universal limit is invented.

Click **Calculate scaling preview**. Inspect first-order source/scaled values, geometry/coverage/mechanical warnings and full property audit. Surface table includes radii, curvature, thickness, optical versus mechanical diameter, glass and iris change. Default side-by-side layouts use existing LLE geometry on a common absolute-mm scale; optional overlay identifies blue original/orange scaled, and normalized view is explicitly dimensionless y/EFL,z/EFL. Different colored optics may overlap in the overlay; that is not an overlap within one prescription.

Create a named independent candidate only after preview. Unsupported/intersecting/invalid/guardrail failures disable creation. Multiple candidates can coexist in session memory; source and active editor remain unchanged. The separate explicit replace-editor button is the only scaling action that replaces it; source/candidate snapshots remain retained. Export native candidate JSON to persist the library item; there is no automatic persistent Lens Family Manager.

Choose Quick/Fast Character/Full/Detailed Character/Reference Character, measurement role and wavelength convention, then Review DNA workload. Scaling-reference convention uses the verified scaling wavelength. Existing B/C acquisition convention explicitly measures587.5618 nm on Mini LF with point sources; it never relabels earlier589.3 nm measurements. B/C solved acquisition requires Character DNA, not a Quick recipe. Inspect actual recipe focus/source and budget; then Run reviewed measurements. Recipe focus is separately constructed paraxial sensor-plane focus; arbitrary preview plane offsets are not silently treated as that recipe. No setting edit starts expensive measurement work.

Measure the original source as reference, or independently select an existing reference, then Send measured candidate to Comparator. Build A comparison explicitly or use existing B/C solve/review/acquisition workflow at its supported conditions. Geometrically scaled sensor profiles are different formats and remain incompatible under the current fixed-format Comparator; no automatic sensor-format transformation is invented. Source qualities and missing coverage remain visible; there is no match score.

Exports: native candidate JSON (lossless, dedicated Scaling import); existing ZMX/SEQ prescription writers (read notes and rounding limits); current preview report JSON; current preview surface CSV. Prepare export, then click the visible download link. Candidate export follows selected library item, preview report/CSV follows current reviewed preview, which can differ. The existing general file opener handles SEQ/ZMX; native candidate JSON belongs to Scaling import. External software compatibility is not certified.
''')
write('PHASE_05_IMPLEMENTATION.md','''# Phase 5 — Optical Lens Scaling

Application build **20261214-scaling5**, headless scaling/candidate schema1.0.0. Live application: https://tvlmedia.github.io/AccurateLensTool/ . The delivery message records the published commit.

Implemented separate configuration/property registry, immutable prescription transformation, LLE optical recalculation, geometry screening, mechanical interface handling, independent candidate creation, scheduler/Dashboard/Comparator integration and dedicated user workspace. No second ray tracer, optimization, target editor, artistic weights, match score, glass substitution, automatic repair, advanced manufacturing system or family manager was added.

New files: five modules under `js/lens-scaling` (registry/geometry/index/service/UI), scaling CSS, regression/validation/benchmark/browser/doc scripts, seven reports and actual candidate/profile/comparison/browser evidence under phase5. Updated application HTML/build delivery, small editor-replacement bridge, existing shared worker manifest/coordinator, DNA UI initialization and test runner. Comparator adds one explicit guard for requesting B/C acquisition from a Quick recipe. Roadmap, schema and validation reports are updated. The delivery commit gives the complete file list; unrelated user exports are excluded.

- [Scaling mathematics and conventions](LENS_SCALING_MATHEMATICS.md)
- [Audited property transformations](SCALING_PROPERTY_REGISTRY.md)
- [Geometry methods / controlled failures / guardrails](SCALING_GEOMETRY_VALIDATION.md)
- [Mechanical interface assumptions](SCALING_MECHANICAL_INTERFACES.md)
- [Prerequisites, actual35/85, DNA, similarity, browser and performance results](SCALING_VALIDATION_RESULTS.md)
- [User guide and persistence/export/integration](LENS_SCALING_USER_GUIDE.md)

Actual deliverables include35/85mm starting prescriptions with both preserved original physical aperture and explicitly adjusted paraxial F2. All retain original glasses/topology and reach target EFL at589.3 nm. Original Helios prescription and supplied file hashes are unchanged. The35mm does not establish Mini LF coverage: corner estimates/acceptance are unqualified or insufficient, and matched-background defocus remains unresolved. The85mm has measured corner support/illumination estimates but is not a certified full-gate production lens.

All 33 release suites pass: all 30 prerequisite suites plus scaling contracts/integration (including actual B solved-acquisition planning at the explicit587.5618 nm convention), actual recorded validation and real Chromium parity. Full release output is retained in phase5/test-results.txt. Native snapshots roundtrip exactly; existing external writer precision is reported separately. Seven actual browser screenshots and worker evidence are retained. A temporary browser disconnection was recovered; the retained actual regression screenshots were subsequently saved. No mobile-layout certification is claimed.

## Limits and Phase 6 architecture recommendation

Only coaxial spherical/conic/conventional even-polynomial optical scaling is qualified; decenter translations can be transformed but complex geometry and other aspheric representations block candidate creation. Polynomial geometry uses numerical radial screening, not certified intervals. Unknown outer mechanics/camera envelopes, material approximations, sampling/convergence, sensor-plane focus, diffraction and external export precision limits remain explicit. Nominal/physical-stop-equivalent F/# is not calibrated T-stop or guaranteed unobstructed aperture. Candidate library is session memory and source/profile/candidate artifacts must be exported for persistence.

Phase 6 should consume immutable candidate IDs, source hashes and scaling configuration as provenance, and pin qualified measured profile/Comparator components with exact conditions/units. A future target schema should distinguish physical constraints, artistic targets, numerical quality and unsupported values. Do not equate scaled geometry or absent measurements with an achieved target. Weights/merit/optimization need their own approval and validation. No Phase 6 feature is implemented here.

Stop after Phase 5 and wait for approval.
''')
print('Wrote seven Phase 5 reports from actual evidence.')
