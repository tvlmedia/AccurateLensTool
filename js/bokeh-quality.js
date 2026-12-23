/* Resolution-aware ray budgets for the forward bokeh renderer. */
(function(root){
'use strict';
const resolutions={draft:480,preview:960,high:1920,detail:2560,ultra:3840};
const qualities={draft:4096,balanced:65536,smooth:262144,reference:1048576};
const maxSamples=16777216,memoryBudget=512*1024*1024;
function raster(width,height,sensor){
 if(!Number.isInteger(width)||width<16||width>6000||!Number.isInteger(height)||height<0||height>6000||!sensor||!(sensor.width>0&&sensor.height>0))throw Error('Invalid bokeh output dimensions');
 const h=height||Math.round(width*sensor.height/sensor.width);
 if(h<16||h>6000)throw Error('Bokeh output height must be 16–6000 px');
 return {width,height:h,pixels:width*h,memoryBytes:width*h*64,supported:width*h*64<=memoryBudget};
}
function samples(quality,width,height){
 if(!Object.hasOwn(qualities,quality))throw Error('Unknown bokeh detail preset');
 // Keep approximately the same ray density when the output area changes.
 const scale=width*height/(480*320);
 return Math.min(maxSamples,Math.max(16,Math.ceil(qualities[quality]*scale/1024)*1024));
}
const api={resolutions,qualities,maxSamples,memoryBudget,raster,samples};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensBokehQuality=api;
})(typeof window!=='undefined'?window:globalThis);
