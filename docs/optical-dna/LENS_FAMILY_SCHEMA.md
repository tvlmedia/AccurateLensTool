# Lens family schema

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

`js/lens-family/project.js` owns immutable project states. `contracts.js`, `specification.js`, `assets.js` and `targets.js` validate the public records. Import validates transport checksum, exact outer schemas, asset content hashes, reference types, Master lineage, prescription lineage, active pointers and generated-target/evaluation hashes. Unknown outer keys reject; optional narrative metadata is not an executable contract.

| Record | Content / identity |
|---|---|
| Project | id/name/description/status/revision, activeMasterId, shared, references, masters, members, prescriptionRevisions, targets, evaluations, assets, queues, events, knownLimitations |
| shared | sensor, optical constraints, mechanical mount/camera/iris envelopes, manufacturingProfile asset ID, glass strategy, coatings, protocols, qualification requirements |
| Specification | desired EFL/tolerance, calculated F-number/tolerance, optional desired measured T-stop, sensor/required field, mount/envelopes/track/front diameter/rear clearance, manufacturing/glass/coating overrides, development and physical status |
| Member | specification hash, active revision/target pointers, immutable revision/target/evaluation IDs, archived flag and optional actual recipe/profile IDs |
| Master | immutable target, spectralTargets, consistency policies, requirement scopes, reference IDs, parent ID, notes, content hash |
| Revision | member/parent, source snapshot asset, prescription/topology hash, target ID, parameter changes, spectral/manufacturing configuration IDs, run reference, verification, archive state |
| Asset | content addressed `hash({type,value})`, type, immutable value, evidence provenance |

Evidence status: user_assumption, synthetic, simulation, imported, measured, supplier_confirmed, unknown. Measured/supplier-confirmed claims require document provenance. No physical records were invented.

`configurationHash` deterministically binds project intent, active Master, shared requirements, reference roles/dependencies, member specification hashes and active prescription/target pointers. It excludes measurement results/events and asset-library additions. `contentHash` covers the complete state with large asset payloads represented by separately validated content identities; metadata updates share immutable assets rather than cloning them repeatedly.

Asset kinds: prescription, geometric-profile, spectral-profile, target, recipe, spectral-configuration, coating, manufacturing-profile/report, tolerance-study, automatic-run, catalog, physical-record, family-bench. Complete export uses existing Maker DAG persistence; compact export externalizes all payloads and retains a typed dependency manifest. Missing dependencies remain explicit, cannot create a qualified score and can be supplied to `deserialize(text,{dependencies})`. This is not a vendor CAD/production package.
