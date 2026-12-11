# Physical Bokeh Test Bench implementation plan

Reuse `LLE.buildSystem`, `traceRay`, sag/intersection/refraction, existing glass catalogues and fixed apertures. Use direct finite-source 3D forward paths, not interpolated blur kernels. Reuse deterministic QMC sampling, worker scheduling patterns, physical sensor geometry and the existing viewer with scoped controls.

1. Single finite point/disk emitter, independent sensor focus, known directional proposal PDF, linear energy accumulation, analytic/numerical checks.
2. Physical grid and frame scene construction; only an explicit Fit operation changes physical spacing.
3. Bounded worker jobs, progressive results/cancellation/statistics, scoped viewer, configuration snapshots and PNG.
4. Depth corridor, independent foreground/background groups, seeded random practicals.
5. Linear per-source diagnostics and accepted/rejected directional-pupil visualization, with reliability flags.
6. Browser/CPU benchmarks, convergence/scaling inventory, regression checks and independent-reference status.

Run `npm test` after each phase. No bundler/linter is configured: syntax, runtime and numerical regressions are applicable build checks. Do not claim validated physical accuracy from appearance or self-consistency. Independent LensSim renders require matching references not currently supplied. Mechanical effects require prescribed physical apertures; absent housing/coating information is never invented.
