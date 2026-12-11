/* CSS-only navigation over existing canvases. No optical-engine calls. */
(function(root){
'use strict';
function init({output,source,inspect=()=>null,scope=null}){
 const el=id=>scope?scope.querySelector('[data-viewer-id="'+id+'"]'):document.getElementById(id),stage=el('imageViewerStage'),reference=document.createElement('canvas');reference.id=scope?'bokehRegisteredReference':'simRegisteredReference';
 const sourceHost=el('sourceViewport'),renderHost=el('renderViewport');let syncing=false,mode='side',ab=false,linked=true,drag=null,orientation='vertical',divider=50;
 const panes=[];let outputFrame=null,comparisonFrame=null,hasReference=false;
 function pane(host,canvas){
  const grid=document.createElement('div');grid.className='viewer-pixel-grid';host.append(grid);
  const p={host,canvas,grid,state:{x:0,y:0,scale:1},par:1,fitPending:true,manual:false};panes.push(p);
  function local(event){const r=host.getBoundingClientRect();return {x:event.clientX-r.left,y:event.clientY-r.top};}
  host.addEventListener('wheel',event=>{event.preventDefault();zoom(p,p.state.scale*Math.exp(-event.deltaY*(event.ctrlKey?.009:.002)),local(event));},{passive:false});
  host.addEventListener('pointerdown',event=>{if(event.button!==0)return;host.setPointerCapture(event.pointerId);drag={p,id:event.pointerId,x:event.clientX,y:event.clientY,s:{...p.state}};host.classList.add('dragging');});
  host.addEventListener('pointermove',event=>{
   if(drag&&drag.p===p){p.state.x=drag.s.x+event.clientX-drag.x;p.state.y=drag.s.y+event.clientY-drag.y;p.manual=true;p.fitPending=false;paint(p);link(p);}
   const q=local(event),x=Math.floor((q.x-p.state.x)/(p.state.scale*p.par)),y=Math.floor((q.y-p.state.y)/p.state.scale);
   if(x<0||y<0||x>=p.canvas.width||y>=p.canvas.height){el('viewerInspect').textContent='Outside image';return;}
   if(p===renderPane){const data=inspect(x,y);el('viewerInspect').textContent=data||`Pixel ${x}, ${y}`;}
   else{const rgb=p.canvas.getContext('2d').getImageData(x,y,1,1).data;el('viewerInspect').textContent=`Reference pixel ${x}, ${y} · display RGB ${rgb[0]}, ${rgb[1]}, ${rgb[2]}`;}
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(name,()=>{if(drag&&drag.p===p)drag=null;host.classList.remove('dragging');});
  return p;
 }
 const sourcePane=pane(sourceHost,source),renderPane=pane(renderHost,output);
 function fitScale(p,which='fit'){const w=Math.max(1,p.canvas.width*p.par),h=Math.max(1,p.canvas.height),x=(p.host.clientWidth||stage.clientWidth)/w,y=(p.host.clientHeight||stage.clientHeight)/h;return which==='width'?x:which==='height'?y:Math.min(x,y);}
 function paint(p){
  const s=p.state;p.canvas.style.width=p.canvas.width+'px';p.canvas.style.height=p.canvas.height+'px';p.canvas.style.maxWidth='none';p.canvas.style.position='absolute';p.canvas.style.left='0';p.canvas.style.top='0';p.canvas.style.transformOrigin='0 0';p.canvas.style.transform=`translate(${s.x}px,${s.y}px) scale(${s.scale*p.par},${s.scale})`;p.canvas.style.imageRendering=el('viewerNearest').checked?'pixelated':'auto';
  const g=p.grid;g.style.display=el('viewerGrid').checked&&s.scale>=8?'block':'none';g.style.left=s.x+'px';g.style.top=s.y+'px';g.style.width=p.canvas.width*s.scale*p.par+'px';g.style.height=p.canvas.height*s.scale+'px';g.style.backgroundSize=`${s.scale*p.par}px ${s.scale}px`;
  if(p===target())el('diagZoom').value=(s.scale*100).toFixed(1);
 }
 function fit(p,which='fit'){const scale=Math.max(.01,Math.min(16,fitScale(p,which)));p.state={scale,x:((p.host.clientWidth||stage.clientWidth)-p.canvas.width*p.par*scale)/2,y:((p.host.clientHeight||stage.clientHeight)-p.canvas.height*scale)/2};p.manual=false;paint(p);}
 function zoom(p,scale,cursor){scale=Math.max(.1,Math.min(16,scale));p.state=root.AccurateLensGeometry.zoomAt(p.state,cursor||{x:(p.host.clientWidth||stage.clientWidth)/2,y:(p.host.clientHeight||stage.clientHeight)/2},scale);p.manual=true;p.fitPending=false;paint(p);link(p);}
 function link(p){if(syncing||!(linked||mode==='split'))return;syncing=true;const other=p===renderPane?sourcePane:renderPane;
  const cx=((p.host.clientWidth||stage.clientWidth)/2-p.state.x)/(p.state.scale*p.par*p.canvas.width),cy=((p.host.clientHeight||stage.clientHeight)/2-p.state.y)/(p.state.scale*p.canvas.height);
  const relative=p.state.scale/fitScale(p),scale=Math.max(.01,Math.min(16,relative*fitScale(other)));
  other.state={scale,x:(other.host.clientWidth||stage.clientWidth)/2-cx*other.canvas.width*other.par*scale,y:(other.host.clientHeight||stage.clientHeight)/2-cy*other.canvas.height*scale};other.manual=true;other.fitPending=false;paint(other);syncing=false;
 }
 function target(){return mode==='original'||(mode==='ab'&&ab)?sourcePane:renderPane;}
 for(const [id,which] of [['viewerFit','fit'],['viewerWidth','width'],['viewerHeight','height'],['viewerReset','fit']])el(id).addEventListener('click',()=>{for(const p of panes)fit(p,which);});
 el('diagOne').addEventListener('click',()=>zoom(target(),1));el('viewerIn').addEventListener('click',()=>zoom(target(),target().state.scale*1.25));el('viewerOut').addEventListener('click',()=>zoom(target(),target().state.scale/1.25));
 el('diagZoom').addEventListener('change',()=>{const v=Number(el('diagZoom').value);if(Number.isFinite(v)&&v>0)zoom(target(),v/100);});
 for(const id of ['viewerNearest','viewerGrid'])el(id).addEventListener('change',()=>panes.forEach(paint));
 el('viewerLinked').addEventListener('change',()=>{linked=el('viewerLinked').checked;if(linked)link(target());});
 function chooseSource(){
  if(el('viewerReference').value==='registered'&&!hasReference)el('viewerReference').value='original';const registered=el('viewerReference').value==='registered';const canvas=registered?reference:source;
  if(sourcePane.canvas!==canvas){sourcePane.canvas.style.display='none';sourcePane.canvas=canvas;sourceHost.append(canvas);canvas.style.display='block';}
  sourcePane.par=registered?(comparisonFrame?.pixelAspect||outputFrame?.pixelAspect||1):1;
  el('sourceViewerLabel').textContent=registered?'Registered paraxial reference · same sensor grid':'Untouched original source';fit(sourcePane);
 }
 el('viewerReference').addEventListener('change',chooseSource);
 function clips(){const split=mode==='split';sourceHost.style.clipPath=split?(orientation==='vertical'?`inset(0 ${100-divider}% 0 0)`:`inset(0 0 ${100-divider}% 0)`):'none';renderHost.style.clipPath=split?(orientation==='vertical'?`inset(0 0 0 ${divider}%)`:`inset(${divider}% 0 0 0)`):'none';
  const handle=el('viewerDivider');handle.style.display=split?'block':'none';handle.className=orientation;handle.style.left=orientation==='vertical'?divider+'%':'0';handle.style.top=orientation==='horizontal'?divider+'%':'0';
 }
 el('viewerCompare').addEventListener('change',()=>{
  mode=el('viewerCompare').value;stage.dataset.mode=mode;
  sourceHost.hidden=mode==='render'||(mode==='ab'&&!ab);renderHost.hidden=mode==='original'||(mode==='ab'&&ab);
  if(mode==='split'||mode==='ab'){el('viewerReference').value='registered';chooseSource();}
  requestAnimationFrame(()=>{for(const p of panes)fit(p);clips();});
 });
 el('viewerAB').addEventListener('click',()=>{if(mode!=='ab'){el('viewerCompare').value='ab';el('viewerCompare').dispatchEvent(new Event('change'));}ab=!ab;sourceHost.hidden=!ab;renderHost.hidden=ab;el('viewerAB').textContent=ab?'A: reference':'B: optical';});
 el('viewerSplitDirection').addEventListener('change',()=>{orientation=el('viewerSplitDirection').value;clips();});
 const handle=el('viewerDivider');handle.addEventListener('pointerdown',event=>{event.stopPropagation();handle.setPointerCapture(event.pointerId);});handle.addEventListener('pointermove',event=>{if(!handle.hasPointerCapture(event.pointerId))return;const r=stage.getBoundingClientRect();divider=Math.max(0,Math.min(100,orientation==='vertical'?(event.clientX-r.left)/r.width*100:(event.clientY-r.top)/r.height*100));clips();});
 el('viewerFullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await el('imageViewer').requestFullscreen();}catch(error){el('viewerInspect').textContent=error.message;}});
 new ResizeObserver(()=>{for(const p of panes){if(!p.manual&&!p.host.hidden)fit(p);else paint(p);}}).observe(stage);
 clips();for(const p of panes)fit(p);
 return {
  begin(){renderPane.fitPending=true;},
  sourceChanged(){chooseSource();if(sourcePane.canvas===source)fit(sourcePane);},
  update({frame,referenceFrame=frame,referencePixels,referenceAvailable=true}){outputFrame=frame;comparisonFrame=referenceFrame;hasReference=referenceAvailable&&!!referencePixels;el('viewerReference').querySelector('option[value=registered]').disabled=!hasReference;el('viewerAB').disabled=!hasReference;if(!hasReference&&sourcePane.canvas===reference){el('viewerReference').value='original';chooseSource();}if(!hasReference&&(mode==='ab'||mode==='split')){el('viewerCompare').value='render';el('viewerCompare').dispatchEvent(new Event('change'));}for(const value of ['ab','split'])el('viewerCompare').querySelector(`option[value=${value}]`).disabled=!hasReference;renderPane.par=frame?.pixelAspect||1;if(referencePixels){reference.width=output.width;reference.height=output.height;reference.getContext('2d').putImageData(referencePixels,0,0);}sourcePane.par=sourcePane.canvas===reference?(comparisonFrame?.pixelAspect||renderPane.par):1;
   if(renderPane.fitPending){fit(renderPane);renderPane.fitPending=false;if(linked)link(renderPane);}else paint(renderPane);
   paint(sourcePane);
  },
  dimensions(){return {width:output.width,height:output.height};}
 };
}
root.AccurateLensImageViewer={init};
})(typeof window!=='undefined'?window:globalThis);
