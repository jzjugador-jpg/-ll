/* ── HISTORIA 6 · EL PLAN SECRETO ── La Guaira, 1797. La conspiración de Gual y España.
   Los datos: Manuel Gual y José María España; el plan se descubrió el 13 de julio de 1797. Josefa Joaquina Sánchez copió papeles y cosió la bandera. Sus cuatro ideales: libertad, igualdad, propiedad y seguridad. La bandera del estado La Guaira sale de aquella.
   El orden de las franjas está por confirmar con una fuente oficial: por eso ninguna frase lo dice. */
(() => {
Object.assign(FONDO, { noche8: ['#1B1638', '#fff'], calle8: ['#2B2A6B', '#fff'], costura8: ['#1FA08C', '#17151F'], tiempo8: ['#FFD23F', '#17151F'] });
const PAL = [['Libertad', 'libertad', [32, 20], [26, 26]], ['Igualdad', 'igualdad', [66, 35], [70, 24]], ['Propiedad', 'propiedad', [34, 50], [34, 62]], ['Seguridad', 'seguridad', [64, 65], [72, 60]]];

/* 1 · leer a la luz de la vela */
async function vela(v) {
  const A = ancho_(); lienzo('h-vel', 'noche8', ano('1797', 'La Guaira, de noche') + `<div class="h-pap">${PAL.map(p => `<b style="left:${p[A ? 3 : 2][0]}%;top:${p[A ? 3 : 2][1] * (A ? 1.15 : 1) - (A ? 0 : 6)}%">${p[0]}</b>`).join('')}</div>` + q_(im('vela'), 'h-cdl', [50, 87, 34, 24], [50, 84, 14, 28]));
  const P = $('.h-pap', E), C = $('.h-cdl', E), B = $$('b', P); let oc = 1; const luz = (x, y) => { const r = caja_(P); P.style.setProperty('--lx', x - r.x + 'px'); P.style.setProperty('--ly', y - r.y + 'px'); }, a0 = punto(P, .5, .96); luz(a0.px, a0.py); await di('papel'); await sigo(v); di('acerca'); oc = 0;
  await new Promise(ok => { const falta = () => B.find(b => !b.classList.contains('ya')); let ult = null; const llama = () => punto(C, .5, .2), s = ms => { window.RESP = () => oc ? null : ({ ruta: [llama(), punto(falta(), .5, .5)] }); ayuda(llama, falta, ms); }; s(1500);
    const mira = async (x, y) => { const r = caja_(E); ponlo(C, [(x - r.x) / r.w * 100, (y - r.y) / r.h * 100 + 13, 34, 24], [(x - r.x) / r.w * 100, (y - r.y) / r.h * 100 + 19, 14, 28]); luz(x, y); const b = B.find(q => { const k = caja_(q); return !q.classList.contains('ya') && Math.abs(k.x + k.w / 2 - x) < k.w * .5 && Math.abs(k.y + k.h / 2 - y) < k.h * .9; }); if (!b || oc) return; oc = 1; window.RESP = null; quitaMano(); b.classList.add('ya'); fx('bien'); salta(b, 1.2); await di(PAL[B.indexOf(b)][1]); if (v !== VIDA) return; if (!falta()) return ok(); oc = 0; s(3500); mira(...ult); };
    tira(E, { puede: () => v === VIDA, va: (x, y) => { ult = [x, y]; mira(x, y); } }); });
  await sigo(v); P.classList.add('toda'); await di('peligro'); await espera(200); await sigo(v);
}

/* 2 · pasar la carta sin despertar al gallo: despacio */
async function carta(v) {
  const A = ancho_(); lienzo('h-cta', 'calle8', '<div class="nox h-est"></div>' + solo_('casona', [20, 36, 40, 26], [14, 56, 24, 46]) + solo_('casona', [80, 36, 40, 26], [86, 56, 24, 46], 'h-esp_') + q_(im('gallo', 'k') + im('gallo-b', 'b') + '<em>z</em><em>z</em>', 'h-gal', [50, 66, 46, 30], [50, 34, 24, 44]) + gente_('josefa', [22, 103, 48, 28], [4, 104, 22, 38], 'h-pie') + q_('', 'h-hil', [50, 46, 62, 1], [50, 78, 66, 1]) + q_(im('carta'), 'h-crt', [0, 0, 19, 12], [0, 0, 10, 18])); const C = $('.h-crt', E), G_ = $('.h-gal', E), x0 = A ? 18 : 20, x1 = A ? 82 : 80, Y = A ? 76 : 45; let p = 0, oc = 1, falla = window.FALLA; const pon = () => { const x = x0 + (x1 - x0) * p; ponlo(C, [x, Y, 19, 12], [x, Y, 10, 18]); }, px = k => punto(E, (x0 + (x1 - x0) * k) / 100, Y / 100); pon(); await di('carta'); await sigo(v); await di('despacio'); await sigo(v); oc = 0;
  await new Promise(ok => { let t0 = 0, xa = 0, susto = 0; const s = ms => { window.RESP = () => oc ? null : falla ? { ruta: [px(p), px(1)] } : { ruta: [px(p), px(1)], lento: 1 }; ayuda(() => px(p), () => px(Math.min(1, p + .4)), ms); }; s(700);
    const canta = async () => { oc = 1; falla = 0; window.RESP = null; quitaMano(); G_.classList.add('h-desp'); nota(700, 1100, .16, 0, 'square', .07); nota(1100, 900, .4, .2, 'square', .07); await espera(900); await di('canto'); if (v !== VIDA) return; for (; p > .01;) { p *= .7; pon(); await espera(16); } p = 0; pon(); G_.classList.remove('h-desp'); susto = 0; oc = 0; s(900); };
    tira(E, { puede: () => { t0 = 0; return !oc && v === VIDA; }, va: x => { if (oc) return; const r = caja_(E), n = Math.max(0, Math.min(1, ((x - r.x) / r.w * 100 - x0) / (x1 - x0))), t = performance.now(); if (!t0) { t0 = t; xa = n; if (Math.abs(n - p) > .3) t0 = 0; return; } const vel = Math.max(0, n - xa) / Math.max(8, t - t0) * 1000 / RAP; t0 = t; xa = n; susto = susto * .6 + (vel > .85 ? vel : 0) * .4; G_.style.setProperty('--su', Math.min(1, susto)); if (susto > .75) return canta(); p = Math.max(p, Math.min(n, p + .1)); pon(); if (p > .97) { oc = 1; window.RESP = null; quitaMano(); ok(); } }, fin: async tq => { if (tq && !oc) { oc = 1; window.RESP = null; quitaMano(); for (; p < .98;) { p += .012; pon(); await espera(26); } ok(); } } }); });
  await sigo(v); p = 1; pon(); fx('bien'); salta($('.h-esp_', E), 1.06); await di('llego'); await espera(300); await sigo(v);
}

/* 3 · Josefa cose la bandera: un punto y otro punto */
async function cose(v) {
  const F = ['#FFF9EC', '#2F5BFF', '#FFCE1F', '#E0341F'], N = 7, pt = i => [10 + i * 80 / (N - 1), i % 2 ? 1 : -1]; lienzo('h-cos', 'costura8', `<div class="h-ban_">${F.map((c, i) => `<i style="background:${c};--i:${i}"></i>`).join('')}<svg viewBox="0 0 100 80" preserveAspectRatio="none"></svg></div>` + gente_('josefa', [50, 101, 74, 42], [82, 103, 34, 62], 'h-pie') + '<div class="h-agu"></div>'); const B = $('.h-ban_', E), T = $$('i', B), SV = $('svg', B), AG = $('.h-agu', E); await di('josefa'); await sigo(v); di('puntada');
  for (let f = 0; f < 3; f++) { const y = 20 * (f + 1), L = Array.from({ length: N }, (_x, i) => { const b = document.createElement('button'), [x, d] = pt(i); b.className = 'h-pto'; b.style.left = x + '%'; b.style.top = (y + d * 5) / 80 * 100 + '%'; B.append(b); return b; }), ln = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); SV.append(ln); let hechos = []; const van = i => { const r = caja_(L[i]), e = caja_(E); AG.style.transform = `translate(${r.x + r.w / 2 - e.x}px,${r.y + r.h / 2 - e.y}px)`; AG.classList.add('ver'); };
    const mete = i => { hechos.push(pt(i)); ln.setAttribute('points', hechos.map(([x, d]) => `${x},${y + d * 5}`).join(' ')); L[i].className = 'h-pto ya'; van(i); nota(500 + i * 60, 620 + i * 60, .06, 0, 'triangle', .2); };
    await new Promise(ok => { let n = 0; const s = ms => { window.RESP = () => ({ ruta: [punto(L[Math.max(0, n - 1)], .5, .5), ...L.slice(n).map(l => punto(l, .5, .5))] }); L.forEach((l, i) => l.classList.toggle('va', i === n)); ayuda(() => L[n], () => L[n + 1], ms); }; s(f ? 2500 : 1300); const toca_ = (x, y_) => { while (n < N) { const r = caja_(L[n]), d = Math.max(30, r.w * .8); if (Math.hypot(r.x + r.w / 2 - x, r.y + r.h / 2 - y_) > d) return; mete(n++); quitaMano(); if (n === N) { window.RESP = null; return ok(); } s(4000); } }; tira(B, { puede: () => n < N && v === VIDA, va: toca_, fin: tq => { if (tq && n < N) { mete(n++); if (n === N) { window.RESP = null; quitaMano(); ok(); } else s(4000); } } }); B._t = toca_; });
    await sigo(v); T[f + 1].classList.add('un'); T[0].classList.add('un'); fx('caja'); salta(B, 1.03); L.forEach(l => l.remove()); if (f < 2) await di(f ? 'copio' : 'cuatro'); await sigo(v); }
  AG.classList.remove('ver'); B.classList.add('h-vuela'); fx('fiesta'); lluvia(); await di('colores'); await sigo(v); await di('hoy'); await espera(400); await sigo(v);
}

/* 4 · la idea es una semilla: los años pasan con el dedo */
async function semilla(v) {
  lienzo('h-sem', 'tiempo8', ano('1797') + '<div class="h-tra"></div>' + ['brote', 'arbusto', 'arbol'].map((n, i) => solo_(n, [[50, 77, 40, 24], [50, 78, 52, 40], [50, 79, 84, 58]][i], [[50, 77, 16, 30], [50, 78, 22, 46], [50, 79, 46, 74]][i], 'h-pie h-pl', `data-i="${i}"`)).join('') + '<div class="h-reg"><u></u><i></i></div>'); const N = $('.ano b', E), P = $$('.h-pl', E), R = $('.h-reg', E), K = $('i', R); await di('descubrio'); await sigo(v); await di('vida_'); await sigo(v); await di('enterrada'); await sigo(v); di('pasa');
  await new Promise(ok => { let p = 0, fin = 0, a = 0; const pon = async n => { p = Math.max(p, Math.min(1, n)); R.style.setProperty('--p', p); N.textContent = 1797 + Math.round(p * 13); const k = p > .92 ? 3 : p > .5 ? 2 : p > .16 ? 1 : 0; if (k > a) { a = k; P.forEach((x, i) => x.classList.toggle('ver', i === k - 1)); salta(P[k - 1], 1.1); sube(k * 2); } if (p >= 1 && !fin) { fin = 1; window.RESP = null; quitaMano(); ok(); } }, en = k => punto(R, .05 + .9 * k, .5); window.RESP = () => ({ ruta: [en(p), en(1.02)] }); ayuda(() => en(p), () => en(1), 1400);
    tira(R, { puede: () => !fin && v === VIDA, va: x => { const r = caja_(R); pon(((x - r.x) / r.w - .05) / .9); }, fin: async tq => { if (tq) for (; !fin;) { await pon(p + .02); await espera(40); } } }); });
  await sigo(v); fx('fiesta'); await di('crecio'); await espera(500); await sigo(v);
}

clase_('plan', {
  nombre: 'El plan secreto', musica: 'noche', noche: 1, dib: ['vela', 'casona', 'gallo', 'gallo-b', 'carta', 'josefa', 'josefa-b', 'brote', 'arbusto', 'arbol'],
  frases: {
    papel: ['yuli', 'La Guaira, 1797. Un papel que nadie puede ver.'], acerca: ['yuli', 'Acerca la vela para leerlo.'], libertad: ['josefa', 'Libertad: que nadie sea tu dueño.'], igualdad: ['josefa', 'Igualdad: la misma ley para todos.'], propiedad: ['josefa', 'Propiedad: que lo tuyo sea tuyo.'], seguridad: ['josefa', 'Seguridad: que no te encierren sin razón.'], peligro: ['yuli', 'Hoy suena normal. Entonces era peligrosísimo decirlo.'],
    carta: ['josefa', 'Hay que pasar esta carta a la otra casa.'], despacio: ['yuli', 'Despacito. Si corres, se despierta el gallo.'], canto: ['yuli', 'Muy rápido. Otra vez, más despacio.'], llego: ['yuli', 'Era el plan secreto de Manuel Gual y José María España.'],
    josefa: ['yuli', 'Ella es Josefa Joaquina Sánchez. Copiaba papeles, y cosía.'], puntada: ['yuli', 'Cose la bandera: pasa la aguja por los puntos.'], cuatro: ['josefa', 'Cuatro colores.'], copio: ['josefa', 'Uno al lado del otro.'], colores: ['yuli', 'Dicen que cada color era un grupo de gente, todos juntos.'], hoy: ['yuli', '¿Te suena? De ella viene la bandera de La Guaira.'],
    descubrio: ['yuli', 'Pero el plan se descubrió antes de empezar.'], vida_: ['yuli', 'A José María España le costó la vida. A Josefa, la cárcel.'], enterrada: ['yuli', 'La idea quedó enterrada, como una semilla.'], pasa: ['yuli', 'Mueve los años, a ver qué pasa.'], crecio: ['yuli', 'Trece años después, mira.'], fin_: ['yuli', 'En 1810, la gente lo dijo en voz alta.']
  },
  partes: [vela, carta, cose, semilla],
  fin: { h: 'El plan<br>secreto', r: '1797', g: ['josefa', 'gallo-b', 'buche-n'], k: 'fin_', color: 'costura8', otra: 'Otra vez' },
  profe: ['Que en La Guaira, trece años antes de 1810, ya había gente que pedía libertad e igualdad.', 'Conviene traer una foto de la bandera del estado La Guaira para compararla: la de la clase es un dibujo sencillo, sin el sol ni las estrellas, y el orden de sus franjas hay que confirmarlo con una fuente oficial.', '¿Qué idea tuya te costaría trabajo decir en voz alta? Josefa Joaquina Sánchez era la esposa de José María España.']
});
})();
