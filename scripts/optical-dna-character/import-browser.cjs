/* Import actual downloaded browser evidence; never generate browser results in Node. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict'),DNA=require('../../js/optical-dna'),Maker=require('../../js/optical-dna-maker'),Ref=require('../optical-dna/reference.cjs');
if(!process.argv[2])throw Error('Usage: node scripts/optical-dna-response/import-browser.cjs /path/to/actual-browser-download.json');
const b=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
assert.equal(b.producer,'actual Chromium workers via browser-validation.html');assert.equal(typeof b.userAgent,'string');assert.equal(b.core.rows.length,6);
const ctx=DNA.createContext(Ref.load().lens,b.configuration);assert.deepEqual(ctx.identity,b.core.identity,'Browser evidence was produced by a different core build');
const q=Maker.deserializeProfile(b.quick);assert.equal(q.prescriptionHash,DNA.snapshot(Ref.load().lens).hash);assert.equal(q.profileId,b.importedProfileId);assert.equal(q.completionStatus,'complete');assert.equal(q.measurements.length,101);
assert(DNA.responseMaps.validate(b.response.value).valid);assert.equal(b.response.value.contextConfigurationHash,ctx.configurationHash);assert.equal(b.response.sampling.executedNewRayAttempts,20480);
const dir=path.join(__dirname,'../../docs/optical-dna/phase3b2');fs.writeFileSync(path.join(dir,'browser-evidence.json.gz'),zlib.gzipSync(JSON.stringify(b)));fs.writeFileSync(path.join(dir,'browser-worker-validation.json'),JSON.stringify(b.core,null,2));fs.writeFileSync(path.join(dir,'browser-quick.json.gz'),zlib.gzipSync(b.quick));
console.log('Imported actual browser download with current core/source/profile identities and response budget; run npm test for independent Node numerical replay.');

assert(b.characterRows.length===6);const character=Maker.deserializeProfile(b.character);assert(Maker.validateProfile(character).valid);assert.equal(character.prescriptionHash,q.prescriptionHash);assert.equal(character.samplingStatistics.executedRayAttempts,character.samplingStatistics.requestedRayAttempts);fs.writeFileSync(path.join(dir,'browser-character.json.gz'),zlib.gzipSync(b.character));
