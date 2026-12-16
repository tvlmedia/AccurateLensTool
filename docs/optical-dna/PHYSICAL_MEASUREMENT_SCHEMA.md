# Physical measurement records and sessions

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

`js/physical-validation` separates registry, binary codecs, linear processing, spatial/radiometric metadata, extraction, uncertainty, profiles, compatibility, bounded calibration, immutable storage and browser service. The existing Optical DNA moments, character math, response maps, comparison primitives, target contracts, merit aggregation and bounded poll kernel are reused. There is no second ray tracer.

Every record has schemaVersion/version/kind/contentHash. SHA256 identities bind canonical metadata; original files and owned Float32 pixel buffers have separate byte SHA256 identities. Profile extractor identity hashes the actual source modules. Lens/camera/session/prototype/preparation/project/profile records remain distinct.

Session fields: id/name, physicalLensId/cameraId, date/operator/setupId, conditions, exposure, environment, calibrations, images, measurements, uncertainty, partition, provenance and knownLimitations. Conditions distinguish focus marking from actual focus distance, aperture marking from measured F-number/entrance pupil/T-stop, physical source position/dimensions/spectrum, actual magnification/central defocus, optical center and observation model. Distance reference must be explicit. A/B/C/F1/F2/F3 do not imply their requested conditions were achieved.

Provenance kind is physical, synthetic, simulation-generated, published-specification, user-assumption or unknown, with source/documents/notes. Physical evidence requires raw/acquisition document references. The user confirmed that no actual lens images are available. All delivered numerical extraction results are synthetic or simulation-generated.

Calibration/optimization/verification partitions are explicit. Repeated captures are not automatically independent. A registry ID cannot be overwritten with changed contents; create a new revision/identity. Sessions bind registered sample and camera. Prototype registration requires an actual identified manufactured sample and prescription revision; planning templates do not create prototype records.

Compact project exports keep original images external by descriptor/hash and retain derived ROI maps only in their profile asset. Import reports missing original-image dependencies. Stored descriptors can be inspected; rerunning extraction requires resolving the actual source image. Reports do not certify manufacturing or physical model agreement.
