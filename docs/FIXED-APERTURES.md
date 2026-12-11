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

## Sensor switching follow-up — 11 December 2026

The original fix required a separate manual Lock operation. Sensor Apply could still rebuild Auto openings from the new fields. `withSensorFields` now prepares an atomic copy: lock full-precision openings from the **old** fields first, then replace fields. The sensor action and locks share one Undo entry; failed preparation leaves the prescription unchanged. The UI explicitly reports that previously unknown dimensions are locked estimates. This action currently requires a single configuration, consistent with aperture management limits.

Sensor Apply also captures the preceding layout frame and enables Lock Layout Scale, so changes in ray extent no longer make a constant lens appear to resize. Rays and coverage can still change with field. Regression tests exercise Auto → IMAX → every preset → Mini, checking unchanged physical openings and untouched source snapshots. Browser tests repeat Mini → IMAX → Mini without pressing Lock and verify all 11 Gauss openings, fixed scale and Undo.

Page scripts previously retained old upstream/version-1 cache keys after code changes. Release `20261211-apertures2` updates the page, analysis-worker and rendering-engine cache URLs together and shows a visible build identifier. The published GitHub HTML already contained aperture management before this follow-up, whereas the supplied screenshots lacked its layout controls and retained the old statistic label; a stale page/script version is therefore also a likely contributor.
