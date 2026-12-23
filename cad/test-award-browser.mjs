import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, readFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), origin = 'http://127.0.0.1:8796', proof = '/tmp/form3d-award-test';
const server = spawn('python3', ['-m', 'http.server', '8796', '--bind', '127.0.0.1'], {cwd:root, stdio:'ignore'});
await mkdir(proof, {recursive:true});
let browser, page;
try {
  for (let attempt = 0; attempt < 60; attempt++) {
    try { if ((await fetch(origin + '/cad/')).ok) break; } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  browser = await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE || undefined, headless:true, args:['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const context = await browser.newContext({viewport:{width:1366, height:680}, acceptDownloads:true}), errors = [], remote = [];
  page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (!request.url().startsWith(origin) && !/^(blob|data):/.test(request.url())) remote.push(request.url()); });
  const ready = () => page.waitForFunction(() => document.documentElement.dataset.ready === 'true');
  const pick = id => page.locator(`[data-award="${id}"]`).click();
  const set = async (selector, value) => { await page.locator(selector).fill(String(value)); await page.locator(selector).press('Tab'); };
  const saved = async () => { await page.waitForFunction(() => document.querySelector('#save-status').textContent === 'Saved in this browser'); return page.evaluate(() => JSON.parse(localStorage.getItem('dsteckler-form3d-v1'))); };
  const done = id => page.locator(`[data-challenge="${id}"].done`).waitFor();

  await page.goto(origin + '/cad/#torch-bearer'); await ready();
  assert(await page.locator('#award-panel').isVisible(), 'The assignment link opens the guide without a prompt');
  await page.locator('.body-select', {hasText:'Base'}).click(); await done('look');
  await pick('base-round'); await page.locator('#award-next').click();
  await pick('flame-gem'); await page.locator('[data-award="torches"]').fill('3');
  await page.waitForFunction(() => document.querySelector('[data-award="torches"]').value === '3');
  await page.locator('.body-select', {hasText:'Torch 1 flame'}).click(); await set('[data-dimension="2"]', 40); await done('flame');
  await page.locator('#award-next').click(); await pick('centerpiece-shield');
  let project = await saved();
  assert.equal(project.bodies.find(body => body.id === 'award-torch-1-flame').dimensions[2], 40, 'Changing the centerpiece keeps the edited flame');
  assert.equal(project.bodies.filter(body => /^award-torch-\d-flame$/.test(body.id)).length, 3);
  await page.locator('.award-practice button').click(); await set('[data-rotation="1"]', 10); await done('turn');
  await page.locator('#award-next').click(); await set('[data-award="title"]', 'SHINE ON'); await set('[data-award="back"]', 'MARCH 2027');
  await page.locator('.award-practice button', {hasText:'star'}).click(); await done('own');
  project = await saved(); assert.equal(project.bodies.find(body => body.id === 'award-title').text, 'SHINE ON');
  await page.locator('.body-select', {hasText:'SHINE ON'}).click(); await set('#body-text', 'SHINE BRIGHT');
  project = await saved(); assert(project.bodies.find(body => body.id === 'award-title').params.radius > 1, 'Edited lettering stays curved');
  await page.locator('#undo').click(); await page.locator('#award-next').click();
  await page.locator('[data-check="joined"].fix').waitFor();
  await page.locator('[data-check="joined"] button').click();
  assert.equal(await page.locator('#body-name').inputValue(), 'Star 1', 'Show me selects the floating part');
  await set('[data-position="0"]', 0); await set('[data-position="1"]', -20); await set('[data-position="2"]', 21);
  await page.locator('[data-check="joined"].ok').waitFor();
  await set('#award-file-name', 'Torch Bearer Sam');
  const get = async selector => { const event = page.waitForEvent('download'); await page.locator(selector).click(); const file = await event; await file.saveAs(proof + '/' + file.suggestedFilename()); return file.suggestedFilename(); };
  assert.equal(await get('#award-export'), 'Torch Bearer Sam.stl');
  const stl = await readFile(proof + '/Torch Bearer Sam.stl'); assert.equal(stl.length, 84 + stl.readUInt32LE(80) * 50);
  assert.equal(await get('#award-picture'), 'Torch Bearer Sam.png'); assert((await readFile(proof + '/Torch Bearer Sam.png')).length > 10000);
  await page.screenshot({path:proof + '/finish.png'});
  await saved(); await page.reload(); await ready();
  assert.equal(await page.locator('.award-title').innerText(), 'Check it, then print it', 'A reload returns to the same step');
  await page.locator('#award-close').click(); assert(await page.locator('#award-panel').isHidden());
  await page.locator('#award-start').click(); assert(await page.locator('#award-panel').isVisible());
  await page.setViewportSize({width:390, height:844}); await pick('step-1');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'The guide fits a phone');
  await page.screenshot({path:proof + '/phone.png'});
  assert.deepEqual(errors, []); assert.deepEqual(remote, []);
  console.log('PASS Torch Bearer guide: assignment link, live choices, practice checks, kept edits, curved text, floating-part fix, downloads, reload, phone layout.');
} catch (error) { await page?.screenshot({path:proof + '/failure.png'}).catch(() => {}); throw error; }
finally { await browser?.close(); server.kill(); }
