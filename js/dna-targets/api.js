/* UI-independent public facade; reference profiles are never edited. */
'use strict';
const T=require('./index'),D=require('../optical-dna/data');
function assignReferenceData(target,profile,recordId,options={}){return T.fromReference(target,profile,recordId,options);}
function resolveDependencies(target,profiles){let next=target;for(const dep of target.dependencies){if(next.capsules[dep.capsuleId])continue;const profile=profiles.find(p=>(p.profile?.profileHash||p.profileHash||p.profileId)===dep.profileKey);if(!profile)continue;const cap=T.reference.capture(profile,dep.recordId,{component:dep.component,shape:dep.shape});if(cap.capsuleId!==dep.capsuleId)throw Error('Dependency measurement identity does not match required capsule');next=T.revise(next,{capsules:{...next.capsules,[cap.capsuleId]:cap},dependencies:next.dependencies.map(d=>d.capsuleId===cap.capsuleId?{...d,embedded:true}:d)},'Resolved exact reference dependency');}return next;}
module.exports={...T,assignReferenceData,resolveDependencies,curves:require('./curves'),evaluate:require('./evaluate').evaluate};
