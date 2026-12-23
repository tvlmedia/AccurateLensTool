'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const C=require('../../js/stock-optics/core'),E=require('../../js/optical-dna/backend').create().engine;
const root=path.join(__dirname,'../..'),edmund=JSON.parse(fs.readFileSync(path.join(root,'data/stock-optics/edmund.json'))),thor=JSON.parse(fs.readFileSync(path.join(root,'data/stock-optics/thorlabs.json'))),lib=C.mergeCatalogs([edmund,thor],E);
assert.equal(lib.records.length,edmund.records.length+thor.records.length);
assert.equal(lib.manifest.suppliers.length,2);
assert.equal(thor.manifest.recordCount,thor.records.length);
assert.equal(thor.manifest.completeForDiscoveredFamilies,true);
assert.deepEqual(thor.manifest.failures,[]);
assert.equal(thor.manifest.metadataCount,thor.records.length);
assert(thor.manifest.openZmxCount>4000);
const supported=lib.records.filter(r=>r.supplier==='Thorlabs'&&r.optics.buildable);
assert(supported.length>900);
for(const r of supported){
 assert.deepEqual(r.opticalImportIssues,[]);
 assert(r.nativeComparison);
 assert(Math.abs(r.nativeComparison.eflMm-r.optics.model.calculatedEflMm)<1e-7*Math.max(1,Math.abs(r.nativeComparison.eflMm)),r.sku+' native model conversion');
 assert.equal(r.optics.model.source,'open-supplier-zmx');
 assert(r.optics.clearApertureMm>0&&r.optics.clearApertureMm<=r.optics.diameterMm);
}
const part=lib.byId.get('thorlabs:AC254-100-A');assert(part.optics.buildable,part.optics.reasons.join('; '));
assert.deepEqual(part.optics.model.materials,['N-BK7','SF5']);
assert.deepEqual(part.optics.model.thicknessesMm,[4,2.5]);
assert.equal(part.optics.clearApertureMm,22.86);
// Old-format glass records omit the display-name slot; do not confuse Vd with a name.
assert.equal(typeof E.findCatalogGlass('SF5').rec.at(-1),'number');
assert.notEqual(E.findCatalogGlass('SF5').key,E.findCatalogGlass('N-SF5').key);
for(const r of lib.records.filter(r=>r.supplier==='Thorlabs'&&r.opticalImportIssues.some(s=>s.includes('Gemonteerde variant'))))assert.equal(r.optics.buildable,false);
for(const r of lib.records.filter(r=>r.supplier==='Thorlabs'&&r.opticalImportIssues.some(s=>s.includes('andere oppervlakken'))))assert.equal(r.optics.buildable,false);
const project=C.defaults();project.components=[{id:'edmund:47-641',gapAfterMm:20,reversed:false},{id:part.id,gapAfterMm:10,reversed:false}];project.stopAfter=1;
const baseline=JSON.stringify(lib.records),built=C.build(project,lib,E);
assert.equal(built.groups.length,2);assert(built.summary.efl>0);assert.equal(built.lens.surfaces.filter(s=>s.sto).length,1);
assert.deepEqual(built.bom.rows.map(r=>r.supplier),['Edmund Optics','Thorlabs']);
assert.equal(built.bom.rows[1].sku,'AC254-100-A');
assert.equal(built.bom.unknownPriceCount,0);
assert(Math.abs(built.bom.totals.EUR-lib.byId.get('edmund:47-641').price.amount-part.price.amount)<1e-8);
assert.equal(JSON.stringify(lib.records),baseline);
const original=JSON.stringify(project),saved=C.projectExport(project,lib),restored=C.projectImport(saved,lib,E),round=C.build(restored.project,restored.library,E);
assert.equal(JSON.stringify(restored.project),original);
assert(Math.abs(round.summary.efl-built.summary.efl)<1e-9);
const fromZmx=E.summary(E.buildSystem(E.parseZmx(E.writeZmx(built.lens).text)));
assert(Math.abs(fromZmx.efl-built.summary.efl)<1e-8);
assert(Math.abs(fromZmx.epd-built.summary.epd)<1e-8);
const report={status:'passed',suppliers:lib.manifest.suppliers.map(m=>({name:m.supplier,records:m.recordCount,families:m.importedFamilyCount})),
 records:lib.records.length,buildable:lib.records.filter(r=>r.optics.buildable).length,thorlabsBuildable:supported.length,
 thorlabsOpenModels:thor.manifest.openZmxCount,mixedDesign:{eflMm:built.summary.efl,pupilMm:built.summary.epd,parts:built.bom.rows.map(r=>({supplier:r.supplier,sku:r.sku})),theoreticalWebPriceTotals:built.bom.totals},
 checks:['All discovered lens families and product metadata present','Every supported Thorlabs component agrees with native-model EFL in same engine','Legacy SF5 remains distinct from N-SF5','Family clear-aperture guarantee caps model opening','Mounted and unsupported surfaces excluded from builder','Mixed-supplier optical build, immutable geometry and BOM','Mixed project save/import and ZMX pupil roundtrip'],
 limitations:['Coverage is the public Optical Lenses breadcrumb tree, not the entire Thorlabs marketplace or historical ZMF archive','Same-engine conversion checks, no independent physical validation']};
fs.writeFileSync(path.join(root,'docs/stock-optics/thorlabs-validation.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
