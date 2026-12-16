# OMIT 35 mm diagnostic spectral and flare study

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Uses the existing Phase5 35-preserve profile prescription and the relevant immutable Phase9 candidate snapshot, with original identity retained in evidence. No candidate file is overwritten. Native existing apertures are explicitly frozen when needed. Same bare-dielectric/material assumptions, wavelength/SPD/sensor and30mm axial reference disk as the Helios study.

| Protocol | Source X,Y ° | Distance mm | Primary / incident | Ghost power diagnostic | Ghost gate |
| --- | --- | --- | --- | --- | --- |
| F1 | 0,0 | infinity | 0.05268063 | 0.0018934402 | unqualified |
| F1 | 10,0 | infinity | 0.03740033 | 0.0015390366 | unqualified |
| F1 | 20,0 | infinity | 0.020782143 | 0.00082291586 | unqualified |
| F1 | 30,0 | infinity | 0 | 0.000097081564 | unqualified |
| F1 | 40,0 | infinity | 0 | 0.00010567383 | unqualified |
| F2 | 0,16.22024727623604 | infinity | 0.028981409 | 0.00094421212 | qualified-model-estimate |
| F3 | 10,0 | 500 | 0.037569762 | 0.00001633216 | unqualified |
| F3 | 10,0 | 2000 | 0.037427 | 0.0000010335225 | unqualified |

F1 is identical physical direction; F2 is a verified real-chief normalized sensor point[0,.8]; F3 is identical finite source geometry. Relative energy differs with pupil area/acceptance as well as interface and sensor clipping. Low ghost energy caused by low primary acceptance is not improved optical character. Position/size comparisons use qualified per-pair moments where admitted, not arbitrary picture alignment. Raw per-pair centroids/size/spectra and all limits are retained in [family-source-studies.json](phase11/family-source-studies.json).

[phase9-candidates.json](phase11/phase9-candidates.json) records the last accepted Phase9 candidate where available, otherwise the last actually evaluated diagnostic. 85/35 had no fully qualified feasible incumbent in those runs; this extension does not promote them.

Original prescriptions and Phase5/9/10 candidates are unchanged. The six-element Helios retains approximate nd/Vd glasses and explicitly assumed lossless absorption. No historical coating, proprietary technology or camera sensitivity is inferred.

The 35/85 mm designs remain unqualified for complete optical feasibility and manufacturability. Mini LF coverage and corner/Protocol C background conditions remain unresolved for35. Rear optical intrusion is21.2563615106 mm behind the LPL flange; camera collision is unknown without its actual envelope. Phase10 had9/25 fully qualified experimental tolerance samples and16 incomplete, not factory yield. Decenter, tilt, wedge and glass tolerances remain unsupported. Robust optimization established no additional advantage.
