# Camera-system slanted-edge SFR

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

The experimental method fits per-row gradient-centroid edge positions with a straight line, projects samples normal to the measured edge, bins an oversampled ESF (4×/8×), takes its central-difference derivative, applies a centered Hamming window and DFT, corrects the derivative amplitude by omega/sin(omega), and normalizes DC. It reports SFR versus cycles/pixel and lp/mm when calibrated pitch is known, MTF50/MTF10 crossings, edge fit/slant/contrast, ESF/LSF, window and internal phase-gap interpolation.

The method is documented and analytically tested, not certified ISO12233 compliance. See [Imatest slanted-edge methodology/validation](https://www.imatest.com/imaging/validating_slanted_edge/) and [derivative correction](https://www.imatest.com/2015/04/lsf-correction-factor-for-slanted-edge-mtf-measurements/). Implementation is independent experimental code using the established ESF→LSF→Fourier procedure.

Minimum ROI32×32. Validated slant range is0.02–0.3 in the selected axis; curved/poor-fit/low-contrast edges become provisional. Excessive phase gaps, boundary proximity, saturation, insufficient signal, unknown encoding or missing spatial calibration cannot become qualified physical lp/mm results. Pixel-to-mm conversion uses the actual edge-normal spatial frequency vector, including unequal X/Y pitch.

`Technical.sharpnessField` retains absolute camera-system curves and an explicitly chosen measured-center normalization at a selected in-domain frequency. It preserves actual fields, camera/aperture/focus conditions and does not invent corners. `throughFocus` retains measured controlled object/lens-focus/sensor-plane positions and the maximum measured node, without interpolating a true best focus or converting ring rotation into optical group displacement.

`lateralChromatic` compares compatible channel edge positions and reports RGB camera-channel displacements as provisional camera-specific results, not exact wavelength aberrations. Chart quality, perspective, sensor transfer, finite sampling and processing remain part of the measured system. No isolated optical lens MTF is claimed or silently used as a Master optical-MTF objective.
