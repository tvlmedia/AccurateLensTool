# Sensor mode

Sensor mode stores a camera/film gate preference locally in the browser. Editing dimensions selects Custom. Selecting a preset does not modify the lens. **Use sensor for analysis fields** replaces fields with three radial paraxial image heights (0%, 50%, 100% of half the diagonal), converts millimetres to the lens unit, and uses the existing Undo history. Those analysis fields are included in lens exports; the camera preset preference is not embedded in Zemax/SEQ files.

The preview compares the selected gate with a dashed 36 × 24 mm frame. It is not a lens coverage prediction. FOV is the rectilinear infinity approximation `2 atan(size / (2 |EFL|))`; distortion, finite-distance focus, anamorphic squeeze, sensor pixels, quantum efficiency and camera electronics are not simulated. Radial analysis assumes a rotationally symmetric lens; tilted/decentered systems need individual X/Y field positions. Gate presets represent the full format, not every recording crop.

## Preset sources

- ALEXA Mini Open Gate: **28.25 × 18.17 mm**, [ARRI specifications](https://www.arri.com/en/cine-systems/cine-cameras/legacy-cine-cameras/alexa-mini).
- ALEXA Mini LF Open Gate: **36.70 × 25.54 mm**, [ARRI specifications](https://www.arri.com/largeformat).
- Fujifilm GFX full sensor: **43.8 × 32.9 mm**, [Fujifilm GFX System](https://www.fujifilm.com/us/en/consumer/digitalcameras/gfx). Specific models and video modes may crop this area.
- Sony VENICE nominal full frame: **36 × 24 mm**, [Sony VENICE](https://pro.sony/en_IE/products/digital-cinema-cameras/venice). Sony also lists physical sensor dimensions of 36.2 × 24.1 mm in some specifications; this preset deliberately uses the nominal imaging format, not the physical silicon or an individual recording mode.
- Sony VENICE 2 / RIALTO 65 full sensor: **53.75 × 35.83 mm**, 3:2, approximately 64.60 mm diagonal. [Sony development announcement, 3 June 2026](https://www.sony.eu/presscentre/development-of-rialto-65-an-image-sensor-block). Announced dimensions; recording crops and any later production revisions are not represented.
- ARRI ALEXA 65 Open Gate: **54.12 × 25.58 mm**, [ARRI Formats and Resolutions Overview](https://www.arri.com/resource/blob/390890/0ecfdcb70ea22c5fc489f0fb7267aa30/2025-11-arri-formatsandresolutionsoverview-v6-1-data.pdf).
- IMAX 65 mm 15-perf camera aperture: **70.41 × 52.63 mm**, [American Cinematographer Manual, film-format tables](https://www.gouastudio.com/amcinman.pdf). This is a film gate, not a digital sensor or a projection aperture; individual camera gates may vary.

## Verification

`node scripts/check-sensor.cjs` checks invalid dimensions, known FOV, crop reference, field scaling for mm/cm/inch, all presets with the ray engine, and Zemax field export/reimport. Browser checks cover selection, Apply, Undo, invalid dimensions, preview and preference restoration after reload.
