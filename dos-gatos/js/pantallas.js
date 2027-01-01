/* LAS PANTALLAS DE UNA CLASE. Todas funcionan igual: tocar (se puede cambiar) → Comprobar → qué pasó → Continuar.
   Cada pantalla guarda su propio estado en p.s, así «Atrás» y el archivo la dejan como estaba. */
const cl = () => CLASES[E.cur.n], pant = () => E.cur.l[E.cur.i];
const une = l => { const t = l.map(nom).join(' ').replace(/\s+,/g, ','); return t[0].toUpperCase() + t.slice(1) + (/[.?!]$/.test(t) ? '' : '.'); };
/* colorea las palabras del día; si hay comillas, solo lo que va dentro */
const color = f => {
  const e = (cl().e || []).map(k => ESTR[k]), rx = new RegExp(`(?<!\\p{L})(${e.flatMap(x => x.w).join('|')})(?!\\p{L})`, 'iu');
  if (!e.length) return [f];
  const pinta1 = t => t.split(rx).filter(Boolean).map(x => { const z = e.find(q => q.w.includes(x.toLowerCase())); return z ? h('span', { class: 'c' + z.c }, x) : x; });
  return f.includes('«') ? f.split(/(«[^»]*»)/).filter(Boolean).flatMap(x => x[0] === '«' ? pinta1(x) : [x]) : pinta1(f);
};
const txc = (par, cls) => h('p', { class: 't ' + cls }, h('span', { class: 'es', lang: 'es' }, color(nom(par[0]))), h('span', { class: 'en', lang: 'en' }, nom(par[1])));
const B = (par, fn, cls = '', at = {}) => h('button', { type: 'button', class: 'b ' + cls, onclick: fn, ...at }, tx(par, 'span'));
const altavoz = v => { const b = h('button', { type: 'button', class: 'alta', 'aria-label': 'Escuchar', onclick: () => suena(vozDe(v)) }); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="#fff"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>'; return b; };
/* guarda el PRIMER intento: lo que se repita después no lo borra */
const prueba = (k, x) => { if (!E.cur.ev[k]) E.cur.ev[k] = x; };
const BIEN = [['¡Eso es!', 'That’s it!'], ['¡Bien!', 'Good!'], ['¡Clavada!', 'Nailed it!']], bien = id => BIEN[semilla(id) % 3];
/* la pista enseña las tres comparaciones del día de esa frase; si mezcla días, solo las que hacen falta */
const suyas = x => x.ve ? Object.keys(x.ve) : [x.e], grupo = x => { const g = new Set(suyas(x).map(k => ESTR[k].g)); return g.size === 1 ? [...g][0] : 0; };
const pistas = x => h('div', { class: 'pistas' }, Object.keys(ESTR).filter(k => grupo(x) ? ESTR[k].g === grupo(x) : suyas(x).includes(k)).map(k => ESTR[k]).map(e => h('span', { class: 'p1' }, h('img', { src: urlEmoji(e.i), alt: '' }), h('span', {}, h('b', { class: 'c' + e.c }, e.es), ': ', h('span', { class: 't', style: 'display:inline' }, h('span', { class: 'es' }, e.ej[0]), h('span', { class: 'en' }, e.ej[1]))))));

/* nota de una respuesta: a la primera 1; a la segunda, o con pista, media; si hubo que enseñarla, 0 */
function anota(p, ok, x) {
  const s = p.s, v = ok ? (s.n || s.pista ? .5 : 1) : 0;
  const val = o => Object.fromEntries(Object.keys(o).map(k => [k, s.mal1 && s.mal1[k] === 1 && !s.pista ? 1 : v]));
  prueba(p.id + (p.rep ? '+' : ''), { ...x, ...(x.e ? { e: p.rep ? Object.fromEntries(Object.keys(x.e).map(k => [k, ok ? .5 : 0])) : val(x.e) } : {}) });
}
/* comprobar común: bien → fin; primer fallo → «¿Estás seguro?» y puede cambiarla; si insiste, ve qué pasa con esa frase; segundo fallo → se enseña */
function comprueba(p, ok, x, mal1) {
  const s = p.s; s.c = 1;
  if (ok) { s.fin = 1; anota(p, true, x); ding(); }
  else { if (!s.n && mal1) s.mal1 = mal1; s.n = (s.n || 0) + 1; if (s.n >= 2) { clonc(); s.fin = 2; anota(p, false, x); } else { s.duda = 1; nota([[440, 0, .14], [523, .13, .2]]); } }
  pinta();
}
const pieEj = (p, listo, probar, d) => {
  const s = p.s;
  if (s.fin === 1) return { cl: 'bien', dice: [h('strong', {}, tx(bien(p.id), 'span')), d.bien], bot: [B(['Continuar', 'Continue'], sigue, 'pri gr')] };
  if (s.fin === 2) return { cl: 'mal', dice: [h('strong', {}, tx(p.vuelve ? ['Era esta. Vuelve al final.', 'This was it. It comes back later.'] : ['Era esta.', 'This was it.'], 'span')), d.era], bot: [B(['Continuar', 'Continue'], sigue, 'pri gr')] };
  if (s.duda) return seguro(p, d.duda || ['Léela en voz alta. ¿Te suena bien?', 'Read it out loud. Does it sound right?'], d.oir);
  if (s.c) return { cl: 'mal', dice: [h('strong', {}, tx(['Casi.', 'Almost.'], 'span')), d.mal], bot: [B(['Otra vez', 'Try again'], () => { s.c = 0; d.limpia && d.limpia(); pinta(); }, 'pri gr')] };
  return { dice: s.pista && !d.sinPista ? [pistas(d.x)] : p.rep ? [tx(['Esta se te escapó antes. Otra oportunidad.', 'You missed this one before. Another chance.'], 'p')] : [], bot: [d.sinPista ? null : B(['Pista', 'Hint'], () => { s.pista = 1; pinta(); }, 'lig', { disabled: !!s.pista }), d.extra, B(['Comprobar', 'Check'], probar, 'pri gr', { disabled: !listo })] };
};

/* la duda: no dice cuál está mal. Cambiarla deja todo como estaba para tocarlo; insistir enseña qué pasa. */
const seguro = (p, par, cambia) => ({ cl: 'duda', dice: [h('strong', {}, tx(['¿Estás seguro?', 'Are you sure?'], 'span')), tx(par, 'span')], bot: [B(['Sí, seguro', 'Yes, I’m sure'], () => { p.s.duda = 0; clonc(); pinta(); }, 'lig'), B(['Quiero cambiar', 'Let me change it'], () => { p.s.duda = 0; p.s.c = 0; cambia && cambia(); pinta(); }, 'pri gr')] });
/* ---------- una por tipo de ejercicio ---------- */
const EJ = {
  escucha: {
    entra: x => suena(vozDe(x.v)),
    ver(p, x) {
      const s = p.s, ok = x.no.indexOf(null), ord = baraja([0, 1, 2], semilla(x.id));
      return h('div', { class: 'solo' }, h('div', { class: 'oye' }, altavoz(x.v), h('div', {}, tx(x.resp ? ['Escucha la pregunta y elige la respuesta', 'Listen to the question and choose the answer'] : ['Escucha y elige la foto', 'Listen and choose the picture'], 'p', 'orden'), s.vista || s.fin ? txc(x.f, 'preg') : tx(['¿Qué foto es?', 'Which picture is it?'], 'p', 'preg'))),
        h('div', { class: 'fotos' }, ord.map((o, k) => h('button', { type: 'button', class: 'foto' + (s.fin && o === ok ? ' si' : s.c && !s.duda && s.o === o ? ' no' : s.o === o ? ' sel' : ''), disabled: !!s.c, 'aria-label': 'Foto ' + (k + 1), 'aria-pressed': String(s.o === o), onclick: () => { s.o = o; pinta(); } }, dib(x.o[o])))));
    },
    pie(p, x) {
      const s = p.s, ok = x.no.indexOf(null);
      return pieEj(p, s.o != null, () => comprueba(p, s.o === ok, { t: 'rec', e: { [x.e]: 1 } }), { sinPista: 1, duda: ['Escúchala otra vez y mira bien la foto.', 'Listen again and look closely at the picture.'], oir: () => suena(vozDe(x.v)), extra: s.vista ? null : B(['No la oigo: ver la frase', 'I can’t hear it: show the sentence'], () => { s.vista = 1; pinta(); }, 'lig'), bien: txc(x.f, ''), era: txc(x.f, ''), mal: s.c && s.o != null && x.no[s.o] ? tx(x.no[s.o], 'span') : null, limpia: () => { s.o = null; suena(vozDe(x.v)); } });
    }
  },
  hueco: {
    ver(p, x) {
      const s = p.s, mal = s.c && !s.duda && !s.fin && x.no[s.o], v = s.fin ? x.ok : s.o;
      return h('div', { class: 'dos' }, escena(x.f, mal ? mal[2] : x.d), h('div', { class: 'tarea' }, x.q ? tx(x.q, 'p', 'preg') : null, tx(['Elige la palabra que falta', 'Choose the missing word'], 'p', 'orden'),
        h('p', { class: 't frase' }, h('span', { class: 'es', lang: 'es' }, nom(x.a), ' ', h('span', { class: 'hueco' + (s.fin ? ' si' : s.c && !s.duda ? ' no' : '') }, v || '\u00a0'), ' ', nom(x.z)), h('span', { class: 'en', lang: 'en' }, nom(x.en))),
        h('div', { class: 'fichas' }, x.o.map(o => h('button', { type: 'button', class: 'ficha' + (s.fin && o === x.ok ? ' si' : s.c && !s.duda && !s.fin && o === s.o ? ' no' : o === s.o ? ' sel' : ''), disabled: !!s.c, 'aria-pressed': String(o === s.o), onclick: () => { s.o = o; pinta(); } }, o)))));
    },
    pie(p, x) { const s = p.s; return pieEj(p, !!s.o, () => comprueba(p, s.o === x.ok, { t: 'rec', e: { [x.e]: 1 } }), { bien: tx(ESTR[x.e].r, 'span'), era: tx(ESTR[x.e].r, 'span'), mal: s.c && x.no[s.o] ? tx(x.no[s.o], 'span') : null, x, limpia: () => { s.o = null; } }); }
  },
  arregla: {
    ver(p, x) {
      const s = p.s, v = s.fin ? x.ok : s.o, w = x.w.map((t, i) => i === x.i && v ? v : t);
      return h('div', { class: 'dos' }, escena(x.f, s.fin ? x.fin : x.d), h('div', { class: 'tarea' }, tx(s.fin ? ['Arreglada.', 'Fixed.'] : x.q, 'p', 'preg'), s.fin ? null : tx(['La frase está rota: cambia una palabra', 'The sentence is broken: change one word'], 'p', 'orden'),
        h('p', { class: 't' }, h('span', { class: 'fichas', lang: 'es' }, w.map((t, i) => h('span', { class: 'ficha' + (i !== x.i ? '' : s.fin ? ' si' : s.c && !s.duda ? ' no' : v ? ' sel' : ' no') }, nom(t)))), h('span', { class: 'en', lang: 'en' }, nom(x.en))),
        s.fin ? null : tx(['Cámbiala por…', 'Change it to…'], 'p', 'orden'),
        s.fin ? null : h('div', { class: 'fichas' }, x.o.filter(o => o !== x.w[x.i]).map(o => h('button', { type: 'button', class: 'ficha' + (s.fin && o === x.ok ? ' si' : o === s.o && s.c && !s.duda ? ' no' : o === s.o ? ' sel' : ''), disabled: !!s.c, 'aria-pressed': String(o === s.o), onclick: () => { s.o = o; pinta(); } }, o)))));
    },
    pie(p, x) { const s = p.s; return pieEj(p, !!s.o, () => comprueba(p, s.o === x.ok, { t: 'arma', e: { [x.e]: 1 } }), { bien: tx(ESTR[x.e].r, 'span'), era: tx(ESTR[x.e].r, 'span'), x, mal: tx(x.mal || ['Sigue rota. ' + GR[grupo(x)].q[0], 'Still broken. ' + GR[grupo(x)].q[1]], 'span'), limpia: () => { s.o = null; } }); }
  },
  arma: {
    ver(p, x) { return h('div', { class: 'dos' }, escena(x.f, x.d), h('div', { class: 'tarea' }, tx(x.q, 'p', 'preg'), tx(['Arma la frase', 'Build the sentence'], 'p', 'orden'), ...tablero(p, x))); },
    pie(p, x) { return pieArma(p, x, { bien: tx(ESTR[x.e].r, 'span'), era: tx(ESTR[x.e].r, 'span') }); }
  }
};
/* las fichas: arriba la frase, abajo el montón. Tocar pone; tocar otra vez quita. */
const banco = x => baraja([...x.s[0], ...x.x], semilla(x.id));
function tablero(p, x) {
  const s = p.s, b = banco(x), l = s.l || (s.l = []), sol = s.fin ? x.s.find(o => o.join() === l.map(i => b[i]).join()) || x.s[0] : null, marcas = s.c && !s.duda && !s.fin ? juzga(x, l.map(i => b[i])).malas : [];
  return [h('div', { class: 't' }, h('div', { class: 'fichas linea' + (!sol && !l.length ? ' vacia' : ''), lang: 'es' }, sol ? sol.map(t => h('span', { class: 'ficha si' }, nom(t))) : l.map((i, k) => h('button', { type: 'button', class: 'ficha' + (marcas.includes(k) ? ' no' : ''), disabled: !!s.c, 'aria-label': 'Quitar ' + nom(b[i]), onclick: () => { l.splice(k, 1); pinta(); } }, nom(b[i])))), h('span', { class: 'en', lang: 'en' }, nom(x.en))),
    s.fin ? null : h('div', { class: 'fichas', lang: 'es' }, b.map((t, i) => h('button', { type: 'button', class: 'ficha' + (l.includes(i) ? ' usada' : ''), disabled: !!s.c || l.includes(i), onclick: () => { l.push(i); pinta(); } }, nom(t))))];
}
/* qué falla en una frase armada: el verbo, el orden o las piezas */
function juzga(x, l) {
  const t = l.join(' '), ok = x.s.some(o => o.join(' ') === t); if (ok) return { ok, malas: [], e: {} };
  const tr = l.map((w, i) => x.x.includes(w) ? i : -1).filter(i => i >= 0), ks = Object.keys(x.ve), sig = w => new Set(x.s.map(o => o[o.indexOf(w) + 1]));
  const cruz = ks.length > 1 ? ks.filter(k => l.includes(x.ve[k]) && !sig(x.ve[k]).has(l[l.indexOf(x.ve[k]) + 1]) && ks.some(j => sig(x.ve[j]).has(l[l.indexOf(x.ve[k]) + 1]))) : [];
  const e = Object.fromEntries(ks.map(k => [k, l.includes(x.ve[k]) && !cruz.includes(k) && (ks.length > 1 || !tr.length) ? 1 : 0]));
  const malas = tr.length ? tr : cruz.map(k => l.indexOf(x.ve[k]));
  const por = tr.length || cruz.length ? (l.length > x.s[0].length ? ['Sobra una pieza.', 'There is one piece too many.'] : (GR[grupo(x)] || GR[3]).p) : l.length < x.s[0].length ? ['Vas bien, pero falta una pieza.', 'Good so far, but a piece is missing.'] : ['Las piezas son esas. Falla el orden.', 'Those are the right pieces. The order is off.'];
  return { ok, malas, e, por };
}
function pieArma(p, x, d) {
  const s = p.s, b = banco(x), l = (s.l || []).map(i => b[i]), j = juzga(x, l), e = Object.fromEntries(Object.keys(x.ve).map(k => [k, 1]));
  return pieEj(p, l.length > 1, () => comprueba(p, j.ok, { t: 'arma', e }, j.e), { x, ...d, mal: s.c && j.por ? tx(j.por, 'span') : null });
}

/* ---------- las cinco partes de la clase ---------- */
const manda = e => cl().preg || cl().partes ? ['Pregúntalo ' + ESTR[e].con[0], 'Ask it ' + ESTR[e].con[1]] : ['Cuéntalo ' + ESTR[e].con[0], 'Tell it ' + ESTR[e].con[1]];
const idsP = p => p.ids || cl().pal[p.g], TPAL = { r: ['Estas ya salieron', 'You have seen these'], 0: ['¿Te acuerdas de estas?', 'Do you remember these?'], 1: ['Otras cuatro', 'Four more'] };
const PARTES = [['Repaso', 'Review'], ['Mira', 'Look'], ['Practica', 'Practice'], ['Habla', 'Speak'], ['Cierre', 'Wrap-up']];
let relojTapa = null;
const PANT = {
  lio: { pa: 0, ver() { const c = cl(); return h('div', { class: 'lleno' }, escena(c.port[0], c.port[1], c.port[2]), h('div', { class: 'cartel' }, tx(c.t, 'h1'), tx(c.lio, 'p', 'sub'))); }, pie: () => ({ dice: [tx(cl().obj, 'p')], bot: [B(['Empezar', 'Start'], sigue, 'pri gr')] }) },
  pares: {
    pa: 0, dato: (p, c) => p.ids ? Array.isArray(p.ids) && p.ids.length === 4 && p.ids.every(w => PAL[w]) : !!c.pal[p.g],
    ver(p) {
      const s = p.s, ids = idsP(p), z = p.ids ? 5 : p.g, fo = baraja(ids, z + 3), pa = baraja(ids, z + 8), m = s.m || (s.m = {}), cual = f => Object.keys(m).find(w => m[w] === f);
      const pon = f => { const w0 = cual(f); if (s.sel) { if (w0) delete m[w0]; m[s.sel] = f; s.sel = null; } else if (w0) { delete m[w0]; s.sel = w0; } else return aviso(['Primero toca una palabra.', 'Tap a word first.']); pinta(); };
      return h('div', { class: 'solo' }, h('div', {}, tx(TPAL[p.g], 'h2', 'preg'), tx(['Toca una palabra y luego su foto. Se puede cambiar.', 'Tap a word, then its picture. You can change it.'], 'p', 'orden')),
        h('div', { class: 'fotos pares' }, fo.map((f, k) => { const w = s.fin ? f : cual(f), P = PAL[f], ok = s.fin ? (s.pr[f] ? ' si' : ' no') : s.duda ? '' : s.ok && s.ok.includes(f) ? ' si' : s.c && w ? ' no' : ''; return h('button', { type: 'button', class: 'foto' + ok, disabled: !!s.c || !!(s.ok && s.ok.includes(f)), 'aria-label': `Foto ${k + 1}${w ? ': ' + nom(PAL[w].es) : ''}`, onclick: () => pon(f) }, dib(P.d), h('span', { class: 'pal' + (w ? '' : ' nada') }, w ? tx([PAL[w].es, s.fin ? P.en : null], 'span') : '¿…?'), s.fin ? tx(P.c, 'span', 'comp') : null); })),
        s.fin ? null : h('div', { class: 'fichas centro' }, pa.map(w => h('button', { type: 'button', class: 'ficha' + (m[w] ? ' usada' : s.sel === w ? ' sel' : ''), disabled: !!m[w] || !!s.c, 'aria-pressed': String(s.sel === w), onclick: () => { s.sel = s.sel === w ? null : w; suena(vozDe(PAL[w].v)); pinta(); } }, nom(PAL[w].es)))));
    },
    pie(p) {
      const s = p.s, ids = idsP(p), m = s.m || {};
      const probar = () => {
        const ok = ids.filter(w => m[w] === w); s.pr = s.pr || {}; ids.forEach(w => { if (s.pr[w] == null) { if (ok.includes(w)) s.pr[w] = s.n ? .5 : 1; else if (s.n) s.pr[w] = 0; } }); s.c = 1; s.duda = 0; s.ok = ok;
        if (ok.length === 4 || s.n) { s.fin = 1; prueba('pal' + p.g, { t: 'pal', p: { ...s.pr } }); ok.length === 4 ? ding() : clonc(); } else { s.n = 1; s.duda = 1; nota([[440, 0, .14], [523, .13, .2]]); } pinta();
      };
      if (s.duda) return seguro(p, ['Hay fotos que no van con su palabra.', 'Some pictures don’t match their word.'], () => { s.ok = null; });
      if (s.fin) { const f = ids.filter(w => !s.pr[w]).length; return { cl: 'bien', dice: [h('strong', {}, tx(f ? ['Míralas un segundo.', 'Look at them for a second.'] : ['¡Las cuatro!', 'All four!'], 'span')), f ? tx([f === 1 ? 'Una se te escapó: ahora ya la has visto.' : `${f} se te escaparon: ahora ya las has visto.`, 'Now you have seen the ones you missed.'], 'span') : null], bot: [B(['Continuar', 'Continue'], sigue, 'pri gr')] }; }
      if (s.c) return { cl: 'mal', dice: [h('strong', {}, tx(['Casi.', 'Almost.'], 'span')), tx([`${s.ok.length === 1 ? 'Una está bien' : s.ok.length ? s.ok.length + ' están bien' : 'Ninguna va ahí'}. Coloca otra vez las rojas.`, 'Place the red ones again.'], 'span')], bot: [B(['Otra vez', 'Try again'], () => { s.c = 0; ids.forEach(w => { if (!s.ok.includes(w)) delete m[w]; }); pinta(); }, 'pri gr')] };
      return { bot: [B(['Comprobar', 'Check'], probar, 'pri gr', { disabled: Object.keys(m).length < 4 })] };
    }
  },
  mira: {
    pa: 1, dato: (p, c) => !!c.mira[p.x], entra(p) { const b = cl().mira[p.x].b[p.s.b || 0]; if (b) suena(vozDe(b[2])); },
    ver(p) {
      const M = cl().mira[p.x], k = p.s.b || 0; if (k >= 3) return h('div', { class: 'idea' }, dib(`${ESTR[M.e].i},50,4,92${M.e === 'estar' ? ',flota' : ''}`), h('div', {}, h('h2', { class: 't' }, h('span', { class: 'es', lang: 'es' }, color(M.r[0][0])), h('span', { class: 'en', lang: 'en' }, M.r[0][1])), tx(M.r[1], 'p', 'x')));
      const b = M.b[k]; return h('div', { class: 'lleno' }, escena(b[3], b[4], b[5]), h('div', { class: 'cartel' }, tx(b[0], 'p', 'cuando'), txc(b[1], 'grande')));
    },
    pie(p) { const M = cl().mira[p.x], k = p.s.b || 0, va = n => () => { p.s.b = n; pinta(); PANT.mira.entra(p); }; return { dice: [], bot: [k ? B(['Verlo otra vez', 'Watch again'], va(0), 'lig') : null, k < 3 ? B(['Oír', 'Listen'], () => suena(vozDe(M.b[k][2]))) : null, k < 3 ? B(k < 2 ? ['¿Y después?', 'And then?'] : ['¿Entonces?', 'So?'], va(k + 1), 'pri gr') : B(['Continuar', 'Continue'], sigue, 'pri gr')] }; }
  },
  prac: { pa: 2, dato: (p, c) => c.prac.some(x => x.id === p.id), x: p => cl().prac.find(x => x.id === p.id), entra(p) { const x = this.x(p); if (EJ[x.k].entra && !p.s.c) EJ[x.k].entra(x); }, ver(p) { const x = this.x(p); return EJ[x.k].ver(p, x); }, pie(p) { const x = this.x(p); p.vuelve = !p.rep; return EJ[x.k].pie(p, x); } },
  habla: {
    pa: 3, dato: (p, c) => c.habla.some(x => x.id === p.id), x: p => cl().habla.find(x => x.id === p.id),
    frase(p, x) { if (!x.yo) return x.s.find(o => o.join() === (p.s.l || []).map(i => banco(x)[i]).join()) || x.s[0]; const y = p.s.y; if (x.tres) return x.yoo.flatMap((r, i) => [r[0], y[i] + '?']); return [x.yoo[0][0], y[0] + ',', x.yoo[1][0], y[1], 'y', x.yoo[2][0], y[2]]; },
    ver(p) {
      const s = p.s, x = this.x(p), f = s.f || 'arma';
      if (f === 'luego') return h('div', { class: 'lleno' }, escena(...x.l.slice(0, 3)), h('div', { class: 'cartel' }, h('p', { class: 't grande' }, h('span', { class: 'es', lang: 'es' }, une(this.frase(p, x))), x.en ? h('span', { class: 'en', lang: 'en' }, nom(x.en)) : null), tx(x.l[3], 'p', 'sub')));
      const cab = [tx(x.q, 'p', 'preg')];
      if (f === 'arma' && x.yo) { const y = s.y || (s.y = [null, null, null]); return h('div', { class: 'dos' }, escena(x.f, x.d), h('div', { class: 'tarea' }, cab, h('div', { class: 'filas' }, x.yoo.map((r, i) => h('div', { class: 'fila' }, h('b', { class: 'c' + (i + 1) }, i ? r[0] : r[0][0].toUpperCase() + r[0].slice(1)), r[1].map(o => h('button', { type: 'button', class: 'ficha' + (y[i] === o[0] ? ' sel' : ''), 'aria-pressed': String(y[i] === o[0]), onclick: () => { y[i] = o[0]; pinta(); } }, tx(o, 'span')))))))); }
      if (f === 'arma') return h('div', { class: 'dos' }, escena(x.f, x.d), h('div', { class: 'tarea' }, cab, tx(['Arma la frase', 'Build the sentence'], 'p', 'orden'), ...tablero(p, x)));
      const w = this.frase(p, x), tapa = f === 'tapa';
      return h('div', { class: 'dos' }, escena(x.f, x.d), h('div', { class: 'tarea' }, cab, tx(tapa ? ['Ahora dila en voz alta, de memoria', 'Now say it out loud, from memory'] : ['Mírala otra vez', 'Look at it again'], 'p', 'orden'), h('div', { class: 't' }, h('div', { class: 'fichas linea', lang: 'es', 'aria-label': tapa ? 'Frase tapada' : null }, w.map(t => h('span', { class: 'ficha' + (tapa ? ' tapa' : ''), 'aria-hidden': tapa ? 'true' : null }, nom(t)))), h('span', { class: 'en', lang: 'en' }, nom(x.en))), h('div', { class: 'iconos' }, x.pi.split(' ').map(i => h('img', { src: urlEmoji(i), alt: '' })))));
    },
    pie(p) {
      const s = p.s, x = this.x(p), f = s.f || 'arma', a = n => () => { s.f = n; pinta(); }, e = v => Object.fromEntries(Object.keys(x.ve).map(k => [k, v]));
      const tapar = () => { s.f = 'tapa'; s.t0 = Date.now(); pinta(); };
      const marca = v => { E.cur.ev[p.id] = { t: 'dice', e: e(v), f: une(this.frase(p, x)) }; s.f = 'luego'; if (v) ding(); pinta(); };
      if (f === 'arma') {
        if (x.yo) return { bot: [B(['Taparla y decirla', 'Hide it and say it'], tapar, 'pri gr', { disabled: !(s.y || []).every(Boolean) })] };
        const q = { id: p.id + 'a', s }; if (!s.fin) return pieArma(q, x, {});
        return { cl: s.fin === 1 ? 'bien' : 'mal', dice: [h('strong', {}, tx(s.fin === 1 ? bien(p.id) : ['Era esta.', 'This was it.'], 'span')), tx(['Léela una vez. Ahora se tapa y la dices tú.', 'Read it once. Then it gets hidden and you say it.'], 'span')], bot: [B(['Taparla', 'Hide it'], tapar, 'pri gr')] };
      }
      if (f === 'mira') return { dice: [tx(['Cuando quieras, se tapa otra vez.', 'Whenever you’re ready, it gets hidden again.'], 'p')], bot: [B(['Taparla', 'Hide it'], tapar, 'pri gr')] };
      if (f === 'tapa') {
        const falta = 3000 - (Date.now() - (s.t0 || 0)); clearTimeout(relojTapa); if (falta > 0) relojTapa = setTimeout(() => pant() === p && pinta(), falta + 30);
        return falta > 0 ? { dice: [tx(['Te toca hablar.', 'Your turn to speak.'], 'p')], bot: [] } : { cl: 'profe', dice: [tx(['Profe: ¿la dijo entera?', 'Teacher: did he say the whole sentence?'], 'p')], bot: [(s.ay || 0) >= 2 ? B(['Seguir sin ella', 'Move on'], () => marca(0), 'lig') : null, B(['Todavía no', 'Not yet'], () => { s.ay = (s.ay || 0) + 1; s.f = 'mira'; pinta(); }, 'lig'), B(['La dijo', 'He said it'], () => marca(s.ay ? .5 : 1), 'gr')] };
      }
      const v = Object.values(E.cur.ev[p.id].e)[0];
      return { cl: v ? 'bien' : '', dice: [h('strong', {}, tx(v === 1 ? ['Dicha de memoria', 'Said from memory'] : v ? ['Dicha con ayuda', 'Said with help'] : ['Queda para otro día', 'Left for another day'], 'span'))], bot: [B(['Corregir la marca', 'Fix the mark'], () => { delete E.cur.ev[p.id]; s.f = 'tapa'; s.t0 = 0; pinta(); }, 'lig'), B(['Continuar', 'Continue'], sigue, 'pri gr')] };
    }
  },
  /* tres fotos y ninguna palabra (solo la comparación): aquí se ve si la estructura es suya. Después, las tres seguidas. */
  cuenta: {
    pa: 3, dato: (p, c) => !!c.cuenta && (p.x === 'todo' || !!c.cuenta[p.x]),
    ver(p) {
      const s = p.s, C = cl().cuenta;
      if (p.x === 'todo') return h('div', { class: 'solo tira' }, h('div', {}, tx(cl().preg ? (s.v != null ? ['Tus preguntas', 'Your questions'] : ['Ahora, las tres preguntas seguidas', 'Now all three questions in a row']) : s.v != null ? ['Tu historia', 'Your story'] : ['Ahora cuéntalo todo seguido', 'Now tell the whole thing'], 'h2', 'preg'), tx(['De la primera foto a la última, sin parar', 'From the first picture to the last, without stopping'], 'p', 'orden')), h('div', { class: 'fotos' }, C.map((x, i) => h('div', { class: 'vin' + (s.v ? ' si' : '') }, escena(x.f, x.d), h('b', {}, String(i + 1)), s.ay && s.v == null ? h('span', { lang: 'es' }, nom(x.ini)) : null))));
      const x = C[p.x], fin = s.v != null;
      return h('div', { class: 'lleno' }, escena(x.f, x.d), h('div', { class: 'cartel' }, fin ? [tx(cl().preg ? ['Una forma de preguntarlo', 'One way to ask it'] : ['Una forma de contarlo', 'One way to say it'], 'p', 'cuando'), txc([x.mod, x.en], 'grande')] : s.ay > 1 ? [tx(['Empieza así', 'Start like this'], 'p', 'cuando'), txc([x.ini, x.en], 'grande')] : s.ay ? tx(x.q, 'h1') : h('div', { class: 'con' }, h('img', { src: urlEmoji(ESTR[x.e].i), alt: '' }), tx(manda(x.e), 'h1'))));
    },
    pie(p) {
      const s = p.s, C = cl().cuenta, todo = p.x === 'todo', x = todo ? null : C[p.x], ids = todo ? C.map(q => q.e) : [x.e], id = 'c_' + p.x;
      const marca = v => { s.v = v; E.cur.ev[id] = { t: 'usa', e: Object.fromEntries(ids.map(k => [k, v])) }; if (v) ding(); pinta(); };
      if (s.v != null) return { cl: s.v ? 'bien' : '', dice: [h('strong', {}, tx(s.v === 1 ? (todo ? (cl().preg ? ['Las tres. Sin una sola palabra delante.', 'All three. Without a single word to look at.'] : ['La contaste entera. Sin una sola palabra delante.', 'You told it all. Without a single word to look at.']) : cl().preg ? ['La preguntaste sin ayuda', 'You asked it without help'] : ['La contaste sin ayuda', 'You said it without help']) : s.v ? ['Contada con ayuda', 'Said with help'] : ['Queda para otro día', 'Left for another day'], 'span'))], bot: [B(['Corregir la marca', 'Fix the mark'], () => { delete E.cur.ev[id]; s.v = null; s.t0 = 0; pinta(); }, 'lig'), B(['Continuar', 'Continue'], sigue, 'pri gr')] };
      if (!s.t0 && s.t0 !== 0) s.t0 = Date.now();
      const falta = 3000 - (Date.now() - s.t0); clearTimeout(relojTapa); if (falta > 0) relojTapa = setTimeout(() => vista === 'clase' && pant() === p && pinta(), falta + 30);
      if (falta > 0) return { dice: [tx(cl().preg ? ['Te toca hablar. Una pregunta entera.', 'Your turn to speak. One full question.'] : ['Te toca hablar. Una frase entera.', 'Your turn to speak. One full sentence.'], 'p')], bot: [] };
      return { cl: 'profe', dice: [todo ? tx(['Profe: ¿dijo las tres seguidas?', 'Teacher: did he say all three in a row?'], 'p') : tx([`Profe: ¿dijo una ${cl().preg ? 'pregunta' : 'frase'} entera ${ESTR[x.e].con[0]}?`, `Teacher: did he say a full ${cl().preg ? 'question' : 'sentence'} ${ESTR[x.e].con[1]}?`], 'p')], bot: [(s.ay || 0) >= (todo ? 1 : 2) ? B(['Seguir sin ella', 'Move on'], () => marca(0), 'lig') : null, (s.ay || 0) < (todo ? 1 : 2) ? B(['Darle una ayuda', 'Give him a hint'], () => { s.ay = (s.ay || 0) + 1; s.t0 = Date.now(); pinta(); }, 'lig') : null, B(['La dijo', 'He said it'], () => marca(s.ay ? .5 : 1), 'gr')] };
    }
  },
  cierre: {
    pa: 4, ver() {
      const c = cl(), ev = E.cur.ev, d = Object.values(ev).filter(x => x.t === 'dice' && x.f && Object.values(x.e)[0]);
      return h('div', { class: 'ancho cierre' }, tx(ev.c_todo && Object.values(ev.c_todo.e)[0] === 1 ? c.preg ? ['Hoy preguntaste tú', 'Today you asked the questions'] : ['Hoy contaste una historia tú solo', 'Today you told a story on your own'] : d.length ? [`Hoy dijiste ${d.length} ${d.length === 1 ? 'frase entera' : 'frases enteras'}`, `Today you said ${d.length} full ${d.length === 1 ? 'sentence' : 'sentences'}`] : ['Clase terminada', 'Class finished'], 'h1'), tablaE(c.e, [E.cur]), leyenda(), dichas([E.cur]), h('p', { class: 'nota' }, tx([`Mañana: ${c.manana[0].toLowerCase()}.`, 'Next: ' + c.manana[1].toLowerCase()], 'span')));
    }, pie: () => ({ dice: [tx(['Guarda el archivo: ahí queda todo.', 'Save the file: everything is in it.'], 'p')], bot: [B(['Guardar y terminar', 'Save and finish'], termina, 'pri gr')] })
  }
};

/* ---------- las piezas del avance ---------- */
const NIV = [['Todavía no', 'Not yet'], ['Con ayuda', 'With help'], ['Sin ayuda', 'On his own']], COLS = [['rec', ['La reconoce', 'Recognizes it']], ['arma', ['La arma', 'Builds it']], ['dice', ['La dice de memoria', 'Says it from memory']], ['usa', ['La usa para contar', 'Uses it to tell a story']]];
function tablaE(ids, cs, ing) {
  const T = p => ing ? p[1] : p[0];
  return h('table', { class: 'av' }, h('thead', {}, h('tr', {}, h('th', {}), COLS.map(c => h('th', { scope: 'col' }, ing ? c[1][1] : tx(c[1], 'span'))))), h('tbody', {}, ids.map(id => h('tr', {}, h('td', {}, h('div', { class: 'q' }, h('img', { src: urlEmoji(ESTR[id].i), alt: '' }), h('span', { class: 'c' + ESTR[id].c }, ESTR[id].es, h('small', {}, T(ESTR[id].ej))))), COLS.map(([t, n]) => {
    const l = cs.flatMap(c => Object.values(c.ev).filter(x => x.t === t && x.e && x.e[id] != null).map(x => x.e[id])), v = nivel(l);
    return h('td', { 'data-c': T(n) }, h('span', { class: 'niv' + (v == null ? ' sin' : '') }, v == null ? (ing ? 'Not tried yet' : 'Sin probar') : T(NIV[v])), h('span', { class: 'pts', role: 'img', 'aria-label': ing ? `${l.filter(x => x === 1).length} of ${l.length} on the first try` : `${l.filter(x => x === 1).length} de ${l.length} a la primera` }, l.slice(-12).map(x => h('i', { class: 'pt v' + (x === 1 ? 1 : x ? 5 : 0) }))));
  })))));
}
const leyenda = ing => h('div', { class: 'ley' }, [['1', 'A la primera', 'First try'], ['5', 'A la segunda o con ayuda', 'Second try or with help'], ['0', 'No salió', 'Not yet']].map(x => h('span', {}, h('i', { class: 'pt v' + x[0] }), ing ? x[2] : x[1])), h('span', {}, ing ? 'The site checks the first two columns. The teacher marks the last two.' : 'Las dos primeras columnas las corrige la web. Las dos últimas las marca el profe.'));
function dichas(cs, ing) { const l = cs.flatMap(c => Object.values(c.ev).filter(x => x.t === 'dice' && x.f && Object.values(x.e)[0])); return l.length ? h('ul', { class: 'dichas' }, l.map(x => h('li', { lang: 'es' }, x.f, Object.values(x.e)[0] < 1 ? h('small', { lang: ing ? 'en' : 'es' }, ing ? 'with help' : 'con ayuda') : null))) : null; }
