# Analytical ghost validation

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Stage11B has7 deterministic groups, using explicitly synthetic optics.

| Case | Expected / checked |
| --- | --- |
| Normal plate primary | .9216 |
| Plate double reflection2:1 | .00147456 |
| Generic sensor R=.1 → rear surface | .96² × .1 × .04 |
| Known material alpha=.1/mm | Primary exp(-.5); ghost geometric path31mm in fixture |
| Native oblique plate | Primary position and bare transmission within1e-10 |
| Native spherical lens | Central known energy product and off-axis primary parity within1e-10 |
| Clipping and missing sensor | Native aperture, explicit baffle, outside-sensor/escape ledger; balance preserved |

The exclusive ledger includes absorption, aperture/mechanical block, sensor deposition, escape, numerical termination and untraced power. Sensor-incident crossing traffic is reported separately. Every analytical fixture balances within floating-point tolerance. These tests establish the supported mathematics/state transitions, not measured Helios ghost intensity.

[path-validation.json](phase11/path-validation.json). Reproduce with node scripts/spectral-flare/check-paths.cjs.
