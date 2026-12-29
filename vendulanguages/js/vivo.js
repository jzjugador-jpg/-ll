/* ── LA CLASE VIVA ── la historia y la explicación son la misma cosa.
   Regla de la casa: nadie explica nada si no hace falta para lo que está pasando. Alguien se mete en un lío, no sabes decirlo,
   la gente del lugar te lo enseña ahí mismo, lo dices y se cumple. Nunca van dos explicaciones seguidas sin que pase algo.
   Una clase es viva cuando lleva «viva: 1» en historia.js. Sus pasos se llaman igual que siempre (aprende, explica…) y llevan «q»: quién lo enseña.
   Así el repaso, la auditoría y las voces siguen funcionando igual.
     parte    un rótulo de película que pasa solo      aprende  te da una palabra y tú la jalas hasta tu boca (o m: 'molde', 'modales')
     explica  m: 'pila'; con callada: 1 solo se guarda  dime    te hablan y contestas: lo que digas se cumple, también lo equivocado
     mensaje  te escribe la jefa (js/lugar.js) */
const esViva = () => $('#app').hasAttribute('data-viva'), parado = () => new Promise(() => { });
/* lo que piensa tu personaje, siempre en español: es tu voz en toda la historia */
const cabeza_ = q => `<i class="cbz" style="background-image:url(${src(q)})"></i>`;
const pien = t => t ? `<p class="pien">${cabeza_('yo')}<span>${esc(llena(t))}</span></p>` : '';
const panelV = (h, cl = '') => panel(h, 'viva_ ' + cl);
/* el panel va encima de la escena: los personajes suben lo justo para que nadie les tape la cara */
new ResizeObserver(L => $('#juego').style.setProperty('--pz', L[0].target.offsetHeight + 'px')).observe($('#pan'));
const vivoAun = id => id === VIAJE ? 0 : parado();
const sigueV = async (id, t) => { const b = document.createElement('button'); b.className = 'gr'; b.id = 'va'; b.textContent = t || _('Seguir'); $('#pan').append(b); bot_(b, [{ transform: 'translateY(16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 }); await clic('#va'); calla(); await vivoAun(id); };
/* la palabra que ya es tuya: qué dice, qué significa y cómo suena */
const mia_ = f => `<button class="mia" data-s="${esc(llena(f.t))}">${ic('son')}<b>${esc(llena(f.t))}</b><span>${esc(llena(f.es))}</span>${f.n ? `<small>${esc(llena(f.n))}</small>` : ''}</button>`;
document.addEventListener('click', v => { const b = v.target.closest?.('.mia,.bloc[data-s]'); if (b) { v.stopPropagation(); habla('yo', crudo(b.dataset.s)); } });
const obra_ = (h, cl) => { $('.obra')?.remove(); const o = document.createElement('div'); o.className = 'obra ' + cl; o.innerHTML = h; $('#esc').append(o); return o; };
const quitaObra = () => $$('.obra,.toma_').forEach(e => e.remove());
/* le pasa algo a la escena: {f, y, como, cara, c, fx, oscuro, ges, di: [inglés, español, quién]} */
async function pasa_(r, p, q) {
  if (r.fx) fx(r.fx); if (r.f || r.y || r.como || r.cara || r.c || r.luz) escenario({ f: r.f || p.f, q: r.como || q, y: r.y || [], cara: r.cara || '', c: r.c || '', oscuro: r.luz ? 0 : p.oscuro }); if (r.ges) actua(r.ges);
  if (r.di) { const k = r.di[2] || q; globo(r.di[0], r.di[1], k); await habla(k, r.di[0]); }
}
/* resumir la explicación en el cuaderno, sin pantalla aparte: ya se vivió */
const guardaExpl = p => { aprendio('x:' + p.id); (p.e || []).forEach(e => conocida(e[0])); };

const OBRA = {
  /* TE DAN UNA PALABRA: sale de su boca, cuelga, la jalas y es tuya. Al decirla, se cumple */
  async toma(p) {
    const id = VIAJE;
    for (const w of p.w) {
      const f = ficha(w), v = w[5] || {}, q = v.q || p.q, t = llena(f.t), suya = v.dice || [t, f.es]; quitaObra(); narra('');
      escenario({ f: v.f || p.f, q, cara: v.cara || '', y: v.antes || [], oscuro: p.oscuro }); globo(''); panelV(pien(v.pien), 'solo'); if (v.fx0) fx(v.fx0); if (v.g0) actua(v.g0); await espera(250); await vivoAun(id);
      globo(suya[0], '', q); await habla(q, suya[0]); await vivoAun(id);
      /* el globo suelta la palabra */
      const G = $('#globo'), T = document.createElement('button'); T.className = 'toma_'; T.innerHTML = `<i></i><i></i>${blo([f.t, w[6] || 'v'])}`; T.style.top = G.offsetTop + G.offsetHeight - 4 + 'px'; $('#esc').append(T); bot_(T, [{ transform: 'translateY(-70px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 460 }); fx('carta');
      $('#pan').insertAdjacentHTML('beforeend', haz(_('Jala la palabra hacia ti y dila tú.'))); window.RESP = '.toma_'; guia('toma', () => $('.toma_')); await new Promise(r => jala(T, r)); await vivoAun(id);
      window.RESP = ''; fx('garra'); T.disabled = true; const B = $('.blo', T), a = B.getBoundingClientRect(); T.classList.add('ida'); panelV(`<div class="boca">${cabeza_('yo')}${blo([f.t, w[6] || 'v'])}</div>`, 'solo'); const N = $('.boca .blo'), b = N.getBoundingClientRect();
      if (!CALMA) { await N.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top - b.top}px)` }, { transform: 'scale(1.16,.8)', offset: .8 }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.5,0,.6,1)' }).finished.catch(() => { }); } T.remove(); globo(''); fx('sello'); zumba(20); conocida(f.t); if (f.id && !DOM['v:' + f.id]) aprendio('v:' + f.id); if (f.ej) conocida(f.ej[0]); S.d++;
      await habla('yo', t); await vivoAun(id); await pasa_(v.r || { ges: 'j' }, { ...p, f: v.f || p.f }, q); await vivoAun(id);
      panelV(mia_(f)); await sigueV(id); globo('');
    }
  },
  /* EL MOLDE: contar cosas en la barra. Lo que se cuenta lleva «a»; lo que se derrama, nada; lo que es único, «the» */
  async molde(p) {
    const id = VIAJE, F = p.w.map(ficha), V = new Set(); escenario({ f: p.f, q: p.q }); globo(''); const O = obra_(p.w.map((w, i) => `<button data-i="${i}" class="cos_">${im(w[5].i)}<b class="et_"></b></button>`).join(''), 'mostrador'); $$('.cos_', O).forEach((e, i) => bot_(e, [{ transform: 'translateY(-300px)' }, { transform: 'none' }], { duration: 420, delay: i * 110, fill: 'backwards' }));
    const P = panelV(`${pien(p.pien)}<div class="aqui_"></div>${haz(_('Toca las cosas de la barra, una por una.'))}`), A = $('.aqui_', P), prox = () => $('.cos_:not(.s)', O); window.RESP = '.mostrador .cos_:not(.s)'; guia('molde', prox);
    await new Promise(fin => { let oc = 0; O.onclick = async v => {
      const b = v.target.closest('.cos_'); if (!b || oc) return; oc = 1; window.RESP = ''; const i = +b.dataset.i, f = F[i], w = p.w[i][5], I = $('img', b), t = llena(f.t); b.classList.add('s'); $$('.cos_', O).forEach(e => e.classList.toggle('a', e === b)); fx('toque'); $('.et_', b).textContent = t; $('.pien', P)?.remove(); A.innerHTML = mia_({ ...f, n: w.nota }); bot_($('.mia', A), [{ transform: 'scale(.8)' }, { transform: 'none' }], { duration: 260 }); conocida(t); if (f.id && !DOM['v:' + f.id]) aprendio('v:' + f.id);
      if (w.ef === 'cuenta') for (let k = 1; k < 4; k++) { const n = document.createElement('u'); n.textContent = k; n.style.left = 20 + k * 15 + '%'; b.append(n); bot_(n, [{ transform: 'translateY(30px) scale(.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 }); fx('carta'); await espera(CALMA ? 0 : 230); }
      if (w.ef === 'derrama') { fx('quita'); I.animate([{ transform: 'none' }, { transform: 'rotate(-68deg) translateY(-10%)' }], { duration: CALMA ? 1 : 480, fill: 'forwards', easing: 'cubic-bezier(.5,0,.8,.4)' }); b.insertAdjacentHTML('beforeend', '<s class="charco"></s>'); await espera(420); } if (w.ef === 'unico') { fx('magia'); b.classList.add('brilla'); await espera(260); }
      if (id !== VIAJE) return; await habla('yo', t); await espera(250); $$('u', b).forEach(e => e.remove()); V.add(i); oc = 0; if (V.size === F.length) return fin(); window.RESP = '.mostrador .cos_:not(.s)';
    }; }); await vivoAun(id); O.onclick = null; pideHaz(''); $$('.cos_', O).forEach(e => e.classList.remove('a')); A.innerHTML = `<div class="regl_">${p.fin.map(([a, b, c]) => `<p><b class="c-${c}">${a}</b><span>${b}</span></p>`).join('')}</div>`; fx('ding'); await sigueV(id); quitaObra();
  },
  /* MODALES: la misma pregunta dicha por dos personas. Una tumba la puerta y la otra toca el timbre */
  async modales(p) {
    const id = VIAJE, V = new Set(), q = p.con; escenario({ f: p.f, q }); globo(''); const P = panelV(`${pien(p.pien)}<div class="aqui_"></div>${haz(_('Toca a los dos y mira qué pasa.'))}<div class="dosm">${p.dos.map((d, i) => `<button data-i="${i}">${cabeza_(d.q)}<small>${d.modo}</small></button>`).join('')}</div>`), A = $('.aqui_', P); window.RESP = '.dosm button:not(.s)'; guia('modales', () => $('.dosm button:not(.s)'));
    await new Promise(fin => { let oc = 0; $('.dosm').onclick = async v => {
      const b = v.target.closest('[data-i]'); if (!b || oc) return; oc = 1; window.RESP = ''; const d = p.dos[b.dataset.i]; $$('.dosm button').forEach(e => e.classList.toggle('a', e === b)); b.classList.add('s'); fx(d.fx); $('.pien', P)?.remove(); globo(d.t, d.es, d.q); A.innerHTML = `<div class="desar">${d.p.map(([a, e, c]) => `<span class="bloc c-${c}" data-s="${a}"><b>${a}</b><small>${e}</small></span>`).join('')}</div>`; const e = $('#esc .act');
      if (d.mal) { e?.animate([{ transform: 'none' }, { transform: 'translateY(18%) scale(.8)' }, { transform: 'translate(3%,18%) scale(.8)' }, { transform: 'translate(-3%,18%) scale(.8)' }, { transform: 'translateY(18%) scale(.8)', offset: .8 }, { transform: 'none' }], { duration: CALMA ? 1 : 1700 }); } else setTimeout(() => actua('j'), 500);
      await habla(d.q, d.t); if (id !== VIAJE) return; A.insertAdjacentHTML('beforeend', `<p class="sub yo">${esc(d.nota)}</p>`); conocida(d.t); await espera(300); V.add(b.dataset.i); oc = 0; if (V.size > 1) return fin(); window.RESP = '.dosm button:not(.s)';
    }; }); await vivoAun(id); p.w.forEach(w => { const f = ficha(w); if (f.id) aprendio('v:' + f.id); conocida(f.t); if (f.ej) conocida(f.ej[0]); }); pideHaz(''); await sigueV(id); globo('');
  },
  /* LA PILA: la frase es lo que sostiene al personaje. Si falta una pieza, se cae */
  async pila(p) {
    const id = VIAJE, v = p.pila; escenario({ f: p.f, q: '' }); globo(''); narra('');
    const O = obra_(`<div class="enc_">${persona(v.de)}</div><div class="patas"><span class="hoyo_"></span>${v.b.slice(1).map(x => blo(x)).join('')}</div>`, 'pila'), E = $('.enc_', O), cae = () => { fx('viento'); return E.animate([{ transform: 'none' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(-13deg) translate(-8%,6%)', offset: .6 }, { transform: 'rotate(-24deg) translate(-20%,24%)', offset: .74 }, { transform: 'rotate(-20deg) translate(-18%,20%)', offset: .84 }, { transform: 'none' }], { duration: CALMA ? 1 : 1900, easing: 'ease-in-out' }).finished.catch(() => { }); };
    panelV(pien(v.pien), 'solo'); globo(v.mal[0], v.mal[1], v.voz); await Promise.all([habla(v.voz, v.mal[0]), cae()]); await vivoAun(id); fx('mal');
    panelV(`${pien(v.pien2)}<button class="falta_">${blo(v.b[0])}</button>${haz(_('Pon «{0}» donde falta.', v.b[0][0]))}`); const B = $('.falta_'), H = $('.hoyo_', O); window.RESP = '.falta_'; guia('pila', () => $('.falta_')); let I = setInterval(() => { if (!O.isConnected || id !== VIAJE) return clearInterval(I); if (!CALMA) E.animate([{ transform: 'none' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(3deg)' }, { transform: 'none' }], { duration: 900 }); }, 1700);
    await new Promise(r => mano_(B, { toca: r, suelta: (x, y, dx, dy) => { if (dentroDe(x, y, O, 30) || dy < -70) { r(); return true; } return false; } })); clearInterval(I); await vivoAun(id); window.RESP = '';
    const a = $('.blo', B).getBoundingClientRect(); H.outerHTML = blo(v.b[0]); const N = $('.patas .blo', O), b = N.getBoundingClientRect(); B.style.visibility = 'hidden'; pideHaz(''); if (!CALMA) await N.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'scale(1.2,.8)', offset: .8 }, { transform: 'none' }], { duration: 380, easing: 'ease-in' }).finished.catch(() => { }); fx('sello'); zumba(25); globo(v.bien[0], v.bien[1], v.voz); O.classList.add('firme'); await habla(v.voz, v.bien[0]); await vivoAun(id);
    fx('magia'); E.innerHTML = persona(v.a); bot_(E, [{ transform: 'scale(.3) rotate(-200deg)' }, { transform: 'none' }], { duration: 620 }); setTimeout(() => anima($('.per', E), 'j'), 650); guardaExpl(p); panelV(`<div class="regl_">${v.fin.map(([x, y, c]) => `<p><b class="c-${c}">${x}</b><span>${y}</span></p>`).join('')}</div>`); await sigueV(id); quitaObra(); globo('');
  }
};
/* las mismas claves de siempre: si el paso dice quién lo enseña, ocurre en escena */
for (const k of ['aprende', 'explica', 'parte']) { const antes = JUEGO[k]; JUEGO[k] = p => k === 'parte' ? (esViva() ? rotulaV(p) : antes(p)) : p.callada ? guardaExpl(p) : p.q ? OBRA[p.m || 'toma'](p) : antes(p); }
/* el rótulo de cada parte: pasa solo, como en las películas, y dice qué se practica */
function rotulaV(p) { window.PARTE = p; $$('.rotv').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'rotv'; d.innerHTML = `<small>${_('Parte {0} de {1} · Vas a practicar', p.i, p.de)}</small><b>${esc(p.n)}</b>`; $('#juego').append(d); fx('estatica'); setTimeout(() => d.remove(), 4600); if (p.i > 1) Musica.valle(0); }

/* TE HABLAN Y CONTESTAS. ops: [frase, 1 si va, lo que provoca]. Lo equivocado también se cumple: se ve, se ríe uno, y se vuelve a intentar */
JUEGO.dime = async p => {
  const id = VIAJE; quitaObra(); narra('');
  for (const t of p.t) {
    const no = new Set(), O = mezcla(t.ops.map((o, i) => [o, i])), base = () => escenario({ f: t.f || p.f, q: t.q, cara: t.cara || '', y: t.y || [], oscuro: p.oscuro });
    if (t.peli) { base(); globo(''); panelV('', 'solo'); await peli(t.peli); await vivoAun(id); } if (t.fx) fx(t.fx); base(); globo(t.di[0], t.di[1], t.voz || t.q); panelV(pien(t.pien), 'solo'); await habla(t.voz || t.q, t.di[0]); await vivoAun(id);
    for (;;) {
      panelV(`${pien(no.size ? t.pista || t.pien : t.pien)}${haz(t.haz || _('Contesta: toca lo que quieres decir.'))}<div class="tiras">${O.map(([o, i]) => `<button data-i="${i}" ${no.has(i) ? 'disabled' : ''}>${cabeza_('yo')}<b>${esc(llena(o[0]))}</b></button>`).join('')}</div>`); const ok = t.ops.findIndex(o => o[1]); window.RESP = `.tiras [data-i="${ok}"]`; guia('dime', n => n || no.size ? $(window.RESP) : null);
      const i = await new Promise(r => { $('.tiras').onclick = v => { const b = v.target.closest('[data-i]'); if (b && !b.disabled) r(+b.dataset.i); }; }); await vivoAun(id); window.RESP = ''; const [tx, bien, r = {}] = t.ops[i], b = $(`.tiras [data-i="${i}"]`); $$('.tiras button').forEach(e => { e.disabled = true; e.classList.toggle('s', e === b); }); pideHaz(''); fx('sello'); S.d++; if (bien) apunta({ t: tx }); await habla('yo', tx); await vivoAun(id);
      await pasa_(r, { ...p, f: t.f || p.f }, t.q); await vivoAun(id); if (r.nota) { panelV(pien(r.nota)); await sigueV(id, bien ? _('Seguir') : _('Intentar otra vez')); } else await espera(500); await vivoAun(id);
      if (bien) { fx('bien'); conocida(tx); break; } no.add(i); base(); globo(t.di[0], t.di[1], t.voz || t.q);
    }
  } globo('');
};
