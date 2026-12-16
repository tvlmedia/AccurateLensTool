# Practical small optical laboratory acquisition guide

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Start with a low-cost experimental bench: rigid camera/lens support, stable measured lights, distance tools, flat chart, dark frames, linear export and careful metadata. This can characterize a camera/lens system but does not automatically provide laboratory calibration. Calibrated photometer/spectrometer, source uniformity measurement, reference transmission and pupil metrology are needed for stronger physical claims.

1. Register actual sample/serial/condition/modifications and camera/active crop/processing. Fix the camera and state the distance reference plane. Measure focus/source distances rather than trusting rings.
2. Align a known flat chart and measure its pose. Log source position, finite extent, power stability and spectrum when available. LED diameter and CCT are not point-source/full-SPD measurements.
3. Set stable exposure and avoid all clipping. Acquire dark frames at matching settings, reference source/target frames, exposure brackets and repeats. Disable automatic sharpening, denoising, looks, white balance changes and lens shading for quantitative exports; document unavoidable processing.
4. Preserve original RAW/file hashes and conversion logs. Use supported vendor conversion to scene-linear EXR/TIFF, then losslessly repack to the supported uncompressed subset if necessary. Record primaries/channel analysis; extension alone is not encoding evidence.
5. Calibrate active sensor/pixel/crop coordinates, black/saturation/linearity and source uniformity. Keep sensor correction separate from lens vignetting. Record unknown uncertainties as unknown.
6. Capture calibration/optimization/held-out sessions separately. Repeat fields, apertures, focus/source distances and source sweeps. Track actual source identities and inspect overlap/clipping/segmentation.
7. Retain raw data, metadata, ROI/mask parameters, processing history and uncertainty alongside profiles/reports. Never select only favorable repeats or hide missing corners.

Bokeh: editable9×7 starting recipe is physically large; isolated-source sweeps or smaller arrays are practical alternatives with recorded geometry. Sharpness: finite-contrast slanted edges, rigid support, measured chart/pose, field regions, aperture/focus brackets; report camera-system SFR. Illumination: independent source uniformity, dark/reference frames, stable exposure, aperture repeats; uncalibrated fall-off stays qualitative. Flare: dark room, on-axis/horizontal/vertical/diagonal/off-field source, exact source geometry/SPD, aperture/bracket sweeps and no-flare references.

File pattern: sampleSerial_sessionId_protocol_field_apertureMark_focusMeasured_sourceMeasured_exposure_repeat_partition.ext. Project folders include sample_identity, camera_and_crop, calibration/darks/source_uniformity, raw, linear_exports, metadata, bokeh, sfr, distortion, illumination, flare, spectra, verification_holdout and reports. The JSON acquisition projects are editable starting templates, not fabricated capture metadata.
