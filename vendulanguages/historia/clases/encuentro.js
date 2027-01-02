/* ── HISTORIA 2 · EL PRIMER ENCUENTRO ── agosto de 1498, golfo de Paria.
   Los datos: el agua dulce del golfo venía del Orinoco y Colón lo anotó. Lo del tamborín pasó de verdad, frente a Trinidad: tocaron y bailaron para saludar, y los de la canoa tomaron los escudos y dispararon flechas
   (aquí solo se cuentan los escudos). La gente dijo que su tierra se llamaba Paria; él la llamó Tierra de Gracia. «Venezuela» por «pequeña Venecia», en 1499, es la explicación más conocida, no la única. */
(() => {
Object.assign(FONDO, { agua8: ['#1E9CC4', '#fff'], arena8: ['#FFD98A', '#17151F'], cielo8: ['#A7E3F4', '#17151F'], tierra8: ['#F7633B', '#17151F'] });

/* 1 · un mar que no es salado: se prueba con el balde */
async function dulce(v) {
  lienzo('h-dul', 'cielo8', ano('1498', 'agosto') + `<div class="h-mar"><i></i><i></i><i></i></div>` + solo_('selva', [118, 42, 60, 40], [104, 44, 30, 52], 'h-costa') + solo_('barco', [32, 32, 56, 34], [40, 27, 34, 54], 'h-flota') + gente_('marino', [23, 101, 50, 31], [14, 103, 26, 46], 'h-pie') + q_('', 'h-cua', [67, 88, 34, 21], [50, 86, 16, 28]));
  const M = $$('.h-mar i', E), B = cosa('balde'), MA = $('[data-q=marino]', E); $('.h-cua', E).append(B); await di('calor'); await sigo(v); await di('sed'); await sigo(v); di('mete');
  await ponle(v, [B], { ms: 1800, metas: () => M.filter(m => !m.dataset.ya), si: (_e, m) => m === M[2], mal: async (_e, m) => { m.dataset.ya = 1; m.className = m === M[0] ? 'sal' : 'sal med'; brinca(MA); await di(m === M[0] ? 'salada' : 'media'); } });
  M[2].className = 'dul'; fx('bien'); brinca(MA); await di('dulcea'); await sigo(v); $('.h-mar', E).classList.add('rio'); ponlo($('.h-costa', E), [88, 43, 62, 42], [93, 44, 34, 58]); await di('rio'); await sigo(v); await di('grande'); await espera(400); await sigo(v);
}

/* 2 · el mismo día con los ojos de cada quien */
async function ojos_(v) {
  lienzo('h-dos', 'agua8', `<div class="h-ojo h-oa">${solo_('pueblo', [50, 36, 104, 60], [50, 34, 54, 96])}${gente_('marino', [50, 101, 74, 46], [50, 103, 32, 56], 'h-pie')}</div><div class="h-ojo h-ob">${solo_('barco', [50, 36, 78, 50], [50, 32, 36, 64])}${gente_('paria', [50, 101, 74, 46], [50, 103, 32, 56], 'h-pie')}</div><div class="h-raya"><i><svg viewBox="0 0 48 24"><path d="M14 4L5 12l9 8M34 4l9 8-9 8" fill="none" stroke="#17151F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></i></div>`);
  let c = 50, oc = 1; const ya = {}, R = $('.h-raya i', E), pon = () => E.style.setProperty('--c', c); pon(); await di('dosojos'); await sigo(v); di('raya'); oc = 0;
  await new Promise(ok => {
    const s = () => { const a = () => punto(E, ya.a ? .03 : .97, .5); window.RESP = () => ({ ruta: [punto(R, .5, .5), a()] }); ayuda(() => R, a, 1500); };
    const dice = async k => { oc = 1; window.RESP = null; quitaMano(); for (let i = 0; i < 6; i++) { c += ((k === 'a' ? 96 : 4) - c) * .5; pon(); await espera(16); } c = k === 'a' ? 96 : 4; pon(); fx('bien'); await di(k === 'a' ? 'delbarco' : 'delaplaya'); if (v !== VIDA) return; ya[k] = 1; if (ya.a && ya.b) return ok(); oc = 0; s(); }; s();
    tira(E, { puede: () => !oc && v === VIDA, va: x => { if (oc) return; const r = caja_(E); c = Math.max(0, Math.min(100, (x - r.x) / r.w * 100)); pon(); if (c > 84 && !ya.a) dice('a'); else if (c < 16 && !ya.b) dice('b'); }, fin: tq => { if (tq && !oc) dice(ya.a ? 'b' : 'a'); } });
  }); await sigo(v); for (let i = 0; i < 12; i++) { c += (50 - c) * .35; pon(); await espera(20); } await di('creyo'); await sigo(v); await di('naci'); await espera(300); await sigo(v);
}

/* 3 · la música que se entendió al revés */
async function musica_(v) {
  lienzo('h-mus', 'agua8', [['baruta', 26, 20, 37, 28], ['paria', 48, 20, 50, 29], ['macuto', 70, 20, 63, 28]].map(([n, x, y, X, Y]) => n === 'paria' ? gente_(n, [x, y, 27, 19], [X, Y, 15, 28]) : solo_(n, [x, y, 25, 17], [X, Y, 14, 26])).join('') + solo_('canoa', [48, 30, 92, 56], [50, 46, 50, 84], 'h-can') + [[27, 32, 37], [48, 33, 50], [69, 32, 63]].map(([x, y, X]) => solo_('escudo', [x, y, 17, 11], [X, 50, 8, 15], 'h-esc_')).join('') + gente_('marino', [25, 101, 52, 30], [22, 103, 26, 46], 'h-pie') + q_('<i></i><i></i>' + im('tamborin'), 'h-tam', [68, 78, 50, 31], [60, 80, 24, 42]) + '<div class="h-calma"><b></b></div>');
  const T = $('.h-tam', E), ES = $$('.h-esc_', E); await di('saluda'); await sigo(v); di('tocala');
  for (let i = 0; i < 4; i++) { await toca(v, [T], { ms: i ? 2500 : 1200 }); nota(150, 90, .2, 0, 'triangle', .4); nota(900, 300, .05, 0, 'triangle', .1); T.classList.remove('h-son'); void T.offsetWidth; T.classList.add('h-son'); brinca($('[data-q=marino]', E)); if (i) { const s = ES[i - 1]; s.style.setProperty('--sube', 1); fx('agarra'); } await espera(260); await sigo(v); }
  await di('escudos'); await sigo(v); await di('atacan'); await sigo(v); await di('notoques'); await sigo(v); const C = $('.h-calma', E); C.classList.add('ver');
  await new Promise(ok => { let t = 0; const P = () => { t = 0; T.classList.remove('h-son'); void T.offsetWidth; T.classList.add('h-son'); fx('casi'); }; E.addEventListener('pointerdown', P); const h = setInterval(() => { if (v !== VIDA) return clearInterval(h); t += .05 * RAP; C.style.setProperty('--t', Math.min(1, t / 3.2)); ES.forEach((s, i) => s.style.setProperty('--sube', t > 1 + i * .8 ? 0 : 1)); if (t >= 3.2) { clearInterval(h); E.removeEventListener('pointerdown', P); ok(); } }, 50); });
  await sigo(v); C.classList.remove('ver'); fx('bien'); await di('mismamusica'); await sigo(v); await di('deverdad'); await espera(300); await sigo(v);
}

/* 4 · la tierra ya tenía nombre, y Venecia */
async function nombre(v) {
  lienzo('h-nom', 'tierra8', solo_('selva', [50, 62, 104, 70], [50, 62, 62, 100]) + gente_('paria', [50, 103, 56, 32], [20, 103, 26, 46], 'h-pie') + q_('<b>Paria</b>', 'h-let h-deb', [50, 34, 78, 50], [50, 34, 42, 74]) + q_('<b>Tierra<br>de Gracia</b>', 'h-let h-enc', [50, 34, 78, 50], [50, 34, 42, 74]));
  const L = $('.h-enc', E); await di('lepuso'); await sigo(v); di('quita');
  await new Promise(ok => { let x0 = null, d = 0, fin = 0; const ya = () => { fin = 1; window.RESP = null; quitaMano(); fx('suelta'); fuera(L, { opacity: 0, transform: `translateX(${d < 0 ? -90 : 90}vw)` }, 420).then(ok); }; window.RESP = () => ({ ruta: [punto(L, .5, .5), punto(L, .98, .6)] }); ayuda(() => L, () => punto(L, 1, .5), 1400);
    tira(L, { puede: () => { x0 = null; return !fin && v === VIDA; }, va: x => { if (fin) return; x0 ??= x; d = x - x0; L.style.transform = `translateX(${d}px) rotate(${d / 30}deg)`; if (Math.abs(d) > caja_(L).w * .28) ya(); }, fin: tq => { if (fin) return; if (tq) ya(); else L.style.transform = ''; } }); });
  await sigo(v); fx('caja'); salta($('.h-deb', E), 1.1); await di('yasellama'); await espera(300); await sigo(v);
  lienzo('h-ven', 'arena8', ano('1499') + solo_('venecia', [50, 37, 92, 54], [50, 42, 48, 84], 'h-vc') + solo_('rio', [50, 38, 98, 58], [50, 44, 54, 92], 'h-ri') + q_('<b>Venecia</b>', 'h-pal_', [50, 62, 90, 60], [50, 84, 50, 90]) + q_('', 'h-cua', [50, 85, 44, 26], [14, 62, 20, 36])); const P = cosa('palafito'), VC = $('.h-vc', E); $('.h-cua', E).append(P); await di('casasagua'); await sigo(v); di('encima');
  await ponle(v, [P], { ms: 1500, metas: () => [VC], mete: (m, e) => { const d = nodo('', 'h-cen'); m.append(d); d.append(e); } }); $('.h-ri', E).append($('.h-cen', E)); E.classList.add('h-ya'); await espera(450); await sigo(v); const W = $('.h-pal_ b', E); mueve(W, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 }); await espera(200); W.textContent = 'Venezuela'; fx('fiesta'); salta(W, 1.25); await di('pequena'); await sigo(v); await di('dicen'); await sigo(v); await di('duro'); await espera(500); await sigo(v);
}

clase_('encuentro', {
  nombre: 'El primer encuentro', musica: 'misterio', dib: ['barco', 'marino', 'marino-b', 'paria', 'paria-b', 'balde', 'pueblo', 'canoa', 'escudo', 'tamborin', 'selva', 'venecia', 'rio', 'palafito', 'baruta', 'macuto'],
  frases: {
    calor: ['yuli', 'Agosto de 1498. Llegan unos barcos de España.'], sed: ['marino', 'Tengo mucha sed. Y el mar es pura sal.'], mete: ['yuli', 'Mete el balde en el agua. Prueba en varios sitios.'], salada: ['marino', '¡Puaj! Está salada.'], media: ['marino', 'Mmm… Aquí está menos salada.'], dulcea: ['marino', '¡Dulce! ¿Agua dulce en el mar?'],
    rio: ['yuli', 'Eso lo hace el Orinoco: un río que le gana al mar.'], grande: ['yuli', 'Y un río así no cabe en una isla. Esta tierra es enorme.'],
    dosojos: ['yuli', 'Un mismo día se puede mirar con dos ojos distintos.'], raya: ['yuli', 'Mueve la raya para un lado y para el otro.'], delbarco: ['marino', '¿Y esa tierra? ¿Cuál será?'], delaplaya: ['paria', '¿Y esa casa que flota?'], creyo: ['yuli', 'Él creyó que la estaba descubriendo.'], naci: ['paria', 'Pero si yo nací aquí.'],
    saluda: ['yuli', 'Los del barco quieren saludar con música.'], tocala: ['yuli', 'Toca el tambor.'], escudos: ['yuli', 'Espera. Mira los escudos.'], atacan: ['paria', '¿Nos van a atacar?'], notoques: ['yuli', 'No toques nada. Quédate quieto.'], mismamusica: ['yuli', 'La misma música: para unos, fiesta; para otros, pelea.'], deverdad: ['yuli', 'Eso pasó de verdad. Nadie hablaba el idioma del otro.'],
    lepuso: ['yuli', 'Cristóbal Colón le puso un nombre a esta tierra.'], quita: ['yuli', 'Quita su letrero. Mira lo que hay debajo.'], yasellama: ['paria', 'Ya se llamaba Paria.'], casasagua: ['yuli', 'Un año después, otros vieron casas sobre el agua.'], encima: ['yuli', 'Les recordó a Venecia. Pon la casa encima.'], pequena: ['yuli', 'Pequeña Venecia: Venezuela.'], dicen: ['yuli', 'Dicen que de ahí viene el nombre.'], duro: ['yuli', 'Para muchos pueblos, ahí empezó algo muy duro.'], fin_: ['yuli', 'Y hubo quien no se quedó de brazos cruzados.']
  },
  partes: [dulce, ojos_, musica_, nombre],
  fin: { h: 'El primer<br>encuentro', r: '1498', g: ['marino', 'paria', 'buche-n'], k: 'fin_', color: 'agua8', otra: 'Otra vez' },
  profe: ['Que la llegada de Colón a Paria fue un encuentro entre gente que ya vivía aquí y gente que no conocía el lugar. Y que un mismo hecho se cuenta distinto según quién lo mira.', 'Nada. Ayuda señalar en un mapa el golfo de Paria y el Orinoco.', '¿Te ha pasado que alguien entienda al revés lo que querías decir? En la historia real, los de la canoa dispararon flechas; aquí solo se muestran los escudos. El origen del nombre «Venezuela» se discute: por eso Yuli dice «dicen».']
});
})();
