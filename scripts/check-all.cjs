const {spawnSync}=require('node:child_process');
const path=require('node:path');process.chdir(path.join(__dirname,'..'));
for(const script of ['check.cjs','check-sensor.cjs','check-apertures.cjs','check-bokeh.cjs','check-image-setup.cjs','check-image-geometry.cjs','check-backward.cjs','check-spectral.cjs','check-radiometry.cjs','check-wave-kernel.cjs','check-chart-render.cjs','validate-optics.cjs','optical-dna/check.cjs','optical-dna/scaling.cjs','optical-dna/check-workers.cjs','optical-dna/check-browser-reference.cjs','optical-dna-maker/check.cjs','optical-dna-maker/check-browser.cjs','optical-dna-reliability/check.cjs','optical-dna-reliability/engine-parity.cjs','optical-dna-response/check.cjs','optical-dna-response/check-browser.cjs','optical-dna-character/check.cjs','optical-dna-character/check-browser.cjs']){
 const result=spawnSync(process.execPath,[path.join('scripts',script)],{stdio:'inherit'});if(result.status!==0)process.exit(result.status||1);
}
