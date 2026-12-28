importScripts('../data/glass.js','../data/absorb.js','../data/front-stock.js?v=1','engine.js?v=20261228-cyl','render-core.js','apertures.js','focus-search.js','bokeh-core.js?v=20261228-cyl');
let P,c;
self.onmessage=event=>{const m=event.data;try{
 if(m.type==='init'){for(const [name,data]of Object.entries(m.catalogs||{}))self.LLE.addUserCatalog(name,data);self.LLE.setAbsorption(self.LL_ABSORB);c=m.configuration;P=self.AccurateLensBokehCore.prepare(self.LLE,m.lens,c);self.postMessage({type:'ready'});}
 else if(m.type==='batch'){const start=performance.now(),result=self.AccurateLensBokehCore.batch(self.LLE,P,c,m.sourceId,m.start,m.count);self.postMessage({type:'batch',id:m.id,result,traceMs:performance.now()-start},[result.pixels.buffer,result.weights.buffer]);}
 else throw Error('Unknown bokeh worker message');
}catch(error){self.postMessage({type:'error',error:error.message});}};
