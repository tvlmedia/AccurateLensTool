# Supported losses

| Loss | Definition | Numerical / optimizer behavior |
|---|---|---|
| squared | r² | Smooth; quadratically sensitive to outliers |
| absolute | abs(r) | Robust linear tails; nondifferentiable at zero |
| Huber | .5r² for abs(r)≤delta; delta(abs(r)−.5delta) otherwise | Positive explicit delta; C1, quadratic center and linear tails |
| one-sided | squared normalized boundary-violation residual | Valid only with upper/lower/range or aspiration semantics; zero on the accepted side |
| deadband | squared normalized distance outside explicitly accepted interval | Zero within interval; boundary corners and flat accepted region |

Exact tolerance normalization is not a deadband unless explicitly requested. Range/inequality residuals already suppress accepted-side loss and may use squared/absolute/Huber after residual construction. Directional minimize/maximize stops at its explicit aspiration; no reward for exceeding a physical bound. Scalar invalid bounds are rejected, never clamped.

Per-objective loss overrides and global defaults are recorded in compilation and result contracts. Nonnegative normalized losses are combined only after hierarchical weighting. Curves apply the selected loss pointwise with spacing-aware quadrature; mathematical crossing/refinement checks are reported. Distribution distance is normalized before the selected scalar loss. No loss is presented as universally appropriate. Phase7 supplies values, not gradients, differentiability guarantees for the optical system or an optimizer.
