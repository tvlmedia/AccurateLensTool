# Phase13 software implementation and delivery

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

**PHASE 13 SOFTWARE COMPLETE — PHYSICAL VALIDATION PENDING.** The user confirmed no actual lens test images are available. All delivered numerical image tests are synthetic or simulation-generated; actual physical sample/prototype measurements remain pending.

13A supplies immutable sample/camera/session records, restricted PNG/TIFF/EXR decoding, explicit encoding/spatial/radiometric calibration, uncertainty and raw-file identity.13B supplies native-math bokeh/maps and supported camera SFR, distortion, illumination, channel displacement, EFL/pupil/transmission/breathing records, ghost/HDR/physical-only glare and spectral import.13C supplies strict physical/simulation compatibility, explicit residual/map transforms, existing-kernel bounded calibration and held-out/sensitivity safeguards.13D supplies the Physical Validation workspace, existing family/Master reference integration, prototype records, reports and editable Helios/OMIT acquisition projects.

No new ray tracer, merit engine, optical topology optimizer, proprietary RAW decoder, scatter/thin-film simulation or full physical calibration laboratory has been invented. Original optical prescriptions and historical candidate revisions are unchanged. Prototype preparation does not imply manufacture. Existing scientific limitations remain.

Delivery index (requested34 items):

| Item | Evidence |
|---|---|
|1 Commit|Containing Git release commit and delivery message|
|2 Build|20261216-physical13|
|3 Live URL|https://tvlmedia.github.io/AccurateLensTool/|
|4 Files|[Exact file manifest](phase13/files.json); js/physical-validation, test scripts,22reports and evidence; scoped family/reference/loader/build/comparator wiring|
|5 Architecture|PHYSICAL_MEASUREMENT_SCHEMA.md|
|6 Formats|LINEAR_IMAGE_PIPELINE.md; restricted PNG/TIFF/EXR subsets|
|7 RAW exclusions|same report; external vendor conversion only|
|8 Calibration|CAMERA_CALIBRATION.md; MEASUREMENT_UNCERTAINTY.md|
|9 Bokeh|PHYSICAL_BOKEH_ANALYSIS.md|
|10 Sharpness|PHYSICAL_SHARPNESS_MEASUREMENT.md; camera-system SFR|
|11 Distortion|PHYSICAL_DISTORTION_MEASUREMENT.md|
|12 Illumination|PHYSICAL_ILLUMINATION_MEASUREMENT.md|
|13 Chromatic|RGB channel displacement and controlled focus sequences; no wavelength inference|
|14 Spectral|PHYSICAL_SPECTRAL_MEASUREMENTS.md|
|15 Flare|PHYSICAL_FLARE_MEASUREMENT.md|
|16 Physical DNA|PHYSICAL_DNA_SCHEMA.md|
|17 Master|same report; explicit qualified native components/provenance; no prescription required|
|18 Compatibility|SIMULATION_PHYSICAL_COMPATIBILITY.md|
|19 Uncertainty|MEASUREMENT_UNCERTAINTY.md|
|20 Calibration|MODEL_CALIBRATION.md|
|21 Verification|INDEPENDENT_PHYSICAL_VERIFICATION.md|
|22 Synthetic validation|PHYSICAL_ANALYZER_VALIDATION.md; foundation/image/extraction/flare/comparison/workflow/sensitivity JSON|
|23 Round-trip|phase13/simulation-roundtrip.json and TIFF; not physical validation|
|24 Aperture investigation|SIMULATION_PHYSICAL_COMPATIBILITY.md; aperture-family-recheck.json|
|25 Helios plan|HELIOS_PHYSICAL_TEST_PLAN.md; helios-acquisition-plan.json|
|26 OMIT preparation|OMIT_PROTOTYPE_VALIDATION_PLAN.md; no manufactured prototypes|
|27 Performance|PHYSICAL_VALIDATION_PERFORMANCE.md|
|28 Memory|actual Node snapshots and scoped Chrome heap counters|
|29 Screenshots|phase13/browser-workspace.png, browser-bokeh.png, browser-comparison.png, browser-spectral.png|
|30 Tests|release-validation.json/release-tests.txt;68programs and real Chrome checks|
|31 Limits|reports below and persistent profile/project limitations|
|32 Required measurements|HELIOS_PHYSICAL_TEST_PLAN.md / OMIT_PROTOTYPE_VALIDATION_PLAN.md|
|33 Equipment|OPTICAL_TEST_LAB_ACQUISITION_GUIDE.md|
|34 Next experiments|Actual calibrated capture/repeatability/held-out comparison; no next software phase started|

Reproduction:

```sh
node scripts/physical-validation/study.cjs
node scripts/physical-validation/benchmark.cjs
python3 -m http.server 33113 --bind 127.0.0.1
# Separate shell with external Playwright/Chrome available:
node scripts/physical-validation/refresh-legacy-browser.cjs
node scripts/physical-validation/browser-e2e.cjs
node scripts/physical-validation/browser-performance.cjs
node scripts/physical-validation/browser-render-regression.cjs
node scripts/check-all.cjs
```

Actual85recheck: the strict equality blocker was demonstrated floating-point roundoff and corrected only within64epsilon. Family-aware partial baseline is now evaluable; independent family improvement is not reproduced. The individual technical merit improvement0.27936→0.13873 remains numerically verified.35MiniLF/corners/ProtocolCbackground/mechanics and actual camera fit remain unproven;≈21.256mm prior LPL protrusion remains. Full OMIT matching/manufacturing/physical qualification is absent.

Key implementation limits: subset codecs, JPEG preview only, no native RAW; straight-edge experimental SFR rather than certified ISO/isolated lens MTF; manual distortion controls/explicit pose and center; no automatic checkerboard/full lab calibration; channel rather than reconstructed spectra; no certified contour/peak/pupil-boundary inference; headless advanced HDR/sweep/map/calibration workflows; missing calibration/uncertainty blocks agreement; no actual supplier or physical evidence fabricated. Original approximate glasses/coatings/mechanical uncertainty, provisional simulation T-number and unsupported decenter/tilt/wedge/glass variation/scatter/veiling/thin-film models remain.

The existing optimizer checkpoint allowlist recognizes Phase12 Maker transport only while its pinned scientific source hash is unchanged. The only numerical comparator change is the demonstrated floating-point aperture defect correction. Historical evidence is preserved; fresh corrected-policy browser evidence and reevaluated families are stored separately. Stop after Phase13.
