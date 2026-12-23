/* Shared display annotation; optical buffers and measurements stay unmodified. */
(function(root){
'use strict';
const clean=value=>String(value||'').replace(/[\r\n\t]+/g,' ').replace(/\s+/g,' ').trim();
const number=value=>Number.isFinite(value)&&value>0?String(Number(value.toFixed(2))):null;
function describe(engine,lens,sensor,zoom=0,{apertureChanged=false}={}){
 const title=clean(lens?.title)||clean(lens?.fileName).replace(/\.(zmx|seq|len|txt|csv|tsv)$/i,'');
 let focal=null,aperture=null;
 try{const S=engine.buildSystem(lens,{zoom,firstOrderOnly:true});if(!S.errors.length){focal=number(Math.abs(S.par.efl)*S.unitMM);aperture=number(Math.abs(S.par.fno));}}catch{}
 const parts=[title];
 if(focal&&!/\d\s*mm\b/i.test(title))parts.push(focal+'mm');
 // A T-stop is retained only when explicitly present in the imported name.
 // It cannot be computed from a geometric f-number.
 if(aperture&&(apertureChanged||!/(?:\bT\s*\/?\s*\d|\bF\s*\/?\s*\d)/i.test(title)))parts.push('f/'+aperture);
 const dimensions=[number(sensor?.width),number(sensor?.height)];
 return {lens:parts.filter(Boolean).join(' · ')||'Lens',sensor:[clean(sensor?.name),dimensions.every(Boolean)?dimensions.join(' × ')+' mm':''].filter(Boolean).join(' · ')};
}
function draw(canvas,label){
 if(!label)return;const ctx=canvas.getContext('2d'),width=canvas.width,height=canvas.height;
 // A 480px preview uses 10px text; full-resolution exports scale proportionally.
 const font=Math.max(10,Math.min(32,Math.round(width/70))),pad=Math.max(4,Math.round(font*.6)),lineHeight=Math.ceil(font*1.35),available=Math.max(1,width-pad*4);
 ctx.save();ctx.font=`500 ${font}px system-ui, -apple-system, sans-serif`;ctx.textBaseline='top';ctx.textAlign='left';
 const lines=[];
 for(const text of [label.lens,label.sensor]){
  let line='';for(const word of clean(text).split(' ')){
   if(line&&ctx.measureText(line+' '+word).width>available){lines.push(line);line='';}line+=(line?' ':'')+word;
  }if(line)lines.push(line);
 }
 const boxHeight=lines.length*lineHeight+pad*2,top=Math.max(0,height-boxHeight-pad),boxWidth=Math.min(width-pad*2,Math.max(...lines.map(line=>ctx.measureText(line).width),0)+pad*2);
 ctx.fillStyle='rgba(0,0,0,0.64)';ctx.fillRect(pad,top,boxWidth,Math.min(boxHeight,height));ctx.fillStyle='#fff';
 lines.forEach((line,i)=>ctx.fillText(line,pad*2,top+pad+i*lineHeight,available));ctx.restore();
}
const api={describe,draw};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensRenderLabel=api;
})(typeof window!=='undefined'?window:globalThis);
