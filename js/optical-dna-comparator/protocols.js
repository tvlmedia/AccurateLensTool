/* Bind existing solver evidence to the unchanged physical irises it actually used. */
'use strict';const DNA=require('../optical-dna'),Context=require('../optical-dna/context');
function bind(solution,reference,candidate){const read=l=>{const c=DNA.createContext(l),r=Context.privateRuntime(c);if(r.failure)throw Error(r.failure.reason);return {prescriptionHash:c.prescriptionHash,physicalStopDiameterMm:r.stopDiameterMm,nominalFNumber:r.nominalFNumber};};return {...solution,acquisitionBinding:{reference:read(reference),candidate:read(candidate),meaning:'Physical iris on original solver prescription; focus/source changes do not replace this iris. Compared acquired records must preserve it.'}};}
module.exports={bind};
