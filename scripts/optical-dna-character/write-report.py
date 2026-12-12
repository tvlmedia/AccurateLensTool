"""Render documentation tables from recorded scientific evidence, never fabricate measurements."""
import json,gzip,hashlib
from pathlib import Path
root=Path('docs/optical-dna');p=root/'phase3b2'
def read(name):
 f=p/(name+'.json');return json.loads(f.read_text() if f.exists() else gzip.decompress((p/(name+'.json.gz')).read_bytes()))
def doc(name,text):(root/(name+'.md')).write_text(text.strip()+'\n')
s=read('sampling-study');h=read('helios-character');c=read('cross-focal-protocols');b=read('benchmarks');cv=read('descriptor-convergence');syn=read('synthetic-study')
metric_table='| ID suffix (`bokeh.character.`) | Minimum demonstrated attempts |\n|---|---:|\n'+'\n'.join(f"| `{r['id'].split('.')[-1]}` | {r['minimumDemonstratedAttempts'] or 'Not qualified'} |" for r in cv['rows'])
helios='| Diagonal | Optical diameter mm | Sensor diameter mm | A | Elliptical edge/center | ESS |\n|---:|---:|---:|---:|---:|---:|\n'
for r in h['rows']:
 if r['aperture']==2 and r['sourceMm']==10000:
  a=r['values']['bokeh.character.anisotropy'];helios+=f"| {r['field']} | {r['moments']['equivalentMomentDiameterMm']:.6f} | {r['sensorMoments']['equivalentMomentDiameterMm']:.6f} | {a if a is None else round(a,6)} | {r['values']['bokeh.character.intensity']['elliptical']['edgeToCenterRatio']:.6f} | {r['sampling']['effectiveSamples']:.0f} |\n"
protocols='| Candidate | B focus mm | B mag residual | C branch | C source mm | C status | C residual mm | seed uncertainty mm |\n|---:|---:|---:|---|---:|---|---:|---:|\n'
for r in c['rows']:
 for branch in r['branches']:
  v=branch['protocolC'];fmt=lambda x:'—' if x is None else f'{x:.8g}'
  protocols+=f"| {r['targetEflMm']} | {r['protocolB']['candidateSubjectMm']:.6f} | {r['protocolB']['residual']:.3g} | {branch['branch']} | {fmt(v['candidateSourceMm'])} | {v['status']} | {fmt(v.get('residualMm'))} | {fmt(v.get('uncertaintyMm'))} |\n"
bench='| Recipe | elapsed ms | executed attempts | compact bytes | gzip bytes | valid / unconverged / insufficient / undefined |\n|---|---:|---:|---:|---:|---|\n'
for r in b['benchmarks']:
 q=r['quality'];bench+=f"| {r['name']} | {r['runMs']:.2f} | {r['work']['executedRayAttempts']} | {r['compactBytes']} | {r['gzipBytes']} | {q['valid']} / {q['unconverged']} / {q['insufficient_sampling']} / {q['not_evaluated']} |\n"
doc('BOKEH_CHARACTER_METRICS',r'''
# Bokeh Character metric contract — Phase 3B.2

All fifteen `bokeh.character.*` definitions are version 1.0.0. Existing IDs and definitions are unchanged, including legacy sensor-clipped bokeh measurements. New measurements describe all transmitted ray intersections before sensor clipping; sensor moments and capture fraction are separately retained. They reuse `adapters.sourceState` and the existing `bokeh-core.trace`, including physical surface clipping, finite emitter size, relative emitter/PDF weights and supported transmission.

For positive ray weights w, W=Σw, centroid c=Σwx/W, C=Σw(x−c)(x−c)ᵀ/W and ESS=W²/Σw². Rejected primary attempts remain in the relative optical-power denominator. Streaming weighted Welford second moments are retained; compensated monomials through degree four about the first positive hit are translated to the centroid. This avoids large global-origin subtraction, but cannot eliminate every ill-conditioned/outlier case. Third/fourth moments are not absolute calibrated radiometry.

| Stable suffix | Definition / units | Availability |
|---|---|---|
| `moments` | Centroid mm; covariance mm²; axes 4√λ mm; equivalent diameter 4(det C)^¼ mm; aspect √(λmax/λmin) | Fast |
| `directional` | Radial/tangential projected variance, μ3/μ4, 4σ width, covariance C_rt; width ratio radial/tangent; centroid minus source chief, mm | Fast; center directional components null |
| `anisotropy` | (C_tt−C_rr)/(C_tt+C_rr), bounded [−1,1] | Fast; center null, true zero preserved |
| `orientation` | Major eigenvector angle modulo 180°, [cos2θ,sin2θ], eigenvalue-gap confidence, squared radial/tangential alignment | Null for eigengap ≤.05; confidence is not probability |
| `higher_moments` | Full central tensor through degree 4, directional skew μ3/variance^1.5, kurtosis μ4/variance² and excess−3 | ESS≥8192, refinement required; outlier flags |
| `normalization` | Recorded centroid, one isotropic moment radius, normalized covariance, optical energy divisor and field basis | Fast; degenerate scale null |
| `acceptance` | Accepted/attempted, relative mean optical/sensor contribution, sensor fraction | Proposal dependent; no T-stop or absolute flux claim |
| `radial_profiles` | Direct weighted circular and moment-ellipse radial bins; integrated fractions, area density, containment | Detailed/reference, two ray passes |
| `directional_profiles` | Signed x/y/radial/tangent projected bins at the shared isotropic scale | Detailed; center r/t null |
| `quantiles` | Weighted q05/q25/q50/q75/q95 finite-bin intervals; q95−q05 directional width | Bin midpoints are estimates; bounds retained |
| `energy_curve` | Centroid-centered circular radial CDF; all optical energy including overflow in denominator | Geometric, not diffraction PSF |
| `intensity` | Center rho≤.25; edge .75≤rho≤1; area densities, edge/center, center depression relative to mean interior rho≤1, edge energy fraction | Zero center ratio null; no single-pixel maximum |
| `asymmetry` | (positive-half−negative-half) optical contribution / total about centroid, separately x/y/r/t | Signed; no cat-eye score |
| `contours` | .5/.8/.95 highest-density captured-energy cell regions; ties, multiple loops/holes, area/perimeter/equivalent diameter/hull/solidity/convexity/circularity | Experimental, always unconverged |
| `peaks` | Unsmoothed finite-bin candidate maxima/minima and central-difference density gradient near rho=1 | Experimental, always unconverged; no certified peak count |

Radial direction is the outward optical image-field direction; tangential is +90°. Center direction remains undefined unless `externalAxisDeg` is explicitly supplied. Orientation is axial, so 179° and 1° differ by 2°. An ellipse alone does not establish a cat-eye, and anisotropy alone does not establish perceived photographic swirl. Individual measurements, physical rejection counts, finite-source conditions and optical-versus-sensor differences remain available without a combined score.

Each registry definition includes units, mathematical definition, required family/inputs, normalization, ESS minimum, convergence, quality eligibility, computational cost, validation evidence, limitations and future optimization suitability. No subjective label is a physical metric.
''')
doc('BOKEH_CHARACTER_NORMALIZATION',r'''
# Bokeh Character normalization and comparison

Absolute responses retain millimeters, raw supported optical contribution and the sensor plane. Shape coordinates are z=(x−c)/s with **one** isotropic scale s=D_equivalent/2=2(det C)^¼. Thus aspect, asymmetry and orientation survive; scale and translation remain in the transformation record. Energy coordinates divide by all transmitted weight W. Rejected samples, sensor loss, numerical crop and finite profile-support overflow are separate.

Field alignment applies the declared radial/tangential orthonormal basis after translation and isotropic scaling. It never rotates every response onto its major axis. Without an explicit center convention field alignment is undefined at center. Translation and isotropic shape normalization are invariant under their respective transformations; absolute centroids/widths are covariant. Radial/tangential statistics rotate with the optical field; global orientation intentionally changes under rotation. Shape covariance is not independently normalized along x and y.

Circular profile rho=|x−c|/s preserves ellipticity in the distribution. A separately labelled ellipse-density profile uses rho²=(u/a)²+(v/b)² with a=2√λmax and b=2√λmin. This removes ellipse deformation only for analyzing internal density; it is **not** the bokeh shape representation. Asymmetry and shape descriptors remain separate. No reliable contour-relative radial coordinate is offered because contours are unqualified.

For a radial bin [rho_i,rho_i+1], density = (bin contribution/W)/[πab(rho_i+1²−rho_i²)], circular a=b=s. Integrated energy and intensity density are distinct. Uniform disks and ellipses therefore have constant density, although integrated outer-annulus energy grows. Profiles include overflow in W, do not hide cropped energy and retain coordinate edges and physical scales. Directional bins use [−maxRho,+maxRho], radial bins [0,maxRho]. Weighted quantiles return bin intervals; fixed-bin midpoint widths are not exact order statistics.

`characterCompare` exposes signed scalar/relative differences (relative null at zero reference), piecewise-linear signed curve L1/L2 distances on a declared common domain, unit-energy L1/L2/TV/Jensen–Shannon, conservative histogram overlap and exact piecewise-linear CDF Wasserstein-1. Coordinate labels must match; domains are never silently extrapolated. Map normalization records centroid, isotropic scale, optional field rotation and optical-energy divisor. Map comparisons conservatively integrate affine quadrilateral/cell overlap on a common grid, record retained energy fractions, and explicitly unit-normalize the compared retained mass. That comparison must not be used to hide a loss difference: acceptance/loss remain separate inputs. No major-axis alignment occurs automatically.

Boundary comparison returns vertex-sampled symmetric Chamfer/Hausdorff estimates, not continuous contour distances. IoU, continuous Hausdorff, certified contour asymmetry/axes/directional boundary widths and contour-relative profiles remain unsupported pending qualified contour inputs. No user-facing Comparator, weighted merit function or combined match percentage is included.
''')
doc('BOKEH_DESCRIPTOR_CONVERGENCE',f'''
# Independent descriptor convergence

Phase 3B.2 examines 4096, 16384, 65536, 262144 and 1048576 attempted rays, seeds 7/42/123, center/corner of the original Helios on Mini LF, nominal F2, focus800/source10000 mm, 587.5618 nm, zero-diameter source. Detailed profiles use 512 bins over rho [0,4]. Table minima require the last adjacent refinement, all available cross-seed comparisons and the metric ESS minimum. Undefined center r/t and center orientation are excluded. These are **minimum demonstrated conditions in this experiment**, not universal budgets or permission to trust a low-budget production result. Recipe `valid` means its declared nested refinements passed; independent-seed ensemble certification is reported separately by the study, not silently inferred for every profile.

{metric_table}

Raw comparisons, required/achieved ESS and seed counts: [descriptor-convergence.json](phase3b2/descriptor-convergence.json). Full samples: [sampling-study.json.gz](phase3b2/sampling-study.json.gz).

Tolerances were set before the studies and were not loosened: moments/directional/normalization abs.001 across comparable components; anisotropy abs.005; orientation .2° plus axial-vector comparison; skew/kurt abs.03+rel.02; radial/projected distributions TV≤.03; energy CDF abs.01. Acceptance compares fractions abs.002 and optical/sensor relative contribution rel.01 with a 1e−12 absolute floor. Other descriptors abs.001+rel.01. Full component units and criteria are in registry/quality code and raw records; a multi-component tolerance is a declared engineering criterion, not a physical uncertainty bound.

ESS minima: basic1024, orientation/profiles/energy/asymmetry4096, higher moments/quantiles/intensity8192, experimental contours/peaks16384. Quantiles additionally require full normalized directional bin width ≤.04; support overflow prevents profile qualification. Kurtosis>100 in monitored global projections flags outlier sensitivity. Orientation is null for covariance eigengap≤.05. Near-degenerate distributions return undefined components instead of invented zeroes. A raw measurement without refinement remains unconverged.

Intensity does not pass all tested seeds/refinements even at 1M; no blanket bright-rim reliability claim is made. Contours and peak/gradient candidates are always descriptor-unqualified. Synthetic rotations at 0/15/30/45/60/90°, 32/64/128 grids and nearest/bilinear kernels retain area/perimeter variations. HDR thresholds .5/.8/.95 have ties and uncertain grid boundaries. Low-resolution map convergence from 3B.1 does not qualify these descriptors or the unconverged 128² support. Radial-bin sensitivity is recorded at 64/128/256/512 independently of 2D rasters. Conservative TV from256→512 at262144 attempts is .01300/.01298(center circular/ellipse) and .01099/.02156(corner), all≤.03. Earlier64→128 fails both fields and corner128→256 ellipseTV=.03351 fails. See [bin-convergence.json](phase3b2/bin-convergence.json). The512-bin ray-budget table is conditional on this bin study;128-bin production results do not imply a continuous-density qualification.

Higher budgets cannot repair an inappropriate coordinate convention, a missing center direction, crop, outlier domination or unqualified boundary method. No optimizer should treat null, insufficient, unconverged, invalid, unsupported or cancelled values as zero or as reliable inputs.
''')
doc('CROSS_FOCAL_LENGTH_PROTOCOLS',f'''
# Cross-focal measurement conditions

All temporary 35/85 mm models are spherical geometric fixture scalings of the original 58.600227 mm Helios; they are not designed OMIT lenses. Radii, thicknesses, physical clear apertures and iris scale together; glass identity does not change. Mini LF remains 36.70×25.54 mm. A separate complete geometric scale invariance test scales sensor and conjugates too; fixed-sensor character is intentionally not invariant. No optimization changes a prescription.

A uses identical focus800 mm and sources10000/background or400/foreground. B uses the LLE thick-system finite-conjugate paraxial magnification at reference subject800 mm, solves candidate focus on a log-distance domain100..100000 mm using bracket scan/bisection, and independently checks a real-chief central differential at image ±.01 mm. It requires positive real image conjugates. B preserves source/subject object-distance ratio from S1. It does not also match blur.

C holds focus800 mm, physical apertures, fixed constructed sensor plane, sensor, wavelength and point-source convention. Its central target is all-transmitted equivalent moment diameter. It scans17 object-vergence locations on each foreground/background branch, keeps all sampled sign-changing brackets, selects the first and bisects with safeguards, up to48 iterations. Sampling16384/search and262144/final; consistent seed42 during solve, final seed42 plus independent supported shift7, and independent reference seed7. Verification accepts only |residual|+max(seed diameter difference, reference seed difference)≤.001mm and both ESS>4096. This empirical difference is not a statistical confidence interval. Source distance is then shared by **all** off-axis fields. No field is resized, refocused or independently rematched.

{protocols}

The 35mm background target is outside the **observed** scan range and remains `unresolved/outside_observed_range_not_global_proof`. Finite scanning is not a global feasibility certificate; physical impossibility is not fabricated. Generic bracket tests distinguish certified analytic range failures (`physically_unreachable`) from unbracketed numerical observations (`unresolved`). A positive-real-object vergence sweep explicitly marks nonpositive requested vergence physically unreachable on that defined branch. Invalid focus domains and unsupported focus construction are rejected. Only the supported paraxial sensor-plane focus model with zero offset is offered for these protocols.

Full records include identities, source/focus distances, magnifications/residuals, sampled ranges, every solver evaluation, all brackets, iteration counts, sampling budgets, verification values/ESS, physical iris, achieved sensor plane and executed primary work: [cross-focal-protocols.json.gz](phase3b2/cross-focal-protocols.json.gz). These include the per-condition central and off-axis moments, anisotropy, asymmetry, profiles, acceptance and sensor clipping for A/B/C, including unconverged statuses. An observed-but-unverified C solution never becomes a valid recipe condition.

Headless B/C accept supported base configurations and retain conventions through the context. Applying a solver result into the browser character recipe is deliberately narrower: default Mini LF,587.5618nm,point source,unit intensity,no transmission/absorption; candidate hash, branch, focus/source and nominal physical aperture must still match. Arbitrary custom protocol conventions cannot be applied through this recipe shortcut. Reference identity is explicit and candidate hash is rechecked after edits.

Vergence sweep records source vergence minus focus vergence offsets +.002,+.001,+.0002,0,−.0002,−.0008,−.00115 per mm, including actual object distance, image-space paraxial defocus, field measurements and physical metadata. Foreground/background are separate; equal physical distance offsets are not equated. The zero-offset response is geometric aberrated ray structure, **not** a diffraction PSF. See [focus-transition.json](phase3b2/focus-transition.json).
''')
doc('BOKEH_CHARACTER_VALIDATION',f'''
# Phase 3B.2 validation evidence

Mathematical validation is separate from simulated lens validation; independent manufactured-lens validation remains pending. Original file SHA-256 remains `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5`. Preserved imported prescription hash remains `{h['sourceHash']}`. Original glass data, physical apertures and prescription are unchanged.

Deterministic synthetic tests cover disk, ellipse, rotated/nearly-circular ellipse, bright rim, center bright, annulus, asymmetric clipped support, two intensity peaks, nonuniform weights, sensor crop, numerical crop and sparse samples. Analytic ellipse covariance (.64,.25), kurtosis2, disk fourth moment.125, uniform area-density ratio1, known radial CDFs and quantile intervals are checked. Translation by1e6 and isotropic scaling preserve normalized tensors within declared tolerances. Rotation/frame tests cover seven angles. Quantile midpoint estimates preserve enclosing intervals. Synthetic HDR95 disk area is checked to .08mm², and annular holes remain in loop representation. These do not qualify general optical contours. Annulus-area quadrature tests use4096 radial×64 angular points and tolerance.04 for discontinuous exact-region ratios; production tolerance is not loosened.

{helios}

Table: actual direct Helios measurements at262144 attempts/seed42, nominalF2,focus800/source10000mm,point emitter,587.5618nm,MiniLF. They are raw measured values with sampling uncertainty; edge/center remains unqualified as an ensemble descriptor. The corner optical diameter (~1.218mm) and clipped sensor diameter (~0.496mm) differ substantially; sensor shape cannot stand in for optical character. Center A=None is an undefined radial direction, not zero anisotropy. Full field progression, physical iris, rejection counts, raw higher moments, circular/elliptical profiles and containment are in [helios-character.json.gz](phase3b2/helios-character.json.gz), including foreground400mm and representativeF2.8/F4 reduced-iris conditions. Other clear apertures remain fixed.

Profiles at64/128/256/512 bins and finite sources0/.1/5mm are recorded in [profile-sensitivity.json.gz](phase3b2/profile-sensitivity.json.gz). [synthetic-study.json.gz](phase3b2/synthetic-study.json.gz) separates kernel/grid/angle/threshold sensitivity, sensor/numerical clipping and computation timings. Actual Character none-versus-bare-interface weighting is recorded in [transmission-study.json](phase3b2/transmission-study.json): center relative mean contribution6.620544e−6→4.160762e−6, corner2.317583e−6→1.453616e−6; these are relative, not calibrated flux. Existing bare-interface/absorption physical tracer tests remain part of the full suite. Finite-source widening and weighted contributions are retained, not deconvolved or artistically corrected.

Actual Chromium workers export their results through [browser-validation.html](phase3b2/browser-validation.html). The actual downloaded evidence was imported by `scripts/optical-dna-character/import-browser.cjs`; Node did not manufacture browser outputs. Same-source replay validates101 legacy Quick measurements,6 new detailed descriptors,42 Fast Character recipe measurements, raw response cells, strict profile export/import identities and exact primary budgets. Largest new numerical difference was5.684341886080802e−14, within abs/rel1e−10. Legacy response raw-cell tolerance1e−16 and moment tolerance1e−10 remain unchanged. Browser B/C same-lens regression converges; independent verification shift is genuinely different after fixing a seed override uncovered during review.

Browser UI smoke testing used the built-in double-Gauss sample with explicitly locked estimated apertures (not the Helios scientific reference). Detailed F2.8 generated156/156 results with0failures, retained visible quality flags, displayed anisotropy and area-density previews, solved/applied C with unchanged candidate hash, and exercised a vergence sweep. Existing Bokeh Simulator completed4096 attempts in0.96s; Image Simulation completed its480×309 monochrome geometric chart render. No browser console errors were observed during the inspected run. Sample locked dimensions remain assumptions, not manufactured geometry.

![Actual browser protocol verification](phase3b2/browser-protocol.jpg)

![Actual browser worker validation](phase3b2/browser-validation.jpg)

Reproduce from repository root:

```sh
npm test
node scripts/optical-dna-character/study.cjs
node scripts/optical-dna-character/synthetic-study.cjs
node scripts/optical-dna-character/summarize.cjs
node scripts/optical-dna-character/pack.cjs
node scripts/optical-dna-character/transmission-study.cjs
node scripts/optical-dna-character/bin-study.cjs
python3 scripts/optical-dna-character/write-report.py
python3 -m http.server 8000
# Open phase3b2/browser-validation.html, Run, download actual evidence.
node scripts/optical-dna-character/import-browser.cjs /absolute/path/to/download.json
npm test
```

All24 scripts passed:22 existing suites plus character mathematics/integration/protocols and actual browser Character parity. They include deterministic shared passes, weighted tensors, bins/quantiles/orientation domains, immutable snapshots, exact Fast/Detailed work, retained maps, certified-vs-observed feasibility, B/C recipe application, cancellation, strict historic imports, default engine parity, Image Simulation and Bokeh Simulator. Remaining experimental descriptors are not silently promoted to valid.
''')
doc('BOKEH_OPTIMIZATION_READINESS',f'''
# Practical readiness and performance

Fast Character avoids profiles and all 2D maps: one streaming physical trace pass for each independent refinement budget, shared by its seven metrics. Detailed/Reference add a deterministic replay to accumulate profiles after the measured centroid/scale are known; primary work is2N per independent budget. Optional maps use that same replay. Requested attempts are different from accepted/ESS and from previously cached samples. Aiming/setup and unexposed internal LLE traces are not called primary Monte Carlo attempts. No optimizer throughput is inferred from these measurements.

{bench}

Fast and Detailed rows are the complete supplied presets. Reference is an explicitly reduced representative recipe: F2,background,center/corner,seeds7/42/123, three refinements65536/262144/1048576,512 profile bins,128² retained maps. It is not the full Cartesian preset or an OMIT Master. Full serialized recipe and quality counts are included in [benchmarks.json](phase3b2/benchmarks.json). Serialization and strict validation times, worker counts and memory snapshots are retained there. Profile size includes provenance/refinement arrays and retained maps; gzip is lossless, not value rounding.

Whole-study sampled peak RSS was{b['sampledPeakRssBytes']/2**20:.1f}MiB; OS process peak was{b['processPeakRssBytes']/2**20:.1f}MiB. This includes many retained study cases, serialization/roundtrip comparisons and recipe worker heaps. It is **not per map**, a browser RSS measurement or a bounded optimizer evaluation allowance. Fast code retains streaming accumulators, not all rays; the evidence-generation process deliberately retains many result arrays.

Per-capture `runtime.traceMs` and `descriptorMs` separate measured trace calls from accumulation/profile finish; their sum excludes some setup/yields. `synthetic-study` isolates moment/profile, contour and conservative-map comparison timings. Synthetic 1000 profile comparisons are measured separately. Cross-focal records include isolated B/C solver elapsed time, every executed evaluation and independent verification work. Timings are local single-run observations with instrumentation and concurrent browser activity, not portable latency guarantees or optimizer throughput claims.

| Use | Ready now | Required restrictions |
|---|---|---|
| Phase3C characterization UI | Yes, for next approved phase | Preserve per-descriptor flags, foreground/background, physical versus normalized conditions and explicit unsupported contours |
| Fast future optimization primitives | Conditional | Use qualified direct moments/anisotropy/acceptance at an adequate measured budget; low-budget presets remain screening measurements, not guaranteed objective values |
| Refined character matching primitives | Conditional | Explicit normalization, profile/energy criteria, independent seeds and bin checks; preserve clipping/loss and source convention |
| Phase4 comparison infrastructure | Foundation available | No combined match score/merit weights yet; resolve task-specific tolerances and missing/unconverged treatment first |
| Contour/peak/intensity targets | Not generally ready | Contours/peaks unqualified; intensity lacks ensemble convergence in this study; no subjective bright-rim classification |
| Automatic optical optimization | Not implemented | Requires separate approval, valid geometry constraints and a validated objective strategy |

No artistic weighting, character merit function, Lens Family Manager, flare model, full3C dashboard, user-facing DNA Comparator or automatic prescription optimization is included. Scaling fixtures are validation only. Stop after3B.2 and await approval.
''')
doc('PHASE_03B2_IMPLEMENTATION',f'''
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

{protocols}

Fast full preset:84measurements; Detailed:468; reduced Reference:90. All primary attempted-work counts match the plans exactly. These are numerical completion counts, not optical match percentages. Unconverged/high-resolution boundaries do not block independently measured direct descriptors.

New implementation files: `js/optical-dna/character.js`, `character-math.js`, `character-contours.js`, `character-definitions.js`, `character-protocols.js`, `character-compare.js`. Core registry/adapters/evaluation/convergence/quality/schema/browser module manifests are extended. Maker recipe/planner/evaluator/scheduler/profile/schema/coordinator modules integrate character tasks, map retention and solver provenance. `index.html`/`optical-dna-ui.js` expose three character levels, category/budget controls, basic measured previews and explicit reference/solve/apply/sweep controls. New scripts/evidence are under `scripts/optical-dna-character` and `docs/optical-dna/phase3b2`. Existing current-browser parity checks now use3B.2 evidence; historical3B.1 artifacts remain unchanged.

Legacy recipe1.0/1.1 presets remain reproducible; new presets use recipe1.2.0. Both exact historic and exact current registry definition sets are imported, with matching definition hashes; arbitrary partial/mutated registries remain rejected. Compact profile schema2.0 remains strict. Character measurements preserve scientific/cache/source identities; map retention is explicit and existing lossless storage validates nested response maps. No raw-data rounding or fake compatibility identities occur.

Remaining limitations: contour/peak outputs are explicitly unqualified; region-intensity does not meet all tested ensemble criteria; C35background is unresolved rather than globally certified impossible; deterministic-shift uncertainty is empirical, not a statistical confidence interval; unsupported custom protocol-to-recipe conventions are rejected; real optical manufacturing tolerances/calibrated radiometry/independent physical lens validation remain outside this phase. The system is a development reference, not a final OMIT Master DNA.

Reproduction commands and all24 test-suite outcomes are in the validation report. GitHub Pages already serves repository main/root; push only the validated implementation and generated evidence, excluding unrelated user lens exports/screenshots. Verify the deployed build after publication and stop for approval.
''')
print('Seven Phase3B.2 reports generated from recorded evidence.')
