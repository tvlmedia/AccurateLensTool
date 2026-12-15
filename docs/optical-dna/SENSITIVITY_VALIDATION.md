# Actual validation and stability

Prerequisites verified: Phase6 commit4884bbae…/target schema1.0.0 and Phase7 commit312151ef…/merit schema1.0.0/build20261215-merit7. All39 existing suites passed before implementation and again after the opt-in prescribed-plane measurement extension. Final release includes42 suites: existing39 plus parameter/session, exploration/numerical/physical, and actual browser/Node validation. Logs:phase8/prerequisite-tests.txt and test-results.txt.

Synthetic mathematical fixtures are explicitly separate from actual optical measurements. Tests cover signed/planar curvature, bounds/log/relative coordinates, locks/aliases/scopes, linked fixed sums/cycles, immutable source/topology, invalid geometry, compensator authorizations/failures, central/one-sided derivatives, finite budgets, stale plans, cancellation, sequential/parallel deterministic results, preserved sensor/iris, external/embedded session integrity and original file/candidate hashes.

## Helios and compensators

Original source file SHA2566677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5 remains unchanged. Source prescription hashf36b7ad34cd0ee4a9c79e83eee3884a90b1d07e327035cb776aff36f0c45b93b. An explicitly compensated800mm/F2 baseline is a NEW independent prescription; originalSnapshot remains the original. A self target from its qualified measured first-order values reproduces merit0 without changing that baseline. This is numerical self consistency, not independent physical validation.

| Compensator test | Status | Last residual | Iterations |
|---|---|---:|---:|
| focus800+F2 | converged | 1.4625656241662455e-09 | 23 |
| bounded EFL | converged | -3.168280215959385e-08 | 16 |
| unreachable EFL | unresolved | unresolved | 0 |

Actual focus/aperture/EFL logs retain bounds/achieved values and final coupled checks. Unreachable EFL1000mm remains unresolved; invalid bounds and locked/fixed-plane cases are tested. A separate five-point compensated sensitivity study explicitly holds EFL/focus/F2: all 5 candidates converge within the declared tolerances and have qualified evaluations for the smaller pilot target. All solver residuals are retained. This does not qualify the full OMIT target. Generic dependency-coupled compensators remain rejected rather than silently violating relationships.

Helios local pilot goals include illustrative technical values plus numerical anisotropy/acceptance aspirations; they are not approved OMIT specifications. Front curvature is tested at0.1%,0.5%,1% steps with Fast16384/seed42 and Refined65536/seed7 sampling. Observed baseline-merit difference across these two configurations: 3.319747309151735e-05. This is observed two-run variation, not a confidence interval. The smallest fast merit change is below twice that observed difference; it is not an established reliable improvement. First-order normalized derivatives are more stable than some anisotropy/acceptance derivatives. Unknown scalar stochastic noise is explicitly provisional; insufficient differences remain unresolved. Raw metric/residual derivatives, normalized sensitivities and per-step status are in validation.json/session studies.

## Actual85mm exploration

Original Phase5 85mm prescription is preserved. Full Phase6 experimental master and focal85 requirements establish an actual prescribed-plane baseline, a controlled front-curvature perturbation,17 sensitivity points for front/rear curvature/airgap/glass thickness at two steps, a5-point1D sweep, a3×3 grid, and an explicitly selected representative higher-fidelity verification. All candidate rows/invalid/incomplete outcomes remain in the session. No qualified complete full-target merit or fully qualified feasible OMIT sample is found. Null merit is not converted into a favorable score. The representative verification is not a globally selected or proven improved design.

## Actual35mm diagnostics

Original Phase5 35mm is preserved. Actual baseline and representative curvature change retain unqualified/missing corners, physical clipping, unresolved backgroundC, unproven Mini LF coverage, rear intrusion and unknown camera envelope. Local changes do not force a qualified score. No inference of global infeasibility or topology necessity follows from this small neighborhood.

Manual prescribed-plane baseline is NOT silently equated to the older automatically refocused recipe evaluation: recipes/convention hashes differ. Both conventions are inspectable. Exact actual goals/results, layout hashes, geometry, residuals/constraints/quality, ray counts and solver logs:phase8/85-session.json,35-session.json,helios-session.json,validation.json. Qualified pilot best samples refer only to their smaller illustrative goal set; no fully qualified feasible full OMIT candidate is claimed.

## Browser and reproducibility

Actual Chrome loads all three sessions, edits a bounded parameter, rejects an out-of-range value, verifies slider dragging causes no evaluation, tests undo/redo, finite grid display, download/import, preserved-plane Worker acquisition and finite-study cancellation. Browser/Node candidate prescription hashes/snapshots match; geometry is compared within1e-10 absolute/relative; the ACTUAL browser measured profile yields identical merit/constraint/quality outputs in Node. Existing workspaces and numerical/render tests remain operational. Actual screenshots and worker data are retained underphase8.

Reproduce:`npm test`;`node scripts/manual-optimizer/demonstrate.cjs`;`node scripts/manual-optimizer/benchmark.cjs`. Start `python3 -m http.server 8000 --bind 127.0.0.1`, run browser-regression.cjs with an installed official playwright-core path via PLAYWRIGHT_MODULE. Separate actual renderer/Dashboard browser regression is retained as browser-render-regression.json. No runtime Playwright dependency is added to the application.
