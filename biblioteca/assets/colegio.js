/* ─────────── EL COLEGIO DE MOCHI ───────────
   Lo que solo usa la unidad «Mi colegio»: tres metáforas (agujero, barrera, elastico) y tres juegos (linterna, quieto, horario).
   Se carga después de tienda.js, porque usa sus ayudas (salta, rep). No se carga junto a comida.js. */
const centro = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
Object.assign(MET, {
  /* NECESITO es un agujero con la forma de lo que falta. v: quién · y: yo, tú, ella… · f: el verbo · c: la cosa · no: el agujero está tapado (no necesito) */
  agujero: {
    monta: i => `<div class="agu"><div class="ag-q">${im(i.v)}<b>${i.y}</b></div><div class="ag-m ${i.no ? 'tapado' : ''}"><img src="${src(i.c)}" alt=""><i>${i.no ? '✕' : ''}</i></div><div class="ag-c">${im(i.c)}</div></div>`,
    listo: z => { mueve(z.querySelector('.ag-m'), [{ transform: 'scale(.1)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }); FX.baja(); mueve(z.querySelector('.ag-c'), [{ transform: 'translateX(60vw) rotate(200deg)' }, { transform: 'none' }], { duration: 900, delay: 250, easing: MUELLE, fill: 'backwards' }); },
    ops: i => i.op, ay: i => i.ay || '¿Quién tiene el agujero? ¿Yo, tú o ella?',
    mal: z => { FX.prrt(); mueve(z.querySelector('.ag-c'), [{ transform: 'none' }, { transform: 'translate(-90px,-40px) rotate(-40deg)', offset: .4 }, { transform: 'translate(20px,10px) rotate(20deg)', offset: .75 }, { transform: 'none' }], { duration: 650 }); },
    bien: async (z, i) => {
      const q = z.querySelector('.ag-q'), m = z.querySelector('.ag-m'), c = z.querySelector('.ag-c'), a = centro(m), b = centro(c), x = a[0] - b[0], y = a[1] - b[1]; m.insertAdjacentHTML('beforeend', `<b>${i.f}</b>`); FX.sube();
      if (i.no) { await mueve(c, [{ transform: 'none' }, { transform: `translate(${x * .55}px,${y}px)`, offset: .3 }, { transform: 'translate(60vw,-40vh) rotate(700deg)' }], { duration: 900, fill: 'forwards' }).finished; FX.boing(); }
      else { await mueve(c, [{ transform: 'none' }, { transform: `translate(${x * .6}px,${y - 110}px) rotate(-190deg) scale(1.1)`, offset: .55 }, { transform: `translate(${x}px,${y}px) rotate(-360deg) scale(${(m.firstElementChild.offsetHeight / c.offsetHeight).toFixed(2)})` }], { duration: 850, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' }).finished; FX.plof(); m.classList.add('lleno'); mueve(m, [{ transform: 'none' }, { transform: 'scale(1.16,.84)' }, { transform: 'none' }], { duration: 480, easing: MUELLE }); }
      salta(q, 0, -44); chispas(m, 14); FX.tachan();
    }
  },
  /* ¿PUEDO…? levanta la barrera, y solo pasan los verbos enteros, los que acaban en -R. v: quién pasa · g: adónde va · w: el verbo · no: barrera cerrada (no puedes) */
  barrera: {
    monta: i => `<div class="paso"><div class="pa-q">${im(i.v)}<b>${i.no ? i.w : '?'}</b></div><div class="pa-b">${im('garita')}<i class="brazo"></i></div><div class="pa-g">${im(i.g)}</div></div>`,
    listo: z => { mueve(z.querySelector('.pa-q'), [{ transform: 'translateX(-50vw)' }, { transform: 'none' }], { duration: 900, easing: 'ease-out' }); mueve(z.querySelector('.brazo'), [{ transform: 'rotate(62deg)' }, { transform: 'none' }], { duration: 480, delay: 700, easing: 'cubic-bezier(.5,0,1,.8)', fill: 'backwards' }); T(FX.plof, 1150); },
    ops: i => i.op, ay: i => i.ay || 'Detrás de «puedo», el verbo va entero: termina en R.',
    mal: z => { const q = z.querySelector('.pa-q'); mueve(q, [{ transform: 'none' }, { transform: 'translateX(70px) rotate(6deg)', offset: .35 }, { transform: 'translateX(-60px) rotate(-22deg)', offset: .6 }, { transform: 'none' }], { duration: 760 }); T(FX.plof, 260); mueve(z.querySelector('.brazo'), [0, 6, -4, 2, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 500, delay: 260 }); },
    bien: async (z, i) => {
      const q = z.querySelector('.pa-q'), b = z.querySelector('.pa-b'), g = z.querySelector('.pa-g'); q.querySelector('b').textContent = i.w; FX.pop();
      if (i.no) { nota(150, 140, .5, 0, 'square', .06); mueve(b, [0, -5, 5, -3, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 400 }); await mueve(q, [{ transform: 'none' }, { transform: 'translateX(40px)', offset: .3 }, { transform: 'translateX(-30px) scaleX(-1)' }], { duration: 800, fill: 'forwards' }).finished; return; }
      b.querySelector('img').src = src('garita_v'); nota(620, 620, .12, 0, 'square', .05); nota(930, 930, .2, .14, 'square', .05); FX.sube(); await mueve(z.querySelector('.brazo'), [{ transform: 'none' }, { transform: 'rotate(62deg)' }], { duration: 480, easing: MUELLE, fill: 'forwards' }).finished;
      const d = centro(g)[0] - centro(q)[0] - g.offsetWidth * .3; rep(5, k => nota(420 + k * 60, 620 + k * 60, .08, k * .2, 'triangle', .1)); await mueve(q, rep(11, k => ({ transform: `translate(${d * k / 10}px,${k % 2 ? -24 : 0}px) rotate(${k % 2 ? 5 : -4}deg)` })), { duration: 1150, easing: 'linear', fill: 'forwards' }).finished; FX.tachan(); chispas(g, 14); mueve(g, [{ transform: 'none' }, { transform: 'scale(1.12,.88)' }, { transform: 'none' }], { duration: 420, easing: MUELLE });
    }
  },
  /* ES DE es una goma elástica: la cosa siempre vuelve a su dueño. c: la cosa · a: el dueño (sale en sombra hasta que se acierta) · n: su nombre */
  elastico: {
    monta: i => `<div class="goma"><div class="go-a tapa-s">${im(i.a)}<b>¿?</b></div><svg class="go-s" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10 Q50 18 100 10"/></svg><div class="go-c">${im(i.c)}</div></div>`,
    listo: z => { FX.cruje(); mueve(z.querySelector('.go-c'), [{ transform: 'translateX(-32vw)' }, { transform: 'translateX(26px)', offset: .7 }, { transform: 'none' }], { duration: 1100, easing: 'ease-out' }); mueve(z.querySelector('.go-s'), [{ transform: 'scaleX(.1)' }, { transform: 'scaleX(1.04)', offset: .7 }, { transform: 'none' }], { duration: 1100, easing: 'ease-out' }); },
    ops: i => i.op, ay: i => i.ay || 'Mira la cosa y la sombra. ¿De quién es?',
    mal: z => { FX.cruje(); mueve(z.querySelector('.go-c'), [0, 26, -18, 10, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 560 }); },
    bien: async (z, i) => {
      const a = z.querySelector('.go-a'), c = z.querySelector('.go-c'), s = z.querySelector('.go-s'), x = centro(a)[0] - centro(c)[0]; await mueve(c, [{ transform: 'none' }, { transform: 'translateX(46px) scale(1.1,.92)' }], { duration: 420, easing: 'ease-in' }).finished; FX.boing(); mueve(s, [{ transform: 'none' }, { transform: 'scaleX(0)' }], { duration: 300, easing: 'ease-in', fill: 'forwards' });
      await mueve(c, [{ transform: 'translateX(46px)' }, { transform: `translate(${x * .8}px,24px) scale(.72) rotate(-360deg)` }], { duration: 340, easing: 'cubic-bezier(.6,0,1,.7)', fill: 'forwards' }).finished; FX.plof(); a.classList.remove('tapa-s'); a.querySelector('b').textContent = i.n; mueve(a, [{ transform: 'none' }, { transform: 'translateX(-34px) rotate(-14deg)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }); chispas(a, 14); FX.tachan();
    }
  }
});
Object.assign(JUEGOS, {
  /* todo está oscuro y solo se ve lo que alumbra la linterna. cosas: dibujos escondidos · items {busca, r: dibujo o nada, t: frase final}. Sin r, la respuesta es «No hay» */
  linterna(z, d) {
    let n = 0, ya = false; TOT = d.items.length; prog(0); const L = baraja(d.cosas), co = innerWidth < 700 ? 3 : 5, fi = Math.ceil(L.length / co);
    z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)"></div><div class="campo oscuro" id="ca">${L.map((g, k) => `<button data-j="${g}" aria-label="algo escondido" style="left:${(k % co + .5) / co * 100}%;top:${(Math.floor(k / co) + .5) / fi * 100}%;--g:${(k * 47 % 50) - 25}deg;--dx:${(k * 31 % 30) - 15}px;--dy:${(k * 53 % 24) - 12}px">${im(g)}</button>`).join('')}<div class="noche"></div></div><div class="ops"><button class="op barro" id="ot">Escuchar</button><button class="gr barro" id="nh">¡No hay!</button></div><div class="msg" id="msg">Mueve la linterna y busca.</div>`;
    const ca = $('#ca'), luz = (x, y) => { ca.style.setProperty('--x', x + 'px'); ca.style.setProperty('--y', y + 'px'); }; luz(ca.clientWidth / 2, ca.clientHeight / 2); ca.onpointermove = ca.onpointerdown = e => { const r = ca.getBoundingClientRect(); luz(e.clientX - r.left, e.clientY - r.top); };
    const sig = () => { const i = d.items[n]; ya = false; $('#fr').innerHTML = md(i.busca); habla(i.busca, 'curi'); msg(n ? '' : 'Mueve la linterna y busca.'); }, si = async b => { const i = d.items[n]; ya = true; sOk(); $('#fr').innerHTML = md(i.t); if (b) { b.classList.add('vista'); chispas(b); mueve(b.firstElementChild, [{ transform: 'none' }, { transform: 'scale(1.6) rotate(12deg)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }); } habla(i.t); msg(bien()); prog(++n); sigue(() => { if (b) b.classList.remove('vista'); n < TOT ? sig() : cerrar(d.fin); }, 1500); };
    const no = t => { sMal(); mueve(ca, [0, -9, 9, -5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 360 }); msg(t); };
    $$('[data-j]', ca).forEach(b => b.onclick = () => { if (ya) return; const i = d.items[n]; b.dataset.j === i.r ? si(b) : no('Eso no es. Sigue buscando.'); }); $('#ot').onclick = () => habla(d.items[n < TOT ? n : TOT - 1].busca, 'curi', .85); $('#nh').onclick = () => { if (ya) return; d.items[n].r ? no('¡Sí hay! Busca bien.') : si(); }; sig();
  },
  /* el pasillo: se avanza solo cuando se puede. Mantener pulsado = correr. items: [frase, 1 si puedes o 0 si no] · seg: lo que dura cada orden · q: quién manda */
  quieto(z, d) {
    TOT = d.items.length; prog(0); const Q = d.items.slice(), ok = Q.filter(x => x[1]).length; let n = 0, X = 0, meta = 0, t0 = 0, tn = 0, pul = false, i = null, falta = 0, ant = 0, pausa = 0, mal = false;
    z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)"></div><div class="campo pasillo" id="ca"><div class="puerta-f">${im(d.meta || 'puerta_bano')}</div><div class="manda">${im(d.q)}</div><div class="corre">${im('curi-hola')}</div><div class="relo-p"><i></i></div></div><div class="ops"><button class="gr ver barro" id="pu">¡Corre! (mantén pulsado)</button></div><div class="msg" id="msg">Solo puedes correr si te dejan.</div>`;
    const ca = $('#ca'), c = z.querySelector('.corre'), b = $('#pu'), m = z.querySelector('.manda'), rl = z.querySelector('.relo-p i'), on = e => { if (e && e.preventDefault) e.preventDefault(); pul = true; }, off = () => { pul = false; }; b.onpointerdown = on; b.onpointerup = b.onpointerleave = b.onpointercancel = off; b.oncontextmenu = e => e.preventDefault();
    const tec = e => { if (!ca.isConnected) { removeEventListener('keydown', tec); removeEventListener('keyup', tec); return; } if (e.key !== ' ' && e.key !== 'ArrowRight') return; e.preventDefault(); pul = e.type === 'keydown'; }; addEventListener('keydown', tec); addEventListener('keyup', tec);
    const da = () => { i = Q.shift(); mal = false; t0 = tn; if (i[1]) meta = Math.min(1, X + 1 / ok); $('#fr').innerHTML = md(i[0]); ca.dataset.si = i[1]; habla(i[0], d.q); mueve(m, [{ transform: 'none' }, { transform: 'scale(1.16,.86)' }, { transform: 'none' }], { duration: 420, easing: MUELLE }); };
    const bueno = () => { sOk(); prog(++n); msg(i[1] ? '¡Bien! ¡Sigue!' : '¡Quieto! ¡Muy bien!'); i = null; if (n === TOT) { FX.tachan(); chispas(c, 20); cancelAnimationFrame(RAF); return cerrar(d.fin); } pausa = .55; };
    const malo = t => { sMal(); FX.prrt(); msg(t); Q.push(i); if (!i[1]) { X = Math.max(0, X - .06); mueve(c.firstElementChild, [{ transform: 'none' }, { transform: 'rotate(360deg) translateY(-30px)' }, { transform: 'none' }], { duration: 600 }); } i = null; pausa = 1.2; pul = false; };
    const f = t => { if (!ca.isConnected) return; const dt = Math.min(.05, (t - (ant || t)) / 1000); ant = t; if (!BLOQ) { tn += dt; if (pausa > 0) pausa -= dt; else if (!i) { if (n < TOT) da(); } else { const u = tn - t0; rl.style.transform = `scaleX(${Math.max(0, 1 - u / d.seg)})`; if (i[1]) { if (pul) { X = Math.min(meta, X + dt / ok / (d.seg * .42)); if ((falta += dt) > .17) { falta = 0; ruido(.03, 900, 300, .2); } } if (X >= meta - .001) bueno(); else if (u > d.seg) malo('¡Sí puedes! ¡Mantén pulsado y corre!'); } else if (pul && u > .8) malo('¡Te han visto! Vuelve atrás.'); else if (u > d.seg * .8) bueno(); } }
      const W = ca.clientWidth - c.offsetWidth * 1.7; c.style.transform = `translate(${X * W}px,${pul && i ? -Math.abs(Math.sin(t / 90)) * 16 : 0}px) rotate(${pul && i ? Math.sin(t / 90) * 7 : 0}deg)`; if (n < TOT) RAF = requestAnimationFrame(f); }; RAF = requestAnimationFrame(f);
  },
  /* un horario vacío: se escucha la pista, se elige la asignatura y se pone en su día. items: [pista, día (0 a 4), dibujo] */
  horario(z, d) {
    let n = 0, el = null, ya = false; TOT = d.items.length; prog(0); const D = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'];
    z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)"></div><div class="semana">${D.map((x, k) => `<button class="dia" data-d="${k}"><b>${x}</b><span></span></button>`).join('')}</div><div class="fich-h">${baraja([...new Set(d.items.map(x => x[2]))]).map(g => `<button class="barro" data-j="${g}">${im(g)}<b>${d.nom[g]}</b></button>`).join('')}</div><div class="ops"><button class="op barro" id="ot">Escuchar</button></div><div class="msg" id="msg">Elige la asignatura y después el día.</div>`;
    const sig = () => { ya = false; el = null; $$('.fich-h button', z).forEach(b => b.classList.remove('el')); $('#fr').innerHTML = md(d.items[n][0]); habla(d.items[n][0], 'curi'); };
    $$('.fich-h button', z).forEach(b => b.onclick = () => { if (ya) return; if (b.dataset.j !== d.items[n][2]) { sMal(); el = null; return msg('Escucha otra vez: ¿qué asignatura es?'); } el = b; FX.pop(); $$('.fich-h button', z).forEach(x => x.classList.toggle('el', x === b)); msg('Muy bien. ¿Qué día?'); });
    $$('.dia', z).forEach(b => b.onclick = async () => { if (ya) return; if (!el) return msg('Primero, la asignatura.'); if (+b.dataset.d !== d.items[n][1]) { sMal(); return msg('Escucha otra vez: ¿qué día?'); } ya = true; const s = b.querySelector('span'); s.insertAdjacentHTML('beforeend', im(el.dataset.j)); const g = s.lastElementChild, a = centro(el), q = centro(g); await mueve(g, [{ transform: `translate(${a[0] - q[0]}px,${a[1] - q[1]}px) scale(1.4)` }, { transform: 'none' }], { duration: 520, easing: 'ease-in' }).finished; FX.plof(); sOk(); chispas(b); msg(bien()); prog(++n); sigue(n < TOT ? sig : cierre, 1100); });
    const cierre = () => { if (!$('#fr')) return; $('#fr').innerHTML = md(d.lee); habla(d.lee, 'curi'); $('.fich-h').remove(); msg(''); z.querySelector('.ops').innerHTML = '<button class="gr barro" id="sg">¡Lo he dicho todo!</button>'; $('#sg').onclick = () => cerrar(d.fin); };
    $('#ot').onclick = () => habla(n < TOT ? d.items[n][0] : d.lee, 'curi', .85); sig();
  }
});
VOCES.linterna = d => d.items.flatMap(i => [[i.busca, 'curi'], [i.t, 'voz']]);
VOCES.quieto = d => d.items.map(i => [i[0], d.q]);
VOCES.horario = d => [...d.items.map(i => [i[0], 'curi']), [d.lee, 'curi']];
