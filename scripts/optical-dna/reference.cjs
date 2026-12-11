'use strict';
const fs=require('node:fs'),path=require('node:path'),DNA=require('../../js/optical-dna'),Backend=require('../../js/optical-dna/backend'),D=require('../../js/optical-dna/data');
const fixture=path.join(__dirname,'../../docs/optical-dna/fixtures/helios-reference-snapshot.json'),user='/Users/tvlmedia/Downloads/Helios-44_59mm_F2.zmx';
function load(file){
 if(file||!fs.existsSync(fixture)){const bytes=fs.readFileSync(file||user),{engine:E}=Backend.create(),lens=E.parseZmx(bytes.toString('utf8')),sourceSha256=D.sha(bytes),expected='6677b2666cab9821cfab491a58147aa960966f733ad186056187cc77d7764eb5';if(sourceSha256!==expected)throw Error('Authoritative supplied Helios file hash differs; no silent substitution');return {lens,sourceSha256};}
 const data=JSON.parse(fs.readFileSync(fixture,'utf8'));return {lens:DNA.restoreSnapshot(data.snapshot),sourceSha256:data.sourceSha256};
}
module.exports={load,fixture};
