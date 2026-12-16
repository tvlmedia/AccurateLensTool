# Camera registry and calibration boundaries

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Camera records include manufacturer/model, recording format, active sensor dimensions, active/recording pixel dimensions, crop, optional pixel pitch/aspect, RAW/processed acquisition, processing history, black/saturation levels, optional spectral response/reflectivity/cover glass and calibration/provenance.

Editable published-specification presets: Mini LF Open Gate36.70×25.54mm /4448×3096 active photosites, and ALEXA Mini Open Gate28.25×18.17mm /3424×2202. These are geometry templates, not measured sensor calibration. Generic custom camera is available. VENICE can be entered as a custom record; no proprietary response/reflectivity is invented. Sources: [ARRI Mini LF](https://www.arri.com/en/cine-systems/cine-cameras/alexa-mini-lf), [ARRI Mini](https://www.arri.com/en/cine-systems/cine-cameras/legacy-cine-cameras/alexa-mini).

Actual recording/container resolution can include padding. For example, Mini LF ProRes Open Gate may contain4480 columns with16px padding on either side; remove known non-image padding and record the operation before mapping active photosites. Do not equate container resolution with active sensor width. See the [ARRI SUP7.3.2 manual](https://www.arri.com/resource/blob/396566/6b8fd84caac842b3c9292c910fcee693/alexa-mini-lf-sup-7-3-2-user-manual-data.pdf).

Spatial calibration explicitly records sensorMm, activePixels, actual crop, imagePixels, image/optical center, rotation, uncertainty and provenance. Pixel centers map from upper-left to sensor millimeters with +Y up. Resolution alone is rejected. Sensor size uncertainty is retained, not estimated from nominal branding.

Radiometric records distinguish measured-linear, declared-linear and unknown response, actual black/saturation in decoded units, noise, exposure normalization, source stability, independently identified dark/sensor-flat/reference records and uncertainty. Actual physical images cannot become quantitatively calibrated from a synthetic calibration record. Source/detector spectral response, reflectivity and cover glass remain unknown unless independently supplied.
