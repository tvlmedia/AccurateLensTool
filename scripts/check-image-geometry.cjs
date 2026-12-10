const assert=require('node:assert/strict'),G=require('../js/image-geometry.js'),S=require('../js/sensor.js');
for(const sensor of S.presets){
 const before=JSON.stringify(sensor);
 for(const width of Object.values(G.widths)){
  const f=G.frame(sensor,width,320,{match:true});assert.equal(f.height,Math.round(width*sensor.height/sensor.width));assert.equal(f.gateWidth,sensor.width);assert.equal(f.gateHeight,sensor.height);
  assert.deepEqual(G.sensorPoint(f,width/2,f.height/2),[0,0]);
  assert(Math.abs(f.width*f.pixelAspect/f.height-sensor.width/sensor.height)<1e-12);
 }
 assert.equal(JSON.stringify(sensor),before);
}
const mini=S.presets[0];assert.equal(G.frame(mini,960,640).height,617);
const boxed=G.frame(mini,960,640,{match:false,mode:'letterbox'});assert.equal(boxed.pixelAspect,1);assert.equal(G.sensorPoint(boxed,0,0),null);assert.equal(boxed.gateWidth,28.25);
const cropped=G.frame(mini,960,640,{match:false,mode:'crop'});assert(Math.abs(cropped.gateWidth-27.255)<1e-12);assert.equal(cropped.gateHeight,18.17);assert(Math.abs(cropped.pixelAspect-1)<1e-12);
const nonSquare=G.frame(mini,960,640,{match:false,mode:'nonsquare'});assert(nonSquare.pixelAspect>1.03);assert.equal(nonSquare.gateWidth,28.25);
const portrait=G.frame({width:24,height:36},480,320);assert.equal(portrait.height,720);
// Identity sensor projection of a physical circle and square: no optical warp involved.
for(const mode of ['letterbox','crop','nonsquare']){
 const f=G.frame(mini,240,160,{match:false,mode});let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
 for(let y=0;y<f.height;y++)for(let x=0;x<f.width;x++){const p=G.sensorPoint(f,x+.5,y+.5);if(p&&Math.hypot(...p)<=4){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
 assert(Math.abs((x1-x0+1)*f.pixelAspect-(y1-y0+1))<2,'Identity circle must remain circular after physical pixel aspect');
 const squareX=4/f.pitchX*f.pixelAspect,squareY=4/f.pitchY;assert(Math.abs(squareX-squareY)<1e-12);
}
const state={x:-40,y:25,scale:2},cursor={x:120,y:90},next=G.zoomAt(state,cursor,4);
assert.equal((cursor.x-state.x)/state.scale,(cursor.x-next.x)/next.scale);assert.equal((cursor.y-state.y)/state.scale,(cursor.y-next.y)/next.scale);
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=','base64');
const enriched=G.pngPhysical(png,nonSquare.pitchX,nonSquare.pitchY);assert.equal(enriched.length,png.length+21);assert.deepEqual([...enriched.slice(0,33)],[...png.slice(0,33)]);assert.deepEqual([...enriched.slice(54)],[...png.slice(33)]);
const xPpm=new DataView(enriched.buffer).getUint32(41),yPpm=new DataView(enriched.buffer).getUint32(45);assert(Math.abs(yPpm/xPpm-nonSquare.pixelAspect)<.0001);
assert.equal(G.pngPhysical(enriched,nonSquare.pitchX,nonSquare.pitchY).length,enriched.length,'No duplicate physical metadata');
console.log('All sensor presets, matched output, fit/crop/non-square geometry, portrait, identity circle/square, cursor zoom and pixel-preserving PNG metadata passed.');
