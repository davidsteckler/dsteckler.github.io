import {buildAward, updateAward, changedPart, checkAward, surpriseAward, isAwardPart, PALETTES} from './award.js';
import {AWARD_DEFAULTS, normalizeAward} from './award-settings.js';

const ICONS = {
  ring:'<ellipse cx="24" cy="25" rx="19" ry="11"/><ellipse cx="24" cy="23" rx="10" ry="5"/><path d="M5 25v5c0 14 38 14 38 0v-5"/>',
  round:'<ellipse cx="24" cy="20" rx="19" ry="10"/><path d="M5 20v9c0 13 38 13 38 0v-9"/>',
  plaque:'<path d="M9 14h30l5 10v11H4V24L9 14ZM4 24h40"/>',
  swirl:'<path d="M27 4c3 10 11 15 11 26 0 9-6 14-14 14S10 39 10 30C10 18 22 17 27 4ZM25 17c-1 8-7 9-6 17m11-10c0 7-5 8-4 15"/>',
  smooth:'<path d="M27 4c3 10 11 15 11 26 0 9-6 14-14 14S10 39 10 30C10 18 22 17 27 4Z"/>',
  gem:'<path d="m25 4 12 19-3 17-10 4-11-6-2-15L25 4Zm-1 40-3-20m16-1-16 1m-10-1 10 1 4-20"/>',
  star:'<path d="m24 4 5.5 13.5L44 18.500 33 28l3.500 14L24 34.500 11.500 42 15 28 4 18.500l14.500-1L24 4Z"/>',
  torch:'<path d="M26 3c2 7 8 10 8 17a10 10 0 0 1-20 0c0-8 9-9 12-17ZM12 30h24l-4 15H16l-4-15Z"/>',
  heart:'<path d="M24 42C10 32 5 25 5 17 5 7 19 4 24 14 29 4 43 7 43 17c0 8-5 15-19 25Z"/>',
  shield:'<path d="M24 4c5 4 10 5 16 5v16c0 9-7 15-16 19C15 40 8 34 8 25V9c6 0 11-1 16-5Z"/>',
  open:'<path d="M8 8h32v32H8z" stroke-dasharray="4 4"/><path d="M24 16v16m-8-8h16"/>'
};
const STEPS = [
  {name:'Base', title:'Pick a base', word:'Primitive', meaning:'a simple solid, like a cylinder or box. Big designs start from primitives.'},
  {name:'Torches', title:'Light the torches', word:'Pattern', meaning:'copies of one part, spaced evenly. Change the count and watch the spacing adjust.'},
  {name:'Center', title:'Choose a centerpiece', word:'Extrude', meaning:'pull a flat outline into a solid. Thickness is how far you pull it.'},
  {name:'Words', title:'Add the words', word:'Emboss', meaning:'raise letters off a surface so you can see and feel them.'},
  {name:'Finish', title:'Check it, then print it', word:'Slicer', meaning:'the app that turns your STL file into printer moves, layer by layer.'}
];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/**
 * The guided award panel. app is the small bridge the workspace provides:
 * getProject, change(action, message), quiet(action), select(id), selectedIds,
 * exportSTL, savePicture, saveProject, setMode, startSketch, message, close.
 */
export function createAwardPanel(root, app) {
  let shownFor = '', checkTimer, results = null;
  const award = () => app.getProject().award;

  function choose(values, text) {
    const before = award(), after = normalizeAward({...before, ...values});
    if (JSON.stringify(before) === JSON.stringify(after)) return;
    app.change(() => {
      const project = app.getProject();
      project.bodies = updateAward(project.bodies, before, after); project.award = after;
    }, text || 'Award updated. Undo brings back the last version.');
  }
  function goTo(step) {
    app.quiet(() => { award().step = step; });
    render(true); root.querySelector('.award-body').scrollTop = 0;
    root.querySelector('.award-title').focus();
  }

  /** Practice tasks tick themselves off by looking at the real design. */
  function challengeMet(id) {
    const project = app.getProject(), choices = award();
    if (id === 'look') return app.selectedIds().includes('award-base');
    if (id === 'flame') return changedPart(project.bodies, choices, part => part.endsWith('-flame'), 'dimensions');
    if (id === 'turn') return changedPart(project.bodies, choices, part => part.startsWith('award-center'), 'rotation');
    return project.bodies.some(body => !isAwardPart(body));
  }
  function updateChallenges() {
    const choices = award(), added = ['look', 'flame', 'turn', 'own'].filter(id => !choices.done.includes(id) && challengeMet(id));
    if (added.length) app.quiet(() => { award().done = [...award().done, ...added]; });
    return added.length > 0;
  }

  function tiles(label, key, options) {
    const group = element('fieldset', 'award-field'); group.append(element('legend', '', label));
    const row = element('div', 'award-tiles');
    for (const [value, text] of options) {
      const button = element('button', 'award-tile'); button.type = 'button'; button.dataset.award = `${key}-${value}`;
      button.setAttribute('aria-pressed', String(award()[key] === value));
      button.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[value]}</svg>`;
      button.append(element('span', '', text));
      button.addEventListener('click', () => choose({[key]:value}));
      row.append(button);
    }
    group.append(row); return group;
  }
  function segments(label, key, options) {
    const group = element('fieldset', 'award-field'); group.append(element('legend', '', label));
    const row = element('div', 'award-segments');
    for (const [value, text] of options) {
      const button = element('button', '', text); button.type = 'button'; button.dataset.award = `${key}-${value}`;
      button.setAttribute('aria-pressed', String(award()[key] === value));
      button.addEventListener('click', () => choose({[key]:value})); row.append(button);
    }
    group.append(row); return group;
  }
  function slider(label, key, min, max, unit = '') {
    const field = element('label', 'award-field award-slider'), heading = element('span', '', label), value = element('output', '', award()[key] + unit);
    const input = element('input'); Object.assign(input, {type:'range', min, max, step:1, value:award()[key]}); input.dataset.award = key;
    input.addEventListener('input', () => { value.textContent = input.value + unit; });
    input.addEventListener('change', () => choose({[key]:Number(input.value)}));
    heading.append(value); field.append(heading, input); return field;
  }
  function text(label, key, max, hint, placeholder = '') {
    const field = element('label', 'award-field award-text'); field.append(element('span', '', label));
    const input = element('input'); Object.assign(input, {type:'text', maxLength:max, value:award()[key], placeholder, autocomplete:'off', spellcheck:false}); input.dataset.award = key;
    input.addEventListener('change', () => choose({[key]:input.value}, 'Lettering updated.'));
    input.addEventListener('keydown', event => { if (event.key === 'Enter') input.blur(); });
    field.append(input); if (hint) field.append(element('small', '', hint)); return field;
  }
  function action(label, className, run, id) {
    const button = element('button', className, label); button.type = 'button'; if (id) button.id = id;
    button.addEventListener('click', run); return button;
  }
  function practice(id, title, instructions, ...buttons) {
    const done = award().done.includes(id), box = element('section', 'award-practice' + (done ? ' done' : ''));
    box.dataset.challenge = id;
    box.append(element('h4', '', done ? '✓ Nice work' : 'Your turn'), element('strong', '', title), element('p', '', instructions));
    if (buttons.length) { const row = element('div', 'award-practice-actions'); row.append(...buttons); box.append(row); }
    return box;
  }

  function content(step) {
    const choices = award(), parts = [];
    if (step === 1) {
      parts.push(tiles('Shape', 'base', [['ring', 'Ring'], ['round', 'Round'], ['plaque', 'Plaque']]),
        segments('Size', 'size', [[90, 'Small'], [105, 'Medium'], [120, 'Large']]),
        action('Surprise me', 'award-surprise', () => choose(surpriseAward(award()), 'A new mix. Keep going, or try another.'), 'award-surprise'),
        practice('look', 'Look around, then grab the base.', 'Drag empty space to spin. Scroll to zoom. Then click the base.'));
    } else if (step === 2) {
      parts.push(tiles('Flame style', 'flame', [['swirl', 'Swirl'], ['smooth', 'Smooth'], ['gem', 'Gem']]), slider('Small torches', 'torches', 0, 6),
        segments('Big torch on a pillar', 'leadTorch', [[true, 'Yes'], [false, 'No']]),
        practice('flame', 'Make one flame taller.', 'Click a flame. On the right, under Dimensions, type a bigger Height.'));
    } else if (step === 3) {
      parts.push(tiles('Shape', 'centerpiece', [['star', 'Star'], ['torch', 'Torch'], ['heart', 'Heart'], ['shield', 'Shield'], ['open', 'My own']]));
      if (['star', 'heart', 'shield'].includes(choices.centerpiece)) parts.push(slider('Thickness', 'thickness', 5, 16, ' mm'));
      if (choices.centerpiece === 'open') parts.push(practice('own', 'Design your own centerpiece.', 'Use Sketch to draw an outline and extrude it, or add shapes from the top bar. Then use Move to set it on the base.', action('Start a sketch', 'award-small', app.startSketch)));
      else parts.push(practice('turn', 'Turn the centerpiece.', 'Click it, choose Rotate, then drag a colored ring a little.', action('Use Rotate', 'award-small', () => {
        const part = app.getProject().bodies.find(body => body.id === 'award-center') || app.getProject().bodies.find(body => body.id === 'award-center-flame');
        if (part) app.select(part.id); app.setMode('rotate');
      })));
    } else if (step === 4) {
      parts.push(text('Top line', 'title', 32), text('Second line', 'school', 40));
      if (choices.leadTorch || ['star', 'heart', 'shield'].includes(choices.centerpiece)) parts.push(text(choices.leadTorch ? 'Letters on the pillar' : 'Letters on the centerpiece', 'initials', 3));
      parts.push(text('Back of the award', 'back', 32, 'Optional. A winner’s name or the month.', 'JANUARY 2027'));
      const colors = element('fieldset', 'award-field'); colors.append(element('legend', '', 'Preview colors'));
      const row = element('div', 'award-palettes');
      for (const [id, palette] of Object.entries(PALETTES)) {
        const button = element('button', 'award-palette'); button.type = 'button'; button.dataset.award = `palette-${id}`;
        button.setAttribute('aria-pressed', String(choices.palette === id));
        for (const color of [palette.base, palette.trim, palette.flame]) { const dot = element('i'); dot.style.background = color; button.append(dot); }
        button.append(element('span', '', palette.label)); button.addEventListener('click', () => choose({palette:id})); row.append(button);
      }
      colors.append(row, element('small', '', 'On screen only. The filament decides the real color.')); parts.push(colors);
      parts.push(practice('own', 'Add something nobody else has.', 'Add a shape, size it, then Move it until it sinks a little into the award.', action('Add a star', 'award-small', () => app.addShape('star')), action('Add a sphere', 'award-small', () => app.addShape('sphere'))));
    } else {
      const list = element('ul', 'award-checks'); list.setAttribute('aria-live', 'polite');
      if (!results) list.append(element('li', 'pending', 'Checking your design…'));
      for (const result of results || []) {
        const item = element('li', result.ok ? 'ok' : 'fix'); item.dataset.check = result.id;
        const copy = element('div'); copy.append(element('strong', '', result.title), element('span', '', result.detail)); item.append(copy);
        if (!result.ok && result.bodyId) item.append(action('Show me', 'award-small', () => { app.select(result.bodyId); app.setMode('move'); }));
        list.append(item);
      }
      parts.push(list);
      const name = element('label', 'award-field award-text'); name.append(element('span', '', 'File name'));
      const input = element('input'); Object.assign(input, {type:'text', maxLength:80, value:app.getProject().name, autocomplete:'off', spellcheck:false}); input.id = 'award-file-name';
      input.addEventListener('change', () => app.change(() => { app.getProject().name = input.value.trim() || 'Torch Bearer Award'; }, 'File name updated.'));
      name.append(input, element('small', '', 'Add your first name so your teacher can find it.')); parts.push(name);
      const downloads = element('div', 'award-downloads');
      downloads.append(action('Download for 3D printing (STL)', 'primary-button', app.exportSTL, 'award-export'), action('Save a picture', 'quiet-button', app.savePicture, 'award-picture'), action('Save to edit later', 'quiet-button', app.saveProject, 'award-save'));
      parts.push(downloads, element('p', 'award-tip', choices.centerpiece === 'star' ? 'In your slicer, choose millimeters and turn on tree supports. The star’s arms hang over empty space.' : 'In your slicer, choose millimeters and look at the layer preview. Turn on supports if a part hangs over empty space.'));
    }
    return parts;
  }

  function runChecks() {
    clearTimeout(checkTimer);
    checkTimer = setTimeout(() => {
      if (!award() || award().step !== 5) return;
      try { results = checkAward(app.getProject().bodies); } catch (error) { results = [{id:'error', ok:false, title:'The check could not finish', detail:error.message}]; }
      render(true, false);
    }, 60);
  }

  function render(force = false, check = true) {
    const choices = award();
    if (!choices) { shownFor = ''; results = null; root.replaceChildren(); return; }
    updateChallenges();
    const project = app.getProject(), key = JSON.stringify([award(), project.name]) + (choices.step === 5 ? app.revision() : '');
    if (!force && key === shownFor) return;
    shownFor = JSON.stringify([award(), project.name]) + (choices.step === 5 ? app.revision() : '');
    if (choices.step === 5 && check) { results = null; runChecks(); }
    const step = STEPS[choices.step - 1], active = document.activeElement, focused = root.contains(active) ? (active.id ? '#' + active.id : active.dataset.award ? `[data-award="${active.dataset.award}"]` : null) : null;
    const scroll = root.querySelector('.award-body')?.scrollTop || 0;
    const header = element('header', 'award-header'), heading = element('div');
    heading.append(element('p', 'award-kicker', 'Torch Bearer Award'));
    const title = element('h2', 'award-title', step.title); title.tabIndex = -1; heading.append(title);
    const close = action('Close', 'award-close', app.close, 'award-close'); close.title = 'Close the guide. Your design stays.';
    header.append(heading, close);
    const nav = element('nav', 'award-steps'); nav.setAttribute('aria-label', 'Award steps');
    STEPS.forEach((item, i) => {
      const button = action('', '', () => goTo(i + 1)); button.dataset.award = `step-${i + 1}`;
      button.append(element('b', '', i + 1), element('span', '', item.name));
      if (i + 1 === choices.step) button.setAttribute('aria-current', 'step'); nav.append(button);
    });
    const body = element('div', 'award-body'), word = element('p', 'award-word');
    word.append(element('b', '', step.word), document.createTextNode(': ' + step.meaning));
    body.append(word, ...content(choices.step));
    const footer = element('footer', 'award-footer'), back = action('Back', 'quiet-button', () => goTo(award().step - 1), 'award-back');
    back.disabled = choices.step === 1; footer.append(back);
    if (choices.step < STEPS.length) footer.append(action(`Next: ${STEPS[choices.step].name}`, 'primary-button', () => goTo(award().step + 1), 'award-next'));
    else footer.append(action('Rebuild all parts', 'quiet-button', () => app.confirm('Rebuild the award?', 'Every award part goes back to what your choices would make. Shapes you added yourself stay. You can undo this.', () => app.change(() => {
      const current = app.getProject(); current.bodies = [...buildAward(current.award), ...current.bodies.filter(item => !isAwardPart(item))];
    }, 'Award rebuilt from your choices.')), 'award-rebuild'));
    root.replaceChildren(header, nav, body, footer);
    body.scrollTop = scroll;
    if (focused) root.querySelector(focused)?.focus({preventScroll:true});
  }

  return {render, start:() => ({award:{...AWARD_DEFAULTS, done:[]}, bodies:buildAward(AWARD_DEFAULTS)})};
}
