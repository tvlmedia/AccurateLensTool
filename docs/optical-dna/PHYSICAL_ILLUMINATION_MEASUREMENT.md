# Relative illumination and shading separation

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

`Technical.illumination` measures a bounded3–64tile grid, center-relative means, physical tile coordinates and saturation/counts. X/Y/diagonal/corner progressions can be inspected from the recorded grid; missing positions are not extrapolated. Separate channel buffers support camera-channel shading, with their actual encoding/detector assumptions.

Qualified relative illumination requires a stable linear unsaturated image, independently measured source uniformity and an identified sensor-shading calibration. Unknown source uniformity returns missing_calibration. Known source with unseparated sensor shading remains provisional camera/lens-system fall-off. Source-uniformity evidence is not silently treated as a correction field. Independently measured correction arrays can be applied explicitly in Pipeline.linear.

A lens flat cannot be supplied as an independent sensor correction. Dark/exposure/flat identities and processing are retained. The output is relative illumination under the declared acquisition, not absolute lens transmission, pupil acceptance or a calibrated T-stop.

Acquire a uniform target/integrating-sphere measurement if available, independently check source nonuniformity, record dark and repeated frames, avoid saturation and automatic lens shading, and repeat aperture settings. Ordinary filmmaking illumination can support qualitative fall-off images without establishing calibrated lens vignetting.
