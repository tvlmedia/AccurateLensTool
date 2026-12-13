# Phase 3C — Optical DNA Dashboard

Build **20261213-dna3c**. Live application: https://tvlmedia.github.io/AccurateLensTool/ . The final delivery message records the committed/published hash; no self-referential commit hash is invented in this report.

The existing tab is now an inspection workspace with all11 sections: Overview, Sharpness, Bokeh, Swirl and Cat-eye, Intensity Distribution, Focus Transition, Illumination, Aberrations, Chromatic Behavior, Aperture Behavior, Measurement Quality. Generation remains separate and uses the existing scheduler. Scientific calculations, original metric definitions, numerical tolerances and optical prescriptions remain unchanged. The application build stamp is updated; backend physics sources are not refactored.

## Delivered architecture and definitions

- [Architecture / Phase4 reuse](DASHBOARD_ARCHITECTURE.md)
- [Visualization definitions and eligibility](DASHBOARD_VISUALIZATION_DEFINITIONS.md)
- [Measured performance and memory scope](DASHBOARD_PERFORMANCE.md)
- [User guide / import, refinement and export](DASHBOARD_USER_GUIDE.md)

Implemented: exact global filters; actual-condition overview and reusable fingerprint; MTF/frequency/field graphs; measured sensor-space response placement; physical/isotropic/energy/field display conventions; enlarged native-map inspector; optical-versus-sensor and foreground-versus-background inspection; swirl/cat-eye component progressions; area-corrected intensity/energy profiles; measured vergence frames; illumination/aberration/chromatic/iris views; quality/sampling/convergence inspection; explicit historical solver evidence; reviewed targeted ray/pupil refinement; immutable profile revisions/reference selection; lossless import/export; SVG/PNG/CSV/display-map/fingerprint exports. Tables, chart series and map transfers are bounded/lazy.

New files: five modules under `js/optical-dna-dashboard` (`model`, `repository`, `charts`, `response-view`, `ui`), `assets/optical-dna-dashboard.css`, six dashboard scripts (`demo`, `benchmark`, `check`, `check-browser`, `import-browser`, `write-docs`), these five reports, and recorded artifacts under `phase3c`. Existing HTML, Optical DNA UI bridge, coordinator/browser loader, build stamp, current browser checks, test runner and roadmap/validation docs are updated. The complete committed file list is available in the delivery commit.

## Actual demonstrations

| Demonstration | Scientific measurements | Valid | Unconverged | Insufficient | Unsupported | Failed | Not evaluated |
|---|---:|---:|---:|---:|---:|---:|---:|
| helios | 2070 | 1090 | 814 | 108 | 0 | 0 | 58 |
| 35 | 158 | 50 | 39 | 45 | 12 | 8 | 4 |
| 85 | 158 | 57 | 71 | 13 | 12 | 0 | 5 |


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
