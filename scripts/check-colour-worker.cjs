const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
process.chdir(require('path').join(__dirname,'..'));
for(const mode of ['monochromatic','rgb','spectral','high']){
 const c={};c.self=c;c.window=c;c.globalThis=c;vm.createContext(c);c.importScripts=(...paths)=>{for(const path of paths)vm.runInContext(fs.readFileSync('js/'+path.split('?')[0],'utf8'),c);};let response;c.postMessage=(m,buffers)=>{structuredClone(m,{transfer:buffers||[]});response=m;};
 vm.runInContext(fs.readFileSync('js/render-worker.js','utf8'),c);vm.runInContext(fs.readFileSync('data/sample.js','utf8'),c);
 const lens=c.LLE.parseSeq(c.LL_SAMPLES[1].text);lens.surfaces[0].t=1000;
 c.onmessage({data:{type:'init',lens,spectral:mode,objectZ:-1000,kind:'chart',texture:{width:1,height:1,data:new Uint16Array([65535]),channels:[new Uint16Array([65535]),new Uint16Array([0]),new Uint16Array([0])]}}});assert.equal(response.type,'ready',response.error);
 c.onmessage({data:{type:'tile',job:{tile:{x:0,y:0,width:2,height:2},width:2,height:2,sensor:{width:1,height:1},objectZ:-1000,sampleStart:0,sampleCount:4,seed:42,plane:{distance:1000,width:10000,height:10000}}}});assert.equal(response.type,'tile',response.error);console.log(mode+': actual worker initialization, tile dispatch and transferable buffers OK');
}
