// Capturas en tamaño iPhone 13 Pro Max (428×926 de pie, 926×428 tumbado, con zonas seguras simuladas).
// Uso: node test/phone.mjs <carpeta> [port|land]
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || 'docs/capturas';
const mode = process.argv[3] || 'port';
fs.mkdirSync(out, { recursive: true });
// Safari: de pie 428×746 visibles (barras), tumbado 926×380 aprox. y 47 px de muesca a cada lado
const vp = mode === 'port' ? { width: 428, height: 746 } : { width: 926, height: 380 };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push('pageerror: ' + e.message));
p.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errs.push('console: ' + m.text()); });
await p.goto('file://' + path.resolve('dist/locked-in.html') + '?fast=5');
await p.waitForFunction(() => window.__ready);
if (mode === 'land') await p.addStyleTag({ content: '#safe{padding:0 47px 21px 47px!important}' });
await p.evaluate(() => window.dispatchEvent(new Event('resize')));
await p.waitForTimeout(700);
const shot = async n => { await p.screenshot({ path: `${out}/iphone-${mode}-${n}.jpg`, quality: 80 }); console.log('📸', n); };
// comprueba que nada importante se salga de la pantalla ni se pise
const check = async tag => {
  const r = await p.evaluate(() => {
    const vis = e => { if (!e) return null; const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return null; const b = e.getBoundingClientRect(); return b.width && b.height ? b : null; };
    const out = [], W = innerWidth, H = innerHeight;
    const ids = ['#hud .hl', '#hud .hr', '#tcard', '#composer', '#pinned', '#caption.show', '#clue.show', '#start:not(.gone) .card', '#howto.show .hbox', '#howGo', '#end.show .eb', '#keys.show .mbox'];
    const boxes = {};
    ids.forEach(q => { const b = vis(document.querySelector(q)); if (!b) return; boxes[q] = b; if (b.left < -1 || b.top < -1 || b.right > W + 1 || b.bottom > H + 1) out.push('FUERA ' + q + ' ' + [b.left, b.top, b.right, b.bottom].map(Math.round)); });
    const hit = (a, c) => boxes[a] && boxes[c] && !(boxes[a].right <= boxes[c].left + 1 || boxes[c].right <= boxes[a].left + 1 || boxes[a].bottom <= boxes[c].top + 1 || boxes[c].bottom <= boxes[a].top + 1);
    [['#tcard', '#composer'], ['#tcard', '#pinned'], ['#caption.show', '#tcard'], ['#caption.show', '#composer'], ['#hud .hl', '#hud .hr'], ['#clue.show', '#caption.show'], ['#hud .hl', '#clue.show']].forEach(([a, c]) => { if (hit(a, c)) out.push('PISA ' + a + ' × ' + c); });
    document.querySelectorAll('#tcard .tc-o').forEach(o => { const b = o.getBoundingClientRect(); if (b.height < 36) out.push('BOTÓN PEQUEÑO ' + Math.round(b.height)); });
    const m = vis(document.querySelector('#msgs')); if (m && document.querySelector('#stage').classList.contains('land') && m.height < 40) out.push('CHAT SIN SITIO ' + Math.round(m.height));
    return out;
  });
  if (r.length) { console.log('⚠️', tag, r); errs.push(...r.map(x => tag + ': ' + x)); }
};
await shot('00-inicio'); await check('inicio');
await p.fill('#sName', 'mod_alex'); await p.uncheck('#sVoice'); await p.evaluate(() => document.activeElement.blur());
await p.tap('#start .go'); await p.waitForTimeout(500); await shot('01-como-se-juega'); await check('howto');
await p.tap('#howGo');
const shots = new Set(); const t0 = Date.now(); let n = 0;
while (Date.now() - t0 < 8 * 60 * 1000) {
  const st = await p.evaluate(() => ({ turn: S.turn ? S.turn.T.id : null, waiting: E.waiting(), fin: S.finished, kind: S.turn ? (S.turn.choice ? 'choice' : S.turn.talk ? 'talk' : 'turn') : null, clue: document.querySelector('#clue').classList.contains('show'), cap: document.querySelector('#caption').classList.contains('show') }));
  if (st.fin) break;
  if (st.clue && !shots.has('clue')) { shots.add('clue'); await shot('04-pista'); await check('pista'); }
  if (st.cap && !st.turn && n % 15 === 0) await check('escena');
  n++;
  if (st.turn && st.waiting) {
    const id = st.turn;
    await check(id);
    if (['T0', 'T3', 'T13', 'decision', 'C1'].includes(id) && !shots.has(id)) { shots.add(id); await p.waitForTimeout(250); await shot('0' + ({ T0: '2-practica', T3: '3-puerta', T13: '5-persecucion', decision: '6-decision', C1: '7-charla' })[id]); }
    if (id === 'T3' && !shots.has('gag')) { shots.add('gag'); await p.tap('#tcard .tc-o:not([data-v="push"])'); await p.waitForTimeout(700); await shot('03b-error'); await check('gag'); }
    else if (st.kind === 'turn') await p.tap('#tcard .tc-o[data-v="' + (await p.evaluate(() => S.turn.T.verb)) + '"]');
    else await p.tap('#tcard .tc-o');
    await p.waitForTimeout(300);
  } else await p.waitForTimeout(150);
}
await p.waitForTimeout(1200); await shot('08-final'); await check('final');
await p.tap('#keysBtn').catch(() => {});
const rep = await p.evaluate(() => E.summary());
console.log('turnos:', rep.log.length, '· tiempo', Math.round((Date.now() - t0) / 1000), 's');
console.log('PROBLEMAS:', errs.length ? [...new Set(errs)] : 'ninguno');
await b.close();
