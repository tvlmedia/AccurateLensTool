# Proposed Optical DNA architecture — design only

No modules or schema below are implemented by Phase 0. Existing optical engines remain the single source of truth. This architecture is for approval and subsequent incremental delivery, not a second ray tracer.

## Separation of responsibilities

1. **Optical DNA Core**: headless adapter around `LLE` and the existing bokeh core. Resolve immutable prescription, unit/frame/focus policy, material catalogue and aperture provenance; create a private built system; call actual analysis functions; return raw measurements/status/provenance. Do not query DOM, localStorage, theme, exposure or viewer state. Wrap existing globals with explicit dependencies rather than rewriting Snell/intersections.
2. **Metric Registry**: versioned definitions with ID, mathematical definition, source adapter, raw unit/output shape, required inputs/data, sampling/error estimator, frame, normalization eligibility, validation evidence and supported domain. Keep AVAILABLE/PARTIAL distinct from VALIDATED evidence. Unsupported metrics return a typed status/reason and null data, never zero or an invented artistic score.
3. **Analysis Scheduler**: content-hashed jobs, independent private systems per worker, deterministic seed/source IDs, bounded batches, cancellation/generation tokens, priorities and memory budget. Reuse existing worker patterns, not the current `version:zoom` cache identity. Share safe precomputed geometry/material indices within a job; never share mutable cached systems across changed designs. Return only required metrics/compact arrays rather than UI chart DTOs.
4. **Profile Generator**: explicit recipe over focal/conjugate/focus/aperture/wavelength/physical-field/source-depth/sample/resolution states. Runs convergence gates, records failed/missing nodes, and does not refit scenes or resize apertures on a sensor change. Quick/Full/Reference are versioned recipe names with recorded actual settings, not quality claims by label alone.
5. **Profile Schema**: serializable canonical raw data, units, frames, capture conditions, material/prescription/code hashes, sampling, normalization transforms, statuses and evidence. Large linear rasters/contours become referenced binary artifacts with hash, dtype, endian, dimensions and physical pitch. JSON/PNG display images are previews, not substitutes for raw data.
6. **DNA Comparator**: alignment by a declared comparison protocol; convert units, select common supported domains, preserve raw values and separately derive character descriptors. Never interpolate invalid values or treat missing data as agreement. Show model/glass/aperture/validation mismatches and detector clipping. No silent focus or exposure optimization.
7. **Character Merit Function**: consumes qualified comparator residuals, not screenshots. Separate physical feasibility/hard constraints, normalized physical residuals and user artistic weights. Tolerances/scales must have units and floors; zero reference values cannot be divisors. Use confidence/gates, robust loss and held-out verification; define angular residuals moduloπ only when orientation is identifiable. No loss on unreliable circularity or clipped PSFs.
8. **Optimization Engine**: later bounded parameter graph with explicit solves/dependencies, discrete glass choices, geometry validity, trust region/step policy, deterministic coarse sampling and independent higher-fidelity verification. Finite-difference sensitivity validation precedes any gradient claims. No automatic changes are committed until candidate feasibility and full-profile verification pass.
9. **Manufacturing Constraints**: separate registry/evaluator for vertex and edge thickness, sag/clearance over overlapping apertures, collisions, minimum airgap, glass/curvature/asphere manufacturability, barrel/mount/flange envelopes and tolerances. State whether each check is analytic, sampled or unsupported. Unknown mount geometry cannot be assumed clear. Do not equate converged ray tracing with physical feasibility.
10. **Lens Family Manager**: stable IDs for reference and candidate 35/58.6/85 mm designs, source files/hashes, focus mechanisms, target profiles/weights, comparison protocols, constraints, optimization runs and versioned manufacturing states. Preserve original reference immutable. Historical profiles remain reproducible rather than being overwritten by a renamed/current lens.

## Proposed data contract

Illustrative only; not a new working API:

```json
{
  "schemaVersion": "proposal-0",
  "profileId": "content-addressed-id",
  "reference": {
    "prescriptionHash": "sha256",
    "catalogueHash": "sha256",
    "engineCodeHash": "sha256",
    "sourceIdentity": "user-supplied Helios-44 reference",
    "materialFidelity": "nd/Vd model glass; no measured coatings"
  },
  "conditions": {
    "sensorMm": [36.7, 25.54],
    "focusMechanism": "sensor-plane",
    "focusCriterion": "declared paraxial or sampled RMS",
    "sourceDistanceMm": 10000,
    "focusDistanceMm": 2000,
    "wavelengthsNm": [656.3, 589.3, 434.0],
    "wavelengthWeights": [1, 1, 1],
    "fieldDomain": "physical-sensor-mm",
    "aperturePolicy": "fixed-physical-prescription",
    "transport": "relative-isotropic-air-bare-scalar"
  },
  "sampling": {
    "sequence": "shifted-Halton",
    "seed": 42,
    "attemptsPerSource": 65536,
    "pupilGrid": 96,
    "pitchMm": [0.01, 0.01],
    "convergenceEvidence": "artifact-hash"
  },
  "measurements": [{
    "id": "bokeh.covariance",
    "definitionVersion": "proposed-1",
    "unit": "mm2",
    "frame": "raw-sensor-x-right-y-up",
    "value": null,
    "status": "not-evaluated",
    "quality": {"valid": false, "reason": "example only"},
    "validationEvidence": [],
    "rawArtifactHash": null
  }],
  "descriptors": [],
  "artisticWeights": null
}
```

A state must also record the actual sensor world/local z, stop shape/radius, nominal and physically reconciled pupil values, reference image mapping/chief, source emission definition/intensity/diameter, participating surfaces/first-surface frame, exposure-independent raw units, sensor window loss, clipping counts and PDF convention. If a custom model/index table is used, record actual selected indices and fallback/extrapolation flags. Include zoom/group positions where supported.

### Raw → descriptors → artistic weighting

**Raw:** mm, mm² covariance, irradiance/power in explicitly relative units, OPD waves, MTF at absolute lp/mm, valid masks and failures. Preserve these even if a normalized view is generated.

**Descriptors:** centered/scale-normalized bokeh shapes, energy-normalized intensity distribution with original energy stored separately, field-azimuth-relative orientation with confidence, center-to-edge ratios with explicit denominator and matched fields. Descriptor definitions must not discard distortion/centroid shifts, detector-edge loss or absolute contrast required by another metric.

**Artistic weights:** user-declared preference for selected descriptors versus a reference. They have no authority to alter raw optical measurements or fabricate unsupported flare/color. Changing weights cannot require retracing unchanged optics; changing source/focus/wavelength/prescription generally does.

## Cross-focal-length protocols

The reference is the supplied Helios (~58.6 mm F2). Future targets are 85 mm F2 and 35 mm F2 on **ARRI ALEXA Mini LF Open Gate, 36.70×25.54 mm**. The target gate and focal lengths are recipe inputs, not evidence that any existing untracked 85 mm design meets the intended constraints. Geometric coverage must be checked, not assumed from the word full-frame.

| Protocol | Hold fixed / change explicitly | What it answers / essential warning |
|---|---|---|
| Identical physical object distances | Same source/focus distances, positions/sizes/intensities, sensor and physical focus policy | Real shooting setup comparison; subject scale/FOV/defocus differ by focal length. Never demand identical absolute bokeh diameter here. |
| Equivalent subject framing | Adjust camera/subject distance or subject-plane geometry by solved magnification; record motion and focus | Compares character around a similarly sized subject. f-ratio distance scaling is only a starting paraxial guess; use actual magnification/chief mapping. Depth separation and brightness model must be declared. |
| Matched central defocus | Adjust near/far source depth (or a declared camera variable) to match one **measured** on-axis diameter criterion | Useful for comparing normalized off-axis shape and foreground/background structure at equal central blur. Not equivalent scene geometry or radiometric equality; matching can fail or be nonunique. |
| Identical absolute sensor coordinates | Same (x,y) mm, independent of focal length | Same physical image-plane location; useful manufacturing/sensor footprint. Field angle/subject position differ; define IM/RI or explicit chief target rather than silently mixing them. |
| Identical normalized sensor coordinates | Same x/(W/2), y/(H/2) for the chosen gate | Same screen position across sensors. With a fixed Mini LF gate this equals fixed sensor mm; across other formats it does not. Corner rho must say half-diagonal versus independent X/Y normalization. |
| Identical normalized optical field angles | Explicit theta/thetaMax and azimuth; optionally compare actual theta in radians too | thetaMax is a declared design/usable-field criterion, not automatically a sensor half-diagonal or successful chief. Same normalized angle can land at different sensor positions. |
| Geometrically scaled optical system | Scale all physical optical dimensions/apertures and finite conjugates by k=fTarget/fReference (k≈1.4505 for85 and0.5973 for35); document sensor scaling separately | Geometric similarity thought experiment, not an implemented design. First-order focal length/track/pupil scale, F/# stays nominally constant, geometrical blur scales; fixed Mini LF gate samples a different relative image region. Wavelength is not scaled in the real world, so phase/OPD in waves and diffraction do not follow the same geometric scaling. |

### Absolute quantities to retain

EFL, nominal/working/reconciled aperture, pupil sizes/positions, BFL/track/clearances, sensor coordinates and pitch, object/focus distances, bokeh diameters and centroid shifts in mm, MTF at 5/10/20/40/80 lp/mm, chromatic shifts in mm, raw irradiance/relative power under identical emission conditions and specified sensor window. These constrain real optical/manufacturing performance.

### Normalize only for a named character comparison

Use normalized sensor coordinates for field location; centered bokeh coordinates divided by a chosen equivalent radius for shape; integrate each normalized shape/intensity descriptor to unit energy **while retaining original energy separately**; compare orientation relative to radial/tangential field axes only with confidence; optionally quote MTF frequency relative to diffraction cutoff alongside absolute lp/mm. Compare blur diameter relative to central blur only under the declared matched-defocus protocol; retain zero/small central blur as an invalid ratio rather than dividing by zero.

Distortion needs a specified ideal mapping (rectilinear, f-theta or other); magnification/framing changes must not be baked into an arbitrary screen-space warp. Focus-dependent identity needs the same physical focusing mechanism or an explicit sensor-plane proxy label. Energy normalization may help compare shape but must never erase the brightness/vignetting category.

## Cache and execution design

Cache keys: canonical prescription including fixed openings and group state; exact material catalogue/index/absorption/coating versions; engine code hash; wavelength/reference/weights; field coordinate type and values; focus/sensor plane; source geometry/emission/intensity; pixel pitch/window; sampling algorithm/seed/ranges; transport mode and metric-definition version. Display gain/theme/zoom belong only to preview caches. Avoid the current task-version-only identity.

A hierarchy can cache parsed material DTOs, built geometry/indices, field/chief states, accepted pupil data, raw measurement artifacts and derived descriptors separately. Surface changes invalidate downstream geometry/rays; gain changes do not. Distinct prescriptions cannot share mutable field-state caches. Persist warnings/failures with cached results so an invalid cached PSF cannot become valid by omission.

Per-source numeric metrics should eventually accumulate weighted sums (energy, first/second moments, selected raw intercept statistics) without full sensor raster when the definition permits it. This would avoid the measured O(pixels) metric overhead, but is a future implementation and must be checked against the raster definition/pixel integration. Contour/energy-density metrics still need adequate spatial samples/raster support. Existing bokeh grid is a visualization workload; single-source evaluations are the optimizer primitive.

## Stability and validation policy

Preflight: units/catalogue coverage, finite values, actual stop/pupil consistency, explicit opening provenance, geometry feasibility and supported system class. During evaluation: trace rejection reasons, chief/pupil failures, sample counts/weighted support, sensor clipping, FFT-limited results and warnings. Postflight: grid/sample/resolution/seed refinement, bounded convergence, absolute-versus-normalized descriptors and reference comparison.

Reference comparison must match exact prescription/material dispersion, wavelength weighting, apertures, source geometry/emission, focus/sensor state and projection convention. Independent LensSim/OpticStudio or real measurements are not replaced by same-engine forward/backward agreement. Frozen regression fixtures, scalar analytic cases and independent references serve different roles and must be labelled separately.
