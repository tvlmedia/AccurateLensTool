# Master Optical DNA architecture

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

A Master wraps the existing geometric DNA Target plus existing Phase11 spectral/flare targets. It adds family requirements, references and explicitly weighted consistency policies; it introduces no tracer, measurement inference or replacement merit engine.

`project.reviseMaster(input)` creates a frozen content-addressed revision with the active Master as parent. `selectMaster(id)` restores its selection, not its contents. `masterDiff(a,b)` exposes differences. Existing generated targets, evaluations and queue start bindings retain their exact Master IDs. A Master change makes derived evaluation results outdated; raw prescription/recipe measurements can still be reused where their dependencies remain compatible.

Numerical reference targets require imported real profiles or prescriptions. `Factories.fromReferences(records)` captures only qualified existing profile records, assigns a reference-only member where a prescription is available, and preserves roles/provenance. `Factories.fromTarget(target)` uses an existing target. `Service.fromReferenceAsset` exposes both paths in the workspace. Empty families are also supported. No commercial reference numbers are created from a name.

The OMIT Master captures qualified original Helios calculated F-number and foreground/background anisotropy at recorded field0.5. An additional explicitly experimental absolute reference-disk spectral curve is captured from actual Phase11 model measurements. These are exploratory references, not final IronGlass artistic specifications. Unsupported intensity/contour, scatter, veiling-glare, thin-film and internal-focus character remain unsupported or unqualified.
