# Family target generation and inheritance

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

`project.generateTarget(memberId)` combines the selected Master, shared constraints, member specification and explicit overrides into a separately frozen target envelope. IDs bind family/member/Master/specification/shared state and the effective native target. Repeating unchanged generation is deterministic. Earlier targets are never overwritten.

Shared mandatory requirements are copied first. Focal-specific EFL/F-number intervals, maximum track/front diameter, required fields and explicit positive pupil/illumination criteria are added. Overrides require an objective ID, action (override/disable) and a reason; effective inheritance rows retain those choices. Disabled objectives remain traceable. Unsupported or absent reference values stay unsupported/unresolved.

Intersecting mandatory intervals and actual shared/individual sensor dimensions are checked for contradiction. Recorded mechanical exceptions do not waive mandatory constraints automatically. The user must revise the shared requirement or the specification explicitly. Generation reports conflicts and does not qualify an impossible target.

A/B/C and F1/F2/F3 remain explicit per objective/target. Shared protocol metadata does not silently rewrite an explicitly configured Master objective. Reacquire compatible measurements with the family bench when necessary. Existing B/C solver proof, actual distances, physical stop, magnification and defocus remain in stored recipes. Unresolved B/C never becomes A.

Master/spec/shared edits identify target regeneration as necessary. Regenerating a target is a separate user action. Queues reject stale target bindings instead of migrating an in-progress run.
