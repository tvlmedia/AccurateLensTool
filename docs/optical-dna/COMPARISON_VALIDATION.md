# Actual comparison validation — Phase 4

The Phase 3C prerequisite was verified at commit bb061fb25e86cfc611f7d41fd77a2986db4a0260, build 20261213-dna3c. Its implementation/architecture, Phase 3B.2 implementation/character validation, actual dashboard modules and compact scientific/transport schema were reviewed. All 26 existing scripts passed again before implementing Phase 4. No prerequisite blocker was found.

Original file SHA-256 remains `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5` and imported prescription hash `f36b7ad34cd0ee4a9c79e83eee3884a90b1d07e327035cb776aff36f0c45b93b`. All new scientific profiles use the existing Maker/LLE engine. Actual recorded data and solver logs are in [phase4](phase4/), including strict compressed profiles, versioned comparison results, validation/performance JSON, browser worker evidence and screenshots. Temporary 35/85 spherical scaling and S1 radius +0.1% are validation fixtures only. No candidate optimization or independent manufactured-lens validation occurred.

| Candidate against Helios | Requested pairs | Qualified | Eligibility counts |
|---|---:|---:|---|
| helios | 238 | 140 | {'qualified': 140, 'unsupported': 12, 'unconverged': 78, 'missing_measurement': 8} |
| independent | 238 | 48 | {'qualified': 48, 'unsupported': 12, 'provisional': 85, 'unconverged': 85, 'missing_measurement': 8} |
| 35 | 238 | 0 | {'provisional': 105, 'calculation_failure': 4, 'unsupported': 12, 'insufficient_sampling': 52, 'missing_measurement': 9, 'unconverged': 52, 'incompatible': 4} |
| 85 | 238 | 0 | {'provisional': 125, 'unsupported': 12, 'unconverged': 91, 'missing_measurement': 10} |
| perturbed | 238 | 0 | {'provisional': 137, 'unsupported': 12, 'unconverged': 81, 'missing_measurement': 8} |

The acquisition has 238 scientific measurements/profile at requested F2/F2.8, positions 0/0.5/1, Mini LF, 587.5618nm, physical focus800mm and foreground400/background10000mm. Detailed character uses 16384/65536 budget levels and retained native32² center/corner maps; MTF uses24/48 pupil grids. Source qualities stay visible. A new measured low-budget vergence sweep is retained for original/35/85 fixtures; these sweep moments remain unconverged.

Self-comparison gives exact zero for compatible finite scalar/curve residuals. Identical maps give exact zero in synthetic/native self replay where expected. Missing, unsupported, unconverged and invalid inputs do not become qualified because identities match. Independent seed7 versus seed42 preserves identical first-order EFL but nonzero stochastic moment/profile changes. Component-wise observed budget changes are retained beside residuals; they are empirical numerical evidence, not statistical confidence intervals or independent-error propagation. Representative numbers/qualities are in `validation.json` and the complete comparison artifacts; missing corner measurements never become zero.

The controlled S1 radius +0.1% fixture has a distinct prescription identity, no invalid-geometry status in the executed profile, and traced nonzero residuals. `geometry-validation.json` also checks axis/edge gap extrema analytically for these coaxial spherical clear domains, including iris-adjacent spaces; this is not a mechanical housing/tolerance certification. Direction was measured, not assumed. The reference object/file hash remains unchanged. This demonstrates sensitivity only, not a recommended optical design.

| Candidate | Protocol | Branch | Solver status | Candidate focus mm | Candidate source mm | Residual |
|---|---|---|---|---:|---:|---:|
| 35 | B | foreground | converged | 477.8239160817023 | 238.91195804085112 | -5.975290701121239e-08 |
| 35 | B | background | converged | 477.8239160817023 | 5972.798951021279 | -5.975290701121239e-08 |
| 35 | C | foreground | converged | 800 | 209.2461613042029 | 0.0003674052496842606 |
| 35 | C | background | unresolved | 800 | None | None |
| 85 | B | foreground | converged | 1160.4303111889574 | 580.2151555944787 | -4.589262733722954e-09 |
| 85 | B | background | converged | 1160.4303111889574 | 14505.378889861968 | -4.589262733722954e-09 |
| 85 | C | foreground | converged | 800 | 539.637390959399 | 7.306368350645798e-05 |
| 85 | C | background | converged | 800 | 1390.5506364594619 | -6.319952167510579e-05 |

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

## Final release checks

All 30 automated suites passed; see [complete test output](phase4/test-results.txt). Chromium/Node source identities, alignment, conditions, eligibility and request keys agree exactly. 134640 numeric components agree within existing absolute/relative 1e-10 tolerance; maximum observed absolute difference 3.469446951953614e-18. Exact result-content hashes are individually verified; runtime and last-bit numeric differences are retained.

The narrow-viewport override was not applied by the browser integration: actual width stayed 1728 pixels. Desktop layout was inspected; an independently verified narrow mobile breakpoint is a remaining manual check. The screenshot name reflects the actual desktop test.

![Reference and candidate fingerprint](phase4/screenshots/02-fingerprint.jpg)

![Native response comparison](phase4/screenshots/13-shape-energy-response.jpg)
