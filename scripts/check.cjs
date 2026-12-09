const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
process.chdir(path.join(__dirname, '..'));
for (const dir of ['js', 'data']) {
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.js')) continue;
    const source = fs.readFileSync(`${dir}/${file}`, 'utf8');
    new vm.Script(source, { filename: `${dir}/${file}` });
    for (const match of source.matchAll(/["'`]((?:\.\.\/)?(?:js|data)\/[^"'`?]+\.js)(?:\?[^"'`]*)?["'`]/g)) {
      assert(fs.existsSync(path.resolve(dir, match[1])) || fs.existsSync(match[1]), `Missing ${match[1]}`);
    }
  }
}
const context = {};
context.window = context;
context.self = context;
vm.createContext(context);
for (const file of ['data/glass.js', 'data/sample.js', 'data/absorb.js', 'js/engine.js', 'js/tasks.js']) {
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
}
context.LLE.setAbsorption(context.LL_ABSORB);
for (const [index, sample] of context.LL_SAMPLES.entries()) {
  const lens = context.LLE.parseSeq(sample.text);
  const request = { lens, version: index + 1, zoom: 0 };
  const result = context.LLTasks.handle({ ...request, task: 'system' });
  assert.equal(result.errors.length, 0, `${sample.file}: ${result.errors}`);
  assert(Number.isFinite(result.summary.efl), `${sample.file}: invalid EFL`);
  const spot = context.LLTasks.handle({ ...request, task: 'spot', nrd: 8 });
  assert(spot.spots.some(field => field.ok && Number.isFinite(field.rms)), `${sample.file}: no valid spot`);
  const exported = context.LLE.writeSeq(lens);
  const restored = context.LLE.parseSeq(typeof exported === 'string' ? exported : exported.text);
  assert.equal(restored.surfaces.length, lens.surfaces.length);
  console.log(`${sample.file}: EFL ${result.summary.efl.toFixed(4)}, spot and SEQ export OK`);
}
console.log('JavaScript syntax, dependencies, and all sample checks passed.');
