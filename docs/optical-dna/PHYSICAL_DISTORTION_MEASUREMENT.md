# Distortion control points and chart pose

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Headless `Technical.distortion` accepts actual chart/sensor correspondences and manual point corrections. Grid/checkerboard/known control-point charts are represented through those explicit correspondences; automatic checkerboard detection is not implemented. Chart positions and measured sensor points are retained with identity/provenance.

A supplied independently calibrated8parameter projective homography handles chart perspective. In normalized centered coordinates x,y and r²=x²+y², the supported Brown-Conrady basis is x·r²/x·r⁴/x·r⁶ with matching Y terms, plus2xy and r²+2x²/y² tangential terms. Selected coefficients are fitted by bounded-size linear least squares with pivot/rank diagnostics. The optical center and normalization scale are explicit inputs, not secretly estimated as true manufacturer values.

When pose is estimated from the same distorted points, the result stays provisional because perspective/distortion are coupled. Fitted residual RMS is not absolute uncertainty or proof of a correct lens prescription. Rank deficiency or weak conditioning rejects/downgrades the result. Arbitrary single-coefficient fitting is not forced: terms are explicit, and actual point displacement curves remain available.

Synthetic known-pose tests recover k1/k2 within1e−12. No actual physical distortion chart is available. Required capture: rigid camera/flat measured chart, independent pose/alignment, accurate sensor crop, sufficient field-distributed controls and repeated point extraction with uncertainty.
