/* Front adapters: physical X/Z and Y/Z sections, independent of the editor's rotational diagram. */
(function(root){
'use strict';
const el=id=>document.getElementById(id);
function draw(E,{sys:S,scale:u,front:f},offset,sensor,source='Image Simulation'){
 const host=el('frontDiagram'),pane=el('frontLayout');
 if(!pane)return;
 pane.hidden=false;
 const z=S.zpos.slice(),D=S.t0||S.lens.surfaces[0].t;
 z[S.N]+=offset/u;
 const label=f.parts?.map(p=>p.sku).join(' + ')||'Synthetic cylinders';
 el('frontCaption').textContent=source+' · '+S.lens.title+' · '+(D*u/1000).toFixed(2)+' m · air gap '+f.gap.toFixed(2)+' mm · rear gap 12 mm';
 const radius=(i,axis)=>S.ap[i]?.r||(axis?S.ap[i]?.rey:S.ap[i]?.rex)||S.semiDia[i];
 const extent=Math.max(15/u,...z.slice(1,S.N).flatMap((_,k)=>[radius(k+1,0),radius(k+1,1)]),Math.max(sensor?.width||0,sensor?.height||0)/2/u);
 const left=-Math.max(14/u,z[S.N]*.08),k=Math.min(930/(z[S.N]-left),210/extent);
 const X=v=>45+(v-left)*k,H=Math.ceil(2*extent*k+76);
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 1024 '+(2*H));svg.style.cssText='display:block;width:100%;background:#0b1525;border-radius:10px';
 const add=(tag,attrs,text)=>{const a=document.createElementNS(ns,tag);for(const [key,value]of Object.entries(attrs))a.setAttribute(key,value);if(text)a.textContent=text;svg.append(a);};
 const line=(x,y,x2,y2,stroke,width=1)=>add('line',{x1:x,y1:y,x2,y2,stroke,'stroke-width':width});
 const title=(x,y,t,fill='#dceaff')=>add('text',{x,y,fill,'font-size':15,'font-family':'system-ui','font-weight':600},t);
 for(const axis of [0,1]){
  const top=H*axis,Y=v=>top+H/2+12-k*v;
  title(20,top+24,axis?'Y · Vertical':'X · Horizontal');
  title(210,top+24,label,'#62d9c4');title(665,top+24,'Taking lens','#8bb7ff');title(943,top+24,'Sensor','#f5cd80');
  line(20,Y(0),1002,Y(0),'#465770');
  let edge=[];
  for(let i=1;i<S.N;i++){
   const r=radius(i,axis);
   const pts=[];
   for(let j=-64;j<=64;j++){
    const v=j*r/64,sag=E.sag(S,i,axis?0:v,axis?v:0);
    if(Number.isFinite(sag))pts.push([X(z[i]+sag),Y(v)]);
   }
   if(i>1&&S.glass[i-1].kind!=='air'){
    const c=i<=4?'#57dec6':'#81b5ff';
    add('polygon',{points:edge.concat(pts.slice().reverse()).join(' '),fill:c,'fill-opacity':.23,stroke:c,'stroke-width':1.4});
   }
   if(i===S.stop)for(const sign of [-1,1])line(X(z[i]),Y(sign*r),X(z[i]),Y(sign*(r+4/u)),'#f5cb73',3);
   edge=pts;
  }
  const sr=(axis?sensor?.height:sensor?.width)/2/u||extent*.5;
  line(X(z[S.N]),Y(-sr),X(z[S.N]),Y(sr),'#f5cd80',3);
  // Sample the front opening and draw only complete, physically transmitted rays.
  for(const angle of [0,3,-3]){
   const rays=[],obj=D*Math.tan(angle*Math.PI/180);
   for(let j=-64;j<=64;j++){
    const slope=(j*radius(1,axis)/64-obj)/D,w=1/Math.hypot(1,slope),v=slope*w;
    const r=E.traceRay(S,S.ref,axis?0:obj,axis?obj:0,-D,axis?0:v,axis?v:0,w,0,{clip:true,rec:true,defocus:offset/u});
    if(!r.ok)continue;
    const pts=r.path.slice(1).map(p=>[X(p[2]),Y(p[axis])]);
    // The engine records nominal vertex Z even when it evaluates a defocused sensor.
    pts[pts.length-1]=[X(z[S.N]),Y(axis?r.y:r.x)];
    pts.unshift([X(left),Y(obj+slope*(D+left))]);rays.push(pts);
   }
   const count=Math.min(7,rays.length);
   for(let i=0;i<count;i++)add('polyline',{points:rays[Math.round(i*(rays.length-1)/Math.max(count-1,1))].join(' '),fill:'none',stroke:angle===0?'#e7efff':angle>0?'#f8ae69':'#b99afa','stroke-opacity':.68,'stroke-width':1});
  }
  line(10,top+H-1,1014,top+H-1,'#33465a');
 }
 host.replaceChildren(svg);
}
root.AccurateLensFrontLayout={draw};
})(typeof window!=='undefined'?window:globalThis);
