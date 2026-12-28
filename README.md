# Timo’s Lens Lab

Browser-based optical lens analysis, copied from [LightOn Plus Lab Lens](https://lens.lightonpluslab.com/) with the maker’s permission as reported by the repository owner.


## Helios / OMIT family review

[Open the bilingual visual comparison](https://tvlmedia.github.io/AccurateLensTool/reviews/helios-v4/) for ten experimental designs against the original Helios R3 reference, full-resolution chart/bokeh images, isolated bokeh spots, focus details, numerical summaries and Dutch/English four-page overview PDFs. Calculation aperture settings are not measured physical T-stops.

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Use an HTTP server rather than opening index.html directly so Web Workers can load.

## Features

Imports CODE V `.seq`, Zemax sequential `.zmx`, and CSV/TSV lens tables. Includes sample designs, lens editing, ray tracing, spot diagrams, MTF, PSF, encircled energy, relative illumination, glass catalogs, and lens export. Calculations run in the browser.

## Stock Lens Builder

The **Stock Lens Builder** tab contains 13,381 catalog articles: 8,463 from Edmund Optics and 4,918 from Thorlabs, across all 420 discovered public Optical Lenses families. It can assemble 5,758 sufficiently documented spherical singlets and achromatic doublets, including mixed-supplier designs, with fixed glass geometry, editable orientation/air gaps, a physical iris and paraxial focus. Filter by supplier or search both together. Other articles remain searchable with explicit support limitations. Includes self-contained projects, ZMX/BOM exports and an independent copy into the optical editor. See [coverage, usage and validation](docs/stock-optics/README.md). Run `npm run test:stock-optics` for the focused checks.

## GitHub Pages

In repository Settings → Pages, select **Deploy from a branch**, branch **main**, folder **/ (root)**. The expected address is https://tvlmedia.github.io/AccurateLensTool/ once Pages is enabled.

## Origin and scope

Retrieved on 2026-12-09, asset version `6a1d9ebccd`. This is a copy of the publicly delivered browser application, not the maker’s original development repository. Build tools, source history, server configuration, and unserved source files are not included. `UPSTREAM.json` records original asset hashes. Guides link to the original website. Advertising is disabled in this copy. Original attribution and glass-data notices are preserved.

No new general redistribution license is asserted here. Permission from the maker was reported by the repository owner; its scope is not recorded in these files. Third-party data retains its own terms (the original application credits refractiveindex.info glass data as CC0).

## Validation

```sh
node scripts/check.cjs
```

Checks JavaScript syntax, local script dependencies, bundled sample parsing, and finite optical summaries and spot results. It does not establish accuracy against CODE V or OpticStudio.

## Sensor mode

Choose ALEXA Mini, Mini LF, GFX, VENICE, ALEXA 65, IMAX 15-perf, or a custom gate under **Lens data → Sensor mode**. Shows dimensions, crop factor, a gate preview and approximate FOV. Apply the sensor to set radial analysis fields; Undo restores the previous fields. See [sensor sources and limitations](SENSOR-SOURCES.md). Run `node scripts/check-sensor.cjs` for validation.

## Image Simulation — usable geometric monochrome core

The **Image Simulation** tab now loads the included TVL 6000×4000 focus/distortion chart automatically. You can replace it with a local JPEG, PNG or WebP. The chart is a physical object-space plane; the renderer traces sensor rays backwards through the loaded lens and samples that plane in linear light.

1. Load a supported lens and select a sensor under Lens data.
2. Open Image Simulation. Set the object distance and use **Fit chart to sensor** if needed.
3. Choose current, paraxial, sampled best on-axis focus, or a manual sensor offset.
4. Keep **Monochromatic**, choose output resolution and sample count, then **Render**.
5. Compare the original with the progressive optical output. Cancel, inspect at 100%, or export PNG. Optional **Auto-render after edits** schedules a new render when settings change.

The initial default is paraxial focus at the chart distance and centre-normalized relative exposure. Use **Physical exposure** to preserve aperture-dependent brightness. Aperture Apply changes both the pupil specification and the actual stop opening; other physical openings can still clip the beam. A focus sweep measures on-axis geometric RMS versus virtual sensor position, not internal focusing movements.

Supported backward geometry is currently centred, purely refracting systems, including engine-supported aspheres. Unsupported reflective, diffractive, tilted/decentred and general freeform systems fail explicitly. Rendering is monochrome: source sRGB is converted to linear luminance and stored at 16-bit precision. That is a documented source-radiance approximation, not spectral reconstruction. Source alpha is composited over black. Upright display is a 180° presentation rotation of the physically inverted sensor image.

No blanket physical-accuracy claim is made. Within this geometric monochrome renderer, spectral colour images, full wave-optics images, four diagnostic maps, flare, ghosts, stray light and arbitrary aperture blades remain unavailable. The separate Flare Simulator provides spectral reflection experiments as described below. Existing independent PSF/MTF analyses remain available. Full-chart output is computationally and memory intensive; it has not been stress-tested at the maximum resolution.

Run all automated checks with `npm test`; run the actual-browser worker checks at `/scripts/render-worker-smoke.html`. The validation inventory distinguishes passed, partial and pending checks in [docs/OPTICAL-VALIDATION.json](docs/OPTICAL-VALIDATION.json). There is no bundling/build step; this is a static application.

## Physical image geometry and viewer

Output defaults to the sensor aspect ratio (ALEXA Mini: 960×617 for a 960 px width). Disable matching to choose letterbox, a centred sensor crop, or explicit non-square pixel sampling. The viewer supports Fit, cursor zoom, drag-pan, fullscreen, A/B, registered split comparisons, linked navigation and pixel inspection. PNG exports the full original raster with physical pixel metadata, independently of zoom or pan. See [viewer decisions, tests and limitations](docs/IMAGE-VIEWER.md).

## Flare Simulator

The **Flare Simulator** opens with recommended settings and a single **Render** button using the current editor lens and camera. Technical controls are collapsed under **Advanced settings & optical analysis**. It provides a draggable light direction pad with a traced camera-frame outline and live in/out indicator, energy-preserving density reconstruction, finite/distant emitters, source power and blackbody temperature, 1–21 wavelength presets, sensor selection, spectral-color sensor previews, linear-light photo backplates, PNG/raw exports and independent sampling checks. It traces the existing physical reflection paths; display changes preserve raw power. Sweeps restore each frame's actual configuration, and cancellation also covers spectral image renders and sampling checks. See [usage, numerical checks and model limits](docs/FLARE-SIMULATOR.md). Run `npm run test:flare-simulator` for focused checks.

## Physical Bokeh Test Bench

Build `20261211-bokeh1` adds a separate **Bokeh Simulator** workspace: direct monochrome 3D point/disk-emitter tracing, six physical scenes, independent source/focus distances, physical stop controls, progressive workers, A/B configuration capture, linear diagnostics, directional pupil visibility and metadata-bearing PNG export. Sensor changes retain physical lens/source geometry. See [the implementation and validation report](docs/BOKEH-TEST-BENCH.md) and [browser benchmark](docs/BOKEH-BROWSER-BENCHMARK.json). Independent LensSim comparison remains pending; this is an experimental test bench with explicitly bounded support, not a certification of physical accuracy.

## Timo’s Lens Lab branding

Release `20261211-timos1` introduces the Timo’s Lens Lab identity, original blue lens icon, light/dark blue workbench theme, revised header, analysis navigation, form cards and workspace proportions. Original software and glass-data attribution is retained separately under Credits. The optical calculations and numerical inputs are unchanged; sample/export titles are renamed. Existing lens analysis, Image Simulation and Bokeh Simulator remain available.

## Optical DNA Profile Maker

Build `20261211-dna2` adds the **Optical DNA** tab: editable versioned Quick/Full/Reference recipes, inspectable workload plans, headless worker scheduling, paired sensor/unclipped bokeh moments, convergence and quality reports, cancellation, targeted reruns and strict local JSON import/export. Original prescriptions remain unchanged; only declared iris/sensor-plane settings change in isolated evaluation copies. Unsupported/failed/unconverged optical nodes remain visible. This is a development characterization tool, without independent physical lens validation or artistic matching/optimization. See [Phase2 implementation](docs/optical-dna/PHASE_02_IMPLEMENTATION.md), [recipes](docs/optical-dna/DNA_RECIPES.md) and [scheduler](docs/optical-dna/ANALYSIS_SCHEDULER.md).
