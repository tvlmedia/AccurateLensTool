(function(root){
'use strict';
function pngConfig(png,configuration){
 const text=new TextEncoder().encode(JSON.stringify(configuration)),key=new TextEncoder().encode('AccurateLensBokeh'),payload=new Uint8Array(key.length+5+text.length);payload.set(key);payload.set(text,key.length+5);
 const type=new TextEncoder().encode('iTXt'),chunk=new Uint8Array(payload.length+12),view=new DataView(chunk.buffer);view.setUint32(0,payload.length);chunk.set(type,4);chunk.set(payload,8);let crc=0xffffffff;for(let i=4;i<chunk.length-4;i++){crc^=chunk[i];for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}view.setUint32(chunk.length-4,(crc^0xffffffff)>>>0);
 const out=new Uint8Array(png.length+chunk.length);out.set(png.slice(0,-12));out.set(chunk,png.length-12);out.set(png.slice(-12),out.length-12);return out;
}
const api={pngConfig};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensBokehExport=api;
})(typeof window!=='undefined'?window:globalThis);
