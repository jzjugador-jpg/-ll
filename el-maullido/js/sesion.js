/* LA SESIÓN: cada paso sabe dibujarse (ver), qué le toca al profe (guia) y cómo cambia el estado (hacer).
   el alumno toca, elige y arrastra; avanzar de verdad solo lo hace una marca del profe. */
const PASOS = {}, FASES = [['Charla', 'Chat', 3], ['Rescate', 'Rescue', 9], ['Misión', 'Mission', 17], ['Defensa', 'Defense', 23], ['Portada', 'Front page', 25]];
const SESN = () => SES[E.cur.n - 1], paso = () => E.cur.pasos[E.cur.i];
const articulo = /^(el|la|los|las|un|una)\s+/;
const silaba = es => { const a = (es.match(articulo) || [''])[0], r = es.slice(a.length), m = r.match(/^[^aeiouáéíóú]*[aeiouáéíóú]/i); return a + (m ? m[0] : r[0]) + '…'; };
const sigue = () => { const c = E.cur; if (c.i < c.pasos.length - 1) { c.i++; c.sub = {}; } };
const boton = (par, on, cls = '') => h('button', { type: 'button', class: 'bt ' + cls, onclick: on }, tx(par, 'span'));
const rotulo = (marca, ...dentro) => h('div', { class: 'rotulo' }, marca ? h('div', { class: 'r-marca' }, tx(marca, 'span')) : null, h('div', { class: 'r-texto' }, dentro));
const sello = m => m ? h('span', { class: 'sello s' + m }, tx([['no salió', 'missed'], ['con ayuda', 'with help'], ['tú solo', 'on your own']][m - 1], 'span')) : null;
/* si no salió, no se le atribuye la frase: se le enseña */
const dicho = m => [m === 1 ? ['Así se dice', 'How to say it'] : ['Tú', 'You']];

/* ---------- 0 · charla ---------- */
PASOS.charla = {
  ver(s) { const S = SESN(); return h('div', { class: 'lleno' }, escena(S.f, S.port), h('div', { class: 'titular' }, h('span', { class: 'ed' }, 'Edición ' + S.n), tx(S.t, 'h2')), rotulo(['Antes de empezar', 'Before we start'], tx(s.q ? S.ch2 : S.ch, 'p', 'grande'))); },
  guia(s) { const S = SESN(); return { t: 'Charla · sin pantalla', sol: s.q ? S.ch2 : S.ch, nota: S.g.ch, seg: s.q ? 'Empezar el caso' : 'Segunda pregunta' }; },
  hacer(a, v, s) { if (a === 'seguir') { if (!s.q) s.q = 1; else sigue(); } }
};
/* ---------- los gatos los bautiza él ---------- */
PASOS.gatos = {
  ver(s) {
    const i = s.k || 0, g = E.gatos[i], frase = i ? ['El enorme. ¿Cómo se llama? ¿De qué color es?', 'The huge one. What’s its name? What color is it?'] : ['El flaco. ¿Cómo se llama? ¿De qué color es?', 'The skinny one. What’s its name? What color is it?'];
    const inp = h('input', { id: 'nombre-gato', type: 'text', maxlength: 14, value: s['n' + i] || '', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Nombre del gato', onchange: e => hacer('nombre', e.target.value) });
    return h('div', { class: 'lleno' }, escena('museo', (i ? 'b' : 'a') + ',26,17,72,' + (s['n' + i] ? 'o' : 'n')),
      h('div', { class: 'ficha-gato' }, tx(frase, 'h2'),
        h('label', { class: 'campo' }, tx(['Se llama…', 'Its name is…'], 'span'), inp),
        h('div', { class: 'genero', role: 'group', 'aria-label': 'Gato o gata' }, [['o', 'Es un gato', 'It’s a male'], ['a', 'Es una gata', 'It’s a female']].map(([k, es, en]) => h('button', { type: 'button', class: 'op' + (g.g === k ? ' si' : ''), 'aria-pressed': String(g.g === k), onclick: () => hacer('genero', k) }, tx([es, en], 'span')))),
        h('div', { class: 'pelos' }, Object.entries(PELOS).map(([k, [es, en]]) => h('button', { type: 'button', class: 'pelo' + (g.pelo === k ? ' si' : ''), 'aria-pressed': String(g.pelo === k), onclick: () => hacer('pelo', k) }, h('span', { class: 'mini', style: `background-image:url(img/g/${i ? 'b' : 'a'}_${k}.webp)` }), tx([es.replace('{o}', g.g), en], 'span'))))));
  },
  guia(s) { return { t: s.k ? 'El segundo gato' : 'El primer gato', sol: ['Se llama… Es…', 'Its name is… It is…'], nota: 'Los nombres y los colores los pone el alumno, hablando: «Se llama…, es naranja». Escribe tú el nombre mientras él elige el color. Si dice solo el color, pregunta: «¿Es…?», y espera. Estos nombres saldrán en todas las frases.', seg: s.k ? 'Listo' : 'El otro gato' }; },
  hacer(a, v, s) {
    const i = s.k || 0, g = E.gatos[i];
    if (a === 'nombre') { const t = String(v).trim().replace(/[{}<>]/g, '').slice(0, 14); s['n' + i] = t; g.nombre = t || ['Flaco', 'Enorme'][i]; }
    else if (a === 'genero' && (v === 'o' || v === 'a')) g.g = v;
    else if (a === 'pelo' && PELOS[v]) g.pelo = v;
    else if (a === 'seguir') { if (!i) s.k = 1; else { E.bautizados = true; sigue(); } }
  }
};

/* ---------- fichas de palabras: medida, rescate y nuevas ---------- */
const foto = (id, cls = '') => dib(PALABRAS[id].d, 'foto-prueba ' + cls);
/* segunda vuelta: la que no dijo solo, la atrapa. Esto lo mide la web. */
function verAtrapa(s, ids) {
  const id = s.cola[0], P = PALABRAS[id];
  return h('div', { class: 'tablero' }, tx(['Atrápala: ¿cuál es?', 'Catch it: which one is it?'], 'h2', 'peq'),
    h('div', { class: 'fila n' + ids.length }, ids.map(x => h('button', { type: 'button', class: 'prueba abierta' + (s.mal === x ? ' mal' : '') + (s.ok === x ? ' bien' : ''), 'aria-label': 'Foto', onclick: () => hacer('toca', x) }, foto(x)))),
    rotulo(['¿Dónde está?', 'Where is it?'], tx([P.es, P.en], 'p', 'enorme')));
}
function hacerAtrapa(a, v, s, ids) {
  if (a !== 'toca' || !ids.includes(v)) return; const id = s.cola[0];
  if (v === id) { ponEnt(id, !s.mal); s.mal = null; s.cola.shift(); s.ok = null; if (!s.cola.length) sigue(); }
  else s.mal = v;
}
const colaAtrapa = (s, ids, max) => { s.cola = baraja(ids.filter(id => s.m[id] < 3), E.cur.n + 5).slice(0, max); if (!s.cola.length) sigue(); };
const guiaAtrapa = s => ({ t: 'Atrápala · lo mide la web', sol: [PALABRAS[s.cola[0]].es, PALABRAS[s.cola[0]].en], nota: 'Lee tú la palabra en voz alta. Él toca la foto. Si falla a la primera, la web anota que todavía no la entiende. No hace falta marcar nada.' });

PASOS.medida = {
  ver(s) {
    const p = paso(), i = s.i || 0; if (s.cola) return verAtrapa(s, p.p); const P = PALABRAS[p.p[i]], q = P.ses === 8 ? P.preg : P.preg;
    return h('div', { class: 'tablero' }, h('div', { class: 'cuenta' }, tx([`Prueba ${p.g * 5 + i + 1} de 40`, `Exhibit ${p.g * 5 + i + 1} of 40`], 'span')),
      h('div', { class: 'fila n5' }, p.p.map((x, j) => h('div', { class: 'prueba abierta' + (j === i ? ' foco' : j < i ? ' hecha' : ' espera') }, foto(x), j < i ? h('span', { class: 'marca-ok' }) : null))),
      rotulo(q === P.preg && P.ses === 8 ? ['Ayer', 'Yesterday'] : ['Pregunta', 'Question'], tx(q, 'p', 'enorme')));
  },
  marca: s => !s.cola,
  guia(s) {
    if (s.cola) return guiaAtrapa(s); const p = paso(), P = PALABRAS[p.p[s.i || 0]];
    return { t: `Medida ${p.g * 5 + (s.i || 0) + 1} de 40`, sol: [P.es, P.en], nota: SESN().final ? 'Las mismas 40 del primer día, en otro orden. Mismo criterio: sin pistas, ocho segundos, marca y sigue. No comentes el resultado.' : 'Hoy solo se mide: no enseñes, no corrijas y no pongas cara de examen. Di: «Dime lo que veas, y si no sale, no pasa nada». Cuenta hasta ocho en silencio y marca. Vale con o sin artículo, y vale otra palabra que signifique lo mismo.' };
  },
  hacer(a, v, s) {
    const p = paso(); if (s.cola) return hacerAtrapa(a, v, s, p.p);
    if (a === 'marca') { const id = p.p[s.i || 0]; ponPal(id, v, 'm'); (s.m = s.m || {})[id] = v; s.i = (s.i || 0) + 1; if (s.i >= p.p.length) colaAtrapa(s, p.p, 5); }
  }
};
function pasoTablero(tipo) {
  const nueva = tipo === 'nuevas';
  return {
    ver(s) {
      const p = paso(), m = s.m || {}; if (s.cola) return verAtrapa(s, p.p.length > 8 ? p.p.filter(x => s.cola.includes(x)).concat(p.p.filter(x => !s.cola.includes(x))).slice(0, 8) : p.p);
      if (s.ab) {
        const P = PALABRAS[s.ab], pi = s.pi || 0, vis = s.vis;
        return h('div', { class: 'lupa' }, h('div', { class: 'l-foto' }, foto(s.ab, 'grande')),
          h('div', { class: 'l-texto' },
            tx(P.preg, 'h2'),
            nueva || pi >= 1 ? h('div', { class: 'compara' }, tx(P.pista, 'p')) : null,
            pi >= 2 && !vis ? h('p', { class: 'silaba', lang: 'es' }, silaba(P.es)) : null,
            vis ? h('div', { class: 'palabra' }, tx([P.es, P.en], 'p')) : null));
      }
      const quedan = p.p.filter(id => !m[id]).length;
      return h('div', { class: 'tablero' }, tx(nueva ? ['Pruebas nuevas. Elige una.', 'New exhibits. Pick one.'] : ['Estas pruebas se pueden perder. Elige una y sálvala.', 'These exhibits can get lost. Pick one and save it.'], 'h2', 'peq'),
        h('div', { class: 'fila n' + p.p.length }, p.p.map((id, j) => m[id] ? h('div', { class: 'prueba abierta hecha' }, foto(id), h('span', { class: 'nombre', lang: 'es' }, PALABRAS[id].es), sello(m[id])) : h('button', { type: 'button', class: 'prueba cerrada', onclick: () => hacer('abre', id) }, h('span', { class: 'num' }, j + 1), tx(['prueba', 'exhibit'], 'span', 'chico')))),
        quedan ? null : h('p', {}, '…'));
    },
    marca: s => !!s.ab && !s.cola, con: s => nueva ? s.pi >= 2 || s.vis : s.pi >= 1 || s.vis, pista: s => !!s.ab && !s.vis && (s.pi || 0) < 2, ver_: s => !!s.ab && !s.vis,
    guia(s) {
      const S = SESN(); if (s.cola) return guiaAtrapa(s);
      if (!s.ab) return { t: nueva ? 'Palabras nuevas' : 'Rescate', nota: nueva ? S.g.nu || '' : 'Él elige qué prueba abre. Pregunta «¿Qué es?», y cuenta hasta ocho en silencio antes de dar pista. Las que falló o hace tiempo que no salen vuelven aquí solas. Si falla una que sabía, baja de nivel: no lo comentes, mañana vuelve.' };
      const P = PALABRAS[s.ab], n = nivel(s.ab);
      return { t: nueva ? 'Palabra nueva' : 'Rescate', sol: [P.es, P.en], ay: nueva ? [silaba(P.es)] : [nom(P.pista[0]), silaba(P.es)], nota: nueva ? 'Que adivine por la comparación. Si no llega, destapa la palabra y pídele una frase con ella sobre él o sus gatos. Marca 3 solo si la dijo antes de destaparla.' : (n >= 2 ? 'Esta la sabía. Si hoy no sale, baja un escalón.' : 'Esta venía floja. Si sale sola, sube.') + ' Orden de ayuda: comparación, primera sílaba, palabra.' };
    },
    hacer(a, v, s) {
      const p = paso(); s.m = s.m || {}; if (s.cola) return hacerAtrapa(a, v, s, p.p);
      if (a === 'abre' && p.p.includes(v) && !s.m[v]) { s.ab = v; s.pi = 0; s.vis = false; }
      else if (a === 'cierra') s.ab = null;
      else if (a === 'pista' && s.ab) s.pi = nueva ? 2 : Math.min(2, (s.pi || 0) + 1);
      else if (a === 'destapa' && s.ab) s.vis = true;
      else if (a === 'marca' && s.ab) { ponPal(s.ab, v, nueva ? 'n' : 'r'); s.m[s.ab] = v; s.ab = null; if (p.p.every(id => s.m[id])) colaAtrapa(s, p.p, 4); }
    }
  };
}
PASOS.rescate = pasoTablero('rescate'); PASOS.nuevas = pasoTablero('nuevas');

/* ---------- rescate de estructuras ---------- */
PASOS.frases = {
  it(s) { const [e, k] = paso().x[s.i || 0]; return RESC[e][k]; },
  ver(s) {
    const r = this.it(s), pi = s.pi || 0;
    return h('div', { class: 'lupa' }, h('div', { class: 'l-foto' }, dib(r.d, 'foto-prueba grande')), h('div', { class: 'l-texto' }, tx(r.o, 'h2'), s.hecho ? h('div', { class: 'palabra frase' }, tx([r.m], 'p'), sello(s.hecho)) : pi >= 2 ? h('div', { class: 'palabra frase' }, tx([r.m], 'p')) : pi >= 1 ? h('p', { class: 'silaba', lang: 'es' }, nom(r.i)) : null, s.hecho ? boton(['Siguiente', 'Next'], () => hacer('seguir'), 'rojo') : null));
  },
  marca: s => !s.hecho, con: s => s.pi >= 1, pista: s => !s.hecho && (s.pi || 0) < 2, ver_: s => !s.hecho && (s.pi || 0) < 2,
  guia(s) { const r = this.it(s); return { t: 'Rescate de frases · ' + ESTR[r.e].es, sol: [r.m, null], ay: [nom(r.i)], nota: `Es la estructura que menos firme tiene ahora: «${ESTR[r.e].es}». Vale cualquier frase suya que la use, no hace falta que sea esta.`, seg: s.hecho ? 'Siguiente' : null }; },
  hacer(a, v, s) {
    const r = this.it(s);
    if (a === 'pista') s.pi = Math.min(2, (s.pi || 0) + 1); else if (a === 'destapa') s.pi = 2;
    else if (a === 'marca' && !s.hecho) { ponEst(r.e, v, 'r'); s.hecho = v; }
    else if (a === 'seguir' && s.hecho) { s.i = (s.i || 0) + 1; s.hecho = 0; s.pi = 0; if (s.i >= paso().x.length) sigue(); }
  }
};

/* ---------- el teatro de la comparación ---------- */
PASOS.comp = {
  ver(s) {
    const C = COMP[paso().c], i = s.i || 0, F = C.fichas[i], puesta = s.caja != null;
    const cajas = h('div', { class: 'cajas c' + C.cajas.length }, C.cajas.map(([d, n, es, en, an], j) => {
      const b = h('button', { type: 'button', class: 'caja' + (s.caja === j ? ' puesta' : '') + (s.mal === j ? ' mal' : ''), 'data-caja': j, 'aria-label': nom(n), onclick: () => !puesta && hacer('caja', j) },
        dib(d + (s.caja === j && an ? ',' + an : ''), 'c-dib'), h('strong', { lang: 'es' }, nom(n)), tx([es, en], 'span', 'c-que'),
        h('span', { class: 'c-lista' }, (s.l || []).filter(x => x[1] === j).slice(-3).map(x => h('span', { lang: 'es' }, nom(C.fichas[x[0]][2], C.fichas[x[0]][1] == null ? j : undefined)))));
      return b;
    }));
    const ficha = h('div', { class: 'ficha' + (puesta ? ' quieta' : ''), tabindex: puesta ? null : '0' }, h('span', { lang: 'es' }, nom(F[0])));
    if (!puesta) arrastra(ficha);
    return h('div', { class: 'teatro' }, tx(C.t, 'h2'), cajas, h('div', { class: 'mesa' }, tx(puesta ? ['Ahora, la frase entera.', 'Now, the whole sentence.'] : C.s, 'p', 'pide'), ficha, (s.pi || 0) >= 1 ? h('p', { class: 'modelo', lang: 'es' }, nom(F[2], F[1] == null ? s.caja ?? 0 : undefined)) : null));
  },
  marca: s => s.caja != null, con: s => s.pi >= 1, pista: s => s.caja != null && !s.pi, ver_: s => s.caja != null && !s.pi,
  guia(s) { const C = COMP[paso().c], i = s.i || 0, F = C.fichas[i], x = F[1] == null ? s.caja ?? 0 : undefined; return { t: `Comparación · ${i + 1} de ${C.fichas.length}`, sol: [nom(F[2], x), nom(F[3], x)], caja: F[1] == null ? 'la que él diga' : nom(C.cajas[F[1]][1]), nota: SESN().g.co || '' }; },
  hacer(a, v, s) {
    const c = paso().c, C = COMP[c], i = s.i || 0, F = C.fichas[i];
    if (!E.comp.includes(c)) E.comp.push(c);
    if (a === 'caja' && s.caja == null && C.cajas[v]) { if (F[1] == null || F[1] === v) { s.caja = v; s.mal = null; } else { s.mal = v; s.fallo = 1; } }
    else if (a === 'pista' || a === 'destapa') s.pi = 1;
    else if (a === 'marca' && s.caja != null) { ponEst(F[4] || C.e, v, 'c'); (s.l = s.l || []).push([i, s.caja]); s.i = i + 1; s.caja = null; s.pi = 0; s.mal = null; s.fallo = 0; if (s.i >= C.fichas.length) sigue(); }
  }
};
/* arrastrar: los oyentes viven en window y se quitan siempre, también si el dedo sale de la pantalla */
function arrastra(el) {
  el.addEventListener('pointerdown', ev => {
    if (ev.button > 0) return; ev.preventDefault(); const x0 = ev.clientX, y0 = ev.clientY; let sobre = null;
    const caja = e => { el.style.visibility = 'hidden'; const o = document.elementFromPoint(e.clientX, e.clientY); el.style.visibility = ''; return o && o.closest ? o.closest('[data-caja]') : null; };
    const mueve = e => { el.classList.add('vuela'); el.style.transform = `translate(${e.clientX - x0}px,${e.clientY - y0}px) rotate(-3deg)`; const c = caja(e); if (c !== sobre) { sobre && sobre.classList.remove('sobre'); c && c.classList.add('sobre'); sobre = c; } };
    const fin = () => { ['pointermove', 'pointerup', 'pointercancel', 'blur'].forEach(t => removeEventListener(t, t === 'pointermove' ? mueve : t === 'pointerup' ? suelta : fin)); sobre && sobre.classList.remove('sobre'); el.classList.remove('vuela'); el.style.transform = ''; };
    const suelta = e => { const c = caja(e); fin(); if (c) hacer('caja', +c.dataset.caja); };
    addEventListener('pointermove', mueve); addEventListener('pointerup', suelta); addEventListener('pointercancel', fin); addEventListener('blur', fin);
  });
}

/* ---------- la misión: defiende, interroga o cuenta ---------- */
PASOS.mision = {
  M: s => SESN().mis[s.op],
  ver(s) {
    const S = SESN();
    if (s.op == null) return h('div', { class: 'elige' }, tx(S.mis.length > 1 ? ['¿Qué prefieres hacer hoy?', 'What would you rather do today?'] : ['Es la hora de la verdad.', 'It’s time for the truth.'], 'h2'),
      h('div', { class: 'e-op' }, S.mis.map((m, i) => h('button', { type: 'button', class: 'op-mision', onclick: () => hacer('op', i) }, escena(m.f, (m.quien === 'a' ? 'a,50,6,84,o' : m.quien + ',50,8,76')), tx(m.t, 'strong'), tx(m.s, 'span')))));
    const m = this.M(s), it = m.items[s.i || 0], pi = s.pi || 0, H = s.hecho;
    const spec = it[8] || (m.k === 'fiscal' ? `${m.quien},24,8,58${H ? ',salta' : ',tiembla'} a,${H ? 74 : 78},6,56,${H ? 'o' : 's'}` : `${m.quien},50,8,66${H ? ',salta' : ''}`);
    return h('div', { class: 'lleno' }, escena(m.f, spec, H === 3 ? 'flash' : ''), h('div', { class: 'puntos', 'aria-hidden': 'true' }, m.items.map((_, j) => h('i', { class: j < (s.i || 0) || (H && j === s.i) ? 'si' : '' }))),
      H ? rotulo(...dicho(H), tx([it[3], it[4]], 'p', 'grande' + (H > 1 ? ' tuya' : '')), h('div', { class: 'reaccion' }, tx([it[5], it[6]], 'p'), boton(['Siguiente', 'Next'], () => hacer('seguir'), 'rojo')))
        : rotulo(m.k === 'testigo' ? ['Tu pregunta', 'Your question'] : m.nom, tx([it[0], it[1]], 'p', 'grande'), pi >= 2 ? tx([it[3], it[4]], 'p', 'modelo') : pi >= 1 ? h('p', { class: 'silaba', lang: 'es' }, nom(it[2])) : null));
  },
  marca: s => s.op != null && !s.hecho, con: s => s.pi >= 1, pista: s => s.op != null && !s.hecho && (s.pi || 0) < 2, ver_: s => s.op != null && !s.hecho && (s.pi || 0) < 2,
  guia(s) {
    const S = SESN(); if (s.op == null) return { t: 'Misión · elige él', nota: 'Que lo diga: «Quiero defender» o «Quiero interrogar». ' + (S.g.mi || '') };
    const m = this.M(s), it = m.items[s.i || 0];
    return { t: `${nom(m.t[0])} · ${(s.i || 0) + 1} de ${m.items.length}`, lee: m.k === 'fiscal' ? nom(it[0]) : null, sol: [nom(it[3]), nom(it[4])], ay: [nom(it[2])], des: nom(it[5]), nota: (m.k === 'testigo' ? 'Él pregunta; tú contestas como el personaje, después de marcar. ' : m.k === 'fiscal' ? 'Tú eres el fiscal. Vale cualquier respuesta suya que use la estructura. ' : 'Él cuenta la foto. Vale cualquier frase suya. ') + (S.g.mi || ''), seg: s.hecho ? 'Siguiente' : null };
  },
  hacer(a, v, s) {
    if (a === 'op' && s.op == null && SESN().mis[v]) { s.op = v; s.i = 0; return; } if (s.op == null) return;
    const m = this.M(s), it = m.items[s.i];
    if (a === 'pista') s.pi = Math.min(2, (s.pi || 0) + 1); else if (a === 'destapa') s.pi = 2;
    else if (a === 'marca' && !s.hecho) { ponEst(it[7], v, 'x'); s.hecho = v; }
    else if (a === 'seguir' && s.hecho) { s.i++; s.hecho = 0; s.pi = 0; if (s.i >= m.items.length) sigue(); }
  }
};

/* ---------- la defensa: cuanto más larga la frase, peor acaba ---------- */
const PROPIA = '✏️';
PASOS.defensa = {
  D: () => SESN().def,
  op(s, k) { const D = this.D(); return k === 1 ? D.n1.o : (k === 2 ? D.n2 : D.n3).o[k === 2 ? s.o2 : s.o3]; },
  larga(s, en) { const c = en ? 5 : 4, a = this.op(s, 2), b = this.op(s, 3); const x = a ? a[c] : null, y = b ? b[c] : null; return x && y ? nom(x).replace(/\.$/, '') + ' ' + nom(y) : null; },
  frase(s) { const a = this.op(s, 2); return s.k === 1 ? this.D().n1.o.slice(4) : s.k === 2 ? (a ? a.slice(4) : null) : this.larga(s) ? [this.larga(s), this.larga(s, 1)] : null; },
  cuadro(s) { const k = s.hecho ? s.k : s.k - 1; if (s.k === 4) return this.op(s, 3) || this.op(s, 2) || PROP_ESC; if (k <= 0) return null; return this.op(s, k) || PROP_ESC; },
  ver(s) {
    s = { k: 1, ...s }; const S = SESN(), D = this.D(), pi = s.pi || 0, q = this.cuadro(s), listo = s.hecho, falta = !listo && ((s.k === 2 && s.o2 == null) || (s.k === 3 && s.o3 == null));
    const esc = q ? escena(q[1], q[2], q[3] + (s.k === 4 && listo ? ' flash ' : ''), 'n' + s.k) : escena(S.f, S.port);
    const esca = h('div', { class: 'escalera', 'aria-hidden': 'true' }, [1, 2, 3, 4].map(j => h('i', { class: (j < s.k || (j === s.k && listo) ? 'si' : j === s.k ? 'ya' : '') })));
    let abajo;
    if (falta) { const n = s.k === 2 ? D.n2 : D.n3; abajo = rotulo(['Exagera', 'Exaggerate'], h('p', { class: 'grande', lang: 'es' }, nom(n.i)), h('div', { class: 'ideas' }, n.o.map((o, i) => h('button', { type: 'button', class: 'idea', 'aria-label': 'Idea ' + (i + 1), onclick: () => hacer('idea', i) }, h('img', { src: urlEmoji(o[0]), alt: '' }))), h('button', { type: 'button', class: 'idea', onclick: () => hacer('idea', -1) }, h('img', { src: urlEmoji(PROPIA), alt: '' }), tx(['otra idea', 'another idea'], 'span')))); }
    else if (listo) { const f = s.k === 4 ? null : this.frase(s); abajo = rotulo(s.k === 4 ? ['Exclusiva', 'Exclusive'] : dicho(listo)[0], f ? tx(f, 'p', 'grande' + (listo > 1 ? ' tuya' : '')) : tx(s.k === 4 ? ['Eso va a la portada.', 'That goes on the front page.'] : ['Con tus palabras.', 'In your own words.'], 'p', 'grande'), h('div', { class: 'reaccion' }, tx(s.k === 1 ? ['Muy tranquilo. Que sea peor.', 'Too calm. Make it worse.'] : s.k === 2 ? ['¿Y por qué? Peor todavía.', 'And why? Even worse.'] : s.k === 3 ? ['Ahora, de memoria y todo seguido.', 'Now, from memory and all in one go.'] : ['¿Qué frase tuya ponemos en grande?', 'Which of your sentences goes in big letters?'], 'p'), boton(s.k === 4 ? ['A la portada', 'To the front page'] : s.k === 3 ? ['Otra vez', 'Again'] : ['Peor', 'Worse'], () => hacer('seguir'), 'rojo'))); }
    else if (s.k === 4) { const ic = [this.op(s, 2), this.op(s, 3)]; abajo = rotulo(['Entera y sin ayuda', 'The whole thing, no help'], tx(['Cuéntalo todo seguido. Más exagerado.', 'Tell it all in one go. More exaggerated.'], 'p', 'grande'), h('div', { class: 'ideas' }, ic.map(o => h('span', { class: 'idea quieta' }, h('img', { src: urlEmoji(o ? o[0] : PROPIA), alt: '' })))), pi >= 2 && this.larga(s) ? h('p', { class: 'modelo', lang: 'es' }, this.larga(s)) : pi >= 1 ? h('p', { class: 'silaba', lang: 'es' }, nom(D.n2.i) + ' ' + D.n3.i) : null); }
    else { const n = s.k === 1 ? D.n1 : s.k === 2 ? D.n2 : D.n3, o = this.op(s, s.k), f = this.frase(s); abajo = rotulo(s.k === 1 ? ['El caso', 'The case'] : ['Exagera', 'Exaggerate'], s.k === 1 ? tx(D.c, 'p', 'grande') : h('p', { class: 'grande con-idea', lang: 'es' }, nom(n.i), h('img', { src: urlEmoji(o ? o[0] : PROPIA), alt: '' })), pi >= 2 && f ? tx(f, 'p', 'modelo') : (pi >= 1 && s.k === 1) ? h('p', { class: 'silaba', lang: 'es' }, nom(n.i)) : (pi >= 1 && f) ? h('p', { class: 'silaba', lang: 'es' }, f && nom(s.k === 3 ? o[4] : o[4]).split(' ').slice(0, s.k === 3 ? 3 : 7).join(' ') + '…') : null); }
    return h('div', { class: 'lleno' }, esc, esca, abajo);
  },
  marca(s) { return !s.hecho && !((s.k === 2 && s.o2 == null) || (s.k === 3 && s.o3 == null)); }, con: s => s.pi >= 1, pista(s) { return this.marca(s) && (s.pi || 0) < 2; }, ver_(s) { return this.marca(s) && (s.pi || 0) < 2; },
  guia(s) {
    s = { k: 1, ...s }; const S = SESN(), f = s.k === 4 ? (this.larga(s) ? [this.larga(s), this.larga(s, 1)] : null) : (s.k === 2 && s.o2 == null) || (s.k === 3 && s.o3 == null) ? null : this.frase(s);
    const T = ['', 'Defensa 1 de 4 · frase corta', 'Defensa 2 de 4 · tan… que', 'Defensa 3 de 4 · porque', 'Defensa 4 de 4 · entera, sin ayuda'][s.k];
    return { t: T, sol: f ? [nom(f[0]), nom(f[1])] : null, lee: s.k === 1 && !s.hecho ? nom(this.D().c[0]) : null, frase: s.k === 4, nota: s.k === 4 ? 'Apunta aquí la frase tal como la dijo, con sus palabras: será el titular. No la arregles; si quieres corregir algo, díselo y que la repita. Luego marca.' : s.hecho ? 'Deja que mire la escena. Si se ríe, tienes dos segundos de oro: «¿Y por qué?».' : (S.g.de || '') + ' Vale siempre su idea antes que el modelo.', seg: s.hecho ? (s.k === 4 ? 'A la portada' : 'Seguir') : null };
  },
  hacer(a, v, s) {
    s.k = s.k || 1; const es = this.D().e.split(' ');
    if (a === 'idea' && !s.hecho) { if (s.k === 2 && s.o2 == null) s.o2 = v; else if (s.k === 3 && s.o3 == null) s.o3 = v; }
    else if (a === 'pista') s.pi = Math.min(2, (s.pi || 0) + 1); else if (a === 'destapa') s.pi = 2;
    else if (a === 'marca' && !s.hecho) { ponEst(s.k === 1 ? es.filter(e => e !== 'tan') : s.k === 2 ? 'tan' : s.k === 3 ? 'porque' : es.concat('porque'), v, 'd'); s.hecho = v; if (s.k === 4) E.cur.def = { o2: s.o2, o3: s.o3 }; }
    else if (a === 'seguir' && s.hecho) { if (s.k === 4) sigue(); else { s.k++; s.hecho = 0; s.pi = 0; } }
  }
};
const PROP_ESC = ['', 'juzgado', 'a,34,34,52,o b,66,34,54,s ✏️,50,8,30,flota', 'terremoto lluvia:❗'];
const cuadroDe = (n, def) => { const D = SES[n - 1].def, o = def ? D.n3.o[def.o3] || D.n2.o[def.o2] || (def.o2 != null ? PROP_ESC : null) : null; return o ? { f: o[1], spec: o[2], fx: '' } : {}; };

/* ---------- portada y cierre ---------- */
PASOS.portada = {
  ver() {
    const n = E.cur.n, t = titular(n), k = cambios(), lista = (ids, cls, par) => ids.length ? h('div', { class: 'cambio ' + cls }, tx(par, 'h4'), h('p', { class: 'chips', lang: 'es' }, ids.slice(0, 14).map(id => h('span', {}, PALABRAS[id] ? PALABRAS[id].es : ESTR[id].es)))) : null;
    const nada = !k.sube.length && !k.nuevas.length && !k.baja.length && !k.eSube.length && !k.eBaja.length;
    return h('div', { class: 'cierre' }, portada(n, { titulo: t, propio: !!t, ...cuadroDe(n, E.cur.def) }),
      h('div', { class: 'c-lado' }, tx(t ? ['Tu frase, en portada.', 'Your sentence, on the front page.'] : ['Hoy no hay titular tuyo.', 'No headline of yours today.'], 'h2'),
        lista(k.nuevas.concat(k.sube), 'sube', ['Hoy son tuyas', 'Yours as of today']), lista(k.eSube, 'sube', ['Frases que ya te salen mejor', 'Sentences that come out better']), lista(k.baja, 'baja', ['Se escaparon: vuelven en la próxima', 'They got away: they’ll be back next time']), lista(k.eBaja, 'baja', ['Frases para repetir', 'Sentences to practice again']),
        nada ? tx(['Hoy no se ha movido ningún nivel.', 'No level moved today.'], 'p') : null,
        h('div', { class: 'acciones' }, boton(['Guardar y cerrar la sesión', 'Save and close the session'], () => cierraYGuarda(), 'rojo'), boton(['Ver el avance', 'See progress'], () => ir('avance'), 'blanco'))));
  },
  guia() { return { t: 'Portada y cierre', sol: null, frase: true, nota: SESN().g.fin || 'Que lea su titular en voz alta. Luego dos minutos de avance: señala una que subió y una que se escapó, sin drama: «Esta la rescatamos el próximo día». Guarda el archivo antes de colgar: sin archivo no hay memoria.' }; },
  hacer() { }
};
