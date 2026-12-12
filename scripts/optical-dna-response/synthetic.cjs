'use strict';
const M=require('../../js/optical-dna/moments'),R=require('../../js/optical-dna/response-map');
function rays(kind,{angle=0,shift=[0,0],radial=128,angular=256}={}){const out=[],a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);for(let j=0;j<radial;j++)for(let i=0;i<angular;i++){const u=(j+.5)/radial,phi=2*Math.PI*(i+.5)/angular;let r=Math.sqrt(kind==='annulus'?.36+.64*u:u),x=r*Math.cos(phi),y=r*Math.sin(phi),w=1;if(['ellipse','rotated-ellipse','nearly-circular'].includes(kind))x*=kind==='nearly-circular'?1.001:1.6;if(kind==='bright-rim')w=u;if(kind==='center-bright')w=1-u;if(kind==='weighted')w=1+.8*x;if(kind==='asymmetric'&&x<-.2&&Math.abs(y)>.2)continue;if(kind==='multiple-peaks')x+=i%2?1.5:-1.5;out.push([c*x-s*y+shift[0],s*x+c*y+shift[1],w]);}return kind==='sparse'?out.filter((_,i)=>i%8192===0):out;}
function direct(points){const m=M.accumulator();for(const p of points)M.add(m,...p);return M.finish(m);}
function accumulate(points,{bounds=[-3,-3,3,3],width=128,method='nearest',sensor={width:10,height:10}}={}){const a=R.create(bounds,width,width,{method,sensor});for(const p of points)R.add(a,...p);return R.finish(a);}
module.exports={rays,direct,accumulate};
