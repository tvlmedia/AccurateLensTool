# Prescription revisions and design lineage

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

Each member owns immutable snapshot revisions with content identity, parent, topology identity, target used at creation, parameter changes, coating/manufacturing configuration, source reference, native run reference, verification and notes. Assets deduplicate common prescriptions/profiles. Optical source files and editor state are not mutated.

`revision(id,lens,metadata)` branches from an explicitly selected or current parent; parent must belong to that member. `workingCopy(id)` returns a restored independent lens. `selectRevision`, `archiveRevision`, `lineage`, `exportRevision` and `compareRevisions` support historical inspection and restore as a working copy/new revision. Selecting or archiving does not rewrite a historical prescription. Archiving an active revision requires explicit selection of another revision where applicable.

A revision inherits parent spectral/manufacturing configuration unless explicitly changed. Coating-only changes preserve prescription hash while invalidating spectral evaluation. Automatic runs store exact starting revision/Master/target and native checkpoint. Candidate selection is explicit and creates a new revision; no automatic main-editor or active prescription replacement.

Lineage in the workspace shows revision hash ← parent hash, kind, verification and notes, with branch selection. Kind labels can distinguish imported/reference, geometrically-scaled, manual, automatic, manufacturing/robustness/coating or independently-verified states where actual evidence exists; labels alone never create verification. Existing Phase9 candidate snapshots are included as separate history in the OMIT project, with Phase5 active sources preserved.

Explicit planned18mm creation invokes Phase5 preview then guarded candidate creation with mount qualification unset; it preserves topology and stores source/scale provenance. Mini LF coverage and camera fit remain unproven. There is no automatic new topology or complete18mm design.
