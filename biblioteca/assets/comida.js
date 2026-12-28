/* ─────────── EL RESTAURANTE DE MOMO ───────────
   Lo que solo usa la unidad «La comida que me gusta»: tres metáforas (iman, dentro, flechazo) y tres juegos (cae, torre, gustos).
   Se carga después de tienda.js, porque usa sus ayudas (salta, rep). */
const centro = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
Object.assign(MET, {
  /* QUIERO es un imán: lo que digo detrás viene volando. v: quién · c: la comida · y: yo, tú, ella… · f: el verbo · no: el imán está al revés (no quiero) */
  iman: {
    monta: i => `<div class="imantado"><div class="pide">${im(i.v)}<b>${i.y}</b></div><div class="ima">${im('iman')}</div><div class="viene">${im(i.c)}</div></div>`,
    listo: z => { mueve(z.querySelector('.viene'), [{ transform: 'translateX(60vw) rotate(200deg)' }, { transform: 'none' }], { duration: 800, easing: MUELLE }); mueve(z.querySelector('.ima'), [{ transform: 'translateY(-60vh)' }, { transform: 'none' }], { duration: 700, delay: 150, easing: MUELLE, fill: 'backwards' }); },
    ops: i => i.op, ay: i => i.ay || '¿Quién tiene el imán? ¿Yo, tú o ella?',
    mal: z => { FX.baja(); mueve(z.querySelector('.viene'), [{ transform: 'none' }, { transform: 'translate(90px,-60px) rotate(60deg)' }, { transform: 'none' }], { duration: 600 }); },
    bien: async (z, i) => {
      const q = z.querySelector('.pide'), m = z.querySelector('.ima'), c = z.querySelector('.viene'); m.insertAdjacentHTML('beforeend', `<b>${i.f}</b>`); z.querySelector('.imantado').classList.add('ya'); rep(4, k => nota(150 + k * 60, 260 + k * 90, .22, k * .12, 'sawtooth', .04)); await mueve(m, [0, -8, 8, -8, 8, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 480 }).finished;
      const a = centro(q), b = centro(c), x = a[0] - b[0], y = a[1] - b[1]; if (i.no) { FX.prrt(); await mueve(c, [{ transform: 'none' }, { transform: 'translateX(-60px)', offset: .2 }, { transform: 'translate(70vw,-30vh) rotate(720deg)' }], { duration: 900, easing: 'ease-in', fill: 'forwards' }).finished; }
      else { FX.aire(); await mueve(c, [{ transform: 'none' }, { transform: `translate(${x * .5}px,${y - 90}px) rotate(-200deg)`, offset: .55 }, { transform: `translate(${x * .82}px,${y + 40}px) scale(.62) rotate(-360deg)` }], { duration: 850, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' }).finished; FX.plof(); }
      salta(q, 0, -44); chispas(q, 12); FX.tachan();
    }
  },
  /* la boca tiene dos puertas: los dientes (COMO) y la pajita (BEBO). v: lo que entra · s: 'c' o 'b' */
  dentro: {
    monta: i => `<div class="bocas"><div class="pu1" data-s="c">${im('dentadura')}<b>${(i.f || ['COMO', 'BEBO'])[0]}</b></div><div class="entra">${im(i.v)}</div><div class="pu1" data-s="b">${im('pajita')}<b>${(i.f || ['COMO', 'BEBO'])[1]}</b></div></div>`,
    listo: z => { mueve(z.querySelector('.entra'), [{ transform: 'translateY(-70vh)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.5,0,1,.7)' }); T(FX.plof, 640); }, ops: i => i.op, ay: i => i.ay || '¿Necesitas dientes o una pajita?',
    mal: z => mueve(z.querySelector('.entra'), [0, -14, 14, -10, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 380 }),
    bien: async (z, i) => {
      const d = z.querySelector(`.pu1[data-s="${i.s}"]`), o = z.querySelector(`.pu1:not([data-s="${i.s}"])`), e = z.querySelector('.entra'), g = e.firstElementChild, x = (centro(d)[0] - centro(e)[0]) * .5; o.style.opacity = .3; await mueve(e, [{ transform: 'none' }, { transform: `translateX(${x}px)` }], { duration: 350, fill: 'forwards' }).finished;
      if (i.s === 'c') for (const c of ['polygon(0 0,100% 0,100% 30%,70% 42%,84% 60%,62% 70%,70% 100%,0 100%)', 'polygon(0 0,60% 0,46% 22%,56% 40%,38% 55%,46% 78%,34% 100%,0 100%)', 'polygon(0 30%,22% 34%,14% 50%,24% 66%,10% 80%,0 80%)', 'polygon(0 0,0 0,0 0)']) { nota(220, 90, .1, 0, 'square', .07); ruido(.09, 2400, 900, .3); mueve(d.firstElementChild, [{ transform: 'none' }, { transform: 'scale(1.16,.74)' }, { transform: 'none' }], { duration: 230 }); g.style.clipPath = c; await espera(270); }
      else { ruido(1.1, 500, 2600, .22); rep(5, k => nota(240 + k * 70, 340 + k * 90, .16, k * .19, 'sine', .1)); mueve(d.firstElementChild, rep(9, k => ({ transform: `translateX(${k % 2 ? 4 : -4}px)` })), { duration: 1000 }); await mueve(g, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(96% 0 0 0)' }], { duration: 1050, fill: 'forwards' }).finished; }
      FX.prrt(); salta(d, 0, -34); chispas(d, 10);
    }
  },
  /* GUSTAR va al revés: la comida me lanza corazones a mí. Una lanza uno (gusta); muchas lanzan muchos (gustan). v: comida · n: cuántas · a: a quién · x: corazón roto (no me gusta) */
  flechazo: {
    monta: i => `<div class="amor"><div class="lanza n${i.n}">${rep(i.n, () => `<span>${im(i.v)}</span>`).join('')}<b>${i.w}</b></div><div class="aqui">${im(i.a || 'mom-hola')}</div></div>`,
    listo: z => $$('.lanza span', z).forEach((e, k) => mueve(e, [{ transform: 'translateX(-60vw) rotate(-160deg)' }, { transform: 'none' }], { duration: 750, delay: k * 120, easing: MUELLE, fill: 'backwards' })), ops: i => i.op, ay: i => i.ay || '¿Cuántas cosas lanzan corazones? Una: gusta. Muchas: gustan.',
    bien: async (z, i) => {
      const a = z.querySelector('.aqui'), L = $$('.lanza span', z), w = z.querySelector('.amor'), W = w.getBoundingClientRect(), A = centro(a);
      for (const [k, s] of L.entries()) { const S0 = centro(s), h = document.createElement('i'); h.className = 'cora'; h.innerHTML = im('corazon'); h.style.cssText = `left:${S0[0] - W.left}px;top:${S0[1] - W.top}px`; w.append(h); salta(s); nota(420 + k * 90, 700 + k * 90, .16, 0, 'triangle', .13); const dx = A[0] - S0[0], dy = A[1] - S0[1] - 10; mueve(h, i.x ? [{ transform: 'scale(.3)' }, { transform: `translate(${dx * .72}px,${dy - 60}px)`, offset: .5 }, { transform: `translate(${dx * .3}px,70vh) rotate(500deg)`, opacity: .8 }] : [{ transform: 'scale(.3)' }, { transform: `translate(${dx * .5}px,${dy - 90}px) scale(1.15)`, offset: .55 }, { transform: `translate(${dx}px,${dy}px) scale(.4)`, opacity: 1, offset: .97 }, { transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: 0 }], { duration: 850, easing: 'ease-in', fill: 'forwards' }); await espera(260); }
      await espera(560); if (i.x) { FX.baja(); await mueve(a, [0, -12, 12, -8, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420 }).finished; } else { FX.tachan(); chispas(a, 16); salta(a, 0, -50); }
    }
  }
});
Object.assign(JUEGOS, {
  /* llueve comida y Momo abre la boca. Se mueve con el ratón, el dedo o las flechas. rondas {busca, n, si:[[dibujo, palabra]], no:[…]} · seg: lo que tarda en caer */
  cae(z, d) {
    TOT = d.items.reduce((s, r) => s + r.n, 0); prog(0); let n = 0, r = 0, c = 0, G = [], ult = 0, ant = 0, X = 0, D = 0, fin = false, ult2 = false;
    z.innerHTML = `<div class="fr" id="bu" style="color:var(--fuerte)"></div><div class="campo lluev" id="ca" tabindex="0"><div class="tragon">${im('mom-hola')}</div></div><div class="msg" id="msg">Mueve a Momo con el ratón o con las flechas.</div>`;
    const ca = $('#ca'), mo = z.querySelector('.tragon'), an = () => mo.offsetWidth || 120, ron = () => { $('#bu').innerHTML = md(d.items[r].busca); habla(d.items[r].busca, 'mom'); }; X = D = ca.clientWidth / 2;
    const va = e => { D = e.clientX - ca.getBoundingClientRect().left; }; ca.onpointermove = ca.onpointerdown = va; const tec = e => { if (!z.isConnected || !ca.isConnected) return removeEventListener('keydown', tec); if (e.key === 'ArrowLeft') D -= 90; else if (e.key === 'ArrowRight') D += 90; else return; e.preventDefault(); D = Math.max(0, Math.min(ca.clientWidth, D)); }; addEventListener('keydown', tec);
    const crea = () => { const R = d.items[r], ok = ult2 ? Math.random() < .35 : true; ult2 = ok; const w = de0(ok ? R.si : R.no), b = document.createElement('div'); b.className = 'llu'; b.innerHTML = im(w[0]); b.dataset.ok = +ok; ca.append(b); G.push({ b, ok, w, y: -90, x: 50 + Math.random() * (ca.clientWidth - 100), v: ca.clientHeight / d.seg * (.9 + Math.random() * .25), a: Math.random() * 6 }); };
    const come = g => { g.b.remove(); const t = document.createElement('b'); t.className = 'tragado ' + (g.ok ? '' : 'no'); t.textContent = g.w[1]; t.style.cssText = `left:${X}px;bottom:${mo.offsetHeight + 6}px`; ca.append(t); mueve(t, [{ transform: 'translate(-50%,20px) scale(.5)' }, { transform: 'translate(-50%,-18px)', offset: .3 }, { transform: 'translate(-50%,-60px)', opacity: 0 }], { duration: 1300 }).finished.then(() => t.remove());
      if (g.ok) { FX.pop(); ruido(.09, 2400, 900, .3); mueve(mo.firstElementChild, [{ transform: 'none' }, { transform: 'scale(1.25,.75)' }, { transform: 'scale(.9,1.12)' }, { transform: 'none' }], { duration: 380 }); habla(g.w[1]); msg(bien()); prog(++n); c++; if (n === TOT) { fin = true; G.forEach(g => g.b.remove()); T(() => cerrar(d.fin), 900); } else if (c >= d.items[r].n) { c = 0; r++; ult2 = false; G.forEach(g => g.b.remove()); G = []; ron(); } }
      else { sMal(); mueve(mo.firstElementChild, [0, -14, 14, -10, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 420 }); msg(d.ay); } };
    const f = t => { if (!ca.isConnected || fin) return; const dt = Math.min(.05, (t - (ant || t)) / 1000); ant = t; if (!BLOQ) { X += (D - X) * Math.min(1, dt * 11); X = Math.max(an() / 2, Math.min(ca.clientWidth - an() / 2, X)); mo.style.transform = `translateX(${X - an() / 2}px) rotate(${Math.max(-14, Math.min(14, (D - X) * .08))}deg)`; if (t - ult > d.cada) { ult = t; if (G.length < 5) crea(); }
      const suelo = ca.clientHeight - mo.offsetHeight * .86; G = G.filter(g => { g.y += g.v * dt; if (g.y > suelo && g.y < suelo + mo.offsetHeight * .5 && Math.abs(g.x - X) < an() * .55) { come(g); return false; } if (g.y > ca.clientHeight) { g.b.remove(); return false; } g.b.style.transform = `translate(${g.x}px,${g.y}px) translate(-50%,-50%) rotate(${Math.sin(t / 500 + g.a) * 18}deg)`; return true; }); } if (!fin) RAF = requestAnimationFrame(f); }; ron(); RAF = requestAnimationFrame(f);
  },
  /* la torre: se escucha el pedido y se apila en orden, de abajo arriba. {q, pide, l:[dibujos], da} · estante */
  torre(z, d) {
    let n = 0; const sig = () => {
      const i = d.items[n]; let k = 0, ya = false; const PAN = `<div class="miga ab"></div>`;
      z.innerHTML = `<div class="mostrador"><div class="torr"><div class="pila" id="pi"><div class="plat"></div><div class="miga"></div></div></div><div class="pan"><div class="clip">${im(i.q)}<div class="fr" id="fr">${md(i.pide)}</div></div><div class="estante">${baraja([...new Set([...i.l, ...d.estante])].slice(0, 8)).map(x => `<button class="barro" data-j="${x}" aria-label="comida">${im(x)}</button>`).join('')}</div><div class="ops"><button class="op barro" id="ot">Escuchar</button></div><div class="msg" id="msg">De abajo arriba, en orden.</div></div></div>`; entra($$('.estante button', z), 40); habla(i.pide, qv(i.q)); $('#ot').onclick = () => habla(i.pide, qv(i.q), .85);
      const pon = h => { $('#pi').insertAdjacentHTML('beforeend', h); const e = $('#pi').lastElementChild; mueve(e, [{ transform: 'translateY(-46vh) rotate(-40deg)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.5,0,1,.8)' }).finished.then(() => { FX.plof(); mueve($('#pi') || e, [{ transform: 'none' }, { transform: 'scale(1.06,.9)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }); };
      $$('.estante button', z).forEach(b => b.onclick = () => { if (ya) return; if (b.dataset.j !== i.l[k]) { sMal(); mueve($('#pi'), [0, -5, 6, -4, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 500 }); return msg(i.l.includes(b.dataset.j) ? 'Eso va en otro momento. Escucha el orden.' : 'Eso no está en el pedido.'); } msg(''); salta(b); pon(`<div class="capa-t" style="z-index:${k + 2}">${im(i.l[k])}</div>`); k++;
        if (k === i.l.length) { ya = true; T(() => { if (!$('#pi')) return; pon(PAN); T(async () => { sOk(); $('#fr').innerHTML = md(i.da); habla(i.da, qv(i.q)); msg(bien()); const P = $('#pi'); if (!P) return; for (let q = 0; q < 3; q++) { ruido(.09, 2400, 900, .3); nota(220, 90, .1, 0, 'square', .07); mueve(P, [{ transform: `scale(${1 - q * .28})` }, { transform: `scale(${.72 - q * .28},${.62 - q * .24})` }], { duration: 230, fill: 'forwards' }); await espera(300); } FX.prrt(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1100); }, 700); }, 520); } });
    }; sig();
  },
  /* aquí no hay fallos: el alumno decide si le gusta o no. [dibujo, frase con gusta, frase con no gusta]. Al final lee su plato */
  gustos(z, d) {
    let n = 0; const si = [], no = []; const sig = () => {
      const [g, a, b] = d.items[n]; let ya = false; z.innerHTML = `<div class="probar"><div class="plg"><b>Me gusta</b><div id="ps">${si.map(x => im(x[0])).join('')}</div></div><div class="pan"><div class="bocado">${im(g)}</div><div class="fr" id="fr">¿Te gusta?</div><div class="ops"><button class="op barro" id="gs">${im('corazon')}<span>¡Me gusta!</span></button><button class="op barro" id="gn">${im('c_mareado')}<span>¡Puaj, no!</span></button></div><div class="msg" id="msg"></div></div><div class="plg no"><b>No me gusta</b><div id="pn2">${no.map(x => im(x[0])).join('')}</div></div></div>`; const e = z.querySelector('.bocado'); mueve(e, [{ transform: 'translateY(-60vh) rotate(-200deg)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }); FX.sube();
      const di1 = (s, L, f, P) => { if (ya) return; ya = true; L.push([g, f]); $('#fr').innerHTML = md(f); habla(f); if (s) { FX.tachan(); chispas(e, 16); } else FX.prrt(); const p = centro($(P)), q = centro(e); mueve(e, [{ transform: 'none' }, { transform: `translate(${p[0] - q[0]}px,${p[1] - q[1]}px) scale(.35) rotate(${s ? 360 : -360}deg)`, opacity: .9 }], { duration: 800, delay: 500, easing: 'ease-in', fill: 'forwards' }); prog(++n); sigue(n < TOT ? sig : cierre, 1500); };
      $('#gs').onclick = () => di1(1, si, a, '#ps'); $('#gn').onclick = () => di1(0, no, b, '#pn2');
    };
    const cierre = () => { z.innerHTML = `<div class="pan carta-g"><h3>Mi carta</h3><div class="dosl"><ul>${si.map(x => `<li>${im(x[0])}<span>${md(x[1])}</span></li>`).join('')}</ul><ul>${no.map(x => `<li>${im(x[0])}<span>${md(x[1])}</span></li>`).join('')}</ul></div><button class="gr barro" id="sg">¡Lo he dicho todo!</button></div>`; entra($$('.carta-g li', z), 60); $('#sg').onclick = () => cerrar(d.fin); }; sig();
  }
});
const de0 = L => L[Math.random() * L.length | 0];
VOCES.cae = d => d.items.flatMap(r => [[r.busca, 'mom'], ...r.si.map(x => [x[1], 'voz'])]);
VOCES.torre = d => d.items.flatMap(i => [[i.pide, qv(i.q)], [i.da, qv(i.q)]]);
VOCES.gustos = d => d.items.flatMap(i => [[i[1], 'voz'], [i[2], 'voz']]);
