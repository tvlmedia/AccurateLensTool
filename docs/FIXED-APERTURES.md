# Fixed physical apertures

Auto apertures previously served two purposes: layout bounds and physical clipping. `engine.js` (`xn`, called by `buildSystem`) estimates openings from selected fields and a few reference-wavelength rays. Consequently changing fields could change both the drawing and accepted rays, despite an unchanged prescription. Explicit rectangular layout bounds also used an inferred Y extent; these now use the prescribed Y opening.

`js/apertures.js` freezes full-precision effective openings as prescription CIR values. Imported/manual circles, rectangles, ellipses and the current stop are preserved. Global unlock only releases auto-owned non-stop circles. Per-surface Auto is an explicit removal with review. Main aperture adjustment intentionally changes only the stop. Each operation uses the existing single Undo snapshot.

`js/aperture-ui.js`, `index.html` and `js/app.js` add mode/ownership controls, sampled required-aperture review, margins, explicit application, coverage diagnostics and layout overlays. Required openings are computed on a copy with non-stop clipping removed. Failed aiming or geometric traces mark the result incomplete and prevent application. Selected layout-ray footprints are not a complete pupil footprint. Mechanical edges are shown only when prescribed; no outside diameters or image circles are invented.

Forward and backward tracing share built physical apertures. Fan, curvature, distortion and lateral-color sampled physical rays now respect clipping. Chief aiming and paraxial references remain mathematical references; normalized spot/PSF/MTF statistics do not measure throughput. Layout reports clipped chiefs and displays recorded blocked paths. Sensor changes update fields without editing locked surfaces.

SEQ and CSV comments preserve auto-lock ownership; native ZMX circles retain physical dimensions but reopen as protected imported apertures, with an export notice. Existing format warnings apply, including unsupported noncircular CSV export. No new unknown ZMX records are emitted.

## Validation

`npm test` passes the complete existing suite plus `scripts/check-apertures.cjs`: all six sensor formats, S35 return, focus/wavelength changes, F2–F8 stop-only changes, forward/backward physical clipping, circular export round trips, ownership protection, fixed rectangular layout, immutable calculation, incomplete calculation rejection and stop-preserving application. Matched forward/backward accepted counts decrease 109/61/25/13/9 on stopping down. Browser checks verified IMAX leaves 11 locked Gauss openings unchanged, failed extreme-field calculations stay incomplete, review/apply and Undo work, and failed chief coverage is labelled unknown.

## Limits

Management is limited to single-configuration lenses; native zoom analyses remain available. Required bounds use 289 pupil points per field/wavelength, not a continuous guarantee. Ellipse sufficiency is conservative. Coverage uses a reference-wavelength diagnostic, not an image-quality or image-circle certificate. Auto mode intentionally retains field-dependent assumptions. Existing wider physical validation has partial/pending checks; this change does not certify the whole renderer as physically accurate.
