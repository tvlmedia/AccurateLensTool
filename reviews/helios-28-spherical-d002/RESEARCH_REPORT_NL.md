# Helios58mm vs OMIT28mm / Spherical D002

Vergelijking van twee digitale modellen. De Helios44-2 /58mm is de oorspronkelijke onveranderde R3-referentie. De OMIT28mm heeft9 sferische glaselementen in8 groepen, met7 gedocumenteerde N-glassoorten. Dit is geen fabricagevrijgave.

| Condition | Qualified MTF | MTF mean absolute distance | Required descriptor coverage |
|---|---:|---:|---:|
| primary-F2p667 | 24/24 | 0.0531 | 145/244 (59.4%) |
| wide-F2 | 24/24 | 0.0439 | 142/245 (58.0%) |
| near-F2p667 | 24/24 | 0.0746 | 134/245 (54.7%) |
| far-F2p667 | 24/24 | 0.1070 | 133/242 (55.0%) |

MTF distance is absolute contrast difference over24 fixed entries, not a complete-lens similarity percentage. All24 bokeh map distances across four saved conditions are qualified at16x16. Missing/unresolved metrics never count as a perfect match.

Primary F2.667 results: corner distortion Helios -0.1535%, OMIT -4.1500%; corner illumination52.07% vs38.68% of each lens’s own geometric center. These remain separate from bokeh.

Dense bokeh: focus20xfocal length fromS1 (Helios1160mm, OMIT560mm), lights10m, distinct explicitly fitted physical rig per focal length. Isolated bokeh is translated and isotropically scaled only; actual physical size remains in saved source measurements. Numerical fingerprint comparisons instead use actual matched central framing and subject separation. Do not mix protocols.

Charts: same ideal chart, matched central framing, one center-RMS focus plane per lens; geometric rendering. Fixed detector feature crops at[45%,30%] and[78%,68%] are display-only and are not the numerical50%/100% diagonal measurement fields. MTF is independently qualified.

F2 is not measuredT2. F2.667 is a provisionalT2.8 construction scenario. Internal intensity/PSF convergence remains incomplete; qualified16x16 maps do not qualify every64/512/1920pixel detail. No human preference ratings or physical specimen validation exist.

Manufacturing concerns: largest optical diameter93.07mm, one central glass thickness34.16mm, minimum modelled glass thickness0.399mm over common optical domains, real glass-to-glass gap0.087mm, ideal stop-plane gap0.086mm. These are geometry screens, not finished blank/edge/iris/barrel/tolerance specifications. Stock, coatings/T-stops, PL clearance and physical construction remain unconfirmed.

Exact glass data and source identities are retained in the JSON/CSV files. NativeJSON is authoritative; the58-reference ZMX has a documented dispersion approximation and never replaces the exact native reference.

Current experimental search scales/weights: BOKEH_HIGH_MAP_CONFIG.json. They are not perceptually validated tolerances or production merit weights. Reference similarity and artistic preference remain separate.

Manufacturer sources: https://www.schott.com/en-gb/products/optical-glass-p1000267 . Individual official document URLs are in materials/SOURCES.json.
