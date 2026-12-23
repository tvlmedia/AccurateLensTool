# Flare Simulator

The Flare Simulator tab extends the existing Spectral & Flare DNA workbench. It uses the same native prescription tracer and spectral energy accounting; the preview does not draw decorative ghost sprites or boost individual paths.

## Quick start

1. Load a lens in the editor and select your camera sensor there.
2. Open **Flare Simulator**. Optionally drag the yellow light to change its direction.
3. Click **Render**. The simulator picks up the current editor lens automatically and fits the preview brightness. Click **Save image** to export the visible result.

The recommended defaults are 8,192 rays per wavelength, seven visible wavelengths (400–700 nm), a 128 × 128 sensor map, a distant point source at 12° / 3°, spectral color and Reinhard highlights. These are practical preview settings, not physical calibration. The current lens's stop is preserved. Native automatic apertures are frozen as estimated dimensions. Map bounds match the selected sensor so its available map resolution is used fully. Display gain changes preserve raw power and path ratios.

The current editor lens is refreshed when it changes. The selected camera sensor is followed automatically until you explicitly set custom sensor dimensions or apply advanced JSON. Selecting a built-in lens example or importing a profile in Advanced uses that explicit source instead.

**Advanced settings & optical analysis** is closed by default. It contains source examples, ray and wavelength settings, coatings, physical emitter controls, numerical diagnostics, independent sampling checks, sweeps and raw exports. You do not need to review a workload or select a source before the normal Render flow. A local background photo has its own optional disclosure beneath the render controls.

## Advanced experiments

The detailed controls remain available. Change the wavelength grid, source geometry/power, illuminant, sensor, aperture or sampling, then render. Coating/material tables must cover the selected wavelengths. A distant source uses total incident power through an axial reference disk; a finite source uses radiant intensity and solid-angle weighting. Equal numeric power across those conventions does not imply equal irradiance at the lens. Default RGB sensitivities and coating presets are illustrative unless replaced by measured data with provenance.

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
