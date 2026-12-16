# Element reconstruction and sag/thickness analysis

Sequential glass after surface i and before i+1 identifies one glass element. Consecutive glass media share one real interface; no adhesive layer or separate gap is invented. Original index/dispersion models, surface order and identities remain unchanged. Actual Helios and scaled candidates contain six elements, with shared cemented interfaces. Explicit zero/duplicate boundaries remain inspectable; thermal/adhesive behavior is unsupported.

All geometry uses the actual LLE buildSystem/sag and native unit→mm conversion. S1 is z=0; +z points to the sensor. For rotationally symmetric coaxial surfaces:

`t(r) = (z_rear + sag_rear(r)) - (z_front + sag_front(r))`.

Evaluate center, outer supported boundary, minimum/maximum and their radial/axial locations, plus progression. Uniform radial samples (default1024 intervals) are followed by safeguarded golden refinement of every observed local minimum/maximum. Flat intervals skip unnecessary refinement. This is sampled numerical screening, not an interval certificate between samples. No assumption places the minimum at the edge. Tests include t(r)=1−0.4r²+0.1r⁴, minimum0.6mm at r=√2mm;64/128/512/2048 interval refinements agree within the stated test tolerance.

A declared physical cylinder radius extends the analysis to that physical domain, only where both surfaces have valid sag. Without physical dimensions the domain is the common explicit optical radius; the true glass edge remains null. Known conic radicand limits are checked before sag calls; unsupported decenter/tilt/non-rotational representation is not analyzed by a coaxial formula. A same-vertex-radius sphere defines aspheric departure; departure remains unsupported if that reference sphere is invalid over the requested domain. No huge finite radius substitutes for a plane.

Surface descriptors retain signed/absolute radius, curvature, conic/even coefficients/native units, clear/declared physical radius, sag bounds, finite-difference slope (documented step), diameter/radius and diameter/thickness ratios, departure and slope departure. Numerical slope extrema are estimates, not polishing capability certification.

Adjacent air surfaces use the same local sag-difference formula and overlapping domain. Positive vertex spacing does not guarantee positive clearance; the actual synthetic pair test detects edge overlap despite positive vertex gap. Gap minima and their radial/axial locations remain in the report/UI. Clearance is axial separation at shared radius, not shortest Euclidean3D distance. Physical domains outside common measured apertures remain unverified.
