const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const sensor=require('../js/sensor.js');
assert.equal(sensor.presets.length,6);
assert.equal(new Set(sensor.presets.map(p=>p.id)).size,6);
for(const dimensions of [[0,24],[-1,24],[NaN,24],[36,Infinity],[1001,24]])assert.equal(sensor.metrics(...dimensions,50),null);
assert.equal(sensor.metrics(36,24,0).hfov,null);
assert.equal(sensor.metrics(36,24,50).crop,1);
assert(Math.abs(sensor.metrics(36,24,50).hfov-39.5977527)<1e-6);
assert(sensor.metrics(70.41,52.63,50).hfov>sensor.metrics(28.25,18.17,50).hfov);
const c={};c.window=c;c.self=c;vm.createContext(c);
for(const file of ['data/glass.js','data/sample.js','js/engine.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
for(const preset of sensor.presets){
  const mm=sensor.fields(preset.width,preset.height,'M');
  assert.equal(mm[0].y,0);
  assert.equal(mm[1].y,mm[2].y/2);
  assert(Math.abs(mm[2].y-Math.hypot(preset.width,preset.height)/2)<1e-12);
  for(const [unit,scale] of [['C',10],['I',25.4]])assert(Math.abs(sensor.fields(preset.width,preset.height,unit)[2].y*scale-mm[2].y)<1e-12);
  const lens=c.LLE.parseSeq(c.LL_SAMPLES[0].text);lens.fieldType='IM';lens.fields=mm;
  const system=c.LLE.buildSystem(lens);assert.equal(system.errors.length,0);
  const zmx=c.LLE.writeZmx(lens);const loaded=c.LLE.parseZmx(zmx.text);
  assert.equal(loaded.fieldType,'IM');
  assert(Math.abs(loaded.fields[2].y-mm[2].y)<1e-10);
  console.log(`${preset.name}: fields, units and Zemax export OK`);
}
