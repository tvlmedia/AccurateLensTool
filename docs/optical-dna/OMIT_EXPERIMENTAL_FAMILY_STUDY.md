# Experimental OMIT family baseline and coating study

Phase12 · build `20261216-family12` · API `lens-family/1.0.0` · schema `1.0.0`.

This is a numerical development family, not a matched or approved product lineup. Actual immutable Phase5 Helios58.6002269859mm reference,35mm and85mm prescriptions are used. Existing Phase9 selected candidates are separate lineage branches, not silently promoted. Only the original Helios has reference role. Main project: [complete portable gzip](phase12/omit-family.json.gz); [engineering report](phase12/omit-family-engineering.md); [raw baseline](phase12/baseline.json).

| Member | Actual EFL mm | Calculated paraxial F/# | Complete configured qualification |
|---|---:|---:|---|
| Helios reference |58.60022698590704|2.0264272107035546|Incomplete; reference only|
|35mm candidate|34.99999999999997|2.026427210703552|Incomplete|
|85mm candidate|84.99999999999994|2.0264272107035524|Incomplete|

Original nominal f/2 is not exactly calculated f/2. All have unresolved required coverage and camera/mechanical qualification. Nominal geometry-profile checks pass under declared assumptions, not full production feasibility. Available bokeh/sharpness/illumination data and quality are preserved in raw profiles; clipped/missing corners and unsupported focus conditions are not filled. Full family merit is null.

Actual Phase11 selected11:9 ghost path,3 wavelengths,1024 roots per wavelength, common30mm incident reference disk, explicit synthetic coating model: individual transmission-curve diagnostic merits are35=0.9014582182897226,85=2.6483728903715438,Helios=0. These are experimental absolute reference-disk targets and do not certify camera color or calibrated T-stops. Ghost scalar energy can be qualified while map shape remains unqualified.

Bounded shared coating experiment: surfaces9 and11 explicitly mapped for all3 members, scalar R in[0.002,0.04], initial0.02,6 search evaluations plus2 independent verification evaluations, maximum200000 root attempts. Objective: selected ghost-power upper bound1e−4 with explicit scales plus F1 ghost/primary consistency; primary must remain≥80% of each baseline. Selected R=0.004800000000000002.

| Evaluation | Baseline combined merit | Selected combined merit |
|---|---:|---:|
| Search |0.00728249857069451|1.5142147751400193e−9|
| Independent seed113,2048 roots/λ |0.0069521879714857|1.995202965417417e−9|

Actual root attempts184320. Paired independent verification supports numerical improvement of this synthetic subset. No coating was automatically applied; no physical thin-film recipe or manufacturing qualification exists. Spatial ghost maps remain unqualified where their native quality says so. [Raw coating history](phase12/shared-coating.json).

Reproduce: `node scripts/lens-family/study.cjs`. Original supplied file SHA256 remains `6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5`. No Phase5/9/10/11 prescription file is overwritten.
