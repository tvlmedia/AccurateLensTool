# Explicit iris assembly model

An iris declaration requires optical opening range, assembly axial thickness, outer diameter and front/rear clearances, with source evidence. Optional actuation clearance remains explicit. The engine keeps physical stop radius, entrance pupil diameter, calculated F-number and iris carrier diameter separate. No specific blade or actuator mechanism is inferred.

The assembly is centered on the imported stop position. Axial interval plus required margins is checked against actual supported glass extents; radial carrier/actuation requirements are checked against declared housing clearance when available. Impossible opening/diameter ranges reject configuration. Missing physical edge/housing information yields insufficient_data; a mathematical stop alone cannot prove installation space. Detected overlaps are conservative potential interference where a full solid contact is not established.

The visualization draws the carrier envelope separately from the optical stop. No iris aperture is silently resized to fit a mechanical structure. A real obstruction can only be introduced through an explicitly supported optical aperture/tolerance, with corresponding optical remeasurement. Assembly iris compensation requires an explicitly authorized stop-radius range and supported calculated-F-number solver. It does not imply unchanged throughput.
