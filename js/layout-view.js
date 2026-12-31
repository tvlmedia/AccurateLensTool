/* Diagram navigation and a mechanical reference, independent of optical tracing. */
(function(root){
'use strict';
function flange(layout,unitMM=1,sensor=null){
 const image=layout?.surfs?.at(-1);if(!image||!Number.isFinite(unitMM)||!(unitMM>0))return null;
 const imageZ=image.cz??image.z,cy=image.cy||0;if(!Number.isFinite(imageZ))return null;
 let radius=Math.max(10/unitMM,(sensor?.height||0)/2/unitMM);
 for(const surface of layout.surfs)for(const [y] of surface.pts||[])if(Number.isFinite(y))radius=Math.max(radius,Math.abs(y-cy));
 radius*=1.08;return {imageZ,flangeZ:imageZ-52/unitMM,cy,radius,dimensionY:cy-radius-7/unitMM};
}
// Only the 52 mm datum and nominal 54 mm pilot are PL references. All other
// dimensions describe an editable, illustrative lens-side ring, not an ARRI CAD.
const mountDefaults=Object.freeze({bore:50,flangeDiameter:70,flangeThickness:3,rearDepth:20});
function mountEnvelope(layout,unitMM=1,options={}){
 const f=flange(layout,unitMM);if(!f)return null;
 const p={...mountDefaults,...options};
 if(!Object.values(p).every(Number.isFinite)||!(p.bore>0&&p.bore<54&&p.flangeDiameter>=54&&p.flangeThickness>0&&p.rearDepth>0))return null;
 const frontZ=f.flangeZ-p.flangeThickness/unitMM,rearZ=f.flangeZ+p.rearDepth/unitMM;
 const boreRadius=p.bore/2/unitMM,pilotRadius=27/unitMM,outerRadius=p.flangeDiameter/2/unitMM;
 const polygons=[1,-1].map(sign=>[[boreRadius,frontZ],[outerRadius,frontZ],[outerRadius,f.flangeZ],[pilotRadius,f.flangeZ],[pilotRadius,rearZ],[boreRadius,rearZ]].map(([r,z])=>[f.cy+sign*r,z]));
 // Clip the same sampled glass polygons that the layout draws to the ring's
 // axial span. Curved glass and straight edges count, not just lens vertices.
 let glassRadius=null,rearVertex=null;
 for(let i=0;i<layout.surfs.length-1;i++){
  const a=layout.surfs[i],b=layout.surfs[i+1];if(!a.glassAfter||!a.pts?.length||!b.pts?.length)continue;
  rearVertex=b.cz??b.z;
  const reverse=b.pts.slice().reverse(),last=a.pts.at(-1),first=a.pts[0];
  let poly=[...a.pts,a.r<b.r?[reverse[0][0],last[1]]:[last[0],reverse[0][1]],...reverse,a.r<b.r?[reverse.at(-1)[0],first[1]]:[first[0],reverse.at(-1)[1]]];
  for(const [z,keep] of [[frontZ,1],[rearZ,-1]]){
   const next=[];
   for(let j=0;j<poly.length;j++){
    const A=poly[j],B=poly[(j+1)%poly.length],inA=keep*(A[1]-z)>=0,inB=keep*(B[1]-z)>=0;
    if(inA)next.push(A);
    if(inA!==inB){const t=(z-A[1])/(B[1]-A[1]);next.push([A[0]+t*(B[0]-A[0]),z]);}
   }
   poly=next;
  }
  for(const [y] of poly)if(Number.isFinite(y))glassRadius=Math.max(glassRadius??0,Math.abs(y-f.cy));
 }
 return {...f,...p,frontZ,rearZ,boreRadius,pilotRadius,outerRadius,polygons,
  radialMarginMm:glassRadius===null?null:(boreRadius-glassRadius)*unitMM,
  rearVertexBehindFlangeMm:Number.isFinite(rearVertex)?(rearVertex-f.flangeZ)*unitMM:null};
}
function init({canvas,redraw,getSensor}){
 const el=id=>document.getElementById(id);let zoom=1,panX=0,panY=0,drag=null,queued=false;
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;redraw();});}
 function status(){el('layoutZoom').value=Number((zoom*100).toFixed(1));canvas.style.cursor=drag?'grabbing':'grab';canvas.dataset.zoom=zoom;canvas.dataset.panX=panX;canvas.dataset.panY=panY;}
 function setZoom(value,x=canvas.clientWidth/2,y=canvas.clientHeight/2){
  const next=Math.max(.1,Math.min(32,value)),factor=next/zoom,cx=canvas.clientWidth/2,cy=canvas.clientHeight/2;
  panX=(x-cx)-(x-cx-panX)*factor;panY=(y-cy)-(y-cy-panY)*factor;zoom=next;status();schedule();
 }
 function fit(){zoom=1;panX=panY=0;const lock=el('apertureScale');if(lock?.checked){lock.checked=false;lock.dispatchEvent(new Event('change'));}status();schedule();}
 canvas.style.touchAction='none';canvas.tabIndex=0;canvas.setAttribute('aria-label','Lens diagram. Scroll to zoom, drag to pan. Double-click to fit.');
 canvas.addEventListener('wheel',event=>{event.preventDefault();const rect=canvas.getBoundingClientRect();setZoom(zoom*Math.exp(-event.deltaY*(event.deltaMode===1?.05:.002)),event.clientX-rect.left,event.clientY-rect.top);},{passive:false});
 canvas.addEventListener('pointerdown',event=>{if(event.button!==0)return;drag={id:event.pointerId,x:event.clientX,y:event.clientY};canvas.setPointerCapture(event.pointerId);canvas.focus({preventScroll:true});status();});
 canvas.addEventListener('pointermove',event=>{if(!drag||drag.id!==event.pointerId)return;panX+=event.clientX-drag.x;panY+=event.clientY-drag.y;drag.x=event.clientX;drag.y=event.clientY;status();schedule();});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,event=>{if(drag?.id===event.pointerId){drag=null;status();}});
 canvas.addEventListener('dblclick',fit);
 canvas.addEventListener('keydown',event=>{if(event.key==='+'||event.key==='='){setZoom(zoom*1.25);}else if(event.key==='-'){setZoom(zoom/1.25);}else if(event.key==='0'||event.key==='Home'){fit();}else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){panX+=event.key==='ArrowRight'?-30:event.key==='ArrowLeft'?30:0;panY+=event.key==='ArrowDown'?-30:event.key==='ArrowUp'?30:0;status();schedule();}else return;event.preventDefault();});
 el('layoutZoomIn').addEventListener('click',()=>setZoom(zoom*1.25));el('layoutZoomOut').addEventListener('click',()=>setZoom(zoom/1.25));el('layoutZoom').addEventListener('change',()=>{const value=Number(el('layoutZoom').value);if(value>0&&Number.isFinite(value))setZoom(value/100);else status();});
 for(const id of ['layoutFit','layoutReset'])el(id).addEventListener('click',fit);
 el('layoutFlange').addEventListener('change',schedule);
 el('layoutMount').addEventListener('change',schedule);
 const mountInputs={bore:'layoutMountBore',flangeDiameter:'layoutMountDiameter',flangeThickness:'layoutMountThickness',rearDepth:'layoutMountDepth'};
 for(const id of Object.values(mountInputs))el(id).addEventListener('input',schedule);
 el('layoutFullscreen').addEventListener('click',async()=>{const viewport=el('layoutViewer');try{if(document.fullscreenElement===viewport)await document.exitFullscreen();else await viewport.requestFullscreen();}catch{}schedule();});
 new ResizeObserver(schedule).observe(canvas.parentElement);status();
 function frame(base){return {h:base.h*zoom,w:base.w-panX/(base.h*zoom),v:base.v+panY/(base.h*zoom)};}
 function reference(layout,unitMM){return el('layoutFlange').checked?flange(layout,unitMM,getSensor()):null;}
 function mount(layout,unitMM){return el('layoutMount').checked?mountEnvelope(layout,unitMM,Object.fromEntries(Object.entries(mountInputs).map(([key,id])=>[key,el(id).value===''?NaN:Number(el(id).value)]))):null;}
 function extraPoints(layout,unitMM){
  const f=reference(layout,unitMM),m=mount(layout,unitMM),points=f?[[f.cy+f.radius,f.flangeZ],[f.dimensionY-3/unitMM,f.flangeZ],[f.dimensionY,f.imageZ]]:[];
  if(m)points.push(...m.polygons.flat(),[m.cy+m.outerRadius+6/unitMM,m.frontZ],[m.cy-m.outerRadius-6/unitMM,m.rearZ]);return points;
 }
 function overlay({ctx,x,y,layout,unitMM}){
  const m=mount(layout,unitMM),status=el('layoutMountStatus');
  delete canvas.dataset.mountBore;delete canvas.dataset.mountMarginMm;delete canvas.dataset.flangeZ;delete canvas.dataset.imageZ;delete canvas.dataset.unitMM;
  if(m){
   const color=m.radialMarginMm!==null&&m.radialMarginMm<=0?'#ec6259':'#e7aa55';
   ctx.save();ctx.strokeStyle=ctx.fillStyle=color;ctx.lineWidth=1.8;ctx.setLineDash([]);
   for(const poly of m.polygons){ctx.beginPath();poly.forEach(([Y,Z],i)=>i?ctx.lineTo(x(Z),y(Y)):ctx.moveTo(x(Z),y(Y)));ctx.closePath();ctx.globalAlpha=.12;ctx.fill();ctx.globalAlpha=1;ctx.stroke();}
   ctx.font='11px system-ui, sans-serif';ctx.textAlign='left';ctx.textBaseline='bottom';ctx.fillText('PL mount · schematic',x(m.frontZ),y(m.cy+m.outerRadius)-6);
   ctx.textBaseline='top';ctx.fillText(`Ø${m.bore} mm bore · assumed`,x(m.frontZ),y(m.cy-m.outerRadius)+6);ctx.restore();
   const margin=m.radialMarginMm===null?'Displayed glass does not cross the ring.':`Displayed glass / bore radial margin: ${m.radialMarginMm>0?'+':''}${m.radialMarginMm.toFixed(2)} mm in this 2D section${m.radialMarginMm<=0?' · GLASS OVERLAP':''}.`;
   const rear=m.rearVertexBehindFlangeMm===null?'':` Rear glass vertex: ${Math.abs(m.rearVertexBehindFlangeMm).toFixed(2)} mm ${m.rearVertexBehindFlangeMm>=0?'behind':'in front of'} flange.`;
   status.textContent=margin+rear+' Cells, camera interior and tolerances still need checking.';
   canvas.dataset.mountBore=m.bore;if(m.radialMarginMm!==null)canvas.dataset.mountMarginMm=m.radialMarginMm;
  }else status.textContent=el('layoutMount').checked?'Enter valid mount dimensions: bore > 0 and < 54 mm; flange Ø ≥ 54 mm; thickness and rear depth > 0.':'PL mount outline hidden.';
  const f=reference(layout,unitMM);if(!f)return;
  const left=x(f.flangeZ),right=x(f.imageZ),top=y(f.cy+f.radius),bottom=y(f.cy-f.radius),dim=y(f.dimensionY);
  ctx.save();ctx.strokeStyle=ctx.fillStyle=getComputedStyle(canvas).getPropertyValue('--ink-2').trim()||'#6eb6c4';ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();ctx.moveTo(left,top);ctx.lineTo(left,bottom);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(left,dim);ctx.lineTo(right,dim);for(const X of [left,right]){ctx.moveTo(X,dim-4);ctx.lineTo(X,dim+4);}ctx.stroke();
  ctx.font='11px system-ui, sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText('PL flange',left+5,top+3);ctx.textAlign='center';ctx.textBaseline='bottom';ctx.fillText('52 mm · flange to image plane',(left+right)/2,dim-5);ctx.restore();
  canvas.dataset.flangeZ=f.flangeZ;canvas.dataset.imageZ=f.imageZ;canvas.dataset.unitMM=unitMM;
 }
 return {frame,extraPoints,overlay};
}
const api={init,flange,mountEnvelope,mountDefaults};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensLayoutView=api;
})(typeof window!=='undefined'?window:globalThis);
