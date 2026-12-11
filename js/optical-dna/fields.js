'use strict';
const sensorDefault=Object.freeze({name:'ARRI ALEXA Mini LF Open Gate',width:36.7,height:25.54}),positions=Object.freeze([0,.2,.4,.6,.8,.9,1]);
function sensorCheck(sensor){if(!sensor||![sensor.width,sensor.height].every(v=>Number.isFinite(v)&&v>0&&v<=1000))throw Error('Invalid physical sensor');}
function at(sensor,u,v,id='arbitrary'){
 sensorCheck(sensor);if(![u,v].every(Number.isFinite)||Math.abs(u)>1||Math.abs(v)>1)throw Error('Normalized coordinates must lie in [-1,1]');
 const x=u*sensor.width/2,y=v*sensor.height/2,r=Math.hypot(x,y);return {id,normalizedSensor:[u,v],sensorMm:[x,y],imageHeightMm:r,normalizedHalfDiagonal:r/(Math.hypot(sensor.width,sensor.height)/2),azimuthDeg:r>0?Math.atan2(y,x)*180/Math.PI:null,normalization:'u=x/(width/2); v=y/(height/2); diagonal u=v=p; physical sensor target (RI), not field angle'};
}
function absolute(sensor,x,y,id='arbitrary'){sensorCheck(sensor);return at(sensor,x/(sensor.width/2),y/(sensor.height/2),id);}
function line(sensor=sensorDefault,axis='diagonal',levels=positions){if(!['horizontal','vertical','diagonal'].includes(axis))throw Error('Invalid field axis');return levels.map(p=>{if(!Number.isFinite(p)||p<0||p>1)throw Error('Invalid field percentage');return at(sensor,axis==='vertical'?0:p,axis==='horizontal'?0:p,p===0?'center':axis+'-'+String(p));});}
module.exports={sensorCheck,sensorDefault,positions,at,absolute,line};
