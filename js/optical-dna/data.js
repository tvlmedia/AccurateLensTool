'use strict';
const crypto=require('node:crypto');
const typed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array};
function encode(value,seen=new Set()){
 if(value===null)return ['null'];const type=typeof value;
 if(type==='undefined')return ['undefined'];if(type==='number')return ['number',Number.isNaN(value)?'NaN':value===Infinity?'+Infinity':value===-Infinity?'-Infinity':Object.is(value,-0)?'-0':value];
 if(type==='string'||type==='boolean')return [type,value];if(type==='bigint')return ['bigint',String(value)];
 if(type!=='object')throw Error('Unsupported snapshot data: '+type);if(seen.has(value))throw Error('Cyclic snapshot data');seen.add(value);let node;
 if(Object.getOwnPropertySymbols(value).length)throw Error('Symbol properties are not snapshot DTO data');
 if(!(value instanceof Date)&&!ArrayBuffer.isView(value))for(const k of Object.getOwnPropertyNames(value)){if(Array.isArray(value)&&k==='length')continue;const d=Object.getOwnPropertyDescriptor(value,k);if(!d.enumerable||!Object.hasOwn(d,'value'))throw Error('Non-enumerable/accessor snapshot data unsupported');}
 if(value instanceof Date&&Object.keys(value).length)throw Error('Custom Date properties unsupported');if(ArrayBuffer.isView(value)&&Object.keys(value).length!==value.length)throw Error('Custom typed-array properties unsupported');
 if(value instanceof Date)node=['date',Number.isNaN(+value)?'invalid':value.toISOString()];
 else if(ArrayBuffer.isView(value)){const name=value.constructor.name;if(!typed[name])throw Error('Unsupported snapshot view');node=['typed',name,Array.from(value,v=>encode(v,seen))];}
 else if(Array.isArray(value))node=['array',value.length,Object.keys(value).sort().map(k=>[k,encode(value[k],seen)])];
 else{const proto=Object.getPrototypeOf(value);if(proto!==null&&proto!==Object.prototype)throw Error('Snapshot requires plain data objects');node=['object',proto===null?'null':'plain',Object.keys(value).sort().map(k=>[k,encode(value[k],seen)])];}
 seen.delete(value);return node;
}
function decode(node,depth=0){
 if(depth>100||!Array.isArray(node)||typeof node[0]!=='string')throw Error('Invalid snapshot tree');const [t,v,entries]=node;
 const exact=n=>{if(node.length!==n)throw Error('Invalid snapshot node arity');};
 if(t==='null'||t==='undefined'){exact(1);return t==='null'?null:undefined;}
 if(t==='string'||t==='boolean'){exact(2);if(typeof v!==t)throw Error('Invalid snapshot primitive');return v;}
 if(t==='number'){exact(2);if(typeof v==='number'&&Number.isFinite(v))return v;if(typeof v==='string'&&Object.hasOwn({'NaN':0,'+Infinity':0,'-Infinity':0,'-0':0},v))return {'NaN':NaN,'+Infinity':Infinity,'-Infinity':-Infinity,'-0':-0}[v];throw Error('Invalid snapshot number');}
 if(t==='bigint'){exact(2);if(typeof v!=='string'||! /^-?\d+$/.test(v))throw Error('Invalid bigint');return BigInt(v);}
 if(t==='date'){exact(2);if(v==='invalid')return new Date(NaN);const d=new Date(v);if(typeof v!=='string'||Number.isNaN(+d)||d.toISOString()!==v)throw Error('Invalid date');return d;}
 if(t==='typed'){exact(3);if(!Object.hasOwn(typed,v)||!Array.isArray(entries))throw Error('Invalid typed data');return new typed[v](entries.map(e=>decode(e,depth+1)));}
 if(t==='object'||t==='array'){
  exact(3);if(!Array.isArray(entries))throw Error('Invalid snapshot entries');let result;if(t==='array'){if(!Number.isInteger(v)||v<0||v>1e7)throw Error('Invalid array length');result=new Array(v);}else{if(!['null','plain'].includes(v))throw Error('Invalid prototype');result=v==='null'?Object.create(null):{};}
  let previous=null;for(const e of entries){if(!Array.isArray(e)||e.length!==2||typeof e[0]!=='string'||(previous!==null&&e[0]<=previous))throw Error('Noncanonical snapshot keys');const k=e[0];if(t==='array'&&(k==='length'||(/^\d+$/.test(k)&&+k>=v)))throw Error('Invalid array key');Object.defineProperty(result,k,{value:decode(e[1],depth+1),enumerable:true,writable:true,configurable:true});previous=k;}return result;
 }
 throw Error('Unsupported snapshot node');
}
function clone(v){return decode(encode(v));}
function freeze(v,seen=new WeakSet()){if(v&&typeof v==='object'&&!ArrayBuffer.isView(v)&&!seen.has(v)){seen.add(v);for(const x of Object.values(v))freeze(x,seen);Object.freeze(v);}return v;}
function jsonSafe(value,path='$',seen=new Set(),done=new WeakSet()){
 if(value===null||typeof value==='string'||typeof value==='boolean')return;
 if(typeof value==='number'){if(!Number.isFinite(value))throw Error('Nonfinite JSON number at '+path);return;}
 if(!value||typeof value!=='object'||ArrayBuffer.isView(value)||value instanceof Date)throw Error('Non-JSON value at '+path);
 if(seen.has(value))throw Error('Cyclic JSON');if(done.has(value))return;seen.add(value);
 if(Array.isArray(value)){for(let i=0;i<value.length;i++){if(!Object.hasOwn(value,i))throw Error('Sparse JSON array at '+path);jsonSafe(value[i],path+'['+i+']',seen,done);}}
 else{if(![Object.prototype,null].includes(Object.getPrototypeOf(value)))throw Error('Non-plain JSON object');for(const k of Object.keys(value))jsonSafe(value[k],path+'.'+k,seen,done);}
 seen.delete(value);done.add(value);
}
function canonical(value){jsonSafe(value);const memo=new WeakMap();function write(v){if(v===null||typeof v!=='object')return JSON.stringify(v);if(memo.has(v))return memo.get(v);const text=Array.isArray(v)?'['+v.map(write).join(',')+']':'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+write(v[k])).join(',')+'}';memo.set(v,text);return text;}return write(value);}
const sha=text=>crypto.createHash('sha256').update(text).digest('hex');
const hash=value=>sha(canonical(value));
function snapshot(value){const data={encoding:'dna-tree/1',tree:encode(value)};return freeze({...data,hash:hash(data)});}
function restore(s){if(!s||s.encoding!=='dna-tree/1'||Object.keys(s).sort().join(',')!=='encoding,hash,tree'||s.hash!==hash({encoding:s.encoding,tree:s.tree}))throw Error('Snapshot identity mismatch');const value=decode(s.tree);if(canonical(encode(value))!==canonical(s.tree))throw Error('Noncanonical snapshot');return value;}
module.exports={encode,decode,clone,freeze,jsonSafe,canonical,sha,hash,snapshot,restore};
