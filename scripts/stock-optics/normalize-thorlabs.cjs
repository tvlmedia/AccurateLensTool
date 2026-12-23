'use strict';
// Convert only open supplier models using the existing sequential importer.
// The raw source cache is separate from the small browser catalog.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../..'),C=require('../../js/stock-optics/core'),E=require('../../js/optical-dna/backend').create().engine;
const input=JSON.parse(fs.readFileSync(path.join(root,'output/thorlabs-stock-source/inventory.json'),'utf8'));
const clone=v=>JSON.parse(JSON.stringify(v));
function normalizedHeaders(table){const out={};for(const [k,v]of Object.entries(table||{}))out[k.toLowerCase().replace(/[^a-z0-9#]/g,'')]=v;return out;}
function value(headers,keys){for(const k of keys)if(headers[k]!==undefined)return headers[k];return null;}
function diameterFromName(name){const m=name.match(/(?:Ø|∅)\s*(\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)\s*(mm|["″])/i);if(!m)return null;const p=m[1].split('/').map(Number),n=p.length===2?p[0]/p[1]:p[0];return n*(m[2].toLowerCase()==='mm'?1:25.4);}
function focalFromName(name){const m=name.match(/\bf\s*=\s*([+-]?\d+(?:\.\d+)?)\s*(mm|[µμu]m)/i);return m?Number(m[1])*(m[2].toLowerCase()==='mm'?1:.001):null;}
function normalize(row){
 const product=row.product,table=normalizedHeaders(row.specs),specs=clone(row.specs),issues=[];
 const name=product?.fallbackName||row.name;
 specs.Title=name;specs['Stock Number']=row.sku;
 const diameter=C.number(value(table,['diametermm','diamm','ømm']))??diameterFromName(name);
 const nominalEfl=C.number(value(table,['fmm','eflmm','focallengthmm','famm']))??focalFromName(name);
 if(diameter!==null)specs['Dia. (mm)']=String(diameter);
 if(nominalEfl!==null)specs['EFL (mm)']=String(nominalEfl);
 const range=name.match(/(?:ARC?|AR Coating|Coated)\s*:?\s*(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)\s*(nm|[µμu]m)/i);
 if(range){const factor=range[3].toLowerCase()==='nm'?1:1000;specs['Wavelength Range (nm)']=`${Number(range[1])*factor} - ${Number(range[2])*factor}`;specs.Coating=range[0];}
 else if(/uncoated/i.test(name))specs.Coating='Uncoated';
 const familyType=row.familyName+' '+name;
 specs.Type=/aspher/i.test(familyType)?'Aspheric Lens':/achrom/i.test(familyType)?'Achromatic Lens':/cylind/i.test(familyType)?'Cylinder Lens':/axicon/i.test(familyType)?'Axicon':/grin/i.test(familyType)?'Gradient Index Lens':'Lens';
 let source=clone(row.nativeSource),nativeComparison=null,clearBasis=null;
 if(source){try{
  const raw=fs.readFileSync(path.join(root,source.path));
  const text=raw[0]===255&&raw[1]===254?raw.subarray(2).toString('utf16le'):raw.toString('utf8');
  if(!/^\s*(?:VERS|MODE|NAME)\b/m.test(text))throw Error('Geen open tekstueel Zemax-voorschrift');
  const types=[...text.matchAll(/^\s*TYPE\s+(\S+)/gm)].map(m=>m[1]);
  if(types.some(t=>t!=='STANDARD'))issues.push('Voorschrift bevat andere oppervlakken dan sferisch/plano: '+[...new Set(types)].join(', '));
  const lens=E.parseZmx(text),unit={M:1,C:10,I:25.4}[lens.dim];
  if(!unit)throw Error('Onbekende lengteeenheid');
  if(lens.warnings.length)issues.push(...lens.warnings.map(String));
  if(lens.zoom?.n>1)issues.push('Meerdere configuraties in leveranciersmodel');
  const first=lens.surfaces.findIndex((s,i)=>i>0&&i<lens.surfaces.length-1&&s.glass.kind!=='air');
  let last=-1;for(let i=first;i<lens.surfaces.length-1;i++)if(lens.surfaces[i].glass.kind!=='air')last=i;
  if(first<1||last<first||last+1>=lens.surfaces.length-1)throw Error('Geen begrensde componentgeometrie');
  if([...lens.surfaces.slice(1,first),...lens.surfaces.slice(last+2,-1)].some(s=>s.cir>0||s.zfix))issues.push('Extra fysieke openingen buiten het glasblok vereisen een volledig assemblagemodel');
  const surfaces=lens.surfaces.slice(first,last+2),materials=surfaces.slice(0,-1).map(s=>s.glass.zname||E.glassLabel(s.glass));
  if(surfaces.length<2||surfaces.length>3||surfaces.slice(0,-1).some(s=>s.glass.kind==='air'))issues.push('Geen enkelvoudig element of gecementeerd doublet');
  if(surfaces.some(s=>s.k||s.a2||s.asp?.some(Boolean)||s.dec||s.pim||s.sps||s.odd||s.qbfs||s.qcon||s.ff))issues.push('Niet-sferische of niet-coaxiale componentgeometrie');
  if(surfaces.slice(0,-1).some(s=>s.glass.kind!=='cat'))issues.push('Geen exact catalogusglas voor alle media');
  const system=E.buildSystem(lens);if(system.errors.length)issues.push(...system.errors.map(String));
  const apertures=surfaces.map((s,i)=>system.ap[first+i]).filter(a=>a?.user&&a.r>0).map(a=>a.r*2*unit);
  let clear=apertures.length===surfaces.length?Math.min(...apertures):null;
  clearBasis=clear===null?null:'Expliciete cirkelopeningen in open leveranciersmodel';
  const statement=row.clearApertureStatement,percent=[...String(statement||'').matchAll(/(?:>|≥|>=)?\s*(\d+(?:\.\d+)?)\s*%/g)].map(m=>Number(m[1]));
  if(percent.length&&diameter!==null){const bound=diameter*Math.min(...percent)/100;clear=clear===null?bound:Math.min(clear,bound);clearBasis='Conservatieve grens uit familietabel: '+statement;}
  if(clear!==null){specs['CA (mm)']=String(clear);specs['Clear Aperture Basis']=clearBasis;}
  const radii=surfaces.map(s=>s.r*unit);
  radii.forEach((r,i)=>specs[`Radius R${i+1} (mm)`]=String(r));
  specs.Substrate=materials.join(' / ');
  specs['Focal Length Specification Wavelength (nm)']=String(lens.wl[lens.ref||0]);
  specs['CT (mm)']=String(surfaces.slice(0,-1).reduce((a,s)=>a+s.t*unit,0));
  if(materials.length===2){specs.Type=/achrom/i.test(familyType)?'Achromatic Lens':'Cemented Doublet';surfaces.slice(0,-1).forEach((s,i)=>specs[`CT ${i+1} (mm)`]=String(s.t*unit));}
  else if(materials.length===1){const positive=(nominalEfl||0)>0;specs.Type=radii.includes(0)?positive?'Plano-Convex Lens':'Plano-Concave Lens':radii[0]*radii[1]<0?positive?'Double-Convex Lens':'Double-Concave Lens':'Meniscus Lens';}
  if(!system.errors.length){const summary=E.summary(system);nativeComparison={eflMm:summary.efl*unit,bflMm:summary.bfl*unit,wavelengthNm:lens.wl[lens.ref||0],meaning:'Same engine, original supplier model; used for conversion verification'};}
 }catch(e){issues.push('Leveranciersvoorschrift kon niet volledig worden ingelezen');specs['Import diagnostic']=e.message;}}
 else issues.push('Geen open Zemax-voorschrift beschikbaar in de productdownloads');
 if(/\bmounted\b|\bmount\b|threaded|Cage-Mounted/i.test(name))issues.push('Gemonteerde variant: behuizing niet opgenomen in componentmodel');
 if(product?.discontinuedDateTL||/obsolete|discontinued/i.test(product?.itemStatusTL||''))issues.push('Leverancier vermeldt dit artikel als uit productie');
 if(!product)issues.push('Actuele publieke productmetadata ontbreekt');
 const price=product?.price?.actual;
 const indicator=product?.defaultAvailabilityTL?.match(/(?:^|;)EUR:([^;]*)/)?.[1];
 const availabilityText={Today:'Leveranciersindicatie: vandaag beschikbaar', 'In Stock Overseas':'Leveranciersindicatie: voorraad in andere regio',None:'Geen levertijd bevestigd'}[indicator]||'Leverstatus niet bevestigd';
 const availability=product?{text:availabilityText,status:product.itemStatusTL||'unknown',indicator,checkedOn:product.metadataRetrievedOn,source:'https://www.thorlabs.com/item/'+row.sku.toLowerCase()}:{text:'Not verified',checkedOn:row.sourceRetrievedOn};
 return {id:row.id,supplier:'Thorlabs',sku:row.sku,name,familyId:row.familyId,familyUrl:row.familyUrl,
  productUrl:'https://www.thorlabs.com/item/'+row.sku.toLowerCase(),
  sourceUrl:source?.url||row.sourceUrl,sourceSha256:source?.sha256||row.sourceSha256,sourceRetrievedOn:source?.retrievedOn||row.sourceRetrievedOn,
  additionalSources:[{url:row.familyUrl,sha256:row.sourceSha256,retrievedOn:row.sourceRetrievedOn}],
  specs,opticalDataKind:'open-supplier-zmx',opticalImportIssues:[...new Set(issues)],nativeComparison,
  price:price?.amount>0?{amount:price.amount,currency:price.currency.code,checkedOn:product.metadataRetrievedOn,quantity:1,source:availability.source,status:'listed-not-a-quote'}:null,availability};
}
const records=input.records.map(normalize),dates=records.map(r=>r.sourceRetrievedOn).filter(Boolean).sort();
const manifest={...input.manifest,retrievedOn:dates[0]||null,latestRetrievedOn:dates.at(-1)||null,
 generatedOn:new Date().toISOString().slice(0,10),normalizer:'normalize-thorlabs/1',
 opticalData:'Open public supplier ZMX models converted to fixed spherical component geometry. Unsupported, missing, mounted and discontinued models remain catalog-only. Explicit model openings capped by family clear-aperture statements when available.'};
const data={manifest,records},lib=C.catalog(data,E);manifest.buildableCount=lib.records.filter(r=>r.optics.buildable).length;
const result=path.join(root,'data/stock-optics');fs.mkdirSync(result,{recursive:true});fs.writeFileSync(path.join(result,'thorlabs.json'),JSON.stringify(data));fs.writeFileSync(path.join(result,'thorlabs-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({records:records.length,buildable:manifest.buildableCount,families:manifest.importedFamilyCount,openModels:manifest.openZmxCount,failures:manifest.failures.length},null,2));
