// Mide la fluidez (fps y tareas largas) a tamaño iPhone con la CPU frenada ×4, en varias escenas.
// Uso: node test/perf.mjs [lite|full]
import { createRequire } from 'node:module'; import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 428, height: 746 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const p = await ctx.newPage();
const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
const errs = []; p.on('pageerror', e => errs.push(e.message));
const t0 = Date.now();
await p.goto('file://' + path.resolve('dist/locked-in.html') + (process.argv[2] === 'full' ? '?full' : ''));
await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
console.log('carga hasta listo:', Date.now() - t0, 'ms');
const meas = async (tag, ms = 3000) => {
  const r = await p.evaluate(ms => new Promise(res => { const f = []; let last = performance.now(); const end = last + ms; let long = 0;
    const po = new PerformanceObserver(l => l.getEntries().forEach(e => { if (e.duration > 50) long++; })); try { po.observe({ entryTypes: ['longtask'] }); } catch (e) {}
    const k = now => { f.push(now - last); last = now; if (now < end) requestAnimationFrame(k); else { po.disconnect(); f.sort((a, b) => a - b); res({ fps: Math.round(1000 * f.length / ms), p95: Math.round(f[Math.floor(f.length * .95)]), max: Math.round(f[f.length - 1]), long }); } };
    requestAnimationFrame(k); }), ms);
  console.log(tag.padEnd(22), JSON.stringify(r));
};
await meas('inicio (fondo vivo)');
await p.uncheck('#sVoice'); await p.tap('#start .go'); await p.waitForTimeout(300); await p.tap('#howGo');
await p.tap('#briefSkip').catch(() => {});
await p.waitForTimeout(1500); await meas('estudio');
const goTo = async (loc, cam) => { await p.evaluate(([l, c]) => { ACTIONS.loc({ name: l, x: c.x, cam: c, dark: .9, flash: true }); if (l === 'office') {} }, [loc, cam]); await p.waitForTimeout(800); };
await goTo('office', { x: 700, z: 1 }); await meas('oficina (6 monitores)');
await p.evaluate(() => ACTIONS.zoomMonitor({ i: 2, z: 3.4 })); await p.waitForTimeout(900); await meas('zoom a un monitor');
await goTo('basement', { x: 900, z: 1 }); await p.evaluate(() => { ACTIONS.robotIn({ from: 1500, to: 1100, dur: 3 }); ACTIONS.walk({ to: 400, run: true }); }); await meas('sótano + robot + correr');
console.log('errores', errs);
await b.close();
