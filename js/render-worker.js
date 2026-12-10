/* Dedicated experimental throughput worker; existing analysis workers untouched. */
importScripts('../data/glass.js','../data/absorb.js','engine.js','render-core.js');
let system=null;
self.onmessage=event=>{
 const m=event.data;
 try{
  if(m.type==='init'){
   self.LLE.setAbsorption(self.LL_ABSORB);
   for(const [name,glasses] of Object.entries(m.catalogs||{}))self.LLE.addUserCatalog(name,glasses);
   system=self.LLE.buildSystem(m.lens,{zoom:m.zoom||0});
   if(system.errors.length)throw Error(system.errors.join('; '));
   // Fail before dispatch if tracing or requested material data are unsupported.
   const check=self.LLE.traceBackward(system,system.ref,[0,0,system.zpos[system.N]],[0,0,-1],{objectZ:m.objectZ,transmission:m.transmission||'none',absorb:!!m.absorb,record:false});
   if(!check.ok&&!['clip','miss','tir'].includes(check.why))throw Error(check.why);
   self.postMessage({type:'ready'});
  }else if(m.type==='tile'){
   if(!system)throw Error('Worker not initialized');
   const result=self.AccurateLensRenderCore.diagnosticTile(self.LLE,system,m.job);
   self.postMessage({type:'tile',result},[result.data.buffer,result.squares.buffer,result.acceptance.buffer]);
  }else throw Error('Unknown render message');
 }catch(error){self.postMessage({type:'error',error:error.message});}
};
