'use strict';
const statuses=Object.freeze(['valid','insufficient_sampling','unconverged','invalid_geometry','unsupported','not_evaluated','calculation_failed','cancelled']);
function quality(status='valid',flags=[]){if(!statuses.includes(status))throw Error('Invalid quality status');return {status,flags:[...new Set(flags)]};}
function compare(a,b,{absoluteTolerance=0,relativeTolerance=0,nearZeroFloor=1e-12}={}){
 if(![absoluteTolerance,relativeTolerance,nearZeroFloor].every(Number.isFinite)||absoluteTolerance<0||relativeTolerance<0||nearZeroFloor<=0)throw Error('Invalid convergence tolerances');
 const pairs=[];
 function walk(x,y,path){if(typeof x==='number'&&typeof y==='number'){if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('Nonfinite convergence data');const difference=path.endsWith('.angleDeg')?Math.min(Math.abs(y-x)%180,180-Math.abs(y-x)%180):Math.abs(y-x),scale=Math.max(Math.abs(x),Math.abs(y),nearZeroFloor),threshold=absoluteTolerance+relativeTolerance*scale;if(![difference,scale,threshold,difference/scale].every(Number.isFinite))throw Error('Convergence difference exceeds finite numeric range');pairs.push({path,absoluteDifference:difference,relativeDifference:difference/scale,threshold,passed:difference<=threshold});return;}
  if((x===null&&y===null)||(typeof x==='string'&&x===y)||(typeof x==='boolean'&&x===y))return;
  if(Array.isArray(x)&&Array.isArray(y)&&x.length===y.length){x.forEach((v,i)=>walk(v,y[i],path+'['+i+']'));return;}
  if(x&&y&&typeof x==='object'&&typeof y==='object'&&Object.keys(x).sort().join('\0')===Object.keys(y).sort().join('\0')){for(const k of Object.keys(x).sort())walk(x[k],y[k],path+'.'+k);return;}
  throw Error('Incompatible or undefined convergence values at '+path);
 }
 walk(a,b,'value');if(!pairs.length)throw Error('No numeric convergence values');return {passed:pairs.every(p=>p.passed),maxAbsoluteDifference:Math.max(...pairs.map(p=>p.absoluteDifference)),maxRelativeDifference:Math.max(...pairs.map(p=>p.relativeDifference)),absoluteTolerance,relativeTolerance,nearZeroFloor,components:pairs};
}
function defaultsFor(id){
 if(['bokeh.character.moments','bokeh.character.directional','bokeh.character.normalization'].includes(id))return {absoluteTolerance:.001,relativeTolerance:0,nearZeroFloor:1e-8};
 if(['bokeh.character.radial_profiles','bokeh.character.directional_profiles'].includes(id))return {absoluteTolerance:.03,relativeTolerance:0,nearZeroFloor:1e-8};
 if(id==='bokeh.character.energy_curve')return {absoluteTolerance:.01,relativeTolerance:0,nearZeroFloor:1e-8};
 if(id==='bokeh.character.acceptance')return {absoluteTolerance:.002,relativeTolerance:.01,nearZeroFloor:1e-12};
 if(id==='bokeh.character.anisotropy')return {absoluteTolerance:.005,relativeTolerance:0,nearZeroFloor:1e-8};
 if(id==='bokeh.character.orientation')return {absoluteTolerance:.2,relativeTolerance:0,nearZeroFloor:1e-8};
 if(id==='bokeh.character.higher_moments')return {absoluteTolerance:.03,relativeTolerance:.02,nearZeroFloor:1e-8};
 if(id.startsWith('bokeh.character.'))return {absoluteTolerance:.001,relativeTolerance:.01,nearZeroFloor:1e-6};
 if(id.startsWith('sharpness.mtf'))return {absoluteTolerance:.01,relativeTolerance:0,nearZeroFloor:1e-12};
 if(id==='bokeh.relative_energy')return {absoluteTolerance:1e-10,relativeTolerance:.01,nearZeroFloor:1e-12};
 if(id==='bokeh.centroid')return {absoluteTolerance:1e-4,relativeTolerance:.01,nearZeroFloor:1e-4};
 if(id==='bokeh.second_moments')return {absoluteTolerance:1e-6,relativeTolerance:.01,nearZeroFloor:1e-6};
 if(id==='bokeh.moment_axes')return {absoluteTolerance:1e-3,relativeTolerance:.01,nearZeroFloor:1e-3};
 if(id==='bokeh.moment_orientation')return {absoluteTolerance:.1,relativeTolerance:0,nearZeroFloor:1e-12};
 if(id.includes('acceptance'))return {absoluteTolerance:.002,relativeTolerance:.01,nearZeroFloor:1e-4};
 return {absoluteTolerance:1e-6,relativeTolerance:.01,nearZeroFloor:1e-10};
}
module.exports={statuses,quality,compare,defaultsFor};
