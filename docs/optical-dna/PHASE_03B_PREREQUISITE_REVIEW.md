# Phase 3B prerequisite review — 2026-12-12

Status: **implementation not started; prerequisite qualification gate unresolved**.

Reviewed repository revision `ce64188` (`Improve Optical DNA measurement reliability and lossless profile storage`). No production source, original prescription, registry definition, recipe, schema or deployment was changed during this review.

## Phase 3A findings

Phase 3A is implemented. Its implementation report, measurement reliability contract, source-aiming validation, MTF/PSF convergence report, storage report, retained browser evidence and validation/roadmap documentation were inspected. The current complete `npm test` run passed, including engine parity, worker loss, source aiming, lossless old/new profile import, physical aperture, Image Simulation and Bokeh Simulator checks. A second complete run also exited 0; its output is retained in `phase3b-prerequisite/test-results.txt` for this audit.

Architecture inspected: Optical DNA context/backend/adapters, metric registry, public API and schema; Profile Maker recipes, planner, evaluator, scheduler, profile validator, compact storage, worker loaders/coordinator and basic UI. The LLE engine and existing bokeh tracer remain the only optical tracing implementations.

Current formats:

- Optical DNA Core scientific profile: `1.0.0`.
- Profile Maker scientific profile: `2.0.0`.
- Lossless compact storage envelope: `3.0.0`, storage `dna-dag/1.0.0`.
- Existing detector-unclipped moment response definition: `local-response/1.0.0`.
- Recipes: `1.0.0`; optional Phase 3A numerical controls use `1.1.0`.

The original supplied ZMX still hashes to SHA-256 `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5`.

## Unresolved gate and interpretation

The Phase 3A report explicitly recommends the following gate:

> Before advanced bokeh descriptors, validate full-support weighted kernels under ray/refinement/rotation changes

Existing `adapters.rays` accumulates continuous optical and sensor moments and energy. `optical-dna-maker/evaluate.js` retains those summaries. Neither supplies a retained, versioned full-support local intensity raster with independently tested numerical detector bounds. The existing regressions validate weighted moments, clipping, counts and transport, but do not establish the proposed raster response under independent detector resolution/support and field rotation changes.

**This is missing qualification evidence, not a demonstrated defect in LLE or a failed existing regression.** Treating the recommendation as a critical prerequisite is this review's conservative interpretation, based on Phase 3B's explicit requirement to stop if critical prerequisites remain unresolved. The user request itself requires prerequisite verification; the Phase 3A report calls this gate recommended, not mandatory.

Before advanced descriptors can be represented as qualified measurements, a bounded qualification study must establish:

1. Conservation of all-transmitted linear energy separately from sensor-contained energy, with attempted/accepted counts and the existing inverse-proposal weights.
2. Numerical detector support/resolution changes that leave the prescription, clear apertures, stop, physical source, field and image plane unchanged.
3. Explicit out-of-support counts/energy; no claim that finite sampled extrema certify the complete physical support.
4. Independent ray-count and raster-resolution refinement, plus rotation covariance of the full response, with metric-specific failure/uncertainty states.
5. Measured memory and retention limits before Reference-sized response-map workloads. Phase 3A's approximately 2.2 GiB main-process high-water measurement does not qualify a larger map workload.

B/C solvers are currently unsupported. Their implementation/qualification belongs to the requested Phase 3B scope and is **not separately used as a reason to block entry**. Existing unresolved center-normalized MTF denominator qualification likewise is not evidence that bokeh itself is invalid.

## Additional numerical probe

`phase3b-prerequisite/probe.cjs` uses the existing context, adapter and bokeh tracer only. Run from repository root with `node docs/optical-dna/phase3b-prerequisite/probe.cjs`. Output retained as `helios-moment-probe.jsonl`.

Conditions: original preserved Helios snapshot; Mini LF 36.7 × 25.54 mm; nominal F2 with original physical openings; paraxial sensor-plane focus 800 mm; source 10000 mm; point source diameter 0 mm; 587.5618 nm; no Fresnel/absorption weighting beyond the existing proposal weights; shifted-Halton seed 42. Fields sampled for this probe are center and full diagonal corner. Attempt budgets 4096, 16384, 65536 and 262144 are independent complete passes, not additional nested-prefix counts. Reported milliseconds are actual local single evaluations, not controlled cross-platform benchmarks.

At 262144 attempts, the corner's all-transmitted moment-equivalent diameter is about 1.218 mm while the sensor-contained moment-equivalent diameter is about 0.496 mm. This demonstrates why detector crop cannot serve as intrinsic bokeh shape. It does **not** validate contours, intensity maps, perceived swirl, a manufactured Helios, or convergence of any new descriptor. The point probe is not a Phase 3B profile or an OMIT Master DNA.

## Delivery state

No Phase 3B implementation, build identifier, metric identifiers, new scientific schema, commit or GitHub Pages deployment is claimed. No 35/85 mm advanced comparison, B/C solver, contour, advanced intensity or full-map convergence result was fabricated. Stopped at the prerequisite gate as interpreted above. The existing original lens and application remain unchanged.
