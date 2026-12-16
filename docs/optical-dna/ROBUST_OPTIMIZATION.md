# Explicit small-sample robustness objective

Reuse bounded Phase9 coordinate/pattern polling, independent parameters, geometry/constraints, acquisition cache and fixed numerical thresholds. An optional hashed engineering provider carries manufacturing profile, small tolerance study and risk settings. Ordinary Phase9 configurations are unchanged. Mandatory manufacturing/nominal failures cannot enter an engineering-qualified best.

Implemented objective:

`Score = w*M_nominal + (1−w)*mean(M_perturbed) + beta*Risk`.

The convex nominal/mean weights avoid duplicate full nominal weighting. Supported risk descriptors are sample standard deviation, upper quantile, upper-tail mean and observed violation risk. Current robust acceptance requires every mandatory sample to pass and every required optical sample to qualify; violation frequency remains a separate diagnostic and never rewards missing values. Incomplete or incompatible nominal/sample comparison keys return null score. Nominal and perturbed verification use identical declared level, budgets, seeds and objective settings. Provisional engineering qualification is visibly separate from supplier/production qualification.

Each candidate receives2–10 explicitly configured tolerance draws, one inner measurement worker and fixed/common draw seed. Outer evaluation/ray reservations include nominal plus worst-case small-study work, preventing nested budget overrun. Conditional risk is compared only within the same target/fidelity/engineering configuration; nominal Character Merit is retained separately. Larger independent tolerance/optical verification is a separate explicitly budgeted operation. There is no new global optimizer.

Actual experiment uses the same fixed-plane technical two-objective subset (EFL and calculated F/#), retains original target identity and explicitly excludes unqualified artistic interpretation. Initial nominal is the perturbed Helios source, not a fully recovered/production lens. Coordinate polling: two curvatures±2%, step0.2, three iterations. Search tolerance set3, seed73; final independent tolerance set25, seed991; independent optical seed113 with reference-level declared sampling65536. w=0.25, beta=1, risk=sample standard deviation. First-order evaluation uses actual LLE optics but zero exposed primary MC attempts does not mean zero internal optical work.

| Candidate | Nominal merit | Mean perturbed merit | Stddev risk | Robust score | Conditional technical passes |
|---|---:|---:|---:|---:|---:|
| original | 0.04166327669 | 0.04252704484 | 0.00296475166 | 0.04527585447 | 25/25 |
| nominally-optimized | 2.413815608e-06 | 4.951973089e-05 | 4.192092523e-05 | 7.96641773e-05 | 25/25 |
| robustness-aware | 2.413815608e-06 | 4.951973089e-05 | 4.192092523e-05 | 7.96641773e-05 | 25/25 |

Nominal and robust searches select the same physical candidate. No extra robustness improvement is demonstrated. Conditional25/25 concerns only explicit technical/geometry requirements under demonstration distributions; physical edges, supplier/camera data and production qualification remain unknown. It does not override the earlier four-goal anisotropy verification issue or full OMIT failures. Search state/counters, common draws and independent results are in phase10/validation.json and nominal-/robust-optimization.json.
