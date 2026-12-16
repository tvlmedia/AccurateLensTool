# Spectrometer CSV/JSON import

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

`Spectral.importSpectrum` and `Spectral.csv` import explicit instrument records. Metadata includes instrumentId, rawFile, calibration/reference/wavelength evidence, sourceSpectrum, detectorResponse, provenance and optional raw file hash. CSV import hashes the exact text. Units are explicit nm or um, with recorded conversion to nm.

CSV columns: `wavelength,transmission,reflectance,uncertainty`; fraction/uncertainty columns may be omitted or empty where supported. JSON rows carry wavelength, transmission, reflectance and an uncertainty record. Require2–10000 strictly increasing distinct positive wavelengths. Fraction values must lie in0–1; supplied transmission+reflectance cannot exceed1 beyond numerical tolerance. No extrapolation or RGB-to-spectrum inference.

Instrument records qualify only under supplied calibration certificate/reference/wavelength metadata; missing calibration remains explicit. Instrument provenance is not inferred from a commercial lens name. Raw uncertainty is retained; unknown remains null. Actual spectra can exist without camera images and remain distinct physical acquisitions.

Physical instrument transmission and simulated reference-disk throughput are not automatically the same quantity. Import into the reference library preserves actual source/detector/pupil geometry. Numerical target/comparison use requires compatible spectral/geometry/normalization contracts; unmatched instruments or fields cannot silently become a qualified camera-color or absolute transmission target. No actual spectrometer data were supplied.
