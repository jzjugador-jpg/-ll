/* ─────────── EL ÁLBUM DE CHISPA ───────────
   Lo que solo usa la unidad «Mi familia y los animales»: tres metáforas (marco, collar, iman) y dos juegos (adivina, sombra).
   Se carga después de tienda.js, porque usa sus ayudas (salta, rep). */
Object.assign(MET, {
  /* MI es el marco de una foto: lo que está dentro es mío. Una persona, MI; varias, MIS. due: de quién es la foto · g: quién sale · w: la palabra del marco */
  marco: {
    monta: i => `<div class="marcos"><div class="due">${im(i.due || 'curi-hola')}</div><div class="cuad"><div class="fot n${i.g.length}">${i.g.map(x => `<span>${im(x)}</span>`).join('')}</div><b>?</b></div></div>`,
    listo: z => mueve(z.querySelector('.cuad'), [{ transform: 'translateY(-80vh) rotate(-14deg)' }, { transform: 'rotate(7deg)', offset: .7 }, { transform: 'none' }], { duration: 950, easing: 'ease-out' }), ops: i => i.op, ay: i => i.ay || '¿Cuántos hay en la foto? ¿De quién es?',
    bien: async (z, i) => { const c = z.querySelector('.cuad'), b = c.querySelector('b'); b.textContent = i.w; c.classList.add('ya'); FX.plof(); ruido(.12, 5000, 1500, .4); mueve(c, [{ filter: 'brightness(3)' }, { filter: 'none' }], { duration: 600 }); $$('.fot span', z).forEach((e, k) => salta(e, 120 + k * 130, -34)); await mueve(b, [{ transform: 'scale(2.6) rotate(-12deg)' }, { transform: 'none' }], { duration: 480, easing: MUELLE }).finished; salta(z.querySelector('.due'), 0, -44); FX.tachan(); chispas(c, 16); }
  },
  /* UN perro no lleva collar: no lo conozco. EL perro lleva collar: ya sé cuál es. v: animal · nom: lo que pone en la chapa (vacío si es nuevo) */
  collar: {
    monta: i => `<div class="paseo"><div class="mata">${im('arbol')}</div><div class="pel ${i.nom ? 'cono' : ''}">${im(i.v)}<b>${i.nom ? i.nom : '¿?'}</b></div></div>`,
    listo: (z, i) => { const p = z.querySelector('.pel'); mueve(p, i.nom ? [{ transform: 'translateX(60vw)' }, { transform: 'translateX(20vw) translateY(-40px)', offset: .5 }, { transform: 'none' }] : [{ transform: 'translateX(-24vw) scale(.5)', opacity: 0 }, { transform: 'translateX(-16vw) scale(.8)', opacity: 1, offset: .5 }, { transform: 'none' }], { duration: 1100, easing: 'ease-out' }); if (i.nom) [0, .13, .26].forEach(t => nota(1500, 1450, .12, t, 'triangle', .06)); },
    ops: i => i.op, ay: i => i.ay || (i.nom ? 'Lleva collar: ya lo conoces.' : 'No lleva collar: es la primera vez que lo ves.'),
    bien: async (z, i) => { const p = z.querySelector('.pel'), b = p.querySelector('b'); if (i.nom) { [0, .1, .2, .3].forEach(t => nota(1500 + t * 900, 1450, .14, t, 'triangle', .08)); mueve(b, [{ transform: 'none' }, { transform: 'scale(1.5) rotate(14deg)' }, { transform: 'scale(1.3) rotate(-12deg)' }, { transform: 'none' }], { duration: 700 }); chispas(b, 12); } else { b.textContent = '¡NUEVO!'; b.classList.add('nue'); FX.boing(); mueve(b, [{ transform: 'scale(.2) rotate(-200deg)' }, { transform: 'none' }], { duration: 600, easing: MUELLE }); } await salta(p, 0, -70).finished; await salta(p, 0, -40).finished; FX.tachan(); }
  },
  /* ES pinta al animal entero; TIENE es un imán que le pega cosas. s: 'es' o 'tiene' · w: la palabra que vuela · k: cuánto crece con ES */
  iman: {
    monta: i => `<div class="taller2"><div class="polo es"><b>ES</b><small>todo él</small></div><div class="ani">${im(i.v)}<span class="peg">${i.w}</span></div><div class="polo ti"><b>TIENE</b><small>una parte</small></div></div>`,
    listo: z => mueve(z.querySelector('.peg'), [{ transform: 'translateY(-50vh) rotate(-30deg)' }, { transform: 'none' }], { duration: 850, delay: 200, easing: MUELLE, fill: 'backwards' }), ops: i => i.op || (i.s === 'es' ? ['{Es}', '[Tiene]'] : ['[Tiene]', '{Es}']), ay: i => i.ay || (i.s === 'es' ? 'No es una parte: es todo el animal.' : 'Es una parte. Se pega con el imán.'),
    bien: async (z, i) => { const p = z.querySelector('.peg'), a = z.querySelector('.ani>:first-child'), l = z.querySelector(i.s === 'es' ? '.es' : '.ti'), P = p.getBoundingClientRect(), Q = l.getBoundingClientRect(), x = Q.left + Q.width / 2 - P.left - P.width / 2, y = Q.top + Q.height / 2 - P.top; z.querySelector(i.s === 'es' ? '.ti' : '.es').style.opacity = .3; FX.aire(); await mueve(p, [{ transform: 'none' }, { transform: `translate(${x}px,${y}px) scale(.8)` }], { duration: 480, easing: 'ease-in', fill: 'forwards' }).finished; FX.plof(); salta(l, 0, -20);
      if (i.s === 'es') { p.style.opacity = 0; const k = i.k || 1.25; k > 1 ? FX.sube() : FX.prrt(); await mueve(a, [{ transform: 'none' }, { transform: `scale(${k * 1.12})`, offset: .5 }, { transform: `scale(${k})` }], { duration: 900, easing: MUELLE, fill: 'forwards' }).finished; if (k > 1) { FX.bum(); mueve(z.querySelector('.taller2'), [0, 10, -6, 0].map(q => ({ transform: `translateY(${q}px)` })), { duration: 320 }); } }
      else { nota(180, 700, .4, 0, 'sine', .12); await mueve(p, [{ transform: `translate(${x}px,${y}px) scale(.8)` }, { transform: 'scale(1.25) rotate(8deg)', offset: .8 }, { transform: 'rotate(-4deg)' }], { duration: 620, easing: 'ease-in', fill: 'forwards' }).finished; FX.boing(); p.classList.add('ya'); await salta(a, 0, -44).finished; } }
  }
});
Object.assign(JUEGOS, {
  /* ¿quién es? El profe lee pistas y el alumno descarta. caras:[[dibujo, nombre]] · items {r: dibujo, p:[pistas de más difícil a más fácil], t: la frase final} */
  adivina(z, d) {
    let n = 0; const sig = () => {
      const i = d.items[n]; let k = 0, ya = false; z.innerHTML = `<div class="qsoy"><div class="pan pist"><div id="pi"></div><div class="ops"><button class="op barro" id="ot">Escuchar</button><button class="op barro" id="mas" style="--c:#FFE08A">Otra pista</button></div><div class="msg" id="msg"></div></div><div class="caras">${baraja([...d.caras]).map(c => `<button class="barro" data-c="${c[0]}">${im(c[0])}<small>${c[1]}</small></button>`).join('')}</div></div>`;
      entra($$('.caras button'), 40); const pone = () => { $('#pi').insertAdjacentHTML('beforeend', `<div class="fr">${md(i.p[k])}</div>`); mueve($('#pi').lastChild, [{ transform: 'translateX(-40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: MUELLE }); habla(i.p[k]); k++; if (k >= i.p.length) $('#mas').disabled = true; }; pone();
      $('#ot').onclick = () => habla(i.p.slice(0, k), 'voz', .9); $('#mas').onclick = () => { if (!ya && k < i.p.length) pone(); };
      $$('.caras button').forEach(b => b.onclick = () => { if (ya || b.classList.contains('no')) return; if (b.dataset.c !== i.r) { sMal(); b.classList.add('no'); mueve(b, [{ transform: 'rotateY(180deg)' }, { transform: 'none' }], { duration: 420 }); return msg('No es. Mira bien las pistas.'); } ya = true; sOk(); b.classList.add('si'); $('#mas').disabled = true; $$('.caras button').forEach(e => e !== b && e.classList.add('no')); salta(b, 0, -40); chispas(b, 16); $('#pi').innerHTML = `<div class="fr">${md(i.t)}</div>`; habla(i.t); msg(bien()); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1500); });
    }; sig();
  },
  /* la sombra: se ve un trozo enorme y negro; se va alejando. {v, op:[bien, mal, mal], t, o: origen del zoom} */
  sombra(z, d) {
    let n = 0; const sig = () => {
      const i = d.items[n], Z = [3.8, 2.8, 2, 1.35, 1]; let k = 0, fin = false; z.innerHTML = `<div class="dos-col"><div class="cine"><div class="som" style="transform-origin:${i.o || '60% 35%'}">${im(i.v)}</div></div><div class="pan"><div class="fr" id="fr">${md(i.p || '¿Qué animal es?')}</div><div class="ops" id="o"></div><button class="gr bl barro" id="le">Más lejos</button><div class="msg" id="msg"></div></div></div>`;
      const s = z.querySelector('.som'), pon = () => { if (!s.isConnected || fin) return; s.style.transform = `scale(${Z[k]})`; FX.aire(); $('#le').disabled = k >= Z.length - 1; }; pon(); $('#le').onclick = () => { if (k < Z.length - 1) { k++; pon(); } };
      elige($('#o'), i.op, 0, i.ay || 'Pulsa «Más lejos» y mira otra vez.', () => { fin = true; $('#le').remove(); s.classList.add('ya'); s.style.transform = 'none'; FX.tachan(); salta(s.parentNode, 200, -18); $('#fr').innerHTML = md(i.t); habla(i.t); msg(bien()); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 2300); }); entra($$('#o .op'), 60);
    }; sig();
  }
});
VOCES.adivina = d => d.items.flatMap(i => [...i.p.map(x => [x, 'voz']), [i.t, 'voz']]);
VOCES.sombra = d => d.items.map(i => [i.t, 'voz']);
