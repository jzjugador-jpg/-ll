/* EL AVANCE. Solo dibuja lo que el profe marcó o lo que la web comprobó. Sin tendencias inventadas: con pocas sesiones, se dice. */
const NIV = [['se escapó', 'not yet'], ['con ayuda', 'with help'], ['tú solo', 'on his own'], ['en tus frases', 'in his own sentences']];
const L = (es, en, i) => i ? en : es;                       // i = 1: hoja en inglés para la familia
let subAvance = 'alumno', globo = null;
const veces = id => (E.e[id] ? E.e[id].h.filter(x => x[1] === 3).length : 0);
const plural = (n, a, b) => n === 1 ? a : b;
function conGlobo(el, lineas) {
  const pon = () => { quitaGlobo(); globo = h('div', { class: 'globo', role: 'tooltip' }, lineas().map((t, i) => h(i ? 'span' : 'strong', {}, t))); document.body.append(globo); const r = el.getBoundingClientRect(), g = globo.getBoundingClientRect(); globo.style.left = Math.max(8, Math.min(innerWidth - g.width - 8, r.left + r.width / 2 - g.width / 2)) + 'px'; globo.style.top = (r.top - g.height - 8 < 4 ? r.bottom + 8 : r.top - g.height - 8) + scrollY + 'px'; };
  el.addEventListener('pointerenter', pon); el.addEventListener('focus', pon); el.addEventListener('pointerleave', quitaGlobo); el.addEventListener('blur', quitaGlobo); return el;
}
const quitaGlobo = () => { if (globo) globo.remove(); globo = null; };
const fechaDe = (f, i) => { const d = new Date(f); return isNaN(d) ? '' : d.toLocaleDateString(i ? 'en-US' : 'es-ES', { day: 'numeric', month: 'short' }); };
const leyenda = i => h('ul', { class: 'leyenda' }, [3, 2, 1, 0].map(n => h('li', {}, h('i', { class: 'niv n' + n }), i ? NIV[n][1] : NIV[n][0])), h('li', {}, h('i', { class: 'niv nx' }), L('todavía no ha salido', 'not seen yet', i)), ORDEN.some(porComprobar) ? h('li', {}, h('i', { class: 'niv n2 pc' }), L('a rayas: hace tiempo que no sale', 'striped: not checked for a while', i)) : null);
/* 116 palabras, una fila por sesión: es gráfica y tabla a la vez */
function mosaico(i) {
  return h('div', { class: 'mosaico' }, SES.filter(S => ORDEN.some(id => PALABRAS[id].ses === S.n)).map(S => h('div', { class: 'm-fila' }, h('span', { class: 'm-n' }, S.n), h('div', { class: 'm-pal' }, ORDEN.filter(id => PALABRAS[id].ses === S.n).map(id => {
    const P = PALABRAS[id], n = nivel(id), pc = porComprobar(id), u = ultimaVez(id);
    return conGlobo(h('button', { type: 'button', class: `tes n${n ?? 'x'}${pc ? ' pc' : ''}`, lang: 'es' }, P.es), () => [i ? `${P.es} · ${P.en}` : P.es, n == null ? L('todavía no ha salido', 'not seen yet', i) : (i ? NIV[n][1] : NIV[n][0]), ...(u ? [L('última vez: sesión ', 'last time: session ', i) + u] : []), ...(pc ? [L('hace tiempo que no sale: hay que comprobarla', 'not checked for a while', i)] : []), ...(E.w[id] && !(n >= 2) && E.w[id].c === 1 ? [L('la entiende', 'he understands it', i)] : [])]);
  })))));
}
function barras(filas, max, i) {
  return h('div', { class: 'barras' }, filas.map(([et, v, sub, tip]) => conGlobo(h('div', { class: 'b-fila', tabindex: '0' }, h('div', { class: 'b-et' }, h('strong', { lang: 'es' }, et), sub ? h('span', {}, sub) : null), h('div', { class: 'b-riel' }, h('i', { style: `width:${max ? v / max * 100 : 0}%` }), h('b', {}, v))), () => [et, tip])));
}
function usoEstr(i) {
  const us = ESTR_ORDEN.filter(id => E.e[id]).map(id => [id, veces(id), E.e[id].h.length]).sort((a, b) => b[1] - a[1] || b[2] - a[2]);
  if (!us.length) return h('p', { class: 'vacio' }, L('Aquí saldrán tus estructuras cuando las uses en una sesión.', 'His sentence patterns will show here after the first sessions.', i));
  const f = ([id, v, t]) => [ESTR[id].es, v, i ? ESTR[id].en : ESTR[id].ej, i ? `${v} times on his own, out of ${t} tries` : `${v} ${plural(v, 'vez', 'veces')} tú solo, de ${t} ${plural(t, 'intento', 'intentos')}`], max = Math.max(1, us[0][1]);
  const corte = us.length > 6 ? Math.ceil(us.length / 2) : us.length, no = ESTR_ORDEN.filter(id => !E.e[id]);
  return h('div', { class: 'dos-col' }, h('div', {}, h('h4', {}, L('Las que más usas solo', 'Uses most on his own', i)), barras(us.slice(0, corte).map(f), max, i)), h('div', {}, us.length > corte ? [h('h4', {}, L('Las que menos', 'Uses least', i)), barras(us.slice(corte).map(f), max, i)] : null, no.length ? h('p', { class: 'aun' }, h('strong', {}, L('Todavía no han salido: ', 'Not practiced yet: ', i)), no.map(id => ESTR[id].es).join(' · ')) : null));
}
function frasesBox(i) {
  const F = E.frases; if (!F.length) return h('p', { class: 'vacio' }, L('Aún no hay frases tuyas apuntadas. La primera sale en tu primera defensa.', 'No sentences written down yet. The first one comes from his first defense.', i));
  const n = t => t.trim().split(/\s+/).length, larga = F.reduce((a, b) => n(b.t) > n(a.t) ? b : a), l = F[0] === larga ? [[larga, L('La primera', 'The first one', i)]] : [[F[0], L('La primera', 'The first one', i)], [larga, L('La más larga', 'The longest', i)]];
  return h('div', { class: 'citas' }, l.map(([f, q]) => h('figure', {}, h('figcaption', {}, `${q} · ${L('sesión', 'session', i)} ${f.s} · ${n(f.t)} ${L('palabras', 'words', i)}`), h('blockquote', { lang: 'es' }, f.t))));
}
/* las mismas 40 palabras, primer día y último */
function lasCuarenta() { const ids = MEDIDA.flat(), m = (id, s) => { const x = E.w[id] && E.w[id].h.find(y => y[3] === 'm' && y[0] === s); return x ? x[1] : null; }; const c = s => { const l = ids.map(id => m(id, s)).filter(x => x != null); return l.length ? [l.filter(x => x === 3).length, l.filter(x => x === 2).length, l.filter(x => x === 1).length, l.length] : null; }; return { a: c(1), z: c(16), ids, m }; }
function antesDespues(i) {
  const { a, z } = lasCuarenta(); if (!a) return h('p', { class: 'vacio' }, L('El primer día se miden 40 palabras. El último, las mismas 40.', 'On day one we check 40 words. On the last day, the same 40.', i));
  const fila = (et, c) => h('div', { class: 'ad' }, h('strong', {}, et), c ? h('div', { class: 'apil', role: 'img', 'aria-label': `${c[0]}, ${c[1]}, ${c[2]}` }, [['n2', c[0]], ['n1', c[1]], ['n0', c[2]]].filter(x => x[1]).map(([k, v]) => h('i', { class: 'niv ' + k, style: `flex:${v}` }, v))) : h('div', { class: 'apil hueco' }, L('Sesión 16', 'Session 16', i)));
  return h('div', {}, fila(L('Primer día', 'First day', i), a), fila(L('Último día', 'Last day', i), z), h('ul', { class: 'leyenda abajo' }, [[2, 'solo', 'on his own'], [1, 'con ayuda', 'with help'], [0, 'no salió', 'not yet']].map(([n, es, en]) => h('li', {}, h('i', { class: 'niv n' + n }), L(es, en, i)))));
}
const entiendeDice = i => { const c = cuenta(); return barras([[L('Entiende', 'Understands', i), c.ent, '', L('oye la palabra y encuentra la foto, o la dice', 'finds the picture when he hears it, or says it', i)], [L('Dice sin ayuda', 'Says on his own', i), c.dice, '', L('mira la foto y dice la palabra, sin pistas', 'sees the picture and says the word, no hints', i)]], c.total, i); };
/* nivel de cada estructura al terminar cada sesión; hueco = ese día no salió */
function calor() {
  const ses = Array.from({ length: 16 }, (_, i) => i + 1), us = ESTR_ORDEN.filter(id => E.e[id]); if (!us.length) return h('p', { class: 'vacio' }, 'Todavía no hay datos.');
  return h('div', { class: 'rueda' }, h('table', { class: 'calor' }, h('thead', {}, h('tr', {}, h('th', {}, 'Estructura'), ses.map(s => h('th', { scope: 'col' }, s)))), h('tbody', {}, us.map(id => h('tr', {}, h('th', { scope: 'row', lang: 'es' }, ESTR[id].es), ses.map(s => { const x = E.e[id].h.filter(y => y[0] === s); return h('td', {}, x.length ? conGlobo(h('span', { class: 'cel n' + x[x.length - 1][2], tabindex: '0' }, x[x.length - 1][2]), () => [`${ESTR[id].es} · sesión ${s}`, NIV[x[x.length - 1][2]][0], 'marcas: ' + x.map(y => y[1]).join(', ')]) : null); }))))));
}
const bloque = (t, sub, ...c) => h('section', { class: 'bloque' }, h('h3', {}, t), sub ? h('p', { class: 'sub' }, sub) : null, c);
function vistaAlumno() {
  const c = cuenta(), baja = ORDEN.filter(id => { const w = E.w[id]; if (!w) return false; const l = w.h.filter(x => x[3] !== 'c'); return l.length > 1 && l[l.length - 1][2] < l[l.length - 2][2]; });
  return [h('div', { class: 'heroe' }, h('p', { class: 'cifra' }, h('b', {}, c.dice), h('span', {}, ` de ${c.total} palabras las dices tú solo`)), h('p', {}, c.vistas === c.total ? 'Ya han salido todas.' : c.vistas ? `Han salido ${c.vistas}. Las demás te esperan en su sesión.` : 'Empieza la primera sesión y esto se llena.')),
    bloque('Tus palabras', 'Una fila por sesión. Cuanto más oscura, más tuya. Toca una para ver su historia.', leyenda(0), mosaico(0)),
    baja.length ? bloque('Se escaparon', 'Las sabías y la última vez no salieron. Vuelven solas en el próximo rescate.', h('p', { class: 'chips', lang: 'es' }, baja.map(id => h('span', {}, PALABRAS[id].es)))) : null,
    bloque('Cómo construyes tus frases', 'Veces que has usado cada estructura sin ayuda.', usoEstr(0)),
    bloque('Tus frases', null, frasesBox(0)), bloque('Las mismas 40 palabras', null, antesDespues(0))];
}
function vistaProfe() {
  const mins = s => Math.max(1, Math.round(s / 60));
  return [bloque('Sesiones', null, E.hechas.length ? h('div', { class: 'rueda' }, h('table', { class: 'tabla' }, h('thead', {}, h('tr', {}, ['Sesión', 'Fecha', 'Minutos', 'Suben', 'Bajan', 'Miró el significado'].map(t => h('th', {}, t)))), h('tbody', {}, E.hechas.map(x => h('tr', {}, h('td', {}, `${x.n} · ${nom(SES[x.n - 1].t[0])}`), h('td', {}, fechaDe(x.f)), h('td', {}, mins(x.seg)), h('td', {}, x.sube.map(id => PALABRAS[id].es).join(', ') || '–'), h('td', {}, x.baja.map(id => PALABRAS[id].es).join(', ') || '–'), h('td', {}, x.sig)))))) : h('p', { class: 'vacio' }, 'Todavía no hay sesiones cerradas.')),
    bloque('Estructuras por sesión', 'Nivel con el que terminó cada día, según sus cuatro últimas veces. El hueco es que ese día no salió. 0 no sale · 1 con ayuda · 2 solo · 3 en una frase suya.', calor()),
    bloque('Entiende y dice', 'De las 116. «Entiende» lo mide la web en «Atrápala»; «dice» lo marcas tú.', entiendeDice(0)),
    bloque('Palabra por palabra', 'Marcas en orden: 1 no salió, 2 con ayuda, 3 solo. F: en una frase suya.', h('div', { class: 'rueda' }, h('table', { class: 'tabla' }, h('thead', {}, h('tr', {}, ['Palabra', 'Nivel', 'Marcas (sesión)', 'La entiende', 'Vuelve en'].map(t => h('th', {}, t)))), h('tbody', {}, ORDEN.filter(id => E.w[id]).map(id => { const w = E.w[id]; return h('tr', {}, h('td', { lang: 'es' }, PALABRAS[id].es), h('td', {}, w.n == null ? '–' : `${w.n} · ${NIV[w.n][0].replace('tú solo', 'solo').replace('tus', 'sus')}`), h('td', {}, w.h.filter(x => x[3] !== 'c').map(x => `${x[3] === 'f' ? 'F' : x[1]} (${x[0]})`).join(' ')), h('td', {}, entiende(id) ? 'sí' : w.c === 0 ? 'todavía no' : '–'), h('td', {}, w.t > 16 || E.sig > 16 ? '–' : 'sesión ' + Math.max(w.t, sesion()))); }))))),
    bloque('Todas sus frases', null, E.frases.length ? h('ol', { class: 'lista-frases' }, E.frases.map(f => h('li', {}, h('span', { lang: 'es' }, f.t), h('small', {}, `Sesión ${f.s} · ${f.solo ? 'solo' : 'con ayuda'}${f.e.length ? ' · ' + f.e.map(id => ESTR[id].es).join(', ') : ''}`)))) : h('p', { class: 'vacio' }, 'Ninguna todavía.'))];
}
function vistaMadre() {
  const c = cuenta(), n = E.hechas.length;
  return [h('div', { class: 'heroe' }, h('p', { class: 'cifra' }, h('b', {}, c.dice), h('span', {}, ` of ${c.total} words he now says on his own, with no hints`)), h('p', {}, n ? `${n} of 16 sessions done. ${n < 4 ? 'It is early: these are first readings, not a trend.' : ''}` : 'The first session has not been closed yet.'), h('div', { class: 'acciones' }, h('button', { type: 'button', class: 'bt rojo', onclick: () => guardaImagen() }, 'Save as image'))),
    bloque('Understanding comes before speaking', 'People usually recognize a word before they can say it. Both numbers matter.', entiendeDice(1)),
    bloque('Word by word', 'One row per session. The darker the tile, the more the word is his. A level can go down if a word does not come back when we check it; that word then returns in the next session.', leyenda(1), mosaico(1)),
    bloque('The same 40 words, first day and last', null, antesDespues(1)),
    bloque('How he builds sentences', 'Times he used each pattern on his own.', usoEstr(1)), bloque('In his own words', 'Written down exactly as he said them.', frasesBox(1)),
    h('p', { class: 'pie' }, 'Every mark is made by his teacher during the live session: it didn’t come out, with help, or on his own. The picture check is scored by the page.')];
}
function verAvance() {
  const V = [['alumno', 'Tu avance', vistaAlumno], ['profe', 'Para el profe', vistaProfe], ['madre', 'For the family', vistaMadre]];
  return h('div', { class: 'avance', lang: subAvance === 'madre' ? 'en' : 'es' }, h('div', { class: 'subtabs', role: 'tablist' }, V.map(([k, t]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(subAvance === k), onclick: () => { subAvance = k; pinta(); } }, t))), V.find(v => v[0] === subAvance)[2]());
}
/* la hoja de la familia como imagen, letra grande, para mandarla por mensaje */
async function guardaImagen() {
  try {
    await document.fonts.ready; const c = cuenta(), W = 1200, C = document.createElement('canvas'), g = C.getContext('2d'); let H = 2400; C.width = W; C.height = H;
    const css = getComputedStyle(document.documentElement), col = k => css.getPropertyValue(k).trim(), M = 64, T = '#14161A', S = '#565B63';
    const f = (t, z, k = 500, fam = 'Archivo') => { g.font = `${k} ${z}px ${fam}, sans-serif`; return t; };
    const parte = (t, an) => { const r = []; let l = ''; t.split(/\s+/).forEach(p => { if (g.measureText(l + ' ' + p).width > an && l) { r.push(l); l = p; } else l = l ? l + ' ' + p : p; }); r.push(l); return r; };
    const pinta1 = () => {
      let y = 0; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.fillStyle = col('--amarillo'); g.fillRect(0, 0, W, 250); g.fillStyle = col('--rojo'); f('', 44, 400, 'Anton'); g.fillRect(M, 44, g.measureText('El Maullido').width + 44, 66); g.fillStyle = '#fff'; g.textBaseline = 'middle'; f('', 44, 400, 'Anton'); g.fillText('El Maullido', M + 22, 79);
      g.fillStyle = T; f('', 52, 400, 'Anton'); g.fillText('Spanish progress', M, 178); f('', 28); g.textAlign = 'right'; g.fillText(`${E.hechas.length} of 16 sessions · ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`, W - M, 180); g.textAlign = 'left';
      y = 340; g.fillStyle = T; f('', 120, 800); g.fillText(String(c.dice), M, y); const an = g.measureText(String(c.dice)).width; f('', 34, 600); g.fillText(`of ${c.total} words he says on his own`, M + an + 24, y - 20); g.fillStyle = S; f('', 28); g.fillText(`He understands ${c.ent}.`, M + an + 24, y + 26); y += 100;
      const tit = t => { g.fillStyle = T; f('', 38, 400, 'Anton'); g.fillText(t, M, y); y += 46; };
      tit('Word by word'); let x = M; [3, 2, 1, 0, 'x'].forEach(n => { caja(x, y - 14, 28, 28, n); g.fillStyle = S; f('', 24); const t = n === 'x' ? 'not seen yet' : NIV[n][1]; g.fillText(t, x + 38, y + 1); x += 38 + g.measureText(t).width + 30; }); y += 40;
      SES.forEach(Z => { const ids = ORDEN.filter(id => PALABRAS[id].ses === Z.n); if (!ids.length) return; const w = (W - 2 * M - 40) / ids.length; g.fillStyle = S; f('', 22, 600); g.fillText(String(Z.n), M, y + 21); ids.forEach((id, k) => { const n = nivel(id) ?? 'x', X = M + 40 + k * w; caja(X, y, w - 4, 42, n); g.fillStyle = n === 2 || n === 3 ? '#fff' : T; let z = 20; f('', z, 600); while (g.measureText(PALABRAS[id].es).width > w - 14 && z > 11) f('', --z, 600); g.textAlign = 'center'; g.fillText(PALABRAS[id].es, X + (w - 4) / 2, y + 22); g.textAlign = 'left'; }); y += 46; }); y += 44;
      const us = ESTR_ORDEN.filter(id => E.e[id]).map(id => [id, veces(id)]).sort((a, b) => b[1] - a[1]).slice(0, 6);
      if (us.length) { tit('Sentence patterns he uses most'); const max = Math.max(1, us[0][1]); us.forEach(([id, v]) => { g.fillStyle = T; f('', 26, 700); g.fillText(ESTR[id].es, M, y); g.fillStyle = S; f('', 22); g.fillText(ESTR[id].en, M, y + 28); const X = M + 420, w = (W - M - X - 60) * v / max; g.fillStyle = col('--n2'); g.beginPath(); g.roundRect(X, y - 6, Math.max(2, w), 24, [0, 4, 4, 0]); g.fill(); g.fillStyle = T; f('', 26, 700); g.fillText(String(v), X + w + 14, y + 7); y += 66; }); y += 20; }
      if (E.frases.length) { const l = E.frases.reduce((a, b) => b.t.length > a.t.length ? b : a); tit('In his own words'); g.fillStyle = T; f('', 32, 600); parte('“' + l.t + '”', W - 2 * M).slice(0, 6).forEach(t => { g.fillText(t, M, y); y += 44; }); g.fillStyle = S; f('', 24); g.fillText('Session ' + l.s, M, y); y += 50; }
      g.fillStyle = S; f('', 22); g.fillText('Marks are made by his teacher during each live session.', M, y + 10); return y + 60;
    };
    const caja = (X, Y, w, hh, n) => { g.beginPath(); g.roundRect(X, Y, w, hh, 5); if (n === 'x') { g.strokeStyle = '#B9BDC4'; g.lineWidth = 1.5; g.stroke(); } else { g.fillStyle = col('--n' + n); g.fill(); } };
    H = Math.ceil(pinta1()); C.height = H; pinta1();
    const b = await new Promise(r => C.toBlob(r, 'image/png')); await guardaComo('spanish-progress.png', b, 'image/png'); aviso('Image saved.');
  } catch (e) { aviso(textoError(e, 1), 1); }
}
