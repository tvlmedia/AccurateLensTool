# Helios / OMIT visual review

Ten experimental designs (11.8,18,22.8,28,38,48,58,68,88,108mm) are shown against the original digital Helios R3 58mm reference. The new58mm is a separate design. This public review preserves the existing numerical summaries and full1920px visual renders.

## Slide, side by side and A/B flip

Open the image comparison at the top. Choose any lens for A and B, select a shared aperture and pick a full scene or a detail view. Drag the divider, zoom/pan both images together, switch to side by side or A/B flip, go fullscreen, or copy a link to the current comparison. The slider supports mouse, touch and keyboard. Single bokeh offers common-mm size comparison and a separately labelled shape view.

See [comparison controls and interpretation](COMPARISON_VIEWER.md). Existing source images and PDFs are unchanged.

## Quick visual PDF

- `output/pdf/OMIT_Visual_Overview_NL.pdf`: Dutch, four A1 portrait pages.
- `output/pdf/OMIT_Visual_Overview_EN.pdf`: English, the same four pages.

Each aperture has one bokeh page (full1000-practical scene, single centre,50% diagonal,100% diagonal) and one chart page (full annotated chart, centre,50% diagonal, outer chart star). Full frames remain1920x1336px. Single maps are native256px. Chart zooms are exact384px crops. Large pages are intended for digital zoom or large-format print.

## Conditions and interpretation

F2 is a calculation condition, not a measured T2. M1 F2.667 is only a conditional T2.8 scenario. The two settings are kept separate.

Full bokeh scenes and the new isolated point-source renders use the exact same saved20f focus/iris operating states. Background is10m; foreground is half the native focus distance. Distances are measured from the first optical vertex. Ideal single points and finite scene emitters are explicitly different sources. Shape mode normalizes each spot's display gain and extent. The mm view uses a shared physical scale, while retaining individual gain; it does not compare transmission. Whole optical support is shown, including outside the sensor.

New point maps use two independent8,388,608-ray shifts per point. Repeat checks apply only at64x64 and integrated weight, not all256px detail or physical validation. No denoising, sharpening or artificial swirl was added. Original linear maps and execution records are preserved in the local study.

Charts use the same ideal source with matched central framing and one fixed saved centre-focus plane per lens. The50% crop uses a fixed sensor position. The outer star is near77% of the half diagonal, not the actual sensor corner. It is not digitally registered across lenses. The readable lens-data panel is an annotation, not optical sharpness evidence. MTF/PSF convergence limitations remain separately marked.

## Files

- `index.html`: bilingual comparison and numerical summaries; no local server dependency.
- `DETAILS_DATA.json`: source/profile identities, exact crop boxes, map bounds, normalization and repeat qualification.
- `details/bokeh`: native single-point display PNGs.
- `details/focus`: exact focus-chart pixel crops.
- `details/protocols`: public visual setup and result metadata; no native prescription.
- `renders`: full-resolution saved scene/chart PNGs, including bokeh exposure alternatives.
- `images`: existing numerical diagnostic plots and lens diagrams.
- `datasheets`: existing readable numerical comparisons.

The full technical archive, native prescriptions, raw arrays and original long research reports remain preserved locally and are not included in this visual publication. No prescription or original research result was modified. These digital studies do not establish production readiness, physical transmission, flare/coatings, camera colour, manufacturability, PL clearance or human preferences. There is no complete DNA percentage or declared production winner.
