const assert=require('node:assert/strict'),{flange}=require('../js/layout-view.js');
for(const unit of [1,10,25.4]){
 const layout={surfs:[{cz:0,pts:[[-20/unit,0],[20/unit,0]]},{cz:100/unit,cy:0,pts:[[0,100/unit]]}]};
 const result=flange(layout,unit,{width:36,height:24});assert(Math.abs((result.imageZ-result.flangeZ)*unit-52)<1e-12);assert(result.dimensionY<-20/unit);
}
assert.equal(flange(null),null);assert.equal(flange({surfs:[]}),null);
console.log('PL reference is 52 mm before the image plane in mm, cm and inches; annotation bounds include the dimension line.');
