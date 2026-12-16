# Coordinated family optimization architecture

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

`queue.js` orchestrates existing Phase9 Run, Phase8 parameter sessions, bounded poll algorithms and policies. It does not implement a replacement optimizer. Individual mode supports sequential or at most two outer independent jobs; each native worker budget is1. Family-aware mode is sequential because a candidate score depends on the fixed other members.

Every job explicitly records parameters, bounds, locks/dependencies/compensators, recipe, target, engineering provider, algorithm, fidelity, promotion/acceptance rules and all finite per-run budgets. Family budgets cover evaluations, root-ray attempts, runtime, workers and verification. Before starting a job, its maximum evaluation/ray/verification allocation is reserved; a job that cannot fit is budget_exhausted. Roots are not a count of every deterministic paraxial, aiming or surface operation. Runtime is checked at existing safe boundaries; cancellation settles in-flight work.

Independent jobs commit results in configured order. One failed job does not erase another completed run. Pause settles a job/poll boundary; checkpoint/resume binds the exact family/Master/targets/start revisions, engine identity and job configuration. Cancel preserves completed history. Scientific identity changes reject stale checkpoints. Native run profiles are stored once in the project asset library; compact run checkpoints reference them, and restore validates and rehydrates those assets.

Family-aware trial evaluation overlays a candidate on a separate project, reuses its actual native measured profile, then evaluates existing individual merit/constraints plus family consistency. Other members remain fixed. Qualified family score must improve by the declared meaningful-improvement/uncertainty threshold. Incomplete baseline or incompatible pair measurements block ranking. Independent higher-fidelity verification is separate; family verification cannot be inferred from individual verification.

Actual project prescriptions remain unchanged until explicit `selectCandidate(index,{reason})`; selected candidates must satisfy the job's qualified subset and, for coupled mode, family gates. `familyAfterCandidates` describes a hypothetical overlay, distinct from unchanged active-project `familyAfter`.

Shared coating search uses the same bounded poll kernel on a single explicitly mapped scalar-R coordinate. A fixed primary-transmission floor prevents loss of primary energy from masquerading as flare improvement. Two evaluations are reserved for paired independent-seed/higher-root verification when budget permits. No automatic application to the active family.
