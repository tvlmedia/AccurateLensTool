(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.StockOptics=api;})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const version='stock-builder/1', clone=v=>JSON.parse(JSON.stringify(v));
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
function number(s){if(typeof s==='number')return Number.isFinite(s)?s:null;const m=String(s??'').replace(/−/g,'-').match(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)/);return m?Number(m[1]):null;}
function spec(record,...keys){for(const key of keys)if(record.specs[key]!==undefined)return record.specs[key];return null;}
function radius(s){return /^(?:inf(?:inity)?|∞|plano|plane|flat)$/i.test(String(s||'').trim())?0:number(s);}
function geometry(record,E){
 const reasons=[],s=record.specs,type=String(s.Type||''),title=record.name||'';
 if(Array.isArray(record.opticalImportIssues))reasons.push(...record.opticalImportIssues);
 if(record.specificationConflicts?.length)reasons.push('Tegenstrijdige specificaties tussen leveranciersfamilies');
 const diameterMm=number(spec(record,'Dia. (mm)','Diameter (mm)')),clearApertureMm=number(spec(record,'CA (mm)','Clear Aperture CA (mm)'));
 const eflMm=number(spec(record,'EFL (mm)','Effective Focal Length EFL (mm)')),bflMm=number(spec(record,'BFL (mm)','Back Focal Length BFL (mm)'));
 const eflWave=String(spec(record,'EFL (mm)')||'').match(/@\s*(\d+(?:\.\d+)?)\s*(nm|[µμu]m)/i);
 const wavelengthNm=eflWave?Number(eflWave[1])*(eflWave[2].toLowerCase()==='nm'?1:1000):number(spec(record,'Focal Length Specification Wavelength (nm)','Design Wavelength (nm)'));
 const metadata={diameterMm,clearApertureMm,eflMm,bflMm,wavelengthNm,type};
 if(!/^(?:(?:Negative )?Achromatic Lens|Achromatic Doublet(?: Lens)?|Plano-Convex Lens|Plano-Concave Lens|Double-Convex Lens|Double-Concave Lens|Meniscus Lens)$/i.test(type.trim()))reasons.push('Oppervlaktype nog niet ondersteund: '+(type||'niet opgegeven'));
 if(/aspher|cylinder|cylindr|liquid|fresnel|gradient|grin|kit|assembly|\bmounted\b|c-mount|rod|ball|acylinder/i.test(title+' '+type))reasons.push('Vereist een afzonderlijk volledig optisch voorschrift');
 if(!(diameterMm>0&&clearApertureMm>0&&clearApertureMm<=diameterMm))reasons.push('Diameter of vrije opening ontbreekt/ongeldig');
 if(!(wavelengthNm>0))reasons.push('Ontwerpgolflengte ontbreekt');
 const doublet=/achrom/i.test(type),count=doublet?2:1;
 const materials=String(spec(record,'Substrate')||'').split(/\s*\/\s*/).filter(Boolean);
 if(materials.length!==count)reasons.push('Onvolledige glasidentiteit');
 for(const name of materials){const found=E.findCatalogGlass(name),last=found?.rec[found.rec.length-1],canonical=typeof last==='string'?last:found?.key,requested=norm(name)==='FSILICA'?'SILICA':norm(name);if(!found||norm(canonical)!==requested)reasons.push('Geen exact glasmodel: '+name);}
 const radiiMm=[radius(spec(record,'Radius R1 (mm)','Radius R₁ (mm)')),radius(spec(record,'Radius R2 (mm)','Radius R₂ (mm)'))];
 const symmetricRadius=radius(spec(record,'Radius R1=-R2 (mm)'));
 if(!doublet&&symmetricRadius!==null&&radiiMm.every(r=>r===null)){radiiMm[0]=symmetricRadius;radiiMm[1]=-symmetricRadius;}
 if(doublet)radiiMm.push(radius(spec(record,'Radius R3 (mm)','Radius R₃ (mm)')));
 else if(/plano-(?:convex|concave)/i.test(type)&&radiiMm[1]===null)radiiMm[1]=0;
 if(radiiMm.some(r=>r===null||!Number.isFinite(r)))reasons.push('Volledige radii ontbreken');
 const thicknessesMm=doublet?[number(spec(record,'CT 1 (mm)')),number(spec(record,'CT 2 (mm)'))]:[number(spec(record,'CT (mm)'))];
 if(thicknessesMm.some(t=>!(t>0)))reasons.push('Glasdiktes ontbreken');
 if(!Number.isFinite(eflMm)||eflMm===0)reasons.push('Nominale brandpuntsafstand ontbreekt');
 const model={...metadata,radiiMm,thicknessesMm,materials,source:record.opticalDataKind||'public-rounded-specifications',rigid:true};
 if(!reasons.length){try{
  const lens=componentLens(model,E),system=E.buildSystem(lens),summary=E.summary(system);
  if(system.errors.length||lens.warnings.length)reasons.push('Engine kan component niet zonder waarschuwingen opbouwen');
  const error=Math.abs(summary.efl/eflMm-1);model.calculatedEflMm=summary.efl;model.eflRelativeError=error;
  const declaredTolerance=number(String(spec(record,'FL Tolerance (%)')||'').replace(/^[±\s]+/,''));
  const allowed=Math.max(.02,declaredTolerance===null?0:declaredTolerance/100);
  if(!Number.isFinite(error)||error>allowed)reasons.push('Berekende EFL wijkt af van opgegeven EFL ('+(100*error).toFixed(2)+'%)');
  // Verify positive physical glass thickness throughout the declared clear aperture.
  for(let i=0;i<thicknessesMm.length;i++)for(let j=0;j<=32;j++){
   const y=clearApertureMm*j/64;
   const sag=r=>r===0?0:Math.sign(r)*(Math.abs(r)-Math.sqrt(r*r-y*y));
   if(Math.abs(radiiMm[i])>0&&Math.abs(radiiMm[i])<y||Math.abs(radiiMm[i+1])>0&&Math.abs(radiiMm[i+1])<y||!(thicknessesMm[i]+sag(radiiMm[i+1])-sag(radiiMm[i])>0))throw Error('Glasoppervlakken kruisen binnen vrije opening');
  }
 }catch(e){reasons.push(e.message);}}
 return {...metadata,buildable:!reasons.length,reasons,model:reasons.length?null:model};
}
function base(E){return E.parseZmx('VERS 190513\nMODE SEQ\nNAME Stock optics builder\nUNIT MM\nFLOA\nWAVM 1 0.4861 1\nWAVM 2 0.5876 1\nWAVM 3 0.6563 1\nPWAV 2\nSURF 0\n DISZ INFINITY\nSURF 1\n STOP\n DIAM 1\nSURF 2\n DISZ 0\n');}
function surface(E,r,t,material,aperture,edge,label){const s=E.newSurface();Object.assign(s,{r,t,glass:material?E.parseGlass(material):{kind:'air',name:''},cir:aperture,edg:edge,zsd:aperture,zfix:1,label,sto:false});return s;}
function orient(model,reversed){return reversed?{...model,radiiMm:[...model.radiiMm].reverse().map(r=>r===0?0:-r),thicknessesMm:[...model.thicknessesMm].reverse(),materials:[...model.materials].reverse()}:clone(model);}
function componentLens(model,E){const l=base(E);l.wl=[model.wavelengthNm];l.wtw=[1];l.ref=0;l.surfaces=[l.surfaces[0],...model.radiiMm.map((r,i)=>surface(E,r,model.thicknessesMm[i]??Math.max(1,Math.abs(model.bflMm||100)),model.materials[i]||null,model.clearApertureMm/2,model.diameterMm/2,'component')) ,l.surfaces[l.surfaces.length-1]];l.surfaces[1].sto=true;return l;}
function catalog(data,E){if(data?.manifest?.schemaVersion!=='stock-optics/1'||!Array.isArray(data.records)||data.records.length>100000)throw Error('Ongeldige onderdelenbibliotheek');const ids=new Set();const records=data.records.map(r=>{if(typeof r.id!=='string'||ids.has(r.id)||!r.specs||typeof r.sku!=='string')throw Error('Dubbele of ongeldige onderdelen');ids.add(r.id);const c=clone(r);return {...c,optics:geometry(c,E)};});return {manifest:clone(data.manifest),records,byId:new Map(records.map(r=>[r.id,r]))};}
function mergeCatalogs(inputs,E){if(!Array.isArray(inputs)||!inputs.length||inputs.some(d=>d?.manifest?.schemaVersion!=='stock-optics/1'||!Array.isArray(d.records)))throw Error('Ongeldige leveranciersbibliotheken');const suppliers=inputs.map(d=>clone(d.manifest)),dates=suppliers.map(s=>s.retrievedOn).filter(Boolean).sort(),records=inputs.flatMap(d=>d.records);return catalog({manifest:{schemaVersion:'stock-optics/1',supplier:'Multiple suppliers',source:'stock-optics/suppliers',suppliers,retrievedOn:dates[0]||null,recordCount:records.length,importedFamilyCount:suppliers.reduce((n,s)=>n+(s.importedFamilyCount||0),0),completeForDiscoveredFamilies:suppliers.every(s=>s.completeForDiscoveredFamilies),scope:'Combined supplier catalogs; see each supplier manifest for coverage'},records},E);}
function defaults(){return {version,name:'Catalogusobjectief',components:[],stopAfter:0,stopRadiusMm:5,stopFraction:.5,imageGapMm:100,autoFocus:true,wavelengthsNm:[486.1,587.6,656.3],referenceIndex:1,fieldAngleDeg:0};}
function validateProject(project,library){if(project?.version!==version||!Array.isArray(project.components)||project.components.length>32)throw Error('Ongeldig builderproject (maximaal 32 onderdelen)');if(!Number.isInteger(project.stopAfter)||project.stopAfter<0||project.stopAfter>project.components.length)throw Error('Ongeldige stoppositie');for(const [key,min,max]of [['stopRadiusMm',.01,500],['stopFraction',0,1],['imageGapMm',.01,10000],['fieldAngleDeg',0,80]])if(!Number.isFinite(project[key])||project[key]<min||project[key]>max)throw Error('Ongeldige instelling: '+key);if(typeof project.autoFocus!=='boolean'||typeof project.name!=='string'||project.name.length>200)throw Error('Ongeldige projectnaam/focus');if(!Array.isArray(project.wavelengthsNm)||project.wavelengthsNm.length<1||project.wavelengthsNm.length>10||project.wavelengthsNm.some(w=>!Number.isFinite(w)||w<200||w>2500)||!Number.isInteger(project.referenceIndex)||project.referenceIndex<0||project.referenceIndex>=project.wavelengthsNm.length)throw Error('Ongeldige golflengtes');for(const item of project.components){if(!library.byId.get(item.id)?.optics.buildable)throw Error('Onderdeel niet bouwbaar: '+item.id);if(typeof item.reversed!=='boolean'||!Number.isFinite(item.gapAfterMm)||item.gapAfterMm<.01||item.gapAfterMm>10000)throw Error('Ongeldige onderdeelafstand/oriëntatie');}return true;}
function build(project,library,E){validateProject(project,library);if(!project.components.length)throw Error('Voeg eerst een onderdeel toe');
 let lens=base(E);const surfaces=[lens.surfaces[0]],groups=[],warnings=[];lens.title=project.name;lens.wl=[...project.wavelengthsNm];lens.wtw=lens.wl.map(()=>1);lens.ref=project.referenceIndex;
 lens.fields=project.fieldAngleDeg===0?lens.fields:[0,.7,1].map(f=>({x:0,y:f*project.fieldAngleDeg,wt:1,vux:0,vlx:0,vuy:0,vly:0}));
 const addStop=t=>{const s=surface(E,0,t,null,project.stopRadiusMm,null,'Systeemiris');s.sto=true;surfaces.push(s);};
 if(project.stopAfter===0)addStop(0);
 for(let c=0;c<project.components.length;c++){
  const item=project.components[c],record=library.byId.get(item.id),m=orient(record.optics.model,item.reversed),start=surfaces.length;
  const gap=c===project.components.length-1?project.imageGapMm:item.gapAfterMm;
  for(let i=0;i<m.radiiMm.length;i++)surfaces.push(surface(E,m.radiiMm[i],m.thicknessesMm[i]??gap,m.materials[i]||null,m.clearApertureMm/2,m.diameterMm/2,record.sku+' S'+(i+1)));
  const end=surfaces.length-1;
  if(project.stopAfter===c+1){surfaces[end].t=gap*project.stopFraction;addStop(gap*(1-project.stopFraction));}
  groups.push({id:item.id,sku:record.sku,start,end,reversed:item.reversed,sourceSha256:record.sourceSha256});
  const range=String(spec(record,'Wavelength Range (nm)')||'').match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/);
  if(range&&lens.wl.some(w=>w<+range[1]||w>+range[2]))warnings.push(record.sku+': golflengte buiten opgegeven bereik');
 }
 surfaces.push(surface(E,0,0,null,null,null,'Sensor'));lens.surfaces=surfaces;
 // Reimport FLOA after assembling: the importer derives the entrance pupil from
 // the physical stop and all preceding glass. Never retain the template's pupil.
 lens=E.parseZmx(E.writeZmx(lens).text);
 let system=E.buildSystem(lens);if(system.errors.length)throw Error(system.errors.join('; '));
 let summary=E.summary(system);
 if(project.autoFocus){
  const g=groups[groups.length-1];
  // Engine BFL is measured after the last surface, which can be the iris.
  // Convert to the distance from the last GLASS vertex before moving either.
  const imageDistanceMm=summary.bfl+(project.stopAfter===project.components.length?surfaces[g.end].t:0);
  if(!(imageDistanceMm>.01&&imageDistanceMm<=10000))throw Error('Geen positief bereikbaar paraxiaal beeldvlak; wijzig onderdelen of afstanden');
  if(project.stopAfter===project.components.length){surfaces[g.end].t=imageDistanceMm*project.stopFraction;surfaces[g.end+1].t=imageDistanceMm*(1-project.stopFraction);}else surfaces[g.end].t=imageDistanceMm;
  lens.surfaces=surfaces;lens=E.parseZmx(E.writeZmx(lens).text);system=E.buildSystem(lens);summary=E.summary(system);
 }
 // Check inter-component glass separation at overlapping clear aperture, not only vertices.
 const sag=(s,y)=>s.r===0?0:Math.sign(s.r)*(Math.abs(s.r)-Math.sqrt(s.r*s.r-y*y));
 for(let i=0;i<groups.length-1;i++){const a=groups[i],b=groups[i+1],front=surfaces[b.start],rear=surfaces[a.end],gap=surfaces.slice(a.end,b.start).reduce((sum,s)=>sum+s.t,0),radius=Math.min(front.cir,rear.cir);for(let j=0;j<=32;j++){const y=radius*j/32;if(!(gap+sag(front,y)-sag(rear,y)>0))throw Error('Onderdelen overlappen binnen vrije opening: '+a.sku+' / '+b.sku);}}
 if(!Number.isFinite(summary.efl))throw Error('Geen eindige systeembrandpuntsafstand');
 const openingChecks=lens.fields.map((_,field)=>{const state=E.fieldState(system,field,system.ref);let passed=0,total=0;for(const r of [0,.25,.5,.75,.95])for(let a=0;a<(r===0?1:8);a++){total++;try{const angle=2*Math.PI*a/8;if(state&&E.tracePupil(system,state,r*Math.cos(angle),r*Math.sin(angle),{clip:true}).ok)passed++;}catch{}}return {field,passed,total,meaning:'33 pupilposities bij de referentiegolflengte; geen throughput- of dekkingsmeting'};});
 if(openingChecks.some(c=>c.passed<c.total))warnings.push('Glasopeningen blokkeren geteste pupilstralen. Het paraxiale iris-F/getal beschrijft niet de volledig doorgelaten bundel; controleer vignettering.');
 warnings.push('Nominale leveranciersdata; coatings en toleranties niet doorgerekend.','Paraxiale focus; controleer beeldkwaliteit en vignettering in de analysetabbladen.');
 const lastGlassBflMm=summary.bfl+(project.stopAfter===project.components.length?surfaces[groups[groups.length-1].end].t:0);
 return {lens,summary,lastGlassBflMm,openingChecks,groups,warnings:[...new Set(warnings)],bom:bom(project,library),catalogSource:library.manifest.source,retrievedOn:library.manifest.retrievedOn};
}
function bom(project,library){const rows=project.components.map((item,index)=>{const r=library.byId.get(item.id);return {position:index+1,sku:r.sku,supplier:r.supplier,quantity:1,reversed:item.reversed,gapAfterMm:index<project.components.length-1?item.gapAfterMm:null,productUrl:r.productUrl||r.familyUrl,price:r.price||null,availability:r.availability,sourceUrl:r.sourceUrl,sourceSha256:r.sourceSha256};});const totals={};let unknownPriceCount=0;for(const r of rows)if(r.price?.amount>0)totals[r.price.currency]=(totals[r.price.currency]||0)+r.price.amount;else unknownPriceCount++;return {rows,totals,unknownPriceCount,meaning:'Gedateerde webprijzen, geen offerte; exclusief onbekende belastingen, verzending, mechanica en montage.'};}
function projectExport(project,library){validateProject(project,library);return {version,project:clone(project),catalog:{source:library.manifest.source,retrievedOn:library.manifest.retrievedOn},components:project.components.map(c=>clone(library.byId.get(c.id)))};}
function projectImport(input,library,E){if(input?.version!==version||!input.project||!Array.isArray(input.components)||input.components.length>32)throw Error('Ongeldig projectbestand');const merged=new Map(library.records.map(r=>[r.id,r]));for(const r of input.components){const current=merged.get(r.id);if(current&&(current.sourceSha256!==r.sourceSha256||JSON.stringify(current.specs)!==JSON.stringify(r.specs)))throw Error('Catalogusversie verschilt voor '+r.sku);if(!current)merged.set(r.id,r);}
 const next=catalog({manifest:library.manifest,records:[...merged.values()]},E),project=clone(input.project);validateProject(project,next);return {project,library:next};}
return {version,number,geometry,catalog,mergeCatalogs,defaults,validateProject,build,bom,orient,projectExport,projectImport};
});
