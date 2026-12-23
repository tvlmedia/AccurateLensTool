'use strict';
const assert=require('node:assert/strict'),SF=require('../../js/spectral-flare'),F=require('./fixtures.cjs'),Maps=require('../../js/optical-dna/response-map'),{Service}=require('../../js/spectral-flare/service');
const close=(a,b)=>assert(Math.abs(a-b)<1e-10*Math.max(1,Math.abs(a),Math.abs(b)),`${a} != ${b}`);
function response(c,points){const a=Maps.create([-10,-10,10,10],8,8,{sensor:c.sensor});points.forEach(p=>Maps.add(a,...p));return Maps.finish(a,{attempted:points.length});}
(async()=>{
 // A controlled two-wavelength detector: different colors at opposite physical sensor positions.
 const c=SF.Configuration.create({wavelengthsNm:[450,650],weights:[1,3],sensor:{width:20,height:20},detector:{type:'ideal'}}),blue=response(c,[[-5,5,2]]),red=response(c,[[5,-5,4]]),zero=response(c,[]),p={configuration:c,configurationHash:c.configurationHash,profileHash:'fixture',completionStatus:'complete',paths:[{key:'2:1'}],wavelengths:[{maps:{primary:zero,'2:1':blue}},{maps:{primary:zero,'2:1':red}}]};
 const raster=SF.Preview.project(p,{width:8,height:8,mode:'ghost'});for(let k=0;k<3;k++)close(Array.from(raster.rgb).filter((_,i)=>i%3===k).reduce((a,b)=>a+b,0)*raster.cellAreaMm2,3.5);
 const top=Array.from(raster.rgb).slice(0,8*4*3).reduce((a,b)=>a+b,0),bottom=Array.from(raster.rgb).slice(8*4*3).reduce((a,b)=>a+b,0);close(bottom/top,6); // +y is top; weights 1:3 × power 2:4.
 const partial=SF.Preview.project({...p,wavelengths:p.wavelengths.slice(0,1),completionStatus:'cancelled'},{width:8});close(Array.from(partial.rgb).reduce((a,b)=>a+b,0)*partial.cellAreaMm2,1.5);assert.equal(partial.completionStatus,'cancelled');
 assert.throws(()=>SF.Preview.project(p,{mode:'path',pathKey:'missing'}),/evaluated/);assert.throws(()=>SF.Preview.project(p,{width:10000}),/dimensions/);
 // A sensor boundary cuts through a map cell: retain all sensor-contained energy.
 const edgeSensor={width:17,height:13},edge=response({...c,sensor:edgeSensor},[[8.49,6.49,7],[-8.49,-6.49,3]]);
 const edgeRaster=SF.Preview.resampleSensor(edge.sensor,edgeSensor,37,29);close(edgeRaster.values.reduce((a,b)=>a+b,0),10);
 // A combined view is a linear sum; view selection must not brighten ghosts.
 const full={...p,wavelengths:p.wavelengths.map(w=>({maps:{...w.maps,primary:w.maps['2:1']}}))};
 const combined=SF.Preview.project(full,{width:8,mode:'combined'});combined.rgb.forEach((v,i)=>close(v,2*raster.rgb[i]));
 // Chromatic projection must use the existing detector integration, not colored monochrome shapes.
 const color=SF.Configuration.create({...SF.Configuration.input(c),detector:{type:'illustrative-rgb'}}),colored=SF.Preview.project({...p,configuration:color},{width:8}),expected=SF.Color.integrate(color,[2,4]).linearRGB;
 for(let k=0;k<3;k++)close(Array.from(colored.rgb).filter((_,i)=>i%3===k).reduce((a,b)=>a+b,0)*colored.cellAreaMm2,expected[k]);
 // Actual Fresnel-traced plate energy survives projection into physical irradiance.
 const lens=F.plate(),cfg=SF.Configuration.create({wavelengthsNm:[550],weights:[1],sampling:{rays:128,mapWidth:32,mapHeight:32},detector:{type:'ideal'}}),profile=await SF.evaluate(lens,cfg),view=SF.Preview.project(profile,{width:32});close(view.rgb.reduce((a,b)=>a+b,0)*view.cellAreaMm2/3,profile.flareDNA.ghostSensorPower);
 const service=new Service();await service.run('source',{lens});await service.run('configure',{configuration:SF.Configuration.input(cfg)});await service.run('evaluate');const hash=service.profile.profileHash;
 const study=await service.run('verify');assert.equal(study.completionStatus,'complete');assert.equal(service.profile.profileHash,hash);assert.notEqual(study.baselineSampling.seed,study.verificationSampling.seed);assert.equal(study.verificationSampling.rays,256);close(study.ghostPower.absolute,0);
 const verifying=service.run('verify');await assert.rejects(service.run('configure',{configuration:SF.Configuration.input(cfg)}),/active/);await service.run('cancel');const interrupted=await verifying;assert.equal(interrupted.completionStatus,'partial');assert.equal(service.profile.profileHash,hash);
 const imaging=service.run('image',{width:4,height:4,samples:16});await assert.rejects(service.run('source',{lens}),/active/);await service.run('cancel');assert.equal((await imaging).completionStatus,'cancelled');
 const active=service.run('evaluate',{}, {noCache:true});await assert.rejects(service.run('configure',{configuration:SF.Configuration.input(cfg)}),/active/);await assert.rejects(service.run('profileImport',{text:'{}'}),/active/);await active;
 await service.run('sweep',{kind:'horizontal'});await service.run('frame',{index:2});assert.deepEqual(service.configuration.source.angleDeg,[20,0]);assert.equal(service.configuration.configurationHash,service.profile.configurationHash);const before=service.profile;await assert.rejects(service.run('frame',{index:99}),/frame/);assert.equal(service.profile,before);await assert.rejects(service.run('frame',{index:'length'}),/frame/);assert.equal(service.profile,before);
 await service.run('configure',{configuration:SF.Configuration.input(cfg)});assert.equal(service.frames.length,0);assert.equal(service.lastSweep,null);await assert.rejects(service.run('preview'),/Trace/);
 console.log('Flare Simulator: spectral energy, detector color, sensor coordinates, partial spectra, analytic plate, independent seed study, active-operation guards and sweep state passed.');
})().catch(e=>{console.error(e);process.exit(1);});
