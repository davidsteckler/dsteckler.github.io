(() => {
  'use strict';
  if (document.body.dataset.filesMode === 'true' || new URLSearchParams(location.search).has('embed')) return;
  const workspace = {"id":"workspace","title":"My code","group":"Workspace","syntax":"","summary":"Write your own Python code.","params":[],"related":["start","forward","circle","for"],"examples":[{"id":"original","label":"Blank editor","code":"","syntax":"","summary":"Write your own Python code in the editor. Search for a command, or choose a starter example above the editor when you need an idea.","expected":"","tryThis":"","watchFor":"","preview":{"text":"+"},"auto":false},{"id":"square","label":"Square","code":"for i in range(4):\n    forward(100)\n    left(90)","syntax":"for i in range(4):\n    forward(100)\n    left(90)","summary":"Repeat four equal moves and turns.","expected":"A square.","tryThis":"Change the side length.","watchFor":"Keep indentation consistent when you write a loop.","preview":{"text":"□"}},{"id":"star","label":"Star","code":"color(\"purple\")\npensize(3)\n\nfor i in range(5):\n    forward(150)\n    right(144)","syntax":"color(\"purple\")\npensize(3)\n\nfor i in range(5):\n    forward(150)\n    right(144)","summary":"Draw a five-pointed star.","expected":"A purple star.","tryThis":"Try another color or distance.","watchFor":"Keep indentation consistent when you write a loop.","preview":{"text":"☆"}},{"id":"spiral","label":"Spiral","code":"speed(0)\n\nfor i in range(55):\n    forward(i * 3)\n    right(91)","syntax":"speed(0)\n\nfor i in range(55):\n    forward(i * 3)\n    right(91)","summary":"Increase the distance on each repeat.","expected":"A growing angular spiral.","tryThis":"Change the turn from 91 to 89.","watchFor":"Keep indentation consistent when you write a loop.","preview":{"text":"↻"}},{"id":"colors","label":"Color wheel","code":"speed(0)\npensize(3)\ncolors = [\"red\", \"orange\", \"gold\", \"green\", \"blue\", \"purple\"]\n\nfor i in range(72):\n    color(colors[i % len(colors)])\n    forward(120)\n    backward(120)\n    right(5)","syntax":"speed(0)\npensize(3)\ncolors = [\"red\", \"orange\", \"gold\", \"green\", \"blue\", \"purple\"]\n\nfor i in range(72):\n    color(colors[i % len(colors)])\n    forward(120)\n    backward(120)\n    right(5)","summary":"Repeat colors around a circle.","expected":"A rainbow of radial lines.","tryThis":"Change the colors in the list.","watchFor":"Keep indentation consistent when you write a loop.","preview":{"text":"✺"}},{"id":"neon","label":"Neon rings","code":"speed(0)\nbgcolor(\"black\")\npensize(3)\nglow(8)\npenup()\ngoto(-48, -70)\npendown()\ncolor(\"cyan\")\ncircle(70)\npenup()\ngoto(48, -70)\npendown()\ncolor(\"magenta\")\ncircle(70)\nhideturtle()","syntax":"speed(0)\nbgcolor(\"black\")\npensize(3)\nglow(8)\npenup()\ngoto(-48, -70)\npendown()\ncolor(\"cyan\")\ncircle(70)\npenup()\ngoto(48, -70)\npendown()\ncolor(\"magenta\")\ncircle(70)\nhideturtle()","summary":"Draw two overlapping glowing rings.","expected":"Blue and pink rings on black.","tryThis":"Change glow from 8 to 3.","watchFor":"Keep indentation consistent when you write a loop.","preview":{"text":"◎"}}]};
  const entries = [workspace, ...window.TURTLE_REFERENCE];
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  const groups = [...new Set(entries.map(entry => entry.group))];
  const readingOrder = groups.flatMap(group => entries.filter(entry => entry.group === group));
  const referenceOrder = readingOrder.filter(entry => !entry.trail && entry.id !== 'workspace');
  const trails = new Map(window.TURTLE_TRAILS.map(trail => [trail.id, trail]));
  const $ = id => document.getElementById(id);
  const frame = $('referenceEditor');
  let classroomSettings={code:14,drawing:100};
  try{const saved=JSON.parse(localStorage.getItem('dsteckler-reference-display-v1')||'null');if(saved){classroomSettings.code=Math.max(14,Math.min(40,Number(saved.code)||14));classroomSettings.drawing=Math.max(50,Math.min(300,Number(saved.drawing)||100));}}catch{}
  function applyClassroomDisplay(){
    $('classCodeSize').value=classroomSettings.code;$('classDrawingZoom').value=classroomSettings.drawing;
    $('classCodeSizeValue').textContent=classroomSettings.code+' px';$('classDrawingZoomValue').textContent=classroomSettings.drawing+'%';
    document.querySelectorAll('[data-zoom]').forEach(button=>{const slider=$(button.dataset.zoom);button.disabled=Number(button.dataset.direction)<0?Number(slider.value)<=Number(slider.min):Number(slider.value)>=Number(slider.max);});
    try{frame.contentWindow.setClassroomDisplay?.(classroomSettings.code,classroomSettings.drawing);}catch{}
  }
  for(const [id,key] of [['classCodeSize','code'],['classDrawingZoom','drawing']])$(id).addEventListener('input',()=>{classroomSettings[key]=Number($(id).value);applyClassroomDisplay();try{localStorage.setItem('dsteckler-reference-display-v1',JSON.stringify(classroomSettings));}catch{}});
  document.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{const slider=$(button.dataset.zoom);if(Number(button.dataset.direction)<0)slider.stepDown();else slider.stepUp();slider.dispatchEvent(new Event('input',{bubbles:true}));}));
  $('resetClassZoom').addEventListener('click',()=>{classroomSettings={code:14,drawing:100};applyClassroomDisplay();try{localStorage.removeItem('dsteckler-reference-display-v1');}catch{}});
  $('classView').addEventListener('click',()=>{const active=document.body.classList.toggle('class-view');$('classView').setAttribute('aria-pressed',String(active));$('classView').textContent=active?'Exit class view':'Class view';requestAnimationFrame(applyClassroomDisplay);});
  applyClassroomDisplay();
  const storageKey = 'dsteckler-turtle-reference-drafts-v1';
  let drafts = {}, current, currentExample, ready = false, pending = false, requestId = 0, appliedId = null;
  let exampleDirection = 'All', creativeIdeaIndex = 0;
  const creativeCategory = example => example.creativeCategory || (example.id === 'original' ? 'Start' : 'Variation');
  const visibleExamples = () => current.examples.filter(example => exampleDirection === 'All' || creativeCategory(example) === exampleDirection);
  function showCreativeIdea() {
    const ideas = [...new Set([currentExample.tryThis, ...(trails.get(current.trail)?.creativeIdeas || [])].filter(Boolean))];
    $('creativeIdea').textContent = ideas[creativeIdeaIndex % ideas.length] || '';
  }
  const exampleTotal = entries.reduce((count, entry) => count + entry.examples.length, 0);
  const previewAtlas = window.REFERENCE_PREVIEWS;
  let focusMarks = [];
  function exampleKey(entry = current, example = currentExample) { return example.id === 'original' ? entry.id : entry.id + '/' + example.id; }
  function draftKey() { return exampleKey() + (current.draftVersion ? '@' + current.draftVersion : ''); }
  try { drafts = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch {}
  try {const old=localStorage.getItem('dsteckler-turtle-code-v1');const oldDefault="# Turtle starts at (0, 0), facing right.\n# Try changing the distance or the number of repeats.\n\nfor i in range(4):\n    forward(100)\n    left(90)";if(!Object.prototype.hasOwnProperty.call(drafts,'workspace')&&old!==null&&old!==oldDefault)drafts.workspace=old;}catch{}
  function persist() { try { localStorage.setItem(storageKey, JSON.stringify(drafts)); } catch { $('referenceStatus').textContent = 'Edits stay in this open page.'; } }
  function captureDraft() {
    if (!current || !ready || pending) return;
    const cm = frame.contentDocument?.querySelector('.CodeMirror')?.CodeMirror;
    if (cm) { drafts[draftKey()] = cm.getValue(); persist(); }
  }
  function normalizedHex(value) {
    const digits = value.trim().replace(/^#/, '');
    if (/^[0-9a-f]{6}$/i.test(digits)) return '#' + digits.toLowerCase();
    if (/^[0-9a-f]{3}$/i.test(digits)) return '#' + [...digits].map(digit => digit + digit).join('').toLowerCase();
    return null;
  }
  function updateColorViewer(value, normalize = false) {
    const hex = normalizedHex(value);
    $('colorHex').setAttribute('aria-invalid', String(!hex));
    $('colorHexError').hidden = !!hex;
    $('useColor').disabled = !hex || !ready || pending;
    $('colorCommand').textContent = hex ? 'color("' + hex + '")' : 'Enter a hex color above.';
    if (hex) {
      $('colorPicker').value = hex;
      if (normalize) $('colorHex').value = hex;
    }
    for (const button of $('colorSwatches').children) button.setAttribute('aria-pressed', String(button.dataset.hex === hex));
    return hex;
  }
  function firstColorCall(cm) {
    // Use Python tokens so comments, strings, and nested arguments stay intact.
    const tokens = [];
    for (let line = 0; line < cm.lineCount(); line++) {
      for (const token of cm.getLineTokens(line)) {
        if (token.string.trim() && !/(comment|string)/.test(token.type || '')) tokens.push({...token, line});
      }
    }
    for (let index = 0; index < tokens.length - 1; index++) {
      if (tokens[index].string !== 'color' || ['def','class'].includes(tokens[index - 1]?.string) || tokens[index + 1].string !== '(') continue;
      const open = tokens[index + 1]; let depth = 1;
      for (let next = index + 2; next < tokens.length; next++) {
        if (tokens[next].string === '(') depth++;
        if (tokens[next].string === ')' && --depth === 0) {
          return {from:{line:open.line,ch:open.end}, to:{line:tokens[next].line,ch:tokens[next].start}};
        }
      }
    }
    return null;
  }
  function syncColorViewer() {
    if (current?.id !== 'color') return;
    const cm = frame.contentDocument?.querySelector('.CodeMirror')?.CodeMirror;
    if (!cm) return;
    const call = firstColorCall(cm);
    const literal = call && cm.getRange(call.from, call.to).trim().match(/^(["'])([^"']+)\1$/);
    if (literal && CSS.supports('color', literal[2])) {
      const context = document.createElement('canvas').getContext('2d');
      context.fillStyle = literal[2];
      if (normalizedHex(context.fillStyle)) updateColorViewer(context.fillStyle, true);
    }
    updateColorViewer($('colorHex').value);
    $('colorTarget').textContent = call ? 'Changes the first color() command.' : 'Adds color() at the start of your code.';
  }
  for (const [name, hex] of [['Coral','#ff7f50'],['Gold','#e9c46a'],['Mint','#2a9d8f'],['Blue','#457b9d'],['Purple','#8b5fbf'],['Rose','#e76f91']]) {
    const button = document.createElement('button'); button.type = 'button'; button.dataset.hex = hex;
    button.style.backgroundColor = hex; button.title = name + ' · ' + hex;
    button.setAttribute('aria-label', name + ', ' + hex); button.setAttribute('aria-pressed','false');
    button.addEventListener('click', () => updateColorViewer(hex, true));
    $('colorSwatches').append(button);
  }
  $('colorPicker').addEventListener('input', event => updateColorViewer(event.target.value, true));
  $('colorHex').addEventListener('input', event => updateColorViewer(event.target.value));
  $('colorHex').addEventListener('blur', event => updateColorViewer(event.target.value, true));
  $('useColor').addEventListener('click', () => {
    const hex = updateColorViewer($('colorHex').value, true);
    if (!hex || !ready || pending || current?.id !== 'color') return;
    const cm = frame.contentDocument?.querySelector('.CodeMirror')?.CodeMirror;
    if (!cm) return;
    const call = firstColorCall(cm), from = call?.from || {line:0,ch:0};
    const inserted = call ? '"' + hex + '"' : 'color("' + hex + '")\n';
    const at = cm.indexFromPos(from);
    cm.replaceRange(inserted, from, call?.to || from, '+color-picker');
    cm.setSelection(from, cm.posFromIndex(at + inserted.trimEnd().length));
    captureDraft();
    if (innerWidth < 1000) setMobileView('editor');
    cm.scrollIntoView(from, 40);
    send({kind:'turtle-tutorial-stop'});
    send({kind:'turtle-tutorial-run'});
    $('colorTarget').textContent = 'Using ' + hex + ' in the first color() command.';
  });
  function send(task) { frame.contentWindow.postMessage({...task, project:'turtle-reference'}, location.origin); }
  function setOutputView() {
    const doc = frame.contentDocument;
    if (!doc?.body || !current) return;
    if (!doc.getElementById('reference-output-style')) {
      const style = doc.createElement('style'); style.id = 'reference-output-style';
      style.textContent = `body.tutorial-embed.turtle-reference-workspace.reference-ascii .world-panel{grid-template-rows:auto minmax(0,1fr)!important;background:#182423}
        body.reference-ascii .world-panel > :not(.console):not(.embed-toolbar){display:none!important}
        body.reference-ascii .world-panel .console{border:0;background:#182423;grid-template-rows:43px minmax(0,1fr)}
        body.reference-ascii #output{white-space:pre;overflow-wrap:normal;font:500 14px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;padding:20px;color:#dbe6bd;tab-size:4}
        body.reference-ascii .console-head{border-bottom:1px solid #35473d;color:#bbcdb4}
        @media(max-width:560px){body.reference-ascii #output{font-size:13px;padding:14px}}
      `;
      doc.head.append(style);
    }
    doc.body.classList.toggle('reference-ascii', currentExample.output === 'ascii');
    $('editorViewLabel').textContent = currentExample.output === 'ascii' ? 'Code & ASCII art' : 'Code & drawing';
    frame.title = currentExample.output === 'ascii' ? 'Python editor and live ASCII art' : 'Python editor and live Turtle drawing';
    if (!doc.getElementById('reference-focus-style')) {
      const style = doc.createElement('style'); style.id = 'reference-focus-style';
      style.textContent = '.CodeMirror .reference-code-focus{background:#6c571b;color:#fff2bd!important;border-bottom:2px solid #e2c469;border-radius:2px}';
      doc.head.append(style);
    }
  }
  function clearFocusMarks() { focusMarks.forEach(mark => mark.clear()); focusMarks = []; }
  function highlightExample() {
    clearFocusMarks();
    const cm = frame.contentDocument?.querySelector('.CodeMirror')?.CodeMirror;
    if (!cm || cm.getValue() !== currentExample.code) return;
    if (!cm.referenceChangeBound) { cm.on('change', clearFocusMarks); cm.referenceChangeBound = true; }
    for (const text of currentExample.focus || []) {
      let at = 0;
      while ((at = currentExample.code.indexOf(text, at)) !== -1) {
        focusMarks.push(cm.markText(cm.posFromIndex(at), cm.posFromIndex(at + text.length), {className:'reference-code-focus'}));
        at += text.length;
      }
    }
  }
  function writeSyntax() {
    const source = currentExample.syntax, ranges = [];
    for (const text of currentExample.focus || []) {
      let at = 0;
      while ((at = source.indexOf(text, at)) !== -1) { ranges.push([at, at + text.length]); at += text.length; }
    }
    ranges.sort((a,b) => a[0] - b[0]);
    $('topicSyntax').replaceChildren(); let at = 0;
    for (const [start, end] of ranges) {
      if (start < at) continue;
      $('topicSyntax').append(document.createTextNode(source.slice(at, start)));
      const mark = document.createElement('mark'); mark.textContent = source.slice(start, end); $('topicSyntax').append(mark); at = end;
    }
    $('topicSyntax').append(document.createTextNode(source.slice(at)));
  }
  function revealSelectedExample() {
    const list = $('exampleChoices'), button = list.querySelector('[aria-pressed="true"]');
    if (!button) return;
    const bounds = list.getBoundingClientRect(), card = button.getBoundingClientRect();
    if (card.left < bounds.left + 2) list.scrollLeft += card.left - bounds.left - 2;
    else if (card.right > bounds.right - 2) list.scrollLeft += card.right - bounds.right + 2;
  }
  function chooseExample(id, focus = false) {
    selectEntry(current.id + (id === 'original' ? '' : '/' + id), true);
    if (focus) $('exampleChoices').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
  }
  function renderExampleChoices() {
    const examples = visibleExamples(), position = examples.indexOf(currentExample);
    const listScroll = $('exampleChoices').scrollLeft;
    $('exampleChoices').replaceChildren();
    $('exampleCount').textContent = (position + 1) + ' / ' + examples.length;
    $('activeExampleLabel').textContent = 'Example ' + (position + 1) + ' · ' + currentExample.label;
    for (const id of ['exampleDirection','surpriseExample','creativeIdeas']) $(id).hidden = !current.trail;
    const direction = $('exampleDirection'); direction.replaceChildren();
    for (const value of ['All', ...new Set(current.examples.map(creativeCategory))]) {
      const option = document.createElement('option'); option.value = value; option.textContent = value === 'All' ? 'All ideas' : value; direction.append(option);
    }
    direction.value = exampleDirection;
    $('surpriseExample').disabled = examples.length < 2;
    creativeIdeaIndex = 0; showCreativeIdea();
    $('previousExample').disabled = position === 0; $('nextExample').disabled = position === examples.length - 1;
    $('previousExample').title = examples[position - 1]?.label || 'First example';
    $('nextExample').title = examples[position + 1]?.label || 'Last example';
    for (const [index, example] of examples.entries()) {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'example-card'; button.dataset.example = example.id;
      button.setAttribute('aria-pressed', String(example === currentExample));
      button.setAttribute('aria-label', 'Example ' + (index + 1) + ': ' + example.label);
      button.title = example.label + (example.previewNote ? ' · Preview ' + example.previewNote.toLowerCase() : '');
      const art = document.createElement('span'); art.className = 'example-art'; art.setAttribute('aria-hidden','true');
      const preview = example.preview || previewAtlas.examples[current.id + '/' + example.id];
      if (preview?.image) {
        art.classList.add('drawing-preview');
        art.style.backgroundImage = 'url("' + preview.image + '")';
        art.style.backgroundSize = 'contain';
        art.style.backgroundPosition = 'center';
      } else if (typeof preview?.tile === 'number') {
        art.classList.add('drawing-preview');
        art.style.backgroundSize = (previewAtlas.columns * 68) + 'px ' + (previewAtlas.rows * 68) + 'px';
        art.style.backgroundPosition = -(preview.tile % previewAtlas.columns * 68) + 'px ' + (-Math.floor(preview.tile / previewAtlas.columns) * 68) + 'px';
      } else {
        art.classList.add('text-preview'); art.textContent = preview?.text || 'Run';
      }
      const copy = document.createElement('span'); copy.className = 'example-card-copy';
      const label = document.createElement('span'); label.className = 'example-card-label'; label.textContent = example.id === 'original' && current.trail ? 'Original' : example.label;
      copy.append(label);
      if (current.trail) { const badge = document.createElement('small'); badge.className = 'example-category'; badge.textContent = creativeCategory(example); copy.append(badge); }
      button.append(art, copy);
      button.addEventListener('click', () => chooseExample(example.id, true));
      button.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = examples[index + 1];
        else if (event.key === 'ArrowLeft') next = examples[index - 1];
        else if (event.key === 'Home') next = examples[0];
        else if (event.key === 'End') next = examples.at(-1);
        else return;
        event.preventDefault(); if (next) chooseExample(next.id, true);
      });
      $('exampleChoices').append(button);
    }
    $('exampleChoices').scrollLeft = listScroll;
    revealSelectedExample();
  }
  function navigationOrder() { return current?.trail ? trails.get(current.trail).stops : current?.id==='workspace' ? [workspace,...referenceOrder] : referenceOrder; }
  function renderTrail() {
    const path = trails.get(current.trail);
    $('trailContext').hidden = !path; $('markComplete').hidden = !path;
    if (!path) return;
    const position = path.stops.findIndex(stop => stop.id === current.id);
    $('trailLevel').textContent = path.level + ' · ' + path.medium + ' · Stop ' + (position + 1) + ' of ' + path.stops.length;
    $('trailStops').replaceChildren();
    for (const [index, stop] of path.stops.entries()) {
      const link = document.createElement('a'), done = window.TurtleTrailProgress.has(stop.id);
      link.href = '#' + stop.id; link.textContent = done ? '✓' : index + 1;
      link.title = stop.title; link.setAttribute('aria-label', 'Stop ' + (index + 1) + ': ' + stop.title + (done ? ', marked done' : ''));
      if (stop.id === current.id) link.setAttribute('aria-current', 'step');
      if (done) link.classList.add('done');
      link.addEventListener('click', event => { event.preventDefault(); selectEntry(stop.id, true); });
      $('trailStops').append(link);
    }
    const done = window.TurtleTrailProgress.has(current.id);
    $('markComplete').textContent = done ? '✓ Marked done · undo' : 'Mark this stop done';
    $('markComplete').setAttribute('aria-pressed', String(done));
  }
  function applyExample(run) {
    if (!ready || !current) return;
    setOutputView();
    pending = true; appliedId = null;
    $('useColor').disabled = true;
    document.body.dataset.exampleId = '';
    $('runExample').disabled = true; $('resetExample').disabled = true;
    const code = typeof drafts[draftKey()] === 'string' ? drafts[draftKey()] : currentExample.code;
    send({kind:'turtle-tutorial-set-code', code, run, requestId:++requestId});
  }
  function headingDiagram(angle = 0) {
    const degrees = Number(angle);
    const normalized = ((degrees % 360) + 360) % 360;
    const facing = normalized === 0 ? 'right' : normalized === 90 ? 'up' : normalized === 180 ? 'left' : normalized === 270 ? 'down' : 'diagonally';
    const rotation = -normalized;
    const selected = '#ba7042', muted = '#4d665b';
    const labelColor = direction => facing === direction ? selected : muted;
    return '<svg viewBox="0 0 360 325" role="img" aria-label="Large compass showing '+degrees+' degrees, facing '+facing+'. Zero and 360 both point right.">'
      + '<text class="heading-current" x="180" y="30" text-anchor="middle">'+degrees+'° · '+facing.toUpperCase()+'</text>'
      + '<circle cx="180" cy="164" r="100" fill="#eaf3e9" stroke="#c7dacc" stroke-width="2"/>'
      + '<path d="M180 64V264M80 164H280" stroke="#9db4a6" stroke-width="2" stroke-linecap="round"/>'
      + '<path d="M180 64l-5 10h10zM280 164l-10-5v10zM80 164l10-5v10zM180 264l-5-10h10z" fill="#90aa9a"/>'
      + (degrees===360?'<circle cx="180" cy="164" r="85" stroke="#c98752" stroke-width="2.5" stroke-dasharray="6 6" fill="none"/>':'')
      + '<g transform="rotate('+rotation+' 180 164)">'
      + '<path d="M180 164H268" stroke="#c27b47" stroke-width="8" stroke-linecap="round"/>'
      + '<path d="M275 164l-20 -12v24z" fill="#c27b47"/>'
      + '<g class="diagram-turtle" fill="#176b73" stroke="#176b73" stroke-width="3" stroke-linecap="round">'
      + '<path d="M174 158l-5-6M186 158l5-6M174 170l-5 6M186 170l5 6M169 164h-5"/>'
      + '<ellipse cx="180" cy="164" rx="13" ry="10"/><circle cx="197" cy="164" r="5"/>'
      + '<path d="M174 159h10l5 5-5 5h-10l-5-5z" fill="none" stroke="#a5d4bd" stroke-width="1.5"/>'
      + '<circle cx="199" cy="162" r="1" fill="#fff"/></g></g>'
      + '<text x="180" y="57" text-anchor="middle" style="fill:'+labelColor('up')+'">90° · UP</text>'
      + '<text x="5" y="168" style="fill:'+labelColor('left')+'">180° · LEFT</text>'
      + '<text x="291" y="156" style="fill:'+labelColor('right')+'">0° / 360°</text>'
      + '<text x="291" y="175" style="fill:'+labelColor('right')+'">RIGHT</text>'
      + '<text x="180" y="283" text-anchor="middle" style="fill:'+labelColor('down')+'">270° · DOWN</text>'
      + '<text x="180" y="313" text-anchor="middle" class="heading-footnote">'+(degrees===360?'360° ends in the same direction as 0°':'setheading('+degrees+') = seth('+degrees+')')+'</text>'
      + '</svg>';
  }
  const diagrams = {
    heading: '<svg viewBox="0 0 290 168" role="img" aria-label="A turtle facing right at the center of a direction compass: 0 degrees right, 90 degrees up, 180 degrees left, 270 degrees down"><path d="M145 30V138M55 84H235" fill="none" stroke="#acbfb3" stroke-width="1.5"/><path d="M145 34l-4 8h8zM231 84l-8-4v8zM59 84l8 4v-8zM145 134l-4-8h8z" fill="#809c8e"/><circle cx="145" cy="84" r="25" fill="#e0eee4"/><g class="diagram-turtle" fill="#176b73" stroke="#176b73" stroke-width="3" stroke-linecap="round"><path d="M137 79l-5-6M151 79l5-6M137 89l-5 6M151 89l5 6M133 84h-5"/><ellipse cx="144" cy="84" rx="12" ry="9"/><circle cx="160" cy="84" r="5"/></g><path d="M139 79h9l4 5-4 5h-9l-4-5z" fill="none" stroke="#a5d4bd" stroke-width="1.5"/><circle cx="162" cy="82" r="1" fill="#fff"/><text x="145" y="21" text-anchor="middle">90° · up</text><text x="239" y="88">0°</text><text x="16" y="88">180°</text><text x="145" y="118" text-anchor="middle" class="diagram-note">turtle faces right</text><text x="145" y="155" text-anchor="middle">270° · down</text></svg>',
    coordinates: '<svg viewBox="0 0 290 185" role="img" aria-label="Coordinate plane with the origin at the center and point 100 comma 50 above and to the right"><defs><pattern id="refGrid" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M17 0H0V17" fill="none" stroke="#dfe7dd" stroke-width=".7"/></pattern></defs><rect x="60" y="8" width="170" height="170" fill="url(#refGrid)"/><path d="M60 93H230M145 8V178" stroke="#91aa9c"/><path d="M145 93H187.5V71.75" stroke="#cf8063" stroke-dasharray="4 3" fill="none"/><circle cx="145" cy="93" r="4" fill="#176b73"/><circle cx="187.5" cy="71.75" r="5" fill="coral"/><text x="153" y="109">(0, 0)</text><text x="170" y="56">(100, 50)</text><text x="18" y="97">−200</text><text x="234" y="97">200 x</text><text x="149" y="19" class="diagram-note">200 y</text><text x="149" y="176" class="diagram-note">−200</text></svg>',
    radius: '<svg viewBox="0 0 290 164" role="img" aria-label="Circle showing a radius of 40 from center to edge and a diameter of 80 across the full circle, with the starting point marked on the bottom edge"><circle cx="145" cy="74" r="49" fill="#e6f0e6" stroke="#176b73" stroke-width="3"/><path d="M145 74H194" stroke="#c67b4f" stroke-width="3"/><circle cx="145" cy="74" r="3" fill="#c67b4f"/><text x="160" y="65" text-anchor="middle" class="diagram-note">radius 40</text><path d="M96 137H194M96 131V143M194 131V143" stroke="#748f81"/><text x="145" y="156" text-anchor="middle">diameter 80</text><circle cx="145" cy="123" r="4" fill="#176b73"/><path d="M151 123h47" stroke="#809c8e"/><text x="204" y="126" class="diagram-note">start</text></svg>',
    polygon: '<svg viewBox="0 0 290 166" role="img" aria-label="A triangle with the 120 degree outside turn marked at its bottom-right corner"><path d="M70 130H190L130 26Z" fill="#e6f0e6" stroke="#176b73" stroke-width="3"/><path d="M190 130h70" stroke="#acbfb3" stroke-dasharray="4 3"/><path d="M218 130A28 28 0 0 0 176 106" fill="none" stroke="#c67b4f" stroke-width="3"/><circle cx="190" cy="130" r="4" fill="#176b73"/><text x="195" y="85" class="diagram-note">120° turn</text><text x="130" y="155" text-anchor="middle">360 ÷ 3 = 120</text></svg>',
    arc: '<svg viewBox="0 0 290 176" role="img" aria-label="A half circle with a starting point at the bottom, ending at the top after a 180 degree arc"><circle cx="100" cy="87" r="60" fill="none" stroke="#d3dfd5" stroke-width="2"/><path d="M100 147A60 60 0 0 0 100 27" fill="none" stroke="#176b73" stroke-width="4"/><circle cx="100" cy="147" r="5" fill="#176b73"/><circle cx="100" cy="27" r="5" fill="#c67b4f"/><text x="87" y="165">start</text><text x="87" y="15">end</text><text x="177" y="83">180°</text><text x="177" y="101" class="diagram-note">half a circle</text></svg>',
    grid: '<svg viewBox="0 0 290 170" role="img" aria-label="A grid of three rows and four columns with evenly spaced dots"><path d="M58 25V140H225" fill="none" stroke="#acbfb3"/><g fill="#176b73">'+[0,1,2].flatMap(row=>[0,1,2,3].map(column=>'<circle cx="'+(80+column*40)+'" cy="'+(120-row*40)+'" r="8"/>')).join('')+'</g><text x="145" y="160" text-anchor="middle">columns →</text><text x="27" y="85" text-anchor="middle" transform="rotate(-90 27 85)">rows →</text></svg>'
  };
  function renderList() {
    const query = $('referenceSearch').value.trim().toLowerCase();
    const matches = entries.filter(entry => [entry.title, entry.id, entry.group, entry.syntax, entry.summary, ...entry.params.flat(), ...(entry.aliases || []), ...entry.examples.flatMap(example => [example.label, example.syntax, example.summary])].join(' ').toLowerCase().includes(query));
    $('commandList').replaceChildren();
    for (const group of groups) {
      const items = matches.filter(entry => entry.group === group);
      if (!items.length) continue;
      const section = document.createElement('section'); section.className = 'command-group';
      const heading = document.createElement('h2'); heading.textContent = group; section.append(heading);
      for (const entry of items) {
        const match = query && entry.examples.find(example => [example.label, example.syntax, example.summary].join(' ').toLowerCase().includes(query));
        const target = entry.id + (match && match.id !== 'original' ? '/' + match.id : '');
        const link = document.createElement('a'); link.className = 'command-link'; link.href = '#' + target;
        link.dataset.id = entry.id; link.textContent = entry.title;
        if (current?.id === entry.id) link.setAttribute('aria-current','page');
        link.title = entry.examples.length + ' runnable examples';
        link.addEventListener('click', event => { event.preventDefault(); selectEntry(target, true); closeNav(); });
        section.append(link);
      }
      $('commandList').append(section);
    }
    $('emptySearch').hidden = matches.length > 0;
    $('searchCount').textContent = query ? `${matches.length} matching topics` : `${entries.length} topics · ${exampleTotal} examples`;
  }
  function selectEntry(id, updateHistory = false) {
    const [topicId, exampleId = 'original'] = id.split('/');
    const entry = byId.get(topicId) || entries[0];
    const changedTopic=current?.id !== entry.id;
    if (changedTopic) exampleDirection = 'All';
    captureDraft(); clearFocusMarks(); current = entry;
    currentExample = entry.examples.find(example => example.id === exampleId) || entry.examples[0];
    if (exampleDirection !== 'All' && creativeCategory(currentExample) !== exampleDirection) exampleDirection = 'All';
    if (updateHistory) history.pushState(null, '', exampleKey()==='workspace' ? '/turtle/' : '/turtle/#' + exampleKey());
    document.title = entry.title + (currentExample.id === 'original' ? '' : ' · ' + currentExample.label) + ' · Python Turtle | David Steckler';
    window.LEARNING_ACTIVITY = {id:'reference:'+exampleKey(),title:entry.title+' · '+currentExample.label,url:exampleKey()==='workspace'?'/turtle/':'/turtle/#'+exampleKey()};
    window.dispatchEvent(new CustomEvent('learning-activity',{detail:window.LEARNING_ACTIVITY}));
    document.body.dataset.topicId = entry.id;
    $('topicGroup').textContent = entry.group;
    $('topicTitle').textContent = entry.title;
    $('topicSummary').textContent = currentExample.summary;
    $('openInSandbox').hidden = entry.id === 'workspace' && currentExample.id === 'original';
    $('examplePickerTitle').textContent = entry.id === 'workspace' ? 'Start with' : 'Try an example';
    $('colorViewer').hidden = entry.id !== 'color';
    renderTrail();
    renderExampleChoices(); writeSyntax();
    $('topicAliases').hidden = !entry.aliases?.length;
    $('topicAliases').textContent = entry.id === 'setheading' ? 'seth(angle) works exactly like setheading(angle).' : (entry.aliases?.length ? 'Also find this with: ' + entry.aliases.join(', ') : '');
    $('parameterSection').hidden = !entry.params.length;
    $('topicParams').replaceChildren();
    for (const [name, explanation] of entry.params) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = name; dd.textContent = explanation;
      if (currentExample.focusParam && name.startsWith(currentExample.focusParam)) { dt.className = 'active-parameter'; dd.className = 'active-parameter-description'; }
      $('topicParams').append(dt, dd);
    }
    $('topicExpected').textContent = currentExample.expected;
    $('topicExperiment').textContent = currentExample.tryThis;
    $('topicWatch').textContent = currentExample.watchFor;
    $('topicVisual').hidden = !currentExample.visual;
    $('topicVisual').innerHTML = entry.id === 'setheading' ? headingDiagram(currentExample.headingDegrees ?? 0) : (diagrams[currentExample.visual] || '');
    $('headingChoices').hidden = entry.id !== 'setheading';
    $('headingDirectionButtons').replaceChildren();
    if (entry.id === 'setheading') {
      for (const angle of [0, 90, 180, 270, 360]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = angle+'°';
        button.title = 'Try setheading('+angle+')';
        button.setAttribute('aria-pressed', String(currentExample.id === 'degree-'+angle));
        button.addEventListener('click', () => chooseExample('degree-'+angle));
        $('headingDirectionButtons').append(button);
      }
    }
    $('topicRelated').replaceChildren();
    for (const relatedId of entry.related || []) {
      const related = byId.get(relatedId); if (!related) continue;
      const link = document.createElement('a'); link.href = '#' + related.id; link.textContent = related.title;
      link.addEventListener('click', event => { event.preventDefault(); selectEntry(related.id, true); });
      $('topicRelated').append(link);
    }
    $('detailScroll').scrollTop = 0;
    $('referenceStatus').textContent = ready ? (exampleKey()==='workspace' ? 'Your code is saved on this device.' : currentExample.auto === false ? 'Press Run to try the input dialog.' : 'Edits are saved for this example.') : 'Loading editor…';
    renderList();
    applyExample(currentExample.auto !== false);
    document.body.dataset.topic = entry.id;
    document.body.dataset.variant = currentExample.id;
    if (entry.id === 'workspace') setMobileView('editor');
    else if(changedTopic) setMobileView('reference');
    const order = navigationOrder(), position = order.indexOf(entry);
    $('topicPage').textContent = (entry.trail ? 'Stop ' : '') + (position + 1) + ' / ' + order.length;
    $('previousTopic').disabled = position === 0;
    $('nextTopic').disabled = position === order.length - 1;
    $('previousTopic').title = position > 0 ? order[position - 1].title : 'First topic';
    $('nextTopic').title = position < order.length - 1 ? order[position + 1].title : 'Last topic';
  }
  function setMobileView(view) {
    document.body.dataset.view = view;
    document.querySelectorAll('[data-view]').forEach(button => { if (button.tagName === 'BUTTON') button.setAttribute('aria-pressed', String(button.dataset.view === view)); });
  }
  function closeNav() { document.body.classList.remove('nav-open'); $('navOverlay').hidden = true; $('browseCommands').setAttribute('aria-expanded','false'); }
  $('browseCommands').addEventListener('click', () => {
    if (document.body.classList.contains('nav-open')) return closeNav();
    document.body.classList.add('nav-open'); $('navOverlay').hidden = false; $('browseCommands').setAttribute('aria-expanded','true'); $('referenceSearch').focus();
  });
  $('navOverlay').addEventListener('click', closeNav);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeNav(); $('browseCommands').focus(); } });
  document.querySelectorAll('.mobile-views button').forEach(button => button.addEventListener('click', () => setMobileView(button.dataset.view)));
  $('referenceSearch').addEventListener('input', renderList);
  function turnPage(direction) {
    const order = navigationOrder();
    const entry = order[order.indexOf(current) + direction];
    if (!entry) return;
    $('referenceSearch').value = '';
    selectEntry(entry.id, true);
    $('topicTitle').focus({preventScroll:true});
  }
  $('previousTopic').addEventListener('click', () => turnPage(-1));
  $('nextTopic').addEventListener('click', () => turnPage(1));
  $('previousExample').addEventListener('click', () => { const examples = visibleExamples(), next = examples[examples.indexOf(currentExample) - 1]; if (next) chooseExample(next.id); });
  $('nextExample').addEventListener('click', () => { const examples = visibleExamples(), next = examples[examples.indexOf(currentExample) + 1]; if (next) chooseExample(next.id); });
  $('exampleDirection').addEventListener('change', event => {
    exampleDirection = event.target.value;
    const examples = visibleExamples();
    if (!examples.includes(currentExample)) chooseExample(examples[0].id);
    else renderExampleChoices();
  });
  $('surpriseExample').addEventListener('click', () => {
    const alternatives = visibleExamples().filter(example => example !== currentExample);
    if (alternatives.length) chooseExample(alternatives[Math.floor(Math.random() * alternatives.length)].id);
  });
  $('nextCreativeIdea').addEventListener('click', () => { creativeIdeaIndex++; showCreativeIdea(); });
  $('markComplete').addEventListener('click', () => {
    if (!current.trail) return;
    const done = !window.TurtleTrailProgress.has(current.id);
    const saved = window.TurtleTrailProgress.set(current.id, done);
    renderTrail();
    $('referenceStatus').textContent = saved ? (done ? 'Added to your trail checklist.' : 'Removed from your trail checklist.') : 'Checklist updated for this open page.';
  });
  $('runExample').addEventListener('click', () => { send({kind:'turtle-tutorial-run'}); if (innerWidth < 1000) setMobileView('editor'); });
  function resetCurrentExample() {
    drafts[draftKey()] = currentExample.code;
    persist();
    applyExample(currentExample.auto !== false);
    $('referenceStatus').textContent = 'Original code restored.';
  }
  $('resetExample').addEventListener('click', resetCurrentExample);
  $('openInSandbox').addEventListener('click', () => {if(!ready||pending)return;const code=frame.contentDocument?.querySelector('.CodeMirror')?.CodeMirror?.getValue()??currentExample.code;if(drafts.workspace&&drafts.workspace!==code&&!confirm('Replace your current My code draft with this example? Your saved files are unchanged.'))return;drafts.workspace=code;persist();selectEntry('workspace',true);});
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow || event.data?.project !== 'turtle-reference') return;
    const message = event.data;
    if (message.kind === 'turtle-tutorial-ready') {
      if (ready) return;
      ready = true; applyClassroomDisplay(); $('editorLoading').hidden = true;
      $('runExample').disabled = false; $('resetExample').disabled = false;
      $('referenceStatus').textContent = exampleKey()==='workspace' ? 'Your code is saved on this device.' : currentExample.auto === false ? 'Press Run to try the input dialog.' : 'Edits are saved for this example.';
      document.body.dataset.editorReady = 'true'; applyExample(currentExample.auto !== false);
    } else if (message.kind === 'turtle-tutorial-applied' && message.requestId === requestId) {
      pending = false; appliedId = exampleKey();
      document.body.dataset.exampleId = exampleKey();
      highlightExample();
      syncColorViewer();
      $('runExample').disabled = false; $('resetExample').disabled = false;
    } else if (message.kind === 'turtle-tutorial-code' && !pending && appliedId === exampleKey()) {
      drafts[draftKey()] = message.code; persist();
    } else if (message.kind === 'turtle-tutorial-reset-code') {
      resetCurrentExample();
    } else if (message.kind === 'turtle-tutorial-save-failed') {
      $('referenceStatus').textContent = 'Edits stay in this open page.';
    }
  });
  frame.addEventListener('load', () => send({kind:'turtle-tutorial-hello'}));
  setTimeout(() => { if (!ready) { $('editorLoading').textContent = 'The editor is taking longer to load. Reload the page to try again.'; $('referenceStatus').textContent = 'Reference topics are available while the editor loads.'; } }, 20000);
  function currentRoute(){try{const hash=decodeURIComponent(location.hash.slice(1));if(hash)return hash;const q=new URLSearchParams(location.search),topic=q.get('topic'),example=q.get('example');return topic?topic+(example&&example!=='original'?'/'+example:''):'workspace';}catch{return 'workspace';}}
  window.addEventListener('hashchange', () => selectEntry(currentRoute()));
  window.addEventListener('pagehide', captureDraft);
  const divider = $('referenceDivider'); let dragging = false;
  function resizeDetail(width, save = false) {
    width = Math.round(Math.max(280, Math.min(520, width)));
    document.documentElement.style.setProperty('--detail-width', width + 'px'); divider.setAttribute('aria-valuenow', width);
    if (save) try { localStorage.setItem('turtle-reference-width', String(width)); } catch {}
  }
  try { const width = Number(localStorage.getItem('turtle-reference-width')); if (width) resizeDetail(width); } catch {}
  divider.addEventListener('pointerdown', event => { if (event.button !== 0) return; dragging = true; divider.setPointerCapture(event.pointerId); document.body.classList.add('resizing'); event.preventDefault(); });
  divider.addEventListener('pointermove', event => { if (dragging) resizeDetail(event.clientX - document.querySelector('.reference-detail').getBoundingClientRect().left, true); });
  function finishResize() { dragging = false; document.body.classList.remove('resizing'); }
  divider.addEventListener('pointerup', finishResize); divider.addEventListener('pointercancel', finishResize); divider.addEventListener('lostpointercapture', finishResize);
  divider.addEventListener('keydown', event => { if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return; event.preventDefault(); resizeDetail(event.key === 'Home' ? 280 : event.key === 'End' ? 520 : Number(divider.getAttribute('aria-valuenow')) + (event.key === 'ArrowRight' ? 10 : -10), true); });
  const picker = $('examplePicker'), narrow = matchMedia('(max-width:999px)');
  function placePicker() {
    if (narrow.matches) $('mobileExampleSlot').append(picker);
    else document.querySelector('.editor-shell').prepend(picker);
    requestAnimationFrame(revealSelectedExample);
  }
  window.addEventListener('resize', () => requestAnimationFrame(revealSelectedExample));
  narrow.addEventListener('change', placePicker); placePicker();
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--picker-height', picker.offsetHeight + 'px');
    revealSelectedExample();
  }).observe(picker);
  selectEntry(currentRoute());
  frame.src=frame.dataset.src;
})();
