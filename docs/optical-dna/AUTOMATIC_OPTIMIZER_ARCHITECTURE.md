# Architecture and headless API

`configuration.js` validates/version-hashes immutable target, source/parameter/lock/bound/dependency/compensator definitions, objective subset, algorithm, fidelity, sampling, fixed uncertainty policy and budgets. `algorithms.js` is a deterministic optical-independent polling kernel. `policy.js` handles compatible feasible merit, componentwise restoration and paired verification. `index.js` owns the run state machine, preparation, reservations, immutable Manual candidates, existing acquisition/cache, histories, promotion and checkpointing. `service.js` adapts shared repository/target/Manual services. `ui.js` contains visualization and RPC only.

One run owns an independent Phase8 session. Optical candidates are generated only by Session.generate. Search operates on explicitly selected unlocked independent normalized coordinates. Nonselected variables retain baseline values; dependencies resolve in topological order; declared compensators are the only additional movements. Radius/curvature aliases, physical scope locks, original materials/interfaces and unsupported representations retain Phase8 guards. A source with anchored locks that cannot reproduce its baseline must explicitly rebaseline first.

Staging: geometry/collision screen → inexpensive declared first-order/geometric constraints → fixed selected Fast acquisition → explicit/scheduled paired Refined baseline and promising sample → explicit independent Reference-level paired verification. No level is an artistic objective subset by default. Early first-order violations block expensive acquisition in ordinary merit mode; restoration/explicit limited experiments may measure them but do not claim feasibility.

```js
const X=require('./js/automatic-optimizer');
const run=new X.Run(manualSession, {
  parameters:['surface:1:curvature','surface:10:curvature'],
  algorithm:{kind:'coordinate',initialStep:.2,minStep:.005,maxStep:.4},
  budgets:{proposals:80,opticalEvaluations:60,iterations:12,
    rayAttempts:20000000,runtimeMs:120000,workers:1,
    verificationEvaluations:8,compensatorIterations:60}
});
run.inspectReadiness();               // includes preflight workload
await run.initialize();              // explicit baseline acquisition/readiness
run.propose();                       // deterministic next bounded poll
run.vectorValues([.5,.5]);            // Phase8 inverse transformations
await run.evaluate([.5,.5]);          // individually budgeted candidate
await run.evaluateBatch(run.propose().slice(0,2));
await run.run({onProgress,signal,workerFactory});
run.pause();                         // active batch finishes; await run promise
const checkpoint=run.checkpoint();
const restored=X.deserialize(checkpoint);
await restored.run();                // resume settled partial poll
restored.cancel();
restored.best();                      // compatible fidelity groups remain separate
await restored.verify(selectedHistoryId);
restored.compare(selectedHistoryId); // existing Manual/DNA Comparator
restored.export(selectedHistoryId,'zmx');
await X.multiStart(manualSession,configuration,[[.35,.55],[.65,.45]]);
```

Algorithm initialize/poll/advance and acceptance policy are separately exported. Direct evaluation records budget work too; batch acceptance always follows configured proposal order, not Worker completion order. Pause/Stop must be requested while the asynchronous run is pending; checkpoint export requires settled work. Public service exports run/verification JSON, candidate/convergence/parameter/constraint CSV, native candidates and existing supported ZMX/SEQ.

Caches: Manual geometry cache, original Maker acquisition cache and a run prescription/acquisition/compiled-merit/manual-configuration result cache. Seed/budget/recipe/target/locks/geometry dependencies are part of identities. Cached work consumes proposal count but zero newly executed optical attempts. Portable caches contain references/compact summaries; scientific profiles are embedded once through Manual session transport. Imported settled results can avoid equivalent remeasurement; in-flight work is never resumed blindly.
