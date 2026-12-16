# Scatter and veiling glare limitations

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Scatter, veiling glare, barrel reflection and diffraction starbursts are **unsupported**; corresponding buffers/metrics are null. No image blur, screen blend or decorative streak is relabeled physical optics. Native circular/rectangular/elliptical aperture tests are preserved; polygonal iris/blade mechanics and diffraction spikes are not inferred.

The simulated signal is incoherent specular primary+selected double reflections, optionally a generic sensor return. It is not complete flare and cannot predict contrast wash from unknown surface roughness, dust, glass bulk scatter, internal blackening, adhesives or camera cover glass.

Meaningful additions require measured wavelength/angle-dependent BSDF/BRDF or a separately validated scatter law, energy normalization, mechanical surfaces, source conditions and independent RAW measurements. A pleasing flare photograph alone does not calibrate those mechanisms.
