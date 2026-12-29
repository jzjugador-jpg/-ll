/* ── EL RITMO: valles y picos ──
   Los picos (la escena que se cumple, la frase enorme, el confeti) son cortos y llegan cuando el alumno ya acertó.
   Entre pico y pico hay valles: nada se mueve solo, nada corre, y se ve qué significa cada cosa.
     1. La historia espera. Avanza cuando el alumno toca (en «Mi avance» se puede poner a correr sola).
     2. Nada se pide sin haberlo enseñado: piezas() presenta las palabras nuevas antes del reto.
     3. La ayuda se va retirando: las primeras veces se ve qué significa cada carta y cuántas hacen falta; después, no.
     4. A mitad de clase hay una parada, y se puede salir en cualquier momento: se sigue en el mismo punto. */
const AJ = (() => { try { return { auto: 0, trad: 1, ...JSON.parse(localStorage.getItem('vendu-ajustes')) }; } catch { return { auto: 0, trad: 1 }; } })();
const ajusta = (k, v) => { AJ[k] = v; try { localStorage.setItem('vendu-ajustes', JSON.stringify(AJ)); } catch { } };
/* cuántas veces ha usado bien cada carta (c:) y cada forma de frase (f:) */
const DOM = (() => { try { return JSON.parse(localStorage.getItem(LLAVE + '-dom')) || {}; } catch { return {}; } })();
const aprendio = k => { DOM[k] = (DOM[k] || 0) + 1; try { localStorage.setItem(LLAVE + '-dom', JSON.stringify(DOM)); } catch { } }, verde = (k, n) => (DOM[k] || 0) < n;

/* un botón y a esperar: el paso siguiente lo decide el alumno */
const sigue = async (h, t = _('Seguir'), cl = '') => { const id = VIAJE; panel(`${h}<button class="gr" id="va">${t}</button>`, cl); await clic('#va'); if (id !== VIAJE) await new Promise(() => { }); };

/* ── PIEZAS NUEVAS: antes de pedir una frase, se conocen sus palabras, sin prisa ── */
async function piezas(ids) {
  const N = [...new Set(ids)].filter(i => i !== 'name' && !DOM['v:' + i]); if (N.length < 2) { N.forEach(i => aprendio('v:' + i)); return; }
  const L = N.slice(0, 6), oidas = new Set(); globo(''); narra(''); Musica.valle(1);
  const P = panel(`<p class="orden">${_('Antes de seguir: piezas nuevas.')}</p>${haz(_('Toca cada una para oírla.'))}<div class="piezas n${L.length}">${L.map(i => { const c = CARTA[i]; return `<button data-i="${i}" class="c-${c.c}">${c.img ? c.k === 'P' ? lug(c.img) : im(c.img) : ''}<b>${esc(llena(c.t))}</b>${leeH(llena(c.t), 'i')}<span>${esc(c.es)}</span></button>`; }).join('')}</div><button class="gr" id="va" disabled>${_('Ya las tengo')}</button>`, 'calma');
  guia('piezas', nueva => $('.piezas button:not(.s)') || (nueva ? $('#va') : null));
  $('.piezas', P).onclick = v => { const b = v.target.closest('[data-i]'); if (!b) return; b.classList.add('s'); oidas.add(b.dataset.i); habla('yo', CARTA[b.dataset.i].t); if (oidas.size === L.length) $('#va').disabled = false; };
  await clic('#va'); calla(); L.forEach(i => aprendio('v:' + i));
  /* una comprobación pequeña: se oye una y se toca. Fallar no cuesta nada */
  if (L.length > 2) {
    const ok = azar(L); $$('.piezas button').forEach(b => { b.classList.remove('s'); $('span', b).classList.add('tapa'); }); $('.orden', P).textContent = _('¿Cuál es esta?'); pideHaz(_('Escucha y toca la que oyes.')); $('#va').remove(); window.RESP = `.piezas [data-i="${ok}"]`; habla('yo', CARTA[ok].t); guia('cual', () => $(window.RESP));
    await new Promise(z => { $('.piezas').onclick = v => { const b = v.target.closest('[data-i]'); if (!b || b.disabled) return; $('span', b).classList.remove('tapa'); if (b.dataset.i !== ok) { b.disabled = true; pideHaz(_('Esa no. Escúchala otra vez.')); habla('yo', CARTA[ok].t); return; } $('.piezas').onclick = null; window.RESP = ''; b.classList.add('si'); fx('bien'); setTimeout(z, 900); }; });
  }
  Musica.valle(0);
}
/* las cartas que hacen falta para este reto: primero la solución y, si sobra sitio, el resto de la mano */
const nuevasDe = (mano, ok) => { const s = posibles(mano).filter(l => cumple(l, ok)).sort((a, b) => a.sec.length - b.sec.length)[0]?.sec || []; return [...s, ...mano.filter(i => !s.includes(i))].filter((i, k, a) => a.indexOf(i) === k); };

/* ── LA PARADA de mitad de clase ── */
const DESCANSO = new Set(['cartas', 'charla', 'maletas', 'reparto', 'llaves', 'busca', 'duenos', 'random']);
const puntoMedio = P => { let m = -1; P.forEach((p, k) => { if (k > 2 && k < P.length - 2 && DESCANSO.has(P[k - 1].k) && (m < 0 || Math.abs(k - P.length / 2) < Math.abs(m - P.length / 2))) m = k; }); return P.length > 7 ? m : -1; };
async function parada_(c) {
  const id = VIAJE, L = montaje().slice(-3); globo(''); narra(''); verTicket(); quitaPeli(); Musica.valle(1);
  panel(`<p class="orden">${_('Vas por la mitad. Respira.')}</p>${L.length ? `<p class="nota">${_('Esto ya lo dices tú. Toca para oírlo:')}</p><div class="dichas">${L.map((o, i) => `<button data-i="${i}">${ic('son')}<b>${esc(llena(o.t))}</b></button>`).join('')}</div>` : ''}<button class="gr" id="va">${_('Seguir')}</button><button class="tx" id="desc">${_('Descansar: seguiré justo aquí')}</button>`, 'calma');
  if ($('.dichas')) $('.dichas').onclick = v => { const b = v.target.closest('[data-i]'); if (b) habla('yo', L[b.dataset.i].v || L[b.dataset.i].t); };
  const sale = await Promise.race([clic('#va').then(() => 0), clic('#desc').then(() => 1)]); Musica.valle(0); calla(); if (id !== VIAJE) await new Promise(() => { }); if (sale) { portada('ruta'); await new Promise(() => { }); }
}
