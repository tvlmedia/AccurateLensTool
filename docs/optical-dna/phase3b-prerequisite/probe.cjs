const DNA=require(process.cwd()+'/js/optical-dna');
const C=require(process.cwd()+'/js/optical-dna/context');
const A=require(process.cwd()+'/js/optical-dna/adapters');
const Ref=require(process.cwd()+'/scripts/optical-dna/reference.cjs');
(async()=>{const {lens}=Ref.load(),sensor={name:'Mini LF',width:36.7,height:25.54};const ctx=DNA.createContext(lens,{sensor,fields:DNA.fieldCoordinates.line(sensor,'diagonal',[0,.25,.5,.75,.9,1]),focus:{model:'sensor-plane',criterion:'paraxial',distanceMm:800},bokeh:{sourceDistanceMm:10000,sourceDiameterMm:0,intensity:1}}); const r=C.privateRuntime(ctx);for(let i of [0,5]){for(let n of [4096,16384,65536,262144]){let t=performance.now(),v=await A.rays(r,i,n,{},'bokeh');console.log(JSON.stringify({field:i,n,ms:performance.now()-t,accepted:v.stats.accepted,energy:v.transmittedEnergy,optical:v.opticalMoments,sensor:v.moments}));}}})().catch(e=>{console.error(e);process.exitCode=1;});
