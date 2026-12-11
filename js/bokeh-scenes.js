(function(root){
'use strict';
const presets={point:{cols:1,rows:1,spacingX:400,spacingY:400},grid:{cols:13,rows:9,spacingX:400,spacingY:400},frame:{cols:31,rows:21,spacingX:160,spacingY:160},corridor:{cols:9,rows:9,spacingX:400,spacingY:120},foreground:{cols:5,rows:3,spacingX:400,spacingY:400},random:{cols:13,rows:9,spacingX:400,spacingY:400}};
function sources(p){
 for(const k of ['cols','rows','border'])if(!Number.isInteger(p[k])||p[k]<1||p[k]>100)throw Error('Invalid scene '+k);
 for(const k of ['spacingX','spacingY','distance','diameter','intensity','near','far','depthStep','frontIntensity','backIntensity','frontX','backX','frontY','backY','pointX','pointY'])if(!Number.isFinite(p[k]))throw Error('Invalid scene '+k);
 if(p.spacingX<0||p.spacingY<0||p.diameter<0||p.distance<=0||p.near<=0||p.far<=p.near||p.depthStep<0||p.intensity<0||p.frontIntensity<0||p.backIntensity<0)throw Error('Invalid source dimensions/depth/intensity');
 const result=[],add=(x,y,distance,intensity=p.intensity,diameter=p.diameter)=>result.push({id:result.length,x,y,distance,intensity,diameter});
 if(p.scene==='point')add(p.pointX,p.pointY,p.distance);
 else if(p.scene==='foreground'){
  for(const [d,offset,offsetY,I]of [[p.near,p.frontX,p.frontY,p.frontIntensity],[p.far,p.backX,p.backY,p.backIntensity]])for(let y=0;y<p.rows;y++)for(let x=0;x<p.cols;x++)add((x-(p.cols-1)/2)*p.spacingX+offset,(y-(p.rows-1)/2)*p.spacingY+offsetY,d,I);
 }else if(p.scene==='random'){
  for(let i=0;i<p.cols*p.rows;i++){const q=root.AccurateLensRenderCore.sample(i,0,p.seed),z=root.AccurateLensRenderCore.sample(i,1,p.seed);add((q[0]-.5)*Math.max(1,p.cols-1)*p.spacingX,(q[1]-.5)*Math.max(1,p.rows-1)*p.spacingY,p.near+(p.far-p.near)*q[2],p.intensity*(.25+1.5*q[3]),p.diameter*(.5+z[0]));}
 }else if(['grid','frame','corridor'].includes(p.scene)){
  for(let y=0;y<p.rows;y++)for(let x=0;x<p.cols;x++){
   if(p.scene==='frame'&&x>=p.border&&x<p.cols-p.border&&y>=p.border&&y<p.rows-p.border)continue;
   add((x-(p.cols-1)/2)*p.spacingX,(y-(p.rows-1)/2)*p.spacingY,p.scene==='corridor'?Math.min(p.far,p.near+y*p.depthStep):p.distance);
  }
 }else throw Error('Unknown physical scene');
 if(result.length>3000)throw Error('Maximum 3000 physical emitters');return result;
}
function fit(sensor,mag,p){if(!(Math.abs(mag)>1e-12))throw Error('Finite nonzero magnification required');return {spacingX:p.cols>1?.9*sensor.width/Math.abs(mag)/(p.cols-1):p.spacingX,spacingY:p.rows>1?.9*sensor.height/Math.abs(mag)/(p.rows-1):p.spacingY};}
const api={presets,sources,fit};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensBokehScenes=api;
})(typeof self!=='undefined'?self:globalThis);
