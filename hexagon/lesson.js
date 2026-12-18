(() => {
  'use strict';

  const lessonId = 'hexagon-2-4-6';
  const storageKey = 'dsteckler-hexagon-guide';
  const $ = (id) => document.getElementById(id);
  const side = 'forward(50)';
  const turn = 'left(60)';
  const byHand = Array.from({length: 6}, () => [side, turn]).flat();
  const loop = (count) => [`for i in range(${count}):`, `    ${side}`, `    ${turn}`];
  const steps = [
    {
      tab: 'Try 90°', title: 'Try a square corner', angle: 90, sides: 2,
      description: 'Tracy starts facing right. Your goal is a hexagon with six 50-pixel sides.',
      task: 'Type these three lines and run them. Try the 90° turn on purpose.',
      code: [side, 'left(90)', side],
      caption: 'A 90° turn sends the second side straight up.',
      question: ['Where does the second side go after the 90° turn?', ['Straight up', 'Slants up and to the right', 'Straight to the right'], 0],
      hint: '90° is a quarter turn. Imagine the corner of a square.',
      success: 'The second side went straight up. The hexagon needs a smaller turn.'
    },
    {
      tab: 'Find the turn', title: 'Find Tracy’s turn', angle: 60, sides: 2,
      description: 'Follow the six corners back to the start. Tracy changes direction six times and ends facing right again. The six equal turns add up to one full rotation, 360°.',
      task: 'Divide the full rotation by the number of turns. Enter your answer, then edit the turning command and run it.',
      code: [side, turn, side],
      caption: 'The dashed ray shows where Tracy faced before the turn. The arrow shows where Tracy faces after it.',
      question: ['What do 50 and 60 control in your two commands?', ['50° of turn and 60 pixels of travel', '50 pixels of travel and 60° of turn', '50 sides and 60 repeats'], 1],
      hint: 'What number multiplied by 6 gives 360? Start with 36 ÷ 6, then multiply your answer by 10.',
      success: 'The second side now slants up at 60°. The forward distance is still 50 pixels.'
    },
    {
      tab: 'Draw by hand', title: 'Draw all six sides by hand', angle: 60, sides: 6,
      description: 'Each side follows the same two commands. Tracy moves 50 pixels and then turns left 60°.',
      task: 'Keep your first three lines. Finish the second turn, then add four more move-and-turn pairs. Run the full 12-line version.',
      code: byHand,
      note: 'The sixth forward command closes the shape. The sixth turn points Tracy right again.',
      question: ['How many times did you type the same move-and-turn pair?', ['2 times', '12 times', '6 times'], 2],
      hint: 'Count six forward commands and six left turns. The pairs should alternate.',
      success: 'Six move-and-turn pairs made a closed hexagon in 12 lines.'
    },
    {
      tab: 'Try five repeats', title: 'Replace the pairs with a loop', angle: 60, sides: 5,
      description: 'A for loop can repeat the two lines you typed six times. First try five repeats and watch what happens.',
      task: 'Select all the code in the editor. Type this three-line test, indent both commands under the loop, and run it.',
      code: loop(5),
      note: 'Press Tab or use four spaces at the start of each command inside the loop.',
      caption: 'The dashed segment shows the gap after five moves.',
      question: ['After five repeats, what is missing from the hexagon?', ['The last side back to the start', 'The first horizontal side', 'The top horizontal side'], 0],
      hint: 'Each repeat draws one side. The number inside range() tells Python how many repeats to run.',
      success: 'Five repeats draw five sides. Tracy needs one more move to reach the start.'
    },
    {
      tab: 'Close the hexagon', title: 'Close the gap', angle: 60, sides: 6,
      description: 'The two commands already draw one side and make one turn. The loop decides how many sides Tracy draws.',
      task: 'Change only the repeat count from 5 to 6, then run again.',
      code: loop(6),
      note: 'You drew the same hexagon with 3 lines instead of 12. Both versions make six moves and six turns.',
      question: ['To make every side 70 pixels, what would you change in the loop?', ['Change range(6) to range(70).', 'Change forward(50) to forward(70) once.', 'Change left(60) to left(70).'], 1],
      hint: 'Leave the 50-pixel move and the 60° turn inside the loop.',
      success: 'The sixth side closes the hexagon. Tracy is back at the start, facing right.'
    },
    {
      tab: 'Explore shapes', title: 'Try other turn angles',
      description: 'For a regular polygon, divide 360° by the number of sides to find Tracy’s turn.',
      task: 'Pick a shape, predict the turn, and reveal it. Try at least two shapes. Your hexagon code stays in the editor.',
      question: ['As the number of sides grows, what happens to each turn?', ['It gets larger.', 'It stays the same.', 'It gets smaller.'], 2],
      hint: 'Compare the triangle’s three turns with the octagon’s eight turns.',
      success: 'More sides share the same 360°, so each turn gets smaller.'
    },
    {
      tab: 'Finish', title: 'Check your final hexagon', angle: 60, sides: 6,
      description: 'Your final program should draw six 50-pixel sides with one loop and end where Tracy started.',
      task: 'Run your three-line hexagon program one last time. Then use your finished code in CodeHS exercise 2.4.6.',
      code: loop(6),
      question: ['Why does Tracy turn 60° for a hexagon?', ['Six equal turns add up to 360°.', 'Each side is 60 pixels long.', 'Tracy turns a full 360° after each side.'], 0],
      hint: 'Think about how many times Tracy turns and how many degrees make a full rotation.',
      success: 'Your hexagon is ready for CodeHS. Six 50-pixel sides, six 60° turns, one loop.'
    }
  ];

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
  let current = Number.isInteger(saved.current) && steps[saved.current] ? saved.current : 0;
  const previousRuns = Array.isArray(saved.done) ? saved.done : [];
  const attempted = new Set(Array.isArray(saved.attempted) ? saved.attempted : previousRuns);
  const done = new Set((Array.isArray(saved.answered) ? saved.answered : []).filter((index) => steps[index] && attempted.has(index)));
  let unlocked = Math.max(current, Number.isInteger(saved.unlocked) ? saved.unlocked : 0);
  let angleSolved = saved.angleSolved === true;
  const explored = new Set(Array.isArray(saved.explored) ? saved.explored : []);
  const polygons = [[3, 'Triangle'], [4, 'Square'], [5, 'Pentagon'], [8, 'Octagon']];
  let polygon = polygons[0];
  let editor;
  let marker;
  let pending;
  let requestNumber = 0;

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify({current, unlocked, attempted: [...attempted], answered: [...done], angleSolved, explored: [...explored]})); } catch {}
  }

  function feedback(message, kind = '') {
    $('feedback').className = `feedback ${kind}`;
    $('feedback').textContent = message;
  }

  const tabs = steps.map((step, index) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'step-tab';
    const status = document.createElement('span');
    status.className = 'step-status';
    status.setAttribute('aria-hidden', 'true');
    tab.append(status, step.tab);
    tab.addEventListener('click', () => go(index, false));
    $('steps').append(tab);
    return tab;
  });

  function updateNav() {
    tabs.forEach((tab, index) => {
      tab.firstChild.textContent = done.has(index) ? '✓' : String(index + 1).padStart(2, '0');
      tab.disabled = index > unlocked;
      tab.setAttribute('aria-current', index === current ? 'step' : 'false');
      tab.setAttribute('aria-label', `${index + 1}. ${steps[index].tab}${done.has(index) ? ', complete' : ''}`);
    });
    $('stepCount').textContent = `${done.size} / ${steps.length} done`;
    $('progress').value = done.size;
    $('prev').disabled = current === 0;
    $('next').hidden = current === steps.length - 1;
    $('next').disabled = !done.has(current);
    $('run').disabled = !editor || Boolean(pending);
    updateReturnLink();
  }

  function updateReturnLink() {
    const waiting = attempted.has(current) && !done.has(current);
    $('returnToGuide').href = waiting ? '#questionForm' : '#stepTitle';
    $('returnToGuide').textContent = waiting ? 'Answer the question ↑' : 'Back to step ↑';
  }

  function complete() {
    done.add(current);
    unlocked = Math.max(unlocked, Math.min(current + 1, steps.length - 1));
    save();
    updateNav();
    feedback(steps[current].success, 'good');
    drawDiagram(steps[current]);
  }

  function finishActivity() {
    attempted.add(current);
    save();
    renderQuestion();
    updateReturnLink();
    feedback(done.has(current) ? steps[current].success : 'Answer the question above to complete this step.', done.has(current) ? 'good' : '');
  }

  function pointsFor(angle, sides) {
    const points = [[0, 0]];
    for (let sideIndex = 0; sideIndex < sides; sideIndex += 1) {
      const heading = sideIndex * angle * Math.PI / 180;
      const [x, y] = points.at(-1);
      points.push([x + 50 * Math.cos(heading), y + 50 * Math.sin(heading)]);
    }
    return points;
  }

  function line(context, points, color, width, dashes = []) {
    context.beginPath();
    context.moveTo(...points[0]);
    points.slice(1).forEach((point) => context.lineTo(...point));
    context.strokeStyle = color;
    context.lineWidth = width;
    context.setLineDash(dashes);
    context.stroke();
    context.setLineDash([]);
  }

  function label(context, text, x, y, color = '#285655') {
    context.font = '700 21px system-ui, sans-serif';
    context.fillStyle = color;
    context.fillText(text, x, y);
  }

  function arrow(context, x, y, heading, size) {
    context.save();
    context.translate(x, y);
    context.rotate(-heading * Math.PI / 180);
    context.fillStyle = '#176b73';
    context.beginPath();
    context.moveTo(size, 0);
    context.lineTo(-size * .7, size * .55);
    context.lineTo(-size * .7, -size * .55);
    context.closePath();
    context.fill();
    context.restore();
  }

  function drawGoal() {
    const context = $('goal').getContext('2d');
    context.clearRect(0, 0, 400, 400);
    if ($('grid').checked) {
      for (let tick = 50; tick < 400; tick += 50) {
        const color = tick === 200 ? '#a5b9b5' : '#e1eae5';
        line(context, [[tick, 0], [tick, 400]], color, 1);
        line(context, [[0, tick], [400, tick]], color, 1);
      }
    }
    const points = pointsFor(60, 6).map(([x, y]) => [200 + x, 200 - y]);
    line(context, points, '#253239', 3);
    arrow(context, 200, 200, 0, 8);
  }

  function drawDiagram(step) {
    const canvas = $('drawing');
    const visible = Boolean(step.caption) && (current !== 1 || angleSolved) &&
      (![0, 3].includes(current) || done.has(current));
    $('diagram').hidden = !visible;
    if (!visible) return;
    $('diagramCaption').textContent = step.caption;
    canvas.setAttribute('aria-label', step.caption);
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (step.sides === 2) {
      const start = [145, 178];
      const corner = [255, 178];
      const radians = step.angle * Math.PI / 180;
      const tip = [corner[0] + 110 * Math.cos(radians), corner[1] - 110 * Math.sin(radians)];
      line(context, [corner, [395, 178]], '#819694', 2, [7, 6]);
      line(context, [start, corner], '#253239', 4);
      line(context, [corner, tip], '#176b73', 4);
      arrow(context, ...tip, step.angle, 9);
      context.beginPath();
      context.arc(...corner, 48, -radians, 0);
      context.strokeStyle = '#ad632f';
      context.lineWidth = 3;
      context.stroke();
      label(context, `${step.angle}°`, 310, 149, '#9a4f24');
    } else {
      const points = pointsFor(60, 6).map(([x, y]) => [204 + x * 1.8, 189 - y * 1.8]);
      line(context, points.slice(0, 6), '#176b73', 4);
      line(context, points.slice(5), '#ad632f', 3, [7, 6]);
      arrow(context, ...points[5], 300, 9);
      label(context, 'Start', 178, 216);
    }
  }

  const shapeButtons = polygons.map((shape) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn';
    button.textContent = shape[1];
    button.addEventListener('click', () => { polygon = shape; drawShape(); });
    $('shapeButtons').append(button);
    return button;
  });

  function drawShape() {
    const [sides, name] = polygon;
    const angle = 360 / sides;
    const revealed = explored.has(sides);
    shapeButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(polygons[index] === polygon)));
    const canvas = $('shapeDrawing');
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    const points = pointsFor(angle, sides);
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    const width = Math.max(...xs) - Math.min(...xs);
    const height = Math.max(...ys) - Math.min(...ys);
    const scale = Math.min(165 / width, 165 / height);
    const left = (canvas.width - width * scale) / 2 - Math.min(...xs) * scale;
    const bottom = (canvas.height + height * scale) / 2 + Math.min(...ys) * scale;
    const path = points.map(([x, y]) => [left + x * scale, bottom - y * scale]);
    line(context, path, '#176b73', 4);
    arrow(context, ...path[0], 0, 9);
    $('shapeCaption').textContent = `${name} · ${sides} equal sides`;
    canvas.setAttribute('aria-label', $('shapeCaption').textContent);
    $('shapeMath').textContent = revealed ? `360° ÷ ${sides} = ${angle}° per turn` : `360° ÷ ${sides} = ?`;
    $('revealShape').disabled = revealed;
  }

  function normalize(line) {
    const source = line.split('#')[0].trimEnd();
    const indent = source.match(/^\s*/)[0];
    return indent.replace(/\t/g, '    ') + source.trim().replace(/\s+/g, '');
  }

  function guideLine(line) {
    return normalize(line)
      .replace(/^for[A-Za-z_]\w*inrange\(/, 'foriinrange(')
      .replace(/^(\s*)left\(360\/6\)$/, '$1left(60)');
  }

  function updateHighlight() {
    const code = steps[current].code;
    if (marker && editor) editor.removeLineClass(marker, 'background', 'hexagon-next-line');
    marker = null;
    if (!code || (current === 1 && !angleSolved)) {
      $('editorGuide').textContent = current === 1 ? 'Calculate the turn angle to see the next edit.' : 'Explore the shapes without editing your program.';
      return;
    }
    const rows = editor ? editor.getValue().split('\n') : [];
    const nextLine = code.findIndex((line, index) => guideLine(line) !== guideLine(rows[index] || ''));
    [...$('codeSample').children].forEach((row, index) => row.classList.toggle('next-line', index === nextLine));
    $('codeProgress').textContent = nextLine < 0 ? 'Ready to run' : `Next · line ${nextLine + 1}`;
    $('editorGuide').textContent = nextLine < 0 ? 'Run your program and compare the drawing.' : `Line ${nextLine + 1} · ${code[nextLine].trim()}`;
    if (nextLine >= 0 && editor && nextLine < editor.lineCount()) {
      marker = editor.addLineClass(nextLine, 'background', 'hexagon-next-line');
    }
    if (nextLine >= 0) {
      const sample = $('codeSample');
      const row = sample.children[nextLine];
      const rowTop = row.offsetTop;
      if (rowTop < sample.scrollTop || rowTop + row.offsetHeight > sample.scrollTop + sample.clientHeight) {
        sample.scrollTop = Math.max(0, rowTop - 45);
      }
    }
  }

  function displayCode() {
    const step = steps[current];
    const showCode = Boolean(step.code) && (current !== 1 || angleSolved);
    $('codeHead').hidden = !showCode;
    $('codeSample').hidden = !showCode;
    $('workspaceLink').hidden = !showCode;
    $('codeNote').hidden = !step.note;
    $('codeNote').textContent = step.note || '';
    $('codeTitle').textContent = current === 2 ? 'Keep typing the pattern' : current === 4 ? 'Change one number' : 'What to type';
    const rows = showCode ? step.code.map((text, index) => {
      const row = document.createElement('code');
      row.className = 'code-line';
      const number = document.createElement('span');
      number.className = 'line-number';
      number.setAttribute('aria-hidden', 'true');
      number.textContent = index + 1;
      row.append(number, text);
      return row;
    }) : [];
    $('codeSample').replaceChildren(...rows);
    $('codeSample').scrollTop = 0;
    updateHighlight();
  }

  function renderQuestion() {
    $('questionForm').hidden = !attempted.has(current);
    if (!attempted.has(current)) return;
    const [prompt, choices, correct] = steps[current].question;
    $('question').textContent = prompt;
    $('questionFields').disabled = done.has(current);
    $('questionChoices').replaceChildren(...choices.map((choice, index) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'choice';
      input.value = index;
      input.required = true;
      input.checked = done.has(current) && index === correct;
      label.append(input, choice);
      return label;
    }));
  }

  function render() {
  guideCheck?.refresh();
    const step = steps[current];
    $('stepTitle').textContent = step.title;
    $('description').textContent = step.description;
    $('task').textContent = step.task;
    $('angleForm').hidden = current !== 1 || angleSolved;
    $('shapeLab').hidden = current !== 5;
    $('hint').textContent = step.hint;
    $('help').open = false;
    document.querySelector('.lesson').scrollTop = 0;
    feedback(done.has(current) ? step.success : '', done.has(current) ? 'good' : '');
    displayCode();
    renderQuestion();
    drawDiagram(step);
    if (current === 5) drawShape();
    updateNav();
  }

  function go(index, focusTitle = true) {
    if (!steps[index] || index === current || index > unlocked) return;
    current = index;
    save();
    render();
    if (focusTitle) {
      const title = $('stepTitle');
      title.tabIndex = -1;
      title.focus();
    }
  }

  function compareRun(data) {
    const step = steps[current];
    if (!step.code || (editor && data.code !== editor.getValue())) return;
    if (!data.run?.ok) {
      feedback('Check the error in the Turtle workspace, then run again.', 'bad');
      return;
    }
    if (current === 1 && !angleSolved) {
      feedback('Enter your answer to 360 ÷ 6 in the lesson first.', 'bad');
      return;
    }
    const calls = (data.runtime?.calls || []).filter(({name}) => name !== 'speed');
    const sourceLines = data.code.split('\n').map((row) => row.split('#')[0].trimEnd()).filter(Boolean);
    const source = sourceLines.map(normalize);
    const usesLoop = sourceLines.some((row) => /^\s*(for|while)\b/.test(row));
    if (current < 3 && usesLoop) {
      feedback('Type out each move and turn for this step. You’ll add the loop next.', 'bad');
      return;
    }
    if (current >= 3 && !(
      source.length === 3 && /^for[A-Za-z_]\w*inrange\(.+\):$/.test(source[0]) &&
      /^ +forward\(.+\)$/.test(source[1]) && /^ +left\(.+\)$/.test(source[2])
    )) {
      feedback('Use one for loop with both drawing commands indented underneath. Remove any leftover lines from the long version.', 'bad');
      return;
    }
    const moves = calls.filter(({name}) => name === 'forward');
    const turns = calls.filter(({name}) => name === 'left');
    const wantedTurns = step.sides - (current < 2 ? 1 : 0);
    const pattern = calls.length === step.sides + wantedTurns &&
      calls.every(({name, num}, index) => index % 2 === 0 ? name === 'forward' && num === 50 : name === 'left' && num === step.angle);
    if (current >= 3 && current !== 3 && moves.length === 5) {
      feedback('Five moves leave one side open. Set the repeat count to six.', 'bad');
    } else if (moves.some(({num}) => num !== 50)) {
      feedback('Use forward(50) for each side. That number measures pixels.', 'bad');
    } else if (turns.some(({num}) => num !== step.angle)) {
      feedback(current === 0 ? 'Use the 90° turn for this test and watch which way Tracy faces.' : 'Check the turn angle. Six equal turns need to add up to 360°.', 'bad');
    } else if (!pattern) {
      feedback(current < 2 ? 'Run two forward moves with one left turn between them.' : `Draw ${step.sides} sides, with one left turn right after each move.`, 'bad');
    } else {
      finishActivity();
    }
  }

  function connectEditor() {
    const doc = $('frame').contentDocument;
    const instance = doc?.querySelector('.CodeMirror')?.CodeMirror;
    if (!instance) return false;
    if (editor === instance) return true;
    editor = instance;
    marker = null;
    editor.setOption('firstLineNumber', 1);
    editor.on('change', updateHighlight);
    const style = doc.createElement('style');
    style.textContent = '.hexagon-next-line{background:#ffd35d26!important;box-shadow:inset 3px 0 #ffd35d}';
    doc.head.append(style);
    updateHighlight();
    updateNav();
    return true;
  }

  $('frame').addEventListener('load', () => {
    if (connectEditor()) return;
    const timer = setInterval(() => { if (connectEditor()) clearInterval(timer); }, 120);
    setTimeout(() => clearInterval(timer), 10000);
  });

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (event.origin !== location.origin || event.source !== $('frame').contentWindow || data?.lesson !== lessonId) return;
    if (data.type === 'pythoncourse-check-result' && data.requestId === pending?.id) {
      const checkedStep = pending.step;
      finishRequest();
      if (checkedStep === current) compareRun(data);
    } else if (data.type === 'pythoncourse-run-complete' && !pending) {
      compareRun(data);
    }
  });

  function finishRequest() {
    clearTimeout(pending?.timer);
    pending = null;
    updateNav();
  }

  $('run').addEventListener('click', () => {
    if (!editor || pending) return;
    const id = String(++requestNumber);
    const timer = setTimeout(() => {
      const checkedStep = pending.step;
      finishRequest();
      if (checkedStep === current) feedback('The check took too long. Try Run in the Turtle workspace.', 'bad');
    }, 12000);
    pending = {id, step: current, timer};
    $('frame').contentWindow.postMessage({type: 'pythoncourse-check-request', requestId: id}, location.origin);
    if (steps[current].code) feedback('Running your Python code…');
    updateNav();
  });

  $('angleForm').addEventListener('submit', (event) => {
    event.preventDefault();
    if ($('angleInput').valueAsNumber !== 60) {
      feedback('Multiply your guess by 6. Does the total equal 360°?', 'bad');
      return;
    }
    angleSolved = true;
    save();
    render();
    feedback('360° ÷ 6 = 60°. Change line 2 to left(60), then run again.', 'good');
    $('codeHead').tabIndex = -1;
    $('codeHead').focus();
  });

  $('questionForm').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!attempted.has(current) || done.has(current)) return;
    const selected = new FormData(event.currentTarget).get('choice');
    if (selected === null || Number(selected) !== steps[current].question[2]) {
      feedback('Look at your drawing or commands, then try another answer.', 'bad');
      return;
    }
    $('questionFields').disabled = true;
    complete();
  });

  $('revealShape').addEventListener('click', () => {
    explored.add(polygon[0]);
    drawShape();
    save();
    if (explored.size >= 2) finishActivity();
    else feedback('Pick another shape and try its turn angle.');
  });
  $('grid').addEventListener('change', drawGoal);
  $('prev').addEventListener('click', () => go(current - 1));
  $('next').addEventListener('click', () => go(current + 1));
  $('frame').src = `/turtle/?embed=course&ui=letters-compact-v1&lesson=${lessonId}&code=`;
  drawGoal();
  render();

  var guideCheck = window.TurtleGuideCheck?.install($("frame"), final => final ? loop(6) : steps[current].code);
})();
