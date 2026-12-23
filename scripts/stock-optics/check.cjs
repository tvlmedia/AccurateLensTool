'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const C=require('../../js/stock-optics/core'),E=require('../../js/optical-dna/backend').create().engine;
const root=path.join(__dirname,'../..'),data=JSON.parse(fs.readFileSync(path.join(root,'data/stock-optics/edmund.json'))),library=C.catalog(data,E);
const record=library.byId.get('edmund:47-641'),baseline=JSON.stringify(library.records);
assert.equal(data.manifest.recordCount,library.records.length);
assert.equal(new Set(library.records.map(r=>r.id)).size,library.records.length);
assert.equal(data.manifest.completeForDiscoveredFamilies,true);
assert.equal(data.manifest.failures.length,0);
assert.equal(data.manifest.discoveredFamilyCount,data.manifest.importedFamilyCount);
assert.equal(new Set(data.manifest.families.map(f=>f.id)).size,data.manifest.importedFamilyCount);
assert(data.manifest.families.every(f=>f.rows===f.gridProducts));
assert.equal(record.optics.buildable,true);
assert.deepEqual(record.optics.model.thicknessesMm,[6,2.5]);
assert.equal(record.optics.model.materials.length,2);
const entry=()=>({id:record.id,reversed:false,gapAfterMm:20});
const p=C.defaults();p.components=[entry()];
const b=C.build(p,library,E);
const supplier=E.parseZmx(fs.readFileSync(path.join(__dirname,'fixtures/edmund-47641.zmx'),'utf8'));
const native=E.summary(E.buildSystem(supplier));
assert(Math.abs(native.efl-b.summary.efl)<1e-9);
assert(Math.abs(native.bfl-b.lastGlassBflMm)<1e-9);
assert(Math.abs(b.summary.epd-10)<1e-9);
assert(Math.abs(b.summary.fnoInf-b.summary.efl/10)<1e-9);
const g=b.groups[0];assert.equal(g.end-g.start+1,3);assert.equal(b.lens.surfaces.filter(s=>s.sto).length,1);
const checkedStops=[];
for(const fraction of [.1,.5,.9]){
 const stopProject={...p,stopAfter:1,stopFraction:fraction};
 const r=C.build(stopProject,library,E),last=r.groups.at(-1),distance=r.lens.surfaces.slice(last.end,-1).reduce((a,s)=>a+s.t,0);
 assert(Math.abs(distance-native.bfl)<1e-9,'Sensor must focus from last glass even when iris is the last surface');
 assert(Math.abs(r.lastGlassBflMm-native.bfl)<1e-9);
 assert(Math.abs(r.summary.ttl-b.summary.ttl)<1e-9);
 assert(Math.abs(E.buildSystem(r.lens).ap.find((_,i)=>r.lens.surfaces[i].sto).r-5)<1e-9);
 checkedStops.push({fraction,pupilMm:r.summary.epd,lastGlassBflMm:r.lastGlassBflMm});
}
const rev=C.build({...p,components:[{...entry(),reversed:true}]},library,E);
assert(Math.abs(rev.summary.efl-b.summary.efl)<1e-9);
assert(Math.abs(rev.lastGlassBflMm-b.lastGlassBflMm)>1);
assert.equal(rev.lens.surfaces[rev.groups[0].start].t,2.5);
const two={...p,components:[entry(),entry()],stopAfter:1};
const a=C.build(two,library,E),a2=C.build({...two,components:[{...entry(),gapAfterMm:30},entry()]},library,E);
assert(Math.abs(a.summary.efl-a2.summary.efl)>.1,'Airgap changes system power');
for(const r of [a,a2])for(const group of r.groups){
 const rows=r.lens.surfaces.slice(group.start,group.end+1);
 assert.deepEqual(rows.slice(0,2).map(s=>s.t),[6,2.5]);
 rows.forEach((s,i)=>{assert(Math.abs(s.r-record.optics.model.radiiMm[i])<1e-10);assert.equal(s.cir,12);});
}
assert.equal(JSON.stringify(library.records),baseline,'Building cannot mutate supplier geometry');
const unsupported=library.records.find(r=>!r.optics.buildable);
assert(unsupported.optics.reasons.length);
assert.throws(()=>C.build({...p,components:[{...entry(),id:unsupported.id}]},library,E),/niet bouwbaar/);
assert.throws(()=>C.build({...p,stopRadiusMm:NaN},library,E),/instelling/);
assert.throws(()=>C.build({...p,components:[{...entry(),gapAfterMm:-1}]},library,E),/afstand/);
const neg=library.records.find(r=>r.optics.buildable&&r.optics.type==='Double-Concave Lens');
assert(neg,'Symmetric radius specification must support negative singlets');
assert.throws(()=>C.build({...p,autoFocus:false,components:[{id:neg.id,reversed:false,gapAfterMm:.01},{id:neg.id,reversed:false,gapAfterMm:.01}]},library,E),/overlappen/);
const unknown={...data,records:[{...record,price:null}]},unknownLib=C.catalog(unknown,E);
assert.equal(C.bom(p,unknownLib).unknownPriceCount,1);
assert.deepEqual(C.bom(p,unknownLib).totals,{});
const exported=C.projectExport(two,library),restored=C.projectImport(exported,library,E);
assert.deepEqual(restored.project,two);
assert(Math.abs(C.build(restored.project,restored.library,E).summary.efl-a.summary.efl)<1e-9);
const tampered=JSON.parse(JSON.stringify(exported));tampered.components[0].specs['Radius R1 (mm)']='100';
assert.throws(()=>C.projectImport(tampered,library,E),/Catalogusversie/);
const round=E.parseZmx(E.writeZmx(a.lens).text),roundSummary=E.summary(E.buildSystem(round));
assert(Math.abs(roundSummary.efl-a.summary.efl)<1e-8);
assert(Math.abs(roundSummary.epd-a.summary.epd)<1e-8);
const report={status:'passed',records:library.records.length,families:data.manifest.importedFamilyCount,
 buildable:library.records.filter(r=>r.optics.buildable).length,
 supplierFixture:{source:'https://www.edmundoptics.eu/document/download/389904',sku:record.sku,eflMm:native.efl,bflMm:native.bfl,comparison:'Same engine; native supplier prescription vs imported public spreadsheet geometry. Not an independent raytracer validation.'},
 checkedStops,tests:['Unique complete discovered-family coverage, including grid/export row count agreement','Supplier native ZMX comparison','Physical pupil/F-number for front and rear iris','Last-glass focus with iris at multiple rear positions','Doublet reversal and rigid internal geometry','Airgap affects system power without changing component data','Collision, unsupported data and invalid inputs rejected','Unknown price is not zero','Project import/export and conflicting source rejection','ZMX prescription/pupil roundtrip'],
 limitations:['Coverage is the public Optical Lenses category subtree, not all marketplace products or the ZMF archive','Rounded nominal data; coatings, tolerances and mechanical qualification remain separate']};
fs.mkdirSync(path.join(root,'docs/stock-optics'),{recursive:true});fs.writeFileSync(path.join(root,'docs/stock-optics/validation.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
