'use strict';
const D=require('./data'),Q=require('./quality'),A=require('./adapters');
function settings(def,raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Convergence options required');for(const k of Object.keys(raw))if(!['levels','absoluteTolerance','relativeTolerance','nearZeroFloor','axis'].includes(k))throw Error('Unknown convergence option '+k);
 const axis=raw.axis||({mtf:'pupilGrid',bokeh:'rays',character:'rays',pupil:'rays',psf:'psfMaxN'}[def.family]);if(!axis)throw Object.assign(Error('No exposed refinement axis for this adapter'),{state:'unsupported'});
 if(axis!==({mtf:'pupilGrid',bokeh:'rays',character:'rays',pupil:'rays',psf:'psfMaxN'}[def.family]))throw Error('Wrong refinement axis for metric');
 const levels=raw.levels;if(!Array.isArray(levels)||levels.length<2||levels.length>6||levels.some((v,i)=>!Number.isInteger(v)||v<=0||i>0&&v<=levels[i-1]))throw Error('Convergence levels must strictly increase (2–6 levels)');
 const fallback=Q.defaultsFor(def.id),tolerances={absoluteTolerance:raw.absoluteTolerance??fallback.absoluteTolerance,relativeTolerance:raw.relativeTolerance??fallback.relativeTolerance,nearZeroFloor:raw.nearZeroFloor??fallback.nearZeroFloor};Q.compare(0,0,tolerances);return {axis,levels:levels.slice(),...tolerances};
}
function comparable(value,def){if(def.family==='character')return require('./character').comparable(def.id,value);return def.id==='bokeh.moment_orientation'?{angleDeg:value.defined?value.angleDeg:null}:value;}
async function run(context,def,opts,hooks,bare){
 const plan=settings(def,opts.convergence),levels=[];for(const budget of plan.levels){A.stop(hooks.signal);const r=await bare(context,def.id,{...opts,convergence:undefined,[plan.axis]:budget},hooks);levels.push({budget,attempted:r.sampling.attempted??null,accepted:r.sampling.accepted??null,value:r.value,quality:r.quality,sampling:r.sampling});if(r.quality.status==='cancelled')return r;}
 const comparisons=[];for(let i=1;i<levels.length;i++){try{if(levels[i-1].value===null||levels[i].value===null)throw Error('Missing/limited measurement');comparisons.push({from:levels[i-1].budget,to:levels[i].budget,...(def.family==='character'?require('./character').compare(def.id,levels[i-1].value,levels[i].value,plan):Q.compare(comparable(levels[i-1].value,def),comparable(levels[i].value,def),plan))});}catch(error){comparisons.push({from:levels[i-1].budget,to:levels[i].budget,passed:false,reason:error.message});}}
 const last=await bare(context,def.id,{...opts,convergence:undefined,[plan.axis]:plan.levels.at(-1)},hooks),answer=D.clone(last),passed=comparisons.every(c=>c.passed),eligible=['unconverged','valid'].includes(last.quality.status)&&!last.quality.flags.includes('FFT_sampling_limited')&&!last.quality.flags.includes('descriptor_unqualified');
 answer.convergence={checked:true,method:'nested deterministic prefixes or explicit pupil/FFT refinements; all consecutive comparisons required',plan,levels,comparisons,passed:passed&&eligible};
 if(eligible){answer.quality.status=passed?'valid':'unconverged';answer.quality.flags=answer.quality.flags.filter(f=>f!=='convergence_not_checked');if(!passed)answer.quality.flags.push('refinement_tolerance_not_met');}
 return answer;
}
module.exports={settings,run};
