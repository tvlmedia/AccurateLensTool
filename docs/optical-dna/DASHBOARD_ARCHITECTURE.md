# Optical DNA Dashboard architecture — Phase 3C

The existing Optical DNA tab now separates generation, inspection, visualization, quality and management. Generation lives in a collapsible workspace and still uses Profile Maker, the existing recipes, physical aperture rules, workers and scheduler. The dashboard never calculates optical rays or changes a prescription.

## Data ownership

`js/optical-dna-dashboard/model.js` builds a read-only index over a validated scientific profile. Records retain original conditions, units, quality, method, sampling, convergence and task identity. Legacy sensor-clipped measurements and unclipped local-response descriptors remain distinct. Retained sensor moments may appear as explicitly unconverged **inspection views**; they are not added as new scientific measurements. Counts distinguish scientific measurements, planned completeness and inspection records.

`repository.js` owns immutable profiles in the existing coordinator worker. One profile is active. The library stores at most12 open revisions and offers explicit close-from-memory; closing never deletes an exported file. Profiles are keyed by content hash, with scientific profile ID, prescription ID and recipe ID separately preserved. Renaming/reference designation creates another sealed revision; original profiles remain accessible. Inspection reference designation never sets an unqualified OMIT Master flag. Historic schema1 profiles stay read-only and can be exported unchanged.

`charts.js` produces SVG/CSV representations from prepared series. `response-view.js` renders retained maps and labelled moment ellipses, with display-only exposure/contrast. `ui.js` owns navigation, shared filters, visual settings, lazy DOM creation, exports and interaction. These layers do not import or call an alternative optical engine. Numerical algorithms, metric definitions, convergence tolerances and lens prescriptions are unchanged.

## Bounded data access

The browser requests one section at a time through the existing coordinator. A production view requests4 charts and3 condition series per chart by default. More-chart and previous/next-series controls explicitly request further windows. Radial/projected curves are windowed **before** point objects are constructed or transferred. Distinct conditions/methods/seeds are never averaged into one series. The headless full-view API remains available for tests and explicit complete data access.

Tables use50-record pages. Retained rasters are transferred on selection, rather than copying all map grids into initial dashboard state. Overview loads only explicitly labelled representative center/outermost responses. Section caches are bounded to8 entries and50000 total prepared-point allowance; individual views above25000 points are not retained. Scientific profiles are parsed/validated once per import, not on normal section/filter changes. Export and import validation still use the existing strict lossless schema/storage implementation.

## Shared condition selection

Filters cover active profile, requested nominal aperture, physical focus distance, wavelength, direction, position, defocus branch, protocol, sensor/optical response, character level, quality and seed. Conditions are exact string/numeric identities from stored records; `All recorded` means separate labelled series, not a representative substitute. Empty combinations show not-measured states. The active-condition summary remains visible with filters collapsed. Imported profile inspection is independent of the current lens editor and does not load/alter its prescription silently.

Focus sweeps are separately recorded diagnostic extensions, with evaluated context/source identity, actual iris, wavelength, source, sensor plane and executed work. Global compatible filters apply to retained sweeps; a F2 sweep is not substituted into F4 inspection. Sweep frames are measured frames only. Historical B/C solver evidence is labelled historical and is not applied unless the recipe explicitly records the solved conditions.

## Refinement and future reuse

Inspector links use stable measurement/task IDs. Bokeh refinement uses primary ray attempts; MTF refinement uses the existing pupil-grid axis. The interface refuses a metric whose existing scheduler exposes no compatible refinement axis. The user reviews original conditions, old/new budget, prior status, estimated planning allowance and primary-work ceiling. MTF internal optical trace count is not exposed: zero primary Monte Carlo attempts does not mean zero optical work. Existing targeted reruns create separate partial profiles with parent/recipe/override provenance; tolerances are unchanged and profiles are not automatically merged.

For Phase4, reuse the immutable index, exact condition selector, metric-eligibility rules, chart plans, bounded series windows, map display transforms, profile identity and display settings as separate modules. Add multi-profile state only in the approved Comparator phase. Do not mix calculation methods, normalization conventions or unmatched physical conjugates; do not score unavailable or unconverged components as zero.
