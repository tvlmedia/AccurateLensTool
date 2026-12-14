'use strict';
const D=require('../optical-dna/data'),Model=require('../optical-dna-dashboard/model'),C=require('../optical-dna-comparator'),Contracts=require('./contracts');
const get=(o,p)=>p?p.split('.').reduce((v,k)=>v?.[k],o):o;
function profileMetadata(profile){return {...C.identity(profile),recipeSnapshot:D.clone(profile.recipeSnapshot||null),sensor:D.clone(profile.recipeSnapshot?.sensor||profile.measurements[0]?.conditions?.sensor||null)};}
function sourceData(r,component,shape,domain){
 if(shape==='scalar'){const data={value:Number.isFinite(get(r.value,component))?get(r.value,component):null},m=component.match(/^(sagittal|tangential)\.(\d+)$/);if(m&&r.value?.frequenciesLpMm)data.coordinate={domain:'spatial-frequency-lp-mm',value:r.value.frequenciesLpMm[+m[2]]};return data;}
 if(shape==='curve'){
  const c=C.valueCurves(r.value).find(c=>c.path===component);if(!c)throw Error('No recorded curve component '+component);
  const d=(c.coordinate==='lp/mm'?'spatial-frequency-lp-mm':c.coordinate==='radius mm'?'radius-mm':c.coordinate.startsWith('wavelength')?'wavelength-nm':component.startsWith('circular')?'circular-rho':component.startsWith('elliptical')?'elliptical-rho':'projected-normalized-coordinate');if(domain&&domain!==d)throw Error('Recorded curve coordinate domain cannot be relabeled');
  return {curve:{domain:d,x:D.clone(c.x),y:D.clone(c.y),envelope:null},recordedCoordinate:c.coordinate};
 }
 if(shape==='distribution'){
  let edges,mass,outsideFraction;
  if(component.endsWith('integratedFractions')){const k=component.split('.')[0];edges=r.value?.[k]?.rhoEdges;mass=r.value?.[k]?.integratedFractions;outsideFraction=r.value?.[k]?.outsideFraction??null;}
  else{const v=get(r.value,component);edges=v?.coordinateEdges;mass=v?.integratedFractions||v?.fractions;outsideFraction=v?.outsideFraction??null;}
  if(!edges||!mass)throw Error('Recorded integrated-mass bins unavailable');const recordedDomain=component.startsWith('circular')?'circular-rho':component.startsWith('elliptical')?'elliptical-rho':'projected-normalized-coordinate';if(domain&&domain!==recordedDomain)throw Error('Recorded distribution domain cannot be relabeled');
  return {distribution:{domain:domain||(component.startsWith('circular')?'circular-rho':component.startsWith('elliptical')?'elliptical-rho':'projected-normalized-coordinate'),edges:D.clone(edges),mass:D.clone(mass)},outsideFraction,originalCapturedSum:mass.reduce((a,b)=>a+b,0)};
 }
 throw Error('Unsupported source data shape');
}
function capture(profile,recordId,{component='',shape='scalar',domain=null}={}){
 const idx=profile.records?profile:Model.index(profile),r=idx.byId.get(String(recordId));if(!r)throw Error('Selected reference record absent');const c=Contracts.contract(r.metricId,component,shape),data=sourceData(r,component,shape,domain),comparison=(r.convergence?.comparisons||[]).at(-1),path='value'+(component?'.'+component.replace(/\.(\d+)/g,'[$1]'):'');
 const empirical=shape==='scalar'?comparison?.components?.find(x=>x.path===path)?.absoluteDifference??null:comparison?.maxAbsoluteDifference??null;
 const sourceRecord={...C.summarizeCondition(r),units:r.units,conditions:D.clone(r.conditions),request:D.clone(r.request),method:r.method,level:r.level,scientific:{definitionVersion:r.scientific.definitionVersion||idx.profile.metricDefinitions[r.metricId]},value:shape==='scalar'?data.value:1,planned:!!r.planned};
 const body={sourceProfileKey:idx.profile.profileHash||idx.profile.profileId,sourcePrescriptionHash:idx.profile.prescriptionHash,recordId:r.id,measurementHash:r.scientific.measurementHash||null,metricId:r.metricId,definitionVersion:r.scientific.definitionVersion||idx.profile.metricDefinitions[r.metricId]||null,component,shape,units:c.units||'unsupported',data,sourceRecord,quality:D.clone(r.quality),uncertainty:{empiricalBudgetChange:empirical,comparison:C.evidenceSummary(r.convergence),interpretation:'Observed refinement changes, not a population confidence interval or solver tolerance'},normalization:shape==='distribution'?'unit-captured-mass':c.registryNormalization||'unclassified',contractStatus:c.status==='supported'&&(r.scientific.definitionVersion||idx.profile.metricDefinitions[r.metricId])!==c.definitionVersion?'incompatible':c.status,contractReason:c.reason||null};return {...body,capsuleId:D.hash(body)};
}
function record(capsule){return {...capsule.sourceRecord,metricId:capsule.metricId,quality:capsule.quality,scientific:{definitionVersion:capsule.definitionVersion},value:capsule.shape==='scalar'?capsule.data.value:1};}
function asProfile(meta){return {...meta,measurements:[{conditions:{sensor:meta.sensor}}],recipeSnapshot:meta.recipeSnapshot||null};}
function compatible(a,b,am,bm,{protocol='A',coordinates='normalized-sensor'}={}){
 const pa=asProfile(am),pb=asProfile(bm),global=C.compatibility(pa,pb),configuration=C.config({protocol,coordinates}),ar=record(a),br=record(b),evidence=C.protocolEvidence(pa,pb,configuration),cp=C.pairCompatibility(pa,pb,ar,br,configuration,evidence,global);
 const reasons=[...cp.reasons];if(a.metricId!==b.metricId||a.component!==b.component||a.shape!==b.shape)reasons.push('Metric/component/shape differ');if(a.units!==b.units||a.normalization!==b.normalization)reasons.push('Target component units or normalization differ');if(coordinates==='normalized-sensor'&&D.canonical(ar.normalizedSensor??null)!==D.canonical(br.normalizedSensor??null))reasons.push('Normalized sensor field differs');if(coordinates==='physical-sensor'&&D.canonical(ar.sensorMm??null)!==D.canonical(br.sensorMm??null))reasons.push('Physical sensor field differs');if(ar.defocus!==br.defocus)reasons.push('Foreground/background branches differ');return {status:reasons.length?'incompatible':cp.status,reasons,limitations:cp.limitations,sourceEligibility:[a.quality.status,b.quality.status]};
}
function capsuleStatus(c){
 if(!c)return 'missing_reference_data';if(c.contractStatus==='incompatible')return 'incompatible_target';if(c.contractStatus!=='supported')return 'unsupported_target';const s=c.quality.status;if(s==='unconverged')return 'unconverged_reference';if(s==='insufficient_sampling')return 'insufficiently_sampled_reference';if(s==='unsupported'||/invalid|failed/.test(s))return 'unsupported_target';if(s!=='valid')return 'missing_reference_data';if(c.shape==='scalar'&&c.data.value===null)return 'provisional_target';return 'qualified_reference_derived';
}
module.exports={capture,profileMetadata,compatible,capsuleStatus,sourceData,record,asProfile,get};
