'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert/strict');
const dir=path.resolve(__dirname,'fixtures/image-render-quality');
function context(before=false){const c={};c.window=c;c.self=c;vm.createContext(c);for(const file of ['data/glass.js','js/engine.js','js/render-core.js','js/image-simulation.js','js/chart-render.js']){
 const name=before&&['render-core.js','chart-render.js'].includes(path.basename(file))?path.join(dir,'before',path.basename(file)):path.resolve(__dirname,'..',file);
 vm.runInContext(fs.readFileSync(name,'utf8'),c);
 }return c;}
const old=context(true),now=context(),E=now.LLE,C=now.AccurateLensRenderCore,F=require('../js/focus-search.js');
assert.equal(C.centerReference(new Float32Array(81).fill(2),9,9),2);
const outlier=new Float32Array(81).fill(1);outlier[40]=0;assert(C.centerReference(outlier,9,9)>.8,'One rejected center sample must not black out normalization');
assert.throws(()=>C.centerReference([1],2,2));
async function main(){
 const lens=E.parseZmx(fs.readFileSync(path.join(dir,'lens.zmx'),'utf8'));
 const unchanged=JSON.stringify(lens),copy=structuredClone(lens);copy.surfaces[0].t=2000;copy.fieldType='OB';copy.fields=[{x:0,y:0,wt:1,vux:0,vlx:0,vuy:0,vly:0}];
 const S=E.buildSystem(copy),parax=S.par.imgDist-S.par.imgZ;
 const focus=await F.scan(E,lens,{distanceMm:2000,centerMm:parax,rangeMm:2,refine:true});
 const paraxRms=E.spot(S,0,{nrd:40,defocus:parax}).rms,bestRms=E.spot(S,0,{nrd:40,defocus:focus.best.offsetMm}).rms;
 assert(bestRms<paraxRms/3,'Fast lens must use measured focus, not the paraxial focus');assert(!focus.boundary);assert.equal(JSON.stringify(lens),unchanged);
 const tex={width:2,height:2,data:new Uint16Array(4).fill(65535)};
 const job={width:16,height:16,tile:{x:0,y:0,width:16,height:16},sensor:{width:.01,height:.01},objectZ:-2000,sensorOffset:focus.best.offsetMm,plane:{distance:2000,width:1e6,height:1e6},sampleStart:0,sampleCount:256,seed:42};
 function stats(c,job){const r=c.AccurateLensChartRender.tile(c.LLE,c.LLE.buildSystem(copy),job,tex),values=Array.from(r.data,v=>v/job.sampleCount),mean=values.reduce((a,b)=>a+b,0)/values.length,sd=Math.sqrt(values.reduce((a,b)=>a+(b-mean)**2,0)/values.length);return {mean,coefficientOfVariation:sd/mean,acceptance:r.accepted/r.attempted};}
 const before=stats(old,job),after=stats(now,job),afterHigh=stats(now,{...job,sampleCount:1024});
 assert(after.acceptance>before.acceptance*2,'Exit-pupil proposal should waste fewer rays');
 assert(after.coefficientOfVariation<before.coefficientOfVariation*.6,'Same-sample white-field noise should fall');
 assert(afterHigh.coefficientOfVariation<after.coefficientOfVariation,'More samples should converge');
 const referenceJob={...job,width:1,height:1,tile:{x:0,y:0,width:1,height:1},sampleCount:131072};
 const oldReference=stats(old,referenceJob).mean,newReference=stats(now,referenceJob).mean;
 assert(Math.abs(newReference/oldReference-1)<.01,'Importance sampling must preserve physical irradiance');
 const result={distanceMm:2000,focus:{paraxOffsetMm:parax,bestOffsetMm:focus.best.offsetMm,paraxRmsMm:paraxRms,bestRmsMm:bestRms},uniformWhite:{before,after,after1024:afterHigh,referenceHemisphere:oldReference,referenceGuided:newReference,relativeDifference:Math.abs(newReference/oldReference-1)},prescriptionUnchanged:true};
 console.log(JSON.stringify(result,null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
