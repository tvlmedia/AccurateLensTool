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

## Verdieping: bestaande architectuur (specificatie §2)

Deze aanvulling is code-inspectie, geen bewijs dat een toekomstige backward renderer correct is. Publieke API-namen hieronder zijn stabieler dan de verkorte interne functienamen uit de opgehaalde build.

### Optische gegevensstroom

`parseLens/parseSeq/parseZmx → lensvoorschrift → buildSystem(voorschrift, zoom) → fieldState → pupilRay/traceEP → traceRay → analyse`.

`buildSystem` selecteert een zoomconfiguratie, sorteert golflengten aflopend en zet de referentiegolflengte opnieuw op de bijbehorende index. Een render-wavelength-index mag daarom niet rechtstreeks uit de oorspronkelijke invoervolgorde worden overgenomen. Het systeem bevat krommingen `c`, conics `kc`, asfeerdata `asp`, diktes `t`, brekingsindices `n[oppervlak][golflengte]`, stopindex, geometrische frames en aperturen. Glas na oppervlak k bepaalt het medium naar het volgende oppervlak. Reflecties gebruiken tevens een tekenwisseling in de opgebouwde indices; algemene omgekeerde tracing vereist daar aparte behandeling voor.

### Snijding, normalen en Snell

De snijder lost voor een conic de kwadratische vergelijking op en selecteert een wortel op basis van de geometrische tak en de aanroepoptie voor de straalrichting. Asferen/freeforms gebruiken sag en afgeleiden in een Newton-iteratie, met maximaal 60 iteraties. Een gemiste snijding wordt `ok:false, why:miss`; geen stilzwijgende vervanging door een vlak. De normaal wordt opgebouwd als `normalize(-sag_x, -sag_y, 1)`.

Voor gewone refractie gebruikt `traceRay` n_in = abs(n[k−1][w]), n_out = abs(n[k][w]). De normaal wordt naar de voortplantingsrichting georiënteerd; met eta = n_in/n_out en c = dot(direction, normal) wordt q = 1 − eta²(1 − c²). Bij q < 0 volgt `why:tir`. Anders wordt direction_out = eta × direction_in + (sqrt(q) − eta × c) × normal. Dit is de bestaande vectorvorm van Snell; de renderer moet dezelfde fysica delen, niet een tweede afwijkend model toevoegen.

Clipping gebeurt op doorlopen optische oppervlakken wanneer `clip` of `flag` is aangevraagd. `clip` stopt bij blokkade, `flag` bewaart de eerste blokkade. De lus stopt op het aangevraagde eindoppervlak vóór diens clipping/refractie. Bij backward tracing moet het sensorbeginpunt daarom apart worden onderscheiden van de eerste werkelijk te doorkruisen lensinterface.

### Pupil en focusconventies

De paraxiale routine berekent EFL/BFL en beide pupillen uit marginale en chief rays. `par.enp` wordt gebruikt ten opzichte van het eerste oppervlak; `par.exp` is een afstand vanaf het laatste optische oppervlak. `par.imgZ` is eveneens beeldvlakafstand ten opzichte van het laatste optische oppervlak. Deze waarden mogen niet allemaal als globale Z-posities worden behandeld. De werkelijke chief ray wordt per veld en golflengte op de stop of expliciet ingestelde chief-ray-conditie gericht; de pupilbundel wordt vervolgens met echte stralen onderzocht.

Voor gecentreerde eindige objecten ligt het object bij z = −t0 ten opzichte van de eerste vertex. Lensoppervlakken hebben lokale vertexcoördinaten; tijdens voorwaarts traceren wordt de relevante tussenafstand van de lokale Z afgetrokken. Bij tilt/decenter worden positie en richting via relatieve rotaties en translaties omgezet. `frames` bewaren oppervlak-naar-wereldframes; `rel` bewaart de voorwaartse frameovergangen. De richtingcosinussen in de trace-uitvoer zijn lokaal bij het eindoppervlak. Canvas- en textuur-Y-conventies moeten later expliciet worden getest; een visueel rechtop getoonde chart is geen bewijs van correcte fysieke beeldoriëntatie.

Paraxiale beste focus en het ingestelde beeldvlak zijn verschillende zaken: de huidige `defocus`-optie verschuift het evaluatievlak. Een renderer mag niet ongemerkt `imgDist` als voorgeschreven sensorpositie gebruiken of lenselementen verplaatsen.

### Dispersie, transmissie en golfoptica

Indices komen uit catalogi, AGF-formules, private glazen, modelglazen of een beschikbare CODE V-indextabel. Ontbrekend glas blokkeert systeemopbouw; extrapolatie buiten het gegevensbereik en modelglazen leveren waarschuwingen op. Die waarschuwingen moeten behouden blijven in de renderinterface.

`traceRay` kan optische padlengte (`opl`), polarisatiegebonden transmissie (`tr`) en absorptietransmissie (`ta`) retourneren. Absorptie gebruikt exp(−alpha × padlengte). De bestaande transmissiecode bevat ook een aangenomen tussenlaag bij glas-naar-glasovergangen en een eenvoudig MgF2-model; dit is niet automatisch een exacte coatingbeschrijving van het ontwerp. Deze aannames moeten eerst expliciet worden gemaakt voordat deze code als fysieke rendertransmissie wordt gebruikt.

`pupilFunction` verzamelt stralen, optisch padverschil, richtingen en doorgangsmaskers. `psf` gebruikt daarvan golflengte-afhankelijke complexe amplitudes en FFT-gebaseerde beeldvorming. Dit is geschikt als latere referentie, maar nog geen implementatie van een ruimtelijk variërende afbeeldingsoperator. `relIllum` onderzoekt echte doorgelaten bundels via geprojecteerde ruimtehoek en normaliseert de grafiek naar het maximum; een render moet de niet-genormaliseerde grootheden en de eigen sampling-PDF gebruiken.

### Sensor, workers en behoud van gedrag

`AccurateLensSensor` biedt `presets`, `metrics`, `fields` en `init`. Presetkeuze wijzigt alleen lokale UI-instellingen; Apply past analysevelden via de bestaande lenshistorie aan. Voor Image Simulation moet een aparte lees-API voor de geselecteerde sensormaat komen. De renderer mag Apply niet automatisch activeren of lensvelden overschrijven voor een crop.

De workerpool gebruikt bericht-ID's, een lensversie, zoompositie en een catalogussynchronisatiebericht. `tasks.js` cachet een opgebouwd systeem op lensversie en zoom. De huidige synchrone taakafhandeling kan niet midden in een lange tile een cancelbericht verwerken; renderwerk moet in begrensde taken worden verdeeld of een apart onderbreekbaar protocol krijgen. Laat bestaande analyses en hun cachegedrag intact.

### Grenzen van deze audit

Alle gevraagde architectuuronderdelen zijn in de bron geïnspecteerd. Geen nieuwe renderer, geen los lensmodel en geen wijziging aan runtimecode toegevoegd. Numerieke validatie van backward tracing, pupil-sampling, radiometrie en algemene tilt/decenter-systemen staat nog open. De bestaande tests controleren geen optische reciprociteit of vergelijking met Zemax/CODE V. Er is geen reden om die nauwkeurigheid nu al te claimen.

## Specificatie §3 — eerste uitvoerbare bouwsteen

Toegevoegd: experimentele `LLE.traceBackward(system, wavelengthIndex, origin, direction, options)` in de bestaande engine. Geen nieuwe UI, textuurimport of beeldrender. `origin` en `direction` zijn arrays van drie getallen; positie in lenseenheden in het eerste-vertexframe. De richting wordt genormaliseerd en moet naar negatieve Z wijzen. Begin op het ingestelde vlak `system.zpos[system.N]`, eventueel met een expliciet gekozen sensoroffset. Een eindige objectplaat gebruikt standaard z = −t0; bij een oneindig object moet een expliciete negatieve `options.objectZ` worden opgegeven.

De straal doorloopt de optische oppervlakken in omgekeerde volgorde, gebruikt de bestaande snijder, normaal en apertuurtest, verwisselt de media bij refractie en eindigt op de objectplaat. Teruggegeven worden positie, richting, pad en optische padlengte; missers, clipping en totale interne reflectie zijn expliciete afwijzingen. Het voorschrift wordt niet gewijzigd. De API ondersteunt voorlopig alleen gecentreerde brekende systemen, inclusief door de bestaande engine beschreven asferen. Reflecties, diffractieve oppervlakken, algemene freeforms en tilt/decenter worden expliciet geweigerd. Geen transmissie, radiometrie, UV-sampling of fysiek nauwkeurigheidslabel toegevoegd.

### Pupilbemonstering: vastgesteld vervolgwerk

De stop is een echte opening tussen de lenzen; de uittreepupil is haar beeld door de achterste lensgroep. Het simpelweg verbinden van sensorpixels met punten op het stopvlak is dus geen geldige algemene samplingmethode. De aanwezige paraxiale uittreepupil is ook geen exacte veldafhankelijke zichtbare pupil.

Voor een eerste referentieschatter is bemonstering van richtingen in de lensgerichte sensorhemisfeer bruikbaar: dat vereist geen aanname over een fysiek pupilvlak, maar zal veel stralen verspillen. Een efficiëntere voorstelverdeling kan later het laatste oppervlak of een begrensd vlak bemonsteren; dan moeten de omrekening van oppervlak-PDF naar ruimtehoek, eventuele meervoudige snijdingen en volledige ondersteuning van geldige bundels expliciet worden bewezen. Gebruik dit niet zonder referentievergelijking.

Stop en alle relevante clear apertures bepalen via het werkelijke achterwaartse pad of een richting wordt doorgelaten. Niet-doorgelaten samples dragen nul bij. Geen normalisatie door alleen succesvolle stralen, geen per-pixel herstel van verloren pupiloppervlak. Veldafhankelijke pupilzichtbaarheid komt uit de getraceerde paden. Ray aiming kan later de efficiëntie verbeteren, maar mag geen extra belichting creëren of een geldige pupilregio uitsluiten.

### Controle en grens

`node scripts/check-backward.cjs`: 90 voorwaarts/achterwaarts-paden over vijf voorbeeldlenzen, drie golflengten, axiale en off-axis objectpunten en meerdere pupilposities. Posities komen overeen binnen 1e-6 lenseenheden, richtingcosinussen binnen 1e-9. Ook apertuurblokkade, ongeldige invoer, afwijzing van tilt/decenter en behoud van het voorschrift gecontroleerd. De bestaande voorwaartse tracer is hierbij de referentie, geen onafhankelijke fysische ground truth.

De volledige twaalfstappen-pixelintegratie uit §3 staat nog open. Volgende kleine stap op verzoek: objectvlakcoördinaten naar UV en bilineaire textuursampling, met oriëntatietests; nog geen volledige beeldrender.

## Specificaties §4 en §5 — effectregels en validatiematrix

Status: ontwerpregels en acceptatiecriteria vastgelegd. De achterwaartse tracer is een losse bouwsteen; onderstaande kenmerken zijn nog niet als beeldrenderer geïmplementeerd of gevalideerd.

### §4: geen kunstmatige lenseffecten

Het lensvoorschrift blijft de enige bron van optisch gedrag. Verboden als vervanging van optica: ingestelde radiale vervormingscoëfficiënten, Gaussian blur voor aberraties, verschoven RGB-kanalen, radiale vignettegradients, bloom/glow, kunstmatige hoekonscherpte en bokeh-overlays. Geen automatische cosmetische correctie om een simulatie overtuigender te laten lijken.

Toegestane afbeeldingsbewerkingen hebben een duidelijk afgebakende functie: brondecodering, lineair maken van kleur, geïnterpoleerde textuursampling, sample-accumulatie en gedocumenteerde uitvoerkleur/exposure. Zij mogen geen lenskarakter toevoegen. Een geometrisch berekende coördinatenmapping of later een uit de complexe pupil berekende PSF is iets anders dan een vrij ingestelde vervormings- of blurfilter; de optische herkomst moet aantoonbaar zijn.

Elke benadering krijgt een zichtbare vermelding in de toekomstige renderinterface én in opgeslagen renderinstellingen: methode, geldigheidsbereik en ontbrekende gegevens. Hieronder vallen modelglas, extrapolatie, RGB-naar-spectrum, vereenvoudigde transmissie, automatische in plaats van gemeten clear apertures en beperkte spectrale/pupil-sampling. Ontbrekende fysieke gegevens worden niet stilzwijgend aangevuld met een artistiek effect. Bronfoto's kunnen hun eigen lensfouten bevatten; de renderer kan die niet uit een gewone afbeelding afleiden of ongedaan maken.

### §5: optische oorzaak en controle per kenmerk

| Kenmerk | Moet ontstaan uit | Controle voordat het als werkend wordt aangemerkt |
| --- | --- | --- |
| Centrum- en hoekscherpte | Spreiding van echte bundels per objectpunt, veld en sensorvlak | Puntbronnen vergelijken met bestaande geometrische spots; samples laten convergeren. |
| Sferische aberratie | Pupilafhankelijke refractie en longitudinale/transversale straalafwijking | Axiale puntbron en focusvariatie vergelijken met ray fans en spots. |
| Coma | Asymmetrische off-axis straalbundel | Off-axis puntbron vergelijken met ray fan en spotoriëntatie. |
| Sagittaal/tangentieel astigmatisme | Verschillende veldafhankelijke bundelfoci | Focusserie van off-axis puntbronnen toetsen aan bestaande veldkromming/ray fans. |
| Veldkromming | Veldafhankelijke ligging van scherpte op een vlakke sensor | Beste focus over het veld vergelijken met de veldkrommingsanalyse. |
| Barrel, pincushion en mustache | Werkelijke object-naar-beeldmapping | Chartkruispunten en puntcentra vergelijken met de bestaande distortion-analyse, met dezelfde referentiemapping. Geen polynoom-effect toevoegen. |
| Laterale chromatische aberratie | Golflengteafhankelijke beeldhoogte/vergroting | Afzonderlijk getraceerde golflengten vergelijken met lateralColor; geen kanaalverschuiving achteraf. |
| Longitudinale chromatische aberratie | Golflengteafhankelijke focus | Monochrome focusseries vergelijken met focalShift en spots. |
| Optische vignettering | Veldafhankelijke doorgang van bundels door het optische systeem | Uniform radiantieveld vergelijken met relIllum; nulbijdragen van afgewezen stralen behouden. |
| Mechanische vignettering | Expliciete fysieke openingen/obscuraties in het model | Bekende opening verkleinen en acceptatiekaart vergelijken. Geen uitspraak over niet-gemodelleerde behuizing/baffles. |
| Defocus | Sensorvlak buiten de relevante bundelfocus | Sensoroffset vergelijken met dezelfde defocus in de spotanalyse; geen blur-radius. |
| Focus breathing | Veranderde vergroting bij een werkelijk gedefinieerde focusbeweging of sensorverschuiving | Beeldmapping over expliciete focusstanden vergelijken. Sensorverplaatsing apart benoemen; geen interne focusgroepen verzinnen. |
| Bokeh-vorm | Defocusbundel en de werkelijk gemodelleerde openingen | Onscherpe puntbronnen en pupilvorm vergelijken. Huidige ronde/rechthoekige/elliptische openingen geven geen ongemodelleerde diafragmalamellen. |
| Cat-eye-bokeh | Gedeeltelijk afgeknepen off-axis defocusbundels | Geaccepteerde paden en puntbronbeelden over het veld vergelijken. Het effect is niet voor elk voorschrift gegarandeerd. |
| Pupilaberraties | Niet-paraxiale mapping van de stop door lensgroepen | Werkelijke straalbundel/zichtbaarheid vergelijken met paraxiale pupilreferentie; deze niet als identiek veronderstellen. |
| Ongelijke beeldverlichting | Werkelijke geprojecteerde ruimtehoek, acceptatie en juiste estimator | Uniforme bron, sensorhoeken en apertuurvariatie vergelijken met niet-genormaliseerde lichtmetingen en relIllum. |
| Golflengteafhankelijke transmissie | Fresnel, ondersteunde coatingdata en beschikbare glasabsorptie langs het pad | Losse interfaces en bekende absorptiepaden toetsen, daarna spectrale vergelijking. Huidige backward-API retourneert nog geen transmissie. |

### Geometrie versus golfoptica

Geometrische tracing levert geen diffractie, interferentie, Airy-patronen of diffractielimiet door alleen meer stralen te gebruiken. Die blijven een aparte toekomstige golfopticamodus, gebaseerd op de bestaande complexe pupil en optische padverschillen. Volledige aberraties niet dubbel toepassen via geometrische blur én een volledige geaberreerde PSF.

### Acceptatie en huidige grens

Een zichtbaar effect is geen validatie. Vergelijkingen vereisen gelijke golflengten, objectafstand, veld, aperturen, sensorpositie en coördinaatconventies, plus sampleconvergentie en vooraf gekozen foutmaten/toleranties. De bestaande voorwaartse analyses leveren interne consistentiecontroles; onafhankelijke referenties blijven nodig voor een bredere nauwkeurigheidsclaim.

In dit blok zijn uitsluitend deze regels en de matrix toegevoegd. Er is geen renderer, filter of nieuw optisch effect geïmplementeerd en geen effect uit deze matrix als voltooid aangemerkt. De volledige §3-integratie blijft open. Volgende implementatiestap blijft een afzonderlijk klein blok op verzoek.

## Specificatie §6 — blok 6a: spectrale voorbereiding

Toegevoegd: losse interne module `js/spectral.js` (nog niet aangesloten op de interface of worker). De API `prepare(engine, lens, mode, options)` bouwt een renderkopie met de bestaande `buildSystem`- en glasdispersielogica. Het originele voorschrift blijft ongewijzigd. De door de engine gesorteerde golflengtelijst is leidend voor tracing; golflengten krijgen elk hun eigen brekingsindices en ray paths.

| Modus-ID | Aantal | Eerste keuze voor de golflengten |
| --- | --- | --- |
| monochromatic | 1 | De referentiegolflengte van het voorschrift of expliciete referenceNm. |
| rgb | 3 | 656.2725, 587.5618, 486.1327 nm; optische previewlijnen, geen gemeten RGB-sensorrespons. |
| spectral | 9 | Middelpunten van 9 gelijke intervallen over 380–780 nm. |
| high | 21 | Middelpunten van 21 gelijke intervallen over 380–780 nm. |

De gekozen zichtbare band en discrete middelpuntsampling zijn expliciete benaderingen. `binWidthNm` geeft voor de 9/21-standen alleen de intervalbreedte, geen kleurgewicht. De gelijke `wtw`-waarden zijn engine-instellingen voor systeemopbouw; zij zijn geen vervanging van spectrale radiometrie, CIE-kleurmatching of sensorrespons. Catalogusextrapolatie en modelglaswaarschuwingen blijven beschikbaar. Bij ontbrekende golflengten in een exacte ontwerp-indextabel wordt gestopt in plaats van ongemerkt naar catalogusindices overgeschakeld.

`srgbToLinear` en `linearToSrgb` implementeren de stukgewijze sRGB-transferfunctie, zie [W3C CSS Color 4](https://www.w3.org/TR/css-color-4/#color-conversion-code). Invoer voor de decoder is een genormaliseerde sRGB-component in [0,1]. Dit is geen omzetting van willekeurige ICC-, Display P3- of HDR-afbeeldingen; toekomstige import moet eerst expliciet naar sRGB converteren. De encoder clipt niet automatisch. Alpha en compositing moeten bij textuurimport afzonderlijk correct worden behandeld. Lichtbijdragen worden later uitsluitend in lineaire ruimte opgeteld.

**Nog niet geïmplementeerd:** RGB-naar-spectrum, CIE/sensorintegratie, witpunt/illuminantbeleid, kleurbeeldrendering en importkleurbeheer. Daarom retourneert voorbereiding expliciet `colorIntegrationReady:false`. Een RGB-afbeelding bevat geen uniek fysiek spectrum: de toekomstige reconstructie wordt als benadering beschreven en getest op neutraliteit, kleurherstel, niet-negativiteit en convergentie. De 3-lijnenpreview mag niet als volwaardige spectrale kleurmeting worden gepresenteerd. Er zijn geen RGB-kanalen achteraf verschoven.

`node scripts/check-spectral.cjs` controleert aantallen, sRGB-referentiewaarden en round trips, indices per oppervlak tegen de bestaande glas-API, behoud van het voorschrift, de indextabelbeveiliging en werkelijk verschillende achterwaartse paden bij verschillende golflengten. Alle bestaande tests blijven slagen. Geen claim dat §6 als geheel af is; dit is alleen de kleine voorbereidende bouwsteen 6a.

## Specificaties §7–§9 — invoer en fysieke setup (eerste deel)

Nieuwe tab **Image Simulation · Setup**, aangesloten op de bestaande tabnavigatie. Lokale JPEG/PNG/WebP-import via browserdecodering en een bronpreview. De oorspronkelijke bitmap blijft bewaard, de zichtbare bronpreview wordt voor schermgebruik verkleind. Dit is geen optisch beeld. Afstand in mm/m, fysieke chartbreedte/hoogte, aspect lock, X/Y-offset, tilt X/Y, overscan en achtergrondkleur zijn afzonderlijke instellingen. `planeUV` beschrijft de snijding met de gekantelde fysieke plaat en de omzetting naar broncoördinaten; nog niet aangesloten op de backward tracer of textuursampling.

**Fit chart to sensor** bouwt alleen voor de vergrotingsberekening een kopie van het voorschrift met de gekozen objectafstand. De chart wordt paraxiaal passend gemaakt, met cover-fit (chart vult het sensorvlak) en optionele overscan. Geen lensoppervlakken, focus of analysevelden in de geladen lens worden hierdoor gewijzigd. Verlies aan de randen door vervorming, tilt en offsets wordt niet automatisch gecompenseerd.

De bestaande sensorcontroller heeft nu `getConfiguration` en een wijzigingssignaal; alle zes presets en custom afmetingen worden rechtstreeks gedeeld. Er is geen tweede sensorlijst. `sensorPixel` zet een pixelcentrum om naar fysieke sensormaten in mm, met +Y omhoog. Uitvoerbreedte/-hoogte zijn onafhankelijk van de gate; een afwijkende aspect ratio vertegenwoordigt rechthoekige pixelgebieden. Deze coördinatenfunctie is getest, nog niet onderdeel van een renderlus.

Focus: huidige voorschriftpositie (offset nul), paraxiale focus bij de opgegeven chartafstand en handmatige sensoroffset in mm. Een eenheidswijziging bewaart de objectafstand; paraxiale offset wordt bij afstands- of lenswijziging opnieuw berekend. Dit zijn instellingen voor het toekomstige sensorbeginpunt, geen verplaatsingen van interne focusgroepen. Best on-axis focus en focus-sweep-rendering zijn nog niet geïmplementeerd; de interface vermeldt dat expliciet.

Aperture Apply wijzigt via de bestaande lenshistorie de pupil/f-getalspecificatie en rekent de bestaande analyses opnieuw uit. Expliciete vaste aperturen blijven gelden: een gevraagd f-getal garandeert daarom geen grotere daadwerkelijk doorgelaten bundel. Undo werkt via de bestaande lenseditor. Er is geen blurfilter. Belichtings- en scherptediepte-effecten zijn nog niet als afbeelding beschikbaar.

Controle: `node scripts/check-image-setup.cjs` test pixelcoördinaten bij sensorverandering, chart-fit, ongeldige vergroting, vlak/UV, parallelle en achterwaartse missers, tilt en offsets. Browsercontrole: de meegeleverde 6000×4000 TVL-chart laadt, chart-fit levert fysieke maten, paraxiale focus geeft een sensoroffset, de GFX-keuze wordt gedeeld en f/4 Apply verandert daadwerkelijk het lens-f-getal en de pupil. Bestaande tests blijven slagen.

Openstaand voor volledige §7–§9: optische renderkoppeling, fysieke plaatvisualisatie in de lenslayout, bilineaire lineaire-kleurtextuursampling, daadwerkelijke toepassing van achtergrond/tilt/offset in pixels, beste-focuszoeker, focus sweep en validatie van aperture/exposure/DOF in de render. De plaat- en sensorinstellingen staan nu klaar; dit is nog geen complete virtuele camera.

## Specificaties §10–§12 — radiometrische basis, instellingen en workerdiagnose

Dit is een begrensd basisblok; nog geen volledige chart-renderer. Nieuwe modules: `render-core.js`, `render-worker.js`, `render-pool.js`. De bestaande analyseworkers en hun protocol blijven behouden.

### §10: estimator en transmissie

`contribution` berekent per geaccepteerd sample L_object × T × (n_sensor/n_object)^2 × cos(theta_sensor) / pdf_omega. Gemiddelden delen door **alle** afgevuurde samples. Geblokkeerde stralen hebben bijdrage nul. De huidige richtingverdeling bemonstert de lensgerichte sensorhemisfeer met pdf = cos(theta)/pi. Daardoor is de cos/pdf-factor pi; dit verwijdert geen vignettering, want pupilzichtbaarheid blijft in de nulbijdragen. Pupiloppervlak wordt via de werkelijk doorgelaten ruimtehoek meegenomen; er wordt niet nogmaals met een paraxiaal pupiloppervlak vermenigvuldigd. De stop wordt niet gelijkgesteld aan de uittreepupil. Onderbouwing: [PBRT radiometrische integralen](https://pbr-book.org/4ed/Radiometry%2C_Spectra%2C_and_Color/Working_with_Radiometric_Integrals) en [cosinusgewogen hemisfeersampling](https://www.pbr-book.org/3ed-2018/Monte_Carlo_Integration/2D_Sampling_with_Multidimensional_Transformations).

Dit is een referentiebemonstering met veel verworpen stralen, niet een efficiënte pupilgerichte productierenderer. Geen extra cosinus van het objectvlak toepassen op een Lambertian radiantiebron: zijn radiantie is richtingonafhankelijk binnen de emitterende hemisfeer. Uitvoer is relatieve irradiantie, zonder gekalibreerde bronradiantie, shutter, sensorrespons of elektronische gain.

De backward-API retourneert nu `transmission`. `transmission:none` negeert reflectieverliezen expliciet; `bare` gebruikt per interface de gemiddelde s/p Fresneltransmissie van een ongecoate diëlektrische overgang. Dit is een **scalaire ongepolariseerde benadering**: de polarisatietoestand wordt niet door alle interfaces meegenomen. Het is geen volledige polarisatieberekening, geen coatingstack en geen model voor cementlagen. Niet-ondersteunde coatingnamen worden geweigerd. De oudere voorwaartse MgF2- en cementaannames zijn niet stilzwijgend overgenomen. Absorptie gebruikt bestaande materiaaldata en Beer–Lambert per werkelijk afgelegd glassegment; ontbrekende absorptiedata stoppen deze optionele berekening. Er is geen fictieve absorptie toegevoegd. `record:false` voorkomt grote padarrays in de teruggegeven workerresultaten.

Drie afzonderlijke globale exposure-gains zijn geïmplementeerd als hulpfuncties: physical = gain 1; center = 1 gedeeld door een expliciet aangeleverde uniforme-bron-centrumreferentie; auto = gain naar een lineair gemiddelde van 0.18. Bij een zwart centrum wordt normalisatie geweigerd. Er is geen normalisatie per afzonderlijke pixel. De monochrome workerdiagnose retourneert altijd ruwe relatieve waarden: de exposure-keuze wordt nog niet automatisch op een chartbeeld toegepast. Centrum- en autonormalisatie kunnen apertuurhelderheidsverschillen globaal maskeren; physical doet dat niet.

### §11: instellingen

De interface bevat alle gevraagde resolutiepresets en Custom, de samplepresets 16/64/256/1024/4096 en Custom, onafhankelijke spectrale standen 1/3/9/21, exposure en seed. Eigen pixelafmetingen schakelen naar Custom. Deze instellingen zijn beschikbaar via de setupconfiguratie; ze starten geen render. Validatie van de interne workerinstellingen: maximaal 6000 per as, 65536 samples per pixel en 32-bit seed. Spectrale kleurintegratie blijft onvoltooid; de workerdiagnose weigert alle standen behalve monochromatic.

### §12: werkende interne workerpool

`AccurateLensRenderPool.startDiagnostic(options, onProgress)` start 1–4 echte Web Workers voor een **uniforme monochrome radiantieplaat**, niet de geïmporteerde afbeelding. Het expliciete objectZ staat in lenseenheden; sensorafmetingen en sensoroffset staan in mm. De pool berekent tegels van 8×8 pixels, maximaal vier samples per pixel per taak, daarna nieuwe verfijningsrondes. Pixel-ID, sample-ID en seed bepalen een verschoven Halton-sequentie; tegelvolgorde en workeraantal veranderen de samples niet. De lens wordt eenmaal per worker opgebouwd, de tegelberichten bevatten geen volledige lenskopie. Extra glascatalogi kunnen expliciet worden meegegeven.

Callbacks geven voortgang, ray attempts/s, elapsed time en een geschatte resterende tijd; na elke voltooide ronde kan `onPass` een progressief scalarbeeld ontvangen. Tijdschattingen zijn gebaseerd op gemeten doorvoer en omvatten startup. `cancel()` beëindigt ook actieve workers en retourneert een cancelled-resultaat. Fouten sluiten de pool. Resultaten gebruiken overdraagbare tegelbuffers en één Float32-accumulatievlak; geen opslag van alle stralen. De sombuffer is begrensd tot 128 MiB. Progressieve snapshots en het uiteindelijke resultaat gebruiken extra geheugen; dit is geen limiet op het totale browsergeheugen. Float32-accumulatie is een numerieke precisiebeperking die bij hoge sampleaantallen nog moet worden onderzocht.

Nog geen render/cancel-knoppen, voortgangsbalk of chartpreview in de hoofdinterface: de pool wordt voorlopig via een aparte browsertest gecontroleerd. De bestaande setupmelding dat chart-rendering ontbreekt blijft terecht staan. GPU/WASM is niet geïmplementeerd; eerst de estimator, textuurkoppeling en referentievalidatie afmaken voordat een tweede compute-backend wordt overwogen.

### Controle en openstaande punten

`node scripts/check-radiometry.cjs`: bekende cos/pdf, correcte noemer met geblokkeerde samples, exposure-gains, Fresnel T=0.9216 voor twee normale lucht/glas-interfaces, Beer–Lambert, ontbrekende absorptiedata en de analytische geprojecteerde ruimtehoek van twee verschillende echte cirkelopeningen. Ook opsplitsing van een samplebereik in progressieve batches gecontroleerd.

`http://localhost:8000/scripts/render-worker-smoke.html`: echte browserworkers, identieke resultaten met 1 en 3 workers, twee progressieve rondes, 100% voortgang, juiste ray counts, onmiddellijke annulering en foutdoorgifte bij niet-ondersteunde coating. Instellingen 960×640, 64 samples en 21 spectrale samples zijn onafhankelijk in de interface gecontroleerd. Alle bestaande tests blijven slagen.

Openstaand: brontextuur en objectplaat koppelen aan de tileintegrator; spectrale kleurintegratie; verdere coating/polarisatieondersteuning; vergelijking van volledige lensverlichting met de bestaande relIllum; apertuur/exposurevalidatie over echte lenzen; zichtbare renderpreview/progress/cancel en langlopende stresstests. §10–§12 zijn daarmee niet als volledig afgerond aangemerkt.

## Specificaties §13–§15 — PSF-adapter en zichtbare geometrische diagnoses

### §13: hergebruik golfoptica

De bestaande `pupilFunction` verzamelt golflengte- en veldafhankelijke OPD, pupilmaskers en richtingen. `psf` vormt complexe pupilamplitudes uit die OPD, voert een FFT uit en combineert intensiteiten van golflengten incoherent. Focusoffset en gemodelleerde openingen beïnvloeden die berekening. De bestaande PSF normaliseert de somenergie per berekening: zij bevat daardoor geen absolute throughput. Dit is essentieel bij hergebruik voor verlichting en spectrale integratie.

Nieuwe interne `wave-kernel.js`-adapter: berekent één bestaande monochrome PSF voor een expliciet veld, golflengte, zoom en focusoffset; geeft kernelintensiteit, fysieke pixelpitch in mm en metadata terug. Deze adapter verandert geen voorschrift en introduceert geen eigen optische formule. Een door FFT-limieten begrensde PSF wordt geweigerd. `absoluteThroughput:null` en `imageRenderingReady:false` voorkomen een onterechte volledigheidsclaim. De kernel is unit-energy en bevat de volledige gemodelleerde aberraties.

Een toekomstige ruimtelijk variërende incoherente image-formation-operator moet deze kernels per objectpunt/veld en golflengte met correcte mapping, fysieke schaal en afzonderlijke throughput toepassen. Eén globale PSF voor het hele beeld volstaat niet. Convolutie van een al geometrisch vervaagd beeld met dezelfde geaberreerde PSF is verboden: beide routes beginnen bij de ideale bron en worden onafhankelijk gevalideerd. FFT-clipping, kerneltruncatie, oriëntatie, off-axis positionering, defocus en energiebehoud moeten apart worden onderzocht.

**Geen wave-optics image renderer geïmplementeerd.** De keuze voor golfoptisch beeldrenderen is zichtbaar maar uitgeschakeld. De bestaande zelfstandige PSF-analysetab blijft beschikbaar. Tests van de adapter bewijzen metadata/normalisatie en aansluiting op de echte engine, niet de nauwkeurigheid van een volledige golfoptische camera.

### §14: outputbediening

De Image Simulation-tab heeft nu een echte **Render diagnostic**- en Cancel-knop voor de bestaande monochrome uniforme-bronintegrator. Voortgang, ray attempts/s, totale attempts en ETA zijn zichtbaar. Na elke voltooide sampleronde verschijnt een nieuwe preview. Zoom 25–400%, 1:1 CSS-pixels, pannen via scrollbars en PNG-export van het getoonde diagnosebeeld zijn aangesloten. PNG is een 8-bit displayexport, geen lineair radiometrisch meetbestand. Exposure wordt als één globale displaygain toegepast; verzadiging in de displayexport wordt benoemd.

De geïmporteerde bronpreview en de optische diagnose staan naast elkaar. Labels vermelden expliciet dat de rechterkant een uniforme-brondiagnose is, niet een render van de linkerafbeelding. Er is dus nog geen volwaardige originele-versus-optisch-gerenderde chartvergelijking. Image Simulation heeft nog steeds geen chart-renderroute. Geometrisch en golfoptisch beeldrenderen blijven daarvan onderscheiden.

Instellingen worden voor elke run gekopieerd. Veranderingen aan bron-/sensor-/lensinstellingen stoppen lopend werk. Custom glascatalogi worden uit dezelfde bestaande lokale opslag aan de workers doorgegeven. Een afgebroken preview blijft als incompleet gemarkeerd; export bestandsnamen bevatten diagnostic en complete/partial. Er worden maximaal tien miljoen ray attempts per diagnose toegestaan.

### §15: beschikbare en ontbrekende kaarten

Beschikbaar uit dezelfde echte ray samples:

- Relatieve irradiantie van een uniforme monochrome objectplaat, met gekozen exposuregain.
- Straalacceptatie per pixel: doorgelaten samples gedeeld door alle afgevuurde samples.
- Samplevariatie-indicator: tweede momenten van de nul-inclusieve samplebijdragen. De formule lijkt op een standaardfout, maar de Halton-samples zijn gecorreleerd: deze kaart is **geen** betrouwbaarheidsinterval of bewezen convergentiemaat. Bij minder dan twee samples is de indicator niet bruikbaar. De display wordt naar haar eigen maximum geschaald.

Pupilzichtbaarheid, vervormingsverplaatsing, chromatische verplaatsing en objectvlak-intersectiekaarten zijn nog niet geïmplementeerd en staan uitgeschakeld. Een acceptatiekaart is niet gelijk aan een afzonderlijke pupilzichtbaarheidskaart. Donkere gaten bij lage sampleaantallen kunnen samplingruis zijn; geen bewijs van lensvignettering zonder convergentiecontrole.

### Controles in dit blok

`node scripts/check-wave-kernel.cjs`: metadata, lens/mm-focusconversie, unit-energy, FFT-limietweigering en een echte doublet-PSF, zonder wijziging van het voorschrift. De bestaande radiometrie-, spectrale, setup-, sensor- en backwardtests blijven slagen. De workerdata bevatten nu ook tweede momenten en acceptatiebuffers, met drie begrensde Float32-accumulatievlakken en overdraagbare tegelbuffers.

Browser: een 32×24-diagnose met 64 samples voltooit met 49.152 attempts; straalacceptatie, 1:1 en PNG-export werken. Een actieve 64×48-run met 1024 samples is bij circa 20% geannuleerd. Een volgende run voltooit correct en toont de samplevariatiekaart. Dit zijn UI/engine-consistentiecontroles, geen onafhankelijke validatie van alle gevraagde beeldkenmerken.

Openstaand: volledige geometrische chart-rendering, veldafhankelijke golfoptische beeldvorming, vier diagnostische kaarten, spectrale kleurintegratie en volledige §16-validatie. Onderdelen 13–15 zijn daarmee gedeeltelijk geïmplementeerd, niet volledig afgerond.

## §16–§18: bruikbare Phase 1 en expliciete validatiestatus

### Voltooide kernintegratie

De bronchart is nu daadwerkelijk gekoppeld aan de bestaande achterwaartse tracer. `chart-render.js` berekent per sensorpixel subpixels en richtingen, breekt de straal door het echte voorschrift, test de fysieke openingen en snijdt daarna het afzonderlijke, eventueel gekantelde objectvlak. Bilineaire textuursampling gebeurt in lineair licht. De mono-bronradiantie is de sRGB-luminantiebenadering (0.2126/0.7152/0.0722), 16-bit gekwantiseerd voor overdracht naar workers. Dit is geen unieke spectrale reconstructie. Transparantie wordt over zwart gecompositeerd; de gekozen achtergrondradiantie geldt buiten de chart.

De standaard-TVL-focuschart staat lokaal als `assets/TVL-focus-chart.png` (6000×4000, circa 1.7 MB). Zij wordt automatisch ingeladen en paraxiaal passend gemaakt bij de geselecteerde sensor en objectafstand, zonder wijzigingen aan lensoppervlakken. Paraxiale focus verplaatst alleen de virtuele sensor. Een eigen bestand blijft mogelijk. De geïmporteerde volledige resolutie blijft beschikbaar voor het renderen; de bronpreview is alleen voor het scherm verkleind.

Een 90/10-mengverdeling van een lensgerichte cone en de volledige cosinusgewogen sensorhemisfeer vermindert verspilde stralen. De benaderde cone is uitsluitend een importance proposal; de volledige hemisfeercomponent bewaart ondersteuning buiten de cone. Elke bijdrage gebruikt de volledige meng-PDF. Hierdoor vervangt de cone geen fysieke pupil of stop. Richtingen buiten de sensorhemisfeer dragen nul bij. Hetzelfde pixel/sample/seed levert dezelfde richting onafhankelijk van workers of tegels. De lege-hemisfeerintegraal is tegen pi gecontroleerd.

De workerpool kan nu zowel de uniforme-brondiagnose als echte chartbeelden berekenen. Textuur gaat eenmaal per worker mee, maximaal twee workers voor chartbeelden. Vier Float32-accumulatievlakken bewaren intensiteit, tweede moment, acceptatie en uniforme-bron-throughput. De accumulatielimiet is 512 MiB; snapshots, brondata en workers gebruiken extra geheugen. De eerdere tienmiljoenraylimiet is verwijderd. Maximaal 6000×6000 en 65536 samples per pixel zijn configureerbaar; hoogste standen zijn niet integraal gestresstest en kunnen zeer lang duren.

Centrumexposure gebruikt de tegelijkertijd gemeten uniforme-bron-throughput, niet de helderheid van het chartcentrum. Daardoor wordt een zwart chartdetail niet automatisch wit gemaakt. Fysieke exposure behoudt gain 1 en relatieve apertuurhelderheid. De ruwe sensororiëntatie is fysiek geïnverteerd; Upright display roteert alleen de presentatie 180°. Tekstuur/stralen veranderen daardoor niet.

### Focus en de gecorrigeerde stopbediening

Tijdens de controle bleek dat een expliciete stop-CIR niet meeveranderde wanneer alleen de pupil/f-getalspecificatie werd gewijzigd. `focus-search.js:setAperture` berekent nu de gewenste marginale stophoogte met de bestaande paraxiale engine en verandert de fysieke stop: CIR of proportioneel geschaalde rechthoek/ellips. Andere openingen blijven gelden. Automatisch wijzigen van expliciete stops over zoomconfiguraties is nog niet ondersteund en wordt geweigerd.

Best on-axis focus en Measure focus sweep scannen werkelijk de sensorpositie met de bestaande geometrische spotanalyse. De lenskopie heeft een axiaal objectveld; het criterium is de kleinste bemonsterde polychromatische RMS, niet MTF of diffractie. Standaard 25 meetpunten over het gekozen bereik; een minimum aan de grens wordt gemeld. Geen lensgroepbewegingen of voorschriftoptimalisatie. De scan is annuleerbaar en wordt ongeldig bij relevante veranderingen.

Optioneel Auto-render after edits start na een korte debounce een nieuwe preview. Zonder deze optie wordt oude uitvoer expliciet als verouderd gemarkeerd; lopend werk wordt geannuleerd. Het lensvoorschrift wordt niet aangepast om een mooier renderresultaat te krijgen. Alleen expliciete gebruikersacties zoals Aperture Apply wijzigen het voorschrift en gebruiken de bestaande Undo-historie.

### Validatie en werkelijke grenzen

`npm test` voert negen gerichte suites uit en schrijft `docs/OPTICAL-VALIDATION.json`. Dit rapport houdt alle dertien gevraagde validatiepunten bij, met onderscheid tussen pass, partial en pending. Een groene proces-exit betekent dat de aanwezige assertions slagen, niet dat de dertien eisen volledig gevalideerd zijn.

Nieuwe echte charttests: asymmetrische bron blijft fysiek geïnverteerd, bilineaire lineaire sampling, onveranderd voorschrift, sample-opsplitsing en fysieke sensorcoördinaten. Een bijna ideale doublet geeft circa 0.00145 mm on-axis geometrische RMS en circa 0.0043% gridvervorming. Een afwijkende singlet gaat door fysiek afstoppen van circa 1.40 naar 0.105 mm RMS. Defocus vergroot de spot; glasdispersie geeft circa 0.825 mm chromatische focusrange. De radiometrische integrator wijkt bij drie doublet-veldpunten minder dan 0.07% af van `beamOmega`, de basis van de bestaande relatieve-verlichtingsanalyse. Dit is interne consistentie op representatieve fixtures, geen onafhankelijke laboratoriumvalidatie van alle lenzen.

Nog niet volledig gevalideerd: extractie van vervorming uit gerenderde charts, volledige gerenderde puntbronverdelingen versus spots, statistisch gekwantificeerde beeldconvergentie en golfoptische point-source image formation. De wave-kerneladapter is géén golfoptische image renderer. Daarom geen algemene claim van fysieke nauwkeurigheid of dat de volledige oorspronkelijke featurelijst klaar is.

### Roadmapstatus na dit blok

- Phase 1: bruikbare geïntegreerde geometrische monochrome kern, met default chart, fysiek vlak, sensor, clipping, focus, progressieve workers en PNG-uitvoer; resterende validatie hierboven expliciet open.
- Phase 2: dispersievoorbereiding en relatieve radiometrie aanwezig; spectrale kleurreconstructie en kleurenbeeldintegratie ontbreken.
- Phase 3: workers, sampling, annuleren, uitvoer en drie diagnoses aanwezig; maximumresolutiestress en vier kaarten ontbreken.
- Phase 4: bestaande PSF en adapter aanwezig; ruimtelijk variërende golfoptische beeldrenderer ontbreekt.
- Phase 5: meerdere objectlagen, puntlichtscènes, fysieke lamellen, ghost/flare/stray light en coatingafhankelijke ghostkleuren ontbreken. Geen optische/mechanische gegevens hiervoor verzonnen.

Conform de slotinstructie eerst Phase 1 afronden en beperkingen rapporteren vóór verdere fasen: kleur- en golfoptische beeldvorming blijven uitgeschakeld. De gebruiker kan nu wel echt een chart door het geladen ondersteunde lensontwerp renderen.

Laatste integratiedetails: renderworkerwaarschuwingen over modelglas, extrapolatie en automatisch uit referentiestralen afgeleide openingen worden nu ook zichtbaar bij het renderbeeld getoond. De standaardbron mag een door de gebruiker gekozen bestand niet overschrijven wanneer beide asynchroon laden. Het model verzint geen lensbehuizing buiten de beschikbare openingen.
