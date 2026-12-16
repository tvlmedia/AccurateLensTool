# Physical lens samples and prototype registry

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

A physical lens record includes manufacturer/model, distinct serial or sample identifier, nominal focal length/aperture, mount, condition, rehousing/modifications/coating information, optional associated prescription/prototype revision, measurement history, provenance and limitations. Two vintage samples with the same model name have separate identities. A physical sample is not a digital prescription.

`Registry.lens`, `Registry.camera`, `Registry.session`, `Registry.prototype` are headless constructors; Store.add enforces immutable existing IDs and session dependencies. Registry defaults retain unknown supplier/material/coating information. Nominal markings do not become measured values.

Prototype records carry physicalLensId/serialNumber/prescriptionRevision, actual glass/coating/manufacturing/assembly records, measured element dimensions, mechanics, sessions, validation results and deviations. Unknown details remain null. Constructor rejects synthetic or unknown evidence as manufactured prototype provenance. No real prototype was created in this delivery.

Physical reference projects can be prepared for Cooke Panchro Classic FF, IronGlass Jena, Lomo Super Speed, DZO Arles/Vespid or any user-owned lens using Preparation.project({model,name}). They contain no fabricated optical prescription, serial number or measured character. Register the actual sample when available; image characterization does not require a prescription.
