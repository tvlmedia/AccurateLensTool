# Stock Lens Builder

Toegevoegd op 23 december 2026 als apart tabblad in Timo’s Lens Lab. Uitgebreid met Thorlabs en gemengde ontwerpen.

## Catalogus

De gecombineerde import bevat **13.381 unieke artikelen uit 420 productfamilies**:

| Leverancier | Artikelen | Gevonden families | Direct bouwbaar |
| --- | ---: | ---: | ---: |
| Edmund Optics | 8.463 | 233 | 3.959 |
| Thorlabs | 4.918 | 187 | 1.799 |
| Totaal | 13.381 | 420 | 5.758 |

Edmunds families zijn ontdekt via 43 categoriepagina’s onder de openbare [Optical Lenses-categorie](https://www.edmundoptics.eu/c/optical-lenses/603/). Alle gevonden familie-exports zijn verwerkt; de aantallen in iedere Excel-export komen overeen met het bijbehorende productgrid. Thorlabs is ontdekt via 34 categoriepagina’s in de [Optical Lenses-breadcrumbboom](https://www.thorlabs.com/optical-lenses). Alle 4.918 artikelen hebben publieke productmetadata; 4.619 hebben een gedownload open ZMX-model. Er zijn geen downloadfouten in het definitieve manifest.

Dit zijn de volledige gevonden online lenscategoriebomen, inclusief accessoires en diffusers die de leveranciers daar onderbrengen. Andere marketplace-takken en historische ZMF-records vallen buiten deze dekking. Edmund gebruikt openbare Excel-specificaties en productgrids; Thorlabs gebruikt openbare familietabellen, productmetadata en afzonderlijke open ZMX-bestanden. Er worden geen ZMF- of black-boxgegevens gedecodeerd.

**5.758 artikelen kunnen worden samengesteld en doorgerekend.** De overige **7.623** blijven doorzoekbaar met hun beschikbare specificaties, leverancierslink en concrete redenen voor ontbrekende ondersteuning. Er is geen selectie van slechts enkele voorbeeldlenzen geladen. Gemonteerde varianten met een niet-gemodelleerde behuizing blijven catalogusgegevens.

Ondersteund zijn voldoende gedocumenteerde sferische singlets en achromatische doubletten, waaronder positieve en negatieve elementen en symmetrische dubbelconvexe/dubbelconcave lenzen. Onbekende glazen worden niet automatisch vervangen door een ongeveer gelijk glas. Asferen zonder volledige coëfficiënten, cilinders, GRIN, liquid lenses, behuizingen en onvolledige voorschriften blijven catalogusgegevens.

Bronbestanden: [edmund.json](../../data/stock-optics/edmund.json) en [thorlabs.json](../../data/stock-optics/thorlabs.json). Herkomstoverzichten: [Edmund](../../data/stock-optics/manifest.json) en [Thorlabs](../../data/stock-optics/thorlabs-manifest.json). Leveranciersdata behoudt de oorspronkelijke rechten; er wordt geen nieuwe herdistributielicentie toegekend.

## Gebruik

Start `npm start` en open [localhost:8000](http://localhost:8000). Herlaad een reeds geopend venster om de nieuwe scripts te laden. Kies **Stock Lens Builder**.

1. Kies één leverancier of **Beide leveranciers**. Zoek een artikel, glas of coating en filter op type, diameter, brandpuntsafstand of bouwbaarheid. De standaardweergave toont de hele gecombineerde catalogus.
2. Selecteer een artikel om alle specificaties te bekijken en voeg bouwbare onderdelen toe aan het objectief. Als eerste voorbeeld staat Edmund 47-641 in de inspecteur.
3. Kies volgorde, oriëntatie en luchtafstanden. Een doublet blijft één koopbaar onderdeel; de interne glasdiktes en radii blijven vast.
4. Kies de irisdiameter en de positie vóór het eerste, tussen twee of na het laatste onderdeel. Bij een iris in een luchtafstand bepaalt het percentage waar de iris ligt. Bij een iris achter het laatste glas wordt de sensorafstand op dezelfde manier verdeeld.
5. Kies golflengtes, referentiegolflengte en veldhoek. **Sensor op paraxiale focus** stelt scherp bij oneindig; uitgeschakeld geldt de handmatige sensorafstand.
6. Klik **Bereken objectief**. Bekijk EFL, paraxiaal iris-F/getal, intreepupil, BFL vanaf het laatste glas en de optische doorsnede. Een beperkte pupiltest waarschuwt voor geblokkeerde stralen.
7. **Open in Lens Lab** maakt een zelfstandige kopie voor de bestaande layout-, spot-, MTF- en bokeh-analyse. Wijzigingen daar wijzigen het builderproject niet.

**Bewaar project** downloadt JSON met de onderdelen, nominale brongegevens en afstanden. **Open project** herstelt dit; tegenstrijdige bronversies worden geweigerd. ZMX exporteert het optische model en CSV de onderdelenlijst. Bewaar het project naast de ZMX om de inkoopherkomst te behouden.

Het is een handmatige componentenbuilder met paraxiale focus, geen automatische zoekmachine voor het beste objectief. De bestaande vrije-glasoptimizer krijgt geen bevoegdheid om catalogusvormen in dit project te veranderen.

## Data en berekeningen

- Beide bibliotheken worden pas geladen wanneer het tabblad opent. Zo wordt de normale start van de toepassing niet belast.
- Productgegevens komen uit de Excel-export die de leverancier zelf aanbiedt via **Export Specifications**. Per bron worden URL, downloadmoment en SHA-256 bewaard. Commerciële gegevens komen uit het bijbehorende openbare EU-productgrid; valuta wordt uit het grid vastgesteld. Prijzen zijn enkelstuks webvermeldingen, geen offerte of totale assemblagekosten.
- Er zijn geen ontbrekende waarden aangevuld met fictieve maten of gefingeerde prijzen. Onbekende prijzen worden apart geteld.
- Opbouw vereist volledige ondersteunde geometrie, exact herkenbare glasnamen, vrije openingen en een EFL-controle op de leveranciersgolflengte. Meer dan 2% afwijking, of een grotere expliciet opgegeven tolerantie, leidt tot uitsluiting van de builder. Dit is een importcontrole, geen nauwkeurigheidscertificaat.
- Openingen blijven begrensd door de leveranciersspecificaties. Ook bij sensor- of veldwijzigingen wordt het glas niet groter gemaakt.
- Thorlabs gebruikt de sferische geometrie en glassoorten uit het open leveranciersmodel. Expliciete modelopeningen worden begrensd door de conservatieve vrije opening uit de familietabel wanneer die beschikbaar is. Bij AC254-100-A wordt daarom 22,86 mm gebruikt, tegenover 25,4 mm in het theoretische model.
- SF5 en N-SF5 blijven verschillende modellen. De catalogusvalidator herkent nu ook oudere engine-glassrecords zonder apart tekstueel naamveld. De bestaande expliciete F_SILICA-modelnaam gebruikt het SILICA-dispersiemodel dat de engine al toepast op zulke leveranciers-ZMX-bestanden; dit is geen vervanging van Corning- of andere merkglazen.
- De bestaande engine zet de fysieke iris om naar een intreepupil. Bij een iris achter het laatste glas wordt het beeldvlak berekend vanaf dat laatste glas, niet vanaf het irisvlak.
- Positieve glasdikte en onderlinge afstand worden binnen de gemeenschappelijke vrije opening gesampled. Mechanische buitenranden, montagemiddelen en toleranties zijn daarmee niet gekwalificeerd.
- De pupiltest gebruikt 33 posities per veld bij de referentiegolflengte. Dat is geen doorlaatpercentage, T-stop, sensordekking of volledige vignetteringsmeting. Met name een grote paraxiale pupil kan door kleinere glasopeningen worden begrensd.
- Nominale afgeronde geometrie, coatings en onbekende cementlagen blijven beperkingen. De optische engine modelleert de opgegeven dispersie, maar deze uitbreiding modelleert geen specifieke coatingtransmissie of coatingfase.

## Herimporteren

```sh
python3 scripts/import-stock-optics.py
```

Dit hervat vanuit de cache in `output/stock-optics-source`. Oude downloadmomenten blijven behouden. Voor een actuele volledige download:

```sh
python3 scripts/import-stock-optics.py --refresh
```

Het script gebruikt vier gelijktijdige verzoeken naar de openbare site. Het ontdekt familie-ID’s via de categoriekaarten, haalt ieder uniek ID één keer op, dedupliceert SKU’s en controleert tegenstrijdige fysieke specificaties. Downloadfouten staan zichtbaar in het manifest; een onvolledige import krijgt geen complete-status. Een toekomstige wijziging aan Edmunds categorie-indeling of exports kan een parseraanpassing vereisen.

Thorlabs herimporteren:

```sh
python3 scripts/import-thorlabs-optics.py
node scripts/stock-optics/normalize-thorlabs.cjs
```

De downloader gebruikt de normale publieke pagina- en familieproductqueries van de website, zonder account of bezoekers-ID. Bronnen worden gecachet in `output/thorlabs-stock-source`; `--refresh` vernieuwt ze. Alleen pagina’s met Optical Lenses in hun breadcrumbboom worden gevolgd. Verwijzingen naar andere takken worden in het manifest als uitgesloten navigatie bewaard. Open ZMX-bestanden worden via leverancierslinks opgehaald. Ontbrekende modellen, onbekende glazen, andere oppervlaktypen en gemonteerde varianten blijven zichtbaar en worden niet stilzwijgend als sferische losse elementen ingevoerd.

## Verificatie

```sh
npm run test:stock-optics
node scripts/check.cjs
PLAYWRIGHT_MODULE=/pad/naar/playwright-core node scripts/stock-optics/browser.cjs
```

De browsertest verwacht een server op poort 8000 en gebruikt standaard lokaal Google Chrome. `STOCK_BUILDER_URL` en `CHROME_PATH` kunnen deze paden aanpassen. Er is geen nieuwe productiedependency toegevoegd.

De [Edmund-rekencontroles](validation.json), [Thorlabs- en gemengde controles](thorlabs-validation.json) en [Chrome-test](browser-validation.json) slagen. Ook de bestaande sample-/syntaxiscontrole slaagt. De volledige bestaande `npm test`-suite is voor deze uitbreiding niet uitgevoerd.

De rekencontrole vergelijkt het uit Excel opgebouwde referentiedoublet met een afzonderlijk [open leveranciers-ZMX-bestand](https://www.edmundoptics.eu/document/download/389904). Beide geven in onze engine EFL 100,030812742 mm en BFL 95,951944152 mm. Dit controleert de conversie; het is geen vergelijking met een onafhankelijke raytracer. Andere controles omvatten omkering, vaste glasgeometrie, luchtafstand, achterste iris en focus, ongeldige invoer, botsingen, onbekende prijzen, bronconflicten en project-/ZMX-rondgangen.

Voor ieder bouwbaar Thorlabs-onderdeel wordt de EFL na conversie vergeleken met het oorspronkelijke model in dezelfde engine. Een gemengd voorbeeld met Edmund 47-641 en Thorlabs AC254-100-A geeft bij 20 mm onderlinge luchtafstand EFL 57,283613 mm. Dit is een conversieproef, geen gekwalificeerd nieuw objectief. Project- en ZMX-rondgangen behouden de optische geometrie en pupil; de BOM bewaart beide leveranciers.

Chrome controleert de volledige catalogus, leveranciersfilters en paginering, samenstellen, omkeren, luchtafstanden, iris, exports, projectherstel, gemengde ontwerpen, overdracht naar de optische editor en mobiele/tabletbreedte. Er waren geen JavaScript-pageerrors. Voorbeelden: [desktop](desktop.png) en [mobiel](mobile.png).
