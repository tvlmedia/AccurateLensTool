# Synchronized visual lens comparison

The existing Chart V4 review now has an interactive visual comparison before the numerical family table. It uses preserved image assets only; no new ray tracing, lens optimization or prescription changes were performed for this update.

## Controls

Choose any lens for A and B, and one shared aperture condition. View the full1000-practical bokeh scene, background/foreground scenes, the full unannotated optical chart, chart centre/halfway/outer-star crops, or isolated centre/halfway/sensor-corner bokeh spots.

- Slide: drag the divider with mouse or touch. Its focused handle also supports arrow keys, Home and End.
- Side by side: show both complete images without stretching them.
- A/B flip: switch images with the button or Space while the image area is focused.
- Zoom/pan: both images use the same transform. Use +/−, Ctrl+scroll, or double-click; drag to pan when zoomed.
- Fullscreen: preserves the lens and aperture controls; Escape exits. A CSS fallback is available where native fullscreen is unavailable.
- Swap A/B or restore the original Helios R3 to A.
- Copy comparison: preserves selected lenses, condition, view, exposure, mode, divider, zoom/pan, branch, scale and corner in a relative-site URL. Clipboard fallback provides a selectable link.

The existing numerical tables, full detail panels and NL/EN four-page overview PDFs remain available. Print preparation waits for both comparison images and the existing detail panels.

## Comparison conditions

Both sides share one stored aperture condition. No images are silently substituted for numerical-only conditions. F2 is a calculation condition, not measured T2. M1 F2.667 remains a conditional T2.8 scenario.

Full chart comparison uses the unannotated optical PNGs. The readable annotated chart remains linked separately. Centre/halfway/corner views use existing exact384px crops. The halfway crop is fixed at50% sensor diagonal; outer chart stars are near77% of the half diagonal, not the actual sensor corner. There is no digital registration or optical sharpening.

Full bokeh scenes retain20f native focus and their explicit source setup. Sources are re-aimed per lens to image positions; this is not a fixed-world comparison. Exposure changes use the existing shared-reference display variants.

Single bokeh points use preserved256px maps. Common-mm mode preserves physical size relative to the other selected lens. Shape mode fits each spot separately and is explicitly not a physical-size comparison. Both modes retain individual display gain and recentre the spot for inspection; they do not establish equal transmission. Coarse64x64 repeat qualification does not qualify every256px detail. Whole optical support includes light outside the sensor.

## Verification

The automated private Chrome check covers220 image/condition/lens modes,242 arbitrary lens pairs at both apertures, single-point scale/source combinations, all chart corners, source resolution/aperture identity, self-comparison pixel equality, shared exposure selection, mouse and touch divider dragging, keyboard controls, synchronized pan/zoom, missing conditions, late image responses, share-link restoration, fullscreen, print preparation and mobile overflow. The original viewer regression check also passed240 numerical-table modes and220 image/exposure modes.

The592 pre-existing visual/PDF assets have unchanged SHA-256 values. Full technical reports, raw arrays and native prescriptions remain in the preserved local research archive.
