# Actual85mm individual and family-aware investigation

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

[Raw actual experiment](phase12/85-family-experiment.json) · [explicit technical subset project](phase12/technical-family.json.gz) · [bounded queue configuration](phase12/technical-queue.json).

The separate technical project uses actual85mm and Helios prescriptions. Required35 remains visible but is explicitly excluded from this partial study with a reason. The technical goal is exact calculated f/2 (an explicit user-defined engineering goal), with native EFL/F-number and geometry constraints. Full coverage, production manufacturing, camera, physical and artistic qualification are excluded and cannot be inferred.

Individual optimization: baseline merit0.279358986227981; selected0.13873418602344273. Native independent higher-fidelity verification reports `independently_verified_numerical_improvement`. These are technical target residuals, not visual match percentages. The selected candidate remains a separate snapshot; active main-family prescriptions are unchanged.

Family-aware investigation: blocked before ranked advancement. Native comparator classifies the requested common nominal F/# comparison as provisional/physical_conditions_required because actual calculated values differ: reference2.0264272107035546,85mm2.0264272107035524. This is roughly2.22e−15 numerical difference, but the existing strict aperture compatibility guard is retained. Family consistency is null; family-qualified selection is false. No family-aware superiority is claimed.

This finding identifies a future carefully validated aperture-equivalence policy investigation; Phase12 does not silently relax the legacy guard or fabricate qualified comparisons. The coupled workflow itself is tested with actual identical compatible optical profiles, where the qualified zero baseline remains zero and cannot be spuriously improved.

Reproduce with `node scripts/lens-family/study.cjs`; inspect native queue histories, individual hard constraints, verification and family eligibility separately. Full OMIT85 qualification remains unproven.
