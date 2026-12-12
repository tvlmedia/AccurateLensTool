# Phase 3B.2 validation evidence

Mathematical validation is separate from simulated lens validation; independent manufactured-lens validation remains pending. Original file SHA-256 remains `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5`. Preserved imported prescription hash remains `f36b7ad34cd0ee4a9c79e83eee3884a90b1d07e327035cb776aff36f0c45b93b`. Original glass data, physical apertures and prescription are unchanged.

Deterministic synthetic tests cover disk, ellipse, rotated/nearly-circular ellipse, bright rim, center bright, annulus, asymmetric clipped support, two intensity peaks, nonuniform weights, sensor crop, numerical crop and sparse samples. Analytic ellipse covariance (.64,.25), kurtosis2, disk fourth moment.125, uniform area-density ratio1, known radial CDFs and quantile intervals are checked. Translation by1e6 and isotropic scaling preserve normalized tensors within declared tolerances. Rotation/frame tests cover seven angles. Quantile midpoint estimates preserve enclosing intervals. Synthetic HDR95 disk area is checked to .08mm², and annular holes remain in loop representation. These do not qualify general optical contours. Annulus-area quadrature tests use4096 radial×64 angular points and tolerance.04 for discontinuous exact-region ratios; production tolerance is not loosened.

| Diagonal | Optical diameter mm | Sensor diameter mm | A | Elliptical edge/center | ESS |
|---:|---:|---:|---:|---:|---:|
| 0 | 2.134255 | 2.134255 | None | 0.967911 | 116023 |
| 0.25 | 1.986884 | 1.986884 | 0.106094 | 0.999268 | 102797 |
| 0.5 | 1.765894 | 1.765894 | 0.252817 | 1.102682 | 85849 |
| 0.75 | 1.512202 | 1.512202 | 0.402127 | 1.171953 | 67377 |
| 0.9 | 1.343136 | 1.343136 | 0.490496 | 1.185612 | 55112 |
| 1 | 1.217965 | 0.496033 | 0.553096 | 1.194478 | 45686 |


Table: actual direct Helios measurements at262144 attempts/seed42, nominalF2,focus800/source10000mm,point emitter,587.5618nm,MiniLF. They are raw measured values with sampling uncertainty; edge/center remains unqualified as an ensemble descriptor. The corner optical diameter (~1.218mm) and clipped sensor diameter (~0.496mm) differ substantially; sensor shape cannot stand in for optical character. Center A=None is an undefined radial direction, not zero anisotropy. Full field progression, physical iris, rejection counts, raw higher moments, circular/elliptical profiles and containment are in [helios-character.json.gz](phase3b2/helios-character.json.gz), including foreground400mm and representativeF2.8/F4 reduced-iris conditions. Other clear apertures remain fixed.

Profiles at64/128/256/512 bins and finite sources0/.1/5mm are recorded in [profile-sensitivity.json.gz](phase3b2/profile-sensitivity.json.gz). [synthetic-study.json.gz](phase3b2/synthetic-study.json.gz) separates kernel/grid/angle/threshold sensitivity, sensor/numerical clipping and computation timings. Actual Character none-versus-bare-interface weighting is recorded in [transmission-study.json](phase3b2/transmission-study.json): center relative mean contribution6.620544e−6→4.160762e−6, corner2.317583e−6→1.453616e−6; these are relative, not calibrated flux. Existing bare-interface/absorption physical tracer tests remain part of the full suite. Finite-source widening and weighted contributions are retained, not deconvolved or artistically corrected.

Actual Chromium workers export their results through [browser-validation.html](phase3b2/browser-validation.html). The actual downloaded evidence was imported by `scripts/optical-dna-character/import-browser.cjs`; Node did not manufacture browser outputs. Same-source replay validates101 legacy Quick measurements,6 new detailed descriptors,42 Fast Character recipe measurements, raw response cells, strict profile export/import identities and exact primary budgets. Largest new numerical difference was5.684341886080802e−14, within abs/rel1e−10. Legacy response raw-cell tolerance1e−16 and moment tolerance1e−10 remain unchanged. Browser B/C same-lens regression converges; independent verification shift is genuinely different after fixing a seed override uncovered during review.

Browser UI smoke testing used the built-in double-Gauss sample with explicitly locked estimated apertures (not the Helios scientific reference). Detailed F2.8 generated156/156 results with0failures, retained visible quality flags, displayed anisotropy and area-density previews, solved/applied C with unchanged candidate hash, and exercised a vergence sweep. Existing Bokeh Simulator completed4096 attempts in0.96s; Image Simulation completed its480×309 monochrome geometric chart render. No browser console errors were observed during the inspected run. Sample locked dimensions remain assumptions, not manufactured geometry.

![Actual browser protocol verification](phase3b2/browser-protocol.jpg)

![Actual browser worker validation](phase3b2/browser-validation.jpg)

Reproduce from repository root:

```sh
npm test
node scripts/optical-dna-character/study.cjs
node scripts/optical-dna-character/synthetic-study.cjs
node scripts/optical-dna-character/summarize.cjs
node scripts/optical-dna-character/pack.cjs
node scripts/optical-dna-character/transmission-study.cjs
node scripts/optical-dna-character/bin-study.cjs
python3 scripts/optical-dna-character/write-report.py
python3 -m http.server 8000
# Open phase3b2/browser-validation.html, Run, download actual evidence.
node scripts/optical-dna-character/import-browser.cjs /absolute/path/to/download.json
npm test
```

All24 scripts passed:22 existing suites plus character mathematics/integration/protocols and actual browser Character parity. They include deterministic shared passes, weighted tensors, bins/quantiles/orientation domains, immutable snapshots, exact Fast/Detailed work, retained maps, certified-vs-observed feasibility, B/C recipe application, cancellation, strict historic imports, default engine parity, Image Simulation and Bokeh Simulator. Remaining experimental descriptors are not silently promoted to valid.
