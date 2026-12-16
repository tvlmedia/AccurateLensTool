# Thin-film scope

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

**Unsupported.** No complex-amplitude transfer-matrix stack has been independently validated for absorbing layers, reverse incidence, angle, polarization and quarter-wave/multilayer energy behavior. Creating a thin-film record throws instead of approximating it with constant reflectance.

The implementation uses bounded empirical/synthetic power tables with provenance. It does not infer a manufacturable material/thickness stack. Macroscopic lens ghost paths are summed incoherently. Scalar S/P averaging at every encounter loses exact polarization history, especially after multiple oblique reflections. Neither coherent multilayer interference nor full polarization transport is claimed.

A future solver needs dielectric-interface, quarter-wave, multilayer stop-band, absorbing-layer and reciprocal reverse-incidence analytical references plus independent comparison software before downstream qualification.
