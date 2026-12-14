# Actual scaling validation — Phase 5

Prerequisites: Phase 3C implementation/validation and Phase 4 implementation/validation were reviewed, including actual Dashboard, Comparator, existing spherical fixture transform and earlier similarity study. Starting commit 843be08d47d4d3e576621a548782ec9587df9dba, build 20261214-dna4. All 30 pre-existing suites passed before implementation. Existing individual measurement limitations and prior browser-export/narrow-viewport limitations are retained, not prerequisites for new optical qualification.

Scientific profile schema 2.0.0, lossless compact envelope 3 and comparison schema 1.0.0 are unchanged. Optical/material/core identities stay unchanged; the scientific backend retains its existing 20261213-dna3c build identity. New independent candidate schema is 1.0.0, scaling version lens-scaling/1.0.0, application build 20261214-scaling5.

Original file SHA-256 `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5` and original prescription hash `f36b7ad34cd0ee4a9c79e83eee3884a90b1d07e327035cb776aff36f0c45b93b` remain unchanged. Actual candidates use the supplied original glass records/topology. Current source reference wavelength is 589.3 nm: EFL58.6002269859 mm, nominal F2, calculated physical-stop equivalent F2.0264272107. Earlier 587.5618 nm DNA results are different conditions, not conflicting focal-length calculations.

| Candidate / aperture mode | Scale | EFL mm | Stop-equivalent F/# | Equivalent EPD mm | BFL mm | Track mm | Maximum optical diameter mm |
|---|---:|---:|---:|---:|---:|---:|---:|
| 35-preserve | 0.5972673111 | 35.00000000 | 2.02642721 | 17.271778 | 22.743638 | 46.508905 | 17.619386 |
| 35-target | 0.5972673111 | 35.00000000 | 2.00000000 | 17.500000 | 22.743638 | 46.508905 | 17.619386 |
| 85-preserve | 1.4505063269 | 85.00000000 | 2.02642721 | 41.945745 | 55.234551 | 112.950197 | 42.789937 |
| 85-target | 1.4505063269 | 85.00000000 | 2.00000000 | 42.500000 | 55.234551 | 112.950197 | 42.789937 |

Native candidate JSON, compatible existing ZMX/SEQ exports, individual reports and surface CSVs are in [phase5](phase5/). Names identify starting prescriptions, never final production OMIT designs. Native JSON preserves exact snapshots/provenance/hash and has strict roundtrip validation. Existing external exporters may round model-glass coefficients/numbers: separate external roundtrip relative EFL tolerance is 1e−5, not a relaxation of the native scaling tolerance. Exporter notes remain attached in UI. External software interoperability is not independently certified.

All four candidates pass the declared spherical optical-domain geometry screen with mechanical compatibility unverified. Explicit paraxial F2 changes only the physical iris. Both modes show other apertures limiting the on-axis paraxial bundle; equal stop-equivalent F2 does not certify an unobstructed F2 lens.

| Candidate | Actual DNA measurements | Valid source measurements | Comparison eligibility counts |
|---|---:|---:|---|
| 35-preserve | 83 | 32 | {'provisional': 30, 'calculation_failure': 2, 'unsupported': 6, 'insufficient_sampling': 20, 'missing_measurement': 4, 'unconverged': 19, 'incompatible': 2} |
| 35-target | 83 | 32 | {'provisional': 30, 'calculation_failure': 2, 'unsupported': 6, 'insufficient_sampling': 20, 'missing_measurement': 4, 'unconverged': 19, 'incompatible': 2} |
| 85-preserve | 83 | 31 | {'provisional': 31, 'unsupported': 6, 'unconverged': 34, 'missing_measurement': 4, 'insufficient_sampling': 8} |
| 85-target | 83 | 31 | {'provisional': 31, 'unsupported': 6, 'unconverged': 34, 'missing_measurement': 4, 'insufficient_sampling': 8} |

Acquisitions use existing Fast Character plus Quick first-order/MTF/illumination/aberration metrics, F2, fixed Mini LF, diagonal0/0.5/1, physical focus800mm, sources400/10000mm and589.3 nm. They are actual newly executed scheduler work, with sampling statistics stored, not relabelled Phase 4 profiles. Full profiles and strict comparator results are retained. A valid source measurement does not automatically make a cross-condition pair qualified. Current comparisons remain provisional/unconverged/unsupported/missing as appropriate.

35mm corner: retained illumination estimate is zero with unconverged engine-boundary sampling; Character acceptance at both source branches is insufficient_sampling/no_positive_optical_contribution. There is no claimed complete Mini LF coverage or proof of globally zero light. 85mm corner center-normalized illumination estimate is approximately0.6031, still unconverged; foreground proposal acceptance≈0.24066 (valid under that definition), background≈0.28015 (unconverged). Proposal acceptance is not calibrated throughput or sensor coverage. Aperture target changes do not eliminate clipping. BFL35≈22.7436mm creates rear intrusion behind a nominal flange; actual camera envelope remains unverified. The newly executed 35mm matched-background search is still `unresolved`; not globally proven impossible.

Geometric similarity at s=0.5/0.75/1/1.25/1.5/2 verifies EFL, nominal EPD and BFL scale; physical-stop F/# and magnification stay invariant; normalized recorded ray paths, distortion percent, covariance/s², moment diameter/s and pupil acceptance stay consistent at matched physical conditions. All use fixed589.3 nm. Direct scalar relative tolerance1e−10; ray-path absolute normalized tolerance1e−7; geometric moment/covariance/distortion tests1e−7. Original→35/85→original dimensions agree within1e−9 lens units. Scale2→0.5 returns exact source fields in its direct test. A2/even-polynomial sag correspondence is checked to1e−12 relative scale at101 radii, with conic/material preservation and exact native asphere serialization. These geometric tests do not assert diffraction or fixed-sensor character invariance.

## Performance

Thirty sequential Node trials per operation; milliseconds. Existing LLE layout preparation is included in complete preview, browser paint is excluded.

| Operation | Median ms | P95 ms |
|---|---:|---:|
| spherical prescription transformation | 0.127 | 0.228 |
| even asphere coefficient transformation | 0.124 | 0.198 |
| geometry validation | 0.224 | 0.446 |
| optical first-order + aperture/axial envelope | 0.199 | 0.294 |
| complete preview + LLE layout preparation | 2.357 | 3.450 |
| candidate creation + revalidation | 2.134 | 2.652 |
| native strict serialize/deserialize | 3.145 | 3.273 |

Actual browser preview/roundtrip timings and measured DNA job timing are in browser-evidence.json. Initial inspected full UI preview took56.5ms including worker and rendering. Four final worker roundtrips are recorded individually. These are not tracing-only or calibrated browser-memory benchmarks. Full/reference DNA remains explicitly reviewed expensive work.

Actual Chromium/Node parity: 1044 checked numeric components, maximum observed absolute difference 0; source/prescription/preview hashes exact. Tolerance remains existing1e−10 absolute/relative. Four browser native export/import roundtrips, ZMX/CSV exports, real101-measurement candidate acquisition with36864 primary attempts, original source acquisition and Comparator provenance pass. Native UI export was downloaded and strictly validated. Browser checked overlay, normalized display, fixed/full sensor, physical F2, blocked edge guardrail and explicit editor replacement. Existing bokeh render completed1source/4096attempts in0.10s; existing480×309 monochrome chart render completed. No observed app console errors in inspected runs. Seven actual screenshots were saved. The browser disconnected during the final batch; retained actual image bytes were subsequently recovered and saved after reconnection. The final explicit B/C wavelength selector and workload were checked in the UI. No narrow mobile breakpoint is independently certified.

Reproduce: `npm test`; `node scripts/lens-scaling/validate.cjs`; `node scripts/lens-scaling/benchmark.cjs`; `python3 scripts/lens-scaling/browser-server.py`, then open localhost:8001/docs/optical-dna/phase5/browser-validation.html, Run and Save actual worker evidence; `node scripts/lens-scaling/check-browser.cjs`; `python3 scripts/lens-scaling/write-docs.py`. The collector is loopback-only, explicit and development-only; no production telemetry or automatic upload.

![85mm absolute overlay](phase5/screenshots/02-85mm-overlay.jpg)
![35mm explicit paraxial F2](phase5/screenshots/03-35mm-paraxial-f2.jpg)
