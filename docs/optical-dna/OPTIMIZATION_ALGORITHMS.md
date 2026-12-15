# Bounded polling mathematics

Let u∈[0,1]^n denote Phase8 independent coordinates. Each coordinate has a configured initial step Δ_i, optional per-parameter override, minimum/maximum mesh and numerical parameter resolution. Physical coordinates are always decoded by the original linear/log transformations with original units and signed/planar guards.

Coordinate Search polls +e_i and −e_i in the explicitly configured parameter order. The proposal is u+diag(Δ)d. Out-of-domain proposals are omitted, never clamped; duplicates within a poll are removed. A complete poll chooses the first meaningfully better compatible candidate under the fixed feasibility-first policy. Opportunistic mode evaluates/accepts the first improving configured direction, one at a time; it does not depend on Worker completion order.

Pattern Search adds explicitly supplied nonzero combined vectors with |d_i|≤1 and their negatives. After a successful iteration it may prepend the last accepted displacement normalized by its largest absolute component and its negative. This is a local displacement direction, not a measured derivative or global model. Candidate ordering is deterministic.

```
initialize u, Δ, incumbent, iteration=0
while explicit budgets and stopping criteria permit:
    build ordered bounded poll around incumbent
    evaluate next 1 or 2 independent proposals with atomic reservations
    preserve each failure, measurement, constraint and decision
    when complete (or opportunistically successful):
        scan results in configured order under fixed acceptance rules
        if accepted: move incumbent; Δ=min(Δ*expansion, maxStep)
        else: retain incumbent; Δ=Δ*reduction
        preserve pending poll state before any pause
```

Defaults expansion1, reduction0.5. Expansion is bounded [1,2]. Mesh termination distinguishes minimum configured search step from declared numerical parameter resolution; no claim of physical convergence follows. The actual optical examples terminate locally or on explicit iteration budgets. No formal convergence theorem is claimed: bounded directions, nonsmooth qualification/clipping and stochastic optical measurements do not establish classical direct-search assumptions.

Qualified compatible Phase8 local merit derivatives may reorder coordinates by absolute derivative. Stale, unqualified or noise-provisional derivatives fall back to ordinary deterministic order. The actual full-target85 sensitivity does not supply qualified full-target merit derivatives; its request records fallback. No unstable derivative is turned into a reliable direction. Combined groups/directions remain explicitly configured.

Multi-start creates 1–8 independent identities, explicit start vectors, budgets and deterministic seeds. Every start begins its own search at its configured point, retaining source-baseline measurements separately even when the point is worse. Sampling settings remain comparable. Seed state is persisted; these algorithms draw no random numbers. Multiple starts do not prove global optimality. No unrestricted population, glass or topology optimizer exists.
