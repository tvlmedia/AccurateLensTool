'use strict';
const D=require('../optical-dna/data'),fs=require('node:fs'),path=require('node:path');
// Phase10 changes only Maker browser transport wiring. Every scientific Maker source below is pinned to Phase9.
const names=['recipes','planner','evaluate','profile','scheduler','index','schema','identity','transport-node','worker-node','storage'],legacy='90ebe4bde00351f3affdc38810190f97023b218762236bb09b9d332f6eb10ffb',sciencePin='d501a8af2a778dbab41e9779bc24825294ab08060b56f73e2658787419d01d98';
function makerCompatible(saved){const current=require('../optical-dna-maker/identity')();if(D.canonical(saved)===D.canonical(current))return true;if(saved.version!==current.version||![legacy,'616e99053ce59f15c59d53a359d595cc3bd4bc83da355774ed1de8e2b2c103db'].includes(saved.sourceHash))return false;const hash=D.hash(names.map(n=>({file:n+'.js',sha256:D.sha(fs.readFileSync(path.join(__dirname,'../optical-dna-maker/'+n+'.js'),'utf8'))})));return hash===sciencePin;}
module.exports={makerCompatible,legacy,sciencePin,policy:'Explicit Phase9/10-to-Phase11 transport-only compatibility; any scientific Maker source change invalidates legacy checkpoints.'};
