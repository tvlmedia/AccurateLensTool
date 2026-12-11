'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{performance}=require('node:perf_hooks'),DNA=require('../../js/optical-dna'),C=require('../../js/optical-dna/context'),Ref=require('./reference.cjs');
(async()=>{
 const {lens,sourceSha256}=Ref.load(),configuration={fields:DNA.fieldCoordinates.line(undefined,'diagonal',[0,.5,1]),focus:{model:'sensor-plane',criterion:'paraxial',distanceMm:800},objectDistanceMm:800,sampling:{rays:4096,pupilGrid:48,minAccepted:100,seed:42},bokeh:{sourceDistanceMm:10000,sourceDiameterMm:0,intensity:1}},rows=[];
 async function bench(name,repetitions,setup,run){for(let i=0;i<2;i++)await run(await setup());const times=[];let result;for(let i=0;i<repetitions;i++){const arg=await setup(),t=performance.now();result=await run(arg);times.push(performance.now()-t);}const sorted=times.slice().sort((a,b)=>a-b);rows.push({name,repetitions,medianMs:sorted[Math.floor(repetitions/2)],minMs:sorted[0],maxMs:sorted.at(-1),timesMs:times});return result;}
 const make=()=>DNA.createContext(lens,configuration),base=make(),requests=['first_order.efl','sharpness.mtf.curves','bokeh.second_moments'];
 await bench('context creation including private backend/snapshots/hashes/builds',11,()=>null,()=>make());
 await bench('single first-order metric existing context',31,()=>base,c=>DNA.evaluateMetric(c,'first_order.efl'));
 await bench('direct LLE first-order build matched wavelength',51,()=>C.privateRuntime(make()),r=>r.engine.buildSystem(r.base.lens,{firstOrderOnly:true}));
 await bench('single MTF metric nrd48 monochrome center fresh context',11,make,c=>DNA.evaluateMetric(c,'sharpness.mtf.curves'));
 await bench('direct LLE MTF nrd48 matched center',11,()=>C.privateRuntime(make()),r=>r.engine.mtf(r.engine.withFields(r.system,[{x:0,y:0,wt:1,vux:0,vlx:0,vuy:0,vly:0}],'RI'),0,{nrd:48,freqs:[5,10,20,40,80]}));
 await bench('single bokeh second moments 4096 attempts fresh context',11,make,c=>DNA.evaluateMetric(c,'bokeh.second_moments'));
 await bench('registry 10000 getMetric lookups',11,()=>null,()=>{let value;for(let i=0;i<10000;i++)value=DNA.getMetric('bokeh.second_moments');return value.id;});
 const group=await bench('three selected metrics end-to-end fresh context',7,make,c=>DNA.evaluateGroup(c,requests));
 const small=await bench('three-metric profile generation fresh context',7,make,c=>DNA.generateProfile(c,requests,{createdAt:'2026-12-11T00:00:00Z'}));
 await DNA.evaluateGroup(base,requests);await bench('profile assembly with component ray caches already populated',11,()=>base,c=>DNA.generateProfile(c,requests,{createdAt:'2026-12-11T00:00:00Z'}));
 const convergence=await bench('bokeh energy convergence 4096/8192/16384 full work',7,make,c=>DNA.runConvergence(c,'bokeh.relative_energy',{convergence:{levels:[4096,8192,16384],absoluteTolerance:1e-10,relativeTolerance:.01}}));
 await bench('numeric convergence comparison only (three scalar levels)',51,()=>[1,1.001,1.0001],v=>[DNA.compareConvergence(v[0],v[1],{relativeTolerance:.01}),DNA.compareConvergence(v[1],v[2],{relativeTolerance:.01})]);
 await bench('small profile strict serialization including hashes/validation',11,()=>small,p=>DNA.serializeProfile(p));
 const demo=JSON.parse(fs.readFileSync(path.join(__dirname,'../../docs/optical-dna/fixtures/helios-phase1-profile.json'),'utf8'));
 await bench('94-result demo serialization including hashes/validation',7,()=>demo,p=>DNA.serializeProfile(p));
 await bench('94-result demo deserialize and strict validation',7,()=>JSON.stringify(demo),s=>DNA.deserializeProfile(s));
 const report={timestamp:new Date().toISOString(),node:process.version,v8:process.versions.v8,cpu:os.cpus()[0].model,logicalCPUs:os.cpus().length,memoryGiB:os.totalmem()/1073741824,platform:os.platform(),method:'Node single thread; two warmups; median repeated timings; setup excluded except named context row; fresh contexts exclude raw metric caches unless explicitly labelled',sourceSha256,identity:base.identity,configuration,smallProfileBytes:Buffer.byteLength(DNA.serializeProfile(small)),demonstrationBytes:Buffer.byteLength(DNA.serializeProfile(demo)),convergence:{quality:convergence.quality,passed:convergence.convergence.passed,levels:convergence.convergence.levels.map(l=>({budget:l.budget,accepted:l.accepted,value:l.value}))},singleMetricIsolation:'check.cjs asserts first-order requests have zero MTF and bokeh trace calls',rows};fs.writeFileSync(path.join(__dirname,'../../docs/optical-dna/fixtures/phase1-benchmark.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({rows:rows.map(({timesMs,...r})=>r),convergence:report.convergence},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
