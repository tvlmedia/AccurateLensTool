const assert=require('node:assert/strict'),{flange,mountEnvelope}=require('../js/layout-view.js');
for(const unit of [1,10,25.4]){
 const layout={surfs:[{cz:0,pts:[[-20/unit,0],[20/unit,0]]},{cz:100/unit,cy:0,pts:[[0,100/unit]]}]};
 const result=flange(layout,unit,{width:36,height:24});assert(Math.abs((result.imageZ-result.flangeZ)*unit-52)<1e-12);assert(result.dimensionY<-20/unit);
}
assert.equal(flange(null),null);assert.equal(flange({surfs:[]}),null);
console.log('PL reference is 52 mm before the image plane in mm, cm and inches; annotation bounds include the dimension line.');
for(const unit of [1,10,25.4]){
 const surface=(z,r,glassAfter=false)=>({cz:z/unit,r:r/unit,glassAfter,pts:[[-r/unit,z/unit],[r/unit,z/unit]]});
 const layout={surfs:[surface(40,20,true),surface(60,20),surface(100,12)]};
 const before=JSON.stringify(layout),m=mountEnvelope(layout,unit);
 // Datum z=48; ring extends 3 mm toward lens, 20 mm toward sensor. A
 // 40..60 mm cylinder with 20 mm radius leaves 5 mm to the 25 mm bore.
 for(const [value,expected] of [[m.frontZ*unit,45],[m.rearZ*unit,68],[m.boreRadius*unit,25],[m.pilotRadius*unit,27],[m.outerRadius*unit,35],[m.radialMarginMm,5],[m.rearVertexBehindFlangeMm,12]])assert(Math.abs(value-expected)<1e-10);
 assert.equal(m.polygons.length,2);assert(m.polygons.flat().flat().every(Number.isFinite));
 const collision=mountEnvelope(layout,unit,{bore:30});assert(Math.abs(collision.radialMarginMm+5)<1e-10);
 // Sag extends glass into the mount even though both vertices are in front.
 const bulge={surfs:[{...surface(30,26,true),pts:[[-26/unit,46/unit],[0,30/unit],[26/unit,46/unit]]},surface(44,26),surface(100,12)]};
 assert(mountEnvelope(bulge,unit).radialMarginMm<0,'Curved edge overlap must not be missed by a vertex-only check');
 const away={surfs:[surface(10,20,true),surface(20,20),surface(100,12)]};
 assert.equal(mountEnvelope(away,unit).radialMarginMm,null);
 assert.equal(JSON.stringify(layout),before,'Drawing must not change the prescription');
}
for(const options of [{bore:54},{bore:0},{bore:NaN},{rearDepth:0},{flangeThickness:-1},{flangeDiameter:53}])assert.equal(mountEnvelope({surfs:[{cz:100}]},1,options),null);
assert.equal(mountEnvelope(null),null);assert.equal(flange({surfs:[{cz:100}]},Infinity),null);
console.log('PL ring dimensions, finite wall sections, 2D glass overlap including sag, unit conversion and prescription immutability verified.');
