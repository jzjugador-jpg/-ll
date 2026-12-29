/* ¿Se enseña todo antes de pedirlo? Recorre cada clase en orden y avisa de lo que el alumno tiene que decir o entender sin que nadie se lo haya presentado.
   Uso: node audita.js en|es|fr|ja [todo]   (todo: enseña también cuántas palabras nuevas trae cada parte) */
const ID = process.argv[2] || 'en', D = `../cursos/${ID}/`, G = require('../js/gramatica.js'); Object.assign(global, G, { S: {} }); Object.assign(global, require(D + 'lengua.js')); Object.assign(global, require(D + 'historia.js')); Object.assign(global, require(D + 'escenas.js')); Object.assign(global, require(D + 'guion.js'));
const tok = t => String(t).replace(/\{[NC]\}/g, '').toLowerCase().replace(/[’`]/g, "'").split(/\s+/).map(w => w.replace(/[^\p{L}\p{M}ー'-]/gu, '').trim()).filter(Boolean), T = i => CARTA[i] ? CARTA[i].t : i;
let mal = 0, sinDic = new Set(); const ko = (...a) => { mal++; console.log('MAL', ...a); }, dic = t => tok(t).forEach(w => { if (!DIC[w] && !NOMBRES.has(w)) sinDic.add(w); });
const NOMBRES = new Set([...Object.values(VAR).flatMap(v => tok(v.nom)), ...Object.values(typeof NOMB === 'undefined' ? {} : NOMB).flatMap(tok), ...Object.keys(GENTE), ...tok('ávila texas jersey caracas maracaibo canaima lyon paris'), ...PAISES.flatMap(p => tok(p[0]))]);
for (const x of Object.keys(VAR)) { global.S = { x, n: 'Ana', c: PAISES[0][0], h: [], o: [], d: 0, fin: 'no' }; const sabe = new Set(), ve = t => tok(t).forEach(w => sabe.add(w)), cartas = new Set(['name']); let uno = x === Object.keys(VAR)[0];
  for (const c of CLASES(x, S)) { let parte = '', n = 0; if (uno && process.argv[3]) console.log(`\n${c.id} ${c.sub}`); c.pasos.forEach(p => {
    const pide = [], falta = [];
    if (!p) return ko(c.id, 'paso que no existe');
    if (p.k === 'parte') { parte = p.n; if (uno && process.argv[3]) console.log(`  ${p.i}. ${p.n}`); }
    if (p.k === 'aprende') { p.w.forEach(([a, es, , e]) => { if (!es && !CARTA[a]) ko(c.id, parte, 'sin significado', a); cartas.add(a); ve(T(a)); Object.keys(CARTA).forEach(i => CARTA[i].t.toLowerCase() === T(a).toLowerCase() && cartas.add(i)); if (e) ve(e[0]); }); if (uno && process.argv[3]) console.log('     ' + p.w.map(w => T(w[0])).join(' · ')); if (p.w.length > 6) ko(c.id, parte, 'demasiadas juntas', p.w.length); }
    if (p.k === 'explica') { (p.e || []).forEach(e => ve(e[0])); if (!p.v) ko(c.id, parte, 'explicación sin escena:', p.t); dichos(p.v).forEach(d => { ve(d.t); dic(d.t); }); }
    if (p.k === 'practica') p.r.forEach(e => { if (e[0] === 'h') { pide.push(conHueco(e[1], e[3])); if (e[4].includes(e[3])) ko(c.id, parte, 'respuesta repetida', e); } if (e[0] === 'o' || e[0] === 'e') pide.push(e[1]); if (e[0] === 'q' && (!e[4] || e[3].includes(e[2]))) ko(c.id, parte, 'pregunta mal hecha', e[1]); if (e[0] === 'e' && e[3].includes(e[2])) ko(c.id, 'opción repetida', e); });
    if (p.k === 'cartas') p.mano.forEach(i => cartas.has(i) || tok(T(i)).every(w => sabe.has(w)) || falta.push('carta ' + T(i))); if (p.k === 'mano') p.mano.forEach(i => cartas.has(i) || tok(T(i)).every(w => sabe.has(w)) || falta.push('carta ' + T(i))); if (p.k === 'meta' && p.m === 'foco') p.items.forEach(i => ve(i[1]));
    if (p.k === 'charla') p.turnos.forEach(t => { (t.r || []).forEach(r => pide.push(r[0])); pide.push(t.t); });
    if (p.k === 'reparto') Object.values(REP[p.de || 1].pide(REP[p.de || 1].n)).forEach(f => pide.push(f[0])); if (p.k === 'duenos') DUENOS[p.de].r.forEach(r => pide.push(r[1]));
    const f = [...falta, ...new Set(pide.flatMap(tok).filter(w => !sabe.has(w) && !NOMBRES.has(w)))]; if (f.length) { ko(`clase ${c.id} · ${parte} · ${p.k}${p.m || ''}:`, f.join(' ')); pide.forEach(ve); }
    if (p.k === 'escena') p.b.forEach(v => dic(v[3])); if (p.k === 'charla') p.turnos.forEach(t => { dic(t.t); if (t.luego) dic(t.luego[0]); });
  }); }
}
Object.values(RAROS).flat().forEach(r => dic(r[1]));
if (sinDic.size) console.log('SIN DICCIONARIO', [...sinDic].join(' ')); console.log(ID, mal ? mal + ' avisos' : 'todo se enseña antes de pedirse');
