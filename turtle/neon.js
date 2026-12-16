/* A display effect: the Python program and the original canvas stay intact. */
(() => {
  'use strict';
  const canvas = document.getElementById('turtle-drawing');
  if (!canvas) return;
  const credit = 'Neon glow — idea by Shawn Gardner';
  let control = document.getElementById('neonGlow');
  const actions = document.querySelector('.world-head-actions');
  if (!control) {
    const info = document.querySelector('.world-controls') || document.querySelector('.world-info');
    if (!info) return;
    const label = document.createElement('label');
    label.className = 'neon-control';
    label.htmlFor = 'neonGlow';
    label.innerHTML = 'Neon glow <select id="neonGlow" aria-label="Neon glow"><option value="off">Off</option><option value="soft">Soft</option><option value="bright">Bright</option></select>';
    info.prepend(label);
    control = label.querySelector('select');
  }
  control.title = credit + '. Use glow(0) through glow(9) for individual marks.';
  if (control.closest('label')) control.closest('label').title = credit;
  let button = document.getElementById('unit1NeonBtn');
  if (!button && actions) {
    button = document.createElement('button');
    button.id = 'unit1NeonBtn';
    button.type = 'button';
    button.className = 'btn';
    actions.insertBefore(button, document.getElementById('clearRunBtn'));
  }
  if (button) {
    button.classList.add('shared-neon-btn');
    button.hidden = false;
    button.setAttribute('translate','no');
    button.classList.add('notranslate');
  }
  const style = document.createElement('style');
  style.textContent = '.neon-filters{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}.neon-control{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;white-space:nowrap}.neon-control select{font:inherit;padding:4px 6px;border:1px solid #c9d2cc;border-radius:6px;background:#fffdfa;color:#253239}.world-head-actions{gap:5px!important;flex-wrap:wrap;justify-content:flex-end}.world-head-actions .shared-neon-btn{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;height:30px;padding:0 8px;font-size:12px;font-weight:800;color:#185b61;background:#fffdfa;border:1px solid #c9d2cc;border-radius:7px}.world-head-actions .shared-neon-btn[data-level="soft"]{color:#64428d;background:#f3ebff;border-color:#bda6e0}.world-head-actions .shared-neon-btn[data-level="bright"]{color:#fff;background:#6940a1;border-color:#8655bb;box-shadow:0 0 8px #b889f5}.shared-neon-btn:focus-visible{outline:2px solid #176b73;outline-offset:2px}.world-head-actions .shared-neon-btn:disabled{opacity:.65}.world-info{flex-wrap:wrap}';
  document.head.append(style);

  const levels = new Set(['off', 'soft', 'bright']);
  const params = new URLSearchParams(location.search);
  // A single preference across the editor family; Pumpkin keeps its own.
  const storageKey = params.get('pumpkin') === '1' ? 'dsteckler-pumpkin-neon-v1' : 'dsteckler-turtle-neon-v1';
  const filters = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  filters.classList.add('neon-filters');
  filters.setAttribute('aria-hidden', 'true');
  filters.setAttribute('focusable', 'false');
  // Blurring the complete image once keeps circles and animated segments
  // evenly lit. SourceGraphic preserves the crisp original and every color.
  filters.innerHTML = `<defs>
    <filter id="turtle-neon-soft" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="halo"/>
      <feMerge><feMergeNode in="halo"/><feMergeNode in="halo"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="turtle-neon-bright" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="halo"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="core"/>
      <feMerge><feMergeNode in="halo"/><feMergeNode in="halo"/><feMergeNode in="core"/><feMergeNode in="core"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;
  document.body.append(filters);

  let current = 'off';
  let codeControlled = false;
  const originalTitle=control.title;
  const codeOption=document.createElement('option');
  codeOption.value='code';
  codeOption.textContent='By code';
  control.append(codeOption);
  codeOption.hidden=true;
  function renderLevel(){
    codeOption.hidden=!codeControlled;
    control.value=codeControlled?'code':current;
    control.disabled=codeControlled;
    control.title=codeControlled?'glow() controls individual marks in this run. Change the code and run again.':originalTitle;
    canvas.style.filter=codeControlled||current==='off'?'none':'url("#turtle-neon-'+current+'")';
    if (button) {
      button.textContent = codeControlled ? '✨ By code' : ({off:'✨ Neon',soft:'✨ Soft',bright:'✨ Bright'})[current];
      button.dataset.level = codeControlled ? 'code' : current;
      button.disabled = codeControlled;
      button.setAttribute('aria-pressed',String(!codeControlled && current !== 'off'));
      button.title = credit + (codeControlled ? '. glow() controls individual marks in this run.' : '. ' + current + ' — click to cycle Off, Soft and Bright.');
      button.setAttribute('aria-label',button.title);
    }
  }
  function setCodeControlled(active){
    active=!!active;
    if(active===codeControlled)return;
    codeControlled=active;
     renderLevel();
  }
  function setLevel(level) {
    if (!levels.has(level)) return false;
    current = level;
    renderLevel();
    if (storageKey) try { localStorage.setItem(storageKey, level); } catch {}
    return true;
  }
  let saved = 'off';
  if (storageKey) try { saved = localStorage.getItem(storageKey) || (params.get('pumpkin') !== '1' && localStorage.getItem('dsteckler-turtlecourse-neon')) || 'off'; } catch {}
  setLevel(levels.has(saved) ? saved : 'off');
  control.addEventListener('change', () => setLevel(control.value));
  if (button) button.addEventListener('click', () => {
    const order = ['off','soft','bright'];
    setLevel(order[(order.indexOf(current)+1)%order.length]);
  });
  window.TurtleNeon = { setLevel, setCodeControlled, getLevel: () => current };
})();
