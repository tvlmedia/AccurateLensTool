/* Isolated detector accumulation using existing bokeh-core.trace, never a second tracer. */
'use strict';
const C=require('./context'),A=require('./adapters'),D=require('./data'),Map=require('./response-map'),Q=require('./quality');
const tick=()=>new Promise(r=>setImmediate(r));
async function capture(context,options={},hooks={}){
 const r=C.privateRuntime(context),before=r.telemetry.bokehAttempts||0,start=performance.now();let workAccepted=0,workRejected=0;
 const failed=(status,flag)=>({value:null,quality:Q.quality(status,[flag]),sampling:{executedNewRayAttempts:(r.telemetry.bokehAttempts||0)-before,acceptedWork:workAccepted,rejectedWork:workRejected},elapsedMs:performance.now()-start});
 try{
  const allowed=['field','rays','width','height','method','boundsMm','pilotAttempts','margin','minSpanMm','maxPasses','maxRayAttempts','maxRasterBytes','retain'];for(const k of Object.keys(options))if(!allowed.includes(k))throw Error('Unknown response capture option '+k);
  if(r.failure)return failed(r.failure.status,r.failure.reason);
  const n=options.rays??r.config.sampling.rays,W=options.width??128,H=options.height??W,method=options.method??'nearest',retain=options.retain??true;
  if(!Number.isInteger(n)||n<16||n>1048576||typeof retain!=='boolean'||!['nearest','bilinear'].includes(method))throw Error('Invalid capture budget/retention/kernel');
  const fixed=options.boundsMm!==undefined,pilot=fixed?0:(options.pilotAttempts??Math.min(4096,n)),passes=options.maxPasses??1,max=options.maxRayAttempts??pilot+n*passes,memory=options.maxRasterBytes??64*1024*1024;
  if(!Number.isInteger(passes)||passes<1||passes>3||!Number.isInteger(pilot)||!fixed&&(pilot<16||pilot>1048576)||!Number.isSafeInteger(max)||max<pilot+n||!Number.isSafeInteger(memory)||memory<0)throw Error('Invalid bounds/work/memory policy');
  Map.grid(fixed?options.boundsMm:[0,0,1,1],W,H);
  // Two Float64 detectors, returned arrays and transient summaries. Whole-process RSS is separate.
  if(W*H*64>memory)return failed('calculation_failed','response_raster_memory_limit');
  const index=C.fieldIndex(context,options.field),src=A.sourceState(r,index,r.config.bokeh.sourceDistanceMm),field=r.config.fields[index],physical={prescriptionHash:context.prescriptionHash,focus:r.config.focus,source:src.source,sensorPlanePositionMm:r.sensorPlaneMm,field,sensor:r.config.sensor,physicalStopDiameterMm:r.stopDiameterMm,wavelengthNm:r.config.referenceWavelengthNm,transmission:r.config.transmission,absorption:r.config.absorption};
  const weighting={model:'relative-emitter-contribution/1.0.0',formula:'source.intensity × scalar transmission / proposal solid-angle PDF',samplingPDF:'existing 95% lens cone + 5% forward hemisphere mixture; inverse-PDF correction',transmission:r.config.transmission,absorption:r.config.absorption,sourceDiameterConvention:'uniform emitter disk; total per-emitter intensity held constant',calibratedRadiometry:false,units:'relative supported contribution; divide raw sums by attempted rays for per-emitter estimator; not geometric ray count or calibrated sensor irradiance'};
  let extrema=null,tracingMs=0,accumulationMs=0,boundsEstimationMs=0,pilotTracingMs=0,totalSummaryMs=0;
  async function pass(count,accumulator){const stats={attempted:0,accepted:0,rejected:0,physicalClip:{},miss:0,tir:0,other:0};for(let start=0;start<count;start+=r.config.sampling.batchSize){A.stop(hooks.signal);for(let i=start;i<Math.min(count,start+r.config.sampling.batchSize);i++){
    let t=performance.now();const hit=r.bokeh.trace(r.engine,src.P,src.c,src.source,i);tracingMs+=performance.now()-t;const v=hit.r;stats.attempted++;r.telemetry.bokehAttempts++;
    if(!v.ok){stats.rejected++;workRejected++;r.telemetry.rejectedRays=(r.telemetry.rejectedRays||0)+1;if(v.why==='clip')stats.physicalClip[v.k]=(stats.physicalClip[v.k]||0)+1;else if(v.why==='miss'||v.why==='tir')stats[v.why]++;else stats.other++;continue;}
    stats.accepted++;workAccepted++;r.telemetry.acceptedRays=(r.telemetry.acceptedRays||0)+1;const x=v.x*r.unit,y=v.y*r.unit,w=hit.weight;if(![x,y,w].every(Number.isFinite)||w<0)throw Error('Unsupported or invalid ray contribution');
    extrema=extrema?[Math.min(extrema[0],x),Math.min(extrema[1],y),Math.max(extrema[2],x),Math.max(extrema[3],y)]:[x,y,x,y];
    if(accumulator){t=performance.now();Map.add(accumulator,x,y,w);accumulationMs+=performance.now()-t;}
   }hooks.onProgress?.({stage:accumulator?'response-map':'response-bounds-pilot',attempted:stats.attempted,total:count,executedNewRayAttempts:r.telemetry.bokehAttempts-before});await tick();}return stats;}
  let bounds=fixed?options.boundsMm.slice():null,pilotStats=null;
  if(!fixed){pilotStats=await pass(pilot,null);pilotTracingMs=tracingMs;if(!extrema)return failed('insufficient_sampling','pilot_no_accepted_rays_not_proof_of_unreachable_field');const bt=performance.now();bounds=Map.paddedBounds(extrema,options);boundsEstimationMs+=performance.now()-bt;}
  const history=[];let answer;
  for(let p=0;p<passes;p++){
   if(r.telemetry.bokehAttempts-before+n>max)break;
   const acc=Map.create(bounds,W,H,{method,sensor:r.config.sensor}),stats=await pass(n,acc),t=performance.now();answer=Map.finish(acc,{retain,attempted:n,weighting});const summaryMs=performance.now()-t;totalSummaryMs+=summaryMs;
   history.push({pass:p+1,boundsMm:bounds.slice(),attempted:n,accepted:stats.accepted,numericallyOutside:answer.sampling.numericallyOutside,truncatedContribution:answer.energy.outsideNumerical});
   answer={...answer,physicalConfiguration:physical,physicalConfigurationHash:D.hash(physical),contextConfigurationHash:context.configurationHash,prescriptionHash:context.prescriptionHash,engineIdentity:context.identity,weighting,sourceAiming:src.sourceAiming,physicalRejections:stats,sampling:{...answer.sampling,method:r.config.sampling.method,seed:r.config.sampling.seed,pilotAttempts:pilot,executedNewRayAttempts:r.telemetry.bokehAttempts-before,acceptedWork:workAccepted,rejectedWork:workRejected,requestedMaximumRayAttempts:max},boundsPolicy:{kind:fixed?'fixed':'deterministic-pilot-with-optional-bounded-replay',pilot:pilotStats,history:history.slice(),maximumPasses:passes,margin:options.margin??.1,minSpanMm:options.minSpanMm??.01},runtime:{tracingMs,pilotTracingMs,boundsEstimationMs,accumulationMs,summaryMs:totalSummaryMs,elapsedMs:performance.now()-start,rasterMemoryAllowanceBytes:W*H*64,allocatedTypedRasterBytes:W*H*16,memoryLimitScope:'raster allocation allowance only; not a hard cap on engine/runtime/serialization RSS'}};
   if(fixed||answer.sampling.numericallyOutside===0)break;
   const bt=performance.now();bounds=Map.paddedBounds(extrema,options);boundsEstimationMs+=performance.now()-bt;
  }
  if(!answer)return failed('calculation_failed','no_response_pass_within_explicit_budget');
  const check=Map.validate(answer);if(!check.valid)throw Error(check.errors.join('; '));
  const flags=answer.optical.quality.flags.slice();if(answer.sampling.accepted<r.config.sampling.minAccepted)flags.push('low_transmitted_count');
  answer.quality=Q.quality(!answer.optical.totalContribution||answer.sampling.accepted<r.config.sampling.minAccepted?'insufficient_sampling':'unconverged',flags);
  answer.physicalReachability={status:'not_certified',reason:'Finite rejection or failed numerical aiming does not establish a physically unreachable field'};
  return {value:answer,quality:answer.quality,sampling:answer.sampling,elapsedMs:performance.now()-start};
 }catch(e){return failed(e.state||(/weight|contribution|Missing absorption data|Unsupported.*transmission/i.test(e.message)?'unsupported':'calculation_failed'),e.message);}
}
function qualification(previous,current,criteria){
 // No universal descriptor threshold. Caller declares the physical error budget.
 const required=['energyRelative','centroidMm','covarianceMm2','aspectAbsolute','orientationDeg','encircledEnergy','mapTotalVariation','minimumEffectiveSamples','comparisonWidth','rasterCentroidMm','rasterCovarianceMm2'];
 if(!criteria||required.some(k=>!Number.isFinite(criteria[k])||criteria[k]<0)||!Number.isInteger(criteria.comparisonWidth)||criteria.comparisonWidth<2)throw Error('Explicit finite convergence criteria required');
 const a=previous,b=current,checks={},flags=[];
 if(a.physicalConfigurationHash!==b.physicalConfigurationHash)throw Error('Different physical conditions cannot qualify sampling convergence');
 if(a.sampling.attempted>=b.sampling.attempted||a.sampling.seed!==b.sampling.seed)throw Error('Qualification requires deterministic increasing-budget same-seed refinement; independent seeds are a separate uncertainty study');
 if(a.optical.values===null||b.optical.values===null)throw Error('Retained maps required for convergence qualification');
 if(criteria.comparisonWidth<Math.max(b.optical.width,b.optical.height))throw Error('A coarse comparison cannot qualify a finer response map');
 const am=a.optical.directMoments,bm=b.optical.directMoments,rm=b.optical.rasterMoments;
 const maxDiff=(x,y)=>Math.max(...x.flat().map((v,i)=>Math.abs(v-y.flat()[i])));
 checks.energyRelative=Math.abs(a.energy.acceptedOptical/a.sampling.attempted-b.energy.acceptedOptical/b.sampling.attempted)/Math.max(b.energy.acceptedOptical/b.sampling.attempted,Number.MIN_VALUE);
 checks.centroidMm=am&&bm?maxDiff(am.centroidMm,bm.centroidMm):null;
 checks.covarianceMm2=am&&bm?maxDiff(am.covarianceMm2,bm.covarianceMm2):null;
 checks.aspectAbsolute=am?.aspectRatio!==null&&bm?.aspectRatio!==null&&am&&bm?Math.abs(am.aspectRatio-bm.aspectRatio):null;
 const orientationUndefined=!!am&&!!bm&&!am.orientation.defined&&!bm.orientation.defined;
 checks.orientationDeg=am?.orientation.defined&&bm?.orientation.defined?Math.min(Math.abs(am.orientation.angleDeg-bm.orientation.angleDeg)%180,180-Math.abs(am.orientation.angleDeg-bm.orientation.angleDeg)%180):null;
 const bounds=[Math.min(a.optical.boundsMm[0],b.optical.boundsMm[0]),Math.min(a.optical.boundsMm[1],b.optical.boundsMm[1]),Math.max(a.optical.boundsMm[2],b.optical.boundsMm[2]),Math.max(a.optical.boundsMm[3],b.optical.boundsMm[3])];
 checks.mapTotalVariation=Map.compare(a.optical,b.optical,{boundsMm:bounds,width:criteria.comparisonWidth}).totalVariation;
 if(bm){const radii=Array.from({length:41},(_,i)=>bm.equivalentMomentDiameterMm*i/40),ea=Map.encircled(a.optical,radii,bm.centroidMm),eb=Map.encircled(b.optical,radii,bm.centroidMm);checks.encircledEnergy=ea.fractions&&eb.fractions?maxDiff(ea.fractions,eb.fractions):null;}else checks.encircledEnergy=null;
 checks.rasterCentroidMm=bm&&rm?maxDiff(bm.centroidMm,rm.centroidMm):null;checks.rasterCovarianceMm2=bm&&rm?maxDiff(bm.covarianceMm2,rm.covarianceMm2):null;
 for(const key of Object.keys(checks))if(!(key==='orientationDeg'&&orientationUndefined)&&(checks[key]===null||checks[key]>criteria[key]))flags.push(key+'_tolerance_not_met');
 if(a.sampling.numericallyOutside||b.sampling.numericallyOutside)flags.push('numerical_truncation');
 if(b.sampling.effectiveOpticalSamples<criteria.minimumEffectiveSamples)flags.push('low_effective_sample_count');
 if(!a.optical.conservation.passed||!b.optical.conservation.passed)flags.push('energy_conservation_failed');
 const passed=flags.length===0,evidence={passed,criteria:{...criteria},checks,orientationState:orientationUndefined?'undefined_on_both_maps':checks.orientationDeg===null?'undefined_on_one_or_both_maps':'axial_angle_compared_modulo_180',previousAttempts:a.sampling.attempted,currentAttempts:b.sampling.attempted,previousHash:D.hash(a.optical),scope:'optical map at declared native-or-finer comparison scale; not qualification of future contours/intensity peaks/physical Helios'};
 const out=D.clone(b);out.optical.convergence=evidence;out.optical.quality=Q.quality(passed?'valid':'unconverged',flags);out.quality=out.optical.quality;
 // Sensor map has its own support/moments and is NOT qualified by optical evidence.
 return out;
}
function attach(profile,responses){
 const Maker=require('../optical-dna-maker/profile'),check=Maker.validate(profile);if(!check.valid||profile.schemaVersion!=='2.0.0')throw Error('Valid scientific schema 2 profile required');
 if(!Array.isArray(responses)||responses.length>100)throw Error('Explicit bounded response retention list required');
 const allowed=new Set([profile.prescriptionHash,...profile.contexts.map(c=>c.evaluationSnapshot?.hash)]);
 for(const r of responses){const c=Map.validate(r);if(!c.valid||!allowed.has(r.prescriptionHash))throw Error('Invalid response or unrelated evaluation prescription');}
 return Maker.seal({...profile,extensions:{...profile.extensions,responseMaps:{version:Map.version,responses:D.clone(responses),workAccounting:'Separately executed diagnostic captures, not scheduled Profile Maker measurements. Each response records its complete pilot/replay work; legacy schedule counters are unchanged.'}}});
}
function validateExtension(profile){const ext=profile.extensions?.responseMaps;if(!ext)return true;if(ext.version!==Map.version||!Array.isArray(ext.responses)||ext.responses.length>100||typeof ext.workAccounting!=='string')throw Error('Invalid response-map profile extension');const allowed=new Set([profile.prescriptionHash,...profile.contexts.map(c=>c.evaluationSnapshot?.hash)]);for(const r of ext.responses){const c=Map.validate(r);if(!c.valid||!allowed.has(r.prescriptionHash))throw Error('Invalid retained response-map provenance or data');}return true;}
function serialize(response){const check=Map.validate(response);if(!check.valid)throw Error(check.errors.join('; '));return D.canonical(require('../optical-dna-maker/storage').pack({schemaVersion:'2.0.0',kind:'bokeh-response-map',response}));}
function deserialize(text){if(typeof text!=='string'||text.length>128*1024*1024)throw Error('Oversized response envelope');const v=require('../optical-dna-maker/storage').unpack(JSON.parse(text));if(v.kind!=='bokeh-response-map'||v.schemaVersion!=='2.0.0'||Object.keys(v).sort().join(',')!=='kind,response,schemaVersion')throw Error('Invalid response envelope');const c=Map.validate(v.response);if(!c.valid)throw Error(c.errors.join('; '));return D.freeze(v.response);}
module.exports={capture,qualification,serialize,deserialize,attach,validateExtension};
