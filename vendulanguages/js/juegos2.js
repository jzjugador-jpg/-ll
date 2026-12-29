/* ── LAS ACTIVIDADES DE LA SEGUNDA TANDA ── window.RESP dice cuál es la respuesta: la usan el dedo que ayuda y prueba.mjs */
/* LAS LLAVES: suena el teléfono, oyes un número y das la llave. Algunos se arrepienten a mitad de frase */
const LLAVE2 = n => (n + 4) % 12 + 1;                                                    // el que cambia de idea siempre salta al mismo número: así caben sus voces
JUEGO.llaves = async p => {
  const Q = p.q, N = mezcla([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 7), ron = [[N[0]], [N[1]], [N[2]], [N[3], LLAVE2(N[3])], [N[4], LLAVE2(N[4])]]; verTicket(); escenario({ f: p.f, q: Q[0] }); globo('');
  panel(`<p class="orden">${p.tx}</p><button class="gr" id="va">${_('Contestar')}</button>`); fx('timbre'); await clic('#va');
  for (const [i, r] of ron.entries()) {
    const q = Q[i % Q.length], [t, es] = r.length > 1 ? FR.cambia(r[0], r[1]) : FR.cuarto(r[0]), ok = r.at(-1); escenario({ f: p.f, q }); globo(''); panel(`<p class="orden">${_('{0} de {1}. ¿Qué llave le das?', i + 1, ron.length)}</p>${haz(_('Escucha el número y toca esa llave.'))}<div class="llavero">${Array.from({ length: 12 }, (_, j) => `<button data-n="${j + 1}">${im('key')}<b>${j + 1}</b></button>`).join('')}</div><div class="fila"><button class="tx2" id="ro">${ic('son')} ${_('Otra vez')}</button><button class="tx2" id="rl">${ic('lento')} ${_('Lento')}</button></div>`, 'llaves');
    window.RESP = `.llavero [data-n="${ok}"]`; habla(q, t); $('#ro').onclick = () => habla(q, t); $('#rl').onclick = () => habla(q, t, true); guia('llaves', nueva => nueva ? null : $('#rl'));
    await new Promise(z => { $('.llavero').onclick = async v => { const b = v.target.closest('[data-n]'); if (!b || b.disabled) return; const n = +b.dataset.n; if (n !== ok) { fx('mal'); b.disabled = true; pideHaz(r.length > 1 && n === r[0] ? _('Ese lo dijo primero, pero cambió de idea. Escucha el final.') : _('Esa es «{0}». Escúchalo otra vez.', FR.num(n)[0].replace('.', ''))); await habla('yo', FR.num(n)[0]); habla(q, t); return; } $('.llavero').onclick = null; window.RESP = ''; fx('moneda'); b.classList.add('si'); globo(t, es, q); actua('j'); await habla('yo', FR.num(n)[0]); await espera(450); z(); }; });
  }
  globo(''); fx('bien');
};
/* LA BÚSQUEDA: te dicen dónde está y lo encuentras. BUSCA[p.de] = {f, q, sitios: {id: [mueble, posición, frase, traducción]}, r: rondas} */
JUEGO.busca = async p => {
  const B = BUSCA[p.de], ids = Object.keys(B.sitios), libres = mezcla(ids), n = B.cosas.length + 1; verTicket(); escenario({ f: B.f, q: B.q }); globo(''); panel(`<p class="orden">${p.tx}</p><button class="gr" id="va">${_('Buscar')}</button>`); await clic('#va');
  const tab = (hz, L = ids) => panel(`<p class="orden">${hz[0]}</p>${haz(hz[1])}<div class="sitios">${ids.map(k => `<button data-s="${k}" class="p-${B.sitios[k][1]}" ${L.includes(k) ? '' : 'disabled'} aria-label="${B.sitios[k][3]}">${im(B.sitios[k][0], 'mm')}<i></i></button>`).join('')}</div><div class="fila"><button class="tx2" id="ro">${ic('son')} ${_('Otra vez')}</button><button class="tx2" id="rv">${_('Ver la frase')}</button></div>`, 'llaves');
  const pide = (ok, c, dice) => new Promise(z => { window.RESP = `.sitios [data-s="${ok}"]`; $('.sitios').onclick = async v => { const b = v.target.closest('[data-s]'); if (!b || b.disabled) return; const k = b.dataset.s; if (k !== ok) { fx('mal'); b.classList.add('no'); b.disabled = true; pideHaz(_('Ahí no hay nada. Escucha otra vez.')); dice(); return; } $('.sitios').onclick = null; window.RESP = ''; fx('magia'); $('i', b).innerHTML = im(CARTA[c]?.img || c); b.classList.add('si'); await espera(700); z(); }; });
  for (const [i, c] of B.cosas.entries()) {
    const ok = libres[i % libres.length], [t, es] = FR.hayen(c, ok); escenario({ f: B.f, q: B.q }); globo(''); tab([_('{0} de {1}. ¿Dónde está?', i + 1, n), _('Escucha y toca el lugar.')]); const dice = () => habla(B.q, t); dice(); $('#ro').onclick = dice; $('#rv').onclick = () => globo(t, es, B.q); guia('busca', nueva => nueva ? null : $('#rv')); await pide(ok, c, dice); globo(t, es, B.q); await espera(700);
  }
  /* la última se deduce: solo dicen dónde NO está */
  const L = mezcla(ids), ok = L[0], no = L.slice(1), c = B.ultima, F = no.map(k => FR.nohayen(c, k)); escenario({ f: B.f, q: B.q }); globo(''); tab([_('{0} de {1}. Ahora solo te dicen dónde NO está.', n, n), _('Escucha y toca el único lugar que queda.')]);
  const dice = async () => { for (const [t, es] of F) { globo(t, es, B.q); if (!await habla(B.q, t) || !$('.sitios')) return; } }; $('#ro').onclick = dice; $('#rv').onclick = () => pideHaz(F.map(f => f[0]).join(' ')); guia('busca2', nueva => nueva ? null : $('#rv')); dice(); await pide(ok, c, () => { }); calla(); fx('bien'); const [t, es] = FR.hayen(c, ok); globo(t, es, B.q); await decir([[t, '', t]], { tx: _('Dilo tú: ¿dónde está?') });
};
/* ¿DE QUIÉN ES?: importa lo que dicen y también quién lo dice */
JUEGO.duenos = async p => {
  const D = DUENOS[p.de], R = mezcla(D.r); verTicket(); escenario({ f: D.f, q: R[0][0] }); globo(''); panel(`<p class="orden">${p.tx}</p><button class="gr" id="va">${_('Repartir')}</button>`); await clic('#va');
  for (const [i, [q, t, es, ok, c, por]] of R.entries()) {
    escenario({ f: D.f, q, y: [CARTA[c]?.img || c] }); globo(t, es, q); panel(`<p class="orden">${_('{0} de {1}. ¿A quién se lo das?', i + 1, R.length)}</p>${haz(_('Fíjate en quién habla. Toca al dueño.'))}<div class="duenos">${D.g.map(k => `<button data-q="${k}">${im(k)}<b>${k === 'yo' ? _('Tú') : NOMBRE(k)}</b></button>`).join('')}</div>`, 'llaves'); habla(q, t); window.RESP = `.duenos [data-q="${ok}"]`; guia('duenos', nueva => nueva ? $(window.RESP) : null);
    await new Promise(z => { $('.duenos').onclick = async v => { const b = v.target.closest('[data-q]'); if (!b || b.disabled) return; if (b.dataset.q !== ok) { fx('mal'); b.disabled = true; pideHaz(por); habla(q, t); return; } $('.duenos').onclick = null; window.RESP = ''; fx('bien'); b.classList.add('si'); await espera(650); z(); }; });
  }
  globo('');
};
/* EL LIBRITO: una sola frase, y no sabes qué significa (prólogo del juego de español) */
JUEGO.librito = async p => {
  escenario({ f: p.f, q: p.q }); globo(p.di[0], p.di[1], p.q); await habla(p.q, p.di[0]); panel(`<p class="orden">${p.tx}</p>${haz(p.hz)}<button class="librito" id="lib"><small>${p.lib}</small><b>${p.t}</b></button>`); guia('librito', () => $('#lib')); await clic('#lib'); $('#lib').disabled = true; globo(''); await golpe(p.t);
};
/* LAS NOTAS: ahora entiendes tu propia letra. Cada nota va a su sitio */
JUEGO.notas = async p => {
  verTicket(); escenario({ f: p.f, q: 'yo' }); globo(''); const quedan = new Set(p.items.map((_, i) => i)), M = mezcla(p.items.map((x, i) => [x, i]));
  for (const [i, [img, donde, t, es]] of p.items.entries()) {
    panel(`<p class="orden">${i ? '' : p.tx + ' '}${donde}</p>${haz(_('Toca la nota que va ahí.'))}<div class="donde_">${im(img)}</div><div class="notitas">${M.filter(([, j]) => quedan.has(j)).map(([x, j]) => `<button data-i="${j}">${x[2]}</button>`).join('')}</div><p class="pista v" aria-live="polite">&nbsp;</p>`, 'llaves'); window.RESP = `.notitas [data-i="${i}"]`; guia('notas', nueva => nueva ? $(window.RESP) : null);
    await new Promise(z => { $('.notitas').onclick = async v => { const b = v.target.closest('[data-i]'); if (!b || b.disabled) return; const j = +b.dataset.i; $('.pista').textContent = p.items[j][3]; if (j !== i) { fx('mal'); b.disabled = true; return; } $('.notitas').onclick = null; window.RESP = ''; fx('sello'); b.classList.add('si'); await habla('yo', t); await espera(300); z(); }; }); quedan.delete(i);
  }
};
