# Optical DNA profile schema 1.0.0

The machine-readable draft2020-12 schema is `fixtures/profile.schema.json`; source of truth is the frozen `schema` export in `js/optical-dna/schema.js`. Runtime validation also checks metric-specific shapes, five requested MTF frequencies, units, definition compatibility, counts, canonical configuration, snapshot/provenance/content hashes and JSON-safe finite numbers. Schema validation alone is insufficient for those semantic invariants.

Profile fields: schemaVersion, engineIdentity (engineVersion/engineHash, coreVersion/coreHash, applicationBuild, definitionHash, materialHash), applicationBuild, profileId, lensName, prescriptionSnapshot, prescriptionHash, measurementConfiguration, configurationHash, metricDefinitions, measurements, qualityFlags, validationStatus, knownLimitations, unsupportedMetrics, creation, extensions. Top-level unknown properties and incompatible schema/definition versions are rejected. `extensions` is the explicit JSON-safe future namespace; no future comparator, manufacturing, physical-measurement or artistic data is required today.

Measurement fields: metricId, definitionVersion, value, units, conditions, method, quality, validation, sampling, convergence, warnings, limitations, request, prescriptionHash, contextConfigurationHash, configurationHash, cacheIdentity, measurementHash. Conditions include physical/normalized field, gate, actual incoming chief angle, focus mechanism and distances, sensor position, nominal/physical-stop F-numbers, stop diameter, wavelengths/weights/reference, transmission/absorption, aperture provenance and actual sampling metadata. Unknown top-level condition keys are rejected; extensible engine metadata lives in documented object-valued subfields.

Example partial shape (the complete importable fixture is helios-phase1-profile.json; this excerpt is intentionally not an importable profile):

```json
{
  "schemaVersion": "1.0.0",
  "metricDefinitions": {"first_order.efl": "1.0.0"},
  "measurements": [{
    "metricId": "first_order.efl",
    "definitionVersion": "1.0.0",
    "value": 58.59894854594303,
    "units": "mm",
    "quality": {"status": "valid", "flags": []}
  }],
  "extensions": {}
}
```

## Lossless snapshots and identities

`dna-tree/1` tags preserve undefined, NaN, ±Infinity, −0, BigInt, Date, typed arrays, sparse-array holes and plain/null-prototype data objects in JSON. Nonfinite prescription input is therefore preserved and can be rejected by optical validation without ambiguous JSON null conversion. Evaluation values themselves must be finite JSON or explicit null with quality/reason. Unsupported cyclic graphs, functions, symbols, custom prototypes, accessor/nonenumerable properties, or extra Date/typed-array properties are rejected. Shared object aliases are copied by value; graph identity is not part of the prescription data contract.

Own keys are canonicalized deterministically; arrays/order and holes remain significant. Decode uses own-property definitions, including for names like __proto__, rather than prototype mutation. Public snapshots are frozen; restore produces an independent mutable evaluation copy. This preserves existing surface metadata, glass tables, apertures/locks, all parsed coefficients and nested arrays, not just a selected radius/thickness list.

Prescription SHA-256 hashes the tagged canonical tree. Context hash covers canonical explicit configuration. Per-measurement configuration hash additionally covers metric/request options. cacheIdentity covers prescription hash, that configuration hash, engine/core/material/definition identities and metric definition version. measurementHash is a separate content checksum of the completed result (excluding itself). profileId covers prescription, full explicit request list/configuration, engine identity and definition versions, excluding creation time. Version strings alone are not substituted for source/data identity.

Import checks internal compatibility and integrity; hashes are not authentication, a digital signature or proof of physical correctness. Portable SHA-256 is tested against Node crypto. Worker execution order does not change identities. Different JS runtimes can produce minute floating-point differences in result values/content checksums; same-input cache identities remain equal, and tested cross-runtime numerical tolerance is abs/rel1e-10. Do not require content hashes to be bit-identical across runtime implementations.

## Import/export

`serializeProfile(profile)` validates before canonical JSON export. `deserializeProfile(text)` parses, strictly validates and freezes the result. `validateProfile(profile)` returns `{valid, errors}`; `validateMeasurement` throws on malformed contract. Missing IDs/values are not filled with zero, old metric versions are not reinterpreted, and NaN/Infinity cannot silently turn into null. Profile future fields belong under extensions or require a schema revision/migration. This phase provides no implicit migration.

## Phase 2 profile 2.0.0 and explicit compatibility

Phase2 uses a separate Maker schema/API; it does not reinterpret existing1.0.0 profiles. `Maker.deserializeProfile` accepts qualified Phase1 profiles as read-only historic data, with no recipe or completeness invented. The Phase1 core serializer continues to accept its own1.0.0 contract and rejects a Phase2 envelope. Structural schemas are in phase2/recipe.schema.json and phase2/profile.schema.json; Maker runtime validation adds strict recipe settings, plan regeneration/identity, measurement references/order, definition compatibility, checksums, context/cache provenance, quality summaries and executed budget accounting.

A2.0.0 profile keeps original lens name/snapshot/hash, engine identity/build, metric definitions, measurement results, creation/known limitations/unsupported metrics and extensions. It adds name, recipeSnapshot/recipeHash, full executionPlan/executionPlanIdentity, contexts with private evaluation snapshots and aperture/focus provenance, taskResults, responseModes, responseDefinitionVersion, qualitySummary, samplingStatistics, runtimeStatistics, completionStatus and masterReference metadata. Top-level unknown properties and incompatible versions are rejected. ProfileId includes source, recipe, plan, engine and Maker source identities; profileHash covers complete serialized content excluding itself. Timings are intentionally excluded from numerical identity but included in the exported content checksum. These are integrity checks, not signatures or physical validation.

`measurements` stores each core result once. Task results carry ordered measurementIndices into that array, state/error/runtime, optional raw linear response moments and separate optical response descriptors. local_response.* descriptors have independent1.0.0 definitions and sourceMetricId; their moments/power include all transmitted image-plane intercepts. They preserve quality, conditions, units, sampling, convergence and limitations and are not passed off as1.0.0 sensor metrics.

Complete means execution reached every planned task, including explicitly unsupported/failed optical nodes. It does not mean all values are valid or that the profile qualifies as a master reference. Partial reruns and cancelled runs are labelled separately. The quality summary includes unexecuted nodes and per-category/aperture/field/focus/wavelength breakdowns; it is not a score. A cancelled profile cannot be labelled complete. Initial masterReference.designated is false; no automatic OMIT Master DNA designation exists.

Reruns retain original task/profile/recipe links and revised budgets in extensions and remain separate partial profiles. `execution.retention:none` omits extra linear response summaries; requested measurement values remain. Point-by-point ray arrays and radiometric image rasters are not retained. The strict Maker import text limit is256MiB; local Full artifacts may be gzip-compressed for repository storage but the UI exports ordinary JSON. Uncompress before importing a .json.gz development artifact.


## Phase 3A reliability update — 20261211-dna3a

See [Phase 3A implementation](PHASE_03A_IMPLEMENTATION.md), [reliability contract](MEASUREMENT_RELIABILITY.md), [MTF/PSF study](MTF_PSF_CONVERGENCE.md), [source aiming](SOURCE_AIMING_VALIDATION.md) and [lossless storage benchmarks](PROFILE_STORAGE_BENCHMARKS.md). Original Phase 0–2 findings above are historical; Phase3A values supersede current failure counts. Scientific schema2 remains compatible; default storage envelope3 is lossless, gzip optional. Numerical controls require recipe1.1.0; originalrecipes1.0.0 unchanged. No independently validated real-lens accuracy or match/optimizer feature.

Roadmap: **3A Measurement Reliability (this delivery)** →3B Advanced Bokeh Character DNA →3C Optical DNA Dashboard →4 Comparator →5 Lens Scaling →6 Target Editor →7 Character Merit Function →8 Manual Optimization →9 Automatic Optimizer. Stop after3A; later phases need userapproval.

Compact envelope structural schema: [compact-storage.schema.json](phase3a/compact-storage.schema.json). Mandatory runtime checks also enforce reference topology, expanded-size/depth limits, content checksums and scientific provenance. Controls example (new recipe identity, original defaults untouched):

```json
{
  "recipeVersion": "1.1.0",
  "metricOptions": {
    "sharpness.psf": {"psfPupilGrid": 256, "psfPitchScale": 1, "psfPaddingFactor": 2, "psfMinN": 512},
    "sharpness.mtf.curves": {"mtfOwnReference": false}
  }
}
```

This fragment extends a complete recipe; it is not a standalone recipe. `psfMaxN` stays the explicit cap in sampling/refinement levels. Larger support is not proof of convergence.

## Phase 3B.1 response-map foundation

Existing scientific schemas1/2 and storage envelope3 are unchanged. Response definition `bokeh-response-map/1.0.0` includes bounds, dimensions/pitch, physical coordinate convention, raw double arrays or explicit null retention, kernel, weighting, contribution partitions, sampling and exact pilot/replay counts, physical/source/sensor/iris provenance, convergence and quality. Standalone response codec uses a dedicated `kind:bokeh-response-map` carrier schema2 through the existing lossless DAG store; it is not a Profile Maker profile. Optional scientific-profile `extensions.responseMaps` is explicitly validated, including related prescription hashes. Captures are separate diagnostic executions and do not silently alter old recipe/plan budgets. No retained rays or advanced descriptors are required. See [foundation](BOKEH_RESPONSE_MAP_FOUNDATION.md).


## Phase 3B.2 update — 20261212-dna3b2

Scientific schema2/compact envelope3 remain unchanged. New character recipe1.2 requires level,bins,maxRho,mapWidth,retainMaps,seeds,mapPositions,protocolSolution. Every optional map is validated as a linear response. Historic exact legacy registry sets and their matching definition hashes are accepted alongside exact current sets; arbitrary registry subsets or modified definitions remain rejected. Candidate solver hash and solved recipe conditions must match. See [metrics](BOKEH_CHARACTER_METRICS.md).


## Phase 3C update — 20261213-dna3c

Scientific schema2 and compact envelope3 are unchanged. Dashboard profile revisions remain sealed/validated and preserve identities. Optional diagnostic sweep/history/reference metadata lives in extensions; inspection reference designation is separate from masterReference eligibility. Display filters/normalization/exposure never change scientific measurements. Historic schema1 profiles remain read-only. See [dashboard ownership](DASHBOARD_ARCHITECTURE.md).

## Phase 4 comparison result boundary

Scientific profile schema 2.0.0 and lossless compact envelope 3 are unchanged. Comparison results are a separate strict schema 1.0.0 (`dna-comparator/1.0.0`), validated by `js/optical-dna-comparator/index.js`: pinned Reference/Candidate identities, exact configuration, compatibility/alignment, protocol, condition pairs, scalar/curve residuals, progressions/sweeps, coverage and limitations. `comparisonKey` hashes comparator version, source profile identities and exact configuration; `comparisonId` hashes the actual canonical result including calculation environment. Last-bit cross-runtime differences are retained, never rounded to manufacture identical hashes. Source profiles remain immutable. Reviewed acquisition history uses a separate partial-profile extension; no original prescription is overwritten. See [architecture](COMPARATOR_ARCHITECTURE.md).

## Phase 5 independent scaling candidates

Candidate schema1.0.0 (lens-scaling/1.0.0) is independent of scientific profile2 and compact3. Native candidate JSON stores a lossless dna-tree prescription snapshot/hash, parent source hash, unique content-hashed candidate ID including creation metadata, scaling configuration/factor, verified first-order values, sensor/measurement conventions, geometry/mechanical results and creation build. Exact native import/export validates snapshot and content hashes. Scheduler output retains the candidate prescription hash and extensions.scalingCandidate provenance (candidateId, parent and candidate hashes, measurement role/version). Creating source-reference DNA does not overwrite the original reference or candidate. See [user guide](LENS_SCALING_USER_GUIDE.md).


## Phase6 — Optical DNA Target Editor

Build20261214-target6 adds independent desired-target schema1.0.0, immutable minimal reference dependencies, typed objectives/constraints, eligibility, focal overrides and individual previews. Scientific profile schemas and optical definitions remain unchanged. See [Phase6 implementation](PHASE_06_IMPLEMENTATION.md) and [target validation](TARGET_EDITOR_VALIDATION.md). Phase7 merit/optimization remains unimplemented and requires separate approval.


## Phase7 — Character Merit

Build20261215-merit7 adds independent merit contract/result schema1.0.0, fixed hierarchical normalized losses, separate hard constraints and explicit numerical completeness. Optical engine, metric definitions, measured profiles and Phase5 prescriptions remain unchanged. See [Phase7 implementation](PHASE_07_IMPLEMENTATION.md), [actual validation](MERIT_VALIDATION_RESULTS.md) and [Phase8 readiness](OPTIMIZER_API_REQUIREMENTS.md). No optimizer/search or manual parameter workspace is implemented.


## Phase8 — Manual Optical Optimizer

Build20261215-manual8 adds independent session1.0.0, typed bounded variables/locks/dependencies, explicit compensators, screened manual candidate evaluation and finite studies. Scientific metric definitions and original prescriptions remain unchanged. The optional hashed recipe.evaluationConvention explicitly preserves the prescribed plane/iris; existing missing-field recipe behavior is retained. See [Phase8](PHASE_08_IMPLEMENTATION.md), [actual validation](SENSITIVITY_VALIDATION.md) and [Phase9 readiness](AUTOMATIC_OPTIMIZER_READINESS.md). No autonomous optimizer or search is implemented.

## Automatic run/checkpoint schema

Build20261215-auto9 adds bounded coordinate/pattern/multi-start search with immutable targets/parameters, explicit budgets, geometry/constraints/qualification, paired fidelity verification and resumable settled checkpoints. Scientific profile schema2/compact3 remains unchanged. See [Phase9](PHASE_09_IMPLEMENTATION.md), [actual validation](OPTIMIZATION_VALIDATION_RESULTS.md) and [checkpoint contract](OPTIMIZATION_CHECKPOINT_SCHEMA.md). Full OMIT85/35 qualification and independent four-goal Helios verification remain unestablished. Phase10 manufacturing is recommendation only.

## Manufacturing profile and tolerance transport

Build20261216-engineering10 adds explicit sourced manufacturing profiles, actual sag thickness/clearance, declared axisymmetric envelopes, unsupported-aware seeded tolerances and bounded robust hooks. Original optical/metric models remain unchanged; scientific profile schema2/compact3 is unchanged. See [Phase10](PHASE_10_IMPLEMENTATION.md), [validation](MANUFACTURING_VALIDATION_RESULTS.md) and [tolerance contract](TOLERANCE_MODEL.md). No camera/supplier/production qualification is inferred. Phase11 is recommendation only.
