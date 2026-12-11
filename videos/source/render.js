const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const mode = process.argv[2];
  const fps = 24, dur = 73.5;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('pageerror', e => console.log('pageerror:', e.message));
  p.on('console', m => { if (m.type() === 'error') console.log('console error:', m.text()); });
  await p.goto('http://localhost:8765/'+(process.env.PAGE||'index.html')+'');
  await p.waitForFunction('window.ready===true', null, { timeout: 90000 });
  if (mode === 'test') {
    fs.mkdirSync('test', { recursive: true });
    for (const t of process.argv[3].split(',').map(Number)) {
      await p.evaluate(t => window.renderFrame(t), t);
      await p.screenshot({ path: `${process.env.TOUT||'test'}/t${t}.png` });
    }
  } else {
    const w = +process.argv[3], n = +process.argv[4];
    fs.mkdirSync(process.env.OUT||'frames', { recursive: true });
    const total = Math.round(fps * dur);
    for (let i = w; i < total; i += n) {
      await p.evaluate(t => window.renderFrame(t), i / fps);
      await p.screenshot({ path: `${process.env.OUT||'frames'}/f${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 });
      if (i % 120 === w) console.log('worker', w, 'frame', i);
    }
  }
  await b.close();
})();
