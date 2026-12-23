/* Last working prescription, stored locally; raw source images and history are excluded. */
(function(root){
'use strict';
const key='accuratelens-last-lens-v1';
function save(state,storage){
 try{storage=storage||root.localStorage;storage.setItem(key,JSON.stringify({version:1,lens:state.lens,file:state.file||'',sampleFile:state.sampleFile||null,zoom:state.zoom||0}));return true;}catch{return false;}
}
function load(engine,samples=[],storage){
 try{
  storage=storage||root.localStorage;const raw=storage.getItem(key);if(!raw)return null;const state=JSON.parse(raw),lens=state.lens;
  if(state.version!==1||!lens||!Array.isArray(lens.surfaces)||lens.surfaces.length<3||!Array.isArray(lens.wl)||!lens.wl.length||!lens.pupil)throw Error('Invalid saved lens');
  const zoom=Number.isInteger(state.zoom)&&state.zoom>=0&&state.zoom<(lens.zoom?.n||1)?state.zoom:0;
  const S=engine.buildSystem(lens,{zoom});if(S.errors.length)throw Error('Saved prescription unavailable');
  return {lens,file:typeof state.file==='string'?state.file:lens.fileName||'Restored lens',sample:samples.find(sample=>sample.file===state.sampleFile)||null,zoom};
 }catch{try{storage.removeItem(key);}catch{}return null;}
}
const api={key,save,load};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensSession=api;
})(typeof window!=='undefined'?window:globalThis);
