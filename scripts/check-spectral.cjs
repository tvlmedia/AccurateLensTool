const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
process.chdir(require('node:path').join(__dirname,'..'));
const spectral=require('../js/spectral.js');
assert.equal(spectral.srgbToLinear(0),0);assert.equal(spectral.srgbToLinear(1),1);
assert(Math.abs(spectral.srgbToLinear(.5)-.21404114048223255)<1e-14);
assert.equal(spectral.srgbToLinear(.04045),.04045/12.92);
for(const v of [0,.01,.04,.2,.5,.9,1])assert(Math.abs(spectral.linearToSrgb(spectral.srgbToLinear(v))-v)<1e-12);
assert.throws(()=>spectral.srgbToLinear(NaN));assert.throws(()=>spectral.wavelengths('invalid'));
const c={};c.window=c;c.self=c;vm.createContext(c);
for(const f of ['data/glass.js','data/sample.js','js/engine.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const E=c.LLE,lens=E.parseSeq(c.LL_SAMPLES[0].text),before=JSON.stringify(lens);
for(const [mode,count] of Object.entries(spectral.modes)){
 const prepared=spectral.prepare(E,lens,mode),S=prepared.system;
 assert.equal(S.nw,count);assert.equal(prepared.colorIntegrationReady,false);
 for(let k=1;k<S.N;k++)for(let w=0;w<S.nw;w++)assert.equal(Math.abs(S.n[k][w]),E.glassIndex(S.lens.surfaces[k].glass,S.wl[w],S.lens));
 assert.equal(JSON.stringify(lens),before);
 console.log(`${mode}: ${count} wavelengths, existing glass dispersion, original prescription unchanged`);
}
const grid=spectral.prepare(E,lens,'rgb').system;
assert(Math.abs(grid.n[1][0]-grid.n[1][2])>1e-4,'Expected dispersive glass');
const rays=grid.wl.map((_,w)=>E.traceBackward(grid,w,[0,1,grid.zpos[grid.N]],[0,0,-1],{objectZ:-1000}));
assert(rays.every(r=>r.ok));assert(Math.abs(rays[0].y-rays[2].y)>1e-5,'Wavelengths must produce different physical paths');
assert.throws(()=>spectral.prepare(E,{...lens,indexTable:{wl:[500]}},'rgb'),/index table/);
console.log('Transfer functions, index-table guard and wavelength-dependent backward ray paths OK.');
for(const f of ['js/render-core.js','js/image-simulation.js','js/chart-render.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
c.AccurateLensSpectral=spectral;
// The CommonJS spectral module resolves its renderer dependencies on globalThis.
global.AccurateLensChartRender=c.AccurateLensChartRender;global.AccurateLensRenderCore=c.AccurateLensRenderCore;
const colourLens=JSON.parse(JSON.stringify(lens));colourLens.surfaces[0].t=2000;
const texture={width:1,height:1,data:new Uint16Array([13933]),channels:[new Uint16Array([65535]),new Uint16Array([0]),new Uint16Array([0])]};
for(const mode of ['rgb','spectral','high']){
 const S=spectral.prepare(E,colourLens,mode).system;
 const job={tile:{x:0,y:0,width:1,height:1},width:1,height:1,sensor:{width:1,height:1},sensorOffset:0,objectZ:-2000,plane:{distance:2000,width:10000,height:10000},sampleStart:0,sampleCount:32,seed:42};
 const result=spectral.renderTile(E,S,job,texture,'chart',mode);
 assert(result.rgb[0]>0);assert.equal(result.rgb[1],0);assert.equal(result.rgb[2],0);assert.equal(result.attempted,32);
 assert(Math.abs(result.data[0]-.2126*result.rgb[0])<1e-6);
 const a=spectral.renderTile(E,S,{...job,sampleCount:16},texture,'chart',mode),b=spectral.renderTile(E,S,{...job,sampleStart:16,sampleCount:16},texture,'chart',mode);
 assert(Math.abs(result.rgb[0]-a.rgb[0]-b.rgb[0])<1e-5);
 const weights=spectral.channelWeights(mode,S.wl);for(let channel=0;channel<3;channel++)assert(Math.abs(weights.reduce((sum,w)=>sum+w[channel],0)-1)<1e-12);
 console.log(`${mode}: red source stays red, normalized colour quadrature and progressive accumulation OK`);
}
