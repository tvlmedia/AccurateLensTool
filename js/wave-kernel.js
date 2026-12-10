/* PSF adapter for future incoherent image formation; NOT an image renderer. */
(function(root){
'use strict';
function prepare(engine,spectral,lens,{field=0,wavelengthNm=lens.wl[lens.ref],defocusMm=0,zoom=0,maxN=512}={}){
 if(!Number.isInteger(field)||field<0||field>=lens.fields.length||!Number.isFinite(defocusMm))throw Error('Invalid PSF field or focus');
 if(![128,256,512,1024].includes(maxN))throw Error('Invalid FFT size limit');
 const {system,warnings}=spectral.prepare(engine,lens,'monochromatic',{referenceNm:wavelengthNm,zoom});
 const psf=engine.psf(system,field,{defocus:defocusMm/system.unitMM,maxN});
 if(!psf.ok)throw Error('PSF calculation failed');
 if(psf.clipped)throw Error('PSF FFT sampling was limited; kernel is not accepted for image rendering');
 const energy=psf.I.reduce((a,b)=>a+b,0);if(!(energy>0)||!Number.isFinite(energy))throw Error('Invalid PSF energy');
 return {intensity:Float64Array.from(psf.I,v=>v/energy),size:psf.N,pixelPitchMm:psf.d*system.unitMM,field:{...lens.fields[field]},wavelengthNm,defocusMm,zoom,strehl:psf.strehl,normalization:'unit-energy',includesAberrations:true,absoluteThroughput:null,warnings,imageRenderingReady:false};
}
const api={prepare};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensWaveKernel=api;
})(typeof window!=='undefined'?window:globalThis);
