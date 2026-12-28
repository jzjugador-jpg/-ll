/* ─────────── EL MERCADILLO DEL SEÑOR HUEVO ───────────
   Lo que solo usa la unidad «De compras»: tres metáforas (lejos, hincha, balanza) y tres juegos (mercado, paga, regateo).
   Aquí {llaves} es la palabra que se aprende (este, muy, cuesta…) y [corchetes] es la cosa. */
Object.assign(MET, {
  /* ESTE lo toco con la mano · ESE lo señalo con el dedo · AQUEL necesita prismáticos.
     v: quién mira · g: la cosa · p: 0 cerca, 1 en medio, 2 lejos · w: lo que se dice (este, esa, aquellos…) */
  lejos: {
    monta: i => `<div class="lejo p${i.p}"><i class="le-c"></i><div class="le-v">${im(i.v)}</div><div class="le-g">${im(i.g)}</div><div class="le-h">${im(['mano_toca', 'dedo', 'prismaticos'][i.p])}</div><b class="le-w">${i.w}</b></div>`,
    listo: z => { FX.aire(); mueve(z.querySelector('.le-g'), [{ transform: 'translateY(-40vh)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }); }, ops: i => i.op, ay: i => i.ay || ['Está a tu lado: lo tocas con la mano.', 'Está un poco lejos: lo señalas con el dedo.', 'Está lejísimos: necesitas prismáticos.'][i.p],
    mal: z => { FX.prrt(); mueve(z.querySelector('.le-v'), [0, 9, -9, 5, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 460 }); },
    bien: async (z, i) => { const t = z.querySelector('.lejo'), h = z.querySelector('.le-h'), g = z.querySelector('.le-g'), w = z.querySelector('.le-w'); t.classList.add('ya'); FX.sube(); if (i.p === 2) { await mueve(h, [{ transform: 'translateY(30vh) scale(.6)' }, { transform: 'none' }], { duration: 520, easing: MUELLE }).finished; nota(1200, 1200, .08, 0, 'sine', .1); await mueve(g, [{ transform: 'none' }, { transform: 'scale(2.1)' }, { transform: 'scale(2)' }, { transform: 'none' }], { duration: 1300 }).finished; }
      else { const a = centro(h), b = centro(g); await mueve(h, i.p ? [{ transform: 'translateX(-14vw)' }, { transform: 'translateX(18px)' }, { transform: 'none' }] : [{ transform: 'translateX(-14vw)' }, { transform: `translate(${Math.max(0, (b[0] - a[0]) * .55)}px,${(b[1] - a[1]) * .5}px)` }], { duration: 620, easing: 'ease-out', fill: 'forwards' }).finished; if (!i.p) FX.pop(); bota2(g); await espera(420); }
      FX.plof(); mueve(w, [{ transform: 'scale(2.2)' }, { transform: 'none' }], { duration: 420, easing: MUELLE }); chispas(g, 16); await espera(700); }
  },
  /* MUY es la bomba de aire: hincha una cualidad (muy grande). MUCHO es el carrito: acumula cosas (muchos huevos) o veces (me gusta mucho).
     w: 'muy' o 'mucho' (o mucha, muchos, muchas) · g: el dibujo que se hincha o se amontona · n: cuántos caen en el carrito (7 si no se dice) · c: la cualidad o la cosa */
  hincha: {
    monta: i => `<div class="hinc"><div class="hi-b">${im('bomba')}<b>MUY</b></div><div class="hi-g"><span>${im(i.g)}</span><b>${i.c}</b></div><div class="hi-c">${im('carrito')}<i class="hi-m"></i><b>MUCHO</b></div></div>`,
    listo: z => mueve(z.querySelector('.hi-g'), [{ transform: 'translateY(-50vh)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || (i.w === 'muy' ? 'Es una cualidad: se hincha con aire.' : 'Son cosas o veces: se echan al carrito.'),
    mal: z => { FX.prrt(); mueve(z.querySelector('.hi-g'), [0, 12, -12, 6, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 460 }); },
    bien: async (z, i) => { const g = z.querySelector('.hi-g span'); if (i.w === 'muy') { const b = z.querySelector('.hi-b'); b.classList.add('ya'); for (let k = 1; k < 4; k++) { ruido(.28, 500, 1500, .3); mueve(b, [{ transform: 'none' }, { transform: 'scaleY(.86)' }, { transform: 'none' }], { duration: 300 }); await mueve(g, [{ transform: `scale(${1 + (k - 1) * .24})` }, { transform: `scale(${1 + k * .24 + .1})` }, { transform: `scale(${1 + k * .24})` }], { duration: 340, easing: 'ease-out', fill: 'forwards' }).finished; } nota(300, 900, .3, 0, 'sine', .12); chispas(g, 18); }
      else { const c = z.querySelector('.hi-c'), m = z.querySelector('.hi-m'), n = i.n || 7; c.classList.add('ya'); for (let k = 0; k < n; k++) { const e = document.createElement('em'); e.innerHTML = im(i.g); e.style.left = 8 + (k * 37) % 62 + '%'; e.style.bottom = Math.floor(k / 3) * 22 + '%'; m.append(e); nota(420 + k * 60, 300 + k * 60, .09, 0, 'triangle', .12); mueve(e, [{ transform: 'translateY(-38vh) rotate(-90deg)' }, { transform: 'none' }], { duration: 380, easing: 'ease-in' }); await espera(130); } await espera(350); FX.plof(); chispas(c, 18); mueve(c, [{ transform: 'none' }, { transform: 'scale(1.1,.9)' }, { transform: 'none' }], { duration: 420, easing: MUELLE }); }
      await espera(750); }
  },
  /* CUESTA o CUESTAN: la balanza. Una cosa, un peso: cuesta. Varias cosas pesan más, y al verbo se le añade una pesa: la N.
     g: la cosa · k: cuántas · w: 'cuesta' o 'cuestan' · e: el precio */
  balanza: {
    monta: i => `<div class="bala"><div class="ba-b">${im('bal_base')}</div><div class="ba-z"><div class="ba-i">${im('bal_brazo')}<span class="ba-g">${im(i.g).repeat(i.k)}</span><span class="ba-m">${im('monedero')}<b>${i.e}</b></span></div></div><i class="ba-n">N</i></div>`,
    listo: z => { FX.baja(); mueve(z.querySelector('.ba-g'), [{ transform: 'translateY(-40vh)' }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.5,0,1,.7)' }); }, ops: i => i.op, ay: i => i.ay || (i.k > 1 ? 'Hay más de una cosa: el verbo pesa más.' : 'Hay una sola cosa: un verbo sin pesas.'),
    mal: z => { FX.prrt(); mueve(z.querySelector('.ba-z'), [0, 5, -5, 3, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 460 }); },
    bien: async (z, i) => { const t = z.querySelector('.bala'), N1 = z.querySelector('.ba-n'); if (i.k > 1) { N1.classList.add('ya'); FX.baja(); await mueve(N1, [{ transform: 'translateY(-40vh) rotate(-40deg)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.5,0,1,.7)' }).finished; FX.bum(); } FX.sube(); t.classList.add('ya'); await espera(900); [784, 988, 1319].forEach((x, k) => nota(x, x, .12, k * .09, 'triangle', .13)); chispas(z.querySelector('.ba-g'), 12); chispas(z.querySelector('.ba-m'), 12); await espera(600); }
  }
});
const bota2 = e => mueve(e, [{ transform: 'none' }, { transform: 'scale(1.2,.8)' }, { transform: 'none' }], { duration: 420, easing: MUELLE });
Object.assign(JUEGOS, {
  /* el puesto a tres distancias: las mismas cosas están cerca, en medio y lejos. Solo ESTE, ESE o AQUEL dice cuál es.
     cosas: [[dibujo, nombre] ×4] · items {t: lo que se pide, r: [fila, columna] (fila 0 = este, 1 = ese, 2 = aquel), q, d} */
  mercado(z, d) {
    let n = 0, ya = false; TOT = d.items.length; prog(0); const F = [2, 1, 0], O = F.map(() => baraja(d.cosas.map((_, k) => k)));
    z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)"></div><div class="merc">${F.map((f, j) => `<div class="me-f f${f}"><span>${['tu mano', 'tu dedo', 'tus prismáticos'][f]}</span>${O[j].map(k => `<button data-r="${f},${k}" aria-label="${esc(d.cosas[k][1])}">${im(d.cosas[k][0])}</button>`).join('')}</div>`).join('')}</div><div class="ops" id="o"></div><div class="msg" id="msg">Escucha: ¿cuál quiere? ¿Este, ese o aquel?</div>`;
    const sig = () => { const i = d.items[n], dice = v => habla(i.t, 'huv', v); ya = false; $('#fr').innerHTML = md(i.t); dice(); $('#o').innerHTML = '<button class="op barro" id="ot">Escuchar</button>'; $('#ot').onclick = () => dice(.85);
      $$('.me-f button', z).forEach(b => b.onclick = () => { if (ya) return; const [f, k] = b.dataset.r.split(',').map(Number); if (f !== i.r[0] || k !== i.r[1]) { sMal(); mueve(b, [0, 8, -8, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 300 }); return msg(k !== i.r[1] ? 'Eso es otra cosa. Escucha otra vez.' : ['¡Sí, pero más cerca! Lo toca con la mano.', '¡Sí, pero ese está en medio! Lo señala con el dedo.', '¡Sí, pero está más lejos! Usa los prismáticos.'][i.r[0]]); } ya = true; sOk(); bota2(b); chispas(b, 16); msg(bien()); habla(i.d, qv(i.q)); $('#o').innerHTML = '<button class="gr barro" id="sg">¡Lo he dicho! Siguiente</button>'; let y = 0; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); msg(''); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }); };
    sig();
  },
  /* la caja: se oye un precio con letras y se paga con billetes y monedas exactos. items {g: la cosa, t: 'Cuesta {doscientos treinta} monedas.', n: 230, q, d} · con: los billetes que hay (500, 100, 10, 1) */
  paga(z, d) {
    let n = 0; TOT = d.items.length; prog(0); const B = d.con || [100, 10, 1], G = { 500: 'bi_500', 100: 'bi_100', 10: 'bi_10', 1: 'mo_1' };
    const sig = () => { const i = d.items[n]; let P = [], ya = false; z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)">${md(i.t)}</div><div class="paga"><div class="pa-g">${im(i.g)}</div><div class="pa-m" id="pm"></div><div class="pa-t"><small>Has puesto</small><b id="pt">0</b></div></div><div class="pa-b">${B.map(b => `<button class="barro" data-b="${b}" aria-label="${b}">${im(G[b])}</button>`).join('')}</div><div class="ops" id="o"><button class="op barro" id="ot">Escuchar</button><button class="gr bl barro" id="qu">Quitar</button><button class="gr ver barro" id="pg">¡Pago!</button></div><div class="msg" id="msg">${n ? '' : 'Escucha el precio y pon el dinero en la mesa.'}</div>`;
      const dice = v => habla(i.t, 'huv', v), pinta = () => { const s = P.reduce((a, b) => a + b, 0); $('#pt').textContent = s; $('#pm').innerHTML = [...P].sort((a, b) => b - a).map(b => im(G[b])).join(''); return s; }; dice(); $('#ot').onclick = () => dice(.85);
      $$('.pa-b button', z).forEach(b => b.onclick = () => { if (ya) return; if (P.length > 29) return msg('¡La mesa está llena! Usa billetes más grandes.'); P.push(+b.dataset.b); nota(700 + P.length * 20, 900, .06, 0, 'triangle', .1); pinta(); }); $('#qu').onclick = () => { if (!ya) { P.pop(); FX.pop(); pinta(); } };
      $('#pg').onclick = () => { if (ya) return; const s = pinta(); if (s !== i.n) { sMal(); mueve($('.pa-t'), [0, 9, -9, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 300 }); return msg(s < i.n ? '¡Falta dinero! Escucha otra vez.' : '¡Es demasiado! Quita algo.'); } ya = true; sOk(); [988, 1319].forEach((x, k) => nota(x, x, .16, k * .1, 'square', .1)); chispas($('.pa-g'), 18); bota2($('.pa-g')); msg('¡Exacto! Ahora dilo tú: ¿cuánto cuesta?'); habla(i.d, qv(i.q)); $('#o').innerHTML = '<button class="gr barro" id="sg">¡Lo he dicho! Siguiente</button>'; let y = 0; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }; };
    sig();
  },
  /* el regateo: el vendedor pide mucho y con cada buena frase el precio baja. items {g: la cosa, v: el precio del principio, q: el vendedor, r: [[lo que dice, [frase buena, mala, mala], el precio nuevo, ayuda] ×3], d: lo que dice al vender} */
  regateo(z, d) {
    let n = 0; TOT = d.items.length; prog(0);
    const sig = () => { const i = d.items[n]; let k = 0, p = i.v; z.innerHTML = `<div class="rega"><div class="re-v">${im(i.q)}</div><div class="re-p"><div>${im(i.g)}</div><b id="rp">${p}</b><small>monedas</small></div></div><div class="pan pmet"><div class="fr" id="fr"></div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div>`; entra($$('.rega>*', z), 130);
      const ronda = () => { const [t, op, nuevo, ay] = i.r[k]; $('#fr').innerHTML = md(t); habla(t, qv(i.q)); msg(k ? '' : 'Di una frase amable y mira cómo baja el precio.'); elige($('#o'), op, 0, ay || 'Con esa frase el precio no baja.', async o => { habla(o); msg(bien()); $('#o').innerHTML = ''; await espera(600); if (!$('#rp')) return; const a = p; p = nuevo; FX.baja(); for (let j = 1; j <= 14; j++) { if (!$('#rp')) return; $('#rp').textContent = Math.round(a + (p - a) * j / 14); FX.tic(); await espera(45); } $('#rp').textContent = p; bota2($('.re-p')); chispas($('.re-p'), 12); for (let j = 0; HAB && j < 40; j++) await espera(100); if (!$('#rp')) return; if (++k < i.r.length) return sigue(ronda, 300); $('.re-p').classList.add('ya'); confeti(20); $('#fr').innerHTML = md(i.d); habla(i.d, qv(i.q)); msg('¡Comprado! ¿Cuánto costaba? ¿Cuánto cuesta ahora?'); $('#o').innerHTML = '<button class="gr barro" id="sg">¡Lo he dicho! Siguiente</button>'; let y = 0; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }); }; ronda(); };
    sig();
  }
});
VOCES.mercado = d => d.items.flatMap(i => [[i.t, 'huv'], [i.d, qv(i.q)]]);
VOCES.paga = VOCES.mercado;
VOCES.regateo = d => d.items.flatMap(i => [...i.r.flatMap(r => [[r[0], qv(i.q)], [r[1][0], 'voz']]), [i.d, qv(i.q)]]);
