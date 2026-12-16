# Actual and synthetic validation

Prerequisites: Phase9 commit736c80383745bed33a9df50d25a9dd64c700b960; all45 prior programs passed. Complete release has48 programs, including12 grouped geometry/profile/statistical scenarios,9 actual tolerance/robust scenarios, and actual Chrome/Node parity. Logs:phase10/prerequisite-tests.txt and test-results.txt. Synthetic sources/envelopes/distributions are separate from actual lens measurements.

Analytical fixtures: plano-plano/plano-convex/biconvex/biconcave/positive-negative meniscus, asphere with interior thickness minimum, shared cemented doublet, valid air pair, positive-vertex intersecting pair, invalid sag domain, insufficient mechanical edge, iris/envelope collision and sensor/flange transform. Radial convergence is checked on the actual polynomial fixture, not asserted for arbitrary unknown surfaces. Statistical fixtures validate uniform/normal moments, truncated/offset/discrete marginals, reproducible correlated normals, invalid covariance, missing/invalid sample denominator and deterministic sensitivity CI exclusion.

Actual sources:

| Source | Hash prefix | Elements | Unknown physical diameters | Rear protrusion behind configured LPL flange mm | Provisional manufacturing compliance |
|---|---|---:|---:|---:|---|
| helios | f36b7ad34cd0 | 6 | 6 | 5.9205034868 | unverified |
| 85 | bff60a109731 | 6 | 6 | 0.0000000000 | unverified |
| 35 | c2cf3a7d6e6f | 6 | 6 | 21.2563615106 | unverified |

Original Helios SHA256 **6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5** is unchanged. Every source retains materials/interfaces/topology and no Phase5/Phase9 candidate is overwritten. Unknown edge/local/airgap manufacturing requirements remain unverified. Camera and iris assembly data are absent, not passing.

Each actual source has25 explicitly provisional radius/thickness samples, paired sensitivity and nominal seed comparison. These conditional statistics use Geometry Validation Only plus the selected fixed optical requirements; they do not establish compliance with the unverified supplier-style profile:

| Study | Qualified passes | Incomplete | Lower conditional bound | Possible upper | New optical acquisitions | Exposed primary MC attempts |
|---|---:|---:|---:|---:|---:|---:|
| helios | 9 | 16 | 0.360 | 1.000 | 25 | 512000 |
| 85 | 0 | 25 | 0.000 | 1.000 | 25 | 0 |
| 35 | 0 | 25 | 0.000 | 1.000 | 25 | 0 |

Helios anisotropy is unqualified at nominal seed42; that numerical limitation is retained. The9 complete samples do not imply9 acceptable production lenses. For85/35, required optical conditions remain incomplete and full merit/yield cannot be qualified. First-order-only selections still run real LLE calculations; primary MC count0 is not zero internal ray work.

Browser: actual Chrome159.0.8154.107,3 real optical Worker samples, profile/source inspection, explicit synthetic camera collision, unknown physical-edge/camera display, workload review, cancellation with25 retained slots, report/study export-import and nine prior tabs. Scientific source hashes/statuses match exactly; numerical metrics/quality/constraints/statistics use absolute/relative1e−10 tolerance, with observed maximum difference in browser-parity.json. New Chrome/V8 produces tiny last-bit differences, not reclassified physical effects. Page errors are empty. Actual Bokeh256-attempt,32px chart and2070-measurement Dashboard also run.

Reproduce:

```sh
npm test
node scripts/manufacturing/demonstrate.cjs
node scripts/manufacturing/benchmark.cjs
python3 -m http.server 8000 --bind 127.0.0.1
# separate terminal with official playwright-core installed
node scripts/manufacturing/browser-regression.cjs
node scripts/manufacturing/browser-render-regression.cjs
node scripts/manufacturing/check-browser.cjs
```

Screenshots/manufacturing-*.png, actual JSON/Markdown engineering reports, sensitivity/noise/study transports, independent verification and validation.json are underphase10. No independent physical validation or production qualification is claimed.
