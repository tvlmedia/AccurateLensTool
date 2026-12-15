# Validation results and reproduction

Prerequisites:42 existing suites passed at Phase8 commit49a67612277ace0e0e6987f1688aee00d807f58a; original39 also remain included. Complete release has45 scripts/suites. Logs:phase9/prerequisite-tests.txt and test-results.txt. Actual Chrome/Node numerical parity compares autonomous proposal vectors, prescription hashes, merit values, independent constraint rows, quality and acceptance decisions, not runtime hashes. No synthetic measurements are represented as optical evidence.

Synthetic known-problem tests (19 grouped scenarios plus repeated algorithm cases) include1D/multidimensional/rotated/scaled quadratics, bounded optimum, discontinuity, deterministic noise, multiple local minima, invalid/missing regions, coordinate/pattern rules, step adaptation/bounds, locks/schema, componentwise restoration, meaningful thresholds, budget caps, cancellation, pause during baseline validation and mid-poll, deterministic checkpoint/resume and sequential/parallel proposal/acceptance equality. Synthetic evaluator exists only as an explicitly labeled test adapter; browser import rejects synthetic checkpoints.

Actual tests validate original Helios self0/recovery,85/35 fixed source/topology/constraints, remaining unknowns, no unqualified feasible winner, independent paired reports, explicit dependencies, ray-attempt/runtime budgets, settled reservations, checkpoint source/engine compatibility and actual browser roundtrip/partial cancellation. Existing Phase8 suites cover planar/sign/log/units/aliases/group locks, dependency/compensator geometry failures, preserved physical plane/iris, source file hashes and finite deterministic optical work. Phase7 completeness/missing/coverage and Phase5 geometry/mechanical suites remain part of the complete release.

Browser: real Chrome159, actual shared worker; autonomous optical search, limits, pause/resume/cancel, checkpoint download/import, qualified/unknown displays, old Manual/Merit/Targets/Scaling/Comparator/Dashboard/Image/Bokeh tabs. Existing Bokeh256-attempt and32px chart renders and2070-measurement Dashboard load are actually executed. Page errors are empty. Main-thread frame intervals/JS-heap snapshot while the Worker searches are measured in browser-evidence.json; these are not whole-browser peak memory.

Reproduce from repository root:

```sh
npm test
node scripts/automatic-optimizer/demonstrate.cjs
node scripts/automatic-optimizer/benchmark.cjs
python3 -m http.server 8000 --bind 127.0.0.1
# separate terminal; official playwright-core must be available
node scripts/automatic-optimizer/browser-regression.cjs
node scripts/automatic-optimizer/browser-render-regression.cjs
node scripts/automatic-optimizer/check-browser.cjs
```

Actual sessions are larger portable archives because they embed deduplicated measured profiles and immutable histories. Original targets remain distinct from selected subsets. Screenshots:automatic-helios.png,automatic-85.png,automatic-35.png. Actual validation.json records algorithm results, physical differences, independent verification, acquisition counts/rays/runtime, multi-start and full-target readiness. Synthetic-results.json is separate.
