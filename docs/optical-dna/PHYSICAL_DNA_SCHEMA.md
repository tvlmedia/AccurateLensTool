# Physical Optical DNA profile and Master integration

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

A Physical Optical DNA profile wraps existing metric definitions rather than replacing them. Fields: schemaVersion/version/kind/id/contentHash, extractor source identity, name, physical sample/camera records, sessions, original image descriptors, measurements, deduplicated retained ROI maps, spectral records, evidenceKinds, physicalEvidence, property-specific validation, unsupportedMetrics and knownLimitations.

Each measurement retains metricId/definitionVersion/value/units, descriptor quality, uncertainty, field/acquisition conditions, session/camera/sample/image/ROI/source identities, actual processing/spatial calibration and optional mapId. Bokeh formulas/units come from the existing registry and Character.value. Camera SFR/physical instrument/contrast-loss metrics use scoped physical IDs and cannot masquerade as pure optical MTF or simulated scatter.

Canonical hashing gives deterministic IDs; maps are referenced by content and not duplicated for each descriptor. Original image buffers are external to profile JSON. Validation checks content/schema, map identities, session dependencies, physical provenance and quality-state consistency. Extractor source hash remains visible when importing a historical profile.

`Integration.addReference` stores a physical-profile asset in the existing Lens Family library, with actual roles/provenance and no fabricated prescription. `targetFromProfiles` creates existing native scalar target objectives only from explicitly selected qualified supported components with tolerance/protocol/conditions and complete physical profile/measurement/calibration provenance. Physical references can be mixed through an explicit shared target selection; no implicit average or universal match number.

Synthetic references require explicit allowSynthetic and remain labeled synthetic in objective and library provenance. Their use never creates physical evidence. Unsupported physical properties remain raw reference assets rather than invented native objectives. In particular camera SFR cannot become lens MTF, and an unmatched instrument spectrum cannot silently become a camera-throughput target. No actual physical Master/reference/prototype was fabricated.

Physical target export preserves original reference acquisition conditions and sensor dimensions separately from the explicitly chosen numerical evaluation conditions. Actual physical selections require those numerical conditions to be supplied. Cross-format physical targets are rejected without a supported transformation; synthetic virtual targets retain their synthetic label.
