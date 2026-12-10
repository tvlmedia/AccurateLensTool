# Image Simulation — audit en kleine bouwblokken

## Blok 1: technische audit

Status: audit uitgevoerd; de renderer is nog niet geïmplementeerd.
Scope: bestaande architectuur onderzoeken, ontbrekende onderdelen vastleggen en vervolgstappen afbakenen. Geen afbeeldingen renderen, geen zware berekeningen en geen wijzigingen aan het optische voorschrift.

### Bestaande onderdelen en hergebruik

| Onderdeel | Bestaande implementatie | Betekenis voor de renderer |
| --- | --- | --- |
| Lens opbouwen | `LLE.buildSystem` in `js/engine.js` | Zet het voorschrift en de zoompositie om naar geometrie, indices, openingen en veldgegevens. Hergebruik deze opbouw. |
| Oppervlaksnijding | `LLE.intersect` | Analytische vlak/conic-snijding; iteratieve snijding voor complexere oppervlakken. Wortelkeuze en negatieve straalrichting moeten voor achterwaarts traceren worden getest. |
| Vorm en normaal | `LLE.sag`, `LLE.surfNormal` | Bestaande conics, asferen en ondersteunde freeforms hergebruiken. |
| Refractie | `LLE.traceRay` | Bevat vectorrefractie, totale interne reflectie, reflecties en bijzondere diffractieve oppervlakken. De oppervlaktelus loopt voorwaarts; geen bestaande algemene sensor-naar-object-API. |
| Glasdispersie | `glassIndex`, `dispersionIndex`, `parseAGF`, `addUserCatalog` | Reële catalogi en private/modelglazen; ontbrekende en benaderde gegevens blijven zichtbaar. |
| Openingen | Interne apertuurtest en `system.ap` | Cirkel, rechthoek, ellips, obscuratie en offsets aanwezig. Test is intern, dus delen via een expliciete engine-API is nodig. |
| Diafragma en pupillen | `system.stop`, `fieldState`, `pupilRay`, `tracePupil`, `traceEP` | Bestaande ray aiming en zichtbare bundels werken vanuit objectruimte. Stoppositie en uittreepupil mogen niet worden vereenzelvigd. |
| Object en beeldvlak | Voorschrift `surfaces`, objectdikte, beeldvlak, bestaande `defocus` | Afstanden zijn in lenseenheden; oneindig wordt als grote afstand behandeld. Sensoroffset is geen beweging van focusgroepen. |
| Coördinaten | `buildSystem`-transformaties en `traceRay` | Bij een gecentreerd systeem is +Z de voorwaartse richting; lokale oppervlakken gebruiken sag ten opzichte van hun vertex. Tilts/decenters gebruiken relatieve transformaties. Omgekeerde transformaties moeten expliciet worden afgeleid en getest. |
| Eenheden | `system.unitMM`, `system.wl`, `system.lamLU` | Geometrie in M/mm, C/cm of I/inch; golflengtelijst in nm; `lamLU` in lenseenheden. Renderinstellingen in mm vereisen conversie. |
| PSF en golffront | `pupilFunction`, `resamplePupil`, `psf`, `encircled` | Aanwezig voor latere golfoptica. Niet bovenop dezelfde geometrische aberratieblur toepassen. |
| Verlichting | `beamOmega`, `relIllum`, `interfaceT`, `surfaceT` en absorptiedata | Bestaande doorgelaten bundels, transmissie en geprojecteerde ruimtehoek als referentie voor validatie. De relatieve-verlichtingsgrafiek normaliseert naar haar maximum; dat is geen absolute belichtingsschatter. |
| Sensor | `js/sensor.js` | Presets, maatvoering en lokale opslag aanwezig. Huidige UI-API levert alleen `update`; een gedeelde uitleesbare sensorconfiguratie en wijzigingssignaal ontbreken. |
| Workers | Pool in `js/app.js`, dispatch in `js/tasks.js`, `js/worker.js` | Bruikbare basis, maar nog geen rendertiles, tussenresultaten, voortgang, overdraagbare beeldbuffers of onderbreekbare renderlus. |

### Belangrijkste technische conclusies

1. Er bestaat nog geen optische afbeeldingsrenderer. De huidige grafieken zijn analyses van stralen/pupillen, geen render van een bronafbeelding.
2. `traceRay` kan niet simpelweg met een negatieve Z-richting worden aangeroepen: de lus, mediumovergangen en transformaties zijn voorwaarts opgebouwd. Eerst een omgekeerde padtest bouwen met dezelfde geometrie en normaalberekening.
3. Begin achterwaartse ondersteuning met gecentreerde, sferische/asferische, uitsluitend brekende systemen. Reflecterende, diffractieve en gekantelde systemen expliciet afwijzen totdat ze apart gevalideerd zijn; niet stilzwijgend vereenvoudigen.
4. Het sensorvlak bepaalt het beginpunt van een straal. Een eindige objectplaat krijgt een eigen fysiek gedefinieerd vlak. De renderer mag het geladen voorschrift niet aanpassen om de chart passend of scherp te maken.
5. Pupilbemonstering en radiometrische weging zijn nog ontwerp- en validatiewerk. Afgewezen stralen dragen nul bij; delen door alleen succesvolle stralen zou vignettering verwijderen.
6. Er zijn openingen die automatisch uit referentiestralen worden afgeleid. Die moeten onderscheiden blijven van expliciete fysieke openingen; zij zijn geen bewijs van een volledige lensbehuizing.
7. Geen huidige claim van fysieke nauwkeurigheid. Reversibiliteit, oriëntatie, vergroting, spots, vervorming, verlichting en convergentie moeten nog worden gevalideerd.

### Kleine vervolgstappen — steeds één blok per opdracht

- **Blok 2:** alleen een Image Simulation-tab met lokale PNG/JPEG/WebP-import, bronpreview en pixelafmetingen. Duidelijk gelabeld als bronbeeld; nog geen optische uitvoer of renderknop die resultaat suggereert. De meegeleverde TVL-chart dient als testbestand.
- **Blok 3:** fysiek objectvlak en gedeelde sensormaten als gegevensmodel; mm-conversies en UV/oriëntatietests. Nog geen rendering.
- **Blok 4:** één monochromatische straal achterwaarts door een eenvoudig gecentreerd brekend systeem; vergelijking met het omgekeerde voorwaartse pad. Geen beeldrender.
- **Blok 5:** clipping, expliciete weigering van onondersteunde systemen en meer reversibiliteitstests.
- **Blok 6:** gedocumenteerde bemonstering en relatieve radiometrische schatter; testen met geblokkeerde stralen en apertuurverandering.
- **Blok 7:** kleine monochrome tile in een worker, met brontextuur en handmatige sensoroffset.
- **Blok 8:** lage-resolutie progressieve preview, voortgang en annuleren.
- **Blok 9:** vergelijken met bestaande spots, vervorming en verlichting; beperkingen rapporteren voordat kleur/spectrum wordt toegevoegd.

Daarna pas de kleur-, productie- en golfoptica-fasen uit de aangeleverde specificatie verder opdelen. Ieder blok eindigt met een korte rapportage en een stop; volgende blokken starten alleen op verzoek.

### Controle bij blok 1

`node scripts/check.cjs` en `node scripts/check-sensor.cjs` slagen. Geen package.json/buildpipeline aanwezig; dit is een statische applicatie. Deze controles valideren de bestaande voorbeelden en sensormodus, niet de toekomstige renderer. Alleen deze documentatie is toegevoegd.
