# Flare Simulator

The Flare Simulator tab extends the existing Spectral & Flare DNA workbench. It uses the same native prescription tracer and spectral energy accounting; the preview does not draw decorative ghost sprites or boost individual paths.

## Quick start

1. Load a lens in the editor and select your camera sensor there.
2. Open **Flare Simulator**. Optionally drag the yellow light to change its direction.
3. Click **Render**. The simulator picks up the current editor lens automatically and fits the preview brightness. Click **Save image** to export the visible result.

The recommended defaults are 32,768 rays per wavelength, seven visible wavelengths (400–700 nm), a 128 × 128 sensor map, a distant point source at 12° / 3°, spectral color and Reinhard highlights. These are practical preview settings, not physical calibration. The current lens's stop is preserved. Native automatic apertures are frozen as estimated dimensions. Map bounds match the selected sensor so its available map resolution is used fully. Display gain changes preserve raw power and path ratios.

The current editor lens is refreshed when it changes. The selected camera sensor is followed automatically until you explicitly set custom sensor dimensions or apply advanced JSON. Selecting a built-in lens example or importing a profile in Advanced uses that explicit source instead.

**Advanced settings & optical analysis** is closed by default. It contains source examples, ray and wavelength settings, coatings, physical emitter controls, numerical diagnostics, independent sampling checks, sweeps and raw exports. You do not need to review a workload or select a source before the normal Render flow. A local background photo has its own optional disclosure beneath the render controls.

## Camera frame on the light pad

The cyan outline shows the selected sensor's field mapped back into source direction. A live label states whether the light's center is inside or outside that boundary. Lens and camera sensor changes refresh the boundary before rendering. Equal angular distances use equal distances on both pad axes; the vertical angular range depends on the pad aspect ratio.

The boundary is computed from 32 unclipped native chief rays through the actual lens, including finite-distance point-source geometry when configured. The aiming residual is checked. If the native boundary cannot be resolved, a dashed approximate rectilinear boundary is used and labeled approximate; if no valid fallback exists, the frame is unavailable. The outline represents image framing, not a guarantee of illumination or full-emitter visibility. Off-frame lights can still generate ghosts. The indicator describes the center of an extended emitter.

## Automatic budget for complex lenses

Render counts the requested double-reflection paths before execution and adjusts its preview budget automatically. For example, 25 refractive interfaces have 300 possible surface pairs; this previously exceeded the default cap of 128 and stopped rendering. The simple Render flow now includes all 300. It supports up to 1,024 requested paths, without silently selecting a subset.

To bound resource use, the automatic flow can reduce detector-map dimensions and ray count for more complex systems. Adjustments are recorded in the workload panel, while the path count, ray count and map size are shown below the preview. This reduces preview cost and can reduce spatial precision; it is not a convergence guarantee. The total path-map allocation estimate is bounded at 128 MiB, and the original execution/time limits remain in force. Explicit advanced path selections are preserved. Direct API plan/evaluate calls still use their explicit limits.

A completed sampling pass does not mean every native intersection resolved: unresolved ray branches remain in the quality/energy accounting and produce a visible preview-only note.

## Advanced experiments

The detailed controls remain available. Change the wavelength grid, source geometry/power, illuminant, sensor, aperture or sampling, then render. Coating/material tables must cover the selected wavelengths. A distant source uses total incident power through an axial reference disk; a finite source uses radiant intensity and solid-angle weighting. Equal numeric power across those conventions does not imply equal irradiance at the lens. Default RGB sensitivities and coating presets are illustrative unless replaced by measured data with provenance.

The preview can show the primary source, all ghosts, their linear sum, or one selected reflection path. It uses the per-wavelength sensor maps, source spectrum and configured detector sensitivities. The default RGB detector is illustrative; it is not the measured spectral response of a camera. The ray inspector shows actual stored traced coordinates, not reconstructed decorative paths.

## Energy and display

Raw maps store integrated cell power. The preview converts that power to relative irradiance per mm², integrates detector channels, and then applies display exposure, optional Reinhard mapping and the sRGB transfer function. The normal preview reconstructs each ghost's ray density using an energy-preserving Gaussian kernel, using the same bandwidth for its wavelengths. The bandwidth is based on footprint moments and effective samples and is bounded at 2.5 display-map cells. Each edge kernel is normalized so sensor-contained power is conserved. Unresolved point footprints are not broadened. Bilinear display interpolation avoids hard block enlargement.

This is numerical density reconstruction, not added optical scatter or diffraction. It reduces sampling noise while smoothing spatial detail; it does not establish convergence. The reported kernel widths make that tradeoff explicit. **Advanced → Reconstruction → Raw numerical cells** shows the original cell projection. The raw measurements, qualification and raw exports remain unchanged. Recommended sampling is four times higher than the original 8,192-ray preset, so rendering takes longer.

Changing exposure, color/luminance, reconstruction, grid or highlights never changes the traced profile. **Fit light exposure** chooses a global display gain from the 99.5th percentile of positive light luminance; it preserves all path ratios and leaves raw results unchanged. The preview preserves the physical sensor aspect ratio and displays +y upward.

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

The browser test checks the live camera frame and sensor refresh, source motion, auto trace, finite sources/blackbody controls, display invariance, photo comparison, sweeps, sampling checks, cancellation/recovery and mobile width. `FLARE_ARTIFACTS` selects an output folder; the default is `/private/tmp/flare-simulator-browser`. The existing spectral foundation, paths, analysis, quality and saved browser/Node parity checks also remain applicable.

The screenshot reproduction test is `npm run test:flare-density-browser` (with the same FLARE_URL/FLARE_PLAYWRIGHT environment settings). It renders the Helios at −18.9° / 21.7°, compares raw and reconstructed flux, checks reduced adjacent-cell variation, and captures both versions and the out-of-frame indicator. Reduced variation is a noise/display check, not validation against a real lens.
