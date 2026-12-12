# Versioned DNA recipes 1.0.0

Recipes are serializable, reusable independently of a lens and hashed canonically in full. Every setting—including execution and quality policy—is explicit. `preset()` returns an editable copy; `validateRecipe()` rejects unknown/missing keys, malformed metrics/conditions, duplicate axes, nonfinite values, nonincreasing refinements or mismatched final budgets. `recipeHash()` excludes no secretly inferred settings. A worker-count override can be used to benchmark the same recipe identity without editing the recipe.

All default recipes use Mini LF36.70×25.54mm, fixed apertures (`reject_auto`), nominal iris settings, sensor-plane focus, point sources (diameter0, intensity1), seed42 shifted-Halton, no Fresnel/absorption by default, both sensor-clipped and unclipped-optical bokeh response modes, moment retention, workers2 and adaptive=false. No artistic weights exist. Raw ray arrays are not retained; `retention:none` removes the additional raw linear moment/power summary, while requested measurements remain. Coating data are not inferred.

| Setting | Quick | Full | Reference |
|---|---|---|---|
| F-settings | 2 | 2,2.8,4 | 2,2.8,4,5.6,8 |
| Focus mm | 1500 | 800,1500,3000 | 800,1500,3000,10000,infinity |
| Wavelength nm | 587.5618 | 486.1,587.5618,656.3 | same three |
| Axes | diagonal | horizontal,vertical,diagonal | same three |
| Normalized positions | 0,.5,1 | 0,.25,.5,.75,1 | 0,.2,.4,.6,.8,.9,1 |
| Unique fields | 3 | 13 | 19 |
| Final bokeh attempts/source | 4096 | 32768 | 262144 |
| Explicit bokeh refinements | 2048,4096 | 8192,16384,32768 | 65536,131072,262144 |
| MTF pupil grids | 24,48 | 24,48,96 | 48,96,192 |
| Diagnostic PSF FFT caps | not selected | 256,512 | 512,1024 |
| Foreground/background source mm | 500/10000 | 200/100000 | 200/100000 |
| Minimum accepted support | 1000 | 4096 | 4096 |

## Category matrices, not a Cartesian product

Focus/aperture conditions are two sweeps: all selected apertures at anchor1500mm focus, plus all selected focus distances at anchorF2, with their intersection deduplicated. Quick has one pair, Full five, Reference nine. Configurable anchors must be members of the selected lists.

- Global first-order EFL/pupils/BFL/nominal and stop-equivalent F-number/FOV are evaluated once per selected aperture and wavelength at anchor focus. Finite track and magnification follow the aperture/focus sweeps. No per-field first-order repetition occurs.
- MTF, geometric illumination and audited aberration nodes follow the sweep pairs, unique fields and requested wavelengths. The center is shared between axes and normalization dependencies reuse center calculations per grid.
- Bokeh follows those same sweep pairs/fields/wavelengths, separately for each explicit foreground/background source. One ray pass per context/field/refinement supplies all compatible moments/counts and both detector/optical response windows.
- PSF is a diagnostic only at the reference wavelength, anchor aperture/focus and outermost configured field, with explicit FFT refinement. No claim that these caps resolve it.
- Reserved metrics are identified before execution and remain null/unsupported. B/C protocols and inconsistent foreground/background classifications are marked unsupported before tracing. At infinity a finite background source is not falsely labelled background.

| Workload | Quick | Full | Reference |
|---|---:|---:|---:|
| Core measurements | 101 | 6130 | 16048 |
| Tasks | 17 | 1000 | 2608 |
| Context units | 2 | 45 | 81 |
| Requested primary bokeh attempts | 36864 | 22364160 | 444530688 |

These are exact planned sums of explicit refinement passes, not all optical engine ray calculations. First-order aiming, illumination boundary rays, MTF pupil/FFT work and PSF rays are additional; their exact internal counts are not exposed by the engine. Actual execution can be smaller if a field cannot be aimed, a context fails, or the user cancels. Such failures and attempted counts remain visible; no successful node silently uses fewer attempts. Reference is a reviewed workload plan, not an automatically completed master.

ProtocolA uses identical physical focus and source distances across focal lengths and preserves absolute moment axes in mm. ProtocolB-equivalent-framing and ProtocolC-matched-central-defocus are reserved and explicitly unsupported; no approximate thin-lens solver or hidden iris/geometry adjustment is used. Foreground and background are separate source IDs and task metadata, never pooled.

`phase2/recipe.schema.json` is the structural schema; runtime validation supplies the detailed numeric, metric-category, anchor and budget invariants. Quick/Full artifacts and the Reference plan are development fixtures, not IronGlass OMIT Master DNA.


## Phase 3B.2 update — 20261212-dna3b2

Legacy quick/full/reference1.0 and optional-controls1.1 presets remain unchanged. Version1.2 adds `character-fast`, `character-detailed`, `character-reference` with category-specific matrices, seeds, profile bins and optional representative maps. Fast allocates no raster. Reference maps only selected field positions. Explicit B/C solutions can be applied under the documented default conventions, with candidate/conditions/branch verification. See [implementation](PHASE_03B2_IMPLEMENTATION.md) and [readiness benchmarks](BOKEH_OPTIMIZATION_READINESS.md).
