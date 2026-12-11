# Phase 1 validation results

Development validation on 2026-12-11. These are mathematical, internal engine consistency and bounded numerical tests. No independent LensSim, manufactured Helios, OMIT design, measured coating/dispersion or complete optical-bench certification has been performed. A valid measurement is not a claim of absolute physical accuracy.

## Automated coverage

Final `npm test` completed with exit code0. The existing optical report explicitly says partial/pending checks are NOT passed; those limitations remain and are not upgraded by a successful regression-run exit code. The external original ZMX SHA-256 was rechecked after the final run and still matches the authoritative hash below.

`npm test` invokes all existing application checks plus optical-dna/check.cjs, scaling.cjs, check-workers.cjs and check-browser-reference.cjs. Existing syntax/dependency/sample, sensor, fixed-aperture, physical image geometry, forward/backward reciprocity, spectral, radiometric, wave-kernel, chart-render and bokeh checks remain in the suite. package.json has no separate build/lint command; syntax checks cover the new modules. The test runner is the only modified existing code file.

New checks cover registry integrity and frozen stable IDs/units; typed failures and reserved IDs; exact JSON-safe contracts; strict schema/version/hash/tamper rejection; independent snapshot restoration including undefined/NaN/Infinity/negative zero/BigInt/Date/sparse arrays/typed arrays; nested source immutability after success/failure/cancellation; analytic thick-lens EFL; deterministic configuration/seed identities; axis-specific field normalization; circular/near-circular undefined orientation; known ring and rotated filled-ellipse centroid/covariance/axes; valid zero energy versus missing moments; finite near-zero/angular convergence; explicit non-power-of-two request17 remaining17; FFT-limit rejection; forbidden material fallback and CA NO; cancellation mid-ray-loop; independent single metric isolation; and fully scaled versus fixed-gate reference cases.

Rotated uniform-ellipse tests validate covariance rotation mathematics independently of optics. Optical radial reuse is restricted to rotationally symmetric prescriptions/pupils, not asserted for decentered mechanics. Existing full 3D ray tests remain the optical foundation; this does not add a new independently certified arbitrary-field MTF model.

Node one/two worker_threads and reversed field/metric order produce exact equal values, quality, cache identities and measurement hashes within that runtime. The actual Chromium157 browser same-source worker run also passed one/two-worker exact equality. Its committed artifact agrees with Node at abs/rel1e-10: observed maximum absolute difference3.3306690738754696e-16 and relative difference4.1571229008947064e-14. This is measured parity on six representative nodes, not a universal cross-platform bitwise guarantee. Portable SHA-256 agrees with Node on known ASCII/Unicode/long vectors.

## Helios demonstration

Original ZMX SHA-256 `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5` is unchanged. The parsed lossless reference and full development profile are committed in fixtures. Source glasses remain approximate nd/Vd models. Wavelength587.5618nm differs from the Phase0 original reference589.3nm; the small EFL difference is not a lens edit.

Gate36.70×25.54mm; diagonal0/.5/1; focus800mm by sensor-plane paraxial placement; isolated zero-size emitter10000mm; intensity1; physical circles unchanged; seed42. No raster grid image is used to measure bokeh. The emitter is independent of analysis focus/object distance.

The profile contains 94 results, 658,916 serialized UTF-8 bytes. Quality counts: 65 valid, 18 unconverged, 1 not_evaluated, 8 insufficient_sampling, 2 unsupported. Strict export/import round trip passes. Unsupported nodes remain null with explicit status.

| First-order quantity | Result |
|---|---:|
| EFL at587.5618nm | 58.598948545943mm |
| Nominal F-number | 2 |
| Physical-stop paraxial equivalent | 2.026299268734 |
| Finite working stop equivalent | 2.185257093699 |
| Nominal EPD | 29.299474272972mm |
| Entrance pupil from S1 | 25.676172454245mm |
| Nominal exit pupil diameter | 28.653329582143mm |
| Exit pupil from last surface | −19.228426831570mm |
| BFL | 38.078232332716mm |
| S1-to-evaluation sensor at800mm focus | 82.352477574777mm |
| Paraxial magnification | −0.076524329418 |
| Nominal paraxial NA | .25 |

Stop radius9.575mm differs from nominal marginal height≈9.7015mm; the discrepancy is flagged, not corrected. The actual F-number ID explicitly means the documented paraxial physical-stop proxy. Real-ray effective F-number remains unsupported.

| Diagonal field | Major / minor moment axes mm | Equivalent moment diameter mm | Shape status | Captured relative energy | Energy status |
|---|---|---:|---|---:|---|
| center | 2.135248656 / 2.133326015 | 2.134287119 | valid | 6.62197064769e-06 | valid |
| diagonal-0.5 | 2.009623306 / 1.552563699 | 1.766371476 | valid | 4.75085298456e-06 | valid |
| diagonal-1 | 0.686967031 / 0.361639267 | 0.498431794 | insufficient_sampling | 4.78657242354e-07 | insufficient_sampling |

The corner distribution is cropped by the detector and has low accepted support. Its reported partial moments are diagnostic, not full bokeh-contour character. Center orientation is null (eigengap .000900835 < .05). Half-diagonal orientation≈−55.0273° is identifiable but unconverged at .1° tolerance; its consecutive changes≈.484°/.111° fail. A moment orientation alone does not establish swirly character.

## Convergence evidence

Bokeh levels4096/8192/16384 use exactly28,672 attempts per field (the sum of the three explicit passes), or86,016 over three fields, shared by compatible derived metrics. Each level records its actual counts. Separate geometric pupil/count requests add49,152 attempts. Eighteen MTF calls and one PSF call are recorded; no automatic budget adaptation occurs.

Center captured power at4096/8192/16384 =6.621057650223177e−6 /6.619231655284261e−6 /6.621970647692396e−6; raw transmitted counts1813/3625/7253. Energy and center/half moment axes pass the stated unit-specific development tolerances. Some earlier levels have low support; their quality remains recorded. The current gate requires sufficient final support and passing consecutive numerical differences, rather than automatically vetoing every result with a low-support earlier level. A stricter production recipe can require sufficient support at every level.

| Field | Max absolute MTF change48→96 | Required tolerance | Result |
|---|---:|---:|---|
| Center | .0110382143514 | .01 | unconverged |
| Half diagonal | .0208220160953 | .01 | unconverged |
| Corner | .0147352957250 | .01 | unconverged |

Comparisons24→48 also fail. Phase0's≈.024 observation is a warning benchmark, not an accepted tolerance. Full curves at5/10/20/40/80lp/mm remain in JSON. Corner PSF at cap512 is sampling-limited and returns null/unconverged; raising the cap is not presumed to fix it. beamOmega raw geometric illumination remains unconverged because boundary refinement is not exposed; an explicit convergence request for it is unsupported.

## Temporary geometric similarity tests

No user-facing scaling tool or finished35/85mm designs were added. The test-only spherical fixture transform scales radii, thicknesses/gaps, clear apertures, offsets/obscurations/mechanical edges and linear fields; full similarity also scales gate/conjugate distances. Glass and nominalF2 stay fixed, and the original source hash stays unchanged. Aspherical/transformed cases outside this spherical recipe are rejected.

| Target | Scale | EFL mm | Nominal EPD mm | BFL mm | Stop-equivalent F/# |
|---|---:|---:|---:|---:|---:|
| 35mm | .597280341516 | 35.000000000000014 | 17.5 | 22.743379612011 | 2.026299268734 |
| 85mm | 1.450537972253 | 84.99999999999997 | 42.5 | 55.233921914883 | 2.026299268734 |

Full-similarity moment size follows k (relative tolerance1e-7), covariance follows k² (absolute tolerance1e-8mm²), integrated relative energy ratio1 and proposal acceptance difference0. EFL/pupils/BFL relative tolerance1e-10; F-number/magnification absolute1e-10. These are numerical similarity assertions, not a declaration that all raw bokeh nodes are converged.

With the same fixed Mini LF gate and unscaled800/10000mm conjugates, half-diagonal moment diameters are .468831037mm (35mm) and4.108428710mm (85mm), aspects1.763736818 and1.156319311. They correctly differ, and remain raw/unconverged. Infinity FOV diagonals≈65.1365° and29.4716°. Fixed-lp/mm MTF or diffraction at unchanged wavelength is not expected to be geometrically invariant and is not certified by these tests.

## Measured performance

Apple M4 Max, Nodev24.16.0, single thread. Two warmups, repeated medians; setup excluded except context creation. Full raw repetitions/ranges/runtime/configuration are in fixtures/phase1-benchmark.json. Fresh context in a row label means raw component caches are cold, not that setup time is included.

| Operation | Median ms | Repeats |
|---|---:|---:|
| context creation including private backend/snapshots/hashes/builds | 5.41054 | 11 |
| single first-order metric existing context | 0.26021 | 31 |
| direct LLE first-order build matched wavelength | 0.00692 | 51 |
| single MTF metric nrd48 monochrome center fresh context | 5.43483 | 11 |
| direct LLE MTF nrd48 matched center | 5.19692 | 11 |
| single bokeh second moments 4096 attempts fresh context | 6.94771 | 11 |
| registry 10000 getMetric lookups | 0.03737 | 11 |
| three selected metrics end-to-end fresh context | 11.59867 | 7 |
| three-metric profile generation fresh context | 16.84971 | 7 |
| profile assembly with component ray caches already populated | 6.01704 | 11 |
| bokeh energy convergence 4096/8192/16384 full work | 30.37854 | 7 |
| numeric convergence comparison only (three scalar levels) | 0.00100 | 51 |
| small profile strict serialization including hashes/validation | 3.82654 | 11 |
| 94-result demo serialization including hashes/validation | 23.51225 | 7 |
| 94-result demo deserialize and strict validation | 16.65837 | 7 |

Phase0 reported direct first-order .01371ms, three-wavelength edgeMTF48 6.33192ms and one4096-attempt bokeh source4.03025ms. Those were different wavelengths, focus, fields, finite source and raster workflow. They are retained as historical baseline, not a matched speedup comparison. The table therefore includes matched direct monochrome LLE builds/MTF alongside core costs. Matched direct/core MTF medians are close; timer/JIT variability prevents interpreting small differences as an engine speedup. First-order wrapper overhead pays explicit metadata/hashing/validation; it does not calculate unrelated expensive metrics. The profile assembly and strict JSON costs are real additional work. Registry lookup is a hot microbenchmark, not a throughput guarantee.

## Limitations and Phase2 gate

No manufacturing constraints/collision solver; no invented focus groups or missing mechanical apertures; no coating substitutes; model glass dispersion is approximate. Finite-gate captured moments differ from intrinsic untruncated source shape. No complete real-ray F-number, transmission-weighted beamOmega, stable contours/circularity/cat-eye/swirl scores. No certified edge PSF or silently relaxed MTF tolerance. Deterministic sampling does not supply statistical confidence intervals. Existing bokeh power is relative isotropic-source transport, not absolute photometric calibration. Synchronous legacy calls cannot be interrupted mid-call. Cross-runtime parity evidence is bounded.

Recommended Phase2: versioned approved explicit Profile Maker recipes, persistent worker execution, cache/memory limits, cancellation/progress and auditable export. Acceptance: immutable source/design, exact documented budgets, no promotion of limited nodes, unchanged units/normalization, deterministic order-independent results, convergence and held-out verification, tests/build checks still passing. No Comparator/Target Editor/Optimizer/weights until separately approved. Phase1 stops at a local commit; no push or Phase2 work.
