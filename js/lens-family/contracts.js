'use strict';
const D=require('../optical-dna/data');
const version='lens-family/1.0.0',build='20261216-family12',schemaVersion='1.0.0';
function known(o,keys,name){if(!o||typeof o!=='object'||Array.isArray(o)||Object.keys(o).some(k=>!keys.includes(k)))throw Error('Unknown/malformed '+name+' field');}
function seal(body){const copy=D.clone(body);delete copy.contentHash;return D.freeze({...copy,contentHash:D.hash(copy)});}
function check(o,kind){if(!o||typeof o!=='object')throw Error('Missing '+kind);const {contentHash,...body}=o;if(D.hash(body)!==contentHash)throw Error(kind+' integrity mismatch');return true;}
function evidence(p){if(!p||!['user_assumption','synthetic','simulation','imported','measured','supplier_confirmed','unknown'].includes(p.status)||typeof p.source!=='string'||!p.source.trim())throw Error('Explicit source provenance required');if(['measured','supplier_confirmed'].includes(p.status)&&!p.document)throw Error('Measured/supplier evidence requires document');return p;}
const limitations=['No complete matched or production-ready OMIT family established.','35mm Mini LF coverage/corners and Protocol C background remain unresolved; prior LPL rear protrusion21.2563615106mm, actual camera compatibility unknown.','85mm complete optical/manufacturing qualification outstanding.','Approximate original glasses and supplier/manufacturing assumptions preserved.','Physical samples/calibration outstanding; provisional T-number is not measured T-stop.','Decenter/tilt/wedge/glass variation tolerance, thin films, scatter and veiling glare unsupported.'];
module.exports={D,version,build,schemaVersion,known,seal,check,evidence,limitations};
