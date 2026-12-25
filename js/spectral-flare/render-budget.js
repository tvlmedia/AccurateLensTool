'use strict';
const C=require('./configuration'),T=require('./transport'),Measure=require('./measure');
const maximumPaths=1024,allocationBudgetBytes=128*1024*1024;
function prepare(lens,configuration){
 const rt=T.prepare(lens,configuration),n=rt.interfaces.length,c=C.input(configuration),all=c.paths.mode==='double'?n*(n-1)/2+(c.sensorReflection.enabled?n:0):0,needed=c.paths.selectedPairs===null?all:c.paths.selectedPairs.length;
 if(needed>maximumPaths)throw Error(`This lens needs ${needed} reflection paths; automatic preview currently supports ${maximumPaths}. No paths were dropped.`);
 const adjustments=[];
 const cap=Math.max(1,needed);if(c.paths.maximumPairs!==cap){adjustments.push({setting:'paths.maximumPairs',from:c.paths.maximumPairs,to:cap,reason:'Include every requested supported reflection path'});c.paths.maximumPairs=cap;}
 // Keep every path. Scale detector resolution rather than allocating unbounded maps.
 function allocation(){return (needed+3)*c.sampling.mapWidth*c.sampling.mapHeight*8*(c.wavelengthsNm.length+4);}
 while((allocation()>allocationBudgetBytes||c.sampling.mapWidth*c.sampling.mapHeight*c.wavelengthsNm.length*cap>64000000)&&c.sampling.mapWidth>8&&c.sampling.mapHeight>8){
  const from=[c.sampling.mapWidth,c.sampling.mapHeight];c.sampling.mapWidth=Math.max(8,2**Math.floor(Math.log2(c.sampling.mapWidth/2)));c.sampling.mapHeight=Math.max(8,2**Math.floor(Math.log2(c.sampling.mapHeight/2)));adjustments.push({setting:'sampling.mapDimensions',from,to:[c.sampling.mapWidth,c.sampling.mapHeight],reason:'Bound memory while preserving all reflection paths'});
 }
 if(allocation()>allocationBudgetBytes)throw Error('This complete path set cannot fit the preview memory budget. No paths were dropped.');
 // The simple renderer targets a bounded preview workload. Explicit API plan/evaluate
 // retain their requested settings and strict cap; only this operation adapts them.
 if(needed>128){const target=Math.max(2048,2**Math.round(Math.log2(c.sampling.rays*450/Math.max(450,n*needed))));if(c.sampling.rays>target){adjustments.push({setting:'sampling.rays',from:c.sampling.rays,to:target,reason:'Bound preview work for a more complex lens; convergence is not implied'});c.sampling.rays=target;}}
 const adjusted=C.create(c),plan=Measure.plan(lens,adjusted);
 return {configuration:adjusted,plan,adjustments,allPaths:all,selectedPaths:plan.paths.length,allocationBytesUpperBound:allocation(),policy:'All requested paths preserved. Preview ray count and map resolution may adapt; no physical-accuracy guarantee.'};
}
module.exports={prepare,maximumPaths,allocationBudgetBytes};
