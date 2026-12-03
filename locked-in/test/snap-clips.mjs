import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path';
const out = process.argv[2];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
for (const v of ['look','turnon','push','take','open','hide','run','call']) {
  await p.goto('file://' + path.resolve('clips/' + v + '.html'));
  await p.waitForTimeout(400);
  for (const t of [0.3, 1.3, 2.2]) {
    await p.evaluate(t => { window.__clip.tl.pause(); window.__clip.tl.seek(t); }, t);
    await p.screenshot({ path: `${out}/${v}-${t}.png` });
  }
}
console.log('errors:', errs);
await b.close();
