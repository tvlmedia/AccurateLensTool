# Flare Simulator

The Flare Simulator tab extends the existing Spectral & Flare DNA workbench. It uses the same native prescription tracer and spectral energy accounting; the preview does not draw decorative ghost sprites or boost individual paths.

## Start an experiment

1. Load a lens in the editor and click **Use current lens**, or load the independent **Original Helios copy**. This creates a working copy. Native automatic apertures can be frozen using the existing checkbox; their dimensions are estimates, not measured mechanics.
2. Set the sensor width/height, or click **Use selected camera sensor**. Using the current lens also copies the selected camera sensor when available. Sample lens buttons preserve the experiment's sensor until you change it.
3. Drag the light on the direction pad. Its coordinates are incoming ray directions, not a predicted source position on the image. Arrow keys move 1°, Shift+arrows move 5°, and Home centers the light. The range selector changes the pad's angular span. Lights can illuminate the lens from outside the camera field of view.
4. Choose a distant source with angular radius, or a finite-distance source with a disk emitter. Source power is relative. A distant source uses total incident power through an axial reference disk; a finite source uses radiant intensity and solid-angle weighting. These conventions are different: identical numeric power does not mean identical irradiance at the lens.
5. Choose equal-energy illumination, an ideal blackbody temperature, or a sourced spectrum through the advanced JSON editor. The wavelength selector offers 1, 3, 7 or 21 visible samples, as well as an advanced custom grid. Coating tables and material models must cover that grid.
6. Click **Trace light source**. The calculated workload is displayed automatically. **Auto trace after changes** debounces edits and runs after releasing the light. Runs are serialized, use the configured work/time caps, and can be cancelled. Increasing the ray count costs time; increasing map resolution alone does not increase ray sampling.

The preview can show the primary source, all ghosts, their linear sum, or one selected reflection path. It uses the per-wavelength sensor maps, source spectrum and configured detector sensitivities. The default RGB detector is illustrative; it is not the measured spectral response of a camera. The ray inspector shows actual stored traced coordinates, not reconstructed decorative paths.

## Energy and display

Raw maps store integrated cell power. The preview converts that power to relative irradiance per mm², integrates detector channels, and then applies display exposure, optional Reinhard mapping and the sRGB transfer function. Changing exposure, color/luminance, grid or highlights never changes the traced profile. **Fit light exposure** chooses a global display gain from the 99.5th percentile of positive light luminance; it preserves all path ratios and leaves raw results unchanged. The preview preserves the physical sensor aspect ratio and displays +y upward.

Sensor boundary cells are resampled using their intersection with the physical sensor. This retains sensor-contained power when a map cell straddles the sensor edge. Spatial detail remains limited by the source map resolution; a larger display cannot recover lost detail. Sensor power outside the configured numerical map bounds remains missing and is flagged in **Map capture**. No display normalization replaces that missing power. Partial wavelength runs contribute only their actually evaluated samples, without renormalizing the remaining wavelengths.

A local JPEG/PNG/WebP can serve as a **photo backplate**. It is center-cropped, decoded from sRGB and added to the simulated light in linear light. Its alpha is composited over black in linear light. Backplate exposure is independent of simulated-light display exposure. **Backplate only** uses the same display transform for comparison. This feature is an illustrative composite: the photograph is not retraced through the lens, its scene radiance is unknown, and it may already contain flare. No file is uploaded.

**Save preview PNG** exports the current display including enabled overlays and the optional photo. **Export raw linear image** exports the currently displayed spectral checker image or the raw RGB sensor projection without display exposure, photo or tone mapping. Exporting a profile preserves the prescription, full spectral configuration, raw maps, quality and provenance.

## Numerical stability

**Independent sampling check** repeats the current baseline using a different seed and up to twice as many rays, preserving the original profile. It reports changes in transmission, ghost power, ghost/primary ratio, centroid and moment diameter, including individual paths. The original work/time caps remain in force; an incomplete check is marked partial. At the maximum ray count only the seed changes.

This is a numerical sensitivity study, not a confidence interval or physical calibration. Similar answers can share missing physics. Sparse or zero samples do not establish that a ghost is absent. The existing per-path energy/spatial quality flags remain visible and are not replaced by a decorative success badge.

Sweeps retain independently traced frames. Selecting a frame restores that frame's actual source, aperture and spectral configuration. Changing the lens/configuration/coatings clears incompatible sweep frames. A new trace stops playback. Source mutations are rejected while a long operation is active, including image rendering and sampling verification.

## Model scope

Supported scope includes native refracting geometry, the configured reflection pairs, scalar Fresnel/coating transmission and reflection, material absorption models, physical aperture clipping, explicitly supplied absorbing baffles and optional generic sensor specular reflectivity. The path inspector and accounting report omitted paths and numerical failures.

Not included: surface/bulk scattering, a complete veiling-glare model, barrel reflections, diffraction stars, physical cover-glass geometry, full polarization propagation or coherent thin-film layer design. Synthetic coating presets are experiments, not historical coating measurements or manufacturing recipes. Existing angular/spectral coating tables can represent measured data with explicit provenance.

Matching a particular real lens requires trustworthy geometry, coatings, mechanics and reference captures at controlled source angles and apertures. This update adds no claim of measured-lens validation.

## Verification

```sh
npm run test:flare-simulator
```

This covers controlled spectral detector integration, physical sensor orientation, conservation under sensor-edge resampling, partial wavelength runs, combined-view linearity, analytical Fresnel plate power, independent seed selection, operation locks/cancellation and sweep-frame state.

For the actual Chrome UI test, serve the repository and provide an installed Playwright Core path if needed:

```sh
python3 -m http.server 33023 --bind 127.0.0.1
FLARE_PLAYWRIGHT=/path/to/playwright-core FLARE_URL=http://127.0.0.1:33023/ npm run test:flare-browser
```

The browser test checks source motion, auto trace, finite sources/blackbody controls, display invariance, photo comparison, sweeps, sampling checks, cancellation/recovery and mobile width. `FLARE_ARTIFACTS` selects an output folder; the default is `/private/tmp/flare-simulator-browser`. The existing spectral foundation, paths, analysis, quality and saved browser/Node parity checks also remain applicable.
