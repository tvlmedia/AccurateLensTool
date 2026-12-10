/* Honest validation inventory: engine consistency is distinguished from image validation. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');process.chdir(path.join(__dirname,'..'));
const c={};c.window=c;c.self=c;vm.createContext(c);for(const file of ['data/glass.js','data/sample.js','js/engine.js','js/render-core.js','js/image-simulation.js','js/chart-render.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
const E=c.LLE,F=require('../js/focus-search.js');
const text=`RDM;LEN "aberrated singlet"\nDIM M\nEPD 25\nWL 656.2725 587.5618 486.1327\nREF 2\nYAN 0 5 10\nSO 0 1000\nS 50 5 NBK7_SCHOTT\nSTO\nCIR 15\nS -50 50\nCIR 15\nSI 0 0\nGO`;
function system(lens){let S=E.buildSystem(lens);assert.equal(S.errors.length,0);return S;}
const singlet=E.parseSeq(text);let S=system(singlet);singlet.surfaces.at(-2).t=S.par.imgDist;S=system(singlet);
const open=E.spot(S,0,{nrd:24}),defocused=E.spot(S,0,{nrd:24,defocus:2});
F.setAperture(E,singlet,4);const stopped=S=system(singlet),small=E.spot(stopped,0,{nrd:24});assert(small.rms<open.rms*.5);
const foci=S.wl.map((_,w)=>{const ray=E.parTrace(S,w,1,1/1000);return -ray.y.at(-2)/ray.u.at(-2);});assert(Math.max(...foci)-Math.min(...foci)>.2);assert(defocused.rms>open.rms);
const ideal=E.parseSeq(c.LL_SAMPLES[1].text);ideal.surfaces[0].t=2000;F.setAperture(E,ideal,8);let I=system(ideal);ideal.surfaces.at(-2).t=I.par.imgDist;I=system(ideal);const idealSpot=E.spot(I,0,{nrd:24});assert(idealSpot.rms<.01);assert(idealSpot.rms<open.rms/20);
const grid=E.distortionGrid(I,{n:5,aspect:1.5});assert(grid.ok&&grid.worst<1);
// Compare the ray paths used by chart rendering with the existing distortion grid.
let maximumReturnError=0;
for(let f=0;f<I.lens.fields.length;f++){
 const state=E.fieldState(I,f,I.ref);if(!state)continue;const start=E.pupilRay(I,state,0,0),ray=E.traceRay(I,I.ref,...start,{clip:true});if(!ray.ok)continue;
 const back=E.traceBackward(I,I.ref,[ray.x,ray.y,I.zpos[I.N]],[-ray.L,-ray.M,-ray.N],{objectZ:-2000});assert(back.ok);
 maximumReturnError=Math.max(maximumReturnError,Math.hypot(back.x-start[0],back.y-start[1]));
}assert(maximumReturnError<1e-6);
const R=c.AccurateLensChartRender,C=c.AccurateLensRenderCore;const illuminationChecks=[];
for(let f=0;f<3;f++){
 const state=E.fieldState(I,f,I.ref);if(!state)continue;const origin=[state.img.x,state.img.y,I.zpos[I.N]],reference=E.beamOmega(I,state);let total=0;
 for(let n=0;n<32768;n++){const q=C.sample(f,n,42),h=R.lensDirection(E,I,origin,q[2],q[3]);if(h.direction[2]>=0)continue;const ray=E.traceBackward(I,I.ref,origin,h.direction,{objectZ:-2000,record:false});if(ray.ok)total+=h.cosine/h.pdf;}
 const estimate=total/32768,relativeError=Math.abs(estimate/reference-1);assert(relativeError<.01);illuminationChecks.push({field:f,reference,estimate,relativeError});
}
(async()=>{
const before=JSON.stringify(ideal);const scan=await F.scan(E,ideal,{distanceMm:2000,centerMm:0,rangeMm:1,steps:21});assert(scan.best.rmsMm<=idealSpot.rms*1.1);assert.equal(JSON.stringify(ideal),before);
const report={date:'2026-12-10',scope:'Phase 1 geometric monochrome renderer; no blanket claim of physical accuracy',measurements:{singletOpenRmsMm:open.rms,singletStoppedRmsMm:small.rms,singletDefocusedRmsMm:defocused.rms,singletChromaticFocusRangeMm:Math.max(...foci)-Math.min(...foci),doubletRmsMm:idealSpot.rms,doubletDistortionPercent:grid.worst,maximumReciprocityErrorMm:maximumReturnError,bestSampledFocusOffsetMm:scan.best.offsetMm,illuminationChecks},checks:[
[1,'partial','Small doublet spot and low distortion checked; chart renders. No independent full-image sharpness reference.'],
[2,'partial','Aberrated singlet geometric spots and wavelength-dependent paraxial focus checked; colour image rendering unavailable.'],
[3,'pass','Physical sensor pixel coordinates change with gate size; output resolution independent. check-image-setup.cjs'],
[4,'pass','Reducing actual physical singlet stop reduces geometric RMS spot.'],
[5,'pass','Analytic physical aperture throughput checks in check-radiometry.cjs; no successful-ray normalization.'],
[6,'partial','Clipping, zero contributions and visible vignetting implemented; full off-axis relIllum comparison pending.'],
[7,'pass','Sensor-plane displacement enlarges the aberrated singlet spot; rendered plane uses same actual offset.'],
[8,'partial','Low-distortion grid and reciprocal paths checked; automated full rendered-chart grid extraction pending.'],
[9,'pass','Same irradiance integrator agrees with the existing beamOmega basis of relIllum within 1% at three doublet field points; this is a representative internal check, not validation of every lens.'],
[10,'pending','Backward/forward reciprocity passed; full rendered point-source versus forward spot distribution not completed.'],
[11,'pending','Existing PSF adapter checked; no wave-optics image renderer.'],
[12,'partial','Deterministic sample splitting and worker counts checked; statistically quantified image convergence still pending.'],
[13,'pass','90 reciprocal rays, 1e-6 lens-unit position / 1e-9 direction tolerances. check-backward.cjs']
].map(([id,status,evidence])=>({id,status,evidence})),additionalChecks:['Raw physical image inversion and upright display are distinct; asymmetric source texture test passes.','Object-plane UV, tilt and offsets tested.','Chart fit uses finite-distance paraxial magnification without prescription changes.','Model glass, missing absorption, unsupported coatings and unsupported backward geometries are explicit.']};
fs.writeFileSync('docs/OPTICAL-VALIDATION.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.measurements,null,2));console.log('Report generated; partial/pending checks are NOT passed.');
})().catch(error=>{console.error(error);process.exitCode=1;});
