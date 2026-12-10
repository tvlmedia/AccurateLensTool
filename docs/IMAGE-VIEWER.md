# Physical aspect ratio and image viewer

## Root cause

The old renderer sampled the complete physical sensor into the requested raster. For ALEXA Mini Open Gate, that was 28.25 × 18.17 mm sampled into 960 × 640 pixels. Its physical pixel pitches were therefore unequal: the horizontal/vertical pitch ratio was approximately 1.0365. The optical coordinate mapping was consistent with a full sensor, but the preview and PNG were treated as ordinary square-pixel 3:2 images. The combination produced horizontal squeezing. The CSS preview also defaulted to 100% in a narrow pane and lacked navigation. Chart fitting preserved source aspect; it could crop chart edges as a cover fit, but did not independently stretch the source.

No radial distortion compensation or ray-tracer rewrite was introduced. Genuine lens distortion remains in traced positions.

## Physical output geometry

`js/image-geometry.js` defines the sensor/raster mapping, independent of the lens:

- **Match output aspect ratio to sensor** is on by default. Height = round(width × sensorHeight / sensorWidth). ALEXA Mini at 960 px width gives **960 × 617**.
- Width presets are 480, 960, 1920, 3840 and 6000, plus Custom. Height follows sensor size when matching is enabled.
- With matching disabled, **letterbox** maps the complete physical gate into a centred active raster rectangle with square physical sampling; samples outside that rectangle are masked, not ray traced.
- **Crop** selects the largest centred sensor subrectangle matching the requested output ratio. It changes the captured area intentionally, not sensor dimensions.
- **Non-square** samples the full sensor into the exact custom raster. Pixel aspect is explicit and is used by the viewer. PNG pHYs records pixel pitch without resampling the raster.

Integer raster rounding means matched full-sensor pixels can differ very slightly in physical pitch; the measured pitch and ratio are displayed and respected by the viewer/PNG metadata. No optical prescription, physical sensor size or source-plane size is silently changed when output resolution changes. Explicit Fit chart uses the effective gate, so deliberate crop mode fits the crop. Other modes preserve the full physical gate.

The shared geometry is passed to the actual chart and diagnostic integrators. Sensor coordinates, letterbox masks, pixel inspection and the registered reference therefore use the same mapping. Existing internal callers without a geometry object retain their previous API behaviour.

## Viewer

`js/image-viewer.js` and `assets/image-viewer.css` provide:

- Fit viewport/width/height, 1:1, reset, zoom buttons and numeric percentage.
- Cursor-anchored mouse wheel and Ctrl-wheel trackpad pinch zoom, click/drag pan and fullscreen.
- Manual zoom 10–1600%; Fit may go below 10% to show a full high-resolution original.
- Smooth or nearest-neighbor interpolation and a pixel grid at 800%+.
- Side by side, render only, original/reference only, A/B and vertical/horizontal draggable split.
- Linked normalized navigation between different-size source/output images.
- Pixel coordinates, raw sensor coordinates in mm and raw linear relative luminance for the monochrome output. Original-source inspection reports encoded RGB display samples.

The original source is held at its full decoded resolution for real 1:1 inspection. It is not replaced by a downscaled preview. A separate registered paraxial reference is sampled during rendering using the same output sensor coordinates, physical chart plane, offsets and tilt. This is a documented ideal central/paraxial projection; it is not a new optically traced image or exact non-paraxial reference. A/B and split use this registered reference. Uniform-source diagnoses do not supply a meaningful chart reference and cannot claim registered chart comparisons.

Navigation changes CSS transforms and display settings only. It never requests ray tracing, changes raw render accumulation or resamples the export buffer. Fit is initialized on the first progressive frame; subsequent frames retain manual navigation. Resizing/fullscreen refits an unmodified Fit view; a manually navigated view stays manual.

PNG export uses the original display-encoded render canvas at its original raster dimensions, not a viewport screenshot. The pHYs chunk is inserted/replaced with a correct CRC; IDAT pixel data is unchanged. Many external PNG viewers ignore non-square pixel metadata, so non-square mode remains explicitly labelled. Sensor matching or letterboxing is preferable for portable square-pixel PNGs.

## Validation

- `npm test` includes `check-image-geometry.cjs`: all six presets at all width presets, portrait sensor, exact Alexa 960×617, full-gate invariance, crop/letterbox/non-square modes, identity circles and squares, cursor-anchor invariance, PNG metadata and unchanged PNG pixel chunks.
- The real chart integrator regression verifies that letterbox samples are masked in both the optical image and registered reference.
- `/scripts/viewer-smoke.html` uses an identity circle/grid and a portrait original, with no optical engine loaded. It checks comparison modes, pixel grid, physical aspect, progressive navigation preservation and that canvas pixel hashes/dimensions do not change during viewer operations.
- Browser checks: ALEXA Mini preset yields 960×617; Double Gauss 50mm F2 renders at 240×154; Fit view, actual drag-pan, fullscreen and draggable split work. The PNG exported after viewer zooming to 800% remains **240×154**, with pHYs **8496×8476 pixels/metre** and all PNG CRCs valid.

All pre-existing automated checks pass. No bundler, linter configuration or build pipeline exists; the static JavaScript syntax/runtime suites are the applicable checks. Optical validation remains distinct from viewer geometry validation.

## Scope and limitations

No bokeh simulator, spectral renderer, diffraction, flare or ghosts added. No automatic surface aperture/physical lens-locking changes are included here: that earlier request remains separate and open. The existing automatic aperture assumptions can still affect lens geometry if analysis fields are explicitly changed; this viewer fix does not hide that separate issue.

The highest image sizes remain constrained by memory/compute limits. Registered reference is paraxial and therefore not an exact model for strong off-axis, high-tilt imaging. Browser trackpad/fullscreen behaviour depends on platform support. External programs may ignore PNG pixel aspect. The monochrome source-radiance approximation and broader optical validation limitations remain as previously documented.

## Modified files

- `index.html`, `assets/image-viewer.css`: geometry controls, width presets, viewer toolbar and stage.
- `js/image-geometry.js`, `js/image-viewer.js`: shared physical mapping, PNG metadata and display-only navigation.
- `js/image-simulation.js`, `js/diagnostic-output.js`: setup synchronization, full-resolution source, pixel inspection and viewer/export integration.
- `js/chart-render.js`, `js/render-core.js`, `js/render-pool.js`, `js/render-worker.js`: shared raster mapping, sensor masking and registered reference buffers.
- `scripts/check-image-geometry.cjs`, `scripts/check-chart-render.cjs`, `scripts/check-all.cjs`, `scripts/viewer-smoke.html`: geometry and viewer regressions.
- `README.md`, this report: usage and validation details.

`js/engine.js` and the sample prescriptions are unchanged in this task.
