/* Numerical detectors only. No optical tracing, display transfer or shape reconstruction. */
'use strict';
const M=require('./moments'),D=require('./data'),Q=require('./quality');
const version='bokeh-response-map/1.0.0';
function grid(bounds,width,height=width){
 if(!Array.isArray(bounds)||bounds.length!==4||!bounds.every(Number.isFinite)||bounds[2]<=bounds[0]||bounds[3]<=bounds[1])throw Error('Bounds must be [xmin,ymin,xmax,ymax] in mm');
 if(![width,height].every(n=>Number.isInteger(n)&&n>=2&&n<=2048))throw Error('Raster dimensions must be integers 2–2048');
 return {boundsMm:bounds.slice(),width,height,pitchMm:[(bounds[2]-bounds[0])/width,(bounds[3]-bounds[1])/height],coordinateConvention:'row-major; row 0 at ymin; +x right, +y increasing row; values are integrated cell contributions, not irradiance samples'};
}
function sum(a){let s=0,c=0;for(const x of a){const y=x-c,t=s+y;c=(t-s)-y;s=t;}return s;}
function create(bounds,width,height=width,{method='nearest',sensor={width:36.7,height:25.54}}={}){
 if(!['nearest','bilinear'].includes(method))throw Error('Unsupported accumulation kernel');
 if(![sensor.width,sensor.height].every(x=>Number.isFinite(x)&&x>0))throw Error('Invalid physical sensor');
 const g=grid(bounds,width,height),a={...g,method,sensor:{...sensor},optical:new Float64Array(width*height),sensorClipped:new Float64Array(width*height),direct:M.accumulator(),sensorDirect:M.accumulator(),insideDirect:M.accumulator(),sensorInsideDirect:M.accumulator(),accepted:0,insideSensor:0,outsideBounds:0,sensorOutsideBounds:0,total:0,sensorTotal:0,lost:0,sensorLost:0,squared:0,extrema:[Infinity,Infinity,-Infinity,-Infinity]};return a;
}
function deposit(values,a,x,y,w){
 const {width:W,height:H,pitchMm:[dx,dy],boundsMm:[xmin,ymin]}=a;
 if(a.method==='nearest'){const i=Math.min(W-1,Math.floor((x-xmin)/dx)),j=Math.min(H-1,Math.floor((y-ymin)/dy));values[j*W+i]+=w;return;}
 // A tent kernel on cell centres; clamp its outside taps to the edge cell.
 // Physical sample membership is decided BEFORE splatting. No energy leaks across bounds.
 const u=(x-xmin)/dx-.5,v=(y-ymin)/dy-.5,i=Math.floor(u),j=Math.floor(v),fx=u-i,fy=v-j;
 for(let b=0;b<2;b++)for(let c=0;c<2;c++)values[Math.max(0,Math.min(H-1,j+b))*W+Math.max(0,Math.min(W-1,i+c))]+=w*(c?fx:1-fx)*(b?fy:1-fy);
}
function add(a,x,y,w){
 if(![x,y,w].every(Number.isFinite)||w<0)throw Error('Invalid physical intersection/contribution');
 a.accepted++;a.total+=w;a.squared+=w*w;if(!Number.isFinite(a.total)||!Number.isFinite(a.squared))throw Error('Contribution overflow');M.add(a.direct,x,y,w);
 a.extrema=[Math.min(a.extrema[0],x),Math.min(a.extrema[1],y),Math.max(a.extrema[2],x),Math.max(a.extrema[3],y)];
 const sensor=Math.abs(x)<=a.sensor.width/2&&Math.abs(y)<=a.sensor.height/2;
 if(sensor){a.insideSensor++;a.sensorTotal+=w;M.add(a.sensorDirect,x,y,w);}
 const [xmin,ymin,xmax,ymax]=a.boundsMm;
 if(x<xmin||x>xmax||y<ymin||y>ymax){a.outsideBounds++;a.lost+=w;if(sensor){a.sensorOutsideBounds++;a.sensorLost+=w;}return;}
 deposit(a.optical,a,x,y,w);M.add(a.insideDirect,x,y,w);
 if(sensor){deposit(a.sensorClipped,a,x,y,w);M.add(a.sensorInsideDirect,x,y,w);}
}
function moments(map){const a=M.accumulator(),g=grid(map.boundsMm,map.width,map.height);if(!map.values||map.values.length!==g.width*g.height)throw Error('Invalid map values');for(let j=0;j<g.height;j++)for(let i=0;i<g.width;i++){const w=map.values[j*g.width+i];if(w)M.add(a,g.boundsMm[0]+(i+.5)*g.pitchMm[0],g.boundsMm[1]+(j+.5)*g.pitchMm[1],w);}return M.finish(a);}
function finish(a,{retain=true,attempted=a.accepted,weighting={model:'caller-supplied nonnegative relative contributions; not calibrated radiometry'}}={}){
 if(!Number.isInteger(attempted)||attempted<a.accepted)throw Error('Attempted count below accepted count');
 const make=(values,mode,total,lost,direct,inBounds)=>{const accumulated=sum(values),scale=Math.max(total,Number.MIN_VALUE),residual=total-accumulated-lost,tolerance=128*Number.EPSILON*Math.max(1,attempted)*scale;
 const map={responseMapVersion:version,...grid(a.boundsMm,a.width,a.height),responseMode:mode,accumulationMethod:a.method,weighting,totalContribution:total,accumulatedContribution:accumulated,truncatedContribution:lost,conservation:{residual,tolerance,passed:Math.abs(residual)<=tolerance},directMoments:M.finish(direct),inBoundsDirectMoments:M.finish(inBounds),values:Array.from(values)};
 map.rasterMoments=moments(map);map.quality={status:lost>0?'unconverged':total>0?'unconverged':'insufficient_sampling',flags:[...(lost>0?['numerical_truncation']:[]),...(total>0?['sampling_and_raster_convergence_not_checked']:['no_positive_contribution'])]};if(!retain)map.values=null;return map;};
 return {responseVersion:version,optical:make(a.optical,'unclipped-optical',a.total,a.lost,a.direct,a.insideDirect),sensor:make(a.sensorClipped,'sensor-clipped',a.sensorTotal,a.sensorLost,a.sensorDirect,a.sensorInsideDirect),energy:{acceptedOptical:a.total,insideNumerical:a.total-a.lost,outsideNumerical:a.lost,insideSensor:a.sensorTotal,outsideSensor:a.total-a.sensorTotal,sensorInsideNumerical:a.sensorTotal-a.sensorLost,sensorOutsideNumerical:a.sensorLost,interpretation:'Raw sums of supported ray contributions. Divide by attempted rays for the Monte Carlo mean; never normalized to hide sensor/numerical loss.'},sampling:{attempted,accepted:a.accepted,sensorContained:a.insideSensor,numericallyOutside:a.outsideBounds,sensorNumericallyOutside:a.sensorOutsideBounds,effectiveOpticalSamples:a.squared>0?a.total*a.total/a.squared:0},sampledExtremaMm:a.accepted?a.extrema:null,supportClaim:'No finite ray set certifies complete continuous physical support; truncation counts apply to traced samples only'};
}
function paddedBounds(extrema,{margin=.1,minSpanMm=.01}={}){if(!extrema||extrema.length!==4||!extrema.every(Number.isFinite)||!Number.isFinite(margin)||margin<0||!Number.isFinite(minSpanMm)||minSpanMm<=0)throw Error('Invalid sampled bounds policy');const [x0,y0,x1,y1]=extrema,w=Math.max(minSpanMm,x1-x0),h=Math.max(minSpanMm,y1-y0);return [(x0+x1)/2-w*(.5+margin),(y0+y1)/2-h*(.5+margin),(x0+x1)/2+w*(.5+margin),(y0+y1)/2+h*(.5+margin)];}
// Piecewise-constant cell area integration. Conserves mass on overlapping physical support.
function resample(map,bounds,width,height=width){
 const target=grid(bounds,width,height);if(!map.values)throw Error('Map values not retained');const out=new Float64Array(width*height),[sx,sy]=map.pitchMm,[tx,ty]=target.pitchMm;
 for(let j=0;j<map.height;j++)for(let i=0;i<map.width;i++){const w=map.values[j*map.width+i];if(!w)continue;const x0=map.boundsMm[0]+i*sx,y0=map.boundsMm[1]+j*sy,x1=x0+sx,y1=y0+sy;
  for(let b=Math.max(0,Math.floor((y0-bounds[1])/ty));b<Math.min(height,Math.ceil((y1-bounds[1])/ty));b++)for(let c=Math.max(0,Math.floor((x0-bounds[0])/tx));c<Math.min(width,Math.ceil((x1-bounds[0])/tx));c++){const overlap=Math.max(0,Math.min(x1,bounds[0]+(c+1)*tx)-Math.max(x0,bounds[0]+c*tx))*Math.max(0,Math.min(y1,bounds[1]+(b+1)*ty)-Math.max(y0,bounds[1]+b*ty));out[b*width+c]+=w*overlap/(sx*sy);}}
 return {...target,values:Array.from(out),inputContribution:sum(map.values),totalContribution:map.totalContribution??map.inputContribution??sum(map.values),accumulatedContribution:sum(out),method:'exact overlap of piecewise-constant source and destination cells; no interpolation of brightness'};
}
function encircled(map,radiiMm,center=map.rasterMoments?.centroidMm||moments(map)?.centroidMm){
 if(!center||!map.values||!Array.isArray(radiiMm)||radiiMm.some((r,i)=>!Number.isFinite(r)||r<0||i>0&&r<radiiMm[i-1]))throw Error('Invalid encircled-energy request');const accumulated=sum(map.values),total=map.totalContribution??map.inputContribution??accumulated,energy=radiiMm.map(()=>0);
 for(let j=0;j<map.height;j++)for(let i=0;i<map.width;i++){const d=Math.hypot(map.boundsMm[0]+(i+.5)*map.pitchMm[0]-center[0],map.boundsMm[1]+(j+.5)*map.pitchMm[1]-center[1]),w=map.values[j*map.width+i];for(let k=0;k<radiiMm.length;k++)if(d<=radiiMm[k])energy[k]+=w;}
 return {centerMm:center.slice(),radiiMm:radiiMm.slice(),fractions:total>0?energy.map(w=>w/total):null,totalContribution:total,accumulatedContribution:accumulated,numericalCaptureFraction:total>0?accumulated/total:null,definition:'cell-centre radial integration normalized by total physical contribution when available, not by truncated captured energy; geometric, not diffraction PSF; radius uncertainty up to half cell diagonal'};
}
function compare(a,b,{boundsMm=a.boundsMm,width=32,height=width}={}){
 const x=resample(a,boundsMm,width,height),y=resample(b,boundsMm,width,height),sx=sum(x.values),sy=sum(y.values);if(!(sx>0&&sy>0))return {status:'insufficient_sampling',totalVariation:null};let l1=0;for(let i=0;i<x.values.length;i++)l1+=Math.abs(x.values[i]/sx-y.values[i]/sy);return {status:'measured',totalVariation:l1/2,comparisonGrid:grid(boundsMm,width,height),overlapFractions:[sx/sum(a.values),sy/sum(b.values)],method:'conservative area resampling then unit-energy total variation; reports overlap rather than silently accepting crop'};
}
function validate(response){
 try{
  D.jsonSafe(response);if(response.responseVersion!==version)throw Error('Unsupported response version');
  const s=response.sampling;if(!s||['attempted','accepted','sensorContained','numericallyOutside','sensorNumericallyOutside'].some(k=>!Number.isSafeInteger(s[k])||s[k]<0)||s.accepted>s.attempted||s.sensorContained>s.accepted||s.numericallyOutside>s.accepted||s.sensorNumericallyOutside>s.sensorContained)throw Error('Invalid sample accounting');
  if(s.executedNewRayAttempts!==undefined&&(!Number.isSafeInteger(s.executedNewRayAttempts)||s.executedNewRayAttempts<s.attempted||s.acceptedWork+s.rejectedWork!==s.executedNewRayAttempts||s.executedNewRayAttempts>s.requestedMaximumRayAttempts))throw Error('Invalid pilot/replay work accounting');
  for(const mode of ['optical','sensor']){
   const m=response[mode],g=grid(m.boundsMm,m.width,m.height);
   if(m.responseMapVersion!==version||D.canonical(g.pitchMm)!==D.canonical(m.pitchMm)||m.coordinateConvention!==g.coordinateConvention||!['nearest','bilinear'].includes(m.accumulationMethod)||m.responseMode!==(mode==='optical'?'unclipped-optical':'sensor-clipped'))throw Error('Incompatible map geometry/definition');
   if(m.values!==null&&(!Array.isArray(m.values)||m.values.length!==m.width*m.height||m.values.some(x=>!Number.isFinite(x)||x<0)))throw Error('Invalid map contribution array');
   if(![m.totalContribution,m.accumulatedContribution,m.truncatedContribution,m.conservation.tolerance].every(x=>Number.isFinite(x)&&x>=0)||Math.abs(m.totalContribution-m.accumulatedContribution-m.truncatedContribution)>m.conservation.tolerance)throw Error('Invalid energy accounting');
   if(m.values){const measured=moments(m),sameMoments=measured===null&&m.rasterMoments===null||measured!==null&&m.rasterMoments!==null&&Q.compare(measured,m.rasterMoments,{absoluteTolerance:128*Number.EPSILON,relativeTolerance:128*Number.EPSILON}).passed;if(Math.abs(sum(m.values)-m.accumulatedContribution)>m.conservation.tolerance||!sameMoments)throw Error('Array/energy/moments mismatch');}
   if(!Q.statuses.includes(m.quality?.status)||!Array.isArray(m.quality.flags))throw Error('Invalid map quality');
   if(m.quality.status==='valid'){
    const c=m.convergence;if(!c?.passed||m.truncatedContribution>0||!m.conservation.passed||c.criteria.comparisonWidth<Math.max(m.width,m.height)||c.previousAttempts>=c.currentAttempts||c.currentAttempts!==s.attempted)throw Error('Unqualified map labelled valid');
    for(const [k,v]of Object.entries(c.checks))if(!(k==='orientationDeg'&&c.orientationState==='undefined_on_both_maps')&&(v===null||!Number.isFinite(v)||!Number.isFinite(c.criteria[k])||v>c.criteria[k]))throw Error('False convergence result');
   }
  }
  const e=response.energy,t=response.optical.conservation.tolerance;
  if(!Object.values(e).filter(x=>typeof x==='number').every(x=>Number.isFinite(x)&&x>=0)||Math.abs(e.acceptedOptical-e.insideNumerical-e.outsideNumerical)>t||Math.abs(e.acceptedOptical-e.insideSensor-e.outsideSensor)>t||Math.abs(e.insideSensor-e.sensorInsideNumerical-e.sensorOutsideNumerical)>t||e.acceptedOptical!==response.optical.totalContribution||e.insideSensor!==response.sensor.totalContribution)throw Error('Invalid sensor/numerical energy partition');
  if(response.physicalConfigurationHash&&D.hash(response.physicalConfiguration)!==response.physicalConfigurationHash)throw Error('Physical configuration hash mismatch');
  return {valid:true,errors:[]};
 }catch(e){return {valid:false,errors:[e.message]};}
}
module.exports={version,grid,create,add,finish,moments,sum,paddedBounds,resample,compare,encircled,validate};
