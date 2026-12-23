// Saved choices for the guided Torch Bearer award. This module has no 3D
// dependencies so project validation can use it without a circular import.
export const AWARD_OPTIONS = Object.freeze({
  base:['ring', 'round', 'plaque'],
  size:[90, 105, 120],
  flame:['swirl', 'smooth', 'gem'],
  centerpiece:['star', 'torch', 'heart', 'shield', 'open'],
  palette:['ember', 'royal', 'forest', 'night']
});
export const AWARD_STEPS = 5;
export const AWARD_CHALLENGES = Object.freeze(['look', 'flame', 'turn', 'own']);

export const AWARD_DEFAULTS = Object.freeze({
  step:1, base:'ring', size:120, flame:'swirl', torches:5, leadTorch:true,
  centerpiece:'star', thickness:10, palette:'ember',
  title:'TORCH BEARER AWARD', school:'HIGHLANDS MIDDLE SCHOOL | WPCSD', initials:'TB', back:'', done:[]
});

const line = (value, fallback, max) => typeof value === 'string' ? value.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[\r\n\t]+/g, ' ').slice(0, max) : fallback;
const whole = (value, fallback, min, max) => Number.isInteger(value) && value >= min && value <= max ? value : fallback;

/** Unknown or damaged choices fall back to defaults; shapes are validated separately. */
export function normalizeAward(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const award = {...AWARD_DEFAULTS};
  for (const [key, choices] of Object.entries(AWARD_OPTIONS)) if (choices.includes(raw[key])) award[key] = raw[key];
  award.step = whole(raw.step, 1, 1, AWARD_STEPS);
  award.torches = whole(raw.torches, AWARD_DEFAULTS.torches, 0, 6);
  award.thickness = whole(raw.thickness, AWARD_DEFAULTS.thickness, 5, 16);
  award.leadTorch = typeof raw.leadTorch === 'boolean' ? raw.leadTorch : true;
  award.title = line(raw.title, AWARD_DEFAULTS.title, 32);
  award.school = line(raw.school, AWARD_DEFAULTS.school, 40);
  award.initials = line(raw.initials, AWARD_DEFAULTS.initials, 3);
  award.back = line(raw.back, '', 32);
  award.done = Array.isArray(raw.done) ? AWARD_CHALLENGES.filter(id => raw.done.includes(id)) : [];
  return award;
}
