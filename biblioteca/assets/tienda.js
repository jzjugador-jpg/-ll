/* ─────────── LA TIENDA DE TOSTÓN ───────────
   Lo que solo usa la unidad «Colores y números»: dos juegos (cuenta, tienda) y tres metáforas (caja, pintura, tarta).
   Un dibujo repetido se escribe con asterisco: 't_pato*3' son tres patos. */
const NUM = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte'.split(' ');
const salta = (e, k = 0, y = -26) => mueve(e, [{ transform: 'none' }, { transform: `translateY(${y}px) scale(.94,1.08)` }, { transform: 'none' }], { duration: 420, delay: k, easing: 'ease-out' });
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
Object.assign(MET, {
  /* HAY es la caja de la tienda: salga uno o salgan veinte, siempre dice «hay». v: juguete · n: cuántos */
  caja: {
    monta: i => `<div class="cajon"><div class="salen n${Math.min(i.n, 10)}">${rep(i.n, () => `<span>${im(i.v)}</span>`).join('')}</div><div class="cj">${im('caja_magica')}<b>HAY</b></div></div>`,
    listo: z => { const L = $$('.salen span', z), c = z.querySelector('.cj').getBoundingClientRect(); FX.cruje(); mueve(z.querySelector('.cj'), [0, 5, -5, 4, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 500 }); L.forEach((e, k) => { const r = e.getBoundingClientRect(); mueve(e, [{ transform: `translate(${c.left + c.width / 2 - r.left - r.width / 2}px,${c.top - r.top}px) scale(.1) rotate(-200deg)` }, { transform: 'none' }], { duration: 750, delay: 350 + k * 90, easing: MUELLE, fill: 'backwards' }); nota(300 + k * 60, 520 + k * 60, .1, .35 + k * .09, 'triangle', .1); }); },
    ops: i => i.op, ay: i => i.ay || 'Cuenta los juguetes con el dedo.',
    bien: async (z, i) => { const L = $$('.salen span', z); for (let k = 0; k < L.length; k++) { L[k].insertAdjacentHTML('beforeend', `<b class="nb">${k + 1}</b>`); nota(330 + k * 50, 340 + k * 50, .12, 0, 'triangle', .14); salta(L[k]); await espera(L.length > 6 ? 130 : 210); } FX.tachan(); }
  },
  /* el color copia el final del juguete: la pelotA rojA, los patoS amarilloS. w: nombre · p: bote de pintura */
  pintura: {
    monta: i => `<div class="taller"><div class="gris n${i.n || 1}">${rep(i.n || 1, () => `<span>${im(i.v)}</span>`).join('')}<b>${md(i.w)}</b></div><div class="bote">${im(i.p)}</div></div>`,
    listo: z => mueve(z.querySelector('.bote'), [{ transform: 'translateX(60vw) rotate(40deg)' }, { transform: 'none' }], { duration: 800, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || 'Mira el final de la palabra. El color lo copia.',
    bien: async (z, i) => { const b = z.querySelector('.bote'), g = z.querySelector('.gris'), B = b.getBoundingClientRect(), G = g.getBoundingClientRect(), x = G.left + G.width * .62 - B.left, y = G.top - B.top - B.height * .35; FX.sube(); await mueve(b, [{ transform: 'none' }, { transform: `translate(${x}px,${y}px)`, offset: .6 }, { transform: `translate(${x}px,${y}px) rotate(-115deg)` }], { duration: 850, easing: 'ease-in-out', fill: 'forwards' }).finished; ruido(.7, 900, 300, .25); rep(14, k => { const d = document.createElement('i'); d.className = 'chorro'; d.style.cssText = `background:${i.c};left:${22 + k * 41 % 56}%;animation-delay:${k * 35}ms`; g.append(d); }); await espera(330); g.classList.add('ya'); FX.plof(); $$('span', g).forEach((e, k) => salta(e, k * 120)); await espera(420); mueve(b, [{ transform: `translate(${x}px,${y}px) rotate(-115deg)` }, { transform: 'none' }], { duration: 500, fill: 'forwards' }); }
  },
  /* los años son velas: no eres velas, las tienes. Una vela grande vale diez: diez y seis, dieciséis. n: años · v: de quién es la tarta */
  tarta: {
    monta: i => `<div class="cumple"><div class="de">${im(i.v)}</div><div class="tart"><div class="velas">${i.n > 9 ? rep(Math.floor(i.n / 10), () => `<span class="v10">${im('vela10')}</span>`).join('') : ''}${rep(i.n % 10, () => `<span>${im('vela')}</span>`).join('')}</div>${im('tarta')}</div></div>`,
    listo: z => $$('.velas span', z).forEach((e, k) => { mueve(e, [{ transform: 'translateY(-70vh)' }, { transform: 'none' }], { duration: 520, delay: 200 + k * 110, easing: 'cubic-bezier(.5,0,1,.8)', fill: 'backwards' }); ruido(.05, 900, 300, .25, .7 + k * .11); }),
    ops: i => i.op, ay: i => i.ay || 'La vela grande vale diez. Suma las pequeñas.',
    bien: async (z, i) => { const L = $$('.velas span', z); for (const [k, e] of L.entries()) { salta(e, 0, -34); nota(392 + k * 45, 400 + k * 45, .16, 0, 'triangle', .14); await espera(170); } ruido(.7, 2600, 900, .3); L.forEach(e => e.classList.add('sopla')); salta(z.querySelector('.de'), 0, -50); confeti(40); FX.tachan(); }
  }
});
Object.assign(JUEGOS, {
  /* tocar y contar: cada toque dice el número. {v, n, o:[[dibujo, cuántos]] que no cuentan, op:[bien, mal, mal], t, b} */
  cuenta(z, d) {
    let n = 0; const sig = () => {
      const i = d.items[n], L = baraja([...rep(i.n, () => [i.v, 1]), ...(i.o || []).flatMap(o => rep(o[1], () => [o[0], 0]))]); let c = 0;
      z.innerHTML = `<div class="pan suelo ${L.length > 12 ? 'much' : ''}">${L.map(x => `<button data-s="${x[1]}" aria-label="juguete">${im(x[0])}</button>`).join('')}</div><div class="cta"><b id="nm">0</b><div class="fr" id="fr">${md(i.p || '¿Cuántos hay?')}</div></div><div class="ops" id="o"></div><div class="msg" id="msg"></div>`; entra($$('.suelo button'), 30); di(i.b); if (n) habla(i.b, 'curi');
      $$('.suelo button').forEach(b => b.onclick = () => {
        if (b.classList.contains('ya') || c >= i.n) return; if (b.dataset.s === '0') { sMal(); mueve(b, [0, -9, 9, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 260 }); return msg('Eso no cuenta. Busca otro.'); }
        b.classList.add('ya'); b.insertAdjacentHTML('beforeend', `<b class="nb">${++c}</b>`); $('#nm').textContent = c; msg(''); nota(300 + c * 38, 320 + c * 38, .12, 0, 'triangle', .13); mueve($('#nm'), [{ transform: 'scale(1.7) rotate(-9deg)' }, { transform: 'none' }], { duration: 380, easing: MUELLE }); salta(b); habla(NUM[c]);
        if (c === i.n) T(() => { if (!$('#o')) return; $('#nm').textContent = '?'; $$('.suelo .nb').forEach(e => e.remove()); elige($('#o'), i.op, 0, 'Cuenta otra vez, despacio.', () => { $('#nm').textContent = i.n; $('#fr').innerHTML = md(i.t); $$('.suelo .ya').forEach((e, k) => salta(e, k * 60)); habla(i.t); msg(bien()); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1500); }); entra($$('#o .op'), 60); }, 900);
      });
    }; sig();
  },
  /* despachar: el cliente pide y el alumno llena la cesta. estante:[dibujos] · items {q, pide, lleva:{dibujo: cuántos}, da} */
  tienda(z, d) {
    let n = 0; const sig = () => {
      const i = d.items[n], ces = []; let ya = false;
      z.innerHTML = `<div class="mostrador"><div class="clie">${im(i.q)}</div><div class="pan"><div class="fr" id="fr">${md(i.pide)}</div><div class="estante">${baraja([...d.estante]).map(x => `<button class="barro" data-j="${x}" aria-label="juguete">${im(x)}</button>`).join('')}</div><div class="cesto" id="ce"></div><div class="ops"><button class="op barro" id="ot">Escuchar</button><button class="op barro" id="va2">Vaciar</button><button class="op barro" id="li" style="--c:#BFF0D4">¡Aquí tienes!</button></div><div class="msg" id="msg"></div></div></div>`;
      mueve(z.querySelector('.clie'), [{ transform: 'translateX(-60vw)' }, { transform: 'none' }], { duration: 800, easing: MUELLE }); habla(i.pide, qv(i.q)); $('#ot').onclick = () => habla(i.pide, qv(i.q), .85);
      const pin = () => $('#ce').innerHTML = ces.map(x => im(x)).join(''); $$('.estante button').forEach(b => b.onclick = () => { if (ya || ces.length > 11) return; ces.push(b.dataset.j); nota(300 + ces.length * 60, 330 + ces.length * 60, .1, 0, 'triangle', .13); salta(b); pin(); mueve($('#ce').lastChild, [{ transform: 'translateY(-90px) rotate(-90deg)' }, { transform: 'none' }], { duration: 420, easing: MUELLE }); msg(''); });
      $('#va2').onclick = () => { if (ya) return; ces.length = 0; FX.prrt(); pin(); };
      $('#li').onclick = () => { if (ya) return; const c = {}; ces.forEach(x => c[x] = (c[x] || 0) + 1); const K = Object.keys(i.lleva); if (K.length === Object.keys(c).length && K.every(k => c[k] === i.lleva[k])) { ya = true; sOk(); FX.tachan(); chispas($('#ce'), 18); salta(z.querySelector('.clie'), 0, -50); $('#fr').innerHTML = md(i.da); habla(i.da, qv(i.q)); msg(bien()); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1900); } else { sMal(); mueve($('#ce'), [0, -10, 10, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 280 }); msg(K.some(k => !c[k]) ? `Falta ${d.cosa || 'un juguete'}. Escucha otra vez.` : Object.keys(c).some(k => !i.lleva[k]) ? `Sobra ${d.cosa || 'un juguete'}. Escucha otra vez.` : '¿Cuántos quiere? Cuenta otra vez.'); } };
    }; sig();
  }
});
VOCES.cuenta = d => [...d.items.flatMap(i => [[i.b, 'curi'], [i.t, 'voz']]), ...rep(Math.max(...d.items.map(i => i.n)), k => [NUM[k + 1], 'voz'])];
VOCES.tienda = d => d.items.flatMap(i => [[i.pide, qv(i.q)], [i.da, qv(i.q)]]);
