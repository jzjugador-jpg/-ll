/* ── LA HISTORIA ── mentiste en el currículum y ahora hay gente que necesita que hables. Earl lo sabe, y te lleva de la mano.
   Reglas: se empieza tocando, no leyendo · una cosa a la vez · nada se mueve mientras alguien habla · cada frase se practica de otra manera. */
const APP = $('#app');
async function llamada() {
  APP.dataset.v = 'cv'; const D = document.createElement('section'); D.className = 'cv'; D.innerHTML = `<div class="mesa"></div><button class="tel" aria-label="Contestar el teléfono"><i></i><i></i>${im('phone')}</button>`; APP.append(D); const T = $('.tel', D); await Promise.all([$('img', T).decode?.().catch(() => { })]); await espera(500); luz(T);
  const R = setInterval(() => { if (AC?.state === 'running') fx('ring'); }, 2200); await toca('.tel'); clearInterval(R); Musica.empieza(); T.classList.add('des'); T.disabled = true; fx('blando'); APP.classList.add('conearl'); mueve(EA, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 480 }); await espera(420);
  await earl('e1a', '¡Hola! Soy Earl, el cocinero.');
  D.insertAdjacentHTML('beforeend', `<form class="hoj" autocomplete="off"><div class="foto">${im('yo')}</div><button type="button" class="fi"><i></i><b>Inglés</b></button><div class="nom" hidden><input id="nom" maxlength="16" placeholder="Tu nombre" aria-label="Tu nombre" autocomplete="given-name" autocapitalize="words" enterkeyhint="done"><button class="gr" aria-label="Listo">${FLE}</button></div></form>`);
  const F = $('form', D), n = $('#nom'), f = $('.fi', D); f.disabled = true; fx('viento'); await mueve(F, [{ transform: 'translateY(130%) rotate(8deg)' }, { transform: 'none' }], { duration: 520 }); await earl('e1b', '¿Hablas inglés? Di que sí.'); f.disabled = false; luz(f); await toca('.fi'); f.classList.add('x'); f.disabled = true; fx('sello'); await espera(500);
  await earl('e2', 'Mentira. Pero me gusta. ¿Cómo te llamas?'); $('.nom', D).hidden = false; fx('toque'); window.RESP = '.nom .gr'; await new Promise(r => { F.onsubmit = v => { v.preventDefault(); const t = n.value.replace(/[<>{}]/g, '').trim().split(/\s+/)[0]; if (!t) { fx('blando'); mueve(n, [{ transform: 'none' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 260 }); n.focus(); return; } S.n = t[0].toUpperCase() + t.slice(1); n.value = S.n; n.readOnly = true; n.blur(); r(); }; }); window.RESP = '';
  guarda(); scrollTo(0, 0); fx('sello'); $('.nom .gr', D).remove(); await espera(350); await earl('e3', 'Te espero. ¡Corre!'); limpia(); lugar(D);
}
/* la mesa se cierra como un ojo y ya estás allá */
const cae = async D => { fx('viento'); await mueve(D, [{ clipPath: 'circle(75% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }], { duration: 700, easing: 'ease-in', fill: 'forwards' }); D.remove(); };

/* ── EL LUGAR (es el menú): entras y alguien está en un apuro. Lo tocas ── */
const PERS = {};
function gente() { PERS.dot = pone(S.h ? 'dot' : 'dotx', 'dot'); PERS.walt = pone(S.h ? 'waltd' : 'walt', 'walt'); PERS.gary = pone(S.h ? 'garys' : 'carta', 'gary'); if (!S.h) { PERS.gary.classList.add('tapado'); PERS.walt.insertAdjacentHTML('beforeend', im('telarana', 'pu tela')); } }
async function lugar(D) {
  APP.dataset.v = 'lugar'; APP.classList.add('conearl'); quitaG(); limpia(); local(); gente(); reparto(['earls', 'yo', 'dotx', 'walt', 'dot', 'gary', 'garys']); await new Promise(r => requestAnimationFrame(r)); APP.classList.toggle('calor', !!S.h);
  if (!S.h) {
    camara(29.1, 54, .64, 0); if (D) await cae(D); else { panelInicio(); await toca('.fle'); limpia(); Musica.empieza(); }
    const d = PERS.dot; await espera(400); anima(d, 's'); fx('rompe'); const p = cosa('plate', 30.5, 66, 9); await mueve(p, [{ transform: 'translateX(-50%)' }, { transform: 'translate(10%,-90%) rotate(-120deg)', offset: .4 }, { transform: 'translate(60%,330%) rotate(-420deg)' }], { duration: 850, easing: 'ease-in' }); p.remove(); await espera(450);
    await earl('e4', 'Ella es Dot. Perdió los lentes. Tócala.'); luz(d); await toca('.act[data-q=dotx]'); limpia(); return clase1();
  }
  camara(53.6, 54, .7, 0); const so = cosa('sun', 56.5, 45, 34, '#gen', 'sol_'); if (AC) fx('retumba'); await mueve(so, [{ transform: 'translate(-50%,-160%)' }, { transform: 'translateX(-50%) scale(1.15,.85)' }, { transform: 'translateX(-50%)' }], { duration: 800 });
  /* a quien ayudaste sigue abajo: tócalo y vuelves a ver su explicación */
  const base = () => { Q.innerHTML = `<div class="ayu">${[['dot', 'I’m', 1], ['garys', 'What’s your name?', 2]].map(([q, n, t]) => `<button data-t="${t}" aria-label="Volver a ver ${n}">${im(q)}<b>${n}</b></button>`).join('')}</div>`; window.RESP = '.act[data-q=waltd]'; }; base(); if (AC) await earl('m1', '¡Se metió el sol! Walt se derrite. Tócalo.'); else $('.sub_', P).textContent = '¡Se metió el sol! Walt se derrite. Tócalo.'; luz(PERS.walt);
  for (;;) {
    const b = await toca('.act[data-q=waltd],#que [data-t],#que .otra', '.act[data-q=waltd]'); Musica.empieza();
    if (b.dataset.t) { calla(); APP.classList.remove('calor'); await (b.dataset.t === '1' ? teatro1() : teatro2(1)); APP.classList.add('calor'); base(); continue; }
    if (b.matches('.otra')) { S.h = 0; guarda(); APP.classList.remove('calor'); return lugar(); }
    await dice(PERS.walt, 'w6', 'Hot! Hot! Hot!', '¡Calor! ¡Calor!'); quitaG(); await earl('m2', 'Esa es la próxima clase. Todavía no está lista.'); base(); Q.insertAdjacentHTML('beforeend', '<button class="txt otra">Jugar otra vez</button>'); window.RESP = '.otra'; window.FIN = 1;
  }
}
const panelInicio = () => { Q.innerHTML = FLECHA; };

/* lo que ve Dot sin lentes: un borrón que podría ser cualquier cosa */
async function ojosDeDot(claro) {
  const V = document.createElement('div'); V.className = 'vista_'; V.innerHTML = `${im('l_diner', 'vf')}<div class="v1">${im('yo')}${claro ? `<span class="gaf">${im('etiqueta')}<b>${esc(S.n)}</b></span>` : ''}</div>${claro ? '' : `<div class="v2">${im('perchero')}</div>`}<i></i>`; E.append(V); quitaG(); V.offsetWidth; V.classList.add('ve'); await espera(900); V.classList.add(claro ? 'cl' : 'pe'); if (claro) fx('ding'); await espera(claro ? 1500 : 1800); V.classList.remove('ve'); await espera(350); V.remove();
}
const gafete = () => { if (!$('.gaf', YO)) YO.insertAdjacentHTML('beforeend', `<span class="gaf pu">${im('etiqueta')}<b>${esc(S.n)}</b></span>`); };

async function clase1() {
  APP.dataset.v = 'clase'; const { dot, walt, gary } = PERS; await camara(28.2, 55, .66, 700); YO.hidden = false; await mueve(YO, [{ transform: 'translateX(-130%)' }, { transform: 'none' }], { duration: 520 }); await espera(300);
  /* 1. Dot pregunta, no contestas, y como no ve decide qué eres. Eliges tocando dibujos */
  await dice(dot, 'd1', "I'm Dot. What's your name?", 'Soy Dot. ¿Cómo te llamas?'); await espera(500); await ojosDeDot(); await dice(dot, 'd2', 'Oh! A coat rack!', '¡Oh! ¡Un perchero!'); quitaG();
  YO.insertAdjacentHTML('beforeend', im('abrigo', 'pu p1')); fx('blando'); cara(YO, 'w'); await mueve(YO.lastElementChild, [{ transform: 'translateY(-260%) rotate(-30deg)' }, { transform: 'translateY(6%)' }, { transform: 'none' }], { duration: 480 }); await espera(300);
  const O = [{ i: 0, g: 'hat', a: 'Un sombrero' }, { i: 1, g: 'yo', a: S.n, n: S.n }, { i: 2, g: 'gallina', a: 'Una gallina' }], F = ["I'm a hat.", "I'm {N}.", "I'm a chicken."]; let mal = 0, som = null; await earl('e5', 'Cree que eres un perchero. ¿Quién eres?');
  for (;;) {
    Q.innerHTML = cartas(O); if (mal !== 1) luz(mal ? $('.ca[data-i="1"]', Q) : $('.car', Q), mal > 1); const i = +(await toca('#que .ca', '#que .ca[data-i="1"]', '#que .ca:not([data-i="1"]):not(:disabled)')).dataset.i; limpia();
    if (som) { som.remove(); som = null; viste(YO, 'yo'); YO.hidden = false; } if (YO.dataset.q !== 'yo') await puf(YO, 'yo'); $$('.huevo').forEach(x => x.remove()); cara(YO); globo(YO, F[i]); await di(['y1', 'n/y_', 'y2'][i], YO, F[i]); await espera(500); if (i === 1) break; quitaG(); O[i].ya = 1; mal++; $$('.pu', YO).forEach(x => x.remove());
    if (i === 0) { await puf(YO, 'yo_hat'); await dice(dot, 'd3', 'Oh! A hat!', '¡Oh! ¡Un sombrero!'); quitaG(); fx('viento'); await mueve(YO, [{ transform: 'none' }, { transform: 'translate(60%,-190%) scale(.35) rotate(300deg)' }], { duration: 620, easing: 'ease-in' }); YO.hidden = true; som = pone('yo_hat', 'repisa'); fx('blando'); await camara(33, 42, .56, 800); await espera(900); await camara(28.2, 55, .66, 700); }
    else { await puf(YO, 'gallina'); await dice(dot, 'd4', 'Oh! A chicken!', '¡Oh! ¡Una gallina!'); quitaG(); fx('huevo'); const h = document.createElement('div'); h.className = 'huevo'; h.innerHTML = im('egg'); $('#yo_').append(h); await mueve(h, [{ transform: 'translateY(-90%) scale(.2)' }, { transform: 'translateY(-160%)' }, { transform: 'none' }], { duration: 620 }); await espera(600); }
    await (mal === 1 ? earl('e6', 'Je, je. Te creyó. Prueba otra vez.') : earl('e7', 'Toca tu cara.'));
  }
  quitaG(); $$('.pu', YO).forEach(x => { fx('viento'); mueve(x, [{ transform: 'none' }, { transform: 'translate(-260%,-240%) rotate(500deg)' }], { duration: 600, fill: 'forwards' }).then(() => x.remove()); }); fx('bien'); confeti(); anima(YO, 'j'); await espera(900); await dice(dot, 'n/d_', 'Oh! {N}!', '¡Oh! ¡{N}!'); quitaG(); gafete(); fx('sello'); await mueve($('.gaf', YO), [{ transform: 'scale(3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380 }); await earl('e8', '¡Eso! Ya sabe quién eres.'); await teatro1();
  /* 2. ahora preguntas tú. Tocas en la persona lo que quieres saber: su sombrero o su gafete */
  const pl = document.createElement('div'); pl.className = 'plato'; const sirve = (n, t) => { $('#yo_').append(pl); pl.getAnimations().forEach(a => a.cancel()); pl.innerHTML = `${im(n)}<b>${t}</b>`; fx('ding'); return mueve(pl, [{ transform: 'translate(90%,-150%) scale(.4)' }, { transform: 'none' }], { duration: 520 }); };
  const come = async (e, n, y, l) => { const a = rect(pl), b = rect(e); fx('viento'); await mueve(pl, [{ transform: 'none' }, { transform: `translate(${b.x + b.w / 2 - a.x - a.w / 2}px,${b.y + b.h * .74 - a.y - a.h / 2}px) scale(.6)` }], { duration: 560, fill: 'forwards' }); pl.remove(); const c = cosa(n, l, y, 9); fx('mastica'); await espera(300); await mueve(c, [{ transform: 'translateX(-50%)' }, { transform: 'translateX(-50%) scale(.6)' }, { transform: 'translateX(-50%) scale(0)' }], { duration: 1000, easing: 'steps(4)', fill: 'forwards' }); c.remove(); };
  await sirve('pancakes', 'Walt'); await dice(dot, 'd5', 'Walt! Walt!', '¡Walt! ¡Walt!'); quitaG(); await camara(51.2, 57, .66, 1500); await earl('e9', 'Este plato es de Walt. ¿Será él? Pregúntale.'); walt.insertAdjacentHTML('beforeend', `<button class="hot sm" aria-label="Preguntar por su sombrero"></button><button class="hot no" aria-label="Preguntar su nombre"><span class="gaf">${im('etiqueta')}<b>?</b></span></button>`); fx('ding'); let sombrero = 0;
  for (;;) {
    luz(walt, 0); const b = await toca('.hot', '.hot.no', '.hot.sm'), n = b.matches('.no'); limpia(); if (n) { $('.p3', YO)?.remove(); $('.hot.sm', walt)?.remove(); } globo(YO, n ? "What's your name?" : "What's your hat?"); await di(n ? 'y5' : 'y4', YO); await espera(400); quitaG(); if (n) break;
    sombrero = 1; b.remove(); await dice(walt, 'w2', 'My hat? OK.', '¿Mi sombrero? Bueno.'); quitaG(); viste(walt, 'waltc'); fx('viento'); YO.insertAdjacentHTML('beforeend', im('hat', 'pu p3')); await mueve(YO.lastElementChild, [{ transform: 'translate(160%,-160%) rotate(300deg)' }, { transform: 'none' }], { duration: 620 }); fx('blando'); await espera(600); await earl('e10', 'Je, je. Pediste el sombrero. Prueba con lo otro.');
  }
  if (walt.dataset.q === 'waltc') { viste(walt, 'walt'); fx('viento'); } globo(walt, "I'm Walt.", 'Soy Walt.'); const ga = $('.hot.no .gaf b', walt); ga.textContent = 'Walt'; fx('sello'); await di('w1', walt); await espera(500); quitaG(); $('.hot', walt).disabled = true; await come(walt, 'pancakes', 76, 52.6); $('.tela', walt)?.remove(); fx('bien'); confeti(); anima(walt, 'j'); await dice(walt, 'w4', 'Thanks!', '¡Gracias!'); quitaG(); await earl('e11', '¡Bien! Era él.'); await teatro2(!sombrero);
  /* 3. una conversación entera: tus dos frases, ahora escritas. ¿Cuál toca? */
  $('.hot', walt)?.remove(); await sirve('apple', '?'); await camara(66, 57, .66, 1500);
  const frase = async (k, t, bien, km, tm) => { await earl(k, t); for (;;) { Q.innerHTML = `<div class="coms"><button class="com" data-i="1">I'm ${esc(S.n)}.</button><button class="com" data-i="2">What's your name?</button></div>`; const i = +(await toca('.com', `.com[data-i="${bien}"]`, `.com[data-i="${3 - bien}"]`)).dataset.i; limpia(); globo(YO, i === 1 ? "I'm {N}." : "What's your name?"); await di(i === 1 ? 'n/y_' : 'y5', YO, "I'm {N}."); await espera(450); quitaG(); if (i === bien) return; if (bien === 2) { fx('blando'); await mueve(gary, [{ transform: 'translateX(-50%)' }, { transform: 'translateX(-50%) translateY(5%)' }, { transform: 'translateX(-50%)' }], { duration: 420 }); } else await dice(gary, "g1", "I'm Gary. What's your name?", "Soy Gary. ¿Cómo te llamas?"); quitaG(); await earl(km, tm); } };
  await frase('e12', 'Queda uno. ¿Quién es? Pregúntale.', 2, 'e13', 'Con esa dices quién eres tú. Prueba la otra.');
  fx('redoble'); await espera(500); await mueve($('img', gary), [{ transform: 'none' }, { transform: 'translateY(120%) rotate(-14deg)' }], { duration: 420, fill: 'forwards' }); gary.classList.remove('tapado'); viste(gary, 'gary'); fx('retumba'); anima(YO, 's', 'queda'); await mueve(gary, [{ transform: 'translateX(-50%) translateY(40%)' }, { transform: 'translateX(-50%)' }], { duration: 420 }); await espera(800); quieta(YO); await earl('e14', '¡Un caballo! ¡Con los lentes de Dot!'); await dice(gary, 'g1', "I'm Gary. What's your name?", 'Soy Gary. ¿Cómo te llamas?'); quitaG();
  await frase('e15', 'Te toca. Contéstale.', 1, 'e16', 'Con esa preguntas. Prueba la otra.'); fx('bien'); await come(gary, 'apple', 77, 67.4); anima(gary, 'h'); await dice(gary, 'g3', 'Thanks!', '¡Gracias!'); quitaG();
  /* los lentes vuelven a su dueña */
  viste(gary, 'garys'); const le = document.createElement('div'); le.className = 'lent'; le.innerHTML = im('lentesdot'); $('#yo_').append(le); const g2 = rect(gary), l2 = rect(le); fx('viento'); await mueve(le, [{ transform: `translate(${g2.x + g2.w / 2 - l2.x - l2.w / 2}px,${g2.y + g2.h * .3 - l2.y - l2.h / 2}px) scale(.6)` }, { transform: 'none' }], { duration: 620 }); await camara(28.2, 55, .66, 1500);
  const d2 = rect(dot), l3 = rect(le); await mueve(le, [{ transform: 'none' }, { transform: `translate(${d2.x + d2.w / 2 - l3.x - l3.w / 2}px,${d2.y + d2.h * .38 - l3.y - l3.h / 2}px) scale(.62)` }], { duration: 520, fill: 'forwards' }); le.remove(); viste(dot, 'dot'); fx('magia'); await ojosDeDot(1); await dice(dot, 'd6', 'Oh! My glasses!', '¡Oh! ¡Mis lentes!'); quitaG(); confeti(); fx('bien'); anima(dot, 'j'); anima(YO, 'j'); await espera(900); await dice(dot, 'n/t_', 'Thanks, {N}!', '¡Gracias, {N}!'); quitaG();
  S.h = 1; guarda(); anima(EA, 'j'); await espera(700); await earl('e17', '¡Lo lograste! Y nadie se dio cuenta.');
  if (MIC) { await earl('e18', '¿Quieres decirlo con tu voz? Si no, seguimos.'); Q.innerHTML = `<div class="mi_"><button class="mic" aria-label="Decirlo con tu voz"><svg viewBox="0 0 24 24"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5V22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><b>I'm ${esc(S.n)}.</b></button>${FLECHA}</div>`; const b = await toca('.mic,#que .fle', '.mic'); if (b.matches('.mic')) { calla(); Musica.calla(); b.classList.add('oye'); b.disabled = true; $('.fle', Q).remove(); const L = await oye(); Musica.sube(); limpia(); if (L.some(x => /\b(i'?m|i am)\b/.test(x))) { confeti(); fx('bien'); await earl('e19', '¡Se oyó perfecto!'); } else await earl('e20', 'No pasa nada. Hay tiempo.'); } }
  Q.innerHTML = FLECHA; await toca('#que .fle'); calla(); lugar();
}

/* empezar */
if (S.n) lugar(); else llamada();
