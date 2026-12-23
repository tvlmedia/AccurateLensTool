# Spectral and Flare workspace guide

The tab is now named **Flare Simulator**. See the [interactive simulator guide](../FLARE-SIMULATOR.md) for the new light controls, color preview, photo backplate and independent sampling study. The underlying spectral model described here is retained.

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

1. Open Spectral & Flare DNA. Use the current prescription or load an independent original Helios/Phase5 copy. The workspace source/sensor define the experiment. Freeze native auto apertures only with the explicit checkbox; these remain estimated dimensions.
2. Select wavelengths, source X/Y direction, physical stop and sampling. The advanced editor supports custom quadrature/SPD, finite/extended sources, detector tables/manual WB, explicit material assumptions, sensor reflectivity with provenance, selected pairs, bounds/seed/time/workers and explicit baffles. Apply that configuration. Presets cover400–700nm; out-of-domain data throw.
3. Assign synthetic presets only to external air/glass interfaces, or edit individual surface records with provenance and optional locks. Cemented interfaces need an explicit compatible model.
4. Click Trace light source to display the workload and evaluate, or inspect the workload separately first. Inspect primary acceptance/loss factors, absolute ghost energy, omitted/unresolved ledger entries and each energy/spatial quality label. Ranking does not certify unqualified values.
5. Isolate a pair to inspect actual traced forward/reverse paths, reflecting encounters, weights and sensor intersections over native surface cross sections. Missing recorded examples are not proof that a path is absent.
6. Choose aggregate, primary, selected path or linear addition. Exposure changes only cached display. Raw power/maps stay unnormalized. Spectral checker/uniform chart rendering traces each wavelength through native backward LLE, with absorption/coatings and existing cosine/PDF integration. Source/ghost compositing converts cell power into irradiance; chart/source are independent light contributions.
7. Review a sweep separately before running: horizontal/vertical/diagonal, physical aperture, per-wave spectrum, source distance or explicit sensor on/off. At most two workers evaluate separate frames. Scrub/play actual evaluated frames; no path interpolation. Cancel preserves partial work/quality.
8. Keep a reference and compare F1/F2/F3 only with compatible conditions. Define explicit scalar/curve/path/spectral-ratio targets, scales, losses and weights. Missing required measurements leave merit unavailable. A bounded coating run requires a minimum positive primary throughput and selected locked/bounded surface groups.
9. Export compact profile+raw maps, configuration or raw linear spectral image. Profile import restores the preserved source/configuration copy. It never writes original files.

Headless example:

```js
const SF = require('./js/spectral-flare');
const c = SF.createConfiguration({
  wavelengthsNm: [486.1327,587.5618,656.2725], weights: [1,1,1],
  source: { angleDeg:[10,0], referenceRadiusMm:30 },
  sampling: { rays:2048, seed:42 },
  paths: { mode:'double', selectedPairs:[[11,9]], maximumPairs:128 }
});
const plan = SF.plan(lens, c); // explicit native apertures required
const profile = await SF.evaluate(lens, c, {signal});
const bytes = SF.serialize(profile);
const restored = SF.deserialize(bytes);
```

Other APIs: Configuration.create/serialize/deserialize/input/presetGrid; materialDispersion; Radiometry.fresnel/alpha/materialTransmission; Coatings.create/evaluate/assign; enumerate/trace (public ray uses explicit positionMm, direction, wavelengthNm and positive relative power; native lens units are converted); Color.integrate/display; sweep; Analysis.fieldConfiguration/compatible/compare/compareSweeps/relativeThroughput/target/evaluateTarget; Registry; Optimizer.parameters/optimize; Image.render; Mechanics.fromManufacturing (diagnostic). Browser and Node use the same CommonJS scientific modules. For headless two-worker sweeps, the internal Node transport uses Worker Threads. A scene itself uses one native context.

```sh
node scripts/check-all.cjs
node scripts/spectral-flare/study.cjs
node scripts/spectral-flare/check-quality.cjs
node scripts/spectral-flare/benchmark.cjs
# Local HTTP server + externally installed Playwright/Chrome:
node scripts/spectral-flare/browser-e2e.cjs
node scripts/spectral-flare/check-browser.cjs
node scripts/spectral-flare/document.cjs
```

No measured camera color, calibrated T-stop, proprietary coating, scatter/diffraction stars or manufacturing readiness is promised.
