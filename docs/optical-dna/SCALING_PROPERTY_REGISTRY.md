# Scaling property registry

The executable source of truth is `js/lens-scaling/registry.js`; transformations and unknown-property checks are in `index.js`. All native data is cloned losslessly. Unknown properties are retained unchanged, explicitly listed as unsupported, and block candidate creation; arbitrary opaque `metadata` / `extensions` are preserved without assigning optical meaning.

| Category | Properties | Rule |
|---|---|---|
| Linear surface dimensions | r, t, cir, rex, rey, obs, adx, ady, edg, zsd | × s; object t is external finite/infinity condition as documented; r=0 remains plane |
| Inverse length | a2, derived curvature 1/r | / s |
| Higher dimensional coefficients | asp[j] = A_(4+2j) | × s^(−3−2j) |
| Dimensionless / topology | k, sto, ell, pim, zfix, decType, retTo | preserve; zfix is imported aperture-mode flag, not axial position |
| Coordinate translations | dec.XDE/YDE/ZDE and XOD/YOD/ZOD | × s; geometry qualification of decentered systems unsupported |
| Angles | dec.ADE/BDE/CDE; AN field x/y | preserve |
| Field heights | OB/IM/RI field x/y | × s only for geometric-similarity prescription conditions |
| Field metadata | wt, vux, vlx, vuy, vly | dimensionless, preserve |
| Chief-aim coordinates | cra[].x/y | × s; cra surface/field/wavelength/zoom indices preserve |
| Pupil specification | EPD | × s; FNO/NA/NAO dimensionless preserve; unsupported types reject |
| Materials | glass, gcat, glassSubs, indexTable, prv | preserve complete material/dispersion records |
| External spectral conditions | wl, wtw, ref | physical nm / weights / index preserve |
| Lens model and flags | dim, ca, apMode, fieldType, tel, wid, hasImage | preserve; M/C/I supported, CA and aperture semantics not replaced |
| Unsupported optical forms | qbfs, qcon, odd, oddR, ff, dif, sps; reflective folds | explicit unsupported; no guessed coefficients |
| Multiple configurations / imported focus table | zoom.n > 1, nonnull focus table | unsupported; no interpolation of zoom/group motion |
| Native provenance | title, fileName, info, warnings, label, apertureLockSource, zenvd, zoom metadata | retain; candidate title changes only on explicit independent creation |
| Standard mechanical interfaces | mount configuration outside prescription | never × s; PL/LPL fixed flange or explicit custom setting |
| Unknown fields / surface / lens / pupil / decenter entries | any unclassified property | preserve and block until classified |

A cemented material transition is a shared surface whose glass-after changes to the next material. Its identity/order is preserved, rather than inserting an air space. Derived z positions, BFL and track are recalculated, not treated as arbitrary cached source numbers. Unknown stored cached positions are not guessed.
