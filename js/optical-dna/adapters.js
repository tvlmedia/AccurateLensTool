'use strict';
const D=require('./data'),C=require('./context'),Fields=require('./fields'),M=require('./moments'),Q=require('./quality'),Aim=require('./aiming'),Sampling=require('./sampling');
class Stopped extends Error{constructor(){super('Evaluation cancelled');this.state='cancelled';}}
const stop=signal=>{if(signal?.aborted)throw new Stopped();};
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function request(context,opts={}){
 const allowed=['field','rays','pupilGrid','psfMaxN','convergence','mtfOwnReference','psfPupilGrid','psfPitchScale','psfPaddingFactor','psfMinN','character'];for(const k of Object.keys(opts))if(!allowed.includes(k))throw Error('Unknown measurement option '+k);
 if(opts.mtfOwnReference!==undefined&&typeof opts.mtfOwnReference!=='boolean')throw Error('Invalid MTF reference flag');for(const k of ['psfPupilGrid','psfMinN'])if(opts[k]!==undefined&&(!Number.isInteger(opts[k])||opts[k]<(k==='psfMinN'?128:8)||opts[k]>(k==='psfMinN'?2048:512)))throw Error('Invalid '+k);if(opts.psfMinN!==undefined&&(opts.psfMinN&(opts.psfMinN-1)))throw Error('PSF minN must be power of two');if(opts.psfPitchScale!==undefined&&(!Number.isFinite(opts.psfPitchScale)||opts.psfPitchScale<.1||opts.psfPitchScale>4))throw Error('Invalid pitch scale');if(opts.psfPaddingFactor!==undefined&&![1,2,4,8].includes(opts.psfPaddingFactor))throw Error('Invalid padding factor');
 if(opts.character!==undefined)require('./character').options(opts.character);
 const c=context.configuration,s={...c.sampling,...Object.fromEntries(['rays','pupilGrid','psfMaxN'].filter(k=>opts[k]!==undefined).map(k=>[k,opts[k]]))};
 for(const [k,min,max]of [['rays',16,1048576],['pupilGrid',8,256],['psfMaxN',128,2048]])if(!Number.isInteger(s[k])||s[k]<min||s[k]>max)throw Error('Invalid requested '+k);
 if((s.psfMaxN&(s.psfMaxN-1))!==0)throw Error('Invalid FFT limit');return {fieldIndex:C.fieldIndex(context,opts.field),sampling:s};
}
function radial(r,index,S=r.system){const f=r.config.fields[index],x=f.sensorMm[0],y=f.sensorMm[1];if(x!==0&&!r.axisymmetric)throw Object.assign(Error('Arbitrary-field MTF/aberration axes unsupported for asymmetric apertures'),{state:'unsupported'});return r.engine.withFields(S,[{x:0,y:Math.hypot(x,y)/r.unit,wt:1,vux:0,vlx:0,vuy:0,vly:0}],'RI');}
function centerSystem(r){return r.engine.withFields(r.system,[{x:0,y:0,wt:1,vux:0,vlx:0,vuy:0,vly:0}],'RI');}
function result(value,status='valid',flags=[],sampling={}){return {value,quality:Q.quality(status,flags),sampling,warnings:[]};}
function firstOrder(r,id){const E=r.engine,S=r.system,b=r.base,u=r.unit,stop=b.ap[b.stop],height=Math.abs(S.par.marg.y[S.stop]);const map={
 'efl':b.par.efl*u,'f_number.nominal':r.nominalFNumber,'f_number.actual':r.actualFNumber,'f_number.working':stop?.r>0?S.par.workFno*height/stop.r:null,
 'entrance_pupil.diameter':b.par.epd*u,'entrance_pupil.position':b.par.enp*u,'exit_pupil.diameter':b.par.xpd*u,'exit_pupil.position':b.par.exp*u,'bfl':b.par.bfl*u,'track_length':r.sensorPlaneMm,'magnification':S.par.mag,'numerical_aperture':S.par.na};
 const suffix=id.slice('first_order.'.length);if(suffix==='field_of_view'){const angle=d=>2*Math.atan(d/(2*Math.abs(b.par.efl*u)))*180/Math.PI;return result({horizontal:angle(r.config.sensor.width),vertical:angle(r.config.sensor.height),diagonal:angle(Math.hypot(r.config.sensor.width,r.config.sensor.height)),model:'rectilinear infinity approximation'});}
 if(map[suffix]===null)return result(null,'unsupported',['Physical stop-equivalent unavailable']);return result(map[suffix]);
}
function mtf(r,index,grid,center=false,ownRef=false){
 const key='mtf:'+index+':'+grid+':'+center+':'+ownRef;if(r.cache.has(key))return r.cache.get(key);
 const S=center?centerSystem(r):radial(r,index),field=r.engine.fieldState(S,0,S.ref);if(!field||!r.engine.tracePupil(S,field,0,0,{clip:true}).ok)throw Error('MTF reference chief failed/clipped');r.telemetry.mtfCalls++;
 const v=r.engine.mtf(S,0,{freqs:[5,10,20,40,80],nrd:grid,ownRef,diagnostics:true});if(!v.ok)throw Error('MTF calculation failed');const data={numericalDiagnostics:v.diagnostics,frequenciesLpMm:v.freqs,sagittal:v.sag,tangential:v.tan,method:'complex-pupil autocorrelation; wavelength OTF sum; unit-amplitude physical pupil',fieldFrame:'axisymmetric radial equivalent mapped to +Y'};r.cache.set(key,data);return data;
}
function omega(r,index){const key='omega:'+index;if(r.cache.has(key))return r.cache.get(key);const st=index===-1?r.engine.fieldState(centerSystem(r),0,r.system.ref):r.engine.fieldState(r.system,index,r.system.ref),S=index===-1?centerSystem(r):r.system;if(!st)throw Error('Illumination chief aiming failed; cannot infer no light');const value=r.engine.beamOmega(S,st);if(!Number.isFinite(value)||value<0)throw Error('Invalid projected solid angle');r.cache.set(key,value);return value;}
function sourceState(r,index,distance){
 const key='source:'+index+':'+distance;if(r.cache.has(key))return r.cache.get(key);const lens=D.clone(r.effectiveLens);lens.surfaces[0].t=distance/r.unit;lens.fieldType='RI';lens.fields=r.config.fields.map(f=>({x:f.sensorMm[0]/r.unit,y:f.sensorMm[1]/r.unit,wt:1,vux:0,vlx:0,vuy:0,vly:0}));const single=C.withWavelengths(lens,[r.config.referenceWavelengthNm],[1],r.config.referenceWavelengthNm),S=r.build(single),st=Aim.source(r.engine,S,index,{axisymmetric:r.axisymmetric,unit:r.unit});if(!st.start)throw Object.assign(Error('Source aiming unresolved: '+st.diagnostics.classification),{sampling:{attempted:0,accepted:0,sourceAiming:st.diagnostics}});const source={id:index,x:st.start[0]*r.unit,y:st.start[1]*r.unit,distance,diameter:r.config.bokeh.sourceDiameterMm,intensity:r.config.bokeh.intensity};
 const c={width:16,height:16,samples:r.config.sampling.rays,workers:1,seed:r.config.sampling.seed,sensor:r.config.sensor,focusDistance:r.config.focus.distanceMm,focusMode:'current',sensorOffset:0,wavelength:r.config.referenceWavelengthNm,fNumber:null,transmission:r.config.transmission,absorb:r.config.absorption,selected:0,sources:[source],zoom:0},P=r.bokeh.prepare(r.engine,single,c);
 const data={P,c,source,sourceFieldAngleDeg:Math.acos(Math.min(1,Math.abs(st.start[5])))*180/Math.PI,chiefSensorMm:[st.img.x*r.unit,st.img.y*r.unit],sourceAiming:st.diagnostics,chiefClipped:!st.diagnostics.physicalChief.accepted};r.cache.set(key,data);return data;
}
async function rays(r,index,n,{signal,onProgress},family){
 const distance=family==='bokeh'?r.config.bokeh.sourceDistanceMm:r.config.objectDistanceMm,key=family+':'+index+':'+n;if(r.cache.has(key)){r.telemetry.rayCacheHits=(r.telemetry.rayCacheHits||0)+1;return r.cache.get(key);}
 const src=sourceState(r,index,distance),stats={attempted:0,accepted:0,inside:0,rejected:0,clip:{},miss:0,tir:0,other:0},a=M.accumulator(),all=M.accumulator();let allPower=0,allPowerSquared=0,sensorPowerSquared=0;
 const cancellation=()=>{if(signal?.aborted)throw Object.assign(new Stopped(),{sampling:{method:r.config.sampling.method,seed:r.config.sampling.seed,requested:n,attempted:stats.attempted,accepted:stats.accepted,inSensor:stats.inside}});};
 for(let start=0;start<n;start+=r.config.sampling.batchSize){cancellation();const end=Math.min(n,start+r.config.sampling.batchSize);
  for(let i=start;i<end;i++){const hit=r.bokeh.trace(r.engine,src.P,src.c,src.source,i),v=hit.r;stats.attempted++;r.telemetry[family==='bokeh'?'bokehAttempts':'pupilAttempts']++;
   if(!v.ok){stats.rejected++;r.telemetry.rejectedRays=(r.telemetry.rejectedRays||0)+1;if(v.why==='clip')stats.clip[v.k]=(stats.clip[v.k]||0)+1;else if(v.why==='miss'||v.why==='tir')stats[v.why]++;else stats.other++;continue;}
   stats.accepted++;r.telemetry.acceptedRays=(r.telemetry.acceptedRays||0)+1;const x=v.x*r.unit,y=v.y*r.unit,w=hit.weight;if(![x,y,w].every(Number.isFinite)||w<0)throw Error('Invalid ray position/weight');allPower+=w;allPowerSquared+=w*w;if(!Number.isFinite(allPowerSquared))throw Error('Sampling weight variance overflow');M.add(all,x,y,w);
   if(Math.abs(x)>r.config.sensor.width/2||Math.abs(y)>r.config.sensor.height/2)continue;stats.inside++;sensorPowerSquared+=w*w;M.add(a,x,y,w);
  }
  onProgress?.({stage:family,attempted:stats.attempted,accepted:stats.accepted,total:n,totals:{...r.telemetry},field:r.config.fields[index].id});await tick();
 }
 cancellation();const data={sourceAiming:src.sourceAiming,samplingDiagnostics:Sampling.diagnostics(n,stats,allPower,allPowerSquared,a.weight,sensorPowerSquared),stats,opticalMoments:M.finish(all,{orientationGap:r.config.orientationGap}),moments:M.finish(a,{orientationGap:r.config.orientationGap}),energy:a.weight/n,transmittedEnergy:allPower/n,source:src.source,sourceFieldAngleDeg:src.sourceFieldAngleDeg,chiefSensorMm:src.chiefSensorMm,chiefClipped:src.chiefClipped};r.cache.set(key,data);return data;
}
function sampledStatus(def,r,stats){
 const flags=[];let status=def.samplingRequirements.convergenceRequired?'unconverged':'valid';if(status==='unconverged')flags.push('convergence_not_checked');
 if(stats&&def.samplingRequirements.convergenceRequired&&(def.family==='pupil'||def.id==='bokeh.pupil_acceptance'?stats.accepted:stats.inside)<r.config.sampling.minAccepted){status='insufficient_sampling';flags.push('low_in_sensor_accepted_count');}
 if(stats&&stats.inside<stats.accepted&&def.id.startsWith('bokeh.')&&!['bokeh.pupil_acceptance','bokeh.relative_energy'].includes(def.id)&&def.samplingRequirements.convergenceRequired){status='insufficient_sampling';flags.push('sensor_window_clipped');}return {status,flags};
}
async function evaluate(context,def,opts,hooks={}){
 stop(hooks.signal);const r=C.privateRuntime(context),req=request(context,opts),index=req.fieldIndex,s=req.sampling;let out;
 if(def.family==='character')return require('./character').evaluate(context,def,opts,hooks);
 if(def.family==='reserved')return result(null,'unsupported',def.limitations);
 if(r.failure)return result(null,r.failure.status,[r.failure.reason]);
 if(def.family==='firstOrder')out=firstOrder(r,def.id);
 else if(def.family==='chief'){const st=r.engine.fieldState(r.system,index,r.system.ref);out=!st||!r.engine.tracePupil(r.system,st,0,0,{clip:true}).ok?result(null,'calculation_failed',['Chief unavailable or physically clipped']):result(Math.acos(Math.min(1,Math.abs(st.img.N)))*180/Math.PI);}
 else if(def.family==='mtf'){
  const center=def.id==='sharpness.mtf.center',data=D.clone(mtf(r,index,s.pupilGrid,center,!!opts.mtfOwnReference));
  if(def.id==='sharpness.mtf.center_normalized'){const ref=mtf(r,index,s.pupilGrid,true,!!opts.mtfOwnReference);if([...ref.sagittal,...ref.tangential].some(v=>Math.abs(v)<r.config.normalizationFloor))return result(null,'unsupported',['Center MTF denominator is near zero']);data.sagittal=data.sagittal.map((v,i)=>v/ref.sagittal[i]);data.tangential=data.tangential.map((v,i)=>v/ref.tangential[i]);data.method+='; center-normalized';}
  const numericalDiagnostics=data.numericalDiagnostics;delete data.numericalDiagnostics;const value=def.id.endsWith('.sagittal')?{frequenciesLpMm:data.frequenciesLpMm,values:data.sagittal}:def.id.endsWith('.tangential')?{frequenciesLpMm:data.frequenciesLpMm,values:data.tangential}:data;
  out=result(value,'unconverged',['convergence_not_checked'],{method:'physical-pupil grid',numericalDiagnostics,pupilGrid:s.pupilGrid,frequenciesLpMm:data.frequenciesLpMm});
 }
 else if(def.family==='illumination'){
  let value=omega(r,index);if(def.id.endsWith('center_normalized')){const center=omega(r,-1);if(center<r.config.normalizationFloor)return result(null,'unsupported',['Zero or near-zero center illumination']);value/=center;}else if(def.id.endsWith('.relative')){const max=Math.max(...r.config.fields.map((_,i)=>omega(r,i)));if(max<r.config.normalizationFloor)return result(null,'unsupported',['Zero maximum illumination']);value/=max;}
  out=result(value,'unconverged',['engine_boundary_sampling_not_refined'],{method:'existing beamOmega boundary quadrature; no transmission weighting',angularSpokes:120,radialStep:.08,searchRadius:4,bisectionSteps:24,attempted:null,accepted:null,countAvailability:'not exposed by engine API; not the configured Monte Carlo budget'});
 }
 else if(def.family==='bokeh'||def.family==='pupil'){
  const data=await rays(r,index,s.rays,hooks,def.family),st=data.stats,m=data.moments,key=def.id.split('.').at(-1),shape=sampledStatus(def,r,st);let value;
  if(key==='attempted_count')value=st.attempted;else if(key==='accepted_count')value=st.accepted;else if(key==='rejected_count')value=st.rejected;else if(key==='clipping')value={...st,proposalDependent:true};else if(key==='pupil_acceptance'||key==='acceptance')value=st.accepted/st.attempted;else if(key==='relative_energy')value=data.energy;else if(!m)return result(null,'insufficient_sampling',['No positive in-sensor energy'],{diagnostics:data.samplingDiagnostics,sourceAiming:data.sourceAiming,method:s.method,seed:s.seed,requested:s.rays,attempted:st.attempted,accepted:st.accepted,inSensor:st.inside,minimumAccepted:r.config.sampling.minAccepted});else if(key==='centroid')value=m.centroidMm;else if(key==='second_moments')value={covarianceMm2:m.covarianceMm2,eigenvaluesMm2:m.eigenvaluesMm2};else if(key==='moment_axes')value={majorMm:m.majorMm,minorMm:m.minorMm,equivalentMomentDiameterMm:m.equivalentMomentDiameterMm,definition:'continuous weighted moments; not physical contour diameter'};else if(key==='moment_aspect')value=m.aspectRatio;else if(key==='moment_orientation'){value=m.orientation;if(!m.orientation.defined){shape.status='not_evaluated';shape.flags.push('isotropic_or_degenerate_orientation_undefined');}}
  if(value===null)return result(null,'not_evaluated',['Degenerate moment support'],{diagnostics:data.samplingDiagnostics,sourceAiming:data.sourceAiming,method:s.method,seed:s.seed,requested:s.rays,attempted:st.attempted,accepted:st.accepted,inSensor:st.inside,minimumAccepted:r.config.sampling.minAccepted});
  out=result(value,shape.status,shape.flags,{diagnostics:data.samplingDiagnostics,sourceAiming:data.sourceAiming,method:s.method,seed:s.seed,requested:s.rays,attempted:st.attempted,accepted:st.accepted,inSensor:st.inside,minimumAccepted:r.config.sampling.minAccepted,source:data.source,sourceFieldAngleDeg:data.sourceFieldAngleDeg,chiefSensorMm:data.chiefSensorMm,chiefClipped:data.chiefClipped,window:'finite physical sensor; continuous intercepts, no rasterization',transmittedRelativePower:data.transmittedEnergy});
 }
 else if(def.family==='aberration'){
  const T=radial(r,index),id=def.id.split('.').at(-1);
  if(['spherical','coma','astigmatism'].includes(id)){const v=r.engine.seidel(T);if(!v.ok)return result(null,'unsupported',['Seidel '+v.why]);const key={spherical:'w040',coma:'w131',astigmatism:'w222'}[id],rayKeys={spherical:['tsa'],coma:['tco'],astigmatism:['tas','sas']}[id];out=result({waveCoefficientWaves:v.wave[key],transverseTermsMm:Object.fromEntries(rayKeys.map(k=>[k,v.ray[k]*r.unit])),order:'third-order Seidel, not full high-order decomposition'});}
  else{const curve=r.engine.fieldCurves(T,{n:2}),v=curve.rows.at(-1);if(!v?.ok)throw Error('Field-curvature/distortion reference unavailable');if(id==='field_curvature'&&(v.zs===null||v.zt===null))throw Error('Differential focus rays failed/clipped');if(id==='field_curvature')out=result({sagittalMm:v.zs===null?null:v.zs*r.unit,tangentialMm:v.zt===null?null:v.zt*r.unit,definition:'small-pupil differential ray focus relative to evaluation image plane'});else out=result({percent:r.config.fields[index].imageHeightMm>0?v.dist:null,onAxis:r.config.fields[index].imageHeightMm===0,reason:r.config.fields[index].imageHeightMm===0?'Relative distortion undefined at zero ideal image height':null,realRadialHeightMm:v.h*r.unit});}
 }
 else if(def.family==='chromatic'){
  const wl=r.config.chromaticWavelengthsNm;if(wl.length<2)return result(null,'unsupported',['At least two explicit chromatic wavelengths required']);if(!wl.includes(r.config.referenceWavelengthNm))return result(null,'unsupported',['Chromatic set must explicitly include measurement reference wavelength']);const lens=C.withWavelengths(r.analysisLens,wl,wl.map(()=>1),r.config.referenceWavelengthNm);
  if(def.id.endsWith('longitudinal_chromatic')){const refLens=C.withWavelengths(lens,[r.config.referenceWavelengthNm],[1],r.config.referenceWavelengthNm),reference=r.build(refLens,{firstOrderOnly:true}).par.imgDist,points=wl.map(w=>[w,(r.build(C.withWavelengths(lens,[w],[1],w),{firstOrderOnly:true}).par.imgDist-reference)*r.unit]);out=result({referenceNm:r.config.referenceWavelengthNm,points,method:'LLE paraxial image distances at explicit wavelengths; no inserted index-table interpolation'});}
  else{const T=radial(r,index,r.build(lens)),v=r.engine.lateralColor(T,{n:2});if(v.rows.some(row=>!row.ok||row.d.some(d=>d===null)))throw Error('Chromatic reference chief unavailable/clipped');out=result({axis:'radial equivalent mapped to engine Y',wavelengthsNm:T.wl,rows:v.rows.map(row=>({...row,h:row.h===undefined?null:row.h*r.unit,d:row.d?.map(d=>d===null?null:d*r.unit)||null}))});}
  out.sampling={wavelengthsNm:wl.slice(),referenceWavelengthNm:r.config.referenceWavelengthNm};
 }
 else if(def.family==='psf'){
  r.telemetry.psfCalls++;const v=r.engine.psf(radial(r,index),0,{maxN:s.psfMaxN,pupilGrid:opts.psfPupilGrid,pitchScale:opts.psfPitchScale,paddingFactor:opts.psfPaddingFactor,minN:opts.psfMinN,diagnostics:true});if(!v.ok)throw Error('PSF evaluation failed');if(v.clipped)return result(null,'unconverged',['FFT_sampling_limited'],{numericalDiagnostics:v.diagnostics,fftMaxN:s.psfMaxN,actualN:v.N,clipped:true});out=result({intensity:Array.from(v.I),size:v.N,pitchMm:v.d*r.unit,strehl:v.strehl,normalization:'unit-energy'},'unconverged',['convergence_not_checked'],{numericalDiagnostics:v.diagnostics,fftMaxN:s.psfMaxN,actualN:v.N,clipped:false});
 }
 else throw Error('No adapter for '+def.id);
 stop(hooks.signal);return out;
}
module.exports={evaluate,request,stop,Stopped,rays,sourceState};
