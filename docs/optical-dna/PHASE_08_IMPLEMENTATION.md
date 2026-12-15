# Phase8 — Manual Optical Optimizer

Build **20261215-manual8**; session/parameter/study API **1.0.0**. Published commit is reported in delivery/Git history. Live:https://tvlmedia.github.io/AccurateLensTool/ . Phase8 only: no autonomous optimizer/search, glass substitution, topology editing or automatic geometry repair.

Verified Phase6/Phase7 completion, source commit312151ef9af4c4110316d2fb9d611ba7a382f207, target/merit contracts1.0.0,39 prerequisite suites, actual stability/performance/geometry/mechanical/quality policies. Original Helios and Phase5 candidate files remain unchanged. Unsupported/incomplete scientific data never become qualified by entering this workspace.

Implemented independent sessions; typed physical variables with sign/plane/domain handling, normalized bounds/steps, locks and scoped anchors; acyclic linear dependencies; immutable candidate generation; existing geometry/first-order/mechanical screening; explicitly authorized bounded compensators; prescribed-plane/iris or explicitly selected recipe convention; baseline/candidate evaluations; finite sensitivities/sweeps/grids; noise-aware qualification; character impact summaries; compatible history/comparison/best selection; undo/redo, portable dependencies and existing exporters. UI has no second ray tracer and dragging does not trigger full DNA.

New files:js/manual-optimizer modules,assets/manual-optimizer.css,scripts/manual-optimizer tests/demo/browser/benchmark,13 reports andphase8 actual sessions/profiles/results/solver/stability/browser/screenshots/schema/performance evidence. Modified:HTML/build delivery/shared worker manifest/coordinator/DNA initialization/release runner/roadmap/schema/validation references. Maker recipe schema/evaluate add ONLY the explicit hashed evaluationConvention option; missing-option historical behavior is unchanged. No optical engine/material or metric-definition refactor. The delivery commit is the exhaustive created/modified-file manifest; unrelated user exports are excluded.

Actual demonstration:85mm full experimental target baseline/perturbations/sensitivity/sweep/grid/refined verification and35mm coverage diagnostics remain incomplete with no fully qualified feasible OMIT candidate. Helios explicitly validates focus/F2/EFL roots, failed bounded roots, self merit0 and local technical/character sensitivity. Qualified best samples belong only to their explicit smaller pilot configuration, never a global optimum or production lens. No winner is automatically applied.

- [Session schema/integrity](OPTIMIZATION_SESSION_SCHEMA.md)
- [Parameter registry](OPTICAL_PARAMETER_REGISTRY.md)
- [Coordinates/units/bounds](PARAMETER_TRANSFORMATIONS.md)
- [Dependencies/locks/topology](PARAMETER_DEPENDENCIES.md)
- [Compensators/physical measurement convention](OPTICAL_COMPENSATORS.md)
- [Sensitivity mathematics/qualification](SENSITIVITY_ANALYSIS.md)
- [Actual validation and42 release suites](SENSITIVITY_VALIDATION.md)
- [Finite sweeps/grids/workload](PARAMETER_SWEEPS.md)
- [Headless architecture/API](MANUAL_OPTIMIZER_ARCHITECTURE.md)
- [Actual performance](MANUAL_OPTIMIZER_PERFORMANCE.md)
- [User guide](MANUAL_OPTIMIZER_USER_GUIDE.md)
- [Phase9 algorithms/readiness](AUTOMATIC_OPTIMIZER_READINESS.md)

**Readiness:** infrastructure suitable for carefully bounded Phase9 work on qualified subsets. Full experimental OMIT optimization remains blocked by missing/unqualified optical conditions, coverage/protocol/mechanical limitations and stochastic derivative qualification. General linked-variable compensators, decenter/tilt, full manufacturing and family management remain outside this release. Stop after Phase8 and wait for approval.
