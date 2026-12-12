# Phase 3B.2 — Advanced Bokeh Character DNA

Build **20261212-dna3b2**. Implementation is ready for publication after final checks. Live application: https://tvlmedia.github.io/AccurateLensTool/ . The delivery chat records the final commit hash after this report is committed; no self-referential commit hash is invented in the commit contents.

This phase adds15 versioned `bokeh.character.*` metrics, direct streaming weighted tensors/profiles, explicit isotropic/energy/field transformations, individually unqualified HDR contour/peak diagnostics, separate foreground/background and vergence sweep measurements, thick-system equivalent framing, independently verified matched central defocus, and conservative mathematical comparison primitives. It reuses the LLE engine, physical bokeh trace, response accumulator, DNA Core, scheduler, recipes and compact profile machinery. Original Helios is unchanged. No3C/4 product or optimizer was built.

Detailed results:

- [Mathematical definitions and IDs](BOKEH_CHARACTER_METRICS.md)
- [Normalization and comparison](BOKEH_CHARACTER_NORMALIZATION.md)
- [Per-descriptor convergence and demonstrated budgets](BOKEH_DESCRIPTOR_CONVERGENCE.md)
- [35/85mm protocols, feasibility and uncertainty](CROSS_FOCAL_LENGTH_PROTOCOLS.md)
- [Helios measurements, browser screenshots and tests](BOKEH_CHARACTER_VALIDATION.md)
- [Performance, storage, memory and readiness](BOKEH_OPTIMIZATION_READINESS.md)

| Candidate | B focus mm | B mag residual | C branch | C source mm | C status | C residual mm | seed uncertainty mm |
|---:|---:|---:|---|---:|---|---:|---:|
| 35 | 477.823916 | -5.98e-08 | background | — | unresolved | — | — |
| 35 | 477.823916 | -5.98e-08 | foreground | 209.24616 | converged | 0.00036740525 | 1.8989453e-05 |
| 85 | 1160.430311 | -4.59e-09 | background | 1390.5506 | converged | -6.3199522e-05 | 2.0527694e-05 |
| 85 | 1160.430311 | -4.59e-09 | foreground | 539.63739 | converged | 7.3063684e-05 | 2.9537354e-05 |


Fast full preset:84measurements; Detailed:468; reduced Reference:90. All primary attempted-work counts match the plans exactly. These are numerical completion counts, not optical match percentages. Unconverged/high-resolution boundaries do not block independently measured direct descriptors.

New implementation files: `js/optical-dna/character.js`, `character-math.js`, `character-contours.js`, `character-definitions.js`, `character-protocols.js`, `character-compare.js`. Core registry/adapters/evaluation/convergence/quality/schema/browser module manifests are extended. Maker recipe/planner/evaluator/scheduler/profile/schema/coordinator modules integrate character tasks, map retention and solver provenance. `index.html`/`optical-dna-ui.js` expose three character levels, category/budget controls, basic measured previews and explicit reference/solve/apply/sweep controls. New scripts/evidence are under `scripts/optical-dna-character` and `docs/optical-dna/phase3b2`. Existing current-browser parity checks now use3B.2 evidence; historical3B.1 artifacts remain unchanged.

Legacy recipe1.0/1.1 presets remain reproducible; new presets use recipe1.2.0. Both exact historic and exact current registry definition sets are imported, with matching definition hashes; arbitrary partial/mutated registries remain rejected. Compact profile schema2.0 remains strict. Character measurements preserve scientific/cache/source identities; map retention is explicit and existing lossless storage validates nested response maps. No raw-data rounding or fake compatibility identities occur.

Remaining limitations: contour/peak outputs are explicitly unqualified; region-intensity does not meet all tested ensemble criteria; C35background is unresolved rather than globally certified impossible; deterministic-shift uncertainty is empirical, not a statistical confidence interval; unsupported custom protocol-to-recipe conventions are rejected; real optical manufacturing tolerances/calibrated radiometry/independent physical lens validation remain outside this phase. The system is a development reference, not a final OMIT Master DNA.

Reproduction commands and all24 test-suite outcomes are in the validation report. GitHub Pages already serves repository main/root; push only the validated implementation and generated evidence, excluding unrelated user lens exports/screenshots. Verify the deployed build after publication and stop for approval.
