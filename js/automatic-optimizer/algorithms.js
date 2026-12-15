'use strict';
const D=require('../optical-dna/data');
const version='bounded-poll/1.0.0';
function settings(input={},ids=[]){
 const c={kind:'coordinate',order:ids,initialStep:.2,steps:{},minStep:.001,maxStep:.4,reduction:.5,expansion:1,opportunistic:false,directions:[],successfulDirection:true,numericalParameterResolution:.00001,...D.clone(input)};
 if(Object.keys(c).some(k=>!['kind','order','initialStep','steps','minStep','maxStep','reduction','expansion','opportunistic','directions','successfulDirection','numericalParameterResolution'].includes(k))||!['coordinate','pattern'].includes(c.kind))throw Error('Unsupported bounded search algorithm/settings');
 if(!Array.isArray(c.order)||c.order.length!==ids.length||new Set(c.order).size!==ids.length||ids.some(id=>!c.order.includes(id)))throw Error('Explicit ordering must contain every selected independent coordinate once');
 for(const x of [c.initialStep,c.minStep,c.maxStep,c.numericalParameterResolution])if(!Number.isFinite(x)||x<=0||x>1)throw Error('Search steps/resolution must lie in (0,1]');
 if(c.minStep>c.initialStep||c.initialStep>c.maxStep||!(c.reduction>0&&c.reduction<1)||!(c.expansion>=1&&c.expansion<=2)||typeof c.opportunistic!=='boolean'||typeof c.successfulDirection!=='boolean')throw Error('Invalid mesh adaptation');
 for(const [id,v]of Object.entries(c.steps))if(!ids.includes(id)||!(v>=c.minStep&&v<=c.maxStep))throw Error('Invalid parameter-specific step');
 if(!Array.isArray(c.directions)||c.directions.length>32||c.directions.some(a=>!Array.isArray(a)||a.length!==ids.length||!a.every(Number.isFinite)||!a.some(x=>x!==0)||a.some(x=>Math.abs(x)>1)))throw Error('Combined directions require bounded nonzero normalized components');
 if(c.kind==='coordinate'&&c.directions.length)throw Error('Combined directions belong to pattern search');
 return c;
}
function initialize(ids,vector,c){return {version,ids:[...ids],x:[...vector],steps:ids.map(id=>c.steps[id]??c.initialStep),iteration:0,stall:0,lastDisplacement:null,visited:{},poll:null,pollCursor:0,pollRows:[],incumbent:null,termination:null};}
function directions(state,c){const out=[];for(const id of c.order){const a=state.ids.map(x=>x===id?1:0);out.push(a,a.map(v=>-v));}if(c.kind==='pattern'){for(const a of c.directions)out.push(a,a.map(v=>-v));if(c.successfulDirection&&state.lastDisplacement?.some(x=>x!==0)){const m=Math.max(...state.lastDisplacement.map(Math.abs));const a=state.lastDisplacement.map(x=>x/m);out.unshift(a,a.map(x=>-x));}}return out;}
function poll(state,c){const seen=new Set(),out=[];for(const direction of directions(state,c)){const x=state.x.map((v,i)=>v+direction[i]*state.steps[i]);if(x.some(v=>v<0||v>1))continue;const key=D.hash(x);if(seen.has(key)||x.every((v,i)=>v===state.x[i]))continue;seen.add(key);out.push({x,direction,steps:[...state.steps],key});}return out;}
function advance(state,c,rows,better){let winner=state.incumbent;for(const r of rows){if(better(r,winner).accept){winner=r;if(c.opportunistic)break;}}
 const success=!!winner&&winner!==state.incumbent,old=[...state.x];if(success){state.x=[...winner.vector];state.incumbent=winner;state.lastDisplacement=state.x.map((v,i)=>v-old[i]);state.stall=0;state.steps=state.steps.map(v=>Math.min(c.maxStep,v*c.expansion));}else{state.stall++;state.lastDisplacement=null;state.steps=state.steps.map(v=>v*c.reduction);}
 state.iteration++;state.poll=null;state.pollCursor=0;state.pollRows=[];
 if(!success&&rows.length&&rows.every(r=>['invalid_geometry','unresolved_compensator','failed','blocked'].includes(r.status))&&state.steps.every(v=>v<c.minStep))state.termination='no_valid_candidates_in_explored_neighborhood';else if(state.steps.every(v=>v<c.numericalParameterResolution))state.termination='numerical_resolution_reached';else if(state.steps.every(v=>v<c.minStep))state.termination='minimum_search_step_reached';
 return {success,winner:success?winner:null,previous:old,current:[...state.x],steps:[...state.steps]};}
module.exports={version,settings,initialize,directions,poll,advance};
