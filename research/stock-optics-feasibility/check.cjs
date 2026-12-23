'use strict';
// Feasibility experiment from published specifications, not a supplier ZMX download.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../../js/optical-dna/backend').create().engine;
const source = 'https://www.edmundoptics.com/p/25mm-dia.-x-100mm-fl-vis-0deg-coated-achromatic-lens/7727/';
const part = {
  supplier: 'Edmund Optics', sku: '47-641', source,
  provenance: 'Manually transcribed public product specifications; rounded nominal geometry',
  diameterMm: 25, clearApertureMm: 24,
  radiiMm: [61.47, -44.64, -129.94], thicknessesMm: [6, 2.5],
  glasses: ['N-BK7', 'N-SF5'], nominalEflMm: 100, nominalBflMm: 95.92,
  referenceWavelengthNm: 587.6,
  listedUnitPrice: {amount: 127, currency: 'USD', quantity: '1–5', checkedOn: '2026-12-23',
    status: 'Web listing; not a quote or landed EU cost'},
  redistributionPermission: 'Not established for supplier catalogs',
};
for (const name of part.glasses) assert(E.findCatalogGlass(name), `Missing glass: ${name}`);
function prescription(reverse = false) {
  const radii = reverse ? [...part.radiiMm].reverse().map(r => -r) : part.radiiMm;
  const thicknesses = reverse ? [...part.thicknessesMm].reverse() : part.thicknessesMm;
  const glasses = reverse ? [...part.glasses].reverse() : part.glasses;
  // The chosen 10 mm entrance pupil is a test condition, not the component's maximum aperture.
  return ['VERS 190513 80 123457 L123457', 'MODE SEQ',
    `NAME EO 47-641 public-spec feasibility ${reverse ? 'reversed' : 'forward'}`,
    'UNIT MM', 'ENPD 10', 'WAVM 1 0.5876 1',
    'SURF 0', ' TYPE STANDARD', ' CURV 0', ' DISZ INFINITY',
    ...radii.flatMap((r, i) => [`SURF ${i + 1}`, ' TYPE STANDARD',
      ...(i === 0 ? [' STOP'] : []), ` CURV ${1 / r}`,
      ` DISZ ${thicknesses[i] ?? part.nominalBflMm}`,
      ...(i < 2 ? [` GLAS ${glasses[i]} 0 0 0 0`] : []), ' DIAM 12']),
    'SURF 4', ' TYPE STANDARD', ' CURV 0', ' DISZ 0', ' DIAM 12', ''].join('\n');
}
function evaluate(text) {
  const lens = E.parseZmx(text), system = E.buildSystem(lens);
  assert.deepEqual(system.errors, []);
  assert.equal(lens.surfaces.length, 5);
  assert.deepEqual(lens.warnings, []);
  for (const s of lens.surfaces.slice(1, 3)) assert.equal(s.glass.kind, 'cat');
  const summary = E.summary(system);
  assert(Number.isFinite(summary.efl) && Number.isFinite(summary.bfl));
  assert(Math.abs(summary.efl / part.nominalEflMm - 1) < 0.01);
  const restored = E.buildSystem(E.parseZmx(E.writeZmx(lens).text));
  assert.deepEqual(restored.errors, []);
  assert(Math.abs(E.summary(restored).efl - summary.efl) < 1e-6);
  return {eflMm: summary.efl, bflMm: summary.bfl, eflErrorPercent:
    100 * (summary.efl / part.nominalEflMm - 1), materials: lens.surfaces.slice(1, 3).map(s => s.glass.name)};
}
const forwardText = prescription(), reverseText = prescription(true);
const forward = evaluate(forwardText), reversed = evaluate(reverseText);
assert(Math.abs(forward.eflMm - reversed.eflMm) < 1e-8);
assert(Math.abs(forward.bflMm - part.nominalBflMm) < 0.1);
const result = {status: 'passed-bounded-first-order-feasibility', part, forward, reversed,
  interpretation: 'Existing engine accepts a public-spec cemented doublet with catalog dispersion; inversion preserves EFL.',
  limitations: ['Not the downloaded vendor prescription or a full catalog import',
    'No independent OpticStudio or physical measurement validation',
    'No polychromatic image-quality, coating, cement, tolerance or mechanical qualification',
    'No stock-component browser or discrete component optimizer implemented']};
fs.writeFileSync(path.join(__dirname, '47-641-public-spec-forward.zmx'), forwardText);
fs.writeFileSync(path.join(__dirname, '47-641-public-spec-reversed.zmx'), reverseText);
fs.writeFileSync(path.join(__dirname, 'verification.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
