# Bounded model calibration and identifiability

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Calibration reuses the Phase9 bounded coordinate/pattern poll kernel and existing Character Merit loss/aggregation. It accepts a declared existing-model observation callback; there is no replacement optical optimizer or unrestricted inverse design. The browser exposes an explicit bounded acquisition-gain workflow against imported compatible simulation records. More complex authorized optical fitting can call existing native optimizer/evaluators through the headless interface.

Configuration declares modelId,1–8 parameters with acquisition/prescription role, supported kind, finite lower/upper/initial, provenance and explicit optical authorization when required; training/verification records; finite evaluation/runtime/iteration budgets; meaningful improvement; comparison protocol/observation contract. Training and verification have at most128records each. Acquisition calibration and optical-prescription fitting cannot be mixed in one run.

Each proposal predicts existing model values and passes the physical compatibility/residual engine. Missing/incompatible values cannot improve fixed-denominator merit. Search reserves paired baseline/selected held-out evaluations. Bounds and cooperative cancellation/runtime limits are retained; callbacks must honor the passed signal and their native tracing budgets. A callback ignoring cancellation is not magically interruptible.

Calibration preserves baseline/selected parameters, actual residuals, fit history and unfavorable held-out results; original prescriptions are never automatically modified. A fitted gain/source/focus/coating/radius is not the true manufacturer prescription. Unsupported scatter cannot be absorbed and claimed solved through unrelated radii.

Finite-difference sensitivity uses declared parameter bounds/steps, returns normalized derivative columns and cosine correlations, flags weak norms/near-collinear coordinates and enforces evaluation budget. It is local sensitivity, not a unique solution, calibrated parameter confidence or recovered proprietary design. Absolute identifiability requires actual covariance, sufficiently varied conditions and independent measurements.

Synthetic linear-gain validation improves training and held-out losses under a finite16-evaluation budget. It is a labeled software test; no actual physical calibration was performed.

A measured T-stop workflow additionally requires matched gain, matched spectral conditions and reference geometry, unsaturated linear signals and a traceable reference certificate. Positive pixel values and a nominal reference marking are insufficient.
