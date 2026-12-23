# Ontwerpen met koopbare lenselementen en doubletten

Onderzoek: 23 december 2026. Scope: leveranciers, verkrijgbare optische data en aansluiting op Timo’s Lens Lab. Dit is een haalbaarheidsstudie met een reproduceerbare proef, geen afgeronde catalogusintegratie.

## Advies

Begin met Edmund Optics en voeg Thorlabs als tweede bron toe. Ontwerp vanuit koopbare onderdelen met vaste optische geometrie. Laat de software onderdeelnummers, oriëntaties, luchtafstanden, diafragma en sensorpositie kiezen. Zo kunnen we een eigen objectief bouwen zonder zelf glas te laten slijpen; behuizing, afstandsringen, iris en scherpstelling blijven wel ontwikkelwerk.

Een absolute ranglijst van de grootste lensleveranciers kon ik niet onderbouwen. Voor de specifieke categorie catalogusoptiek is Edmund een sterke eerste keuze: het noemt zijn aanbod de grootste selectie optische componenten, met meer dan 34.000 producten. Dat zijn niet allemaal losse lenzen. De afzonderlijke Zemax-catalogus noemt meer dan 6.400 optische voorschriften. Dit zijn leveranciersclaims, geen onafhankelijk marktonderzoek. [Marketplace](https://www.edmundoptics.com/marketplace/), [optische catalogus](https://www.edmundoptics.com/products/services/zemax-catalog/).

## Leveranciers

| Leverancier | Geschiktheid | Data en aandachtspunten |
| --- | --- | --- |
| Edmund Optics | Eerste bron voor een brede, herhaalbaar inkoopbare onderdelenbibliotheek | Bulk-Zemax-catalogus; individuele producten kunnen volledige geometrie tonen. Niet ieder complex product heeft een open voorschrift. |
| Thorlabs | Tweede bron en belangrijke prijsvergelijking | Publiceert Zemax-bestanden en een catalogus; ook geschikt voor proefopstellingen met standaard mechanica. Actuele bulkdownload en prijzen zijn in deze sessie niet geverifieerd. |
| OptoSigma / Sigma Koki | Aanvullende bron voor andere diameters en brandpuntsafstanden | Brede lensselectie; formaat en volledigheid per product controleren. Een universele bulkimport is hier niet aangetoond. |
| Surplus Shed | Goedkope experimenten en eenmalige builds | Veel goedkope restpartijen; volledige optische gegevens en herhaalbare levering moeten per artikel worden vastgesteld. Minder geschikt als eerste bron voor een productiegericht ontwerpsysteem. |

Bronnen: [Edmund](https://www.edmundoptics.com/products/services/zemax-catalog/), [Thorlabs documentatie met Zemax-verwijzingen](https://www.thorlabs.com/catalogpages/Obsolete/2024/MY5X-802.pdf), [OptoSigma assortiment](https://www.optosigma.com/us_en/optics/lenses.html), [Surplus Shed](https://www.surplusshed.com/).

## Betaalbaarheid

Een concreet bruikbaar referentieonderdeel is Edmund **47-641**, een VIS-gecoat achromatisch doublet van 25 mm diameter en 100 mm brandpuntsafstand. De Amerikaanse productpagina vermeldde **USD 127 per stuk bij 1–5 stuks**, en USD 101 bij 6–25 stuks. Dit is een webprijs, geen actuele offerte inclusief Nederlandse btw, verzending of invoerkosten. [Productpagina](https://www.edmundoptics.com/p/25mm-dia.-x-100mm-fl-vis-0deg-coated-achromatic-lens/7727/).

Surplus Shed noemt voor veel voorradige singlets USD 4,50 en achromaten USD 7,50; andere artikelen kosten meer. Het prijsverschil maakt deze bron interessant, maar beschikbaarheid van een volledig voorschrift is een afzonderlijke eis. [Leverancierssite](https://www.surplusshed.com/).

Rekenvoorbeeld, geen offerte: vier doubletten van USD 127 kosten USD 508 aan optiek. Daar komen mechanica, iris, montage en afstelling bij. Catalogusoptiek voorkomt gereedschaps- en ontwikkelkosten voor nieuw glas, maar maakt een compleet objectief niet automatisch goedkoop. Voor series moeten we kostprijs opnieuw vergelijken.

## Wat onze software al heeft

Code-inspectie bevestigt:

- `js/engine.js`: ZMX/SEQ-import en -export, glaslookup, dispersie en raytracing.
- `js/optical-dna/backend.js`: een geïsoleerde engine voor reproduceerbare berekeningen.
- `js/manual-optimizer/parameters.js`: parameters kunnen worden vergrendeld; luchtafstanden, sensorpositie en bepaalde groepsverplaatsingen bestaan al.
- `js/manufacturing/catalog.js`: importeert **glassoorten**, geen koopbare singlets/doubletten. Beschikbaar glas is nog geen beschikbaar lenselement.
- `js/manufacturing/optimizer.js`: kan fabricagebeperkingen en tolerantieonderzoek koppelen, maar implementeert geen discrete zoekactie over onderdeelnummers.

De bestaande optimizer behoudt glas/topologie. Een automatische wissel tussen bijvoorbeeld een singlet en een doublet vereist dus een aanvullende zoeklaag en opnieuw opgebouwde kandidaten; dat is geen vinkje op de huidige optimizer.

## Uitgevoerde proef

Voer uit vanuit de projectmap:

```sh
node research/stock-optics-feasibility/check.cjs
```

Het script maakt een eenvoudig Zemax-model van het genoemde doublet uit de openbare nominale productspecificaties. Het gebruikt bestaande SCHOTT-dispersiemodellen, controleert import, opbouw, omkering en een export/import-rondgang. Het schrijft twee importeerbare `.zmx`-bestanden en `verification.json` in deze map.

| Controle | Resultaat |
| --- | --- |
| Systeem opbouwen | Geen enginefouten |
| Materialen | Beide als catalogusglas herkend |
| EFL berekend | 100,030813 mm |
| Afwijking van nominale EFL | 0,030813% |
| BFL voorwaarts | 95,951944 mm |
| EFL na omkering | Onveranderd binnen numerieke nauwkeurigheid |
| BFL omgekeerd | 98,579570 mm |
| ZMX-export/import | EFL behouden binnen 0,000001 mm |

De proef gebruikt afgeronde openbare maten, niet een gedownload leveranciersvoorschrift. De gekozen intreepupil van 10 mm is een testinstelling. Een stop op het eerste oppervlak is eveneens een modelinstelling. Er is geen volledige beeldkwaliteits-, coating-, cement-, tolerantie- of mechanische kwalificatie gedaan. De gelijke EFL bij omkeren betekent niet dat aberraties gelijk blijven. Dit bewijst een beperkte aansluiting op de engine, geen volledige leverancierscompatibiliteit of bouwbaar cine-objectief.

## Catalogus laden

Edmunds downloadknop verwijst in deze sessie naar een [ZIP-bestand](https://www.edmundoptics.com/media/onujl21f/edmund-optics-2019zmf.zip). De browser kon dit bestand niet ophalen. De naam bevat `2019`; de feitelijke inhoud en versie zijn niet onderzocht. De leverancierspagina en bestandsnaam zijn onvoldoende om actualiteit of actuele voorraad aan te tonen.

ZMX is een tekstueel voorschrift; ZMF bundelt lensbestanden. Zie [documentatie over bestandstypen](https://ansyshelp.ansys.com/public/views/secured/zemax/v26103/en/opticstudio_user_guide/OpticStudio_Help/topics/OpticStudio_File_Types_by_Extension.html). Onze toepassing heeft ZMX-import, maar geen aangetoonde ZMF-import. De eerste versie kan daarom individuele open ZMX/SEQ-voorschriften of een genormaliseerde JSON-bibliotheek gebruiken. Bulkconversie is een aparte te verifiëren stap.

Niet alle downloads bevatten open oppervlakken: Edmunds [prescription request](https://www.edmundoptics.com/capabilities/design-and-engineering/prescription-request/) noemt ook BlackBox/HLM-modellen. Zulke modellen passen niet rechtstreeks in onze eigen raytracer. Daarvoor is een open voorschrift van de leverancier nodig. Geen geometrie verzinnen uit alleen diameter en brandpuntsafstand.

Een bevestigde openbare, gedocumenteerde API voor volledige optische voorschriften plus actuele prijs en voorraad is in dit onderzoek niet gevonden. Houd de optische bibliotheek en commerciële updates gescheiden. Downloadbaarheid stelt herdistributierechten niet vast; voor meeleveren in een openbare app moet de datalicentie worden vastgesteld. Een lokale bestandsimport kan intussen als ontwikkelroute dienen.

## Concreet integratievoorstel

1. **Onderdelenbibliotheek:** leverancier, SKU, product-URL, bronbestand/versie, coatingvariant, geometrie in mm, clear aperture, buitendiameter, glasmodellen, interne diktes, toleranties, prijsvaluta/prijsdatum en leverstatus/bewijsdatum. Onbekende waarden blijven expliciet onbekend. Eén doublet blijft één koopbaar onderdeel met twee glassoorten en drie brekende oppervlakken.
2. **Validatie bij import:** controleer eenheden, radiusrichting, materiaalresolutie, ondersteunde oppervlakken, openingen en nominale EFL/BFL op de opgegeven golflengte. Wijs onbekende materialen en oppervlakken expliciet af voor optimalisatie. Bewaar origineel bestand en herkomst.
3. **Samenstellen:** selecteer singlets/doubletten, kies oriëntatie en luchtafstanden. Verwijder object-/beeldvlakken en eventuele testsysteemstops uit de componentvoorschriften bij samenvoegen. Bouw één objectvlak, echte systeemstop en sensorvlak. Een vast fabrieksdiafragma in een gemonteerde component moet juist behouden blijven. Omkering keert ook de media, oppervlaktekrommingen en interne volgorde om.
4. **Optimalisatie:** zoek buitenom discreet naar SKU-combinaties en oriëntaties; optimaliseer binnen iedere combinatie uitsluitend toegestane luchtafstanden, stop en focus. Vergrendel krommingen, glassoorten, glasdiktes, asferen en maximale openingen. Controleer deze vaste componentdata na iedere stap. Een kleinere iris mag, een groter verondersteld bruikbaar glasoppervlak niet.
5. **Beoordeling:** toets sensorbeeldcirkel, werkelijke veldstralen en vignettering, brandpuntsafstand, F-getal, polychromatische MTF, vervorming, chromatische focus, beschikbare achterkant en mechanische ruimte. Voeg tolerantiegevoeligheid toe vóór een aankoopbesluit. T-stop vereist bovendien onderbouwde transmissiedata.
6. **Inkoopuitvoer:** BOM met SKU, aantallen, coating, oriëntatie en gedateerde kosten. Geef ook luchtafstanden, clearances en nog onbekende montage-/tolerantiegegevens weer. Catalogusoptiek betekent niet dat de hele assemblage gekwalificeerd is.

Start met een kleine, gecontroleerde bibliotheek van bijvoorbeeld 20–50 zichtbare-licht singlets en achromaten. Maak één eenvoudige combinatie en valideer die tegen een onafhankelijke berekening voordat een grote zoekactie start. Daarna pas duizenden artikelen toevoegen. Prijsfiltering moet ook currency, aantallen en datum meenemen.

## Geschiktheid voor onze lensdoelen

Het belangrijkste risico is het combineren van groot sensorformaat, grote beeldhoek en hoge lichtsterkte met slechts standaardvormen. Catalogusdoubletten zijn geen garantie op correctie van een compleet cine-objectief. Een 85 mm F/2-ontwerp vraagt bijvoorbeeld een intreepupil van 42,5 mm; de benodigde clear apertures volgen vervolgens uit de daadwerkelijke raytracing en kunnen groter zijn. Een 25 mm component is daarmee niet zonder systeemonderzoek geschikt te verklaren. Hetzelfde geldt voor PL/LPL: flangeafstand alleen bewijst geen vrije achterruimte.

Voor een eerste haalbaarheidsontwerp is een minder lichtsterk objectief met beperkte beeldhoek een verstandige onderzoeksrichting. Welke sensor, EFL en F-getal samen haalbaar zijn moet de zoekactie aantonen. Een snelle groothoek voor GFX of ALEXA 65 met uitsluitend standaardcomponenten is voorlopig onbewezen.

## Besluit

**Technisch haalbaar als uitbreiding; de basisproef slaagt.** Begin bij Edmund, vergelijk daarna Thorlabs en OptoSigma op dezelfde eisen. De ontbrekende kern is een bibliotheek van fysieke onderdelen en een discrete onderdelenzoeker met vaste componentgeometrie. De gebruikersinterface en volledige catalogus zijn in deze studie niet toegevoegd.
