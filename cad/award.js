import {THREE} from './vendor/engine.js';
import {createBody, createCurvedText, curvedTextLength, calculateBounds, buildMesh} from './model.js';
import {normalizeAward, AWARD_DEFAULTS, AWARD_OPTIONS} from './award-settings.js';

export const PALETTES = {
  ember:{label:'Ember', base:'#8e3b32', trim:'#d9a441', flame:'#ee7d33', words:'#f4d58d'},
  royal:{label:'Royal', base:'#2f4f8f', trim:'#e0b545', flame:'#f08c3a', words:'#ffffff'},
  forest:{label:'Forest', base:'#2f6b4f', trim:'#d8c06a', flame:'#ef8b46', words:'#f2f4e6'},
  night:{label:'Night', base:'#343a46', trim:'#b9c2cf', flame:'#4ea3d8', words:'#ffffff'}
};
export const LOW_LETTERS = 3;
const PREFIX = 'award-';
export const isAwardPart = body => body.id.startsWith(PREFIX);
const FLAT = 100000; // A huge curve radius makes lettering effectively flat.

export function starPoints(outer = 10, inner = 0.42) {
  return Array.from({length:10}, (_, i) => {
    const angle = Math.PI / 2 + i * Math.PI / 5, radius = i % 2 ? outer * inner : outer;
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
}
function heartPoints() {
  return Array.from({length:56}, (_, i) => {
    const t = (i + 0.5) / 56 * Math.PI * 2;
    return [16 * Math.sin(t) ** 3, 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)];
  });
}
function shieldPoints() {
  const right = [[0, 10], [4, 9], [8, 8.6]];
  for (let i = 0; i <= 10; i++) { const t = i / 10; right.push([8 * Math.cos(t * Math.PI / 2) ** 0.75, 2 - 12 * Math.sin(t * Math.PI / 2)]); }
  right[right.length - 1][0] = 0;
  return [...right, ...right.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
}
function roundedRectangle(width, depth, radius) {
  return [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].flatMap(([sx, sy, quarter]) => Array.from({length:7}, (_, i) => {
    const angle = (quarter + i / 6) * Math.PI / 2;
    return [sx * (width / 2 - radius) + radius * Math.cos(angle), sy * (depth / 2 - radius) + radius * Math.sin(angle)];
  }));
}
const radians = degrees => degrees * Math.PI / 180;

/** Split a slider count over the open arc, stepping around the lead pillar. */
function torchAngles(count, lead) {
  const spans = lead ? [[150, 180], [250, 390]] : [[150, 390]];
  const total = spans.reduce((sum, [a, b]) => sum + b - a, 0);
  return Array.from({length:count}, (_, i) => {
    let along = count === 1 ? total : i / (count - 1) * total;
    for (const [a, b] of spans) { if (along <= b - a + 1e-9) return a + along; along -= b - a; }
    return spans.at(-1)[1];
  });
}

/** Turn saved choices into ordinary editable bodies, each with a steady id. */
export function buildAward(raw) {
  const award = normalizeAward(raw) || {...AWARD_DEFAULTS}, colors = PALETTES[award.palette];
  const D = award.size, H = 20, plaque = award.base === 'plaque', bodies = [];
  const plaqueDepth = D * 0.6;
  const add = (id, type, options) => bodies.push(createBody(type, {id:PREFIX + id, ...options}));
  const upright = (id, name, points, width, height, depth, x, y, bottom, color) => add(id, 'extrusion', {
    name, points, dimensions:[width, height, depth], position:[x, y, bottom + height / 2], rotation:[90, 0, 0], color
  });
  const torch = (id, name, x, y, z, scale) => {
    const cup = D * 0.125 * scale, cupHeight = D * 0.07 * scale, flame = D * 0.25 * scale;
    add(id + '-cup', 'cup', {name:name + ' cup', dimensions:[cup, cup, cupHeight + 1], position:[x, y, z + (cupHeight - 1) / 2], color:colors.trim});
    add(id + '-flame', 'flame', {name:name + ' flame', params:{style:award.flame}, dimensions:[cup * 0.86, cup * 0.8, flame], position:[x, y, z + cupHeight - 2 + flame / 2], color:colors.flame});
  };

  if (award.base === 'ring') add('base', 'tube', {name:'Base', params:{wall:D * 0.16}, dimensions:[D, D, H], position:[0, 0, H / 2], color:colors.base});
  else if (award.base === 'round') add('base', 'cylinder', {name:'Base', dimensions:[D, D, H], position:[0, 0, H / 2], color:colors.base});
  else add('base', 'extrusion', {name:'Base', points:roundedRectangle(D, plaqueDepth, 6), dimensions:[D, plaqueDepth, H], position:[0, 0, H / 2], color:colors.base});

  // Pillar and lead torch, at the front left.
  const pillar = D * 0.15, pillarHeight = H + D * 0.14;
  const pillarX = plaque ? -D / 2 + pillar / 2 - 1 : Math.cos(radians(215)) * D * 0.48;
  const pillarY = plaque ? -plaqueDepth / 2 + pillar / 2 - 2 : Math.sin(radians(215)) * D * 0.48;
  if (award.leadTorch) {
    add('pillar', 'box', {name:'Pillar', dimensions:[pillar, pillar, pillarHeight], position:[pillarX, pillarY, pillarHeight / 2], color:colors.base});
    torch('lead', 'Lead torch', pillarX, pillarY, pillarHeight, 1.18);
  }
  if (plaque) {
    const from = award.leadTorch ? -D / 2 + pillar + D * 0.09 : -D * 0.41, to = D * 0.41;
    for (let i = 0; i < award.torches; i++) torch(`torch-${i + 1}`, `Torch ${i + 1}`, award.torches === 1 ? to : from + (to - from) * i / (award.torches - 1), -plaqueDepth * 0.27, H, 1);
  } else torchAngles(award.torches, award.leadTorch).forEach((angle, i) => torch(`torch-${i + 1}`, `Torch ${i + 1}`, Math.cos(radians(angle)) * D * 0.42, Math.sin(radians(angle)) * D * 0.42, H, 1));

  // Centerpiece, standing at the back so the lettering in front stays clear.
  const depth = award.thickness, trim = colors.trim;
  let front = null;
  if (award.centerpiece === 'star') {
    const radius = D * 0.42, sink = D * 0.075, half = radius * Math.sin(radians(36));
    const y = plaque ? plaqueDepth * 0.2 : Math.sqrt((D * 0.42) ** 2 - half ** 2);
    const height = radius * (1 + Math.cos(radians(36)));
    upright('center', 'Star', starPoints(), radius * 2 * Math.sin(radians(72)), height, depth, 0, y, H - sink, trim);
    front = {y:y - depth / 2, z:H - sink + radius * Math.cos(radians(36))};
  } else if (award.centerpiece !== 'open') {
    const y = plaque ? plaqueDepth * 0.2 : D * 0.42, stand = D * 0.09, top = H + stand;
    add('stand', 'box', {name:'Stand', dimensions:[D * 0.24, D * 0.14, stand + 1], position:[0, y, H + (stand - 1) / 2], color:colors.base});
    if (award.centerpiece === 'torch') torch('center', 'Big torch', 0, y, top, 2);
    else {
      const heart = award.centerpiece === 'heart', width = D * (heart ? 0.58 : 0.5), height = D * (heart ? 0.54 : 0.6), sink = stand * 0.85;
      upright('center', heart ? 'Heart' : 'Shield', heart ? heartPoints() : shieldPoints(), width, height, depth, 0, y, top - sink, trim);
      front = {y:y - depth / 2, z:top - sink + height * 0.56};
    }
  }

  const words = (id, text, maxHeight, maxLength, options) => {
    if (!text.trim()) return;
    const clean = text.trim(), height = Math.min(maxHeight, maxHeight * maxLength / curvedTextLength(clean, maxHeight));
    bodies.push(createCurvedText(clean, {id:PREFIX + id, height, depth:2, color:colors.words, ...options(height)}));
  };
  // Letters start 0.6 mm inside the surface and stand 1.4 mm proud of it.
  const inset = 0.6;
  const lead = award.leadTorch, turn = plaque ? 0 : lead ? 14 : 0;
  const reach = plaque ? D - 16 - (lead ? pillar + 3 : 0) : radians(lead ? 100 : 124) * D / 2;
  const around = z => {
    const surface = plaque ? plaqueDepth / 2 : D / 2, angle = radians(270 + turn);
    return {
      radius:plaque ? FLAT : D / 2, rotation:[90, turn, 0],
      anchor:plaque ? [lead ? (pillar + 1) / 2 : 0, -surface + inset, z] : [Math.cos(angle) * (surface - inset), Math.sin(angle) * (surface - inset), z]
    };
  };
  words('title', award.title, 6.4, reach, height => around(13.4 - height / 2 + 0.6));
  words('school', award.school, 4.6, reach, height => around(5.4 - height / 2));
  words('back', award.back, 7, plaque ? D - 16 : radians(130) * D / 2, height => ({
    radius:plaque ? FLAT : D / 2, rotation:[90, 180, 0], anchor:[0, (plaque ? plaqueDepth : D) / 2 - inset, H / 2 - height / 2]
  }));
  if (lead) words('initials', award.initials, 10, pillar * 0.78, height => ({radius:FLAT, anchor:[pillarX, pillarY - pillar / 2 + inset, pillarHeight * 0.55 - height / 2]}));
  else if (front) words('initials', award.initials, D * 0.13, D * 0.24, height => ({radius:FLAT, anchor:[0, front.y + inset, front.z - height / 2]}));
  return bodies;
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** Rebuild only the parts that a new choice changes. Hand edits elsewhere stay. */
export function updateAward(bodies, before, after) {
  const old = new Map(buildAward(before).map(body => [body.id, body])), next = new Map(buildAward(after).map(body => [body.id, body]));
  const result = [];
  for (const body of bodies) {
    const fresh = next.get(body.id);
    if (!isAwardPart(body) || (fresh && old.has(body.id) && same(old.get(body.id), fresh))) result.push(body);
    else if (fresh) result.push(fresh);
    next.delete(body.id);
  }
  // Parts a student deleted stay deleted; newly chosen parts are added.
  for (const [id, body] of next) if (!old.has(id)) result.push(body);
  return result;
}

/** True when a part no longer matches what the current choices would build. */
export function changedPart(bodies, award, test, property) {
  const fresh = new Map(buildAward(award).map(body => [body.id, body]));
  return bodies.some(body => test(body.id) && fresh.has(body.id) && !same(body[property], fresh.get(body.id)[property]));
}

function randomChoice(list) { return list[Math.floor(Math.random() * list.length)]; }
export function surpriseAward(current) {
  let next;
  do {
    next = {...current, base:randomChoice(AWARD_OPTIONS.base), flame:randomChoice(AWARD_OPTIONS.flame), centerpiece:randomChoice(AWARD_OPTIONS.centerpiece.slice(0, 4)),
      palette:randomChoice(AWARD_OPTIONS.palette), torches:2 + Math.floor(Math.random() * 5), leadTorch:Math.random() < 0.5, thickness:6 + Math.floor(Math.random() * 9)};
  } while (next.base === current.base && next.centerpiece === current.centerpiece && next.flame === current.flame);
  return next;
}

function samples(mesh, limit = 90) {
  const position = mesh.geometry.getAttribute('position'), step = Math.max(1, Math.floor(position.count / limit)), points = [];
  for (let i = 0; i < position.count; i += step) points.push(new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld));
  const index = mesh.geometry.getIndex(), triangles = (index ? index.count : position.count) / 3, stride = Math.max(1, Math.floor(triangles / limit));
  for (let t = 0; t < triangles; t += stride) {
    const center = new THREE.Vector3();
    for (let corner = 0; corner < 3; corner++) center.add(new THREE.Vector3().fromBufferAttribute(position, index ? index.getX(t * 3 + corner) : t * 3 + corner));
    points.push(center.divideScalar(3).applyMatrix4(mesh.matrixWorld));
  }
  return points;
}
const probe = new THREE.Vector3(0.0137, 0.0211, 1).normalize();
function inside(point, item, raycaster) {
  if (!item.box.containsPoint(point)) return false;
  raycaster.set(point, probe);
  const distances = raycaster.intersectObject(item.mesh, false).map(hit => hit.distance);
  return distances.filter((distance, i) => i === 0 || distance - distances[i - 1] > 1e-5).length % 2 === 1;
}

/** Plain-language checks on the real shapes, including anything students add. */
export function checkAward(bodies) {
  const visible = bodies.filter(body => body.visible !== false);
  if (!visible.length) return [{id:'empty', ok:false, title:'Nothing to print yet', detail:'Go back to step 1 and pick a base.'}];
  const bounds = calculateBounds(visible), raycaster = new THREE.Raycaster();
  const items = visible.map(body => {
    const mesh = buildMesh(body); mesh.material.side = THREE.DoubleSide;
    return {body, mesh, box:new THREE.Box3().setFromObject(mesh, true)};
  });
  try {
    for (const item of items) item.points = samples(item.mesh);
    // Flood outward from the lowest part through every real overlap.
    const start = items.reduce((low, item) => item.box.min.z < low.box.min.z ? item : low), joined = new Set([start]), queue = [start];
    while (queue.length) {
      const current = queue.pop();
      for (const other of items) {
        if (joined.has(other) || !current.box.intersectsBox(other.box)) continue;
        if (other.points.some(point => inside(point, current, raycaster)) || current.points.some(point => inside(point, other, raycaster))) { joined.add(other); queue.push(other); }
      }
    }
    const loose = items.filter(item => !joined.has(item)).map(item => item.body);
    const small = visible.filter(body => body.type === 'text' && (body.params?.height ?? body.dimensions[1]) < LOW_LETTERS);
    const size = bounds.size.map(value => Math.round(value)), level = Math.abs(bounds.min[2]) < 0.05;
    const fits = bounds.size.every(value => value <= 180);
    return [
      {id:'joined', ok:!loose.length, title:loose.length ? `${loose[0].name} is floating` : 'Every part is connected', detail:loose.length ? 'Move it until it sinks a little into the award.' : 'Each part overlaps its neighbor, so it prints as one piece.', bodyId:loose[0]?.id},
      {id:'level', ok:level, title:level ? 'It sits flat on the printer' : bounds.min[2] < 0 ? 'Something pokes below the floor' : 'The award is floating above the floor', detail:level ? 'The bottom touches the grid.' : 'Use Move to bring the lowest part to the grid.', bodyId:level ? undefined : start.body.id},
      {id:'fits', ok:fits, title:fits ? 'It fits most school printers' : 'It is too big for small printers', detail:`${size[0]} × ${size[1]} × ${size[2]} mm. The limit here is 180 mm each way.`},
      {id:'letters', ok:!small.length, title:small.length ? `“${small[0].name}” may print blurry` : 'The words are big enough to print', detail:small.length ? 'Use fewer letters or a bigger award.' : `Letters are at least ${LOW_LETTERS} mm tall.`, bodyId:small[0]?.id}
    ];
  } finally { for (const item of items) { item.mesh.geometry.dispose(); item.mesh.material.dispose(); } }
}
