# Shared glass, coating and manufacturing strategies

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

Glass usage groups actual native catalog identities across revisions. It reports approximate original nd/Vd models, unknown supplier availability, restrictions, preferred manufacturers/families and actual approved imported catalog records. Availability-required qualification needs supplier-confirmed matched data. Restrictions/preferences are recorded for engineering review; they do not prove availability or trigger substitutions. No automatic glass replacement is performed.

Coating records reuse Phase11 uncoated, scalar, tabulated or explicitly modeled definitions. Shared assignments require per-member surface mappings and preserve individual locks/overrides. Identical surface indices are not inferred across different topologies. `Strategies.applyCoating` validates all mappings before creating separate coating revisions; optical geometry is unchanged and only spectral dependencies become stale.

Manufacturing profile asset IDs may be shared or individual. Native Phase10 geometry, optical surface/edge thickness, air gaps, supported iris/barrel/mount envelopes and declared limits remain mandatory. Family queue jobs attach the exact applicable engineering profile to the existing optimizer. A conflicting job profile rejects.

`Strategies.tolerances(project,studyIds)` accepts actual Phase10 tolerance study assets, compares recorded distributions/fidelity/count/seed identities and preserves individual statistics. Incompatible studies are not pooled. Conditional simulation statistics are not measured manufacturing yield. Decenter, tilt, wedge and glass variation remain unsupported.

The shared coating experiment is a bounded scalar-R synthetic study, not layer/material discovery. All mappings, bounds, primary-transmission floor, metric scales, selected ghost path, sampling and independent verification are explicit. It cannot certify manufacturability. See [actual results](OMIT_EXPERIMENTAL_FAMILY_STUDY.md).
