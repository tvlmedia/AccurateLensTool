# Helios physical acquisition project

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

[Prepared Helios project/session/recipes](phase13/helios-acquisition-plan.json). Physical sample is null; register actual serial/condition/rehousing/coatings and camera before acquisition. Original prescription hash f36b7ad34cd0ee4a9c79e83eee3884a90b1d07e327035cb776aff36f0c45b93b; supplied file SHA2566677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5 remains unchanged. Approximate glasses, unknown historical coating/mechanics and simulation limitations remain.

Editable bokeh starting recipe reproduces the previous digital scene: Mini LF36.70×25.54mm; approximately800mm focus; background sources approximately10000mm; widest marked aperture;9×7 sources of approximately5mm diameter,702mm horizontal and652mm vertical spacing. It is not an approved laboratory standard. Record actual measured distances, spacing, source dimensions/stability/spectrum, pupil/aperture evidence and uncertainties.

Required array extent is5.621m×3.917m (center spacing plus emitter diameter), approximately22.017457m², before supports/safety/working clearance. This is large. Smaller measured arrays or isolated-source horizontal/vertical/diagonal sweeps are explicitly supported; do not pretend a smaller arrangement has the same unmeasured geometry.

Capture foreground/background, focus and aperture sweeps plus repeats and held-out sessions. Avoid saturated sources; include dark/reference exposures. Image export must retain actual camera processing, active crop and scene-linear/channel assumptions. The prepared sharpness/illumination/flare recipes and expected folder/file structure are in the JSON project and acquisition guide.

Simulation comparison configuration retains actual physical wavelengths/SPD/detector, finite emitter/pixel observation model, measured aperture and same distances. Point-source simulation is not silently equated with5mm LEDs. Physical measurements remain pending; no Helios physical results were invented.
