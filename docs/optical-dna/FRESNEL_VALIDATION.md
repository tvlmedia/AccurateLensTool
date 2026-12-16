# Fresnel power validation

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

For a supported lossless dielectric, Snell gives n1·sin(theta1)=n2·sin(theta2). Reflection amplitudes rs/rp are squared for power. Transmission uses the required n2·cos(theta2)/(n1·cos(theta1)) amplitude-to-power factor. Scalar encounter power averages S and P; full polarization state is not propagated between encounters.

Analytical tests cover normal incidence n1=1,n2=1.5 (R=.04,T=.96), oblique S/P energy, Brewster P minimum, reverse incidence, total internal reflection and nonnegative R+T+A=1. Plate primary .96²=.9216; selected double ghost .96²·.04²=.00147456. Native forward LLE primary x/y/transmission matches the reflected-traversal adapter within1e-10 for plane and spherical fixtures.

[foundation-validation.json](phase11/foundation-validation.json), [path-validation.json](phase11/path-validation.json). No calibration against a physical coated lens is implied.
