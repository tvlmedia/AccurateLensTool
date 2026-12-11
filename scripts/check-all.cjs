const {spawnSync}=require('node:child_process');
const path=require('node:path');process.chdir(path.join(__dirname,'..'));
for(const script of ['check.cjs','check-sensor.cjs','check-apertures.cjs','check-bokeh.cjs','check-image-setup.cjs','check-image-geometry.cjs','check-backward.cjs','check-spectral.cjs','check-radiometry.cjs','check-wave-kernel.cjs','check-chart-render.cjs','validate-optics.cjs']){
 const result=spawnSync(process.execPath,[path.join('scripts',script)],{stdio:'inherit'});if(result.status!==0)process.exit(result.status||1);
}
