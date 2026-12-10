# AccurateLensTool

Browser-based optical lens analysis, copied from [LightOn Plus Lab Lens](https://lens.lightonpluslab.com/) with the maker’s permission as reported by the repository owner.

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Use an HTTP server rather than opening index.html directly so Web Workers can load.

## Features

Imports CODE V `.seq`, Zemax sequential `.zmx`, and CSV/TSV lens tables. Includes sample designs, lens editing, ray tracing, spot diagrams, MTF, PSF, encircled energy, relative illumination, glass catalogs, and lens export. Calculations run in the browser.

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
