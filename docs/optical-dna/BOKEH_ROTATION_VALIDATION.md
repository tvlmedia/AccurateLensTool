# Bokeh rotation and translation validation

Synthetic ellipses are tested at0/15/30/45/60/90/135°, with zero and(.013,−.009)mm translations (subpixel at128² over6mm support), using identical quadrature and both kernels. Tests compare direct analytic transformations and raster-derived centroids/covariance. Ellipse orientation is axial modulo180°. Nearly circular axis ratio1.001 falls below the existing normalized covariance eigengap threshold.05 and remains undefined.

Across the tested synthetic rotation/translation set: maximum centroid error 1.235e-4mm; max covariance error 3.677e-4mm²; maximum axial orientation error 0.016869°. Bilinear's interior centroid error is near roundoff; its known extra covariance is not treated as optical anisotropy.

## Physical field azimuths

Actual LLE/bokeh rays are retraced at the same physical image height11.178052mm (50% diagonal radius) at the same seven azimuths,262144 attempts each. This radius lies inside the rectangular Mini LF sensor at every tested angle. The75% radius would exceed the sensor height at90° under the current context field contract and is not silently forced into a different format. Optical responses, not rectangular sensor crops, are used for rotational covariance.

Measured energy-mean range divided by angle0 mean: 2.795e-4. Aspect-ratio range: 7.732e-4. Radial covariance range: 7.213e-5mm²; tangential covariance range: 1.804e-4mm². These small differences are finite deterministic sampling effects; no assertion of bitwise optical rotation invariance is made.

| Azimuth ° | Accepted | Relative energy / attempt | Radial variance mm² | Tangential variance mm² | Aspect |
| --- | --- | --- | --- | --- | --- |
| 0 | 85864 | 4.750e-6 | 0.150531 | 0.252430 | 1.294966 |
| 15 | 85840 | 4.749e-6 | 0.150538 | 0.252284 | 1.294556 |
| 30 | 85849 | 4.750e-6 | 0.150499 | 0.252401 | 1.295025 |
| 45 | 85846 | 4.749e-6 | 0.150506 | 0.252370 | 1.294917 |
| 60 | 85850 | 4.750e-6 | 0.150466 | 0.252464 | 1.295330 |
| 90 | 85847 | 4.749e-6 | 0.150477 | 0.252431 | 1.295200 |
| 135 | 85841 | 4.749e-6 | 0.150516 | 0.252327 | 1.294763 |

Field-aligned covariance here is a **validation diagnostic of rotation**, not an implemented swirl/tangential character score. No arbitrary centre radial direction is introduced. Sensor-clipped maps are not required to be rotationally invariant under a rectangular gate. All arrays/angles and synthetic translations remain in `rotation.json`.
