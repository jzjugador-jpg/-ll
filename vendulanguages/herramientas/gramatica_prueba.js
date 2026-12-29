/* ¿Se puede resolver cada reto de cartas? ¿y qué respuestas raras son también frases? Uso: node gramatica_prueba.js en|es|fr|ja */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), D = `cursos/${process.argv[2] || 'en'}/`, lee_ = f => fs.readFileSync(path.join(R, f), 'utf8').replace(/^if \(typeof module.*$/m, '');
const S = { n: 'Ana', x: '', c: '' }; const M = new Function('S', [D + 'lengua.js', 'js/gramatica.js', D + 'escenas.js', D + 'historia.js', D + 'guion.js'].map(lee_).join('\n') + ';return {VAR,CARTA,CLASES,posibles,cumple,resoluble,responde,PELIS,VARIAS,VOCAB,FR,REP,RAROS,PERDIDOS,MAL,UNIDADES,TRAD,DICE}')(S);
let mal = 0; const ko = (...a) => { mal++; console.log('MAL', ...a); };
for (const x of Object.keys(M.VAR)) { S.x = x; for (const c of M.CLASES(x, {})) for (const p of c.pasos) {
  const mira = (mano, r) => { for (const i of mano) if (!M.CARTA[i]) ko(c.id, 'no hay carta', i); const P = M.posibles(mano), b = P.filter(l => M.cumple(l, r.ok)); if (!b.length) ko(c.id, r.meta); for (const l of P) { const z = M.responde(l, r); if (!z || !z[1] || !z[2] || /undefined/.test(z.join(' '))) ko(c.id, l.t, z); } if (x === Object.keys(M.VAR)[0]) console.log(c.id, [...new Set(b.map(l => l.t))].join(' / '), '· otras:', [...new Set(P.filter(l => !M.cumple(l, r.ok)).map(l => l.t))].slice(0, 6).join(' ')); };
  if (p.k === 'cartas') mira(p.mano, p); if (p.k === 'mano') { p.retos.forEach(r => mira(p.mano, r)); if (!M.resoluble(p.mano, p.retos.map(r => r.ok))) ko(c.id, 'la mano no tiene solución'); const tr = M.posibles(p.mano).filter(l => M.cumple(l, p.retos[0].ok)).some(l => { const q = p.mano.slice(); l.sec.forEach(i => q.splice(q.indexOf(i), 1)); return !M.resoluble(q, p.retos.slice(1).map(r => r.ok)); }); console.log(c.id, 'mano: ¿hay trampa en el primero?', tr); }
  if (p.b) for (const b of p.b) if (Array.isArray(b) && b[5]?.peli && !M.PELIS[b[5].peli.split('_')[0]]) ko('peli', b[5].peli);
} }
for (const k of Object.values(M.VOCAB).flat()) if (!M.CARTA[k]) ko('vocab', k);
console.log(mal ? mal + ' fallos' : 'todo se puede resolver');
