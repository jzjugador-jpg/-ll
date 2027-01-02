/* ── HISTORIA 4 · LA HACIENDA DE CACAO ── siglo XVIII. Quién trabajaba y quién cobraba.
   Los datos: el cacao fue el gran producto de la provincia y se vendía en México y en España. Lo trabajaba gente africana esclavizada y sus hijos y nietos. La fiesta de San Juan es patrimonio de la humanidad (UNESCO, 2021). La ley que abolió la esclavitud es del 24 de marzo de 1854. */
(() => {
Object.assign(FONDO, { vaina8: ['#FF9A3D', '#17151F'], patio8: ['#8FD8FF', '#17151F'], serio8: ['#3B2430', '#fff'], fiesta8: ['#E0267A', '#fff'] });

/* 1 · la mazorca se abre con los dedos */
async function abre(v) {
  lienzo('h-maz', 'vaina8', q_(im('mazorca-a', 'd') + im('mazorca', 'i') + im('mazorca', 'e'), 'h-vai', [44, 40, 56, 44], [36, 48, 26, 56]) + gente_('buche', [80, 99, 48, 28], [86, 100, 24, 42], 'h-pie') + solo_('granos', [32, 88, 62, 42], [60, 84, 34, 60], 'h-gra_')); const M = $('.h-vai', E), G_ = $('.h-gra_', E); let s = 0; const pon = () => M.style.setProperty('--s', s); pon(); G_.style.setProperty('--k', 0); await di('esto'); await sigo(v); di('abrela');
  await new Promise(ok => { let x0 = null, fin = 0, u = 0; const ya = async () => { fin = 1; window.RESP = null; quitaMano(); for (; s < 1.9;) { s += .12; pon(); await espera(16); } fx('caja'); ok(); }; window.RESP = () => ({ ruta: [punto(M, .55, .5), { ...punto(M, 1, .5), px: punto(M, 1, .5).px + 60 }] }); ayuda(() => punto(M, .5, .5), () => punto(M, 1.2, .5), 1400);
    tira(M, { puede: () => { x0 = null; return !fin && v === VIDA; }, va: x => { if (fin) return; x0 ??= x; s = Math.min(1, Math.abs(x - x0) / (caja_(M).w * .5)); pon(); if (s - u > .2) { u = s; nota(180, 120, .07, 0, 'triangle', .14); } if (s >= 1) ya(); }, fin: async tq => { if (fin) return; if (tq) ya(); else { s = 0; u = 0; pon(); } } }); });
  await sigo(v); await di('chocolate'); await sigo(v); await di('todaviano'); await sigo(v); di('pepas'); let d = 0; const meta = 1000;
  await new Promise(ok => { let u = 0; frota(M, { puede: () => d < meta && v === VIDA, va: m => { if (d >= meta) return; d += Math.min(m, 90); u += m; G_.style.setProperty('--k', d / meta); M.style.setProperty('--v', d / meta); if (u > 70) { u = 0; sube(d / 110 | 0); } if (d >= meta) { window.RESP = null; quitaMano(); ok(); } } }); let q = 0; window.RESP = () => { q = !q; return { ruta: [punto(M, .5, q ? .2 : .8), punto(M, .5, q ? .8 : .2)] }; }; ayuda(() => punto(M, .5, .2), () => punto(M, .5, .8), 1400); });
  await sigo(v); fx('bien'); await di('pedian'); await espera(300); await sigo(v);
}

/* 2 · secar al sol y tapar cuando viene la lluvia */
async function secar(v) {
  lienzo('h-sec', 'patio8', solo_('sol', [26, 15, 30, 18], [22, 20, 16, 30], 'h-sol_') + solo_('nube', [140, 17, 54, 32], [130, 22, 28, 48], 'h-nub') + `<div class="h-pat"></div><div class="h-llu">${'<i></i>'.repeat(14)}</div>` + q_(im('granos') + im('granos-s', 's'), 'h-gr2', [50, 62, 88, 60], [50, 70, 48, 92]) + gente_('rosa', [22, 101, 42, 25], [13, 103, 24, 42], 'h-pie') + '<div class="h-lona"><i></i></div>');
  const L = $('.h-lona', E), G_ = $('.h-gr2', E), N_ = $('.h-nub', E), R = $('.h-llu', E), SO = $('.h-sol_', E); let q = 0, p = 1; const pon = () => L.style.setProperty('--p', p); pon();
  const seca = async a => { for (; q < a;) { q += .02; G_.style.setProperty('--q', q); await espera(45); } }, lona = (obj, ms) => new Promise(ok => { let x0 = null, p0 = p, fin = 0; const W = () => caja_(E).w, ya = async () => { fin = 1; window.RESP = null; quitaMano(); for (let i = 0; i < 6; i++) { p += (obj - p) * .5; pon(); await espera(16); } p = obj; pon(); fx('suelta'); ok(); }; const A_ = () => punto(E, obj ? .3 : .93, .66), B_ = () => punto(E, obj ? .97 : .25, .66); window.RESP = () => ({ ruta: [A_(), B_()] }); ayuda(A_, B_, ms);
    tira(E, { puede: () => { x0 = null; p0 = p; return !fin && v === VIDA; }, va: x => { if (fin) return; x0 ??= x; p = Math.max(0, Math.min(1, p0 + (x - x0) / (W() * .75))); pon(); if (Math.abs(p - obj) < .32) ya(); }, fin: tq => { if (fin) return; if (tq) ya(); else { p = p0; pon(); } } }); });
  await di('alsol'); await sigo(v); await seca(.34); await sigo(v);
  for (let i = 0; i < 2; i++) { ponlo(N_, [44, 17, 62, 36], [50, 22, 32, 54]); SO.classList.add('tapa_'); E.classList.add('h-gris'); if (!i) di('tapalo'); else nota(220, 180, .3, 0, 'sine', .15); await lona(0, i ? 900 : 1300); await sigo(v); R.classList.add('h-si'); fx('bien'); await espera(1500); await sigo(v); R.classList.remove('h-si'); ponlo(N_, [150, 17, 54, 32], [130, 22, 28, 48]); SO.classList.remove('tapa_'); E.classList.remove('h-gris'); if (!i) di('destapa'); await lona(1, i ? 900 : 1300); await sigo(v); await seca(i ? 1 : .68); await sigo(v); }
  fx('fiesta'); await di('dias'); await sigo(v); await di('huele'); await espera(300); await sigo(v);
}

/* 3 · quién trabaja y quién cobra: la moneda no se queda con ella */
async function cobra(v) {
  lienzo('h-cob', 'serio8', solo_('casona', [42, 19, 74, 44], [26, 36, 42, 74]) + '<div class="h-caj"></div>' + gente_('rosa', [50, 63, 72, 44], [70, 56, 36, 64], 'h-ros') + '<div class="h-mon"></div>'); const R = $('[data-q=rosa]', E); $('.k', R).outerHTML = im('rosa-s', 'k'); const K = $('.h-caj', E), F = $('.h-mon', E); for (let i = 0; i < 4; i++) F.append(nodo('', 'h-hue')); $$('.h-hue', F).forEach(h => h.append(cosa('moneda'))); await di('trabaja'); await sigo(v); di('pagale');
  for (let i = 0; i < 3; i++) { const [c] = await ponle(v, $$('.h-hue .cz', F), { ms: i ? 4000 : 1400, metas: () => [R], mete: (m, e) => { const d = nodo('', 'h-enm'); m.append(d); d.append(e); } }); await espera(350); await sigo(v); fx('casi'); await lleva(c, K, 700, 60); await sigo(v); if (i === 0) { await di('epa'); await sigo(v); } if (i === 1) { await di('otrocobra'); await sigo(v); } }
  await di('nopagaban'); await sigo(v); await di('fuerza'); await sigo(v); await di('esclavitud'); await sigo(v); await di('nojusto'); await espera(600); await sigo(v);
}

/* 4 · los tambores de San Juan: repetir el toque */
const TOQUES = [[0, 1], [0, 1, 2], [2, 0, 1, 1]];
async function sanjuan(v) {
  lienzo('h-san', 'fiesta8', gente_('rosa', [21, 56, 48, 30], [24, 44, 27, 48]) + gente_('buche', [50, 44, 42, 26], [50, 40, 24, 42], 'h-bu') + gente_('tomas', [79, 56, 48, 30], [76, 44, 27, 48]) + [[19, 80, 30, 24], [50, 82, 34, 50], [81, 80, 30, 76]].map(([x, y, w, X], i) => q_(im('tambor'), 'h-tb', [x, y, w, 20], [X, 78, 17, 28 + i % 2 * 3])).join('')); const T = $$('.h-tb', E), G_ = $$('.gt_', E), son = i => { nota([150, 210, 290][i], [80, 120, 170][i], .28, 0, 'triangle', .42); nota(1200, 300, .04, 0, 'triangle', .08); T[i].classList.remove('h-son'); void T[i].offsetWidth; T[i].classList.add('h-son'); brinca(G_[i]); };
  await di('hoytoco'); await sigo(v); di('repite'); await espera(1900); await sigo(v); let falla = window.FALLA;
  for (const t of TOQUES) for (let bien = 0; !bien;) { for (const i of t) { son(i); await espera(430); await sigo(v); } await espera(150); bien = 1;
    for (const i of t) { const f = falla; falla = 0; const e = await new Promise(ok => { const j = f ? (i + 1) % 3 : i; window.RESP = () => T[j]; ayuda(() => T[i], null, 3500); T.forEach((x, k) => { x.classList.add('h-toc'); x.onpointerdown = w => { if (v !== VIDA) return; w.preventDefault(); ac(); quitaMano(); window.RESP = null; T.forEach(y => { y.onpointerdown = null; }); son(k); ok(k); }; }); }); await sigo(v); if (e !== i) { bien = 0; await espera(300); fx('casi'); await di('asi'); await sigo(v); break; } await espera(170); } if (bien) { await espera(260); fx('bien'); G_.forEach(brinca); await espera(520); await sigo(v); } }
  T.forEach(t => t.classList.remove('h-toc')); lluvia(); fx('fiesta'); await di('suenan'); await sigo(v); await di('recuerdan'); await sigo(v);
  lienzo('h-lib', 'vaina8', ano('1854') + gente_('rosa', [34, 101, 88, 54], [42, 103, 42, 74], 'h-pie') + solo_('tomas', [76, 101, 74, 46], [66, 103, 36, 64], 'h-pie')); await di('ley'); await sigo(v); await di('lucharon'); await espera(500); await sigo(v);
}

clase_('cacao', {
  nombre: 'La hacienda de cacao', musica: 'calor', dib: ['mazorca', 'mazorca-a', 'granos', 'granos-s', 'sol', 'nube', 'rosa', 'rosa-b', 'rosa-s', 'tomas', 'casona', 'moneda', 'tambor'],
  frases: {
    esto: ['yuli', 'Esto es una mazorca de cacao.'], abrela: ['yuli', 'Ábrela con el dedo.'], chocolate: ['buche', '¡Chocolate!'], todaviano: ['yuli', 'Todavía no, Buche. Falta mucho trabajo.'], pepas: ['yuli', 'Sácale las pepas.'], pedian: ['yuli', 'Hace trescientos años lo pedían desde México y España.'],
    alsol: ['rosa', 'El grano se pone al sol.'], tapalo: ['yuli', '¡Viene la lluvia! Tápalo con la lona.'], destapa: ['yuli', 'Ya pasó. Destápalo.'], dias: ['rosa', 'Y así, todos los días, de sol a sol.'], huele: ['buche', 'Mmm… Ahora sí huele a chocolate.'],
    trabaja: ['yuli', 'Rosa hizo todo el trabajo.'], pagale: ['yuli', 'Págale. Dale sus monedas.'], epa: ['buche', '¡Epa! ¿Para dónde va esa moneda?'], otrocobra: ['rosa', 'Trabajo yo. Cobra el dueño.'], nopagaban: ['yuli', 'A ella no le pagaban, ni la dejaban irse.'], fuerza: ['yuli', 'A su gente la trajeron de África a la fuerza.'], esclavitud: ['yuli', 'Eso se llama esclavitud.'], nojusto: ['rosa', 'Ninguna persona es dueña de otra.'],
    hoytoco: ['rosa', 'Hoy es San Juan. Hoy los tambores son nuestros.'], repite: ['yuli', 'Escucha, y toca igual.'], asi: ['rosa', 'Casi. Escucha otra vez.'], suenan: ['yuli', 'Esos tambores todavía suenan cada veinticuatro de junio.'], recuerdan: ['yuli', 'Así recuerdan a sus abuelos.'], ley: ['yuli', 'En 1854, una ley acabó con la esclavitud en Venezuela.'], lucharon: ['rosa', 'Y antes lo peleamos muchos, muchos años.'], fin_: ['yuli', '¿Y cómo llegaba ese cacao hasta el mar?']
  },
  partes: [abre, secar, cobra, sanjuan],
  fin: { h: 'La hacienda<br>de cacao', r: 'Siglo XVIII', g: ['tomas', 'rosa', 'buche-n'], k: 'fin_', color: 'vaina8', otra: 'Otra vez' },
  profe: ['Cómo se trabajaba el cacao, qué fue la esclavitud y por qué los tambores de San Juan son memoria.', 'La parte de las monedas es seria a propósito: conviene acompañarla.', '¿Qué trabajo haces tú que nadie ve? ¿Por qué no era justo? Rosa y Tomás son personajes inventados; lo que cuentan le pasó a muchísima gente.']
});
})();
