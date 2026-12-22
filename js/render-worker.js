/* Dedicated experimental throughput worker; existing analysis workers untouched. */
importScripts('../data/glass.js','../data/absorb.js','engine.js?v=20261211-timos1','image-geometry.js','render-core.js?v=20261222-imagefix','image-simulation.js?v=20261222-imagefix','chart-render.js?v=20261222-imagefix');
let system=null,texture=null,kind="diagnostic";
self.onmessage=event=>{
 const m=event.data;
 try{
  if(m.type==='init'){
   self.LLE.setAbsorption(self.LL_ABSORB);texture=m.texture||null;kind=m.kind||'diagnostic';
   for(const [name,glasses] of Object.entries(m.catalogs||{}))self.LLE.addUserCatalog(name,glasses);
   system=self.LLE.buildSystem(m.lens,{zoom:m.zoom||0});
   if(system.errors.length)throw Error(system.errors.join('; '));
   // Fail before dispatch if tracing or requested material data are unsupported.
   const check=self.LLE.traceBackward(system,system.ref,[0,0,system.zpos[system.N]],[0,0,-1],{objectZ:m.objectZ,transmission:m.transmission||'none',absorb:!!m.absorb,record:false});
   if(!check.ok&&!['clip','miss','tir'].includes(check.why))throw Error(check.why);
   const warnings=[...(system.warnings||[]),...(system.approx||[]).map(g=>'Approximate model glass: '+g.glass)];
   const inferred=system.ap.filter((ap,i)=>i>0&&i<system.N&&ap&&!ap.user).length;if(inferred)warnings.push(inferred+' surface apertures are inferred from reference rays, not measured mechanical openings.');
   self.postMessage({type:'ready',warnings});
  }else if(m.type==='tile'){
   if(!system)throw Error('Worker not initialized');
   const result=kind==='chart'?self.AccurateLensChartRender.tile(self.LLE,system,m.job,texture):self.AccurateLensRenderCore.diagnosticTile(self.LLE,system,m.job);
   if(!result.throughput)result.throughput=result.data.slice();if(!result.reference)result.reference=new Float32Array(result.data.length);
   self.postMessage({type:'tile',result},[result.data.buffer,result.squares.buffer,result.acceptance.buffer,result.throughput.buffer,result.reference.buffer]);
  }else throw Error('Unknown render message');
 }catch(error){self.postMessage({type:'error',error:error.message});}
};
