const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
process.chdir(require('node:path').join(__dirname,'..'));
const c={};c.window=c;c.self=c;vm.createContext(c);
for(const f of ['data/glass.js','data/sample.js','js/engine.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const E=c.LLE;let count=0;
for(const sample of c.LL_SAMPLES){
  const lens=E.parseSeq(sample.text);lens.surfaces[0].t=1000;lens.fieldType='OB';
  lens.fields=[{x:0,y:0,wt:1,vux:0,vlx:0,vuy:0,vly:0},{x:0,y:30,wt:1,vux:0,vlx:0,vuy:0,vly:0}];
  const before=JSON.stringify(lens),S=E.buildSystem(lens);assert.equal(S.errors.length,0);
  for(let w=0;w<S.nw;w++)for(let field=0;field<2;field++)for(const [u,v] of [[0,0],[.2,.1],[-.2,.1]]){
    const state=E.fieldState(S,field,w);if(!state)continue;
    const start=E.pupilRay(S,state,u,v),forward=E.traceRay(S,w,...start,{clip:true,rec:true});
    if(!forward.ok)continue;
    const back=E.traceBackward(S,w,[forward.x,forward.y,S.zpos[S.N]],[-forward.L,-forward.M,-forward.N]);
    assert(back.ok,`${sample.file}: ${JSON.stringify(back)}`);
    for(let i=0;i<3;i++)assert(Math.abs([back.x,back.y,back.z][i]-start[i])<1e-6,`${sample.file}: position ${i}`);
    for(let i=0;i<3;i++)assert(Math.abs([back.L,back.M,back.N][i]+start[i+3])<1e-9,`${sample.file}: direction ${i}`);
    count++;
  }
  assert.equal(JSON.stringify(lens),before,'Prescription mutated');
  assert.equal(E.traceBackward(S,-1,[0,0,100],[0,0,-1]).why,'invalid-wavelength');
  assert.equal(E.traceBackward(S,0,[0,0,100],[0,0,1]).why,'invalid-direction');
  const blocked={...S,ap:S.ap.map(()=>({r:1e-8}))};
  assert.equal(E.traceBackward(blocked,0,[1,0,S.zpos[S.N]],[0,0,-1]).why,'clip');
  assert.equal(E.traceBackward({...S,rel:[1]},0,[0,0,100],[0,0,-1]).why,'unsupported-system');
}
assert(count>=30,`Too few reciprocal rays: ${count}`);console.log(`${count} forward/backward paths agree within 1e-6 lens units and 1e-9 direction cosine; clipping, guards and immutable prescription OK.`);
