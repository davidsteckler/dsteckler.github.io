'use strict';

const byId = id => document.getElementById(id);
const activity = byId('activity');
const jump = byId('jump');
const weights = [128, 64, 32, 16, 8, 4, 2, 1];
const binary = number => number.toString(2).padStart(8, '0');
const readLanguage = () => new URLSearchParams(location.search).get('lang') === 'es' ? 'es' : 'en';
let language = readLanguage();
const t = (en, es) => language === 'es' ? es : en;
const format = value => new Intl.NumberFormat(t('en-US', 'es-US')).format(value);
const motion = matchMedia('(prefers-reduced-motion: no-preference)');

function add(parent, tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function reveal(element, delay = 0) {
  if (!motion.matches) return;
  element.animate([
    {opacity:.35, transform:'translateY(7px) scale(.96)'},
    {opacity:1, transform:'none'}
  ], {duration:240, delay, easing:'cubic-bezier(.2,.75,.3,1)'});
}

function digits(parent, value) {
  const row = add(parent, 'span', undefined, 'digit-strip');
  row.setAttribute('role', 'img');
  row.setAttribute('aria-label', [...value].join(' '));
  for (const digit of value) {
    const cell = add(row, 'span', digit);
    if (digit === '1') cell.className = 'one';
  }
  return row;
}

function button(parent, text, action, className) {
  const element = add(parent, 'button', text, className);
  element.type = 'button';
  element.addEventListener('click', action);
  return element;
}

function tabs(parent, labels, onChange) {
  const row = add(parent, 'div', undefined, 'button-row');
  const buttons = labels.map((label, index) => button(row, label, () => select(index)));
  function select(index) {
    buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
    onChange(index);
  }
  return select;
}

function slider(parent, label, min, max, initial, update) {
  const wrapper = add(parent, 'label', label);
  const input = add(wrapper, 'input');
  Object.assign(input, {type:'range', min, max, value:initial});
  input.addEventListener('input', () => update(input.valueAsNumber));
  update(initial);
}

function checkInput(parent, label, expected) {
  const form = add(parent, 'form', undefined, 'code-row');
  const wrapper = add(form, 'label', label);
  const input = add(wrapper, 'input');
  input.type = 'text';
  input.autocomplete = 'off';
  input.spellcheck = false;
  const check = add(form, 'button', t('Check', 'Comprobar'));
  check.type = 'submit';
  const feedback = add(parent, 'output');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value.trim();
    const correct = value === expected;
    feedback.textContent = !value ? t('Enter an answer first.', 'Primero escribe una respuesta.') :
      correct ? t('Correct!', '¡Correcto!') : t('Try again, or open Show answer.', 'Inténtalo de nuevo o abre Mostrar respuesta.');
  });
  input.addEventListener('input', () => { feedback.textContent = ''; });
}

function representation() {
  const select = tabs(activity, [t('Number', 'Número'), t('ASCII text', 'Texto ASCII'), t('Red channel', 'Canal rojo')], index => {
    result.replaceChildren();
    if (index === 0) {
      add(result, 'strong', '65', 'interpret-value');
      add(result, 'span', t(' as a number.', ' como número.'));
    }
    if (index === 1) {
      add(result, 'strong', 'A', 'interpret-value');
      add(result, 'span', t(' as an ASCII character.', ' como carácter ASCII.'));
    }
    if (index === 2) {
      const swatch = add(result, 'span', undefined, 'pixel');
      swatch.style.backgroundColor = 'rgb(65, 0, 0)';
      swatch.setAttribute('aria-hidden', 'true');
      add(result, 'span', t('Red = 65 · Green = 0 · Blue = 0', 'Rojo = 65 · Verde = 0 · Azul = 0'));
    }
    reveal(result);
  });
  const stage = add(activity, 'div', undefined, 'interpret-stage');
  digits(stage, '01000001');
  const arrow = add(stage, 'span', '→', 'flow-arrow');
  arrow.setAttribute('aria-hidden', 'true');
  const result = add(stage, 'output', undefined, 'interpret-result');
  select(0);
}

function unary() {
  const tokens = add(activity, 'div', undefined, 'tokens');
  tokens.setAttribute('aria-hidden', 'true');
  const result = add(activity, 'output', undefined, 'number-line');
  const marks = Array.from({length:15}, () => add(tokens, 'span', '┃', 'token'));
  slider(activity, t('Number of marks', 'Cantidad de marcas'), 0, 15, 5, count => {
    marks.forEach((mark, index) => {
      const active = index < count;
      if (active && mark.dataset.active !== 'true') reveal(mark, Math.min(index, 10) * 12);
      mark.dataset.active = String(active);
    });
    result.textContent = t(count + ' marks = ' + count, count + ' marcas = ' + count);
    reveal(result);
  });
}

function board(parent, places, initial, onChange) {
  const row = add(parent, 'div', undefined, 'bulbs');
  row.style.setProperty('--count', places.length);
  let bits = [...initial];
  const switches = places.map((weight, index) => {
    const cell = add(row, 'div', undefined, 'bulb-cell');
    if (places.length > 1) add(cell, 'span', weight);
    return button(cell, '', () => {
      bits[index] = bits[index] === '1' ? '0' : '1';
      update();
    }, 'bulb');
  });
  function update() {
    switches.forEach((item, index) => {
      const active = bits[index] === '1';
      if (item.textContent && item.textContent !== bits[index]) reveal(item);
      item.textContent = bits[index];
      item.setAttribute('aria-pressed', String(active));
      item.parentElement.dataset.on = String(active);
      item.setAttribute('aria-label', places.length === 1 ? t('Bit switch', 'Interruptor de bit') :
        t('Bit worth ' + places[index], 'Bit con valor ' + places[index]));
    });
    const activePlaces = places.filter((_, index) => bits[index] === '1');
    onChange(bits.join(''), activePlaces.reduce((a, b) => a + b, 0), activePlaces);
  }
  update();
  return number => {
    bits = [...number.toString(2).padStart(places.length, '0')];
    update();
  };
}

function numberBoard({initial = 0, target, game = false, full = false, walkthrough = []} = {}) {
  const gameTitle = game ? add(activity, 'h3') : null;
  const holder = add(activity, 'div');
  const result = add(activity, 'output', undefined, 'equation board-result');
  const pattern = add(result, 'code', undefined, 'bit-pattern');
  add(result, 'span', ' → ', 'flow-arrow');
  const sum = add(result, 'span', undefined, 'active-sum');
  const totalValue = add(result, 'strong', undefined, 'number-total');
  const feedback = add(result, 'span', undefined, 'match-status');
  function setTitle() {
    if (gameTitle) gameTitle.textContent = t('Build the target ' + target, 'Forma el número ' + target);
  }
  const places = full ? weights : weights.slice(-4);
  const setNumber = board(holder, places, initial.toString(2).padStart(places.length, '0'), (bits, total, values) => {
    const previous = [...sum.querySelectorAll('b')].map(chip => Number(chip.textContent));
    pattern.textContent = bits;
    sum.replaceChildren();
    values.forEach((value, index) => {
      if (index > 0) add(sum, 'span', ' + ');
      const chip = add(sum, 'b', value, 'value-chip');
      if (!previous.includes(value)) reveal(chip);
    });
    if (values.length) add(sum, 'span', ' = ');
    if (totalValue.textContent !== String(total)) reveal(totalValue);
    totalValue.textContent = total;
    const message = total === target ? t('  ✓ Target matched!', '  ✓ ¡Número correcto!') : '';
    if (message && !feedback.textContent) reveal(feedback);
    feedback.textContent = message;
  });
  setTitle();
  const controls = add(activity, 'div', undefined, 'button-row');
  let step = 0;
  const nextStep = walkthrough.length ? button(controls, t('Show next step', 'Ver el siguiente paso'), () => {
    step = step === walkthrough.length ? 1 : step + 1;
    setNumber(walkthrough.slice(0, step).reduce((total, value) => total + value, 0));
    nextStep.textContent = step === walkthrough.length ? t('Replay steps', 'Repetir los pasos') : t('Show next step', 'Ver el siguiente paso');
  }) : null;
  button(controls, t('Clear bulbs', 'Apagar bombillas'), () => {
    step = 0;
    if (nextStep) nextStep.textContent = t('Show next step', 'Ver el siguiente paso');
    setNumber(0);
  });
  if (game) button(controls, t('New target', 'Nuevo número'), () => {
    const pick = 1 + Math.floor(Math.random() * 254);
    target = pick >= target ? pick + 1 : pick;
    setTitle();
    setNumber(0);
  });
}

function bit() {
  const result = add(activity, 'output', undefined, 'equation');
  const holder = add(activity, 'div');
  activity.insertBefore(holder, result);
  board(holder, [1], '0', (_, value) => {
    result.textContent = value ? t('ON → 1', 'ENCENDIDO → 1') : t('OFF → 0', 'APAGADO → 0');
    reveal(result);
  });
}

function byte() {
  const result = add(activity, 'output');
  const holder = add(activity, 'div');
  holder.className = 'byte-bracket';
  activity.insertBefore(holder, result);
  board(holder, weights, '00000000', (bits, total) => {
    result.textContent = bits + t(' · 8 bits grouped as 1 byte · value ', ' · 8 bits agrupados en 1 byte · valor ') + total;
    reveal(result);
  });
}

function decimal() {
  const row = add(activity, 'div', undefined, 'places');
  const places = [100, 10, 1];
  const cards = places.map((place, index) => {
    const card = add(row, 'div', undefined, 'place-card');
    const label = add(card, 'label', String(place));
    const menu = add(label, 'select');
    for (let digit = 0; digit <= 9; digit++) menu.add(new Option(digit, digit));
    menu.value = index + 1;
    menu.addEventListener('change', update);
    const tiles = add(card, 'div', undefined, 'place-tiles');
    tiles.setAttribute('aria-hidden', 'true');
    const blocks = Array.from({length:9}, () => add(tiles, 'span', undefined, 'block-' + place));
    const product = add(card, 'p', undefined, 'place-product');
    return {menu, blocks, product};
  });
  const result = add(activity, 'output', undefined, 'equation');
  function update() {
    const values = cards.map(({menu, blocks, product}, index) => {
      const count = Number(menu.value);
      const value = places[index] * count;
      blocks.forEach((block, i) => {
        if (i < count && block.hidden) {
          block.hidden = false;
          reveal(block, i * 14);
        } else block.hidden = i >= count;
      });
      product.textContent = count + ' × ' + places[index] + ' = ' + value;
      return value;
    });
    result.textContent = values.join(' + ') + ' = ' + values.reduce((a, b) => a + b, 0);
    reveal(result);
  }
  update();
}

function lights(pattern) {
  const row = add(activity, 'div', undefined, 'bulbs');
  row.style.setProperty('--count', pattern.length);
  const shown = Array(pattern.length).fill('·');
  const result = add(activity, 'output', shown.join(''), 'equation');
  activity.insertBefore(row, result);
  [...pattern].forEach((digit, index) => {
    const cell = add(row, 'div', undefined, 'bulb-cell');
    const item = button(cell, '?', () => {
      if (shown[index] === digit) return;
      item.textContent = digit;
      shown[index] = digit;
      result.textContent = shown.join('');
      reveal(item);
      reveal(result);
      item.setAttribute('aria-expanded', 'true');
    }, 'bulb');
    item.dataset.on = String(digit === '1');
    item.setAttribute('aria-label', t('Reveal bulb ' + (index + 1) + (digit === '1' ? ', on' : ', off'),
      'Revelar bombilla ' + (index + 1) + (digit === '1' ? ', encendida' : ', apagada')));
    item.setAttribute('aria-expanded', 'false');
    item.setAttribute('aria-controls', 'light-code');
    add(cell, 'span', index + 1);
  });
  result.id = 'light-code';
}

function units() {
  const names = ['byte', 'KB', 'MB', 'GB', 'TB'];
  const binaryNames = ['byte', 'KiB', 'MiB', 'GiB', 'TiB'];
  let unit = 1;
  let base = 1024;
  const selectUnit = tabs(activity, names, index => {unit = index; update();});
  add(activity, 'h3', t('How the units are counted', 'Cómo se cuentan las unidades'));
  const selectBase = tabs(activity, [t('Slides · ×1,024', 'Diapositivas · ×1,024'), t('Decimal · ×1,000', 'Decimal · ×1,000')], index => {
    base = index ? 1000 : 1024;
    update();
  });
  const ladder = add(activity, 'div', undefined, 'unit-ladder');
  const tiles = names.map(() => add(ladder, 'span', undefined, 'unit-tile'));
  const result = add(activity, 'output', undefined, 'equation');
  function update() {
    const labels = base === 1024 ? binaryNames : names;
    tiles.forEach((tile, index) => {
      const reached = index <= unit;
      const label = labels[index];
      if (reached && (tile.dataset.reached !== 'true' || !tile.textContent.endsWith(label))) reveal(tile, index * 36);
      tile.dataset.reached = String(reached);
      tile.replaceChildren();
      if (index) add(tile, 'small', '×' + format(base));
      add(tile, 'strong', label);
    });
    result.textContent = '1 ' + labels[unit] + ' = ' + format(base ** unit) + ' bytes';
    reveal(result);
  }
  selectUnit(1);
  selectBase(0);
}

function ascii(capitalOnly = false) {
  const controls = add(activity, 'div', undefined, 'code-row ascii-controls');
  const label = add(controls, 'label', t('Character', 'Carácter'));
  const input = add(label, 'input');
  Object.assign(input, {type:'text', value:capitalOnly ? '' : 'A', maxLength:1, placeholder:'A'});
  input.autocomplete = 'off';
  input.autocapitalize = 'off';
  const presets = add(controls, 'div', undefined, 'button-row');
  for (const character of capitalOnly ? ['A', 'a'] : ['A', 'a', '7', '!']) {
    button(presets, character, () => {
      input.value = character;
      update();
    });
  }
  const result = add(activity, 'output', undefined, 'ascii-pair');
  function update() {
    const char = input.value;
    const code = char.charCodeAt(0);
    result.replaceChildren();
    if (!char || code < 32 || code > 126) {
      result.textContent = t('Enter one printable ASCII character, such as A, a, 7, or !.',
        'Escribe un carácter ASCII imprimible, como A, a, 7 o !.');
      return;
    }
    const glyph = add(result, 'span', char === ' ' ? t('Space', 'Espacio') : char, 'ascii-glyph');
    const decimalCode = add(result, 'span', 'Decimal ' + code, 'ascii-decimal');
    const bits = digits(result, binary(code));
    [glyph, decimalCode, bits].forEach((part, index) => reveal(part, index * 55));
  }
  input.addEventListener('input', update);
  update();
}

function message() {
  const row = add(activity, 'div', undefined, 'decode-row');
  const decoded = [undefined, undefined, undefined];
  const result = add(activity, 'output', '· · ·', 'equation');
  ['01001000', '01001001', '00100001'].forEach((bits, index) => {
    const code = parseInt(bits, 2);
    const card = add(row, 'div', undefined, 'decode-card');
    const action = button(card, bits, () => {
      if (decoded[index]) return;
      decoded[index] = String.fromCharCode(code);
      decimalCode.textContent = code;
      letter.textContent = decoded[index];
      letter.dataset.decoded = 'true';
      reveal(decimalCode);
      reveal(letter, 65);
      result.textContent = Array.from(decoded, char => char || '·').join('');
      reveal(result);
    });
    action.setAttribute('aria-label', bits);
    const decimalCode = add(card, 'span', '—', 'decode-decimal');
    const letter = add(card, 'span', '·', 'decode-letter');
  });
  checkInput(activity, t('Decoded message', 'Mensaje decodificado'), 'HI!');
}

function symbols() {
  const grid = add(activity, 'div', undefined, 'symbol-grid');
  grid.setAttribute('aria-hidden', 'true');
  const cells = Array.from({length:151}, () => add(grid, 'span'));
  const result = add(activity, 'output', undefined, 'equation');
  slider(activity, t('Highest number in the set', 'Número más grande del conjunto'), 9, 150, 25, max => {
    cells.forEach((cell, index) => {cell.dataset.used = String(index <= max);});
    result.textContent = t('0–' + max + ' needs ' + (max + 1) + ' different symbols under that rule.',
      'Del 0 al ' + max + ' se necesitan ' + (max + 1) + ' símbolos distintos con esa regla.');
  });
}

function countBytes() {
  const groups = add(activity, 'div', undefined, 'byte-grid');
  groups.setAttribute('aria-hidden', 'true');
  const result = add(activity, 'output', undefined, 'equation');
  slider(activity, t('Number of bytes', 'Cantidad de bytes'), 1, 8, 1, count => {
    while (groups.childElementCount > count) groups.lastElementChild.remove();
    while (groups.childElementCount < count) {
      const group = add(groups, 'div', undefined, 'byte-packet');
      digits(group, '00000000');
      reveal(group, (groups.childElementCount - 1) * 23);
    }
    result.textContent = count + ' × 8 = ' + count * 8 + ' bits';
    reveal(result);
  });
}

function orderBytes() {
  const order = ['byte', 'KB', 'MB', 'GB', 'TB'];
  const list = ['GB', 'byte', 'TB', 'KB', 'MB'];
  const chosen = [];
  const row = add(activity, 'div', undefined, 'button-row');
  const slots = add(activity, 'div', undefined, 'order-slots');
  slots.setAttribute('aria-hidden', 'true');
  const positions = order.map(() => add(slots, 'span', '·'));
  const result = add(activity, 'output', undefined, 'bytes-order');
  const choices = list.map(unit => button(row, unit, () => {
    chosen.push(unit);
    update();
  }));
  button(activity, t('Clear order', 'Borrar orden'), () => {chosen.length = 0; update();});
  function update() {
    choices.forEach((item, i) => {item.disabled = chosen.includes(list[i]);});
    positions.forEach((position, index) => {
      const filled = index < chosen.length;
      if (filled && position.textContent !== chosen[index]) reveal(position);
      position.textContent = chosen[index] || '·';
      position.dataset.filled = String(filled);
    });
    const ordered = chosen.every((unit, index) => unit === order[index]);
    result.textContent = chosen.length ? chosen.join(' → ') : t('Start with the smallest unit.', 'Comienza por la unidad más pequeña.');
    if (chosen.length === order.length) {
      result.textContent += ordered ? t(' · Correct!', ' · ¡Correcto!') : t(' · Check the order and try again.', ' · Revisa el orden e inténtalo de nuevo.');
    }
  }
  update();
}

function transistor() {
  let on = false;
  const toggle = button(activity, '', () => {
    on = !on;
    update();
  });
  const circuit = add(activity, 'div', undefined, 'circuit');
  circuit.setAttribute('aria-hidden', 'true');
  add(circuit, 'span', '+', 'power-source');
  const wire = add(circuit, 'span', undefined, 'wire');
  add(wire, 'span', undefined, 'switch-blade');
  add(wire, 'span', undefined, 'current-pulse');
  const lamp = add(circuit, 'span', '', 'circuit-lamp');
  const result = add(activity, 'output', undefined, 'equation');
  function update() {
    toggle.textContent = on ? t('Turn signal off', 'Apagar la señal') : t('Turn signal on', 'Encender la señal');
    circuit.dataset.on = String(on);
    lamp.textContent = on ? '1' : '0';
    result.textContent = on ? t('Signal on → switch conducts → 1', 'Señal encendida → el interruptor conduce → 1') :
      t('Signal off → switch blocks current → 0', 'Señal apagada → el interruptor bloquea la corriente → 0');
    reveal(result);
  }
  update();
}

const worksheet = [
  {
    topic:['Representation', 'Representación'],
    prompt:['What is the problem of representation in computer science?', '¿Cuál es el problema de la representación en informática?'],
    instruction:['Read the same eight bits in three different ways.', 'Lee los mismos ocho bits de tres maneras distintas.'],
    answer:['Computers need a way to encode information as bits and rules for interpreting those bits. For example, 01000001 can be the number 65, the letter A in ASCII, or the amount of red in a pixel.',
      'Las computadoras necesitan una forma de codificar información con bits y reglas para interpretarlos. Por ejemplo, 01000001 puede ser el número 65, la letra A en ASCII o la cantidad de rojo de un píxel.'],
    render:representation
  },
  {
    topic:['Unary', 'Unario'],
    prompt:['What is unary?', '¿Qué es el sistema unario?'],
    instruction:['Move the slider to 15. How many marks do you need?', 'Mueve el control hasta 15. ¿Cuántas marcas necesitas?'],
    answer:['Unary represents a quantity by repeating one symbol once for each item. To write 15, make 15 marks.',
      'El sistema unario representa una cantidad repitiendo un símbolo por cada elemento. Para escribir 15, haz 15 marcas.'],
    render:unary
  },
  {
    topic:['Binary', 'Binario'],
    prompt:['What is binary?', '¿Qué es el sistema binario?'],
    instruction:['Switch on 8 and 2. Watch which digits change and which values get added.', 'Enciende el 8 y el 2. Observa qué dígitos cambian y qué valores se suman.'],
    answer:['Binary is base 2. It uses the digits 0 and 1, and each place is worth twice the place to its right. Here, 1010 means 8 + 2 = 10.',
      'El sistema binario es de base 2. Usa los dígitos 0 y 1, y cada posición vale el doble de la que está a su derecha. Aquí, 1010 significa 8 + 2 = 10.'],
    render:() => numberBoard()
  },
  {
    topic:['Bit', 'Bit'],
    prompt:['What is a bit?', '¿Qué es un bit?'],
    instruction:['Flip one switch and watch the digit change.', 'Pulsa el interruptor y observa cómo cambia el dígito.'],
    answer:['A bit is one binary digit. It has two possible values, 0 and 1.', 'Un bit es un dígito binario. Tiene dos valores posibles, 0 y 1.'],
    render:bit
  },
  {
    topic:['Byte', 'Byte'],
    prompt:['What is a byte?', '¿Qué es un byte?'],
    instruction:['Change some bits. Count the positions in the group after you do.', 'Cambia algunos bits. Después, cuenta las posiciones del grupo.'],
    answer:['A byte is a group of 8 bits. Changing the bits changes the pattern. It still has 8 positions.',
      'Un byte es un grupo de 8 bits. Cambiar los bits cambia el patrón. El grupo sigue teniendo 8 posiciones.'],
    render:byte
  },
  {
    topic:['Decimal', 'Decimal'],
    prompt:['What is the decimal number system?', '¿Qué es el sistema numérico decimal?'],
    instruction:['Start with 123 from the slides. Change a digit to see what its place is worth.', 'Empieza con el 123 de las diapositivas. Cambia un dígito para ver cuánto vale su posición.'],
    answer:['Decimal is base 10 and uses the digits 0 through 9. Each place is worth ten times the place to its right. In 123, the digits mean 100 + 20 + 3.',
      'El sistema decimal es de base 10 y usa los dígitos del 0 al 9. Cada posición vale diez veces la de su derecha. En 123, los dígitos significan 100 + 20 + 3.'],
    render:decimal
  },
  ...['01000001', '01010101'].map((pattern, index) => ({
    topic:['Bulb sequence ' + (index + 1), 'Secuencia de luces ' + (index + 1)],
    prompt:['What binary code does this sequence of lights represent?', '¿Qué código binario representa esta secuencia de luces?'],
    instruction:['Read from left to right. Click a bulb to reveal its digit.', 'Lee de izquierda a derecha. Pulsa una bombilla para revelar su dígito.'],
    answer:[pattern + '. Each lit bulb is 1 and each unlit bulb is 0. Keep the leading 0.',
      pattern + '. Una bombilla encendida es 1 y una apagada es 0. Conserva el 0 inicial.'],
    render:() => lights(pattern)
  })),
  {
    topic:['KB, GB, and TB', 'KB, GB y TB'],
    prompt:['What is a kilobyte? A gigabyte? A terabyte?', '¿Qué es un kilobyte? ¿Un gigabyte? ¿Un terabyte?'],
    instruction:['Choose a unit. Compare the ×1,024 pattern in the slides with the ×1,000 decimal units.', 'Elige una unidad. Compara el patrón de ×1,024 de las diapositivas con las unidades decimales de ×1,000.'],
    answer:['They measure amounts of data in bytes. In the slides’ ×1,024 model, the exact binary units are 1 KiB = 1,024 bytes, 1 GiB = 1,073,741,824 bytes, and 1 TiB = 1,099,511,627,776 bytes. In decimal units, 1 KB = 1,000 bytes, 1 GB = 1 billion bytes, and 1 TB = 1 trillion bytes.',
      'Miden cantidades de datos en bytes. En el modelo de ×1,024 de las diapositivas, las unidades binarias exactas son 1 KiB = 1,024 bytes, 1 GiB = 1,073,741,824 bytes y 1 TiB = 1,099,511,627,776 bytes. En las unidades decimales, 1 KB = 1,000 bytes, 1 GB = 1,000 millones de bytes y 1 TB = 1 billón de bytes.'],
    render:units
  },
  {
    topic:['Capital A', 'A mayúscula'],
    prompt:['How do you represent capital A in both decimal and binary?', '¿Cómo se representa la A mayúscula en decimal y en binario?'],
    instruction:['Type a capital A, then compare it with a lowercase a.', 'Escribe una A mayúscula y luego compárala con una a minúscula.'],
    answer:['Capital A is 65 in ASCII and 01000001 when written with eight bits. The lit places are 64 and 1.',
      'La A mayúscula corresponde al 65 en ASCII y al 01000001 cuando se escribe con ocho bits. Las posiciones encendidas valen 64 y 1.'],
    render:() => ascii(true)
  },
  {
    topic:['ASCII', 'ASCII'],
    prompt:['What is ASCII?', '¿Qué es ASCII?'],
    instruction:['Try A, a, 7, and !. Each character has its own code.', 'Prueba A, a, 7 y !. Cada carácter tiene su propio código.'],
    answer:['ASCII stands for American Standard Code for Information Interchange. It assigns numeric codes to 128 characters, including letters, digits, punctuation, and control characters.',
      'ASCII significa Código Estándar Estadounidense para el Intercambio de Información. Asigna códigos numéricos a 128 caracteres, como letras, dígitos, signos y caracteres de control.'],
    render:() => ascii()
  },
  {
    topic:['Decode an ASCII message', 'Decodificar un mensaje ASCII'],
    prompt:['What does this string of binary numbers represent in ASCII?', '¿Qué representa esta cadena de números binarios en ASCII?'],
    instruction:['Click each group of eight bits to reveal its decimal code and character. Read the message left to right.', 'Pulsa cada grupo de ocho bits para revelar su código decimal y carácter. Lee el mensaje de izquierda a derecha.'],
    answer:['HI! The three codes are 01001000 = 72 = H, 01001001 = 73 = I, and 00100001 = 33 = !.',
      'HI! Los tres códigos son 01001000 = 72 = H, 01001001 = 73 = I y 00100001 = 33 = !.'],
    render:message
  }
];

function buildQuestion(target, terms, walkthrough) {
  return {
    topic:['Build ' + target, 'Forma el ' + target],
    prompt:['Write ' + target + ' in binary.', 'Escribe ' + target + ' en binario.'],
    instruction:['Turn on the places that add up to ' + target + '.', 'Enciende las posiciones que suman ' + target + '.'],
    answer:[target + ' = ' + binary(target) + ' in binary because ' + terms + ' = ' + target + '.',
      target + ' = ' + binary(target) + ' en binario porque ' + terms + ' = ' + target + '.'],
    render:() => numberBoard({target, full:true, walkthrough})
  };
}

const practice = [
  {
    topic:['Do Now · Bulb game', 'Actividad inicial · Juego'],
    prompt:['Click the bulbs. What changes?', 'Pulsa las bombillas. ¿Qué cambia?'],
    instruction:['Try to match the target. Notice what happens to the decimal total with each click.', 'Intenta formar el número indicado. Observa cómo cambia el total decimal con cada clic.'],
    answer:['The bit changes between 0 and 1, and the decimal total adds or removes that place value. Add the places with a 1 to check your result.',
      'El bit cambia entre 0 y 1, y el total decimal suma o resta el valor de esa posición. Suma las posiciones que tienen un 1 para comprobar el resultado.'],
    render:() => numberBoard({target:19, game:true, full:true})
  },
  {
    topic:['One symbol per number', 'Un símbolo para cada número'],
    prompt:['What if every number had its own symbol?', '¿Qué pasaría si cada número tuviera su propio símbolo?'],
    instruction:['Change the largest number you want to write. Watch how many symbols you need.', 'Cambia el número más grande que quieres escribir. Observa cuántos símbolos necesitas.'],
    answer:['You would need a new symbol for each new number. A place-value system lets you reuse a small set of digits to write as many numbers as you need.',
      'Necesitarías un símbolo nuevo para cada número. Un sistema posicional te permite reutilizar un conjunto pequeño de dígitos para escribir tantos números como necesites.'],
    render:symbols
  },
  {
    topic:['Read 00010011', 'Lee 00010011'],
    prompt:['What number is 00010011?', '¿Qué número representa 00010011?'],
    instruction:['Check which places are lit in the worked example from Lesson 1.', 'Comprueba qué posiciones están encendidas en el ejemplo de la primera lección.'],
    answer:['19, because the bits worth 16, 2, and 1 are on. 16 + 2 + 1 = 19.',
      '19, porque están encendidas las posiciones que valen 16, 2 y 1. 16 + 2 + 1 = 19.'],
    render:() => numberBoard({initial:19, full:true, walkthrough:[16, 2, 1]})
  },
  buildQuestion(77, '64 + 8 + 4 + 1', [64, 8, 4, 1]),
  buildQuestion(25, '16 + 8 + 1'),
  buildQuestion(150, '128 + 16 + 4 + 2'),
  buildQuestion(37, '32 + 4 + 1'),
  {
    topic:['Largest 8-bit number', 'Mayor número de 8 bits'],
    prompt:['What is the biggest number 8 bits can show? How do you know?', '¿Cuál es el número más grande que se puede mostrar con 8 bits? ¿Cómo lo sabes?'],
    instruction:['Try to make the displayed value as large as possible.', 'Intenta que el valor mostrado sea lo más grande posible.'],
    answer:['255. Every place value is positive, so turning all eight bulbs on gives the largest total. 11111111 is 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1.',
      '255. Todos los valores posicionales son positivos, así que encender las ocho bombillas da el total más grande. 11111111 es 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1.'],
    render:() => numberBoard({target:255, full:true})
  },
  {
    topic:['Bits in 4 bytes', 'Bits en 4 bytes'],
    prompt:['How many bits are in 4 bytes?', '¿Cuántos bits hay en 4 bytes?'],
    instruction:['Move the slider to four groups and count the bits per group.', 'Mueve el control hasta cuatro grupos y cuenta los bits de cada grupo.'],
    answer:['32 bits. Each byte has 8 bits, so 4 × 8 = 32.', '32 bits. Cada byte tiene 8 bits, así que 4 × 8 = 32.'],
    render:countBytes
  },
  {
    topic:['Order the units', 'Ordena las unidades'],
    prompt:['Order from smallest to biggest: GB, byte, TB, KB, MB.', 'Ordena de menor a mayor: GB, byte, TB, KB, MB.'],
    instruction:['Choose the units one at a time, starting with the smallest.', 'Elige las unidades una por una, empezando por la más pequeña.'],
    answer:['byte → KB → MB → GB → TB.', 'byte → KB → MB → GB → TB.'],
    render:orderBytes
  },
  {
    topic:['Transistor', 'Transistor'],
    prompt:['What does a transistor do?', '¿Qué hace un transistor?'],
    instruction:['Turn the control signal on and off. Watch how the switch responds.', 'Enciende y apaga la señal de control. Observa cómo responde el interruptor.'],
    answer:['In this model, a transistor acts as a tiny electronic switch. A control signal determines whether it allows current to flow. Computers use circuits with two states to represent 0 and 1.',
      'En este modelo, un transistor funciona como un pequeño interruptor electrónico. Una señal de control determina si deja pasar la corriente. Las computadoras usan circuitos con dos estados para representar el 0 y el 1.'],
    render:transistor
  }
];

const sections = {worksheet, practice};
const sectionButtons = [...document.querySelectorAll('[data-section]')];
const languageButtons = [...document.querySelectorAll('[data-lang]')];
const text = pair => t(...pair);
let current = getLocation();

function getLocation() {
  const match = /^#(worksheet|practice)-(\d+)$/.exec(location.hash);
  if (!match) return {section:'worksheet', index:0};
  const section = match[1];
  const index = Math.min(sections[section].length, Math.max(1, Number(match[2]))) - 1;
  return {section, index};
}

function navigate(section, index) {
  if (current.section === section && current.index === index) return;
  current = {section, index};
  const url = new URL(location.href);
  url.hash = section + '-' + (index + 1);
  history.pushState(null, '', url);
  render(true);
}

function render(focusPrompt = false) {
  const {section, index} = current;
  const questions = sections[section];
  const question = questions[index];
  const label = t('Worksheet', 'Hoja de trabajo');
  const practiceLabel = t('Slide practice', 'Práctica de las diapositivas');
  const questionNumber = (number) => number + (section === 'worksheet' && language === 'es' ? 13 : 1);

  document.documentElement.lang = language;
  document.title = t('Binary Worksheet | David Steckler', 'Hoja de trabajo de binario | David Steckler');
  byId('pageTitle').textContent = t('Binary Worksheet', 'Hoja de trabajo de binario');
  byId('courseLabel').textContent = t('Binary · Lessons 1 and 2', 'Binario · Lecciones 1 y 2');
  byId('bulbsLink').textContent = t('Binary Bulbs', 'Bombillas binarias');
  byId('bytesLink').textContent = t('Bits & Bytes', 'Bits y bytes');
  byId('currentLink').textContent = label;
  byId('sectionButtons').setAttribute('aria-label', t('Activity', 'Actividad'));
  byId('pageControls').setAttribute('aria-label', t('Question navigation', 'Navegación entre preguntas'));
  languageButtons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.lang === language)));
  sectionButtons.forEach(item => {
    item.textContent = item.dataset.section === 'worksheet' ? label : practiceLabel;
    item.setAttribute('aria-pressed', String(item.dataset.section === section));
  });
  byId('jumpLabel').textContent = t('Jump to question', 'Ir a la pregunta');
  jump.replaceChildren();
  questions.forEach((item, number) => jump.add(new Option(questionNumber(number) + ' · ' + text(item.topic), number)));
  jump.value = index;

  byId('position').textContent = (section === 'worksheet' ? label : practiceLabel) + ' · ' + t('Question ', 'Pregunta ') + questionNumber(index);
  const prompt = byId('prompt');
  prompt.textContent = text(question.prompt);
  byId('instruction').textContent = text(question.instruction);
  byId('showAnswer').textContent = t('Show answer', 'Mostrar respuesta');
  byId('answer').textContent = text(question.answer);
  byId('solution').open = false;
  byId('previous').textContent = t('Previous', 'Anterior');
  byId('previous').disabled = index === 0;
  byId('next').textContent = t('Next question', 'Siguiente pregunta');
  byId('next').disabled = index === questions.length - 1;
  byId('progress').textContent = (index + 1) + t(' of ', ' de ') + questions.length;
  activity.replaceChildren();
  question.render();
  if (focusPrompt) prompt.focus();
}

sectionButtons.forEach(item => item.addEventListener('click', () => navigate(item.dataset.section, 0)));
languageButtons.forEach(item => item.addEventListener('click', () => {
  if (language === item.dataset.lang) return;
  language = item.dataset.lang;
  const url = new URL(location.href);
  if (language === 'es') url.searchParams.set('lang', 'es');
  else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  render();
}));
jump.addEventListener('change', () => navigate(current.section, Number(jump.value)));
byId('previous').addEventListener('click', () => navigate(current.section, current.index - 1));
byId('next').addEventListener('click', () => navigate(current.section, current.index + 1));
window.addEventListener('popstate', () => {
  language = readLanguage();
  current = getLocation();
  render(true);
});
render();
