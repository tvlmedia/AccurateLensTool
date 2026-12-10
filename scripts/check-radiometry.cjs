const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const C=require('../js/render-core.js');
const base={resolution:'draft',samples:16,spectral:'monochromatic',exposure:'physical',seed:1};
assert.equal(C.settings(base).width,480);assert.equal(C.settings({...base,resolution:'chart'}).width,6000);
assert.throws(()=>C.settings({...base,samples:0}));assert.throws(()=>C.settings({...base,seed:-1}));
assert.deepEqual(C.sample(20,30,1),C.sample(20,30,1));assert.notDeepEqual(C.sample(20,30,1),C.sample(20,30,2));
for(let i=0;i<30;i++){const q=C.sample(1,i,4);assert(q.every(v=>v>=0&&v<1));const h=C.hemisphere(q[2],q[3]);assert(Math.abs(C.contribution(h)-Math.PI)<1e-12);}
assert.equal(C.contribution({blocked:true}),0);
const full=C.mean(100,100),half=C.mean(50,100);assert.equal(half/full,.5,'Blocked samples must darken the result');
assert.equal(C.exposureGain('physical',[1,2]),1);assert.equal(C.exposureGain('center',[],2),.5);assert(Math.abs(C.exposureGain('auto',[.1,.3])-.9)<1e-14);assert.throws(()=>C.exposureGain('center',[],0));
const c={};c.window=c;c.self=c;vm.createContext(c);vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../js/engine.js'),'utf8'),c);
const E=c.LLE,S={errors:[],rel:null,refl:[false,false,false,false],dif:null,asp:[null,null,null,null],nw:1,N:3,n:[[1],[1.5],[1],[1]],zpos:[0,0,1,2],c:[0,0,0,0],kc:[0,0,0,0],ap:[null,null,null,null]};
let r=E.traceBackward(S,0,[0,0,2],[0,0,-1],{objectZ:-10,transmission:'bare',record:false});assert(r.ok);assert(Math.abs(r.transmission-.96*.96)<1e-12);assert.equal(r.path,null);
assert.equal(E.traceBackward(S,0,[0,0,2],[0,0,-1],{objectZ:-10,transmission:'unknown'}).why,'unsupported-coating');
const T={...S,unitMM:1,ref:0};const job={tile:{x:0,y:0,width:2,height:2},width:2,height:2,sensor:{width:1,height:1},objectZ:-10,sampleStart:0,sampleCount:16,seed:1};
const a=C.diagnosticTile(E,T,job),b=C.diagnosticTile(E,T,{...job,sampleCount:8}),d=C.diagnosticTile(E,T,{...job,sampleStart:8,sampleCount:8});
assert.equal(a.attempted,64);for(let i=0;i<4;i++)assert(Math.abs(a.data[i]-b.data[i]-d.data[i])<1e-4);
console.log('Sampling/PDF, blocked-ray denominator, exposure, Fresnel .9216 and progressive sample splitting OK.');
const absorbed=E.traceBackward({...S,alpha:[[0],[.2],[0],[0]],noAbs:[]},0,[0,0,2],[0,0,-1],{objectZ:-10,absorb:true});
assert(absorbed.ok);assert(Math.abs(absorbed.transmission-Math.exp(-.2))<1e-12);
assert.equal(E.traceBackward({...S,alpha:[[0],[0],[0],[0]],noAbs:['UNKNOWN']},0,[0,0,2],[0,0,-1],{objectZ:-10,absorb:true}).why,'missing-absorption-data');
for(const radius of [1,.5]){
 const air={...S,unitMM:1,ref:0,n:[[1],[1],[1],[1]],ap:[null,{r:radius},null,null]};
 const r=C.diagnosticTile(E,air,{...job,width:1,height:1,tile:{x:0,y:0,width:1,height:1},sensor:{width:1e-8,height:1e-8},sampleCount:16384});
 const expected=Math.PI*radius*radius/(4+radius*radius),actual=r.data[0]/16384;
 assert(Math.abs(actual-expected)<.01,`Projected aperture throughput ${actual} vs ${expected}`);
}
console.log('Beer-Lambert absorption, missing-data rejection and reduced flux with a smaller physical aperture agree with analytic references.');
