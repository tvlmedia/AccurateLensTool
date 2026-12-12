'use strict';
const fs=require('node:fs'),path=require('node:path'),D=require('./data');
const root=path.join(__dirname,'../..'),names=['data/glass.js','data/absorb.js','js/engine.js','js/render-core.js','js/apertures.js','js/focus-search.js','js/bokeh-core.js'];
// Compiled source is cached, runtime closures/catalogues are private to each context.
const sources=names.map(name=>({name,text:fs.readFileSync(path.join(root,name),'utf8')})),compiled=sources.map(s=>new Function('window','self','module',s.text));
const engineHash=D.hash(sources.map(s=>({path:s.name,sha256:D.sha(s.text)}))),coreNames=['data.js','fields.js','backend.js','registry.js','context.js','moments.js','adapters.js','quality.js','convergence.js','schema.js','index.js','sha256.js','browser-worker.js','aiming.js','sampling.js','reliability.js','response-map.js','response-capture.js','character.js','character-math.js','character-contours.js','character-definitions.js','character-protocols.js','character-compare.js'];
let coreHash;
function identity(){if(!coreHash)coreHash=D.hash(coreNames.map(name=>({path:name,sha256:D.sha(fs.readFileSync(path.join(__dirname,name),'utf8'))})));return {engineVersion:'LLE/1.0.0',engineHash,coreVersion:'optical-dna-core/1.0.0',coreHash,applicationBuild:'20261212-dna3b2'};}
function create(catalogs={}){const c={};c.window=c;c.self=c;for(const f of compiled)f.call(c,c,c,undefined);for(const [name,records]of Object.entries(catalogs))c.LLE.addUserCatalog(name,D.clone(records));c.LLE.setAbsorption(c.LL_ABSORB);return {engine:c.LLE,bokeh:c.AccurateLensBokehCore,apertures:c.AccurateLensApertures,focus:c.AccurateLensFocus,sampler:c.AccurateLensRenderCore};}
module.exports={create,identity};
