'use strict';const F=require('../manufacturing/fixtures.cjs'),S=require('../../js/spectral-flare/configuration');
function plate(){const l=F.lens({r1:0,r2:0,t:5,radius:10});l.surfaces[1].glass.nd=1.5;l.surfaces[1].glass.vd=1e16;l.surfaces[1].glass.name='Synthetic constant-index limit n1.5';l.surfaces[2].t=5;l.surfaces[3].cir=10;l.surfaces[3].edg=10;l.surfaces[3].t=10;return l;}
module.exports={...F,Config:S,plate};
