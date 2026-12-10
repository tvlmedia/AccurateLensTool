/* Physical sensor gate to output raster; independent of the optical prescription. */
(function(root){
'use strict';
const widths={draft:480,preview:960,high:1920,ultra:3840,reference:6000};
function frame(sensor,width,height,{match=true,mode='letterbox'}={}){
 if(!sensor||![sensor.width,sensor.height].every(v=>Number.isFinite(v)&&v>0)||!Number.isInteger(width)||width<1||width>6000)throw Error('Invalid sensor or output width');
 if(match)height=Math.round(width*sensor.height/sensor.width);
 if(!Number.isInteger(height)||height<1||height>12000)throw Error('Invalid output height (1–12000)');
 if(!['letterbox','crop','nonsquare'].includes(mode))throw Error('Invalid sensor fitting mode');
 let gateWidth=sensor.width,gateHeight=sensor.height,activeWidth=width,activeHeight=height;
 if(!match&&mode==='crop'){
  const ratio=width/height;if(gateWidth/gateHeight>ratio)gateWidth=gateHeight*ratio;else gateHeight=gateWidth/ratio;
 }else if(!match&&mode==='letterbox'){
  const scale=Math.min(width/gateWidth,height/gateHeight);activeWidth=gateWidth*scale;activeHeight=gateHeight*scale;
 }
 const pitchX=gateWidth/activeWidth,pitchY=gateHeight/activeHeight;
 return {width,height,gateWidth,gateHeight,activeWidth,activeHeight,left:(width-activeWidth)/2,top:(height-activeHeight)/2,pitchX,pitchY,pixelAspect:pitchX/pitchY,match,mode:match?'matched':mode};
}
function sensorPoint(f,x,y){
 if(x<f.left||y<f.top||x>=f.left+f.activeWidth||y>=f.top+f.activeHeight)return null;
 return [(x-f.left-f.activeWidth/2)*f.pitchX,(f.activeHeight/2-(y-f.top))*f.pitchY];
}
function zoomAt(state,cursor,nextScale,par=1){
 const ratio=nextScale/state.scale;return {scale:nextScale,x:cursor.x-(cursor.x-state.x)*ratio,y:cursor.y-(cursor.y-state.y)*ratio};
}
// PNG pHYs preserves raw pixels and advertises their physical aspect ratio.
function crc32(bytes){let crc=0xffffffff;for(const byte of bytes){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
function pngPhysical(bytes,pitchX,pitchY){
 const src=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);
 if(src[0]!==137||src[1]!==80||!Number.isFinite(pitchX)||!Number.isFinite(pitchY)||pitchX<=0||pitchY<=0)throw Error('Invalid PNG or pixel pitch');
 const chunk=new Uint8Array(21),view=new DataView(chunk.buffer);view.setUint32(0,9);chunk.set([112,72,89,115],4);view.setUint32(8,Math.max(1,Math.round(1000/pitchX)));view.setUint32(12,Math.max(1,Math.round(1000/pitchY)));chunk[16]=1;view.setUint32(17,crc32(chunk.subarray(4,17)));
 const parts=[src.subarray(0,33),chunk];let offset=33;
 while(offset<src.length){const size=new DataView(src.buffer,src.byteOffset+offset,4).getUint32(0)+12;if(offset+size>src.length)throw Error('Invalid PNG chunk');const type=String.fromCharCode(...src.subarray(offset+4,offset+8));if(type!=='pHYs')parts.push(src.subarray(offset,offset+size));offset+=size;}
 const result=new Uint8Array(parts.reduce((n,a)=>n+a.length,0));offset=0;for(const p of parts){result.set(p,offset);offset+=p.length;}return result;
}
const api={widths,frame,sensorPoint,zoomAt,pngPhysical};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensGeometry=api;
})(typeof self!=='undefined'?self:globalThis);
