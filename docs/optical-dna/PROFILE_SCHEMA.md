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
