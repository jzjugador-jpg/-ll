/* ─────────── EL ESPEJO DE LALO ───────────
   Lo que solo usa la unidad «El cuerpo y la cara»: tres metáforas (espejo, hilos, contagio) y tres juegos (pinta, monstruo, dice).
   Se carga después de tienda.js, porque usa sus ayudas (salta, rep, NUM). */
const PARTE = { ojo: ['ojo', 'ojos'], boca: ['boca', 'bocas'], nariz: ['nariz', 'narices'], oreja: ['oreja', 'orejas'], brazo: ['brazo', 'brazos'], pierna: ['pierna', 'piernas'] };
const TINTE = { rojo: '#E8343F', azul: '#2F7BFF', verde: '#35B84F', amarillo: '#FFC61A', naranja: '#FF8424', rosa: '#FF6FB0', morado: '#8F55F0' }, TK = Object.keys(TINTE);
/* monstruos con nombre: c es el color del cuerpo; cada parte, [cuántas, color]. En las clases se escriben como un dibujo más: 'm_pego' */
const MONSTRUOS = {
  m_pego: { c: 'morado', ojo: [3, 'verde'], nariz: [1, 'rojo'], boca: [1, 'rosa'], oreja: [2, 'amarillo'], brazo: [4, 'azul'], pierna: [2, 'naranja'] },
  m_uno: { c: 'verde', ojo: [1, 'azul'], boca: [1, 'rojo'], oreja: [2, 'verde'], brazo: [2, 'verde'], pierna: [2, 'verde'] },
  m_seis: { c: 'rosa', ojo: [6, 'morado'], boca: [1, 'rojo'], brazo: [2, 'rosa'], pierna: [2, 'rosa'] },
  m_piernas: { c: 'azul', ojo: [2, 'amarillo'], nariz: [1, 'rojo'], boca: [1, 'rosa'], pierna: [6, 'azul'] },
  m_brazos: { c: 'naranja', ojo: [2, 'verde'], boca: [1, 'rojo'], brazo: [6, 'naranja'], pierna: [2, 'naranja'] },
  m_bocas: { c: 'amarillo', ojo: [2, 'azul'], boca: [2, 'rojo'], oreja: [1, 'naranja'], brazo: [2, 'amarillo'], pierna: [2, 'amarillo'] },
  m_orejas: { c: 'morado', ojo: [2, 'rosa'], nariz: [1, 'rosa'], boca: [1, 'rojo'], oreja: [5, 'morado'], pierna: [2, 'morado'] },
  m_narices: { c: 'rojo', ojo: [2, 'azul'], nariz: [3, 'amarillo'], boca: [1, 'rosa'], brazo: [2, 'rojo'], pierna: [2, 'rojo'] }
};
const pz = (p, c, x, y, w, h, g = 0, f = '') => `<i style="background-image:url(${IMG}mp_${p}_${c}.webp);left:${x - w / 2}%;top:${y - h / 2}%;width:${w}%;height:${h}%;transform:rotate(${g}deg)${f}"></i>`;
/* pone las piezas en su sitio. Todo va en % de un cuadrado: sirve a cualquier tamaño */
function piezas(m) {
  const q = k => m[k] || [0], filas = { 1: [[50, 41]], 2: [[39, 41], [61, 41]], 3: [[32, 43], [50, 36], [68, 43]], 4: [[39, 33], [61, 33], [34, 47], [66, 47]], 5: [[39, 32], [61, 32], [30, 45], [50, 47], [70, 45]], 6: [[32, 34], [50, 30], [68, 34], [32, 48], [50, 47], [68, 48]] }; let a = '', b = '';
  const [no, co] = q('ojo'), w = no === 1 ? 27 : no < 4 ? 20 : 15; (filas[no] || []).forEach(p => b += pz('ojo', co, p[0], p[1], w, w));
  const [nn, cn] = q('nariz'); rep(nn, i => b += pz('nariz', cn, 50 + (i - (nn - 1) / 2) * 13, 54, 12, 10));
  const [nb, cb] = q('boca'); rep(nb, i => b += pz('boca', cb, 50 + (nb < 4 ? (i - (nb - 1) / 2) * 23 : (i % 3 - 1) * 20), nb < 4 ? 66 : 63 + (i / 3 | 0) * 9, nb < 3 ? 22 : 17, nb < 3 ? 13 : 9));
  const [nr, cr] = q('oreja'); rep(nr, i => { const g = nr === 1 ? 0 : -52 + i * 104 / (nr - 1), t = g * Math.PI / 180; a += pz('oreja', cr, 50 + Math.sin(t) * 35, 52 - Math.cos(t) * 37, 15, 21, g); });
  const [nz, cz] = q('brazo'); rep(nz, i => { const s = i % 2 ? -1 : 1, k = i / 2 | 0, L = Math.ceil(nz / 2); a += pz('brazo', cz, 50 + s * 35, (L < 2 ? 52 : 38 + k * 28 / (L - 1)) - 3, 30, 25, 0, s < 0 ? ' scaleX(-1)' : ''); });
  const [np, cp] = q('pierna'); rep(np, i => a += pz('pierna', cp, np === 1 ? 50 : 50 + (i - (np - 1) / 2) * Math.min(24, 56 / (np - 1)), 85, 17, 23));
  return a + pz('cuerpo', m.c || 'gris', 50, 50, 64, 64) + b;
}
const monstruo = (n, c = '') => `<span class="fig mon ${c}" data-m="${n}">${piezas(MONSTRUOS[n])}</span>`;

/* la cara para pintar: capas del mismo tamaño, una encima de otra */
const CAPAS = ['orejas', 'base', 'boca', 'nariz', 'ojos', 'pelo'], ZONA = { pelo: [[50, 19, 44, 17]], ojos: [[37.7, 48, 15, 14], [62.3, 48, 15, 14]], nariz: [[50, 58, 13, 11]], boca: [[50, 68, 30, 9]], orejas: [[15, 51, 13, 19], [85, 51, 13, 19]] };
const cara = c => CAPAS.map(k => `<img data-k="${k}" src="${IMG}car_${k === 'base' ? k : k + '_' + (c[k] || 'gris')}.webp" alt="">`).join('');

Object.assign(MET, {
  /* la -S es un espejo: lo que está a un lado sale dos veces (el ojo, los ojos). Lo que está en el centro, no (la nariz). v: dibujo · par: ¿tiene pareja? · w: [una, dos] */
  espejo: {
    monta: i => `<div class="reflejo ${i.par ? 'par' : 'solo'}"><div class="lado1">${im(i.v)}</div><div class="luna"><b>S</b></div><div class="lado2">${im(i.v)}</div><span class="nom">${i.w[0]}</span></div>`,
    listo: z => mueve(z.querySelector('.luna'), [{ transform: 'translateY(-80vh)' }, { transform: 'none' }], { duration: 800, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || 'Tócate la cara. ¿Tienes uno o dos?',
    bien: async (z, i) => {
      const r = z.querySelector('.reflejo'), l = z.querySelector('.luna'), n = z.querySelector('.nom'); [0, .1, .2].forEach(t => nota(1400 + t * 1500, 1700 + t * 1500, .3, t, 'sine', .06));
      if (i.par) { r.classList.add('ya'); mueve(l, [{ filter: 'brightness(2.4)' }, { filter: 'none' }], { duration: 700 }); await mueve(z.querySelector('.lado2'), [{ transform: 'translateX(-16vw) scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 750, easing: MUELLE }).finished; n.innerHTML = i.w[1].replace(/(e?s)$/, '<u>$1</u>'); FX.plof(); mueve(n, [{ transform: 'scale(1.7) rotate(-6deg)' }, { transform: 'none' }], { duration: 480, easing: MUELLE }); salta(z.querySelector('.lado1')); salta(z.querySelector('.lado2')); }
      else { await mueve(l, [0, -7, 7, -4, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 600 }).finished; FX.prrt(); n.innerHTML = `${i.w[0]} · ¡solo hay una!`; salta(z.querySelector('.lado1'), 0, -40); }
      FX.tachan();
    }
  },
  /* el cuerpo es una marioneta con cuatro hilos: EL, LA, LOS, LAS. Cada parte cuelga de uno. v: dibujo · w: el hilo · n: la palabra */
  hilos: {
    monta: i => `<div class="titere"><div class="palo">${['EL', 'LA', 'LOS', 'LAS'].map(h => `<b data-h="${h}">${h}</b>`).join('')}</div><i class="hilo"></i><div class="cuelga">${im(i.v)}<span class="nom">${i.n}</span></div></div>`,
    listo: z => mueve(z.querySelector('.cuelga'), [{ transform: 'translateY(60vh) rotate(20deg)' }, { transform: 'none' }], { duration: 800, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || '¿Hay uno o hay más? ¿Es él o ella?',
    bien: async (z, i) => {
      const t = z.querySelector('.titere'), b = z.querySelector(`[data-h="${i.w}"]`), h = z.querySelector('.hilo'), c = z.querySelector('.cuelga'), x1 = b.offsetLeft + b.offsetWidth / 2, y1 = b.offsetTop + b.offsetHeight, x2 = c.offsetLeft + c.offsetWidth / 2, y2 = c.offsetTop + 10, L = Math.hypot(x2 - x1, y2 - y1);
      b.classList.add('ya'); h.style.cssText = `left:${x1}px;top:${y1}px;height:${L}px;transform:rotate(${Math.atan2(x1 - x2, y2 - y1)}rad)`; FX.sube(); await mueve(h, [{ height: '0px' }, { height: L + 'px' }], { duration: 380 }).finished; h.style.opacity = 1;
      for (let k = 0; k < 3; k++) { nota(330 + k * 90, 420 + k * 90, .16, 0, 'triangle', .14); mueve(b, [{ transform: 'none' }, { transform: 'translateY(-12px)' }, { transform: 'none' }], { duration: 300 }); await mueve(c, [{ transform: 'none' }, { transform: `translateY(-26px) rotate(${k % 2 ? 11 : -11}deg)` }, { transform: 'none' }], { duration: 320 }).finished; } FX.tachan(); chispas(b, 12);
    }
  },
  /* la S es un resfriado: con dos o más, el nombre estornuda y el color también se contagia (dos ojoS rojoS). n · v: dibujo · a, c: [sana, contagiada] */
  contagio: {
    monta: i => `<div class="gripe"><div class="bichos n${i.n}">${rep(i.n, () => `<span>${im(i.v)}</span>`).join('')}</div><div class="fichas"><b class="nu1">${NUM[i.n] === 'uno' ? (i.un || 'un') : NUM[i.n]}</b><b data-w="0">${i.a[0]}</b><b data-w="1">${i.c[0]}</b></div></div>`,
    listo: z => $$('.fichas b', z).forEach((e, k) => mueve(e, [{ transform: 'translateY(-50vh) rotate(-20deg)' }, { transform: 'none' }], { duration: 700, delay: k * 130, easing: MUELLE, fill: 'backwards' })), ops: i => i.op, ay: i => i.ay || (i.n > 1 ? 'Hay más de uno: ¡achísss! La S salta a las dos palabras.' : 'Solo hay uno: está sano. No hay S.'),
    bien: async (z, i) => {
      const F = $$('.fichas b', z); if (i.n < 2) { FX.ok(); F.forEach((e, k) => { e.classList.add('sana'); salta(e, k * 90); }); FX.tachan(); return; }
      for (const k of [1, 2]) { const e = F[k], w = k === 1 ? i.a : i.c; await mueve(e, [{ transform: 'none' }, { transform: 'scale(1.15,.85) rotate(-6deg)', offset: .7 }, { transform: 'scale(.92,1.2) rotate(7deg)' }], { duration: 380 }).finished; ruido(.32, 5200, 2600, .35); nota(260, 130, .2, 0, 'triangle', .12); if (w[1] !== w[0]) e.innerHTML = w[1].replace(/(e?s)$/, '<u>$1</u>'); e.classList.add('mala'); chispas(e, 14); mueve(e, [{ transform: 'scale(1.35)' }, { transform: 'none' }], { duration: 480, easing: MUELLE }); await espera(260); }
      $$('.bichos span', z).forEach((e, k) => salta(e, k * 80)); FX.tachan();
    }
  }
});
Object.assign(JUEGOS, {
  /* pintar la cara: {o: orden, l: [[parte, color], …], t: lo que se dice al acabar}. La cara no se borra: al final es un cuadro */
  pinta(z, d) {
    let n = 0, bote = null; const C1 = {}; z.innerHTML = `<div class="estudio"><div class="cuadro">${cara(C1)}${Object.entries(ZONA).flatMap(([k, L]) => L.map(q => `<button data-p="${k}" aria-label="parte de la cara" style="left:${q[0] - q[2] / 2}%;top:${q[1] - q[3] / 2}%;width:${q[2]}%;height:${q[3]}%"></button>`)).join('')}</div><div class="pan"><div class="fr" id="fr"></div><div class="botes">${TK.map(c => `<button class="barro" data-b="${c}" aria-label="${c}">${im('p_' + c)}</button>`).join('')}</div><div class="ops"><button class="op barro" id="ot">Escuchar</button></div><div class="msg" id="msg"></div></div></div>`;
    let falta = []; const sig = () => { const i = d.items[n]; falta = i.l.map(x => x.join()); $('#fr').innerHTML = md(i.o); habla(i.o, 'curi'); }, f = z.querySelector('.cuadro');
    $('#ot').onclick = () => n < TOT && habla(d.items[n].o, 'curi', .85);
    $$('.botes button').forEach(b => b.onclick = () => { bote = b.dataset.b; $$('.botes button').forEach(e => e.classList.toggle('sel', e === b)); f.style.setProperty('--t', TINTE[bote]); f.classList.add('listo'); tono(420, .08); salta(b, 0, -14); msg('¿Y qué parte pintas?'); });
    $$('.cuadro button').forEach(b => b.onclick = () => {
      if (!falta.length) return; if (!bote) { sMal(); return msg('Primero, elige un color.'); } const p = b.dataset.p, x = p + ',' + bote, i = d.items[n];
      if (!falta.includes(x)) { sMal(); mueve(f, [0, -9, 9, 0].map(q => ({ transform: `translateX(${q}px)` })), { duration: 280 }); return msg(falta.some(q => q.startsWith(p)) ? 'La parte está bien. El color, no.' : falta.some(q => q.endsWith(bote)) ? 'El color está bien. La parte, no.' : 'Escucha otra vez.'); }
      falta = falta.filter(q => q !== x); C1[p] = bote; f.querySelector(`[data-k="${p}"]`).src = `${IMG}car_${p}_${bote}.webp`; sOk(); ruido(.4, 900, 300, .22); chispas(b, 16); mueve(f, [{ transform: 'none' }, { transform: 'scale(1.05,.95)' }, { transform: 'none' }], { duration: 420, easing: MUELLE });
      if (falta.length) return msg('¡Bien! Falta una cosa.'); bote = null; f.classList.remove('listo'); $$('.botes button').forEach(e => e.classList.remove('sel')); $('#fr').innerHTML = md(i.t); habla(i.t); msg(bien()); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1500);
    }); TOT = d.items.length; sig();
  },
  /* la fábrica de monstruos: se ponen y se quitan partes. con: [partes] · tono: true si también se elige el color de las partes
     items {pide, q, s:{c, ojo:[n, color]…}, t} · sin s, el alumno inventa el suyo y lo describe */
  monstruo(z, d) {
    let n = 0; const sig = () => {
      const i = d.items[n], M = { c: 'gris' }; d.con.forEach((k, j) => M[k] = [0, TK[j % 7]]); let ya = false;
      z.innerHTML = `<div class="fabm"><div class="jaula"><span class="fig mon" id="mo"></span></div><div class="pan"><div class="fr" id="fr">${md(i.pide)}</div><div class="mandos"><div class="fmon"><small>cuerpo</small><button class="tin barro" data-t="c" aria-label="color"></button></div>${d.con.map(k => `<div class="fmon"><button class="mm barro" data-m="${k}" aria-label="menos">−</button><b data-n="${k}">0</b><small data-w="${k}">${PARTE[k][1]}</small><button class="mm barro" data-s="${k}" aria-label="más">+</button>${d.tono ? `<button class="tin barro" data-t="${k}" aria-label="color"></button>` : ''}</div>`).join('')}</div><div class="ops"><button class="op barro" id="ot">Escuchar</button><button class="gr ver barro" id="vi">¡Vive!</button></div><div class="msg" id="msg"></div></div></div>`;
      const pin = k => { $('#mo').innerHTML = piezas(M); d.con.forEach(k => { $(`[data-n=${k}]`).textContent = M[k][0]; $(`[data-w=${k}]`).textContent = PARTE[k][M[k][0] === 1 ? 0 : 1]; }); $$('.tin').forEach(b => { const c = b.dataset.t === 'c' ? M.c : M[b.dataset.t][1]; b.style.setProperty('--c', TINTE[c] || '#B4BBC9'); b.dataset.v = c; }); if (k) mueve($('#mo'), [{ transform: 'scale(1.06,.94)' }, { transform: 'none' }], { duration: 380, easing: MUELLE }); };
      pin(); habla(i.pide, i.q || 'curi'); $('#ot').onclick = () => habla(i.pide, i.q || 'curi', .85); entra($$('.fmon'), 40);
      $$('.mm').forEach(b => b.onclick = () => { if (ya) return; const k = b.dataset.m || b.dataset.s, v = M[k][0] + (b.dataset.s ? 1 : -1); if (v < 0 || v > 6) return FX.prrt(); M[k][0] = v; b.dataset.s ? FX.pop() : FX.prrt(); msg(''); pin(k); });
      $$('.tin').forEach(b => b.onclick = () => { if (ya) return; const k = b.dataset.t, a = k === 'c' ? M.c : M[k][1], v = TK[(TK.indexOf(a) + 1) % 7]; if (k === 'c') M.c = v; else M[k][1] = v; tono(380 + TK.indexOf(v) * 50, .08); msg(''); pin(k); });
      $('#vi').onclick = async () => {
        if (ya) return; if (i.s) { const mal = d.con.find(k => (i.s[k] || [0])[0] !== M[k][0]) || d.con.find(k => d.tono && i.s[k] && i.s[k][1] && i.s[k][1] !== M[k][1]); if (mal || i.s.c && i.s.c !== M.c) { sMal(); mueve($('#mo'), [0, -12, 12, 0].map(x => ({ transform: `rotate(${x}deg)` })), { duration: 320 }); return msg(mal ? 'Mira otra vez: ' + PARTE[mal][1] + '.' : 'Mira otra vez: el color del cuerpo.'); } }
        else if (d.con.filter(k => M[k][0]).length < 3 || M.c === 'gris') { sMal(); return msg('Ponle un color y tres partes o más.'); }
        ya = true; $$('.mandos,.fabm .ops', z).forEach(e => e.remove()); sOk(); FX.redoble(.6); await mueve($('#mo'), [0, 6, -6, 8, -8, 5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 650 }).finished; if (!$('#mo')) return; FX.bum(); chispas($('#mo'), 24); $('#mo').classList.add('vivo'); FX.risa();
        const fin = () => { prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1500); }; if (i.s) { $('#fr').innerHTML = md(i.t); habla(i.t); msg(bien()); fin(); } else { $('#fr').innerHTML = md(i.t); habla(i.t, 'curi'); $('#msg').insertAdjacentHTML('beforebegin', '<div class="ops" style="margin-top:14px"><button class="gr ver barro" id="si">¡Lo ha descrito!</button></div>'); let y = 0; $('#si').onclick = () => { if (y++) return; sOk(); confeti(30); fin(); }; }
      };
    }; TOT = d.items.length; sig();
  },
  /* «Lalo dice»: si la orden empieza por «Lalo dice», se hace; si no, estatua. items [orden, 1 o 0, dibujo] */
  dice(z, d) {
    let n = 0; const sig = () => {
      const i = d.items[n]; let ya = false; z.innerHTML = `<div class="simon"><div class="jefa">${im('curi-senala')}</div><div class="pan"><div class="fr" id="fr">¡Escucha!</div><div class="premio" id="pr"></div><div class="ops"><button class="gr ver barro" data-r="1">¡Lo hago!</button><button class="gr bl barro" data-r="0">¡Estatua!</button></div><div class="ops"><button class="op barro" id="ot">Escuchar otra vez</button><button class="op barro" id="lee">Leer la frase</button></div><div class="msg" id="msg"></div></div></div>`;
      mueve(z.querySelector('.jefa'), [{ transform: 'scale(.9)' }, { transform: 'none' }], { duration: 480, easing: MUELLE }); habla(i[0], 'curi'); $('#ot').onclick = () => habla(i[0], 'curi', .85); $('#lee').onclick = () => $('#fr').innerHTML = md(i[0]);
      $$('[data-r]').forEach(b => b.onclick = () => { if (ya) return; if (+b.dataset.r !== i[1]) { sMal(); FX.prrt(); return msg(i[1] ? `¡${C.guiaNom} sí lo ha dicho! ¡Muévete!` : `¡Trampa! ${C.guiaNom} no lo ha dicho.`); } ya = true; sOk(); $('#fr').innerHTML = md(i[0]); $('#pr').innerHTML = i[1] ? im(i[2]) : im('pinguino'); const p = $('#pr').firstChild; if (i[1]) { for (let k = 0; k < 3; k++) { salta(p, k * 430, -26); nota(300 + k * 90, 380 + k * 90, .12, k * .43, 'triangle', .14); } } else FX.baja(); msg(i[1] ? '¡Muévete, muévete!' : '¡Quieto! ¡Muy bien!'); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 2100); });
    }; TOT = d.items.length; sig();
  }
});
VOCES.pinta = d => d.items.flatMap(i => [[i.o, 'curi'], [i.t, 'voz']]);
VOCES.monstruo = d => d.items.flatMap(i => [[i.pide, i.q || 'curi'], [i.t, i.s ? 'voz' : 'curi']]);
VOCES.dice = d => d.items.map(i => [i[0], 'curi']);
