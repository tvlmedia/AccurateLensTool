/* Audit/benchmark only: no renderer, image kernels or application feature. */
const fs=require('node:fs'),assert=require('node:assert/strict'),os=require('node:os'),{performance}=require('node:perf_hooks');
process.chdir(require('node:path').join(__dirname,'..'));
const c={};c.window=c;c.self=c;for(const f of ['data/glass.js','data/sample.js','js/engine.js'])new Function('window','self','module',fs.readFileSync(f,'utf8')).call(c,c,c,undefined);
const E=c.LLE,A=require('../js/apertures.js'),clone=x=>JSON.parse(JSON.stringify(x));
const lens=E.parseSeq(c.LL_SAMPLES[2].text);A.lock(E,lens);lens.fieldType='OB';lens.fields=Array.from({length:21},(_,i)=>({x:0,y:300*i/20,wt:1,vux:0,vlx:0,vuy:0,vly:0}));lens.surfaces[0].t=2000;
let focus=E.buildSystem(lens);lens.surfaces.at(-2).t=focus.par.imgDist;focus=E.buildSystem(lens);
const frozen=JSON.stringify(lens),source=clone(lens);source.surfaces[0].t=3000;
const t0=performance.now(),S=E.buildSystem(source);assert(!S.errors.length);assert.equal(S.zpos[S.N],focus.zpos[focus.N]);
const states=source.fields.map((_,i)=>E.fieldState(S,i,S.ref));assert(states.every(Boolean));const setupMs=performance.now()-t0;
function radical(n){let a=0,b=.5;while(n){a+=(n&1)*b;n>>>=1;b*=.5;}return a;}
const pupil=Array.from({length:4096},(_,i)=>{const r=Math.sqrt((i+.5)/4096),a=2*Math.PI*radical(i);return [r*Math.cos(a),r*Math.sin(a)];});
function pass(options={clip:true}){const t=performance.now();let accepted=0,skew=0,sum=0;const fields=[];
 for(const field of states){let n=0,x=0,y=0,xx=0,yy=0;for(const [u,v]of pupil){const q=E.pupilRay(S,field,u,v),r=E.traceRay(S,S.ref,...q,options);if(!r.ok)continue;accepted++;n++;if(Math.abs(q[0]*q[4]-q[1]*q[3])>1e-8)skew++;x+=r.x;y+=r.y;xx+=r.x*r.x;yy+=r.y*r.y;sum+=r.x+r.y;}fields.push({accepted:n,centroid:n?[x/n,y/n]:null,rmsXY:n?[Math.sqrt(Math.max(0,xx/n-(x/n)**2)),Math.sqrt(Math.max(0,yy/n-(y/n)**2))]:null});}
 return {ms:performance.now()-t,attempted:86016,accepted,skew,checksum:sum,fields};}
pass();pass();const runs=Array.from({length:7},()=>pass()),sorted=runs.map(r=>r.ms).sort((a,b)=>a-b),mid=runs[0];assert(mid.accepted>10000);assert(mid.skew>1000);assert(mid.fields[0].rmsXY.every(x=>x>0));assert.equal(JSON.stringify(lens),frozen);
const pol=pass({clip:true,pol:'bare'}),unclipped=pass({clip:false});assert(unclipped.accepted>mid.accepted);
// Same object point, different sensor position changes intersection spread.
const state=states[0];function rms(defocus){let n=0,x=0,y=0,xx=0,yy=0;for(const [u,v]of pupil){const r=E.tracePupil(S,state,u,v,{clip:true,defocus});if(r.ok){n++;x+=r.x;y+=r.y;xx+=r.x*r.x;yy+=r.y*r.y;}}return Math.sqrt((xx+yy)/n-(x*x+y*y)/(n*n));}
const sensorOffsets=[-1,0,1].map(offset=>({offsetMm:offset,rmsMm:rms(offset)}));assert(sensorOffsets[0].rmsMm!==sensorOffsets[2].rmsMm);
// Independent rotation check of paired rays, not a resampled/rotated kernel.
const rotated=clone(source);rotated.fields=source.fields.map(f=>({...f,x:-f.y,y:0}));const R=E.buildSystem(rotated),rotState=E.fieldState(R,20,R.ref);let rotationMaxErrorMm=0,rotationCompared=0;
for(const [u,v]of pupil.slice(0,512)){const a=E.tracePupil(S,states[20],u,v,{clip:true}),b=E.tracePupil(R,rotState,-v,u,{clip:true});assert.equal(a.ok,b.ok);if(a.ok){rotationCompared++;rotationMaxErrorMm=Math.max(rotationMaxErrorMm,Math.hypot(b.x+a.y,b.y-a.x));}}
assert(rotationCompared>100);assert(rotationMaxErrorMm<1e-8);
const report={date:'2026-12-10',runtime:process.version,platform:os.platform(),cpu:os.cpus()[0].model,scope:'Node CPU, monochromatic forward geometry with pupil generation and clip:true, no path recording, texture sampling, worker overhead, histogram or radiometry; NOT browser FPS or independent physical validation',system:'sample-double-Gauss f50; physical apertures locked before finite conjugate change; sensor paraxially focused at 2000 mm, point sources at 3000 mm',fields:21,pupilSamplesPerField:4096,primaryRaysPerWavelength:86016,sourceMaxHeightMm:300,setupMs,rotationCompared,rotationMaxErrorMm,medianMs:sorted[3],millionAttemptsPerSecond:86.016/sorted[3],minMs:sorted[0],maxMs:sorted.at(-1),accepted:mid.accepted,acceptedSkewRays:mid.skew,unclippedAccepted:unclipped.accepted,polarizationSingleRunMs:pol.ms,sensorOffsets,fieldMoments:mid.fields,timingsMs:runs.map(r=>r.ms)};
fs.writeFileSync('docs/BOKEH-AUDIT-BENCHMARK.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({...report,fieldMoments:undefined},null,2));
