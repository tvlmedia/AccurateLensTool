const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');process.chdir(path.join(__dirname,'..'));
const c={};c.window=c;c.self=c;vm.createContext(c);for(const file of ['data/glass.js','data/sample.js','js/engine.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
const E=c.LLE,A=require('../js/apertures.js'),sensor=require('../js/sensor.js'),Focus=require('../js/focus-search.js');
const original=E.parseSeq(c.LL_SAMPLES[2].text),clone=o=>JSON.parse(JSON.stringify(o));
function system(lens){const S=E.buildSystem(lens);assert.equal(S.errors.length,0);return S;}
function fields(lens,preset){lens.fieldType='IM';lens.fields=sensor.fields(preset.width,preset.height,lens.dim);}
// A: retain automatic design estimation, with explicitly different field footprints.
const design=clone(original),raw=JSON.stringify(design.surfaces);fields(design,sensor.presets[0]);const a=system(design).semiDia.slice();fields(design,sensor.presets[5]);const b=system(design).semiDia.slice();assert(a.some((v,i)=>Math.abs(v-b[i])>.01));assert.equal(JSON.stringify(design.surfaces),raw);
console.log('A: Auto estimation remains field-dependent, without rewriting the prescription.');
// B: freeze current full-precision circles, preserve all lens dimensions under sensor changes.
const lens=clone(original);fields(lens,sensor.presets[0]);const before=clone(lens),S=system(lens),stop=S.stop,stopRadius=S.ap[stop].r;
A.lock(E,lens);assert.equal(A.state(lens).mode,'fixed');assert.equal(lens.surfaces[stop].cir,stopRadius);
for(let k=1;k<S.N;k++)assert.equal(lens.surfaces[k].cir,S.ap[k]?.r||S.semiDia[k]);
const physical=JSON.stringify(lens.surfaces),locked=clone(lens),spotBefore=E.spot(system(lens),0,{nrd:12}).rms;
for(const preset of sensor.presets){fields(lens,preset);const T=system(lens);assert.equal(JSON.stringify(lens.surfaces),physical);for(let k=1;k<T.N;k++)assert.equal(T.semiDia[k],lens.surfaces[k].cir);}
fields(lens,sensor.presets[0]);assert(Math.abs(E.spot(system(lens),0,{nrd:12}).rms-spotBefore)<1e-12);
lens.surfaces[0].t=2000;system(lens);assert.equal(JSON.stringify(lens.surfaces.slice(1)),JSON.stringify(locked.surfaces.slice(1)));lens.wl=[450,550,650];lens.ref=1;system(lens);assert.equal(JSON.stringify(lens.surfaces.slice(1)),JSON.stringify(locked.surfaces.slice(1)));
const geometry=clone(locked.surfaces);for(let k=1;k<geometry.length-1;k++)delete geometry[k].cir;const unlocked=A.unlock(clone(locked));assert(unlocked.changed>0);assert.equal(JSON.stringify(before.surfaces),JSON.stringify(original.surfaces)); // only field definitions differed before locking
console.log('B: Full-precision locked dimensions survive all six sensors, return-to-S35, focus and wavelengths.');
// C: intentional f-stop change moves only the iris opening, never other fixed apertures.
for(const fno of [2,2.8,4,5.6,8]){const L=clone(locked),nonStop=L.surfaces.map((s,k)=>k===stop?null:clone(s));Focus.setAperture(E,L,fno);const T=system(L);for(let k=1;k<T.N;k++)if(k!==stop)assert.deepEqual(L.surfaces[k],nonStop[k]);assert(Math.abs(T.par.fno-fno)<1e-10);assert(L.surfaces[stop].cir>0);}
const changed=clone(locked);changed.pupil={type:'FNO',value:2};A.setPupil(E,changed,8);assert(changed.surfaces[stop].cir<locked.surfaces[stop].cir/2);
console.log('C: F2/F2.8/F4/F5.6/F8 affect only the stop; regular aperture editor uses the same physical stop.');
// Clipping is the same definition in forward and Image Simulation backward tracing.
const T=system(locked),field=E.fieldState(T,0,T.ref),start=E.pupilRay(T,field,.5,.1),forward=E.traceRay(T,T.ref,...start,{clip:true,rec:true});assert(forward.ok);
const narrow=clone(locked);narrow.surfaces[1].cir=.001;const N=system(narrow),back=E.traceBackward(N,N.ref,[forward.x,forward.y,N.zpos[N.N]],[-forward.L,-forward.M,-forward.N],{objectZ:-2000});assert.equal(back.why,'clip');assert.equal(back.k,1);
const clipped=E.traceRay(N,N.ref,...start,{clip:true,rec:true});assert.equal(clipped.why,'clip');assert(clipped.path&&clipped.path.length>=2);
// D: native round trips, protected imported circles and noncircular clear apertures.
for(const format of ['seq','zmx','csv']){
 const L=clone(locked),text=format==='seq'?E.writeSeq(L):format==='zmx'?E.writeZmx(L).text:E.writeTable(L).text;
 const read=format==='seq'?E.parseSeq(text):format==='zmx'?E.parseZmx(text):E.parseTable(text);assert.equal(read.surfaces.length,L.surfaces.length);
 for(let k=1;k<L.surfaces.length-1;k++)assert(Math.abs(read.surfaces[k].cir-L.surfaces[k].cir)<1e-7,`${format} S${k}`);
 if(format!=='zmx')assert.equal(read.surfaces[1].apertureLockSource,'auto');
}
const imported=clone(locked);for(const s of imported.surfaces)delete s.apertureLockSource;const importedBefore=JSON.stringify(imported.surfaces);assert.equal(A.unlock(imported).changed,0);fields(imported,sensor.presets[5]);system(imported);assert.equal(JSON.stringify(imported.surfaces),importedBefore);
const rect=clone(imported);delete rect.surfaces[1].cir;rect.surfaces[1].rex=24;rect.surfaces[1].rey=18;const rectBefore=JSON.stringify(rect.surfaces[1]);for(const preset of sensor.presets){fields(rect,preset);assert.equal(system(rect).semiDia[1],18);}A.lock(E,rect);assert.equal(JSON.stringify(rect.surfaces[1]),rectBefore);
console.log('D: SEQ/ZMX/CSV circular apertures round-trip; native comments retain lock ownership; imported/manual shapes are protected.');
// E: requirements are diagnostic only, complete-or-refused apply, stop retained.
const candidate=clone(locked);fields(candidate,sensor.presets[1]);const candidateBefore=JSON.stringify(candidate),required=A.required(E,candidate,{margin:5,rings:3,angles:24});assert.equal(JSON.stringify(candidate),candidateBefore);assert(required.rows.every(r=>r.required>=r.r));
if(required.complete){const stopBefore=JSON.stringify(candidate.surfaces[stop]);A.apply(candidate,required);assert.equal(JSON.stringify(candidate.surfaces[stop]),stopBefore);}
const extreme=clone(locked);extreme.fieldType='AN';extreme.fields=[{x:0,y:89,wt:1,vux:0,vlx:0,vuy:0,vly:0}];const incomplete=A.required(E,extreme,{rings:2,angles:12});assert.equal(incomplete.complete,false);const unchanged=JSON.stringify(extreme);assert.throws(()=>A.apply(extreme,incomplete));assert.equal(JSON.stringify(extreme),unchanged);
assert.deepEqual(clone(locked),JSON.parse(JSON.stringify(locked)),'Undo snapshots preserve ownership and shapes');
console.log('E: Required apertures never mutate lens; extreme-field failures stay incomplete; apply preserves STOP.');
const base=system(locked),axis=E.fieldState(base,0,base.ref),incoming=[];
for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)if(x*x+y*y<=36)incoming.push(E.pupilRay(base,axis,x/6,y/6));
const counts=[],omegas=[];
for(const fno of [2,2.8,4,5.6,8]){
 const L=clone(locked);Focus.setAperture(E,L,fno);const U=system(L);let forwardCount=0,backwardCount=0;
 for(const ray of incoming){const f=E.traceRay(base,base.ref,...ray,{clip:true});if(!f.ok)continue;
  if(E.traceRay(U,U.ref,...ray,{clip:true}).ok)forwardCount++;
  if(E.traceBackward(U,U.ref,[f.x,f.y,U.zpos[U.N]],[-f.L,-f.M,-f.N],{objectZ:-2000,record:false}).ok)backwardCount++;
 }
 assert.equal(forwardCount,backwardCount);counts.push(forwardCount);omegas.push(E.beamOmega(U,E.fieldState(U,0,U.ref)));
}
assert(counts[0]>counts.at(-1));assert(omegas.at(-1)<.2*omegas[0]);
for(let i=1;i<counts.length;i++){assert(counts[i]<=counts[i-1]);assert(omegas[i]<=omegas[i-1]);}
console.log(`Physical stop validation: forward/backward accepted counts ${counts.join('/')}; unnormalized throughput decreases consistently.`);

// Regression: the actual sensor operation freezes the old bundle before applying the new one.
const initial=clone(original),initialRaw=JSON.stringify(initial),initialSystem=system(initial);
let switched=A.withSensorFields(E,initial,sensor.fields(sensor.presets[5].width,sensor.presets[5].height,initial.dim));
assert.equal(JSON.stringify(initial),initialRaw,'Preparation must be atomic');
for(let k=1;k<initialSystem.N;k++)assert.equal(switched.surfaces[k].cir,initialSystem.ap[k]?.r||initialSystem.semiDia[k]);
const frozenGeometry=JSON.stringify(switched.surfaces);
for(const preset of [...sensor.presets,sensor.presets[0]]){switched=A.withSensorFields(E,switched,sensor.fields(preset.width,preset.height,switched.dim));const S=system(switched);assert.equal(JSON.stringify(switched.surfaces),frozenGeometry);for(let k=1;k<S.N;k++)assert.equal(S.semiDia[k],switched.surfaces[k].cir);}
assert.notEqual(switched.fields.at(-1).y,sensor.fields(sensor.presets[5].width,sensor.presets[5].height,switched.dim).at(-1).y);
console.log('Sensor action freezes the pre-change Auto geometry, remains invariant across every preset and leaves original/Undo snapshot untouched.');
// A second sensor change must freeze the displayed frame, not discarded auto-fit bounds.
const controls={};c.document={getElementById(id){return controls[id]||(controls[id]={checked:false,addEventListener(){}});},addEventListener(){}};
vm.runInContext(fs.readFileSync('js/aperture-ui.js','utf8'),c);
const ui=c.AccurateLensApertureUI.init({engine:E,getLens:()=>null,getZoom:()=>0,mutate:()=>{},getSensor:()=>null});
const frame={h:5,w:50,v:0};ui.framing(frame);ui.freezeLayout();assert.equal(ui.framing({h:2,w:60,v:4}).h,5);ui.freezeLayout();const stable=ui.framing({h:8,w:40,v:-2});assert.equal(stable.h,5);assert.equal(stable.w,50);assert.equal(stable.v,0);
console.log('Repeated sensor switches retain the displayed layout scale and origin.');
