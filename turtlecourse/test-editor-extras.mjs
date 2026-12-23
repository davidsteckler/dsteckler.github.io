// File tabs, hex colors, achievements, skins and brightness in the Turtle course.
// Serve the repo root, then: TURTLE_TEST_ORIGIN=http://localhost:8123 node turtlecourse/test-editor-extras.mjs
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin=process.env.TURTLE_TEST_ORIGIN||'http://localhost:8794';
const pre='dsteckler-pythoncourse-turtlecourse-',REWARDS='dsteckler-turtlecourse-rewards-v1';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{
  const context=await browser.newContext({viewport:{width:1440,height:850},acceptDownloads:true});
  await context.route('**/googletagmanager.com/**',r=>r.abort());
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  let answer='shapes.py',lastDialog='';
  page.on('dialog',d=>{lastDialog=d.message();return d.type()==='prompt'?d.accept(answer):d.accept();});
  const ed=page.frameLocator('#editorFrame');
  const inEditor=(fn,arg)=>page.frames().find(f=>f.url().includes('workbench')).evaluate(fn,arg);
  const open=async id=>{await page.goto(origin+'/turtlecourse/#'+id);await page.reload();await ed.getByRole('tab',{name:'main.py'}).waitFor();await page.waitForTimeout(400);};
  const set=code=>inEditor(c=>TurtleWorkbench.editor.setValue(c),code);
  const code=()=>inEditor(()=>TurtleWorkbench.editor.getValue());
  const tab=name=>ed.getByRole('tab',{name,exact:true});
  const run=async()=>{
    await ed.locator('#runBtn').click();
    await inEditor(()=>new Promise((ok,no)=>{const t=Date.now(),i=setInterval(()=>{const c=document.getElementById('codeStatus').classList;if(c.contains('good')||c.contains('bad')){clearInterval(i);ok();}else if(Date.now()-t>20000){clearInterval(i);no(new Error('run timed out'));}},50);}));
    await page.waitForTimeout(150);
    return inEditor(()=>document.getElementById('codeStatus').classList.contains('good'));
  };
  const rewards=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)||'{"earned":{}}'),REWARDS);

  // Tabs: definitions and variables, imported into main.py.
  await open('1.1.4');
  assert.match(await page.locator('.rewards-toggle').innerText(),/0\/14/);
  await ed.getByRole('button',{name:'Add a Python tab'}).click();
  await ed.getByRole('button',{name:/definitions\.py/}).click();
  await set('def ring():\n    circle(size)\n    forward(40)\nsize = 35\n');
  await ed.getByRole('button',{name:'Add it for me'}).click();
  assert.equal(await code(),'from definitions import *\n');
  await set('from definitions import *\nspeed(0)\nfor i in range(5):\n    ring()\n');
  await tab('definitions.py').click();
  assert(await run(),'Run works from another tab');
  assert.equal(await tab('main.py').getAttribute('aria-selected'),'true','Run opens main.py');
  assert.deepEqual(Object.keys((await rewards()).earned).sort(),['first-run','organizer']);
  await page.locator('#actionButton').click();await page.locator('#activityFeedback.good').waitFor();
  await page.waitForTimeout(400);assert((await rewards()).earned.stretch,'Check counts calls made inside a tab');

  // Editing an imported tab means the activity must be checked again.
  await tab('definitions.py').click();await set('def ring():\n    circle(10)\n    forward(40)\n');
  await run();assert.match(await page.locator('#actionButton').innerText(),/Check my work/);

  // An error inside a tab opens that tab at the right line.
  await tab('definitions.py').click();await set('def ring():\n    circle(35)\n    forwrd(40)\n');
  assert.equal(await run(),false);
  assert.equal(await tab('definitions.py').getAttribute('aria-selected'),'true');
  assert.match(await ed.locator('#unit1ErrorBar').innerText(),/Line 3/);
  assert.doesNotMatch(await ed.locator('#output').innerText(),/Stopped/);
  await set('def ring():\n    circle(35)\n    forward(40)\n');
  assert(await run(),'Runs again after the fix');assert((await rewards()).earned.bug);

  // Names: bad ones are refused. Tabs persist, and belong to one activity.
  await ed.getByRole('button',{name:'Add a Python tab'}).click();answer='random';await ed.getByRole('button',{name:/Another name/}).click();
  assert.match(lastDialog,/already uses the name/);assert.equal(await tab('random.py').count(),0);
  await page.reload();await tab('definitions.py').waitFor();await tab('definitions.py').click();assert.match(await code(),/forward\(40\)/);
  await open('1.1.6');assert.equal(await tab('definitions.py').count(),0);

  // Hex colors: empty line, inside quotes, and as an argument.
  await open('1.1.7');
  const pick=async()=>{await ed.getByRole('button',{name:/Hex colors/}).first().click();await ed.locator('[data-hex="#1E88E5"]').click();};
  await set('');await pick();assert.equal(await code(),'color("#1E88E5")');
  await set('bgcolor("white")');await inEditor(()=>TurtleWorkbench.editor.setCursor(0,11));await pick();assert.equal(await code(),'bgcolor("#1E88E5")');
  await set('pencolor()');await inEditor(()=>TurtleWorkbench.editor.setCursor(0,9));await pick();assert.equal(await code(),'pencolor("#1E88E5")');
  await set('print("hi")');await inEditor(()=>TurtleWorkbench.editor.setCursor(0,8));await pick();assert.equal(await code(),'print("h#1E88E5i")');
  await set('speed(0)\nfor c in ["#ff0000","orange","yellow","green","blue","purple"]:\n    color(c)\n    circle(20)\n');
  assert(await run());let r=await rewards();assert(r.earned.hex&&r.earned.rainbow);

  // Skins: locked until earned, applied to the open editor straight away.
  const sprite=()=>inEditor(()=>document.getElementById('turtle-sprite').toDataURL());
  const before=await sprite();
  await page.locator('.rewards-toggle').click();
  assert(await page.locator('[data-skin="gold"]').isDisabled());
  await page.locator('[data-skin="galaxy"]').click();await page.waitForTimeout(200);
  assert.equal((await rewards()).skin,'galaxy');assert.notEqual(await sprite(),before);
  await page.keyboard.press('Escape');

  // Brightness.
  await page.locator('#viewSettingsToggle').click();await page.locator('#tc-brightness').fill('60');
  const dim=()=>page.evaluate(()=>getComputedStyle(document.body,'::after').opacity);
  assert.equal(await dim(),'0.4');await page.reload();assert.equal(await dim(),'0.4');

  // Backup carries tabs, achievements and the skin to a clean browser.
  await page.goto(origin+'/turtlecourse/home/');assert.equal(await dim(),'0.4');
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#saveCourseBackup').click()]);
  const file=JSON.parse(await readFile(await download.path(),'utf8'));
  await page.evaluate(()=>localStorage.clear());await page.reload();
  await page.locator('#courseBackupFile').setInputFiles({name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))});
  await page.getByText('Backup opened.').waitFor();
  assert.equal((await rewards()).skin,'galaxy');assert.match(await page.locator('.rewards-toggle').innerText(),/6\/14/);
  await open('1.1.4');await tab('definitions.py').click();assert.match(await code(),/forward\(40\)/);

  // Reset one activity clears its tabs; Reset all clears achievements too.
  await page.locator('#viewSettingsToggle').click();await page.locator('#tcResetActivity').click();await page.waitForTimeout(1500);
  assert.equal(await tab('definitions.py').count(),0);assert((await rewards()).earned.hex);
  await page.locator('#viewSettingsToggle').click();await page.locator('#tcResetAll').click();await page.waitForTimeout(1500);
  assert.deepEqual((await rewards()).earned,{});assert.match(await page.locator('.rewards-toggle').innerText(),/0\/14/);
  assert.deepEqual(await page.evaluate(p=>Object.keys(localStorage).filter(k=>k.startsWith(p)&&/-file/.test(k)),pre),[]);

  // 1.1.2 still recognises its first line below an import.
  await open('1.1.2');await set('import random\n'+await code());assert(await run());
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('dsteckler-turtlecourse-unit1-v1')).experiments['1.1.2'].original),true);
  assert.deepEqual(errors,[]);
  console.log('Turtle course extras: all checks passed');
}finally{await browser.close();}
