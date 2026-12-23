import assert from 'node:assert/strict';
import {buildAward, updateAward, checkAward, surpriseAward, changedPart, isAwardPart, starPoints} from './award.js';
import {AWARD_DEFAULTS, AWARD_OPTIONS, normalizeAward} from './award-settings.js';
import {createBody, createCurvedText, updateCurvedText, buildMesh, calculateBounds, estimateVolume, exportSTL, parseProject, serializeProject} from './model.js';

const settings = changes => ({...AWARD_DEFAULTS, ...changes});
/** Every edge of a printable shell is shared by exactly two opposite triangles. */
function assertWatertight(body) {
  const mesh = buildMesh(body), position = mesh.geometry.getAttribute('position'), index = mesh.geometry.getIndex(), edges = new Map();
  const key = i => [position.getX(i), position.getY(i), position.getZ(i)].map(n => Math.round(n * 1e4)).join();
  let signed = 0;
  for (let i = 0; i < (index ? index.count : position.count); i += 3) {
    const at = [0, 1, 2].map(n => index ? index.getX(i + n) : i + n), corners = at.map(key), p = at.map(n => [position.getX(n), position.getY(n), position.getZ(n)]);
    signed += p[0][0] * (p[1][1] * p[2][2] - p[1][2] * p[2][1]) - p[0][1] * (p[1][0] * p[2][2] - p[1][2] * p[2][0]) + p[0][2] * (p[1][0] * p[2][1] - p[1][1] * p[2][0]);
    for (let n = 0; n < 3; n++) { const a = corners[n], b = corners[(n + 1) % 3]; if (a === b) continue; const edge = a < b ? a + '|' + b : b + '|' + a; edges.set(edge, (edges.get(edge) || 0) + (a < b ? 1 : -1)); }
  }
  assert(signed > 0, `${body.name} faces outward`);
  assert([...edges.values()].every(balance => balance === 0), `${body.name} is watertight`);
  mesh.geometry.dispose(); mesh.material.dispose();
}

for (const style of AWARD_OPTIONS.flame) assertWatertight(createBody('flame', {params:{style}}));
assertWatertight(createBody('cup')); assertWatertight(createBody('extrusion', {points:starPoints(), dimensions:[20, 19, 5]}));
assert.throws(() => createBody('flame', {params:{style:'lava'}}), /flame/);

let combinations = 0;
for (const base of AWARD_OPTIONS.base) for (const size of AWARD_OPTIONS.size) for (const centerpiece of AWARD_OPTIONS.centerpiece) for (const leadTorch of [true, false]) for (const torches of [0, 1, 6]) {
  const choices = settings({base, size, centerpiece, leadTorch, torches, thickness:5, back:'MARCH 2027'}), bodies = buildAward(choices);
  const label = JSON.stringify({base, size, centerpiece, leadTorch, torches}), checks = Object.fromEntries(checkAward(bodies).map(check => [check.id, check]));
  for (const id of ['joined', 'level', 'fits']) assert(checks[id].ok, `${label}: ${checks[id].title}`);
  if (size === 120) assert(checks.letters.ok, `${label}: ${checks.letters.title}`);
  parseProject({version:1, units:'mm', name:'Award', bodies, award:choices}); combinations++;
}
const standard = buildAward(AWARD_DEFAULTS);
standard.forEach(assertWatertight);
assert(exportSTL(standard).byteLength > 84);

// A new choice keeps hand edits on parts it does not touch.
const edited = structuredClone(standard); edited.find(body => body.id === 'award-torch-1-flame').dimensions[2] = 44;
const own = createBody('sphere', {name:'Mine'}); edited.push(own);
const heart = updateAward(edited, AWARD_DEFAULTS, settings({centerpiece:'heart'}));
assert.equal(heart.find(body => body.id === 'award-torch-1-flame').dimensions[2], 44);
assert(heart.includes(own)); assert.equal(heart.find(body => body.id === 'award-center').name, 'Heart');
assert(changedPart(edited, AWARD_DEFAULTS, id => id.endsWith('-flame'), 'dimensions'));
assert(!changedPart(standard, AWARD_DEFAULTS, id => id.endsWith('-flame'), 'dimensions'));
const fewer = updateAward(standard, AWARD_DEFAULTS, settings({torches:2}));
assert.equal(fewer.filter(body => /^award-torch-\d-flame$/.test(body.id)).length, 2);
assert.deepEqual(new Set(fewer.map(body => body.id)), new Set(buildAward(settings({torches:2})).map(body => body.id)));
assert(!updateAward(standard.filter(body => body.id !== 'award-pillar'), AWARD_DEFAULTS, settings({thickness:12})).some(body => body.id === 'award-pillar'), 'Deleted parts stay deleted');

// Checks notice real problems, including a part inside the ring's empty middle.
const floating = createBody('sphere', {name:'Loose', dimensions:[10, 10, 10], position:[0, 0, 10]});
assert.equal(checkAward([...standard, floating]).find(check => check.id === 'joined').bodyId, floating.id);
assert(!checkAward([createBody('box', {position:[0, 0, 40]})]).find(check => check.id === 'level').ok);
assert(!checkAward([]).at(0).ok);

// Curved words stay on the surface when edited, and survive a save.
const curved = createCurvedText('TORCH', {radius:60, height:6, depth:2, anchor:[0, -59.4, 8]});
const longer = updateCurvedText(curved, {text:'TORCH BEARER'});
assert(longer.dimensions[0] > curved.dimensions[0] * 2);
assert(Math.abs(calculateBounds([longer]).min[1] - calculateBounds([curved]).min[1]) < 0.35);
const project = parseProject(serializeProject({version:1, units:'mm', name:'Award', bodies:standard, award:AWARD_DEFAULTS}));
assert.deepEqual(project.bodies, standard); assert.deepEqual(project.award, {...AWARD_DEFAULTS});
assert.equal(parseProject({version:1, units:'mm', name:'Old', bodies:[]}).award, undefined);
assert.equal(normalizeAward({base:'cube', torches:900, title:7}).torches, AWARD_DEFAULTS.torches);
for (let i = 0; i < 40; i++) { const surprise = surpriseAward(AWARD_DEFAULTS); assert.deepEqual(normalizeAward(surprise), surprise); assert.notDeepEqual(surprise, AWARD_DEFAULTS); }
assert(isAwardPart(standard[0]) && estimateVolume(standard) > 100000);
console.log(`PASS Torch Bearer Award: ${combinations} connected, level, printable combinations; watertight parts; kept edits; design checks; curved lettering; saved choices.`);
