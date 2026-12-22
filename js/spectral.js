/* Spectral preparation and approximate RGB-source colour integration. */
(function(root){
  'use strict';
  const modes=Object.freeze({monochromatic:1,rgb:3,spectral:9,high:21});
  function wavelengths(mode,referenceNm=587.5618){
    if(!Object.hasOwn(modes,mode))throw new Error('Unknown spectral mode');
    if(!Number.isFinite(referenceNm)||referenceNm<380||referenceNm>780)throw new Error('Reference wavelength must be 380–780 nm');
    if(mode==='monochromatic')return [referenceNm];
    if(mode==='rgb')return [656.2725,587.5618,486.1327];
    // Midpoint quadrature grid, visible-band approximation. Not a sensor response.
    const count=modes[mode];return Array.from({length:count},(_,i)=>380+(i+.5)*400/count);
  }
  function srgbToLinear(value){
    if(!Number.isFinite(value)||value<0||value>1)throw new Error('Encoded sRGB component must be in [0,1]');
    return value<=.04045?value/12.92:Math.pow((value+.055)/1.055,2.4);
  }
  function linearToSrgb(value){
    if(!Number.isFinite(value)||value<0)throw new Error('Linear component must be finite and nonnegative');
    // No implicit clipping/exposure; HDR values may encode above 1.
    return value<=.0031308?12.92*value:1.055*Math.pow(value,1/2.4)-.055;
  }
  function prepare(engine,lens,mode,options={}){
    const reference=options.referenceNm??lens.wl[lens.ref];
    const grid=wavelengths(mode,reference),copy=JSON.parse(JSON.stringify(lens));
    // Do not silently fall back from an exact design index table to catalog glass.
    if(copy.indexTable&&!grid.every(w=>copy.indexTable.wl.some(v=>Math.abs(v-w)<.005)))
      throw new Error('Requested wavelengths are absent from the design index table; explicit fallback policy required');
    copy.wl=grid;copy.wtw=grid.map(()=>1);
    copy.ref=grid.reduce((best,w,i)=>Math.abs(w-reference)<Math.abs(grid[best]-reference)?i:best,0);
    const system=engine.buildSystem(copy,{zoom:options.zoom??0});
    if(system.errors.length)throw new Error(system.errors.join('; '));
    return {mode,system,wavelengthsNm:system.wl.slice(),
      // Per-sample wavelength measure only; no CIE/sensor colour weights here.
      binWidthNm:(mode==='spectral'||mode==='high')?400/grid.length:null,
      warnings:[...(system.warnings||[]),...(system.approx||[]).map(g=>`Approximate model glass: ${g.glass}`)],
      colorIntegrationReady:false};
  }
  // Positive channel quadrature, normalized so a neutral source stays neutral.
  // RGB inputs cannot uniquely reconstruct a physical spectrum or sensor response.
  function channelWeights(mode,grid){
    if(mode==='rgb')return grid.map((_,i)=>[0,1,2].map(c=>c===i?1:0));
    const weights=grid.map(w=>[610,545,455].map((center,c)=>Math.exp(-.5*((w-center)/[45,38,30][c])**2)));
    const totals=[0,1,2].map(c=>weights.reduce((sum,w)=>sum+w[c],0));
    return weights.map(w=>w.map((v,c)=>v/totals[c]));
  }
  function renderTile(engine,S,job,texture,kind,mode){
    const trace=(j,t)=>kind==='chart'?root.AccurateLensChartRender.tile(engine,S,j,t):root.AccurateLensRenderCore.diagnosticTile(engine,S,j);
    if(mode==='monochromatic')return trace(job,texture);
    const weights=channelWeights(mode,S.wl),length=job.tile.width*job.tile.height;
    const result={tile:job.tile,sampleCount:job.sampleCount,attempted:0,accepted:0};
    for(const key of ['data','squares','acceptance','throughput','reference'])result[key]=new Float32Array(length);
    result.rgb=new Float32Array(length*3);result.referenceRGB=new Float32Array(length*3);
    const luminance=[.2126,.7152,.0722];
    for(let w=0;w<S.wl.length;w++)for(let c=0;c<3;c++){
      const weight=weights[w][c];if(!weight)continue;
      const channelTexture=texture?{...texture,data:texture.channels?.[c]||texture.data}:null;
      const pass=trace({...job,wavelengthIndex:w,backgroundRadiance:job.backgroundRGB?.[c]??job.backgroundRadiance},channelTexture);
      result.attempted+=pass.attempted;result.accepted+=pass.accepted;
      for(let i=0;i<length;i++){
        result.rgb[i*3+c]+=weight*pass.data[i];result.referenceRGB[i*3+c]+=weight*(pass.reference?.[i]||0);
        for(const key of ['data','squares','acceptance','throughput','reference'])result[key][i]+=luminance[c]*weight*(pass[key]?.[i]??(key==='throughput'?pass.data[i]:0));
      }
    }
    // Progress is measured in completed pixel samples, independent of quadrature size.
    const attempts=job.tile.width*job.tile.height*job.sampleCount;
    result.accepted=result.accepted/result.attempted*attempts;result.attempted=attempts;
    return result;
  }
  const api={modes,wavelengths,srgbToLinear,linearToSrgb,prepare,channelWeights,renderTile};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensSpectral=api;
})(typeof window!=='undefined'?window:globalThis);
