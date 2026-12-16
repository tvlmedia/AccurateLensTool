# Original Helios spectral and ghost study

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Original source hash f36b7ad34cd0ee4a9c79e83eee3884a90b1d07e327035cb776aff36f0c45b93b. Original file SHA256 6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5. Prescription/radii/spacing/glass remain unchanged; existing auto apertures are explicitly frozen where needed and labeled estimates.

Coating study:2048 roots/λ, three wavelengths, equal-energy discrete source, illustrative RGB,36.7×25.54mm sensor,30mm reference radius, on axis, original physical stop,32² maps,45 possible lens pairs:

| Synthetic model | Primary / incident disk | Conditional optical throughput | Provisional T | Ghost power diagnostic | Aggregate ghost gate |
| --- | --- | --- | --- | --- | --- |
| bare | 0.14752224 | 0.62726347 | 2.5584597 | 0.0040421339 | unqualified |
| neutral-low | 0.22589239 | 0.96047246 | 2.0675743 | 0.000059819027 | unqualified |
| warm-reflection | 0.19800612 | 0.84169416 | 2.2086476 | 0.00098813956 | unqualified |
| cool-reflection | 0.20805343 | 0.88481074 | 2.1541622 | 0.000568084 | unqualified |

The first column of fractions includes finite illumination geometry; conditional throughput separates it. The provisional T estimate never certifies a stop. Aggregate all-pair ghost energies above are **diagnostic**, because some branches leave supported encounter ordering. Selected valid paths can qualify separately; unresolved branches are not dropped to create an apparently qualified aggregate.

Source sweeps cover0/10/20/30/40° (including primary outside the sensor), F2 real-chief image position, finite500/2000mm sources, physical-stop factors1/.75/.5 and generic sensor return. Ghost contributions can still reach the sensor when no primary sample does. No-sample primary at30/40° is an observed finite-set result, not a proof of global darkness. Inspect raw per-path gates before ranking dominant pairs; on-axis strong qualified contributors include11:9 and11:5, with exact rankings/configurations in evidence.

None of the synthetic coatings reproduces a measured historical Helios. Absorption remains a labeled lossless assumption. [helios-coatings.json](phase11/helios-coatings.json), [family-source-studies.json](phase11/family-source-studies.json), [helios-aperture.json](phase11/helios-aperture.json), [helios-sensor.json](phase11/helios-sensor.json), [phase9-candidates.json](phase11/phase9-candidates.json).

Original prescriptions and Phase5/9/10 candidates are unchanged. The six-element Helios retains approximate nd/Vd glasses and explicitly assumed lossless absorption. No historical coating, proprietary technology or camera sensitivity is inferred.

The 35/85 mm designs remain unqualified for complete optical feasibility and manufacturability. Mini LF coverage and corner/Protocol C background conditions remain unresolved for35. Rear optical intrusion is21.2563615106 mm behind the LPL flange; camera collision is unknown without its actual envelope. Phase10 had9/25 fully qualified experimental tolerance samples and16 incomplete, not factory yield. Decenter, tilt, wedge and glass tolerances remain unsupported. Robust optimization established no additional advantage.
