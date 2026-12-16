'use strict';
const D=require('../optical-dna/data'),Maker=require('../manufacturing');
// Import ONLY explicitly declared clearance geometry. Unknown housing/camera volumes stay unknown.
function fromManufacturing(lens,profile,provenance){require('./coatings').evidence(provenance);const report=Maker.analyze(lens,profile);return {report,unsupported:'Only explicit planar baffles are traced. Phase10 volume clearance reports remain diagnostic; no automatic volume→black baffle conversion.'};}
module.exports={fromManufacturing};
