const assert=require('node:assert/strict'),Q=require('../js/bokeh-quality.js');
const sensor={width:36,height:24},imax={width:70.41,height:52.63};
assert.deepEqual(Q.raster(960,0,sensor),{width:960,height:640,pixels:614400,memoryBytes:39321600,supported:true});
assert.equal(Q.samples('balanced',480,320),65536);
assert.equal(Q.samples('balanced',960,640),4*Q.samples('balanced',480,320));
assert.equal(Q.samples('smooth',960,640),4*Q.samples('balanced',960,640));
assert.equal(Q.samples('reference',1920,1280),16777216);
assert.equal(Q.raster(3840,0,imax).supported,false);assert.equal(Q.raster(2560,0,imax).supported,true);
assert.equal(Q.raster(960,0,imax).height,718);assert.equal(Q.raster(960,540,sensor).height,540);
assert.throws(()=>Q.raster(0,0,sensor));assert.throws(()=>Q.samples('invalid',480,320));
console.log('Bokeh presets preserve sensor aspect, scale rays with pixel area, raise detail independently, cap ray budgets and detect unsupported raster memory.');

process.chdir(require('node:path').join(__dirname,'..'));
const fs=require('fs'),vm=require('vm');const c={};c.window=c;c.self=c;vm.createContext(c);for(const f of ['data/glass.js','js/engine.js','js/render-core.js','js/apertures.js','js/focus-search.js','js/bokeh-core.js','data/sample.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const E=c.LLE,B=c.AccurateLensBokehCore,lens=E.parseSeq(c.LL_SAMPLES[2].text),cfg={width:256,height:256,samples:262144,workers:1,seed:42,sensor:{width:2,height:2},focusDistance:2000,focusMode:'paraxial',sensorOffset:0,wavelength:587.5618,fNumber:2,transmission:'none',absorb:false,selected:0,sources:[{id:0,x:0,y:0,distance:10000,diameter:0,intensity:1}]},P=B.prepare(E,lens,cfg);
function render(samples){const r=B.batch(E,P,cfg,0,0,samples),s=new Float64Array(256*256);B.deposit(s,null,r);return {values:B.values(s,samples,4/(256*256)),accepted:r.stats.accepted};}
const high=render(262144),low=render(4096);let interior=0,emptyLow=0,emptyHigh=0;for(let y=0;y<256;y++)for(let x=0;x<256;x++){if(Math.hypot(x-127.5,y-127.5)>20)continue;interior++;const i=y*256+x;if(!low.values[i])emptyLow++;if(!high.values[i])emptyHigh++;}console.log(`Physical bokeh interior: ${emptyLow}/${interior} empty pixels at 4096 rays, ${emptyHigh}/${interior} at 262144 rays; no display blur.`);if(!(emptyHigh<emptyLow*.1))throw Error('More rays did not fill bokeh interior');
