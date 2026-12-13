# Optical DNA Dashboard user guide

1. Open **Optical DNA**. Use **Expand workspace** to focus on inspection. The lens editor remains independent: opening a profile does not change the current prescription.
2. Open compatible JSON/gzip, choose a recorded demonstration (Helios, temporary35/85mm fixtures or large Reference Character), or expand **Profile generation**. Generation still uses the existing scheduler. Lock/define physical apertures and review the recipe/workload before running.
3. Choose one active profile. The header shows recorded/planned completeness, source sensor and identity. The library can hold multiple revisions for selection; it does not compare them. Export before reload/close: the open library is in memory, not persistent autosave.
4. Set exact shared filters. `All recorded` displays separately labelled conditions/methods/seeds. Empty combinations are not measured; no other condition is substituted. Valid-only mode is optional and explicit. Collapse filters without losing the visible active-condition summary.
5. Navigate the11 sections. Four graphs and three condition series per graph are prepared initially. Request more charts or page series; no averaging or extra optical calculation occurs. Hover/select a measured marker or table row for raw data and provenance. Measurement tables page50 rows at a time.
6. In Bokeh, select a response. Its native raster loads if retained; otherwise inspect the labelled moment ellipse. Absolute, isotropic shape, energy and field-aligned modes preserve their stated conventions. Exposure/contrast never change stored measurements. Inspect optical and sensor-clipped responses separately. Foreground/background pair inspection does not imply matched central defocus.
7. In Focus Transition, use measured frames only. Choose field and stored sweep; source/focus/vergence/image defocus are shown. The geometric in-focus frame is not a diffraction PSF. To request a new sweep, choose an existing measured physical context and review its explicit seven-condition workload. It becomes a new profile revision with separate diagnostic work accounting.
8. Open the protocol inspector. Active A conditions and stored B/C results are distinct. Historical evidence is not applied automatically. `Unresolved within investigated range` is not physical impossibility. Solver residual, branch, target/achieved values, uncertainty and feasibility remain available.
9. Select an unconverged/insufficient record for targeted refinement. Inspect original settings, then preview a larger ray budget for bokeh or pupil grid for MTF. Unsupported numerical axes are refused rather than given fictitious refinement. Run only the reviewed request. Results are a separate partial profile; original data and tolerances remain unchanged. Other planned but unexecuted slots stay not-evaluated in completeness metadata; the table shows actual inspection records, not invented measurements.
10. Rename or designate an **inspection reference**. This creates a sealed revision and keeps the original; it does not certify an OMIT Master. Profile/recipe/context metadata and refinement parent IDs remain inspectable. Close removes a profile only from session memory.

## Exports

- Graph SVG/PNG and CSV export the displayed condition-series window, with lens/condition/units/quality labels. CSV preserves numerical values; text labels that could be interpreted as spreadsheet formulas are escaped.
- Fingerprint SVG requests representative measured small multiples explicitly; it is not a complete report system or a match score.
- Bokeh PNG is a labelled display preview, not raw linear radiometry. Keep full profile JSON for raw grids/moments/provenance.
- Full-profile compact JSON and optional gzip use existing lossless storage and strict validation. Display settings do not enter scientific values.
- Performance diagnostics export actual local UI/worker timings. Chromium main-isolate heap, when available, excludes workers/whole-browser RSS.

Use quality and convergence information before interpreting a physical characteristic. The Helios files are simulated development references with approximate model glasses, not independently validated manufactured-lens measurements. No automatic optimization, Comparator, Target Editor, merit weighting, Lens Scaling Tool or Lens Family Manager is present.
