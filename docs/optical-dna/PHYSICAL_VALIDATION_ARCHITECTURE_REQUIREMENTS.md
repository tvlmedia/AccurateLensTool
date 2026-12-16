# Phase13 physical validation architecture requirements

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

Preparation only. No Phase13 calibration workflow or physical measurement was implemented. `physical-record` is a validated future import asset; all actual family physical statuses remain not-physically-validated and no-sample where appropriate.

Required record structure: physicalLensId, serialNumber, prototypeRevision, prescriptionHash, measurements, camera, source, calibration, uncertainty, rawFiles and evidence provenance. Each measurement has kind, finite scalar value, units, nonnegative uncertainty and raw-file reference. Actual camera/source identities and calibration information must accompany measurements. See `assets.js` for exact current validation keys; imported records do not automatically change numerical qualification or certify a prototype.

Future controlled metrics: measured EFL/T-stop/image circle, distortion/MTF/sharpness/relative illumination, linear RAW bokeh response and field/aperture/focus progression, spectral transmission, flare source sweeps/ghost response. Preserve prototype/serial/prescription/coating/glass/barrel correspondence, measured stop/source/sensor positions, raw files, calibration dates, uncertainty/covariance and repeatability.

Supplier documentation needed: actual glass identities/melt/availability/dispersion/absorption; coating reflectance/transmission vs wavelength and incidence with surface mapping; surface/edge/thickness tolerances; element/iris/barrel/mount drawings; actual camera clearance. Original approximate nd/Vd glasses and synthetic coating scalars cannot substitute for these.

Recommended Phase13: immutable physical evidence assets alongside simulation profiles; calibrated acquisition adapters with explicit units/uncertainty; independent optical solver comparison; discrepancy budgets split by material, geometry, alignment, source/detector and numerical model. Do not automatically calibrate artistic targets to fit unexplained error. Add measured T-stop only with appropriate calibrated irradiance and reference geometry. Keep unsupported scatter/veiling glare/thin-film mechanisms explicit until separately validated.

Proceed only after a separate Phase13 authorization. Complete mechanical CAD, topology discovery, automatic glass substitution and physical production release remain outside Phase12.
