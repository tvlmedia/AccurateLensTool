'use strict';
const Registry=require('../optical-dna/registry');
const version='target-contracts/1.0.0';
const bounds={positive:[0,null],fraction:[0,1],signedFraction:[-1,1],nonnegative:[0,null],unbounded:[null,null],aspect:[1,null],angle:[-90,90]};
function contract(metricId,component='',shape='scalar'){
 let metric;try{metric=Registry.get(metricId);}catch{return {status:'unsupported',reason:'Metric not registered',metricId,component,shape};}
 const base={version,metricId,component,shape,definitionVersion:metric.definitionVersion,definition:metric.definition,registryUnits:metric.units,registryNormalization:metric.normalization,limitations:metric.limitations||[],requiresConvergence:!!metric.samplingRequirements.convergenceRequired,physicalFeasibility:'unknown'};
 const unsupported=reason=>({...base,status:'unsupported',reason});
 if(metric.family==='reserved'||/contour|peaks|real_ray|psf|_count|attempted_count|rejected_count|clipping/.test(metricId))return unsupported('Metric is reserved, diagnostic or not qualified as an optical target');
 let units=null,range=bounds.unbounded,axial=false,fieldFrame=false,monotone=false;
 if(shape==='distribution'){
  if(metricId==='bokeh.character.radial_profiles'&&['circular.integratedFractions','elliptical.integratedFractions'].includes(component))return {...base,status:'supported',units:'fraction/bin',range:bounds.fraction,representation:'integrated-mass',normalizations:['unit-captured-mass'],domain:'rho bins',fieldFrame:false,monotone:false,axial:false};
  if(metricId==='bokeh.character.directional_profiles'&&/^profiles\.(x|y|radial|tangential)$/.test(component))return {...base,status:'supported',units:'fraction/bin',range:bounds.fraction,representation:'integrated-mass',normalizations:['unit-captured-mass'],domain:component+' normalized coordinate',fieldFrame:/radial|tangential/.test(component),monotone:false,axial:false};
  return unsupported('No qualified integrated mass representation for this metric/component');
 }
 if(metricId.startsWith('first_order.')){
  if(['first_order.efl','first_order.f_number.actual','first_order.f_number.nominal','first_order.f_number.working','first_order.entrance_pupil.diameter','first_order.exit_pupil.diameter','first_order.track_length'].includes(metricId)&&component===''){units=metric.units;range=bounds.nonnegative;}
  else if(['first_order.bfl','first_order.magnification','first_order.entrance_pupil.position','first_order.exit_pupil.position','first_order.numerical_aperture','first_order.chief_ray_angle'].includes(metricId)&&component==='')units=metric.units;
  else if(metricId==='first_order.field_of_view'&&['horizontal','vertical','diagonal'].includes(component)){units='deg';range=[0,180];}
 }
 if(metricId.startsWith('sharpness.mtf.')&&/^(sagittal|tangential)(\.\d+)?$/.test(component)){units=metricId.endsWith('center_normalized')?'ratio':'fraction';range=metricId.endsWith('center_normalized')?bounds.nonnegative:bounds.fraction;}
 if(['illumination.geometric','illumination.relative','illumination.center_normalized','illumination.acceptance','bokeh.pupil_acceptance','bokeh.relative_energy','bokeh.moment_aspect'].includes(metricId)&&component===''){units=metricId==='illumination.center_normalized'?'ratio':metric.units;range=metricId.includes('acceptance')?bounds.fraction:metricId==='bokeh.moment_aspect'?bounds.aspect:bounds.nonnegative;}
 if(['bokeh.moment_axes','bokeh.character.moments'].includes(metricId)){
  if(['majorMm','minorMm','equivalentMomentDiameterMm'].includes(component)){units='mm';range=bounds.nonnegative;}
  if(component==='aspectRatio'){units='ratio';range=bounds.aspect;}
  if(/^covarianceMm2\.[01]\.[01]$/.test(component)){units='mm²';range=/\.(0\.0|1\.1)$/.test(component)?bounds.nonnegative:bounds.unbounded;}
  if(/^centroidMm\.[01]$/.test(component))units='mm';
 }
 if(metricId==='bokeh.second_moments'&&/^covarianceMm2\.[01]\.[01]$/.test(component)){units='mm²';range=/\.(0\.0|1\.1)$/.test(component)?bounds.nonnegative:bounds.unbounded;}
 if(metricId==='bokeh.character.anisotropy'&&component===''){units='1';range=bounds.signedFraction;fieldFrame=true;}
 if(metricId==='bokeh.character.directional'){
  fieldFrame=true;
  if(/^(radial|tangential)\.varianceMm2$/.test(component)){units='mm²';range=bounds.nonnegative;}
  if(/^(radial|tangential)\.momentWidthMm$/.test(component)){units='mm';range=bounds.nonnegative;}
  if(component==='covarianceRadialTangentialMm2')units='mm²';
  if(component==='widthRatio'){units='ratio';range=bounds.nonnegative;}
  if(['radialCentroidDisplacementMm','tangentialCentroidDisplacementMm'].includes(component))units='mm';
 }
 if(metricId==='bokeh.character.orientation'&&component==='angleDeg'){units='deg';range=bounds.angle;axial=true;}
 if(metricId==='bokeh.character.asymmetry'&&['radial','tangential','x','y'].includes(component)){units='signed fraction';range=bounds.signedFraction;fieldFrame=['radial','tangential'].includes(component);}
 if(metricId==='bokeh.character.acceptance'){
  if(['proposalAcceptance','sensorCaptureFraction'].includes(component)){units='fraction';range=bounds.fraction;}
  if(['relativeOpticalContribution','relativeSensorContribution'].includes(component)){units='relative supported contribution / primary attempt';range=bounds.nonnegative;}
 }
 if(metricId==='bokeh.character.intensity'&&/^(circular|elliptical)\.(centerDensityPerMm2|edgeDensityPerMm2|edgeEnergyFraction|edgeToCenterRatio|centerDepressionRelativeToInterior)$/.test(component)){
  units=component.endsWith('DensityPerMm2')?'relative density/mm²':component.endsWith('Fraction')?'fraction':'ratio';range=component.endsWith('Fraction')?bounds.fraction:component.endsWith('centerDepressionRelativeToInterior')?bounds.unbounded:bounds.nonnegative;
 }
 if(metricId==='bokeh.character.radial_profiles'&&/^(circular|elliptical)\.(densityPerMm2|energyNormalizedAreaDensity|integratedFractions|centerDensityPerMm2|centerDepressionRelativeToInterior|edgeDensityPerMm2|edgeEnergyFraction|edgeToCenterRatio)$/.test(component)){
  units=component.endsWith('densityPerMm2')||component.endsWith('DensityPerMm2')?'relative density/mm²':component.endsWith('integratedFractions')||component.endsWith('Fraction')?'fraction':component.endsWith('energyNormalizedAreaDensity')?'normalized area density':'ratio';range=component.endsWith('Fraction')||component.endsWith('integratedFractions')?bounds.fraction:component.endsWith('centerDepressionRelativeToInterior')?bounds.unbounded:bounds.nonnegative;
 }
 if(metricId==='bokeh.character.energy_curve'&&component==='encircledFractions'){units='fraction';range=bounds.fraction;monotone=true;}
 if(metricId==='aberration.distortion'&&['percent','realRadialHeightMm'].includes(component))units=component==='percent'?'%':'mm';
 if(metricId==='aberration.field_curvature'&&['sagittalMm','tangentialMm'].includes(component))units='mm';
 if(['aberration.spherical','aberration.coma','aberration.astigmatism'].includes(metricId)&&/^(waveCoefficientWaves|transverseTermMm|transverseTermsMm\.(sas|tas|tco|tsa))$/.test(component))units=component==='waveCoefficientWaves'?'waves':'mm';
 if(metricId==='aberration.longitudinal_chromatic'&&component==='longitudinal-chromatic')units='mm';
 if(units===null)return unsupported('Unclassified component; sampling metadata and coordinates are not optical objectives');
 return {...base,status:'supported',units,range,axial,fieldFrame,monotone,normalizations:[metric.normalization||'none'],interpolation:'piecewise-linear between finite adjacent target knots only; no extrapolation',orientationConvention:axial?'axial modulo 180 degrees':'none'};
}
function validateNumber(x,c){if(!Number.isFinite(x))throw Error('Target value must be finite');const [lo,hi]=c.range;if(lo!==null&&x<lo||hi!==null&&x>hi)throw Error('Value outside '+c.metricId+'.'+c.component+' mathematical range '+JSON.stringify(c.range));}
const domains=['normalized-sensor-position','image-height-mm','spatial-frequency-lp-mm','aperture-nominal-f-number','focus-distance-mm','object-vergence-per-mm','defocus-vergence-per-mm','wavelength-nm','radius-mm','circular-rho','elliptical-rho','projected-normalized-coordinate'];
function validateCurve(curve,c){if(curve&&Object.keys(curve).some(k=>!['domain','x','y','envelope'].includes(k)))throw Error('Unknown target curve property');if(!curve||!domains.includes(curve.domain)||!Array.isArray(curve.x)||!Array.isArray(curve.y)||curve.x.length!==curve.y.length||curve.x.length<2||curve.x.length>4096)throw Error('Invalid target curve domain/shape');for(let i=0;i<curve.x.length;i++){if(!Number.isFinite(curve.x[i])||i&&curve.x[i]<=curve.x[i-1])throw Error('Curve coordinates must be finite and strictly increasing');if(curve.domain==='normalized-sensor-position'&&(curve.x[i]<0||curve.x[i]>1)||['image-height-mm','spatial-frequency-lp-mm','radius-mm','circular-rho','elliptical-rho'].includes(curve.domain)&&curve.x[i]<0||['aperture-nominal-f-number','focus-distance-mm','wavelength-nm'].includes(curve.domain)&&curve.x[i]<=0)throw Error('Curve coordinate outside physical domain');if(c.fieldFrame&&curve.domain==='normalized-sensor-position'&&curve.x[i]===0&&curve.y[i]!==null)throw Error('Field-frame center must remain undefined');if(curve.y[i]!==null)validateNumber(curve.y[i],c);if(c.monotone&&i&&curve.y[i]!==null&&curve.y[i-1]!==null&&curve.y[i]<curve.y[i-1])throw Error('Encircled energy must be monotone nondecreasing');}if(curve.y.filter(Number.isFinite).length<2)throw Error('At least two finite target knots required; undefined data is not a target curve');if(curve.envelope){if(Object.keys(curve.envelope).some(k=>!['lower','upper'].includes(k))||!Array.isArray(curve.envelope.lower)||!Array.isArray(curve.envelope.upper))throw Error('Invalid target envelope');if(curve.envelope.lower.length!==curve.x.length||curve.envelope.upper.length!==curve.x.length)throw Error('Tolerance envelope length mismatch');for(let i=0;i<curve.x.length;i++){const a=curve.envelope.lower[i],b=curve.envelope.upper[i];if(a===null&&b===null)continue;validateNumber(a,c);validateNumber(b,c);if(a>b)throw Error('Inverted tolerance envelope');}}return true;}
function validateDistribution(v){if(v&&Object.keys(v).some(k=>!['domain','edges','mass'].includes(k)))throw Error('Unknown target distribution property');if(!v||!domains.includes(v.domain)||!Array.isArray(v.edges)||!Array.isArray(v.mass)||v.mass.length<1||v.mass.length>4096||v.edges.length!==v.mass.length+1||v.edges.some((x,i)=>!Number.isFinite(x)||i&&x<=v.edges[i-1])||v.mass.some(x=>!Number.isFinite(x)||x<0))throw Error('Distribution requires finite nonnegative integrated mass and increasing edges');const sum=v.mass.reduce((a,b)=>a+b,0);if(Math.abs(sum-1)>1e-10)throw Error('Unit-mass distribution required; explicitly normalize instead of silently rescaling');return true;}
function interpolate(curve,x){if(!Number.isFinite(x)||x<curve.x[0]||x>curve.x.at(-1))return {value:null,status:'outside_target_domain'};const k=curve.x.indexOf(x);if(k>=0)return {value:curve.y[k],status:curve.y[k]===null?'undefined_target_knot':'target_control_point'};let i=0;while(curve.x[i+1]<x)i++;if(curve.y[i]===null||curve.y[i+1]===null)return {value:null,status:'target_gap'};const t=(x-curve.x[i])/(curve.x[i+1]-curve.x[i]);return {value:(1-t)*curve.y[i]+t*curve.y[i+1],status:'user_target_interpolation'};}
function dependency(metric,component){if(/moments|directional|anisotropy|moment_axes|moment_aspect|second_moments|orientation|normalization/.test(metric))return 'covariance-and-moment-family';if(/energy_curve|radial_profiles|quantiles|intensity/.test(metric))return 'radial-energy-and-containment-family';if(metric.startsWith('sharpness.mtf'))return 'mtf-and-center-normalized-ratios';if(/illumination|acceptance/.test(metric)||component.includes('Acceptance'))return 'pupil-and-illumination-related-but-not-equivalent';return null;}
module.exports={version,contract,validateNumber,validateCurve,validateDistribution,interpolate,dependency,domains};
