/* Test fixture transform only. Not a public Lens Scaling Tool. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),DNA=require('../../js/optical-dna'),D=require('../../js/optical-dna/data'),Ref=require('./reference.cjs');
function scaleSphericalFixture(lens,k){
 const l=D.clone(lens);if(!(k>0)||l.zoom?.n>1)throw Error('Unsupported scaling fixture');for(const s of l.surfaces){if(s.asp?.some(Boolean)||s.a2||s.odd||s.ff||s.qbfs||s.qcon||s.dec||s.dif)throw Error('Test transform only supports this spherical reference');for(const name of ['r','t','cir','rex','rey','obs','adx','ady','edg'])if(typeof s[name]==='number')s[name]*=k;}
 if(l.pupil.type==='EPD')l.pupil.value*=k;if(['OB','IM','RI'].includes(l.fieldType))for(const f of l.fields){f.x*=k;f.y*=k;}return l;
}
async function main(){
 const {lens}=Ref.load(),original=DNA.snapshot(lens).hash,cfg={fields:DNA.fieldCoordinates.line(undefined,'diagonal',[0,.5]),focus:{distanceMm:800,model:'sensor-plane',criterion:'paraxial'},objectDistanceMm:800,bokeh:{sourceDistanceMm:10000,sourceDiameterMm:0,intensity:1},sampling:{rays:8192,minAccepted:50,seed:42}};
 const base=DNA.createContext(lens,cfg),ids=['first_order.efl','first_order.entrance_pupil.diameter','first_order.exit_pupil.diameter','first_order.bfl','first_order.f_number.nominal','first_order.f_number.actual','first_order.magnification','bokeh.moment_axes','bokeh.second_moments','bokeh.relative_energy','bokeh.pupil_acceptance'];
 const values=async ctx=>Object.fromEntries((await DNA.evaluateGroup(ctx,ids,{field:'diagonal-0.5'})).map(r=>[r.metricId,r]));const before=await values(base),rows=[];
 for(const target of [35,85]){
  const k=target/before['first_order.efl'].value,scaled=scaleSphericalFixture(lens,k),full={...cfg,sensor:{name:'geometrically scaled validation sensor',width:36.7*k,height:25.54*k},fields:DNA.fieldCoordinates.line({width:36.7*k,height:25.54*k},'diagonal',[0,.5]),focus:{...cfg.focus,distanceMm:800*k},objectDistanceMm:800*k,bokeh:{...cfg.bokeh,sourceDistanceMm:10000*k}},ctx=DNA.createContext(scaled,full),after=await values(ctx);
  for(const name of ['first_order.efl','first_order.entrance_pupil.diameter','first_order.exit_pupil.diameter','first_order.bfl'])assert(Math.abs(after[name].value/(before[name].value*k)-1)<1e-10,name);
  for(const name of ['first_order.f_number.nominal','first_order.f_number.actual','first_order.magnification'])assert(Math.abs(after[name].value-before[name].value)<1e-10,name);
  const diameterRatio=after['bokeh.moment_axes'].value.equivalentMomentDiameterMm/before['bokeh.moment_axes'].value.equivalentMomentDiameterMm,energyRatio=after['bokeh.relative_energy'].value/before['bokeh.relative_energy'].value,acceptanceDelta=after['bokeh.pupil_acceptance'].value-before['bokeh.pupil_acceptance'].value;assert(Math.abs(diameterRatio/k-1)<1e-7);assert(Math.abs(energyRatio-1)<1e-7);assert(Math.abs(acceptanceDelta)<1e-10);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)assert(Math.abs(after['bokeh.second_moments'].value.covarianceMm2[i][j]/(k*k)-before['bokeh.second_moments'].value.covarianceMm2[i][j])<1e-8);
  const fixed=DNA.createContext(scaled,cfg),fixedValues=await values(fixed),fov=await DNA.evaluateMetric(fixed,'first_order.field_of_view'),diameterFixed=fixedValues['bokeh.moment_axes'].value.equivalentMomentDiameterMm;
  assert(Math.abs(fixedValues['first_order.efl'].value-target)<1e-8);assert(Math.abs(diameterFixed/before['bokeh.moment_axes'].value.equivalentMomentDiameterMm-1)>.05);
  rows.push({targetMm:target,scale:k,fullScale:{efl:after['first_order.efl'].value,entrancePupilMm:after['first_order.entrance_pupil.diameter'].value,bfl:after['first_order.bfl'].value,nominalFNumber:after['first_order.f_number.nominal'].value,actualStopEquivalent:after['first_order.f_number.actual'].value,diameterRatio,energyRatio,acceptanceDelta},fixedMiniLF:{efl:fixedValues['first_order.efl'].value,fieldOfView:fov.value,momentDiameterMm:diameterFixed,momentAspect:fixedValues['bokeh.moment_axes'].value.majorMm/fixedValues['bokeh.moment_axes'].value.minorMm,quality:fixedValues['bokeh.moment_axes'].quality}});
  assert.deepEqual(scaled.surfaces.map(s=>s.glass),lens.surfaces.map(s=>s.glass));
 }
 assert.equal(DNA.snapshot(lens).hash,original);const report={purpose:'Temporary geometrically scaled validation fixtures, not completed OMIT designs',wavelengthNm:587.5618,raysPerSource:8192,checks:'EFL/pupils/BFL relative 1e-10; fully scaled moment size/energy 1e-7; covariance/k² absolute 1e-8 mm²; fixed gate invariance explicitly NOT asserted',rows};if(process.argv.includes('--write'))fs.writeFileSync(path.join(__dirname,'../../docs/optical-dna/fixtures/scaling-validation.json'),JSON.stringify(report,null,2)+'\n');console.log('Optical DNA geometric scaling passed:',JSON.stringify(rows));return report;
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});module.exports={scaleSphericalFixture,main};
