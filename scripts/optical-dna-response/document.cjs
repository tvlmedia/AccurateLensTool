'use strict';
const fs=require('fs'),path=require('path'),base=path.join(__dirname,'../../docs/optical-dna'),p=path.join(base,'phase3b1'),read=n=>JSON.parse(fs.readFileSync(path.join(p,n))),write=(n,s)=>fs.writeFileSync(path.join(base,n),s.trimEnd()+'\n');
const sampling=read('sampling.json'),ras=read('raster.json'),syn=read('synthetic.json'),rot=read('rotation.json'),perf=read('performance.json'),manifest=read('manifest.json'),qual=read('qualification.json'),spread=read('seed-spread.json');const max=(a,f)=>Math.max(...a.map(f)),fmt=(n,d=6)=>n===null||n===undefined?'undefined':Number(n).toFixed(d),exp=n=>n.toExponential(3),table=(heads,rows)=>'| '+heads.join(' | ')+' |\n| '+heads.map(()=>'---').join(' | ')+' |\n'+rows.map(r=>'| '+r.join(' | ')+' |').join('\n');
const reps=sampling.filter(r=>r.seed===42&&r.rays===262144),corner=sampling.filter(r=>r.seed===42&&r.field===1&&!r.condition),rotation=rot.filter(r=>r.kind==='physical-Helios-field'),range=f=>max(rotation,f)-Math.min(...rotation.map(f));
write('BOKEH_RESPONSE_MAP_FOUNDATION.md',`# Bokeh response-map foundation

Build 20261212-dna3b1; response definition \`bokeh-response-map/1.0.0\`. This is a geometric linear detector foundation. No advanced character descriptors, contour boundaries, artistic scores, B/C solvers or optimizer are implemented.

## Optical and numerical separation

\`response-capture.js\` calls the existing \`adapters.sourceState\` and \`bokeh-core.trace\` on a private immutable LLE context. It does not duplicate intersection, refraction, source aiming, glass dispersion, Fresnel or absorption calculations. Existing renderers are unchanged. The detector in \`response-map.js\` receives only accepted physical (x,y,w) samples in millimeters. Optical and sensor-clipped maps are filled from those same intersections. Test instrumentation compares every accepted intersection/weight and rejected-ray reason across different bounds/kernels exactly.

For each accepted ray the physical sensor membership test is |x|≤W/2 and |y|≤H/2. Numerical membership is inclusive xmin≤x≤xmax, ymin≤y≤ymax. Sensor and numerical tests are independent. Sensor clipping never defines the intrinsic optical shape. Accepted intersections outside the numerical detector still enter direct optical moments and energy accounting.

## Supported contributions

The existing tracer returns w = emitter intensity × transmission / directional proposal PDF. The proposal is the existing 95% lens cone / 5% forward hemisphere mixture. Its full-support component avoids an artificial hard cone cutoff. With transmission \`none\`, this is still inverse-PDF-corrected relative emitter contribution, **not an unweighted geometric ray histogram**. \`bare\` adds existing scalar unpolarized interface Fresnel transmission. Existing absorption is supported only when engine material data are present; missing data are not invented. A uniform finite emitter disk averages spatial emission with constant total emitter intensity as its diameter changes.

Raw cells store sums of contributions, not tone-mapped brightness. Divide sums by attempted rays for the relative per-emitter estimator; rejected rays remain in the denominator. Optional area division would be needed to express a relative density. No absolute calibration, coating model, measured spectral radiometry or T-stop calibration is claimed. Sensor beamOmega/relative illumination is a different quantity and must not be silently substituted for this estimator.

## Detector conventions and methods

Bounds are [xmin,ymin,xmax,ymax] in physical image-plane mm. Row-major arrays have row zero at ymin; pitch is [(xmax−xmin)/width,(ymax−ymin)/height]. Cells hold integrated contribution. Raster-derived moments place each cell's contribution at its centre.

Default \`nearest\` means cell-membership histogram (floor index), not snapping the actual optical ray. It adds no reconstruction kernel. Optional \`bilinear\` splats onto four cell centres using nonnegative tensor-product tent weights summing to one. Outside taps of an inside sample clamp onto the nearest edge cell; an outside sample is never splatted back in. This conserves energy but introduces a documented numerical spread: away from edges the per-ray added diagonal covariance is f(1−f)·pitch² ≤ pitch²/4. It is not physical blur. Edge clamping can also introduce centroid bias; the half-cell position bound remains applicable. Physical sensor membership is tested before either kernel, so its cell-centre representation can extend up to half a cell beyond the sensor edge.

## Numerical support and budgets

Fixed bounds use exactly N trace attempts. Automatic support uses an explicit deterministic pilot, padded sampled extrema and a nonzero minimum span, then a fresh N-attempt accumulation pass. Optional bounded replay expands bounds using every sampled accepted intersection, including outliers. Replays retrace the same deterministic optical paths; they do not move the sensor/source/iris or edit glass. At most three final passes are supported. Every pilot and replay attempt, accepted/rejected work count, support history, final sample count and maximum work budget is recorded. Repeated prefixes still count as executed work. A too-small budget fails before any trace. Cancellation returns an explicit missing result plus exact completed primary work.

Pilot extrema do not certify continuous physical support. All final out-of-bounds rays and contribution are recorded. Exhausted support budgets remain numerically truncated/unconverged; missing regions are never reconstructed. The API does not infer a globally unreachable field from a failed chief solver or finite rejected sample set. A general physical reachability certifier remains unsupported.

Raster allocation allowance is checked before allocating two Float64 detectors. It is not a hard cap on engine/runtime/serialization RSS. Array precision is never rounded to reduce size. A zero-energy or rejected response is never a zero-valued valid measurement.

## Headless usage

\`const DNA=require('./js/optical-dna');\`

\`const context=DNA.createContext(lens,{focus:{model:'sensor-plane',criterion:'paraxial',distanceMm:800},bokeh:{sourceDistanceMm:10000,sourceDiameterMm:0,intensity:1}});\`

\`const result=await DNA.responseMaps.capture(context,{field:'center',rays:262144,width:128,pilotAttempts:4096,margin:.2,maxPasses:2});\`

The result has nullable \`value\`, existing Optical DNA \`quality\`, completed sampling counts and timing. A successful single capture starts unconverged; structural \`validate(...).valid\` means a well-formed record, **not** scientific convergence. Use \`qualification(previous,current,explicitCriteria)\` for increasing-budget same-seed tests. A coarse comparison cannot qualify a finer map. Sensor-map quality is independent and is not promoted by optical-map evidence.

## Retention and compatibility

\`retain:false\` keeps moments, accounting, support and metadata but returns values:null. It cannot be used for map-difference qualification. \`serialize/deserialize\` uses the existing lossless Phase 3A DAG envelope3, dedicated carrier kind \`bokeh-response-map\` (carrier schema2) and the explicit response version. It is deliberately rejected by a Profile Maker importer; use the response codec. Numbers retain IEEE-double precision.

\`DNA.responseMaps.attach(profile,responses)\` optionally stores validated maps under \`extensions.responseMaps\` of an existing scientific schema2 profile, without changing its recipe or scheduled measurement counters. Each capture records its separately executed diagnostic work, including pilots/replays; it must not be described as already included in the old scheduler budget. The extension validator checks prescription provenance against the source/evaluation snapshots. Existing scientific schemas1/2 and compact envelope3 remain supported. No legacy moment metric is reinterpreted as a raster or contour metric.

## Quality vocabulary

Reuse existing states: valid (only explicit qualified optical map), insufficient_sampling, unconverged, invalid_geometry, unsupported, calculation_failed, cancelled. Numerical truncation is an explicit \`numerical_truncation\` flag under unconverged, not a new incompatible global status. Unsupported weighting/material conditions return unsupported; memory/budget failures return calculation_failed with explicit reasons. Global physical unreachability is explicitly not certified. Future advanced-descriptor eligibility still requires its own convergence evidence.
`);
write('BOKEH_ACCUMULATION_VALIDATION.md',`# Bokeh accumulation validation

Reproduce: \`node scripts/optical-dna-response/check.cjs\`; numerical study: \`node scripts/optical-dna-response/study.cjs\`. Raw evidence: \`phase3b1/synthetic.json\`, \`raster.json\`, \`sampling.json\`, \`capture-work.json\`, retained maps and full test log.

Eleven deterministic polar-quadrature distributions are used: uniform disk, ellipse, rotated ellipse, nearly circular ellipse, annulus, bright rim, centre bright, asymmetric support, separated multiple peaks, nonuniform weighted disk and sparse samples. Additional sensor-truncated and numerically truncated tests are distinct. Quadrature uses equal-area radial bins and uniform angles (32768 samples in the main synthetic study); mathematical validation is not physical lens validation.

Independent expectations: unit disk covariance diag(1/4,1/4); ellipse semi-axes(1.6,1) covariance diag(.64,.25); annulus r∈[.6,1] variance .34 per axis; disk weight r² gives variance1/3; weight1−r² gives variance1/6; disk weight1+.8x gives centroid x=.2. Radial quadrature introduces O(radialBins⁻²) error in nonconstant weights; tests bound that error explicitly. Disk encircled fraction is min(1,r²), annulus is clamp((r²−.36)/.64,0,1). Direct weighted Welford moments and raster moments are computed separately. Major/minor moment diameters are 4√eigenvalue, equivalent diameter 4(det covariance)^(1/4); these are not contours.

Both kernels conserve the supported contribution. Maximum measured relative synthetic conservation residual: **${exp(max(syn,r=>r.relativeConservationResidual))}**. Production accounting records total accepted = numerical inside + numerical outside and total accepted = sensor inside + sensor outside, plus the sensor/numerical intersection. No loss is renormalized away. The checked floating-point bound is 128·epsilon·max(1,attempts)·total contribution; it is conservative accumulation-error allowance, not a sampling confidence interval. Actual residuals are much smaller. Cell arrays and stored totals/moments are revalidated on import. Recomputed transcendental moment components allow 128·epsilon absolute/relative roundoff for JS-engine portability; browser atan2 differed by about7.1e−15 degrees. This is not a relaxed optical convergence tolerance.

Nearest-cell versus bilinear, ellipse at128²:

${table(['Kernel','Centroid max error mm','Covariance max error mm²','Aspect error','Measured accumulation + summary ms'],syn.filter(r=>r.kind==='ellipse'&&r.width===128).map(r=>[r.method,exp(r.centroidErrorMm),exp(r.covarianceErrorMm2),exp(r.aspectError),fmt(r.elapsedMs,3)]))}

Bilinear has excellent interior centroid preservation but higher covariance error for this smooth quadrature case due to its tent spread. Nearest-cell was selected as the transparent unsmoothed default, not because it always minimizes every error. Both remain available with method/version metadata.

For nearest-cell every represented location moves by at most δ=half cell diagonal. The weighted centroid error is at mostδ; a conservative second-moment perturbation bound is2Rδ+δ² for support radiusR about the direct centroid. Bilinear has the interior covariance addition described in the foundation document. Errors are numerical detector errors; optical intersections remain untouched.

Tests also exercise exact per-intersection invariance across changed bounds/kernels, source/stop/sensor-plane preservation, deterministic repeat arrays, cancellation, support replay accounting, explicit budget/memory rejection, bare-interface weighted energy, invalid geometry, corrupt map rejection, omitted-map retention and compact/profile-extension round trips. Sparse and empty cases do not become valid merely because an array can be allocated.
`);
write('BOKEH_SAMPLING_CONVERGENCE.md',`# Bokeh sampling convergence

Study conditions: original preserved Helios snapshot, Mini LF36.70×25.54mm, nominalF2 with locked original physical apertures, focus800mm, source10000mm, point emitter diameter0mm, 587.5618nm, transmission none. Source-plane position and sensor-plane focus stay fixed. Deterministic shifted-Halton seeds7/42/123 are all retained; these are deterministic shifts, not claimed independent IID samples. Primary attempt budgets4096/16384/65536/262144; centre/corner additionally1048576 because the native128² map had not stabilized. Every condition has fixed pilot-derived physical bounds across budgets. Uncertainty is the observed between-seed range, not a confidence interval.

Corner, seed42:

${table(['Attempted','Optically accepted','Direct moment-equivalent diameter mm','Sensor-contained diameter mm','TV vs previous on32² grid'],corner.map(r=>[r.rays,r.sampling.accepted,fmt(r.direct.equivalentMomentDiameterMm),fmt(r.sensor.equivalentMomentDiameterMm),r.comparison?fmt(r.comparison.totalVariation):'not compared']))}

A stable moment diameter does not establish a stable spatial distribution. At1048576 attempts, seed42 native128² TV changes are ${fmt(qual.find(r=>r.width===128&&r.rays===1048576&&r.seed===42&&r.field===0).checks.mapTotalVariation)} at centre and ${fmt(qual.find(r=>r.width===128&&r.rays===1048576&&r.seed===42&&r.field===1).checks.mapTotalVariation)} at corner. Both remain unconverged under the study's3% TV target. Explicitly area-coarsened32² maps pass this target at that budget for both fields and all three seeds. The saved32-qualified maps are **32² maps**, not finer maps falsely qualified from a coarse comparison.

## Declared study error budget

These are interpretable study targets, not universal optical thresholds: per-attempt energy relative change≤1%; centroid change≤.002mm; max covariance component change≤.001mm²; aspect absolute change≤.01; defined axial orientation change≤.2°; max EE fraction change≤.01; unit-energy map TV≤.03 at the map's own resolution; final optical effective samples≥4096. Raster centroid allowance is quarter maximum pitch and covariance allowance maximum pitch², with measured errors retained separately. TV bounds the change in probability assigned to any event on that declared cell grid. A3% target is a chosen error budget, not evidence that a future contour or rim metric tolerates3%.

Encircled energy fractions retain the total physical contribution as denominator when available; the returned numerical capture fraction makes truncation explicit rather than rescaling it to100%. It uses common physical radii and current direct centroid when comparing maps; cell-centre discretization has radial uncertainty up to half a cell diagonal. Undefined orientation on both nearly isotropic maps is recorded as undefined, not angle zero. A defined/undefined mismatch cannot pass the angle gate. Finite accepted counts do not guarantee convergence. Single captures always start unconverged/insufficient; native map TV, numerical support and direct/raster agreement must be checked before promotion. Sensor maps require their own qualification.

Practical guidance from these cases:4096/16384 are diagnostic attempts, often too few accepted rays for maps;65536 is useful for preliminary direct moments but not a reference intensity map;262144 with128² provides inspectable distributions with explicit map-noise flags;1048576 with32² passed the declared coarse-map criteria. Native128² would require more refinement or a differently declared spatial measurement scale; this API's current explicit per-pass ceiling is1048576, so higher-budget capability remains future work rather than silently increasing it. No advanced-descriptor minimum is certified.

See \`seed-spread.json\`, \`qualification.json\` and \`sampling.json\` for every value and failure flag. Physical pupil acceptance is distinct from effective weighted samples and from sensor capture. Zero numerical loss in these tested rays is not a proof of complete continuous response support.
`);
write('BOKEH_RASTER_CONVERGENCE.md',`# Bokeh raster convergence

The same262144-attempt physical sample set is reused for every raster/kernel in each field. Intersections are retained temporarily **only in this explicitly instrumented debug study**, not in production profiles. Bounds and ray weights remain fixed. Resolutions32/64/128/256/512 are evaluated independently of sampling budgets. A512² map is a numerical comparison reference, not a claimed physical truth or a sampling-converged response.

Conservative resampling integrates exact source/destination cell overlap assuming uniform contribution within each original cell. The full common physical support is retained and overlap fractions are reported. This preserves mass but cannot recover subcell information. Different dimensions are never compared using raw pixel differences. The raster study uses a **47² nonaligned comparison grid**: an aligned32² grid would aggregate nested histogram bins identically and hide within-bin raster differences. Sampling comparisons separately state their grid size.

Corner, nearest cell:

${table(['Raster','Centroid error mm','Max covariance error mm²','TV vs512² on47² grid','Direct moment ms','Raster moment ms'],ras.filter(r=>r.field===1&&r.method==='nearest').map(r=>[r.width+'²',exp(r.centroidErrorMm),exp(r.covarianceErrorMm2),fmt(r.commonGridComparison.totalVariation),fmt(r.directMomentMs,3),fmt(r.rasterMomentMs,3)]))}

Moment errors generally decrease with finer pitch, but individual finite-sample centroid errors need not be monotone. Finer grids can show more sampling noise at fixed ray count. Bilinear comparison results remain separate because its kernel changes the numerical covariance. EE is cell-centre integration with an explicit half-cell radial error scale.

Two Float64 detectors require16·width·height bytes (128²:262144bytes;512²:4194304bytes), before returned arrays, moments, engine and codec copies. The API checks a64·width·height allocation allowance against an explicit limit; it does not pretend this is a hard process RSS cap. A memory-limited response returns a missing result with an explicit reason rather than reducing resolution or sampling silently.
`);
write('BOKEH_ROTATION_VALIDATION.md',`# Bokeh rotation and translation validation

Synthetic ellipses are tested at0/15/30/45/60/90/135°, with zero and(.013,−.009)mm translations (subpixel at128² over6mm support), using identical quadrature and both kernels. Tests compare direct analytic transformations and raster-derived centroids/covariance. Ellipse orientation is axial modulo180°. Nearly circular axis ratio1.001 falls below the existing normalized covariance eigengap threshold.05 and remains undefined.

Across the tested synthetic rotation/translation set: maximum centroid error ${exp(max(rot.filter(r=>r.kind==='synthetic-ellipse'),r=>r.centroidErrorMm))}mm; max covariance error ${exp(max(rot.filter(r=>r.kind==='synthetic-ellipse'),r=>r.covarianceErrorMm2))}mm²; maximum axial orientation error ${fmt(max(rot.filter(r=>r.kind==='synthetic-ellipse'),r=>r.orientationErrorDeg))}°. Bilinear's interior centroid error is near roundoff; its known extra covariance is not treated as optical anisotropy.

## Physical field azimuths

Actual LLE/bokeh rays are retraced at the same physical image height11.178052mm (50% diagonal radius) at the same seven azimuths,262144 attempts each. This radius lies inside the rectangular Mini LF sensor at every tested angle. The75% radius would exceed the sensor height at90° under the current context field contract and is not silently forced into a different format. Optical responses, not rectangular sensor crops, are used for rotational covariance.

Measured energy-mean range divided by angle0 mean: ${exp(range(r=>r.energyMean)/rotation[0].energyMean)}. Aspect-ratio range: ${exp(range(r=>r.aspect))}. Radial covariance range: ${exp(range(r=>r.radialVarianceMm2))}mm²; tangential covariance range: ${exp(range(r=>r.tangentialVarianceMm2))}mm². These small differences are finite deterministic sampling effects; no assertion of bitwise optical rotation invariance is made.

${table(['Azimuth °','Accepted','Relative energy / attempt','Radial variance mm²','Tangential variance mm²','Aspect'],rotation.map(r=>[r.angle,r.accepted,exp(r.energyMean),fmt(r.radialVarianceMm2),fmt(r.tangentialVarianceMm2),fmt(r.aspect)]))}

Field-aligned covariance here is a **validation diagnostic of rotation**, not an implemented swirl/tangential character score. No arbitrary centre radial direction is introduced. Sensor-clipped maps are not required to be rotationally invariant under a rectangular gate. All arrays/angles and synthetic translations remain in \`rotation.json\`.
`);
write('PHASE_03B1_IMPLEMENTATION.md',`# Phase 3B.1 — Bokeh response-map foundation and validation

Build **20261212-dna3b1**. Scope complete for the bounded foundation/validation delivery described here. **Phase3B.2 has not started.** Local implementation only; no GitHub Pages push/publish was requested or performed.

## Prerequisites and root cause

Reviewed the prerequisite audit, Phase3A reliability/convergence/source-aiming/storage documentation and existing core, engine, scheduler, schema and rendering code. The original prerequisite experiment was reproduced before edits: all eight numerical rows exactly match after excluding timing. The blocker was missing detector-map representation and qualification evidence, not a demonstrated LLE/refraction defect. Phase3A already had all-transmitted moments and relative energy, but not a versioned full optical raster with separately measured numerical bounds and sampling/raster/rotation validation.

Original supplied ZMX SHA-256 remains \`${manifest.sourceFileSha256}\`. It was not edited. Engine/bokeh/render code is unchanged; the existing source-state adapter is reused. No second ray tracer or artificial optical effects were added.

## Delivered components and files

- New \`js/optical-dna/response-map.js\`: conservative histogram/bilinear detectors; physical/sensor/numerical accounting; direct/raster moments and EE validation; conservative area resampling; structural/energy validation.
- New \`js/optical-dna/response-capture.js\`: existing-tracer headless capture, explicit pilot/replay work, support/memory/budget limits, opt-in qualification, compact response codec and optional profile extension.
- Core adapter/API/backend/browser-worker loaders expose the foundation without new advanced metric IDs or changes to existing registry definitions.
- Profile Maker validates retained response extensions. Existing recipes/scheduler/measurement totals remain unchanged. New captures are explicitly separate diagnostic work, not silently included in a legacy plan's budget.
- Minimal Optical DNA diagnostic controls: resolution/budget/kernel/field/conjugates/source diameter, optical/sensor response selection, linear versus log display previews, raw export, bounds/accounting/quality metadata. Previews never enter calculations. No complete dashboard.
- New \`scripts/optical-dna-response/{synthetic,check,study,check-browser,import-browser,document}.cjs\` and \`plot.py\`; full suite includes new response and actual-browser parity regressions.
- Six phase documents plus capability/schema/validation/roadmap updates. The exact delivery file list is in \`phase3b1/CHANGED_FILES.txt\`. Numerical artifacts, raw compact maps, browser evidence and test output live in \`docs/optical-dna/phase3b1/\`.

## Actual validation

110 synthetic kernel/resolution cells,50 fixed-ray raster cells,68 sampling/foreground records and35 synthetic/physical rotation records are retained. The final study executed **${manifest.executedCaptureCalls} captures / ${manifest.executedPrimaryRayAttempts.toLocaleString('en-US')} primary attempts**, including pilots, replay work and explicit debug retraces (see \`capture-work.json\`). Tests compare actual paths across detector changes, not screenshots.

Maximum synthetic relative conservation residual: ${exp(max(syn,r=>r.relativeConservationResidual))}. Weighted disk/ellipse/annulus/bright-rim/centre-bright/asymmetric/multiple-peak/sparse and separate numerical/sensor truncation cases pass documented analytic/direct tests. Original foreground and background are separate physical source conditions;400mm foreground is not described as an equal-defocus counterpart to10000mm background.

Reference measurements, seed42,262144 attempts,128²:

![Linear optical and sensor-clipped response previews; display gain is separate from measurement data](phase3b1/helios-response-maps.png)

${table(['Condition','Diagonal field','Accepted','Optical moment diameter mm','Sensor-contained diameter mm','Numerical lost contribution'],reps.map(r=>[r.condition||'background10000mm',r.field,r.sampling.accepted,fmt(r.direct.equivalentMomentDiameterMm),fmt(r.sensor.equivalentMomentDiameterMm),r.energy.outsideNumerical]))}

The optical corner is about1.218mm while its captured sensor piece is about.496mm: crop must not be interpreted as intrinsic bokeh shape. Original prerequisite corner numbers differ slightly because this five-field study assigns a different deterministic source index than the earlier six-field probe; the earlier exact eight-row probe was separately reproduced, not silently relabelled.

At1048576 attempts, the centre/corner32² maps meet the declared qualification criteria for all three seeds. Native128² maps remain unconverged under the same3% TV error target. This is a measured limitation, not a failing accumulator or fabricated universal sampling minimum. None of these results validates future contours, rim structure or a physical manufactured Helios.

## Performance and memory

This final actual study took ${fmt(perf.elapsedMs/1000,3)}s. Instrumented262144-attempt128² captures in retained reference cases took ${fmt(Math.min(...perf.responses.map(r=>r.elapsedMs)),2)}–${fmt(max(perf.responses,r=>r.elapsedMs),2)}ms. These are local single-run times, include per-ray timing overhead and context/cache effects, and are not universal browser promises. Detailed tracing, pilot/bounds, accumulation, moment, energy, resampling/comparison, EE and codec timings are retained separately.

The seven retained reference maps use compact ${Math.min(...perf.responses.map(r=>r.compactBytes)).toLocaleString('en-US')}–${max(perf.responses,r=>r.compactBytes).toLocaleString('en-US')}bytes and gzip ${Math.min(...perf.responses.map(r=>r.gzipBytes)).toLocaleString('en-US')}–${max(perf.responses,r=>r.gzipBytes).toLocaleString('en-US')}bytes per optical/sensor pair. Codec times: export ${fmt(Math.min(...perf.responses.map(r=>r.serializeMs)),2)}–${fmt(max(perf.responses,r=>r.serializeMs),2)}ms; import ${fmt(Math.min(...perf.responses.map(r=>r.deserializeMs)),2)}–${fmt(max(perf.responses,r=>r.deserializeMs),2)}ms. This is lossless storage, not precision reduction.

Study OS high-water RSS: ${fmt(perf.processHighWaterRssBytes/1048576,2)}MiB;10ms sampled RSS and heap/array-buffer readings are also retained. This single process includes stored study rows, transient debug intersections, maps and codec copies across prior conditions. It is not a per-capture minimum or a browser/process-tree memory cap. Browser absolute RSS is unmeasured.

## Browser and regression evidence

Actual Chromium core and Profile Maker workers generated six core results, a16384-final-attempt64² response (+4096 pilot), a101-measurement Quick profile and exact browser export/import identity. Current same-source Node replay agrees at abs/rel1e−10 for existing measurements; response cell differences are below1e−16 and direct response moments agree at the tested tolerance. The retained evidence is an actual browser download, not Node-generated expected data. Historic Phase3A browser artifacts remain untouched; current regression fixtures live in phase3b1.

The app diagnostic was exercised with the built-in f35 sample: unspecified apertures were explicitly rejected; after explicitly locking that sample's inferred apertures, capture produced10842/65536 accepted final rays,69632 total attempts including pilot, zero numerical/sensor loss and an unconverged preview. Window selection and existing Bokeh/Image Simulation navigation were checked. This sample UI test is not presented as an original-Helios UI import or physical lens validation. The native reference file chooser stalled; original-reference measurements instead used the preserved, hash-verified snapshot in actual browser workers.

\`npm test\` passes the existing20 scripts plus the two new response scripts. Retained full output: \`phase3b1/test-results.txt\`. Existing LLE engine parity, Image Simulation, Bokeh Simulator, apertures, strict old/new profiles, budgets, cancellation, workers and source aiming remain covered. A tiny cross-JS-engine atan2 roundoff mismatch found during response import was corrected with a numerical-roundoff tolerance while keeping raw values lossless.

## Reproduction

1. \`node docs/optical-dna/phase3b-prerequisite/probe.cjs\`
2. \`node scripts/optical-dna-response/check.cjs\`
3. \`node scripts/optical-dna-response/study.cjs\`
4. \`node scripts/optical-dna-response/document.cjs\`
5. \`python scripts/optical-dna-response/plot.py\` (NumPy/Pillow; display previews only)
6. \`python3 -m http.server 8000\`, open \`docs/optical-dna/phase3b1/browser-validation.html\`, run and download actual evidence; import it with \`node scripts/optical-dna-response/import-browser.cjs /path/to/download.json\`. The app diagnostic is under Optical DNA.
7. \`npm test\`; current browser fixtures must be refreshed from real browser execution after a core change, not reconstructed in Node.

## Remaining limits and readiness for3B.2

The foundation is ready for **separately approved, descriptor-specific** Phase3B.2 work. It does not supply a blanket reliable high-resolution intensity map: native128² remained noisy at the tested maximum; finer512² cells at the same ray budget cannot be treated as more reliable merely because they look smooth. A sampling/refinement error budget and independent seed evidence remain mandatory for each future descriptor.

Finite pilot/final rays cannot certify complete continuous optical support or globally unreachable fields. Only sampled truncation is quantified. Weighted-QMC seed spread is empirical, not a rigorous uncertainty interval. Bare Fresnel/absorption remain engine-limited relative models. Original Helios glasses are approximate; no manufactured-lens validation or final OMIT Master designation exists. No unsupported metric is filled with a fabricated zero. Profile response retention is opt-in and separate from legacy scheduled counts. These limitations are visible rather than conditions for silently expanding this phase.

No Phase3B.2 contours, circularity/cat-eye/swirl/artistic descriptors, framing/matched-defocus solvers, comparator, match percentage, merit function, automatic optimizer or full dashboard was implemented. Stop here and await approval.
`);
const append=(name,text)=>{const f=path.join(base,name),marker='\n## Phase 3B.1 response-map foundation';let old=fs.readFileSync(f,'utf8'),i=old.indexOf(marker);if(i>=0)old=old.slice(0,i);fs.writeFileSync(f,old+marker+'\n\n'+text+'\n');};
append('METRIC_CAPABILITY_MATRIX.md','Build20261212-dna3b1 adds the headless `DNA.responseMaps` numerical detector API and optional diagnostic/profile retention. No advanced metric identifier is promoted or reinterpreted. Fixed/pilot/bounded replay support, sensor/optical separation, inverse-PDF relative weights, moments/EE validation and conservative resampling are implemented. Native map reliability is conditional on measured sampling/raster/support criteria. Full128² maps remain unconverged in the reported maximum-budget cases;32² qualification is explicitly separate. See [implementation](PHASE_03B1_IMPLEMENTATION.md).');
append('PROFILE_SCHEMA.md','Existing scientific schemas1/2 and storage envelope3 are unchanged. Response definition `bokeh-response-map/1.0.0` includes bounds, dimensions/pitch, physical coordinate convention, raw double arrays or explicit null retention, kernel, weighting, contribution partitions, sampling and exact pilot/replay counts, physical/source/sensor/iris provenance, convergence and quality. Standalone response codec uses a dedicated `kind:bokeh-response-map` carrier schema2 through the existing lossless DAG store; it is not a Profile Maker profile. Optional scientific-profile `extensions.responseMaps` is explicitly validated, including related prescription hashes. Captures are separate diagnostic executions and do not silently alter old recipe/plan budgets. No retained rays or advanced descriptors are required. See [foundation](BOKEH_RESPONSE_MAP_FOUNDATION.md).');
append('VALIDATION_RESULTS.md','The complete suite passes with two new response foundation/browser-parity scripts. Reproduced prerequisite numeric results exactly (timings excluded); added110 synthetic cases,50 raster cells,68 optical sampling/foreground records and35 rotation records. Relative synthetic energy residual≤'+exp(max(syn,r=>r.relativeConservationResidual))+'. Actual same-source browser/Node raw-cell parity is tested. Native128² map convergence is not claimed;32² centre/corner maps meet the declared criteria at1048576 attempts across seeds7/42/123. [Current report](PHASE_03B1_IMPLEMENTATION.md), [retained tests](phase3b1/test-results.txt). Original ZMX hash unchanged.');
append('DEVELOPMENT_ROADMAP.md','Phase3A remains complete. Phase3B.1 numerical response-map foundation and bounded qualification infrastructure are now implemented and validated; Phase3B.2 advanced descriptors remain unimplemented and require approval. Recommended next scope: descriptor-specific convergence definitions using retained linear maps, without artistic weighting, comparator or optimization. Native128² sampling noise, absence of continuous support/reachability certificates, model radiometry and physical validation limits remain explicit. See [implementation and readiness](PHASE_03B1_IMPLEMENTATION.md).');
console.log('Six requested phase documents and four existing documentation sections generated from actual retained evidence.');
