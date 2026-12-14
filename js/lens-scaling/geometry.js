'use strict';
const finite=Number.isFinite;
function validate(lens,E,limits={}){
 const issues=[],surfaces=[],gaps=[],add=(status,code,surface,detail)=>issues.push({status,code,surface,detail});let S;
 try{S=E.buildSystem(lens);if(S.errors.length)throw Error(S.errors.join('; '));}catch(e){return {status:'invalid_geometry',issues:[{status:'invalid_geometry',code:'engine_build',detail:e.message}],surfaces,gaps};}
 const u=S.unitMM,N=S.N,allowed=['minCenterMm','minEdgeMm','minAirgapMm','maxDiameterMm','maxTrackMm','minRadiusMm','minRearClearanceMm'];for(const [k,v]of Object.entries(limits))if(!allowed.includes(k)||!finite(v)||v<0)throw Error('Invalid guardrail '+k);
 const radius=s=>s.rex&&s.rey?Math.hypot(s.rex,s.rey):s.cir;
 for(let i=1;i<N;i++){
  const s=lens.surfaces[i],rr=radius(s),r=rr+Math.hypot(s.adx||0,s.ady||0),edge=s.edg??r;
  if(!(rr>0)||!finite(rr)){add('unsupported','unspecified_clear_aperture',i,'Explicit finite positive circle or rectangle required; no inferred opening.');continue;}
  if(s.rex&&(!(s.rey>0)||!finite(s.rey)))add('invalid_geometry','aperture',i,'Invalid rectangle');
  if(s.edg!==null&&s.edg!==undefined&&(!(s.edg>0)||s.edg+1e-12<r))add('intersecting_geometry','mechanical_diameter_conflict',i,'Declared edge cannot contain clear aperture and its offset');
  if((s.obs??0)<0||(s.obs??0)>=rr)add('invalid_geometry','obscuration',i,'Invalid central obscuration');
  if(s.dec||s.ff||s.qbfs||s.qcon||s.odd||s.dif||s.sps)add('unsupported','complex_geometry',i,'This validator qualifies coaxial conic/even-polynomial sag only');
  let sagValid=true;for(let j=0;j<=1024;j++)if(!finite(E.sag(S,i,edge*j/1024,0))){sagValid=false;break;}
  if(!sagValid)add('invalid_geometry','invalid_sag',i,'Sag invalid within declared optical/edge radius');
  if(limits.maxDiameterMm&&2*edge*u>limits.maxDiameterMm)add('guardrail_failure','maxDiameterMm',i,'Configured maximum exceeded');
  if(limits.minRadiusMm&&s.r&&Math.abs(s.r)*u<limits.minRadiusMm)add('guardrail_failure','minRadiusMm',i,'Configured minimum violated');
  surfaces.push({surface:i,type:s.asp?.some(Boolean)||s.a2?'even-polynomial':s.k?'conic':'spherical/plane',clearRadiusMm:r*u,edgeRadiusMm:edge*u,sagValid,mechanicalEdgeExplicit:s.edg!=null});
 }
 const stops=lens.surfaces.slice(1,-1).flatMap((s,i)=>s.sto?[i+1]:[]);if(stops.length!==1)add('invalid_geometry','stop_count',null,'Exactly one explicit stop required');
 for(let i=1;i<N;i++){
  const a=lens.surfaces[i],b=lens.surfaces[i+1],glass=a.glass?.kind!=='air',t=a.t;
  if(!finite(t)||t<0||glass&&t<=0)add('invalid_geometry','invalid_spacing',i,'Glass thickness must be positive; air spacing cannot be negative');
  if(a.sto&&(lens.surfaces[i-1]?.glass?.kind!=='air'||glass))add('intersecting_geometry','stop_inside_glass',i,'Iris must be in an air space');
  if(i===N-1)continue;
  const ra=radius(a),rb=radius(b);if(!(ra>0&&rb>0))continue;
  const common=Math.min(a.edg??(ra+Math.hypot(a.adx||0,a.ady||0)),b.edg??(rb+Math.hypot(b.adx||0,b.ady||0)));let minimum=Infinity,at=0,invalid=false;
  const spherical=!a.asp?.some(Boolean)&&!b.asp?.some(Boolean)&&!a.a2&&!b.a2&&!a.k&&!b.k;
  const count=spherical?1:4096;for(let j=0;j<=count;j++){
   const rho=common*j/count,za=E.sag(S,i,rho,0),zb=E.sag(S,i+1,rho,0),gap=(t+zb-za)*u;
   if(!finite(gap)){invalid=true;break;}if(gap<minimum){minimum=gap;at=rho*u;}
  }
  if(invalid){add('invalid_geometry','gap_sag_invalid',i,'Undefined adjacent sag within common domain');continue;}
  const epsilon=1e-9*Math.max(1,Math.abs(t*u));
  const sameSag=JSON.stringify([a.r,a.k||0,a.a2||0,a.asp||[]])===JSON.stringify([b.r,b.k||0,b.a2||0,b.asp||[]]);const cementedDuplicate=t===0&&sameSag&&Math.abs(minimum)<=epsilon&&!a.sto&&!b.sto;
  if(minimum< -epsilon||glass&&minimum<=epsilon)add('intersecting_geometry','surface_intersection',i,'Nonpositive material thickness / colliding surfaces in common domain');
  if(!glass&&!cementedDuplicate&&minimum<=epsilon)add('intersecting_geometry','airgap_or_stop_contact',i,'No positive air clearance across common domain');
  if(!glass&&cementedDuplicate)add('manufacturing_warning','coincident_interface',i,'Zero air spacer / coincident boundary; topology preserved, inspect intended cemented interface');
  const min=glass?limits.minEdgeMm:limits.minAirgapMm;if(min!==undefined&&minimum<min)add('guardrail_failure',glass?'minEdgeMm':'minAirgapMm',i,'Below explicit configured minimum');
  if(glass&&limits.minCenterMm!==undefined&&t*u<limits.minCenterMm)add('guardrail_failure','minCenterMm',i,'Below explicit center thickness minimum');
  gaps.push({afterSurface:i,material:glass?'glass':'air',centerMm:t*u,minimumMm:minimum,radialPositionMm:at,commonDomainRadiusMm:common*u,method:spherical?'analytic spherical gap extrema at axis/edge (monotone sag-derivative difference)':'4097 radial samples; numerical screening, not interval certificate',cementedBoundary:a.glass?.kind!=='air'&&b.glass?.kind!=='air'});
 }
 const track=S.zpos[N]*u;if(limits.maxTrackMm&&track>limits.maxTrackMm)add('guardrail_failure','maxTrackMm',null,'Configured track maximum exceeded');
 return {status:issues.some(x=>x.status==='invalid_geometry')?'invalid_geometry':issues.some(x=>x.status==='intersecting_geometry')?'intersecting_geometry':issues.some(x=>x.status==='unsupported')?'unsupported':issues.some(x=>x.status==='guardrail_failure')?'guardrail_failure':'valid_mechanically_unverified',issues,surfaces,gaps,trackMm:track,limitations:['Only declared coaxial optical/edge domains checked; unseen mount/housing and radial domains outside their common extent remain unverified.','Complex polynomial gaps use radial numerical screening, not a proof between samples. No geometry repair.']};
}
module.exports={validate};
