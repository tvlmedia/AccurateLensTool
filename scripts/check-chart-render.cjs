const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');process.chdir(path.join(__dirname,'..'));
const c={};c.window=c;c.self=c;vm.createContext(c);for(const file of ['data/glass.js','data/sample.js','js/engine.js','js/render-core.js','js/image-simulation.js','js/chart-render.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
const E=c.LLE,C=c.AccurateLensRenderCore,R=c.AccurateLensChartRender;
const texture={width:2,height:2,data:new Uint16Array([65535,0,0,0])};
assert.equal(R.bilinear(texture,0,0),1);assert.equal(R.bilinear(texture,1,1),0);assert.equal(R.bilinear(texture,.5,.5),.25);assert.equal(R.bilinear(texture,-1,.5,.3),.3);
const lens=E.parseSeq(c.LL_SAMPLES[1].text);lens.surfaces[0].t=2000;lens.pupil={type:'FNO',value:8};
const before=JSON.stringify(lens),S=E.buildSystem(lens);assert.equal(S.errors.length,0);
const sensor={width:12,height:8},plane={distance:2000,width:12/Math.abs(S.par.mag),height:8/Math.abs(S.par.mag)};
const job={tile:{x:0,y:0,width:12,height:8},width:12,height:8,sensor,objectZ:-2000,sensorOffset:(S.par.imgDist-S.par.imgZ)*S.unitMM,plane,sampleStart:0,sampleCount:256,seed:42};
const result=R.tile(E,S,job,texture);assert.equal(result.attempted,12*8*256);assert(result.accepted>100);
function ratio(x,y){const i=y*12+x;return result.throughput[i]>0?result.data[i]/result.throughput[i]:0;}
assert(ratio(10,6)>.65,`Raw sensor image should be inverted: ${ratio(10,6)}`);assert(ratio(1,1)<.1);
assert.equal(JSON.stringify(lens),before);
const splitA=R.tile(E,S,{...job,sampleCount:128},texture),splitB=R.tile(E,S,{...job,sampleStart:128,sampleCount:128},texture);
for(let i=0;i<result.data.length;i++)assert(Math.abs(result.data[i]-splitA.data[i]-splitB.data[i])<1e-4);
console.log('Real geometric chart image: texture interpolation, physical inversion, sample splitting, ray counts and immutable lens OK.');
// Mixture PDF integral under an empty aperture must agree with the hemisphere reference.
let integral=0;for(let i=0;i<32768;i++){const q=C.sample(1,i,42),h=R.lensDirection(E,S,[0,0,S.zpos[S.N]],q[2],q[3]);if(h.cosine>0)integral+=h.cosine/h.pdf;}
assert(Math.abs(integral/32768-Math.PI)<.04);console.log('Full-support cone/hemisphere mixture integrates the sensor hemisphere cosine to pi.');
const G=require('../js/image-geometry.js');c.AccurateLensGeometry=G;
const boxed=G.frame(sensor,12,12,{match:false,mode:'letterbox'});
const boxedResult=R.tile(E,S,{...job,width:12,height:12,tile:{x:0,y:0,width:12,height:12},geometry:boxed,sampleCount:32},texture);
for(let y=0;y<2;y++)for(let x=0;x<12;x++){const i=y*12+x;assert.equal(boxedResult.data[i],0);assert.equal(boxedResult.acceptance[i],0);assert.equal(boxedResult.reference[i],0);}
assert.equal(boxedResult.attempted,12*12*32);
console.log('Real chart integrator respects letterbox mask, including its registered reference, without tracing outside the sensor.');
