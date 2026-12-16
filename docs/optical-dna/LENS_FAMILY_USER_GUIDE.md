# Lens Family Manager user guide and headless API

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

Open **Lens Family Manager** in the application. **Open experimental OMIT family** loads actual58.6 reference/35/85 candidates, targets, profiles and histories without changing the optical editor. **Open explicit technical subset** loads the separately labeled bounded85 investigation. Complete family status is incomplete in both where required members/data are unresolved.

Create an empty project, import a complete project, or import an actual prescription/geometric/spectral/target asset and create an independent family from it. Assign reference roles and provenance. Edit Master JSON and create a new revision; inspect inherited member targets and explicitly regenerate them. Specification edits change desired goals, never actual measurements. Contradictions remain visible.

Copy/import a prescription into a new revision or explicitly create a scaled starting point from another member. Revision dropdowns and parent arrows retain branch history. Selecting, comparing or exporting a revision does not alter source files or the optical editor. Planned focal lengths are planning records, not an approved product lineup.18mm scaling does not establish a usable Mini LF wide-angle design.

Inspect recorded data before requesting expensive measurements. Review a new member workload before execution. The standardized family bench supports explicit A/B/C and F1/F2/F3; review its maximum budget first. B/C acquisition currently requires explicitly selected Mini LF, monochromatic587.5618nm, point source and no-transmission conventions under the existing Maker guard. It does not silently convert the original589.3nm profile. Missing or unresolved solutions are reported, not substituted.

Comparison protocol selectors reuse native comparators. Curves retain conditions and quality. Exact filters use dashboard keys (aperture, focus, wavelength, position, direction, defocus, protocol, mode, level, seed, quality). A diagnostic curve is not evidence that every pair is qualified. Ghost maps use common physical axes and shared exposure, linear contribution/mm²; no independent brightness normalization. Moment ellipses are labeled previews rather than intensity maps; raw response data remain in complete exports. Missing maps remain missing. Fitted layout mode explicitly disables physical-size comparison; physical mode shares millimetre axes with sensor/flange/first-surface alignment.

Queue JSON must specify actual member IDs, parameters, bounds and finite budgets. Review before running. Pause/resume/cancel preserves settled results. Import/export checkpoints together with the corresponding complete project assets. **Select qualified experimental candidate** explicitly adds a revision; running a queue does not automatically apply a lens. Shared synthetic coating experiments need explicit mappings and primary floors; no physical coating manufacturability is implied.

Complete project export includes assets/history; compact export requires separately supplied dependencies. Import reports missing IDs and prevents qualification. Engineering report exports human-readable and structured data with limitations. The report is not a production release.

Headless usage (Node, no UI):

```js
const F = require('./js/lens-family');
const p = F.create({name:'Development',creationKey:'my-stable-key'});
// Or F.Factories.fromReferences(actualRecords), fromTarget(actualTarget).
p.reviseMaster({target:actualTarget,referenceIds:[],consistency:[]});
const id=p.addMember({name:'85 experiment',focalLengthMm:85});
p.generateTarget(id);
p.revision(id,actualParsedLens,{kind:'imported'});
const effective=p.data.targets[p.member(id).activeTargetId];
const plan=F.Evaluation.dependencies(p,id);
// Explicitly supply a source-compatible profile or acquire:true with budgeted fidelity.
await F.Evaluation.member(p,id,{geometricProfileId:actualProfileAssetId});
const summary=F.Consistency.evaluate(p);
const comparison=F.Consistency.pairs(p,id,otherId,{protocol:'A'});
const q=new F.Optimization.Queue(p,explicitFiniteQueueConfiguration);
await q.run(); q.pause(); q.cancel();
const checkpoint=q.checkpoint();
const restored=F.Optimization.deserialize(p,checkpoint);
const report=F.Strategies.report(p,{structured:true});
const text=F.serialize(p,{mode:'complete'});
const imported=F.deserialize(text);
```

Other public operations: Project.asset/addReference/configure/updateMember/removeMember/reviseMaster/selectMaster/masterDiff/generateTarget/revision/workingCopy/selectRevision/archiveRevision/lineage/exportRevision/duplicate/archive/restore; Evaluation.inspect/latest/staleness; Strategies.glassUsage/applyCoating/tolerances/layouts/visuals/report; compareRevisions; Bench.plan/execute; SharedCoating.optimize. Removal archives required membership rather than erasing its failure. Service.run provides the same commands to the isolated browser worker. No headless API depends on DOM components.
