#!/usr/bin/env node

import { spawn } from 'node:child_process';
import { mkdtemp, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const chromium = process.env.CHROMIUM_BIN || '/snap/bin/chromium';
const profile = await mkdtemp(join(tmpdir(), 'kb-motion-v2-'));
const debugPort = 12000 + Math.floor(Math.random() * 20000);
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    const requested = pathname === '/' ? 'index.html' : pathname.slice(1);
    const safeAsset = ['index.html', 'motion-rigs-v2.js', 'history-sync.js', 'workout-stats.js', 'supabase-sync.js'].includes(requested)
      ? requested : 'index.html';
    response.setHeader('Content-Type', extname(safeAsset) === '.js' ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8');
    response.end(await readFile(resolve(root, safeAsset)));
  } catch (error) {
    response.statusCode = 500;
    response.end(String(error));
  }
});
await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
const pageUrl = `http://127.0.0.1:${server.address().port}/index.html?library=3d`;
const browser = spawn(chromium, [
  '--headless=new', '--no-sandbox', '--disable-gpu',
  `--remote-debugging-port=${debugPort}`, `--user-data-dir=${profile}`, pageUrl,
], { stdio: 'ignore' });

const wait = ms => new Promise(resolveWait => setTimeout(resolveWait, ms));
async function getPage() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const pages = await fetch(`http://127.0.0.1:${debugPort}/json`).then(response => response.json());
      const page = pages.find(item => item.type === 'page' && item.url.includes('/index.html'));
      if (page) return page;
    } catch {}
    await wait(100);
  }
  throw new Error('Chromium debug page unavailable');
}

let commandId = 0;
function command(ws, method, params = {}) {
  return new Promise((resolveCommand, rejectCommand) => {
    const id = ++commandId;
    const onMessage = event => {
      const message = JSON.parse(event.data);
      if (message.id !== id) return;
      ws.removeEventListener('message', onMessage);
      if (message.error || message.result?.exceptionDetails) rejectCommand(new Error(JSON.stringify(message.error || message.result.exceptionDetails)));
      else resolveCommand(message.result);
    };
    ws.addEventListener('message', onMessage);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

const evaluate = async (ws, expression) => {
  const result = await command(ws, 'Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  return result.result.value;
};

try {
  const page = await getPage();
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolveOpen, rejectOpen) => {
    ws.addEventListener('open', resolveOpen, { once: true });
    ws.addEventListener('error', rejectOpen, { once: true });
  });
  // Wait for the first 3D frame even on cold browser starts.
  for (let attempt = 0; attempt < 50; attempt++) {
    if (await evaluate(ws, "!!document.querySelector('#library[open] #demonstration canvas.athlete-3d')")) break;
    await wait(100);
  }

  const direct = await evaluate(ws, `(async () => {
    const dialog = document.getElementById('library');
    const ready = dialog.open && !!dialog.querySelector('#demonstration canvas.athlete-3d')
      && dialog.querySelectorAll('#views button').length === 4;
    dialog.close();
    await new Promise(resolve => setTimeout(resolve, 50));
    return ready;
  })()`);
  if (!direct) throw new Error('Direct 3D library link did not open the 3D viewer');

  const result = await evaluate(ws, `(async () => {
    const api = window.KettlebellMotionV2;
    const rendered = stage => {
      const canvas = stage.querySelector('canvas.athlete-3d');
      if (!canvas) return false;
      const rgba = canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
      return rgba.some((v,i)=>i%4===0 && v>150 && rgba[i+3]===255);
    };
    const surfaces = ['pv-anim', 'wo-anim', 'seq-visual'].map(id => document.getElementById(id));
    const cases = [
      ['Goblet Squat', 1],
      ['Pompes au sol', 0],
      ['Pompe décalée sur kettlebell', 1],
      ['Farmer Carry', 2],
      ['Double KB Front Squat', 2],
      ['Kettlebell Swing', 1]
    ];
    const bellChecks = cases.map(([name, expected]) => {
      const mounted = renderExerciseVisual('pv-anim', name, getVisual(name).svg);
      return { name, mounted, expected, actual: rendered(surfaces[0]) ? api.sample(name,0).bells.length : -1, apiExpected: api.expectedBellCount(name) };
    });
    renderExerciseVisual('pv-anim', 'Goblet Squat', getVisual('Goblet Squat').svg);
    const originalSvg = surfaces[0].firstElementChild;
    const idempotent = api.update(surfaces[0], 'Goblet Squat') && surfaces[0].firstElementChild === originalSvg;
    renderExerciseVisual('wo-anim', 'Kettlebell Swing', getVisual('Kettlebell Swing').svg);
    renderExerciseVisual('seq-visual', 'Turkish Get-Up (D)', getVisual('Turkish Get-Up (D)').svg);
    const actualSurfaces = surfaces.every(container => container.querySelector('.motion-v2-stage'));
    const mountedBeforeFallback = api.snapshot().mounted;
    renderExerciseVisual('wo-anim', null, getVisual('_rest').svg);
    const fallbackWorks = !surfaces[1].querySelector('.motion-v2-stage') && surfaces[1].querySelector('svg');
    return {
      apiEnabled: api?.enabled === true,
      allNamesMapped: api.appExerciseNames.length === 97 && api.appExerciseNames.every(name => api.mapName(name)),
      canonicalCount: api.canonicalProfiles.length,
      maps: [api.mapName('Goblet Squat'), api.mapName('Pompes au sol'), api.mapName('Farmer Carry')],
      badgeCount: document.querySelectorAll('.motion-v2-preprod-badge').length,
      bellChecks, idempotent, actualSurfaces, mountedBeforeFallback,
      mountedAfterFallback: api.snapshot().mounted, fallbackWorks
    };
  })()`);

  const failures = [];
  if (!result.apiEnabled) failures.push('API flag');
  if (!result.allNamesMapped || result.canonicalCount !== 79) failures.push(`catalogue ${result.canonicalCount}/79`);
  if (JSON.stringify(result.maps) !== JSON.stringify(['squat', 'floor-push-up', 'farmer-carry'])) failures.push(`mapping ${result.maps}`);
  if (result.badgeCount !== 0) failures.push(`production badge ${result.badgeCount}`);
  result.bellChecks.forEach(check => {
    if (!check.mounted || check.actual !== check.expected || check.apiExpected !== check.expected) {
      failures.push(`${check.name} bells ${check.actual}/${check.expected} api=${check.apiExpected}`);
    }
  });
  if (!result.idempotent) failures.push('idempotent update');
  if (!result.actualSurfaces || result.mountedBeforeFallback !== 3) failures.push(`surfaces ${result.mountedBeforeFallback}`);
  if (!result.fallbackWorks || result.mountedAfterFallback !== 2) failures.push(`fallback ${result.mountedAfterFallback}`);

  await command(ws, 'Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await wait(150);
  const reduced = await evaluate(ws, `(async () => {
    const api = window.KettlebellMotionV2;
    const before = api.snapshot();
    await new Promise(resolve => setTimeout(resolve, 180));
    const after = api.snapshot();
    return { reduced: before.reducedMotion && after.reducedMotion, mounted: after.mounted };
  })()`);
  if (!reduced.reduced || reduced.mounted !== 2) failures.push('reduced motion lifecycle');

  const checks = await evaluate(ws, `(async () => {
    const api = window.KettlebellMotionV2;
    const stage = document.getElementById('demonstration');
    document.getElementById('browse').click();
    const errors = [];
    const distance = (a,b) => Math.hypot(...a.map((v,i)=>v-b[i]));
    for (const name of api.appExerciseNames) {
      if (!api.mount(stage,name)) { errors.push(name); continue; }
      const initial=api.sample(name,0);
      let prev=initial;
      for(let f=0;f<=240;f++) {
        const pose=api.sample(name,f/240);
        if(pose.bells.length!==api.expectedBellCount(name))errors.push([name,f,'equipment']);
        for (const side of [-1,1]) {
          const limb=pose.limbs[side];
          const {hip,knee,ankle,shoulder,elbow,hand}=limb;
          for(const [a,b,length] of [[hip,knee,.445],[knee,ankle,.435],[shoulder,elbow,.312],[elbow,hand,.336]]) {
            const error=Math.abs(distance(a,b)-length);
            if(!Number.isFinite(error)||error>.011)errors.push([name,f,'length',error]);
          }
          for(const key of ['hand','ankle','elbow','knee']) {
            if(distance(limb[key],prev.limbs[side][key])>.1)errors.push([name,f,key,'jump']);
            if(f===240&&distance(limb[key],initial.limbs[side][key])>.0001)errors.push([name,'loop',key]);
            if(limb[key][1]<.032)errors.push([name,f,key,'ground']);
          }
        }
        for(const bell of pose.bells) {
          if(![...bell.grip,...bell.axis,...bell.down].every(Number.isFinite) ||
            bell.grip[1]+.142*bell.down[1]<.08)errors.push([name,f,'bell']);
        }
        prev=pose;
        if(errors.length>15)throw Error(JSON.stringify(errors));
      }
    }
    api.mount(stage,'KB Swing');
    const feet = new Set(), heights = [];
    for (const progress of [0,.25,.5,.75,1]) {
      const pose = api.sample('KB Swing',progress);
      feet.add(JSON.stringify([pose.limbs[-1].ankle,pose.limbs[1].ankle]));
      heights.push(pose.chest[1]);
    }
    const swing = feet.size===1 && heights[2] > heights[0]+.15 && heights[0]===heights[4];
    api.playback(stage,{paused:true,progress:.4});
    const views=new Set();
    for(const angle of document.querySelectorAll('#views button')){
      angle.click();
      views.add(stage.querySelector('canvas').toDataURL());
      if(angle.getAttribute('aria-pressed')!=='true')errors.push('angle state');
    }
    if(views.size!==4)errors.push('camera projection');
    document.getElementById('library').close();
    await new Promise(resolve=>setTimeout(resolve,35));
    const closed = api.snapshot().mounted===2;

    const label = 'A & B <strong>Work</strong>';
    localStorage.setItem('kb_history',JSON.stringify([{mode:label,exercises:[label],date:new Date()}]));
    showHistory();
    const history = document.querySelector('.history-mode')?.textContent === label &&
      document.querySelector('.history-detail')?.textContent.includes(label);
    closeHistory();

    let elapsed = 0;
    startClock(seconds=>{elapsed+=seconds});
    clockAnchor -= 3200;
    await new Promise(resolve=>setTimeout(resolve,180));
    pauseClock(true);
    const delayed = elapsed===3;
    pauseStarted -= 2200;
    clockAnchor -= 2200;
    pauseClock(false);
    await new Promise(resolve=>setTimeout(resolve,160));
    clearInterval(timerInterval);
    return {errors,swing,closed,history,clock:delayed && elapsed===3};
  })()`);
  if (checks.errors.length || !checks.swing || !checks.closed || !checks.history || !checks.clock) {
    failures.push(JSON.stringify(checks));
  }

  if (failures.length) throw new Error(`Motion V2 diagnostics failed: ${failures.join(', ')}`);
  console.log(`3D motion diagnostics passed: ${result.bellChecks.length} bell-count cases, 3 surfaces, fallback, idempotence, reduced motion, 97 names × 241 poses, 4 views, swing, history and clock.`);
  ws.close();
} finally {
  browser.kill('SIGTERM');
  server.close();
}
