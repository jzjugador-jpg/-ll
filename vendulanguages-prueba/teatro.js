/* ── EL TEATRO ── cuando algo te funcionó, se abre un telón y se actúa: un presentador que no sabe callarse, una caña de pescar.
   Earl lo cuenta con la voz. Escrito solo está el inglés. Una idea, un toque tuyo, y de vuelta a la historia. */
async function telon(cl) {
  quitaG(); calla(); apaga(); limpia(); const T = document.createElement('section'); T.className = 'tea ' + cl; T.setAttribute('aria-label', 'Explicación'); T.innerHTML = `<div class="tab"><div class="let"></div><div class="foco"></div></div><div class="cue"><div class="nar"></div><div class="lad"><p class="sub_"></p><div class="bot"></div></div></div><i class="tl"></i><i class="tl d"></i>`; $('#app').append(T);
  const N = act('earls'); $('.nar', T).append(N); T.offsetWidth; T.classList.add('cae'); fx('viento'); await espera(900); T.classList.add('ab'); fx('ding'); await espera(700); const b = $('.bot', T);
  return { T, tab: $('.tab', T), let: $('.let', T), N, b, di: (k, t) => earl(k, t, N, T), fin: async () => { b.innerHTML = FLECHA; await toca('.tea .fle'); T.classList.remove('ab'); fx('viento'); await espera(600); T.classList.add('sube'); await espera(560); T.remove(); } };
}
const gira = (em, t) => { em.textContent = t; mueve(em, [{ transform: 'rotateX(90deg)' }, { transform: 'none' }], { duration: 320 }); };
/* «I'm» es un presentador: anuncia a quien tenga detrás. «I'm» se queda, lo de atrás cambia */
async function teatro1() {
  const O = await telon('t1'), F = [['{N}', 'yo', 'n/p_'], ['a hat', 'yo_hat', 'p1'], ['a chicken', 'gallina', 'p2']]; O.let.innerHTML = `${im('etiqueta')}<span><b>I'm</b> <em></em></span>`; const pr = act('pres', 'pre'); O.tab.append(pr); let fig = null;
  const entra = async ([t, q, k]) => { if (fig) { const f = fig; await mueve(f, [{ transform: 'none' }, { transform: 'translateY(150%) rotate(20deg)' }], { duration: 300, fill: 'forwards' }); f.remove(); } fig = act(q, 'fig'); O.tab.append(fig); fx('magia'); await mueve(fig, [{ transform: 'translateX(120%) scale(.5)' }, { transform: 'none' }], { duration: 480 }); gira($('em', O.let), llena(t)); O.tab.classList.add('grita'); await di(k, pr, "I'm {N}!"); O.tab.classList.remove('grita'); await espera(350); };
  mueve(pr, [{ transform: 'translateY(-160%)' }, { transform: 'scale(1.1,.85)' }, { transform: 'none' }], { duration: 620 }); fx('blando'); await espera(500); await O.di('t1a', '<b>I’m</b>: soy.'); await O.di('t1b', 'Siempre anuncia a alguien.'); await entra(F[0]);
  await O.di('t1c', 'Cámbialo tú.'); O.b.innerHTML = cartas([{ i: 1, g: 'hat', a: 'Un sombrero' }, { i: 2, g: 'gallina', a: 'Una gallina' }]); const b = await toca('.tea .ca'); O.b.innerHTML = ''; await entra(F[b.dataset.i]); await entra(F[0]);
  await O.di('t1d', 'Cambia quién. <b>I’m</b> se queda.'); await O.fin();
}
/* «What's your name?» es una caña: la lanzas y vuelve con un nombre. otra: si todavía no pescaste el sombrero en la historia */
async function teatro2(otra) {
  const O = await telon('t2'); O.let.innerHTML = `${im('etiqueta')}<span><b>What's your</b> <em>name?</em></span>`; O.tab.insertAdjacentHTML('beforeend', `<svg class="hilo" aria-hidden="true"><path/></svg><div class="cana">${im('cana')}</div><div class="anz">${im('anzuelo')}</div><div class="mar"></div>`);
  const w = act('walt', 'pez'), an = $('.anz', O.tab), ca = $('.cana', O.tab), pa = $('.hilo path', O.tab), em = $('em', O.let); O.tab.insertBefore(w, $('.mar', O.tab)); let LAN = 0;
  const punta = () => { const a = ca.getBoundingClientRect(), b = O.tab.getBoundingClientRect(); return [a.left - b.left + a.width * .87, a.top - b.top + a.height * .08]; }, hila = () => { if (!O.T.isConnected) return; const [x, y] = punta(), a = an.getBoundingClientRect(), b = O.tab.getBoundingClientRect(), X = a.left - b.left + a.width * .25, Y = a.top - b.top + 3; pa.setAttribute('d', `M${x} ${y}Q${(x + X) / 2} ${Math.max(y, Y) + (LAN ? -30 : 10)} ${X} ${Y}`); requestAnimationFrame(hila); };
  await espera(60); { const [x, y] = punta(); an.style.left = x - an.offsetWidth * .25 + 'px'; an.style.top = y + 34 + 'px'; } hila();
  const lanza = async k => { LAN = 1; $('.pre_', an)?.remove(); fx('carrete'); mueve(ca, [{ transform: 'none' }, { transform: 'rotate(-24deg)' }, { transform: 'rotate(14deg)' }, { transform: 'none' }], { duration: 700 }); const voz = di(k === 'name' ? 'y5' : 'y4', null); const r = w.getBoundingClientRect(), a = an.getBoundingClientRect(), dx = r.left + r.width * .42 - a.left, dy = r.top + r.height * .42 - a.top;
    await espera(260); await mueve(an, [{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy - 120}px) rotate(200deg)` }, { transform: `translate(${dx}px,${dy}px) rotate(360deg)` }], { duration: 780, fill: 'forwards', easing: 'ease-in-out' }); fx('salpica'); await voz; await espera(250);
    await di(k === 'name' ? 'w1' : 'w5', w); if (k === 'name') an.insertAdjacentHTML('beforeend', `<span class="pre_">${im('etiqueta')}<b>Walt</b></span>`); else { viste(w, 'waltc'); an.insertAdjacentHTML('beforeend', `<span class="pre_">${im('hat')}</span>`); } fx('carrete');
    await mueve(an, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx * .5}px,${dy - 150}px) rotate(-12deg)` }, { transform: 'none' }], { duration: 900, fill: 'forwards', easing: 'ease-in-out' }); LAN = 0; fx('ding'); await espera(500); };
  await O.di('t2a', '<b>What’s your name?</b>: ¿cómo te llamas?'); await O.di('t2b', 'Es como pescar. ¡Lánzala!'); ca.classList.add('toc'); luz(ca, 1, O.T); await toca('.tea .tab', '.tea .cana'); await lanza('name'); await O.di('t2c', 'Vuelve con un nombre.');
  if (otra) { await O.di('t2d', 'Ahora pesca otra cosa.'); O.b.innerHTML = cartas([{ i: 1, g: 'hat', a: 'Su sombrero' }]); await toca('.tea .ca'); O.b.innerHTML = ''; gira(em, 'hat?'); await espera(350); await lanza('hat'); await O.di('t2e', '<b>What’s your…</b> y lo que quieras pescar.'); gira(em, 'name?'); }
  await O.fin();
}
