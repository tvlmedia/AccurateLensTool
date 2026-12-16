# Family consistency mathematics

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

Let q_i be the existing qualified Character Merit for member i. With spectral targets, q_i is the existing `Merit.aggregate` of the geometric group and each separately contracted spectral/flare target group (equal explicit group weights1). Missing required groups retain their requested denominator; no zero imputation. A geometric target is required for this combined path; an unqualified empty geometric group cannot become a favorable spectral-only result.

For product weights w_i>0, I=Σw_i q_i / Σw_i over required product members. A reference-only member supplies comparisons but is excluded from product fit if products exist. Reference-only projects use their selected member weights. Required archived/missing members remain in completeness diagnostics; they cannot shrink a full-family denominator.

For consistency objective k and eligible pair i,j, use the existing native comparator residual r_ijk and explicit metric scale s_k>0. Default scalar loss is existing squared loss L(r/s). Absolute uses raw difference; normalized uses a declared positive divisor before the objective scale; shared range applies existing boundary distance to each member. No zero-reference relative division is inferred.

Field/aperture curves use native qualified comparator progressions and the existing exact piecewise-linear squared-loss integral over consecutive measured knots, divided by total valid domain width. No unsupported point is interpolated/extrapolated. Spectral-distribution residuals use compatible actual discrete wavelength samples and mean existing loss; wavelengths, source, detector, radiometry, incident disk, sampling and protocol must match native contracts.

Consistency C is the explicitly weighted mean over configured required pair/objective rows. Missing or incompatible required rows make C unavailable. Weighted optional rows currently also require qualification; removing or disabling an objective is an explicit policy change. No unqualified weighted row silently disappears. Each objective carries its weight; category selection occurs through native target priorities. There is no additional hidden category multiplication. Pair weighting is uniform unless represented by an explicit objective selection; no inferred perceptual weighting.

F=(αI+βC)/(α+β), α,β≥0, α+β>0, only when all required terms and constraints qualify. If no pair objectives exist, C is excluded. Defaults α=β=1. Individual target fit and pairwise agreement are separately visible; `individual-only` excludes a metric from pair weighting to avoid deliberate double counting. User priorities may still choose both; the report discloses this.

Worst-member cap defaults q_i≤1 and is independently configurable. A good mean cannot override this cap, invalid geometry, a hard violation or required missing data. The dashboard exposes worst member/objective/category/pair, violations, missing and unqualified members. Qualified full merit is null whenever these gates fail.

`partial:true` requires explicit memberIds and reason. `partialStudyMerit` may describe that subset; `familyMerit` and full-family qualification remain unavailable if a required member was excluded. Planned optional members are not secretly treated as qualified products.

Policies `relative-change` and `focal-dependent` are stored and explicitly reported unsupported until a metric-specific validated transform exists. Equivalent-framing/defocus/normalized-field require native B/C/F2 qualification. These are not universal transforms. Merit is not a percentage of visual similarity.
