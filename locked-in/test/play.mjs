// Juega LOCKED IN de principio a fin y saca capturas de los momentos clave.
// Uso: node test/play.mjs <carpeta_salida> [land|port] [help|run] [velocidad]
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || 'docs/capturas';
const mode = process.argv[3] || 'land';
const branch = process.argv[4] || 'help';
const speed = process.argv[5] || '4';
fs.mkdirSync(out, { recursive: true });
const vp = mode === 'port' ? { width: 720, height: 1280 } : { width: 1280, height: 720 };
const b = await chromium.launch();
const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1 });
const errs = [];
p.on('pageerror', e => errs.push('pageerror: ' + e.message));
p.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errs.push('console: ' + m.text()); });
await p.goto('file://' + path.resolve('dist/locked-in.html') + '?fast=' + speed);
await p.waitForFunction(() => window.__ready);
await p.waitForTimeout(800);
const shot = async n => { await p.screenshot({ path: `${out}/${mode}-${n}.jpg`, quality: 82 }); console.log('📸', n); };
await shot('00-inicio');
await p.fill('#sName', 'mod_alex');
await p.selectOption('#sLevel', 'A2');
await p.uncheck('#sVoice');
await p.click('#start .go');
await p.waitForTimeout(500); await shot('00b-como-se-juega');
await p.click('#howGo');
// respuestas: primero un error para ver gags en algunos turnos
const plan = {
  T3: ['pull the door', null], T10: ['turn on the lights', null], T5: ['eat the key', null], T12: ['walk', null],
  decision: [branch === 'help' ? 'Help him!' : 'Run!'],
  C1: ['I would run because I am fast'], C2: ['Yes, in a lift'], C3: ['No, I can\'t']
};
const used = {};
const shots = new Set();
const t0 = Date.now();
let last = '';
while (Date.now() - t0 < 9 * 60 * 1000) {
  const st = await p.evaluate(() => ({ turn: S.turn ? S.turn.T.id : null, waiting: E.waiting(), fin: S.finished, z: W.cam.z, loc: W.loc, kind: S.turn ? (S.turn.choice ? 'choice' : S.turn.talk ? 'talk' : 'turn') : null }));
  if (st.fin) break;
  if (st.z > 3 && st.loc === 'office' && !shots.has('cctv')) { shots.add('cctv'); await p.waitForTimeout(500); await shot('03-camara-seguridad'); }
  if (st.loc === 'study' && st.turn === 'T2' && !shots.has('gancho')) { shots.add('gancho'); await shot('01-gancho'); }
  if (st.turn && st.waiting) {
    const id = st.turn; used[id] = used[id] || 0;
    if (id === 'T1' && !shots.has('t1')) { shots.add('t1'); await p.waitForTimeout(300); await shot('01b-tu-turno'); }
    if (id === 'T13' && !shots.has('chase')) { shots.add('chase'); await shot('04-persecucion'); }
    if (st.kind === 'choice' && !shots.has('dec')) { shots.add('dec'); await shot('05-decision'); }
    const list = plan[id];
    let ans = list && list[used[id]] !== undefined ? list[used[id]] : null;
    if (ans === null || ans === undefined) ans = await p.evaluate(() => E.modelFor(S.turn.T, S.level));
    used[id]++;
    if (id !== last) console.log(id, '→', ans); last = id;
    if (['T2', 'T7', 'T18'].includes(id)) await p.click('#tcard .tc-o[data-v="' + (await p.evaluate(() => S.turn.T.verb)) + '"]');
    else if (id === 'T9' && used[id] === 1) await p.click('#tcard .tc-o:not([data-v="hide"])');
    else { await p.fill('#inp', ans); await p.press('#inp', 'Enter'); }
    if (id === 'T3' && used[id] === 1) { await p.waitForTimeout(900); await shot('02-gag-literal'); }
    if (id === 'T10' && used[id] === 1) { await p.waitForTimeout(500); await shot('02b-gag-luces'); }
    await p.waitForTimeout(400);
  } else await p.waitForTimeout(200);
}
await p.waitForTimeout(1500);
await shot('06-final-highlights');
await p.keyboard.press('r'); await p.waitForTimeout(500);
await shot('07-informe');
const rep = await p.evaluate(() => E.summary());
fs.writeFileSync(`${out}/${mode}-${branch}-informe.json`, JSON.stringify(rep, null, 2));
console.log('turnos registrados:', rep.log.length, '· nivel final:', rep.level, '· decisión:', rep.decision);
console.log('tiempo real (x' + speed + '):', Math.round((Date.now() - t0) / 1000), 's');
console.log('ERRORES:', errs.length ? [...new Set(errs)].slice(0, 30) : 'ninguno', errs.length);
await b.close();
