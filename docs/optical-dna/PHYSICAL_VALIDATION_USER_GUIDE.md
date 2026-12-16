# Physical Validation workspace and headless API

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Open **Physical Validation**. **Helios / future OMIT acquisition plans** shows pending templates with no manufactured samples. **Open labeled synthetic analyzer example** demonstrates extraction without physical evidence. The optical editor remains independent.

Register a distinct sample, camera and session through editable JSON records. Use actual measured metadata and provenance; markings/defaults are not measured F/T. Import a supported image with explicit encoding/history. JPEG displays only a preview. Prepare and verify actual spatial/radiometric fields, then process into a separate linear buffer.

Detect source candidates, review their actual bounds/source IDs, manually correct ROIs or masks, and flag overlap. Clicking the image proposes an editable ROI; it does not fabricate a detection. Preview EV affects display only. Extract bokeh, inspect descriptor-specific quality and generate a Physical Optical DNA profile. Source-less auto candidates remain provisional until reviewed.

Technical JSON inputs support SFR ROI/options, known-pose distortion points, illumination evidence, RGB edge records, angular focal length, apparent entrance pupil/F-number, calibrated reference exposure, breathing and controlled through-focus sequences. The initial UI is engineering oriented; advanced dark/flat arrays, HDR brackets, map transforms, spectral comparison and custom existing-engine calibration evaluators are available headlessly. Do not infer native support for unsupported RAW/compressed formats.

Import an actual instrument CSV with calibration/provenance. Simulation comparison requires actual compatible records and an explicit observation contract; the default blank metadata is intentionally blocked. Calibration uses bounded gain against imported compatible predictions with separate held-out records. Export selected qualified native components to an independent family/Master; actual physical references require physical evidence, synthetic studies require explicit authorization and retain their label. No prescription is fabricated.

Project export keeps original images external; preserve them by hash. Import lists missing dependencies and blocks extraction until images are resolved. Profile exports retain descriptor/calibration/map provenance. Reports state physical validation pending when only synthetic/simulated data exist.

Headless API:

```js
const PV=require('./js/physical-validation');
const lens=PV.Registry.lens(actualSample);
const camera=PV.Registry.camera(actualCamera);
const session=PV.Registry.session(actualSession);
const image=await PV.Images.decode(bytes,{fileName,encoding,provenance});
const spatial=PV.Pipeline.spatial(actualSpatialCalibration);
const calibration=PV.Pipeline.radiometric(actualRadiometricCalibration);
const buffer=await PV.Pipeline.linear(image,{spatialCalibration:spatial,calibration});
const candidates=await PV.Bokeh.detect(buffer,explicitSegmentationSettings);
const extraction=PV.Bokeh.extract(buffer,reviewedSourceROI,{conditions});
const profile=PV.Profile.create({lens,camera,sessions:[session],images:[image.descriptor],
  extractions:[{sessionId:session.id,result:extraction}]});
const comparison=PV.Compare.residual(physicalRecord,simulationRecord,explicitContract);
const calibrationRun=await PV.Calibration.run(boundedConfiguration,existingModelPredictor);
const text=PV.Profile.serialize(profile);
const restored=PV.Profile.deserialize(text);
```

Other public services: Uncertainty.propagate/repeatability; Technical.sfr/sharpnessField/throughFocus/distortion/illumination/lateralChromatic/focalLength/pupil/transmission/breathing; Flare.ghosts/hdr/sweep/veilingGlare; Spectral.csv/importSpectrum; Compare.curve/maps/sampleMap; Calibration.sensitivity; Integration.addReference/targetFromProfiles/fromProfiles; Preparation.project/defaults; Store and report. Core functions do not require DOM, canvas or browser components.

Camera presets can be loaded into editable registry fields for review; they are not registered automatically as measured calibration. Each technical measurement also has a fields/template button. Source-pending templates deliberately contain null values rather than invented measurements.
