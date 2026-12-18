(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const digits = '0123456789ABCDEF';
  const format = n => n.toLocaleString('en-US');
  const radices = { '#base8': 8, '#base10': 10, '#base16': 16 };
  const savedValues = new Map();
  const links = document.querySelectorAll('.base-links a');
  const copy = document.querySelectorAll('[data-base-copy]');
  const readout = byId('baseReadout');
  const decimalInput = byId('decimalInput');
  const slider = byId('valueSlider');
  const decrease = byId('decreaseValue');
  const increase = byId('increaseValue');
  const placesContainer = byId('places');
  const presets = byId('basePresets');
  const conversions = [2, 8, 10, 16].map(radix => [radix, byId('convert'+radix)]);
  let base, value, max, places;

  function render() {
    const written = value.toString(base).toUpperCase().padStart(4, '0');
    readout.innerHTML = written+'<sub>'+base+'</sub>';
    decimalInput.value = value;
    slider.value = value;
    decrease.disabled = value === 0;
    increase.disabled = value === max;

    const terms = [];
    for (const {place, input, output} of places) {
      const digit = Math.floor(value/place)%base;
      input.value = digit;
      output.textContent = digits[digit]+' × '+format(place)+' = '+format(digit*place);
      if (digit) terms.push(digit+' × '+format(place));
    }
    byId('baseExpansion').textContent = (terms.join(' + ') || '0')+' = '+format(value)+' in decimal';
    for (const [radix, cell] of conversions) cell.textContent = value.toString(radix).toUpperCase();
  }

  function setValue(n) {
    if (!Number.isFinite(n)) return;
    value = Math.max(0, Math.min(max, Math.round(n)));
    savedValues.set(base, value);
    render();
  }

  function setBase(radix) {
    base = radix;
    max = base**4-1;
    value = savedValues.get(base) ?? 45;
    decimalInput.max = max;
    slider.max = max;
    readout.setAttribute('aria-label', 'Number written in base '+base);
    byId('workbenchRange').textContent = 'Four digits · decimal values 0–'+format(max);

    placesContainer.replaceChildren();
    places = [3, 2, 1, 0].map(exponent => {
      const place = base**exponent;
      const card = document.createElement('div');
      card.className = 'place-card';
      card.innerHTML = '<div class="place-number">'+format(place)+'</div><span class="place-power">'+base+'<sup>'+exponent+'</sup></span><select class="place-digit" aria-label="Digit in the '+format(place)+' place"></select><span class="place-contribution"></span>';
      const input = card.querySelector('select');
      for (let digit = 0; digit < base; digit++) {
        input.add(new Option(digits[digit], digit));
      }
      input.addEventListener('change', () => {
        const previous = Math.floor(value/place)%base;
        setValue(value+(Number(input.value)-previous)*place);
      });
      placesContainer.append(card);
      return {place, input, output: card.querySelector('.place-contribution')};
    });

    presets.querySelectorAll('button').forEach(button => button.remove());
    for (const n of [0, base-1, base, base**2-1, base**2, max]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = n.toString(base).toUpperCase();
      button.setAttribute('aria-label', 'Show '+button.textContent+' in base '+base);
      button.onclick = () => setValue(n);
      presets.append(button);
    }

    copy.forEach(section => section.hidden = Number(section.dataset.baseCopy) !== base);
    for (const [radix, cell] of conversions) cell.closest('tr').classList.toggle('current', radix === base);
    byId('carryExample').textContent = 'In base '+base+', '+digits[base-1]+' + 1 is written 10. That means 1 group of '+base+' and 0 ones.';
    render();
  }

  function showBase() {
    const hash = location.hash;
    const radix = radices[hash];
    const isMedia = hash === '#color' || hash === '#audio';
    const active = radix ? hash : '#numbers';
    links.forEach(link => {
      if (!isMedia && link.hash === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    byId('binaryPanel').hidden = !!radix;
    byId('basePanel').hidden = !radix;
    if (radix && radix !== base) setBase(radix);
  }

  decimalInput.addEventListener('input', () => {
    if (decimalInput.value !== '') setValue(decimalInput.valueAsNumber);
  });
  decimalInput.addEventListener('change', () => setValue(decimalInput.value === '' ? 0 : decimalInput.valueAsNumber));
  slider.addEventListener('input', () => setValue(Number(slider.value)));
  decrease.onclick = () => setValue(value-1);
  increase.onclick = () => setValue(value+1);
  byId('randomValue').onclick = () => setValue(Math.floor(Math.random()*(max+1)));
  window.addEventListener('hashchange', showBase);
  showBase();
})();
