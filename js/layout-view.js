/* Diagram navigation and a mechanical reference, independent of optical tracing. */
(function(root){
'use strict';
function flange(layout,unitMM=1,sensor=null){
 const image=layout?.surfs?.at(-1);if(!image||!(unitMM>0))return null;
 const imageZ=image.cz??image.z,cy=image.cy||0;if(!Number.isFinite(imageZ))return null;
 let radius=Math.max(10/unitMM,(sensor?.height||0)/2/unitMM);
 for(const surface of layout.surfs)for(const [y] of surface.pts||[])if(Number.isFinite(y))radius=Math.max(radius,Math.abs(y-cy));
 radius*=1.08;return {imageZ,flangeZ:imageZ-52/unitMM,cy,radius,dimensionY:cy-radius-7/unitMM};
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
 el('layoutFullscreen').addEventListener('click',async()=>{const viewport=el('layoutViewer');try{if(document.fullscreenElement===viewport)await document.exitFullscreen();else await viewport.requestFullscreen();}catch{}schedule();});
 new ResizeObserver(schedule).observe(canvas.parentElement);status();
 function frame(base){return {h:base.h*zoom,w:base.w-panX/(base.h*zoom),v:base.v+panY/(base.h*zoom)};}
 function reference(layout,unitMM){return el('layoutFlange').checked?flange(layout,unitMM,getSensor()):null;}
 function extraPoints(layout,unitMM){const f=reference(layout,unitMM);return f?[[f.cy+f.radius,f.flangeZ],[f.dimensionY-3/unitMM,f.flangeZ],[f.dimensionY,f.imageZ]]:[];}
 function overlay({ctx,x,y,layout,unitMM}){
  const f=reference(layout,unitMM);if(!f)return;
  const left=x(f.flangeZ),right=x(f.imageZ),top=y(f.cy+f.radius),bottom=y(f.cy-f.radius),dim=y(f.dimensionY);
  ctx.save();ctx.strokeStyle=ctx.fillStyle=getComputedStyle(canvas).getPropertyValue('--ink-2').trim()||'#6eb6c4';ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();ctx.moveTo(left,top);ctx.lineTo(left,bottom);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(left,dim);ctx.lineTo(right,dim);for(const X of [left,right]){ctx.moveTo(X,dim-4);ctx.lineTo(X,dim+4);}ctx.stroke();
  ctx.font='11px system-ui, sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText('PL flange',left+5,top+3);ctx.textAlign='center';ctx.textBaseline='bottom';ctx.fillText('52 mm · flange to image plane',(left+right)/2,dim-5);ctx.restore();
  canvas.dataset.flangeZ=f.flangeZ;canvas.dataset.imageZ=f.imageZ;canvas.dataset.unitMM=unitMM;
 }
 return {frame,extraPoints,overlay};
}
const api={init,flange};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensLayoutView=api;
})(typeof window!=='undefined'?window:globalThis);
