'use strict';
function accumulator(){return {weight:0,x:0,y:0,xx:0,xy:0,yy:0,count:0};}
function add(a,x,y,w){if(![x,y,w].every(Number.isFinite)||w<0)throw Error('Invalid moment sample');a.count++;if(w===0)return;const next=a.weight+w;if(!Number.isFinite(next))throw Error('Moment weight overflow');const dx=x-a.x,dy=y-a.y;a.x+=w*dx/next;a.y+=w*dy/next;a.xx+=w*dx*(x-a.x);a.xy+=w*dx*(y-a.y);a.yy+=w*dy*(y-a.y);a.weight=next;if(![a.x,a.y,a.xx,a.xy,a.yy].every(Number.isFinite))throw Error('Moment accumulation overflow');}
function finish(a,{orientationGap=.05}={}){
 if(!Number.isFinite(orientationGap)||orientationGap<0||orientationGap>=1)throw Error('Invalid orientation eigengap threshold');
 if(!(a.weight>0))return null;const xx=Math.max(0,a.xx/a.weight),xy=a.xy/a.weight,yy=Math.max(0,a.yy/a.weight),disc=Math.hypot(xx-yy,2*xy),majorEigenvalue=Math.max(0,(xx+yy+disc)/2),minorEigenvalue=Math.max(0,(xx+yy-disc)/2),gap=xx+yy>0?disc/(xx+yy):0,defined=gap>orientationGap&&minorEigenvalue>0;
 return {centroidMm:[a.x,a.y],covarianceMm2:[[xx,xy],[xy,yy]],eigenvaluesMm2:[majorEigenvalue,minorEigenvalue],majorMm:4*Math.sqrt(majorEigenvalue),minorMm:4*Math.sqrt(minorEigenvalue),equivalentMomentDiameterMm:4*Math.pow(majorEigenvalue*minorEigenvalue,.25),aspectRatio:minorEigenvalue>0?Math.sqrt(majorEigenvalue/minorEigenvalue):null,orientation:{defined,angleDeg:defined ? .5*Math.atan2(2*xy,xx-yy)*180/Math.PI:null,eigenGap:gap,threshold:orientationGap,confidenceKind:'deterministic eigengap identifiability, not a statistical confidence interval'}};
}
module.exports={accumulator,add,finish};
