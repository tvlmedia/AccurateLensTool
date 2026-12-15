# Phase7 validation results

Prerequisite: Phase6 commit4884bbae3eccc500f77ec080b91a8748e2092dff/build20261214-target6/schema1.0.0 verified; all36 prerequisite suites pass. Final release includes39 suites: existing36 plus numerical merit, controlled optical/adversarial validation and real browser/Node parity. Logs: `phase7/prerequisite-tests.txt`, `phase7/test-results.txt`.

Qualified original Helios self-target:4 explicitly selected original recorded anisotropy/acceptance measurements, all exact residuals/losses0, qualified Character Merit0. Full-source targets retain unsupported/missing/unconverged states; selecting a qualified subset does not certify full optical DNA. Actual independently sampled Phase4 Helios anisotropy target self merit0; independent merit 1.171689976974442e-06 with explicit independent-sequence relaxation and qualified actual convergence. See independent-target/self/sample artifacts for full values, conditions and uncertainty.

## Controlled optical perturbations

Temporary copies only, all6 declared optical geometries validated. No original/candidate file changed and no best prescription chosen/applied. Combined study uses explicit illustrative technical goals(EFL58.6mm,F2,BFL40mm) plus numerical background anisotropy0.2 and proposal acceptance0.3 aspirations. These are demonstration targets, not approved artistic specifications or fabricated reference measurements. Technical scales1mm/0.1f/# and character scale1 are explicit; technical-only and combined merit use different target identities and cannot be compared as the same score.

| Experiment | Actual parameter change | Combined merit | Technical-only merit | Quality |
|---|---|---:|---:|---|
| baseline | None → None | 0.62721160296 | 1.25272448027 | qualified |
| surface-radius | 38.07 → 38.10807 | 0.594303480387 | 1.18690278028 | qualified |
| glass-thickness | 4.81 → 4.814809999999999 | 0.628830756374 | 1.25596182166 | qualified |
| airgap | 2.26 → 2.2622599999999995 | 0.6278731577 | 1.25404664723 | qualified |
| physical-stop | 9.575 → 9.565425 | 0.62906706101 | 1.25643539637 | qualified |
| optical-semidiameter | 14.75 → 14.73525 | 0.627236451855 | 1.25272448027 | qualified |

Each original fast study executed20480 actual primary attempts. Full parameter surface indices, first-order changes, individual residuals/category losses/constraints, acquisition times and exact sampling: `phase7/optical-validation.json`; actual profiles are stored as gzipped scientific exports. Native scaling candidates are untouched. Actual adversarial negative-glass/stop-overlap copies are screened and blocked before optical acquisition; the actual35mm candidate also fails explicit adversarial thickness/acceptance requirements without any fabricated response. See `phase7/adversarial-optics.json`.

## Stability

| Configuration | Baseline merit | Radius-perturbed merit | Within-configuration ordering |
|---|---:|---:|---|
| seed7 | 0.627265798191 | 0.594360942956 | comparable |
| refined | 0.62724232918 | 0.594332490791 | comparable |
| reference-budget-262144 | 0.62724984992 | 0.594336587839 | comparable |
| dense-fields | 0.627240439272 | 0.594325301777 | comparable |

Observed baseline range across these seed/budget/condition configurations: 5.41952305052e-05. Controlled radius-effect difference is about0.0329, larger than this observed variability, but only for the selected illustrative target. Within each common configuration the ordering is stable; scores across different levels/seeds/recipes are conservatively incomparable. Numerical variation is not an independent physical accuracy bound. Tiny changes below the observed variability are not established improvements. Reference validation uses an explicit practical262144-ray override with three refinement levels, not a claim that the default1048576 setting was fully executed.

Field-density study uses two versus three ACTUALLY traced anisotropy points against the SAME required3-knot target. Missing midpoint leaves qualified merit null. The3-point data cover the mathematical domain but the outer point is unconverged, so qualified merit remains null rather than being promoted. Its spacing-aware diagnostic is preserved. Changing a field list can change deterministic field-index sampling; shared seed is not assumed to produce identical physical pupil samples. Full source values/quality and curve integration: `phase7/field-density-study.json`.

## Existing OMIT candidates

The85mm and35mm evaluate the existing Phase6 experimental master with corresponding focal constraints. Both qualified Character Merits are null; all15 active weighted objectives remain required. Actual aperture, unavailable rich wavelength/intensity/sharpness/focus data, unqualified corners and unresolved C prevent complete qualification. Partial diagnostics are explicitly non-rankable. Category missing weight, per-objective diagnostic losses, constraints and exact candidate/source identities are in85-merit/35-merit and demonstration.json. Geometry retains its Phase5 limits; mount/camera envelope remains unverified.35mm LPL rear intrusion21.2563615mm, other-aperture clipping, unresolved backgroundC and unproven Mini LF coverage remain explicit.

## Tests and browser

Numerical fixtures are explicitly synthetic and cover signs/units/scales, near-zero, bounds/aspirations, asymmetric tolerances, exact/deadband distinction, loss functions, axial periodicity, spacing/Huber/deadband curve quadrature, distributions, fixed hierarchical weights, deterministic identities, strict import/export, independent constraints, missing/unsupported/noise/zero-throughput/solver/geometry guards, cache invalidation, pre-cancellation and immutable source. Actual optical artifacts validate perturbations and independent sampling; no synthetic fixture is presented as a traced lens.

Actual Chrome production Worker agrees exactly with Node for deterministic merit identities, residual/loss/weight/constraint/quality outputs; only runtime/content hash differ legitimately. Browser also executes reviewed optical acquisition, cooperative cancellation, cache reuse, separate quality/constraint displays, loss-change identity, table sorting, JSON download/import and prior workspaces. A separate actual browser run also completed256-attempt Bokeh rendering, a32px geometric chart render and loaded the2070-measurement Dashboard; see `phase7/browser-render-regression.json`. Actual screenshots: merit-self.png,merit-35.png,merit-85.png,merit-curves.png. Existing numerical/render regressions remain in the full suite. No independent physical lens or mobile certification is claimed.

Reproduce: `npm test`; `node scripts/character-merit/demonstrate.cjs`; `node scripts/character-merit/optical-study.cjs`; `node scripts/character-merit/field-density-study.cjs`; `node scripts/character-merit/benchmark.cjs`; `node scripts/character-merit/adversarial-optics.cjs`. Start `python3 -m http.server 8000 --bind 127.0.0.1`, then run browser-regression.cjs with an installed official playwright-core path via PLAYWRIGHT_MODULE. Browser runner uses isolated Chrome; no new application runtime dependency is introduced.
