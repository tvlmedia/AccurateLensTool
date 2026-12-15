'use strict';
const D=require('../optical-dna/data');
function summarize(result,scales={}){
 if(!result)return {classification:'unevaluated',qualified:false,feasible:false,merit:null,diagnostic:null,violations:[],unknown:[],comparisonKey:null};
 const rows=result.constraints.rows.filter(r=>r.status!=='not_evaluated'),unknown=rows.filter(r=>!['satisfied','violated'].includes(r.status)).map(r=>r.id),violations=rows.map(r=>{const values=r.violations?.filter(v=>Number.isFinite(v.magnitude))||[],scale=scales[r.id];return {id:r.id,status:r.status,magnitude:values.length?Math.max(...values.map(v=>v.magnitude)):null,normalized:scale>0&&values.length?Math.max(...values.map(v=>v.magnitude))/scale:null,scale:scale??null,units:r.constraint?.units||null};});
 const qualified=result.quality.status==='qualified'&&result.completeness.complete,feasible=qualified&&result.constraints.status==='satisfied'&&Number.isFinite(result.characterMerit);
 return {classification:feasible?'qualified_feasible':qualified&&result.constraints.status==='violated'?'qualified_infeasible':'incomplete_unverified',qualified,feasible,merit:feasible?result.characterMerit:null,diagnostic:Number.isFinite(result.partialDiagnosticMerit)?result.partialDiagnosticMerit:null,comparisonKey:result.comparisonKey,quality:result.quality.status,constraints:result.constraints.status,violations,unknown,objectives:result.objectives.map(o=>({id:o.objectiveId,qualified:o.qualified,contribution:o.weightedContribution,loss:o.loss})),coverage:rows.filter(r=>['required_fields','relative_illumination','pupil_acceptance'].includes(r.kind)).map(r=>({id:r.id,status:r.status}))};
}
function threshold(c,a,b){return Math.max(c.absoluteImprovement,c.relativeImprovement*Math.max(Math.abs(a||0),Math.abs(b||0)),c.noiseMultiplier*c.demonstratedMeritVariation);}
function accept(candidate,incumbent,c){
 if(!candidate||candidate.status!=='evaluated')return {accept:false,reason:candidate?.status||'missing_evaluation'};
 const a=candidate.summary,b=incumbent?.summary;
 if(b&&a.comparisonKey!==b.comparisonKey)return {accept:false,reason:'incompatible_evaluation_configuration'};
 if(a.feasible){if(!b?.feasible)return {accept:true,reason:'qualified_feasible_candidate'};const delta=b.merit-a.merit,t=threshold(c,b.merit,a.merit);return {accept:delta>t,reason:delta>t?'meaningful_compatible_merit_reduction':delta>0?'uncertain_below_numerical_threshold':'no_merit_improvement',rawReduction:delta,minimumMeaningfulReduction:t};}
 if(b?.feasible)return {accept:false,reason:'mandatory_constraints_or_quality_not_satisfied'};
 if(c.mode!=='restoration')return {accept:false,reason:'incomplete_or_infeasible_not_ranked'};
 if(!b)return {accept:false,reason:'restoration_requires_baseline'};if(b.qualified&&!a.qualified)return {accept:false,reason:'measurement_qualification_degraded'};
 const av=a.violations,bv=b.violations;
 if(D.canonical(a.unknown)!==D.canonical(b.unknown))return {accept:false,reason:'unknown_constraint_set_changed'};
 if(a.unknown.length&&!c.allowLimitedExperimental)return {accept:false,reason:'unverified_constraints'};
 // A fixed violation vector is compared componentwise. No scalar sum can hide a worse component.
 let improvement=false;for(const x of bv){const y=av.find(v=>v.id===x.id);if(!y||x.status==='satisfied'&&y.status!=='satisfied')return {accept:false,reason:'constraint_worsened'};if(x.status==='violated'){if(!Number.isFinite(x.normalized)||!Number.isFinite(y.normalized))return {accept:false,reason:'missing_explicit_violation_scale_or_measurement'};if(y.normalized>x.normalized+c.violationTolerance)return {accept:false,reason:'constraint_violation_worsened'};if(x.normalized-y.normalized>c.violationTolerance)improvement=true;}}
 if(!a.qualified&&!c.allowLimitedExperimental)return {accept:false,reason:'incomplete_measurements'};
 return {accept:improvement,reason:improvement?'componentwise_restoration_only_no_feasibility_claim':'no_componentwise_restoration'};
}
function verify(pairs,c){if(!pairs.length)return {classification:'incomplete_verification',pairedMeritReductions:[],observedBaselineRange:null,minimumMeaningfulReduction:null,seeds:[],physicalValidation:false};const differences=[],unknown=[],violated=[];for(const p of pairs){if(!p.baseline?.summary||!p.candidate?.summary||p.baseline.summary.comparisonKey!==p.candidate.summary.comparisonKey){unknown.push('incompatible_or_missing_pair');continue;}if(p.candidate.summary.constraints==='violated')violated.push(p.seed);if(!p.baseline.summary.feasible||!p.candidate.summary.feasible){unknown.push(p.seed);continue;}differences.push(p.baseline.summary.merit-p.candidate.summary.merit);}
 const values=pairs.flatMap(p=>[p.baseline?.summary.merit,p.candidate?.summary.merit]).filter(Number.isFinite),variation=values.length?Math.max(...pairs.map(p=>p.baseline?.summary.merit).filter(Number.isFinite))-Math.min(...pairs.map(p=>p.baseline?.summary.merit).filter(Number.isFinite)):null,min=values.length?threshold(c,Math.max(...values),Math.min(...values)):null;
 const meaningful=differences.length===pairs.length&&differences.every(d=>d>Math.max(min,c.noiseMultiplier*(variation||0)));
 return {classification:violated.length?'constraint_violation_discovered':unknown.length?'incomplete_verification':meaningful?'independently_verified_numerical_improvement':differences.some(d=>d<=0)?'improvement_not_reproduced':differences.some(d=>d>0)?'provisional_improvement':'no_demonstrated_improvement',pairedMeritReductions:differences,observedBaselineRange:variation,minimumMeaningfulReduction:min,seeds:pairs.map(p=>p.seed),physicalValidation:false};
}
module.exports={summarize,accept,threshold,verify};
