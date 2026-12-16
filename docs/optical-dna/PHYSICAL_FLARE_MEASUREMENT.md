# Physical ghost, HDR and veiling-glare records

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

`Flare.ghosts` accepts manually reviewed ghost/primary ROIs or automatic candidate regions, explicit source masks, background-corrected linear buffers and source geometry. It reuses weighted image moments/maps and retains unresolved/overlapping features. Features are not assigned to optical surface pairs. Ghost/source positions are distinct.

Relative ghost/primary energy is available only when both same-acquisition measurements qualify and primary is unsaturated. It is not absolute incident power. RGB channel ratios remain broad detector-channel observations. Source-angle/distance/aperture/exposure sweep rows preserve source identities and sessions; no missing-angle interpolation or unverified surface correspondence is introduced.

`Flare.hdr` validates2–16 images with identical camera, scene, source, channel and spatial calibration plus explicit source stability and positive measured exposure durations. Per pixel it selects the longest unsaturated above3sigma exposure, undoes prior exposure scaling, divides by actual exposure and preserves exposure-selection/missing-pixel metadata. Incompatible brackets reject. This is a linear reconstruction; no display tone mapping. Fully saturated primary sources never become calibrated incident references.

`veilingGlare` stores controlled with/without-source dark/bright contrast and relative contrast loss under declared matching linear exposures/target/source. Physical veiling glare remains separate from simulated specular ghosts; no scatter/veiling prediction was added. Source CCT is not a full SPD.

Synthetic validation recovers a0.1 ghost/primary ratio, preserves compatible exposure normalization, rejects moved scenes and verifies instrument-independent contrast-loss arithmetic. No physical flare acquisition exists. Headless HDR/sweeps/glare workflows are available; the initial UI emphasizes reviewed single-frame regions and exports full records for more advanced headless studies.
