/* ─────────── MI RUTINA · ¿QUÉ ESTÁS HACIENDO? · DE COMPRAS (nivel A2) ───────────
   Metáforas: espejo, huevo, siete (rutina) · directo, tatu, mochi (ahora) · vaso, sacude, etiq (compras).
   Juegos: fila, prisa (rutina) · camaras, mimo (ahora) · probador, cajas (compras). */
const tiembla = e => mueve(e, [0, 9, -9, 5, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 460 });
const cae2 = (e, d = 650) => mueve(e, [{ transform: 'translateY(-50vh)' }, { transform: 'none' }], { duration: d, easing: MUELLE });
const rebota = e => mueve(e, [{ transform: 'none' }, { transform: 'scale(1.18,.84)' }, { transform: 'none' }], { duration: 420, easing: MUELLE });
Object.assign(MET, {
  /* ME, TE, SE: el espejo. Si la acción vuelve a mí, hace falta ME. Si se va a otro, no.
     v: quién · g: a quién o qué se lo hace (si s:0) · s: 1 si vuelve · w: me, te, se, nos (lo que sale en el espejo) · a: lo que hace, en dibujo */
  espejo: {
    monta: i => `<div class="espj"><div class="es-v">${im(i.v)}</div><div class="es-a">${im(i.a)}</div><div class="es-e">${im('espejo_sin')}<span class="es-r">${i.s ? im(i.v) : im(i.g)}</span><b>${i.s ? i.w : ''}</b></div></div>`,
    listo: z => { FX.aire(); mueve(z.querySelector('.es-v'), [{ transform: 'translateX(-40vw)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }); }, ops: i => i.op, ay: i => i.ay || (i.s ? 'Se lo hace a sí mismo: la acción vuelve, como en el espejo.' : 'Se lo hace a otra cosa: en el espejo no sale él.'),
    mal: z => { FX.prrt(); tiembla(z.querySelector('.es-e')); },
    bien: async (z, i) => { const a = z.querySelector('.es-a'), e = z.querySelector('.es-e'), v = z.querySelector('.es-v'), d = centro(e)[0] - centro(a)[0], dv = centro(v)[0] - centro(a)[0]; FX.sube(); await mueve(a, [{ transform: 'none' }, { transform: `translateX(${d}px) scale(.7)` }], { duration: 620, easing: 'ease-in', fill: 'forwards' }).finished; e.classList.add('ya'); nota(1200, 1600, .16, 0, 'sine', .12); await espera(450); if (i.s) { FX.aire(); await mueve(a, [{ transform: `translateX(${d}px) scale(.7)` }, { transform: `translate(${d * .3}px,-60px) scale(1)`, offset: .5 }, { transform: `translateX(${dv}px) scale(.8)`, opacity: 0 }], { duration: 760, fill: 'forwards' }).finished; rebota(v); chispas(v, 18); } else { rebota(e); chispas(e, 14); } FX.plof(); await espera(650); }
  },
  /* El presente rebelde: la bota pisa la vocal fuerte y el huevo se rompe (o → ue, e → ie). En nosotros y vosotros la bota pisa el final y el huevo sigue entero.
     p: lo de antes de la vocal · h: 'o', 'e' o 'i' (la vocal del huevo) · r: en qué se rompe ('ue', 'ie', 'i') o '' si no se rompe · f: lo de después · v: quién */
  huevo: {
    monta: i => `<div class="huev"><div class="hv-v">${im(i.v)}</div><div class="hv-w" data-noen><b>${i.p}</b><span class="hv-h">${im(i.h === 'o' ? 'hu_o' : 'hu_e')}</span><b class="hv-f">${i.f}</b><i class="hv-b">${im('bota')}</i></div></div>`,
    listo: z => cae2(z.querySelector('.hv-h')), ops: i => i.op, ay: i => i.ay || (i.r ? 'La voz pisa fuerte la vocal: el huevo se rompe.' : 'Con nosotros la voz pisa el final: el huevo no se rompe.'),
    mal: z => { FX.prrt(); tiembla(z.querySelector('.hv-h')); },
    bien: async (z, i) => { const b = z.querySelector('.hv-b'), h = z.querySelector('.hv-h'), f = z.querySelector('.hv-f'), t = i.r ? h : f, w = z.querySelector('.hv-w'), x = centro(t)[0] - w.getBoundingClientRect().left; b.style.left = x + 'px'; b.classList.add('ya'); FX.baja(); await mueve(b, [{ transform: 'translate(-50%,-70vh)' }, { transform: 'translate(-50%,-62%)' }], { duration: 480, easing: 'cubic-bezier(.6,0,1,.7)', fill: 'forwards' }).finished; FX.bum(); if (i.r) { h.innerHTML = im({ ue: 'hu_ue', ie: 'hu_ie', i: 'hu_i' }[i.r]); h.classList.add('roto'); ruido(.2, 3000, 900, .4); chispas(h, 20); } else mueve(f, [{ transform: 'none' }, { transform: 'scale(1.3,.5)' }, { transform: 'none' }], { duration: 500, easing: MUELLE }); mueve(w, [0, 10, -6, 0].map(y => ({ translate: `0 ${y}px` })), { duration: 300 }); await espera(420); await mueve(b, [{ transform: 'translate(-50%,-62%)' }, { transform: 'translate(-50%,-90vh)' }], { duration: 420, fill: 'forwards' }).finished; await espera(500); }
  },
  /* SIEMPRE, A VECES, NUNCA: los siete días de la semana son siete bombillas. n: cuántas se encienden · g: lo que hace · w: la palabra */
  siete: {
    monta: i => `<div class="siet"><div class="si-g">${im(i.g)}</div><div class="si-l">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, k) => `<div data-k="${k}">${im('bombi_off')}<b>${d}</b></div>`).join('')}</div></div>`,
    listo: z => { entra([...z.querySelectorAll('.si-l div')], 70); }, ops: i => i.op, ay: i => i.ay || 'Cuenta las bombillas encendidas: ¿siete, muchas, pocas o ninguna?',
    mal: z => { FX.prrt(); tiembla(z.querySelector('.si-g')); },
    bien: async (z, i) => { const D = [...z.querySelectorAll('.si-l div')], S1 = baraja(D.map((_, k) => k)).slice(0, i.n); for (const k of S1.sort()) { D[k].querySelector('img').src = src('bombi_on'); D[k].classList.add('ya'); nota(500 + k * 90, 520 + k * 90, .1, 0, 'triangle', .14); rebota(D[k]); await espera(150); } if (!i.n) { FX.baja(); D.forEach(d => mueve(d, [{ opacity: 1 }, { opacity: .35 }], { duration: 500, fill: 'forwards' })); } await espera(300); FX.plof(); chispas(z.querySelector('.si-g'), 16); await espera(600); }
  },
  /* ESTOY + -ANDO: la cámara en directo. ESTOY enciende la cámara y -ANDO, -IENDO hacen girar la cinta. Sin directo, es una foto en la pared: lo que hago siempre.
     v: quién · g: qué hace · on: 1 en directo, 0 foto en la pared */
  directo: {
    monta: i => `<div class="dire"><div class="di-p">${im('marco')}<span>${im(i.g)}</span><small>siempre</small></div><div class="di-t"><span class="di-v">${im(i.v)}</span><span class="di-g">${im(i.g)}</span><i class="di-r">● EN DIRECTO</i></div><div class="di-c">${im('camara')}</div></div>`,
    listo: z => mueve(z.querySelector('.di-c'), [{ transform: 'translateX(40vw)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || (i.on ? 'Pasa ahora mismo: enciende la cámara.' : 'Lo hace todos los días: es una foto en la pared.'),
    mal: z => { FX.prrt(); tiembla(z.querySelector('.di-c')); },
    bien: async (z, i) => { if (i.on) { const t = z.querySelector('.di-t'); FX.clic && FX.clic(); nota(880, 880, .12, 0, 'square', .1); nota(1320, 1320, .16, .14, 'square', .1); t.classList.add('ya'); mueve(t.querySelector('.di-v'), [0, 1, 2, 3, 4, 5, 6].map(k => ({ transform: `translateY(${k % 2 ? -14 : 0}px) rotate(${k % 2 ? 5 : -5}deg)` })), { duration: 1500 }); await mueve(t.querySelector('.di-g'), [0, 1, 2, 3, 4, 5, 6].map(k => ({ transform: `rotate(${k % 2 ? 14 : -14}deg) scale(${k % 2 ? 1.12 : 1})` })), { duration: 1500 }).finished; chispas(t, 18); } else { const p = z.querySelector('.di-p'); ruido(.08, 4000, 1500, .5); p.classList.add('ya'); rebota(p); capaFlash(); await espera(700); chispas(p, 16); } await espera(500); }
  },
  /* SER es un tatuaje: lo que eres no se quita. ESTAR es una pegatina: hoy está, mañana no (y también dónde estás).
     v: quién · g: el dibujo que se pone · k: 's' tatuaje, 'e' pegatina · w: soy, está… */
  tatu: {
    monta: i => `<div class="tatu"><div class="ta-s">${im('tatu')}<b>SER</b></div><div class="ta-v">${im(i.v)}<span class="ta-g">${im(i.g)}</span></div><div class="ta-e">${im('pega')}<b>ESTAR</b></div></div>`,
    listo: z => cae2(z.querySelector('.ta-v')), ops: i => i.op, ay: i => i.ay || (i.k === 's' ? '¿Mañana también? Sí: es un tatuaje.' : 'Hoy sí, mañana ya veremos: es una pegatina.'),
    mal: z => { FX.prrt(); tiembla(z.querySelector('.ta-v')); },
    bien: async (z, i) => { const o = z.querySelector(i.k === 's' ? '.ta-s' : '.ta-e'), g = z.querySelector('.ta-g'); o.classList.add('ya'); rebota(o); await espera(260); g.classList.add('ya', i.k); if (i.k === 's') { for (let k = 0; k < 4; k++) { ruido(.07, 1800, 1500, .3); await espera(90); } FX.sube(); rebota(z.querySelector('.ta-v')); chispas(g, 18); await espera(800); } else { FX.pop(); await mueve(g, [{ transform: 'translateY(-60px) scale(2)' }, { transform: 'none' }], { duration: 320 }).finished; chispas(g, 10); await espera(700); ruido(.25, 900, 2600, .3); await mueve(g, [{ transform: 'none' }, { transform: 'rotate(28deg) translate(12px,8px)' }, { transform: 'none' }], { duration: 700 }).finished; await espera(200); } }
  },
  /* TENGO va en la mochila (miedo, sueño, hambre: lo llevo). ESTOY va en la cara (contento, cansada: se me ve). v: quién · g: la emoción · k: 't' mochila, 'e' cara */
  mochi: {
    monta: i => `<div class="moch"><div class="mo-m">${im('v_mochila')}<b>TENGO</b></div><div class="mo-g">${im(i.g)}</div><div class="mo-c">${im(i.v)}<b>ESTOY</b></div></div>`,
    listo: z => cae2(z.querySelector('.mo-g')), ops: i => i.op, ay: i => i.ay || (i.k === 't' ? 'Es una cosa que llevas encima: a la mochila.' : 'Se te ve en la cara: contento, contenta…'),
    mal: z => { FX.prrt(); tiembla(z.querySelector('.mo-g')); },
    bien: async (z, i) => { const o = z.querySelector(i.k === 't' ? '.mo-m' : '.mo-c'), g = z.querySelector('.mo-g'), a = centro(g), b = centro(o); FX.sube(); await mueve(g, [{ transform: 'none' }, { transform: `translate(${(b[0] - a[0]) * .5}px,-70px) rotate(-140deg)`, offset: .5 }, { transform: `translate(${b[0] - a[0]}px,${b[1] - a[1] - (i.k === 't' ? 10 : 48)}px) rotate(-360deg) scale(.6)` }], { duration: 820, fill: 'forwards' }).finished; FX.plof(); o.classList.add('ya'); rebota(o); chispas(o, 18); await espera(700); }
  },
  /* UN POCO, BASTANTE, DEMASIADO: el vaso de agua. n: 0 un poco, 1 bastante, 2 demasiado · g: la cosa · c: la cualidad */
  vaso: {
    monta: i => `<div class="vaso"><div class="va-g">${im(i.g)}<b>${i.c}</b></div><div class="va-v">${['vaso_poco', 'vaso_bien', 'vaso_mucho'].map((v, k) => `<div data-k="${k}">${im(v)}<b>${['UN POCO', 'BASTANTE', 'DEMASIADO'][k]}</b></div>`).join('')}</div></div>`,
    listo: z => cae2(z.querySelector('.va-g')), ops: i => i.op, ay: i => i.ay || ['Solo un dedo de agua: un poco.', 'El vaso está bien lleno, sin mojar la mesa: bastante.', '¡Se sale el agua! Ya no lo quiero: demasiado.'][i.n],
    mal: z => { FX.prrt(); tiembla(z.querySelector('.va-g')); },
    bien: async (z, i) => { const v = z.querySelector(`.va-v [data-k="${i.n}"]`); for (let k = 0; k <= i.n * 2 + 1; k++) { nota(500 + k * 130, 700 + k * 150, .12, 0, 'sine', .12); await espera(130); } v.classList.add('ya'); rebota(v); if (i.n === 2) { ruido(.5, 1400, 500, .4); mueve(z.querySelector('.vaso'), [0, 8, -5, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 300 }); } chispas(v, i.n * 10 + 8); await espera(800); }
  },
  /* ALGO y NADA: la caja cerrada. Si suena, hay ALGO (o ALGUIEN). Si no suena, NO hay NADA: dos candados, NO y NADA. n: 1 suena, 0 no suena · g: lo que hay dentro */
  sacude: {
    monta: i => `<div class="sacu"><div class="sa-c">${im('caja_cerrada')}</div><div class="sa-g">${i.n ? im(i.g) : ''}</div><div class="sa-k"><i>NO</i><i>${i.w2 || 'NADA'}</i></div></div>`,
    listo: async (z, i) => { const c = z.querySelector('.sa-c'); await espera(300); for (let k = 0; k < 3; k++) { if (!z.isConnected) return; mueve(c, [0, 12, -12, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 260 }); if (i.n) { nota(190, 120, .07, 0, 'square', .14); nota(260, 150, .06, .1, 'square', .1); } else ruido(.12, 500, 300, .06); await espera(330); } }, ops: i => i.op, ay: i => i.ay || (i.n ? '¡Suena! Hay algo dentro.' : 'No suena: dos candados, NO y NADA.'),
    mal: z => { FX.prrt(); tiembla(z.querySelector('.sa-c')); },
    bien: async (z, i) => { const c = z.querySelector('.sa-c'); FX.pop(); c.innerHTML = im(i.n ? 'caja_algo' : 'caja_nada'); rebota(c); if (i.n) { const g = z.querySelector('.sa-g'); g.classList.add('ya'); FX.sube(); await mueve(g, [{ transform: 'translateY(16vh) scale(.2)' }, { transform: 'translateY(-4vh) scale(1.15)' }, { transform: 'none' }], { duration: 720, easing: MUELLE }).finished; chispas(g, 18); } else { for (const k of z.querySelectorAll('.sa-k i')) { k.classList.add('ya'); FX.plof(); await mueve(k, [{ transform: 'translateY(-40vh)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.5,0,1,.7)' }).finished; } } await espera(650); }
  },
  /* EL DE…, LA QUE…: la etiqueta. En vez de repetir la cosa, le cuelgas una etiqueta. g: la cosa · r: las otras cosas de la fila · l: lo que pone la etiqueta */
  etiq: {
    monta: i => `<div class="etiq">${baraja([i.g, ...i.r]).map(x => `<div${x === i.g ? ' class="si"' : ''}>${im(x)}${x === i.g ? `<b>${i.l}</b>` : ''}</div>`).join('')}</div>`,
    listo: z => entra([...z.querySelectorAll('.etiq>div')], 110), ops: i => i.op, ay: i => i.ay || 'No repitas la cosa: ponle una etiqueta. ¿Es el, la, los o las?',
    mal: z => { FX.prrt(); [...z.querySelectorAll('.etiq>div')].forEach(tiembla); },
    bien: async z => { const s = z.querySelector('.si'), b = s.querySelector('b'); z.querySelector('.etiq').classList.add('ya'); FX.aire(); await mueve(b, [{ transform: 'translateY(-40vh) rotate(-30deg)', opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: MUELLE, fill: 'forwards' }).finished; FX.plof(); rebota(s); chispas(s, 18); await espera(700); }
  }
});
const capaFlash = () => { const e = document.createElement('i'); e.className = 'flas'; document.body.append(e); mueve(e, [{ opacity: .9 }, { opacity: 0 }], { duration: 420 }); T(() => e.remove(), 420); };
const DICHO = '<button class="gr barro" id="sg">¡Lo he dicho! Siguiente</button>';
Object.assign(JUEGOS, {
  /* la fila: se oye la historia y se ponen los dibujos en orden. Luego el alumno la cuenta solo mirando los dibujos. items {l: [[dibujo, frase] ×4], v: quién habla, d: lo que contesta q} */
  fila(z, d) {
    let n = 0; TOT = d.items.length; prog(0);
    const sig = () => { const i = d.items[n]; let k = 0, ya = false, viva = 0; z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)"></div><div class="fila">${i.l.map((_, j) => `<div class="fi-h"><b>${j + 1}</b></div>`).join('')}</div><div class="fi-s">${baraja(i.l.map((x, j) => j)).map(j => `<button class="barro" data-j="${j}" aria-label="${esc(pl(i.l[j][1]))}">${im(i.l[j][0])}</button>`).join('')}</div><div class="ops" id="o"><button class="op barro" id="ot">Escuchar otra vez</button></div><div class="msg" id="msg">Escucha y pon los dibujos en orden.</div>`;
      const cuenta = async v => { const m = ++viva; for (const x of i.l) { if (m !== viva || !z.isConnected || !$('#fr')) return; $('#fr').innerHTML = md(x[1]); habla(x[1], qv(i.v || 'curi'), v); for (let q = 0; q < 60 && (q < 6 || HAB); q++) { if (m !== viva) return; await espera(100); } } }; cuenta(); $('#ot').onclick = () => cuenta(.85);
      $$('.fi-s button', z).forEach(b => b.onclick = () => { if (ya || b.disabled) return; if (+b.dataset.j !== k) { sMal(); tiembla(b); return msg('Todavía no. ¿Qué pasa antes?'); } b.disabled = true; const h = $$('.fi-h', z)[k++]; h.innerHTML = im(i.l[k - 1][0]) + `<b>${k}</b>`; nota(420 + k * 110, 620 + k * 110, .14, 0, 'triangle', .14); rebota(h); if (k < i.l.length) return msg(''); ya = true; viva++; sOk(); chispas($('.fila'), 20); $('#fr').textContent = 'Ahora lo cuentas tú, solo con los dibujos.'; msg(bien()); habla(i.d, qv(i.q)); $('#o').innerHTML = `<button class="op barro" id="ot">Ver las frases</button><button class="gr ver barro" id="sg">¡Contado!</button>`; $('#ot').onclick = () => cuenta(); let y = 0; $('#sg').onclick = () => { if (y++) return; viva++; calla(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }); };
    sig();
  },
  /* ¡qué prisa!: corre el tiempo. Sale un dibujo, el alumno dice la frase y se toca «¡Bien!». Si no sale, «Paso» la guarda para el final. items [[dibujo, frase modelo]] · seg: segundos · meta: el dibujo de la meta */
  prisa(z, d) {
    const L = baraja(d.items), Q = [...L]; let ok = 0, t = d.seg || 60, on = false, id; TOT = L.length; prog(0);
    z.innerHTML = `<div class="pris"><div class="pr-t"><i id="ba"></i><span id="co">${im(d.corre)}</span><em>${im(d.meta)}</em></div><div class="pan pr-c"><div id="dg"></div><div class="fr" id="fr">¿Cuántas frases dices antes de que se acabe el tiempo?</div><div class="ops" id="o"><button class="gr barro" id="ti">¡Que empiece!</button></div><div class="msg" id="msg"></div></div></div>`;
    const pasa = () => { if (!z.isConnected || !$('#ba')) return clearInterval(id); if (BLOQ) return; t -= .1; const p = Math.max(0, t / (d.seg || 60)); $('#ba').style.width = p * 100 + '%'; if (t < 10 && Math.round(t * 10) % 10 === 0) FX.tic(); if (t <= 0) { clearInterval(id); on = false; $('#fr').textContent = '¡Se acabó el tiempo! Las que faltan, sin prisa.'; FX.prrt(); t = 1e9; } };
    const avanza = () => { const c = $('#co'); c.style.left = ok / TOT * 82 + '%'; rebota(c); };
    const sale = () => { const i = Q[0]; $('#dg').innerHTML = im(i[0]); rebota($('#dg')); $('#fr').textContent = '¡Dilo!'; msg(''); $('#o').innerHTML = `<button class="gr ver barro" id="si">¡Bien!</button><button class="op barro" id="pa">Paso</button><button class="op barro" id="ej">Ver un ejemplo</button>`; $('#si').onclick = () => { Q.shift(); ok++; sOk(); prog(ok); avanza(); if (Q.length) return sale(); clearInterval(id); $('#o').innerHTML = ''; confeti(24); $('#fr').textContent = t > 1e8 ? '¡Todas! Tarde, pero todas.' : '¡Todas a tiempo!'; sigue(() => cerrar(d.fin), 900); }; $('#pa').onclick = () => { FX.pop(); Q.push(Q.shift()); sale(); }; $('#ej').onclick = () => { $('#fr').innerHTML = md(i[1]); habla(i[1]); }; };
    $('#ti').onclick = () => { on = true; id = setInterval(pasa, 100); sale(); };
  },
  /* las cámaras: seis pantallas en directo. Se oye qué está pasando en una y hay que tocarla. cams [[quién, con qué, cómo se mueve (0-3)] ×6] · items [{t, r: la cámara, q, d}] */
  camaras(z, d) {
    let n = 0, ya = false; TOT = d.items.length; prog(0);
    z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)"></div><div class="cama">${d.cams.map((c, k) => `<button data-k="${k}" aria-label="Cámara ${k + 1}"><span class="mv${c[2] || 0}">${im(c[0])}${c[1] ? `<i>${im(c[1])}</i>` : ''}</span><small data-noen>● ${k + 1}</small></button>`).join('')}</div><div class="ops" id="o"></div><div class="msg" id="msg">Escucha al reportero. ¿Qué cámara es?</div>`;
    const sig = () => { const i = d.items[n], dice = v => habla(i.t, 'pow', v); ya = false; $('#fr').innerHTML = md(i.t); dice(); $('#o').innerHTML = '<button class="op barro" id="ot">Escuchar</button>'; $('#ot').onclick = () => dice(.85); $$('.cama button', z).forEach(b => { b.classList.remove('ya'); b.onclick = () => { if (ya) return; if (+b.dataset.k !== i.r) { sMal(); ruido(.25, 3000, 2500, .25); tiembla(b); return msg('Esa cámara no. ¿Quién es? ¿Qué está haciendo?'); } ya = true; sOk(); b.classList.add('ya'); chispas(b, 16); msg(bien()); habla(i.d, qv(i.q)); $('#o').innerHTML = DICHO; let y = 0; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); msg(''); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }; }); };
    sig();
  },
  /* el mimo: el alumno elige un dibujo en secreto y lo hace con el cuerpo. El profe adivina: «¿Estás nadando?». Luego cambian. cosas [[dibujo, '¿Estás nadando?', 'Sí, estoy nadando.'] ×6 a 9] · n: rondas */
  mimo(z, d) {
    let n = 0; TOT = d.n || 4; prog(0);
    const sig = () => { let ya = 0; const yo = n % 2 === 0; z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)">${yo ? '¡Tú eres el mimo! Elige uno en secreto y hazlo sin hablar.' : '¡Ahora el mimo es tu profe! Pregunta tú: «¿Estás…?»'}</div><div class="mimo">${d.cosas.map((c, k) => `<button class="barro" data-k="${k}">${im(c[0])}</button>`).join('')}</div><div class="ops" id="o"></div><div class="msg" id="msg">${yo ? 'Profe, pregunta y toca el dibujo.' : 'Pregunta y toca el dibujo.'}</div>`; entra($$('.mimo button', z), 40);
      $$('.mimo button', z).forEach(b => b.onclick = () => { if (ya) return; const c = d.cosas[+b.dataset.k]; $$('.mimo button', z).forEach(x => x.classList.toggle('sel', x === b)); FX.pop(); $('#fr').innerHTML = md(c[1]); habla(c[1], yo ? 'voz' : 'curi'); $('#o').innerHTML = '<button class="gr ver barro" id="si">¡Sí!</button><button class="op barro" id="no">No, no</button>'; $('#no').onclick = () => { sMal(); tiembla(b); b.classList.remove('sel'); b.classList.add('no'); $('#o').innerHTML = ''; msg('¡Otra vez! Mira bien.'); }; let y = 0; $('#si').onclick = () => { if (y++) return; ya = 1; sOk(); chispas(b, 20); $('#fr').innerHTML = md(c[2]); habla(c[2], yo ? 'curi' : 'voz'); $('#o').innerHTML = ''; msg('Dilo tú también.'); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1100); }; }); };
    sig();
  },
  /* el probador: la ropa no queda bien. Primero se dice cómo queda; luego se cambia la talla hasta que quede bien. items {v: quién se la prueba, g: la ropa, s: tamaño (.5 a 2; 1 es bien), t, op, ay, q, d} */
  probador(z, d) {
    let n = 0; TOT = d.items.length; prog(0);
    const sig = () => { const i = d.items[n]; let s = i.s; z.innerHTML = `<div class="prob"><div class="pb-v">${im(i.v)}<span class="pb-g" id="pg">${im(i.g)}</span></div><div class="pan pb-c"><div class="fr" id="fr">${md(i.pr)}</div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div></div>`; const pinta = () => { const p = $('#pg'); if (p) p.style.setProperty('--s', s); }; pinta(); FX.aire(); mueve($('.pb-v'), [{ transform: 'translateX(-30vw)' }, { transform: 'none' }], { duration: 600, easing: MUELLE });
      elige($('#o'), i.op, 0, i.ay || 'Mira el dibujo: ¿grande, pequeño, uno o varios?', async o => { $('#fr').innerHTML = md(i.t); habla(i.t); msg(bien()); if (s === 1) return fin(i); for (let k = 0; k < 8 && !HAB; k++) await espera(100); if (!$('#o')) return; msg('Pide otra talla: ¿más grande o más pequeña?'); $('#o').innerHTML = `<button class="op barro" id="me">− Más pequeña</button><button class="op barro" id="ma">+ Más grande</button>`; const mal = s; const da = q => { const bien1 = mal > 1 ? q < 0 : q > 0; s = +(s + q * .25).toFixed(2); s = Math.max(.35, Math.min(2.2, s)); pinta(); FX[q > 0 ? 'sube' : 'baja'](); if (!bien1) return msg('¡Uy! ¡Al revés!'); if (Math.abs(s - 1) < .13) { s = 1; pinta(); fin(i); } }; $('#me').onclick = () => da(-1); $('#ma').onclick = () => da(1); }); };
    const fin = i => { sOk(); chispas($('#pg'), 18); $('#o').innerHTML = DICHO; msg('¡Ahora sí! ¿Cómo queda?'); T(function f() { if (HAB) return T(f, 200); if ($('#sg')) habla(i.d, qv(i.q)); }, 300); let y = 0; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; };
    sig();
  },
  /* las tres cajas: cada una tiene un cartel y hay que saber cuál abrir. items {t: lo que busco, c: [[cartel, lo que hay (o '' si no hay nada)] ×3], r: la buena, q, d, ay} */
  cajas(z, d) {
    let n = 0; TOT = d.items.length; prog(0);
    const sig = () => { const i = d.items[n], O = baraja(i.c.map((_, k) => k)); let ya = false; z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)">${md(i.t)}</div><div class="tcaj">${O.map(k => `<button data-k="${k}" data-x="${k === i.r ? 0 : 1}"><span>${im('caja_cerrada')}</span><b>${md(i.c[k][0])}</b></button>`).join('')}</div><div class="ops" id="o"></div><div class="msg" id="msg">Lee los carteles en voz alta. ¿Qué caja abres?</div>`; habla(i.t, qv(i.q)); entra($$('.tcaj button', z), 110);
      $$('.tcaj button', z).forEach(b => b.onclick = () => { if (ya || b.disabled) return; const c = i.c[+b.dataset.k], s = b.querySelector('span'); s.innerHTML = im(c[1] ? 'caja_algo' : 'caja_nada') + (c[1] ? `<i>${im(c[1])}</i>` : ''); rebota(s); if (+b.dataset.k !== i.r) { b.disabled = true; sMal(); return msg(i.ay || 'Esa no es. Lee otra vez los carteles.'); } ya = true; sOk(); chispas(b, 18); habla(c[0]); msg(bien()); $('#o').innerHTML = DICHO; T(function f() { if (HAB) return T(f, 200); if ($('#sg')) habla(i.d, qv(i.q)); }, 400); let y = 0; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }); };
    sig();
  }
});
VOCES.fila = d => d.items.flatMap(i => [...i.l.map(x => [x[1], qv(i.v || 'curi')]), [i.d, qv(i.q)]]);
VOCES.prisa = d => d.items.map(i => [i[1], 'voz']);
VOCES.camaras = d => d.items.flatMap(i => [[i.t, 'pow'], [i.d, qv(i.q)]]);
VOCES.mimo = d => d.cosas.flatMap(c => [[c[1], 'voz'], [c[1], 'curi'], [c[2], 'voz'], [c[2], 'curi']]);
VOCES.probador = d => d.items.flatMap(i => [[i.t, 'voz'], [i.d, qv(i.q)]]);
VOCES.cajas = d => d.items.flatMap(i => [[i.t, qv(i.q)], [i.c[i.r][0], 'voz'], [i.d, qv(i.q)]]);
Object.assign(EXPLICA, {
  fila: 'Se oye la historia y se ordenan los dibujos. Después el alumno la cuenta entera sin leer: esa es la parte importante.',
  prisa: 'Contra el reloj: sale un dibujo, el alumno dice la frase y tú pulsas «¡Bien!». «Paso» la guarda para el final.',
  camaras: 'Seis cámaras en directo: se oye qué está pasando y hay que encontrar la pantalla. Al acabar, que describa él las seis.',
  mimo: 'Mímica con la cámara encendida: uno actúa sin hablar y el otro pregunta. El que pregunta toca el dibujo.',
  probador: 'Primero dice cómo queda la ropa; luego pide otra talla hasta que quede bien.',
  cajas: 'Tres cajas con cartel: se leen en voz alta y se decide cuál abrir.'
});
