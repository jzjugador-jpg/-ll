/* ─────────── EL TIOVIVO DE LA ABUELA ───────────
   Lo que solo usa la unidad «Antes y ahora»: tres metáforas (tiovivo, tormenta, camara) y tres juegos (cortina, pum, cinta).
   Aquí {llaves} es el imperfecto, lo que sigue y sigue, y [corchetes] es el indefinido, lo que pasa una vez y se acaba. */
const flas = () => { ruido(.06, 3000, 900, .5); nota(1200, 300, .06, 0, 'square', .12); };
const fogon = z => { const f = document.createElement('i'); f.className = 'fogon'; z.append(f); mueve(f, [{ opacity: 1 }, { opacity: 0 }], { duration: 420 }).finished.then(() => f.remove()); };
Object.assign(MET, {
  /* JUGABA es un tiovivo: da vueltas y vueltas, y nadie mira cuándo empezó. La terminación es la llave que lo pone en marcha.
     v: quién monta · r: el principio del verbo · e: la terminación (ABA, ÍA, ERA…) · g: con qué */
  tiovivo: {
    monta: i => `<div class="tiov"><div class="tv-t">${im('tv_techo')}</div><div class="tv-b">${im('tv_base')}</div><i class="tv-p"></i>${[['tv_caballo', 0], [i.v, 1], ['tv_rosa', 2], [i.g, 3]].map(([g, k]) => `<div class="tv-m" style="--k:${k}">${im(g)}</div>`).join('')}<div class="tv-l"><span>${i.r}</span><b class="eti">?</b></div></div>`,
    listo: z => { const t = z.querySelector('.tiov'); t.classList.add('tos'); FX.motor(.5); T(() => t.classList.remove('tos'), 700); }, ops: i => i.op, ay: i => i.ay || 'Eso pasó una vez. El tiovivo da muchas vueltas.',
    mal: z => { FX.prrt(); mueve(z.querySelector('.tiov'), [0, -9, 9, -5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420 }); },
    bien: async (z, i) => { const e = z.querySelector('.eti'), t = z.querySelector('.tiov'); FX.pop(); await mueve(e, [{ transform: 'none' }, { transform: 'rotate(200deg) scale(.4)' }], { duration: 220 }).finished; e.textContent = i.e; e.classList.add('ya'); FX.plof(); chispas(e); mueve(e, [{ transform: 'scale(1.6)' }, { transform: 'none' }], { duration: 420, easing: MUELLE }); t.classList.add('gira'); [523, 659, 784, 659, 523, 659, 784, 1047].forEach((f, k) => nota(f, f, .16, k * .19, 'triangle', .12)); await espera(1700); }
  },
  /* la lluvia (llovía) sigue de fondo; el rayo ([cayó]) entra de golpe, una vez. h: 'lluvia' falta el fondo, 'rayo' falta el golpe
     v: quién está en casa · g: lo que pasa de golpe · f: la frase del fondo · a: la frase del golpe */
  tormenta: {
    monta: i => `<div class="torm ${i.h === 'rayo' ? 'llueve' : ''}"><div class="gotas">${rep(22, k => `<i style="left:${(k * 37) % 100}%;animation-delay:${-(k * .13) % 1}s;height:${16 + k % 4 * 7}px"></i>`).join('')}</div><div class="to-n">${im('ti_tormenta')}</div><div class="to-v">${im(i.v)}</div><div class="to-g">${im(i.g)}</div><b class="to-f">${i.h === 'lluvia' ? '¿?' : md(i.f)}</b><b class="to-a">${i.h === 'rayo' ? '¿?' : md(i.a)}</b></div>`,
    listo: (z, i) => { ruido(1.2, 1400, 1000, .12); mueve(z.querySelector('.to-n'), [{ transform: 'translateX(-40vw)' }, { transform: 'none' }], { duration: 900, easing: MUELLE }); if (i.h === 'lluvia') z.querySelector('.to-g').classList.add('ya'); }, ops: i => i.op, ay: i => i.ay || (i.h === 'lluvia' ? 'Ya estaba pasando, como la lluvia. No tiene principio.' : 'Pasa de golpe, una vez. ¡Es el rayo!'),
    bien: async (z, i) => { const t = z.querySelector('.torm'), g = z.querySelector('.to-g'), c = z.querySelector(i.h === 'lluvia' ? '.to-f' : '.to-a'); c.innerHTML = md(i.h === 'lluvia' ? i.f : i.a); c.classList.add('ya'); if (i.h === 'lluvia') { t.classList.add('llueve'); ruido(1.6, 1500, 900, .22); await espera(1150); }
      const r = document.createElement('div'); r.className = 'to-r'; r.innerHTML = im('rayo'); t.append(r); fogon(t); FX.bum(); await mueve(r, [{ transform: 'translateY(-70vh)' }, { transform: 'none' }], { duration: 190, easing: 'ease-in' }).finished; fogon(t); g.classList.add('ya'); mueve(g, [{ transform: 'scale(.2) rotate(-60deg)' }, { transform: 'scale(1.2) rotate(8deg)', offset: .6 }, { transform: 'none' }], { duration: 520, easing: MUELLE }); mueve(z.querySelector('.to-v'), [{ transform: 'none' }, { transform: 'translateY(-60px) scale(.92,1.15)' }, { transform: 'scale(1.1,.85)' }, { transform: 'none' }], { duration: 620 }); chispas(g, 14); await espera(520); mueve(r, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished.then(() => r.remove()); await espera(500); }
  },
  /* ¿vídeo o foto? El vídeo sigue en marcha (era, tenía); la foto hace ¡clic! y se acabó (fue, tuvo). w: 'video' o 'foto' · v: lo que se ve · p: el pie */
  camara: {
    monta: i => `<div class="cams"><div class="ca-v"><div class="pantalla">${im(i.v)}</div><div class="barra-v"><i></i></div><b>EL VÍDEO</b><small>sigue y sigue</small></div><div class="ca-m">${im(i.v)}</div><div class="ca-f"><div class="pantalla">${im(i.v)}</div><b>LA FOTO</b><small>¡clic! y ya está</small></div></div>`,
    listo: z => mueve(z.querySelector('.ca-m'), [{ transform: 'translateY(-60vh) rotate(-30deg)' }, { transform: 'none' }], { duration: 800, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || (i.w === 'video' ? '¿Tiene final? No. Sigue: es un vídeo.' : 'Pasó y se acabó. ¡Clic!'),
    mal: z => { FX.prrt(); mueve(z.querySelector('.ca-m'), [0, 14, -14, 7, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 520 }); },
    bien: async (z, i) => { const m = z.querySelector('.ca-m'), q = z.querySelector(i.w === 'video' ? '.ca-v' : '.ca-f'), a = centro(m), b = centro(q.querySelector('.pantalla')); FX.sube(); await mueve(m, [{ transform: 'none' }, { transform: `translate(${(b[0] - a[0]) * .5}px,-80px) rotate(${i.w === 'video' ? -160 : 160}deg)` }, { transform: `translate(${b[0] - a[0]}px,${b[1] - a[1]}px) rotate(${i.w === 'video' ? -360 : 360}deg) scale(.8)` }], { duration: 760, easing: 'ease-in-out', fill: 'forwards' }).finished; m.style.visibility = 'hidden'; q.classList.add('ya'); if (i.w === 'video') { [392, 494, 587, 494, 392, 494].forEach((f, k) => nota(f, f, .16, k * .2, 'triangle', .12)); await espera(1300); } else { flas(); fogon(q); FX.plof(); mueve(q, [{ transform: 'scale(1.15) rotate(5deg)' }, { transform: 'none' }], { duration: 500, easing: MUELLE }); chispas(q); await espera(700); } }
  }
});
Object.assign(JUEGOS, {
  /* la cortina del tiempo: se mueve la barra para ver ANTES y AHORA, y se toca lo que ha cambiado.
     items {a: [dibujos de antes], h: [dibujos de ahora], k: cuál cambia, t: la frase, d: lo que dice la Abuela} */
  cortina(z, d) {
    let n = 0, ya = false; TOT = d.items.length; prog(0);
    const sig = () => { const i = d.items[n], fila = L => `<div class="cajon-t">${L.map((g, k) => `<span data-c="${k}">${im(g)}</span>`).join('')}</div>`; ya = false;
      z.innerHTML = `<div class="tiempos" id="ti" style="--p:50%"><div class="lado-t ant"><em>ANTES</em>${fila(i.a)}</div><div class="lado-t aho"><em>AHORA</em>${fila(i.h)}</div><i class="raya"></i><div class="toques">${i.a.map((_, k) => `<button data-c="${k}" aria-label="Sitio ${k + 1}"></button>`).join('')}</div></div><input type="range" id="ra" min="0" max="100" value="50" aria-label="Antes o ahora"><div class="fr" id="fr" style="color:var(--fuerte)">¿Qué ha cambiado?</div><div class="msg" id="msg">${n ? '' : 'Mueve la barra. Después, toca lo que es diferente.'}</div><div class="ops" id="o"></div>`;
      const ti = $('#ti'), ra = $('#ra'); let u = 50; ra.oninput = () => { ti.style.setProperty('--p', ra.value + '%'); if (Math.abs(ra.value - u) > 12) { u = +ra.value; FX.tic(); } }; entra($$('.cajon-t span', z), 40);
      $$('.toques button', z).forEach(b => b.onclick = () => { if (ya) return; if (+b.dataset.c !== i.k) { sMal(); mueve(b, [0, 8, -8, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 300 }); return msg('Eso es igual. Mueve la barra otra vez.'); }
        ya = true; sOk(); chispas(b, 16); b.classList.add('ya'); $('#fr').innerHTML = md(i.t); habla(i.t); msg(bien()); let y = 0; T(function f() { if (HAB) return T(f, 200); habla(i.d, qv(i.q || GUIAQ())); }, 500); $('#o').innerHTML = '<button class="gr barro" id="sg">¡Lo he dicho! Siguiente</button>'; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }); };
    sig();
  },
  /* ¡pum!: algo estaba pasando y otra cosa lo corta. Las cosas cruzan volando y hay que cazar la que se oye.
     items {v: quién, f: lo que estaba pasando, e: [[dibujo, lo que pasó] ×3, el bueno primero], d: lo que dice, q: quién} */
  pum(z, d) {
    let n = 0, ya = false; TOT = d.items.length; prog(0);
    const sig = () => { const i = d.items[n], E = baraja(i.e.map((x, k) => [x, k])); ya = false;
      z.innerHTML = `<div class="fr" id="fr" style="color:var(--fuerte)">${md(i.f)} <span class="hueco">¡pum!</span></div><div class="cielo-p" id="ci"><div class="pu-v">${im(i.v)}</div>${E.map(([x, k], j) => `<button class="vuela-p" data-x="${k}" aria-label="${esc(pl(x[1]))}" style="--y:${4 + j * 30}%;--d:${d.seg || 7}s;animation-delay:${-j * (d.seg || 7) / 2.6}s">${im(x[0])}</button>`).join('')}</div><div class="ops"><button class="op barro" id="ot">Escuchar</button></div><div class="msg" id="msg">${n ? '' : 'Escucha qué pasó de repente. ¡Y cázalo!'}</div>`;
      const dice = v => habla([i.f, i.e[0][1]], 'curi', v); dice(); $('#ot').onclick = () => dice(.85); mueve($('.pu-v'), [{ transform: 'translateY(40vh)' }, { transform: 'none' }], { duration: 700, easing: MUELLE });
      $$('.vuela-p', z).forEach(b => b.onclick = async () => { if (ya) return; if (+b.dataset.x) { sMal(); msg('Eso no pasó. Escucha otra vez.'); mueve(b.firstElementChild, [{ transform: 'none' }, { transform: 'rotate(360deg) scale(.6)' }, { transform: 'none' }], { duration: 500 }); return; }
        ya = true; const a = centro(b), v = $('.pu-v'), c = centro(v); $$('.vuela-p', z).forEach(x => { if (x !== b) { x.onclick = null; mueve(x, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }); } }); const r = $('#ci').getBoundingClientRect(); b.classList.add('caz'); b.style.left = a[0] - r.left - b.offsetWidth / 2 + 'px'; b.style.top = a[1] - r.top - b.offsetHeight / 2 + 'px'; FX.sube();
        await mueve(b, [{ transform: 'none' }, { transform: `translate(${(c[0] - a[0]) * .5}px,-60px) scale(1.2) rotate(180deg)` }, { transform: `translate(${c[0] - a[0] + 90}px,${c[1] - a[1] - 30}px) rotate(360deg)` }], { duration: 620, easing: 'ease-in', fill: 'forwards' }).finished; if (!z.isConnected || !$('#ci')) return; FX.bum(); fogon($('#ci')); sOk(); chispas(v, 18); mueve(v, [{ transform: 'none' }, { transform: 'translateY(-70px) rotate(-10deg)' }, { transform: 'scale(1.15,.82)' }, { transform: 'none' }], { duration: 650 });
        $('#fr').innerHTML = md(i.f + ' ' + i.e[0][1]); msg(bien()); T(function f() { if (HAB) return T(f, 200); habla(i.d, qv(i.q || i.v)); }, 300); $('.ops', z).innerHTML = '<button class="gr barro" id="sg">¡Lo he dicho! Siguiente</button>'; let y = 0; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }); };
    sig();
  },
  /* la cinta: cuatro escenas desordenadas; se escucha cada trozo y se pone en su sitio. Al final la cuenta el alumno. items {l: [[dibujo, frase] ×4], q: quién la cuenta, d: lo que dice al final} */
  cinta(z, d) {
    let n = 0; TOT = d.items.length; prog(0);
    const sig = () => { const i = d.items[n]; let k = 0, ya = false;
      z.innerHTML = `<div class="cint">${i.l.map((_, j) => `<div class="cuadri"><b>${j + 1}</b></div>`).join('')}</div><div class="fr" id="fr" style="color:var(--fuerte)"></div><div class="sueltas">${baraja(i.l.map((x, j) => [x[0], j])).map(([g, j]) => `<button class="barro" data-j="${j}" aria-label="Escena">${im(g)}</button>`).join('')}</div><div class="ops" id="o"><button class="op barro" id="ot">Escuchar</button></div><div class="msg" id="msg">${n ? '' : 'Escucha y toca la escena que va ahora.'}</div>`;
      const dice = v => habla(i.l[Math.min(k, i.l.length - 1)][1], 'curi', v), va = () => { ya = false; $('#fr').innerHTML = md(i.l[k][1]); $$('.cuadri', z).forEach((c, j) => c.classList.toggle('es', j === k)); dice(); }; $('#ot').onclick = () => dice(.85); entra($$('.sueltas button', z), 70);
      $$('.sueltas button', z).forEach(b => b.onclick = async () => { if (ya) return; if (+b.dataset.j !== k) { sMal(); mueve(b, [0, 8, -8, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 300 }); return msg('Esa escena no va ahora. Escucha otra vez.'); } ya = true; const c = $$('.cuadri', z)[k], a = centro(b), q = centro(c); await mueve(b, [{ transform: 'none' }, { transform: `translate(${q[0] - a[0]}px,${q[1] - a[1]}px) rotate(360deg)` }], { duration: 420, easing: 'ease-in' }).finished; if (!c.isConnected) return; b.style.visibility = 'hidden'; c.innerHTML = im(i.l[k][0]); FX.plof(); sOk(); chispas(c); msg(bien()); if (++k < i.l.length) return sigue(va, 500);
        $$('.cuadri', z).forEach(x => x.classList.remove('es')); sigue(() => { const L = $('.sueltas', z); if (!L) return; L.remove(); $('#fr').textContent = 'Ahora cuéntala tú, mirando los dibujos.'; msg(''); habla(i.d, qv(i.q)); $$('.cuadri', z).forEach((x, j) => { x.onclick = () => habla(i.l[j][1], 'curi'); mueve(x, [{ transform: 'none' }, { transform: 'translateY(-22px)' }, { transform: 'none' }], { duration: 420, delay: j * 160 }); }); $('#o').innerHTML = '<button class="gr barro" id="sg">¡La he contado!</button>'; let y = 0; $('#sg').onclick = () => { if (y++) return; calla(); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 150); }; }, 700); });
      va(); };
    sig();
  }
});
const GUIAQ = () => (C.guia || 'curi') + '-hola';
VOCES.cortina = d => d.items.flatMap(i => [[i.t, 'voz'], [i.d, qv(i.q || 'abu-hola')]]);
VOCES.pum = d => d.items.flatMap(i => [[i.f, 'curi'], [i.e[0][1], 'curi'], [i.d, qv(i.q || i.v)]]);
VOCES.cinta = d => d.items.flatMap(i => [...i.l.map(x => [x[1], 'curi']), [i.d, qv(i.q)]]);
