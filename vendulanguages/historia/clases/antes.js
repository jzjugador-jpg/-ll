/* ── HISTORIA 1 · ANTES DE LOS BARCOS ── un desayuno que viaja seiscientos años hacia atrás.
   Los datos: el mango llegó a finales de 1700, el café en 1700 y las vacas y gallinas en 1500, todo en barco. «Arepa» viene del cumanagoto; «canoa» y «hamaca», del taíno; «iguana», del arahuaco de las islas.
   El casabe es patrimonio de la humanidad (UNESCO, 2024). Casas: palafito warao, shabono yanomami y casa wayuu de madera de cardón. */
Object.assign(FONDO, { dia: ['#8FD8FF', '#17151F'], barro: ['#D9481C', '#fff'], maiz: ['#FFC32B', '#17151F'], fogon: ['#3A1D5C', '#fff'], selva_: ['#0B7A55', '#fff'], onoto: ['#F0452B', '#fff'] });
const COMIDA = ['arepa', 'queso', 'aguacate', 'cafe', 'pescado', 'huevo', 'pina', 'mango'], DEAQUI = ['arepa', 'pescado', 'aguacate', 'pina'], cosa = (n, c = '') => nodo(im(n), 'cz ' + c), plato_ = (n, c = '') => { const d = cosa(n, c); d.dataset.n = n; return d; };
/* frota con el dedo: avisa cuánto se ha movido */
function frota(z, { va, puede = () => true }) { let a = null; tira(z, { puede: () => { a = null; return puede(); }, va: (x, y) => { if (a) va(Math.hypot(x - a.x, y - a.y), x, y); a = { x, y }; }, fin: (toque, x, y) => { if (toque) va(90, x, y); } }); }
/* el barco entra por la izquierda, recoge y se va como vino: de espaldas, porque el tiempo va al revés */
const llega = B => mueve(B, [{ transform: 'translateX(calc(-100% - 50vw))' }, { transform: 'none' }], { duration: 1100, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }), zarpa = B => mueve(B, [{ transform: 'none' }, { transform: 'translateX(calc(-100% - 50vw))' }], { duration: 1100, easing: 'cubic-bezier(.6,0,.8,.4)', fill: 'forwards' });
async function embarca(B, L) { await Promise.all(L.map(async (m, i) => { await espera(i * 220); const r = caja_(m), h = nodo('', 'cz vu'), b = caja_(B); h.innerHTML = m.innerHTML; h.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`; VUELO.append(h); m.style.visibility = 'hidden'; fx('suelta'); const x = b.x + b.w * (.42 + i * .2) - r.x - r.w / 2, y = b.y + b.h * .62 - r.y - r.h / 2; await mueve(h, [{ transform: 'none' }, { transform: `translate(${x / 2}px,${y / 2 - 70}px) scale(.8)` }, { transform: `translate(${x}px,${y}px) scale(.4)` }], { duration: 620, easing: 'ease-in-out' }); h.remove(); const k = nodo(im(m.dataset.n), 'car_g'); k.style.left = 34 + i * 22 + '%'; B.append(k); })); }

/* 1 · el sol hacia atrás */
const PARADAS = [[240, ['mango'], 'sinmango'], [300, ['cafe'], 'sincafe'], [500, ['queso', 'huevo'], 'sinqueso'], [600, [], null]];
async function atras(v) {
  escena('tie', 'dia', `<div class="nox"></div><div class="cielo"><i class="arco"></i><div class="so">${im('sol')}</div></div><div class="num"><b>Hoy</b><small></small></div><div class="marea"><div class="barc">${im('barco')}</div><div class="gte" data-q="buche">${im('buche-n', 'k')}${im('buche', 'b')}</div></div><div class="mesa_"></div>`);
  const T = $('.mesa_', E), N = $('.num b', E), A = $('.num small', E), B = $('.barc', E), Z = $('.cielo', E), SO = $('.so', E), NX = $('.nox', E); COMIDA.forEach(n => T.append(plato_(n))); let p = 1, antes = 0;
  const pon = () => { SO.style.setProperty('--p', p); const n = Math.sin(Math.PI * p) ** 1.5 * .82; NX.style.opacity = n; $('#clase').classList.toggle('noc', n > .4); }; pon();
  await di('hoy'); await sigo(v); di('atras');
  for (const [anos, se, k] of PARADAS) {
    await new Promise(ok => {
      let fin = 0, ult = 0; const pinta_ = () => { pon(); const n = Math.round((antes + (anos - antes) * (1 - p)) / 10) * 10; N.textContent = n || 'Hoy'; A.textContent = n ? 'años atrás' : ''; if (Math.abs(n - ult) >= 20) { ult = n; nota(700 - n * .7, 690 - n * .7, .05, 0, 'triangle', .07); } }, acaba = async () => { fin = 1; quitaMano(); window.RESP = null; const q = p; for (let i = 1; i <= 10; i++) { p = q * (1 - i / 10); pinta_(); await espera(16); } ok(); };
      tira(Z, { puede: () => !fin && v === VIDA, va: x => { if (fin) return; const r = caja_(Z); p = Math.min(p, Math.max(0, Math.min(1, (x - r.x - r.w * .1) / (r.w * .8)))); pinta_(); if (p < .1) acaba(); }, fin: async toque => { if (toque && !fin) { fin = 1; for (let i = 0; i < 40 && p > .1; i++) { p -= .05; pinta_(); await espera(18); } acaba(); } } });
      const izq = () => punto(Z, .1, .6); window.RESP = () => ({ ruta: [punto(SO, .5, .5), izq()] }); ayuda(() => SO, izq, antes ? 2500 : 1200);
    }); await sigo(v); N.textContent = anos; salta(N, 1.1); antes = anos;
    if (se.length) { await llega(B); await sigo(v); await embarca(B, se.map(n => $(`[data-n=${n}]`, T))); await sigo(v); if (anos === 240) { await di('ymimango'); await sigo(v); } await Promise.all([zarpa(B), espera(250).then(() => di(k))]); await sigo(v); $$('.car_g', B).forEach(x => x.remove()); p = 1; mueve(SO, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); pon(); if (anos === 240) di('mas'); }
  }
  await di('sindesayuno'); await sigo(v); $$('.cz', T).forEach(m => DEAQUI.includes(m.dataset.n) || m.remove()); T.classList.add('cuatro'); fx('caja'); const L = DEAQUI.map(n => $(`[data-n=${n}]`, T)); L.forEach((m, i) => mueve(m, [{ transform: 'scale(.6)' }, { transform: 'scale(1.1)' }, { transform: 'none' }], { duration: 360, delay: i * 90 })); await di('loquequeda'); await espera(300); await sigo(v);
  escena('pue_', 'dia', `<div class="num"><b>600</b><small>años atrás</small></div><div class="isla">${im('pueblo')}</div>`); fx('bien'); await di('vivia'); await espera(500); await sigo(v);
}

/* 2 · la yuca: se ralla y el sebucán la exprime */
async function jugo(v) {
  escena('ral', 'barro', `<div class="abu" data-q="abuela">${im('abuela', 'k')}${im('abuela-b', 'b')}</div><div class="tab_r"><div class="ra">${im('rallo')}</div><div class="yu">${im('yuca')}</div></div><div class="mon">${im('masa')}</div>`);
  await di('visita'); await sigo(v); await di('espan'); await sigo(v); await di('dano'); await sigo(v); di('ralla'); const Z = $('.tab_r', E), Y = $('.yu', E), MO = $('.mon', E), meta = 1100; let d = 0, rui = 0;
  await new Promise(ok => { frota(Z, { puede: () => d < meta && v === VIDA, va: (m, x, y) => { if (d >= meta) return; d += Math.min(m, 90); rui += m; const r = caja_(Z), q = Math.max(.2, Math.min(.8, (y - r.y) / r.h)); Y.style.setProperty('--y', q); Y.style.setProperty('--k', 1 - d / meta * .62); MO.style.setProperty('--k', d / meta); if (rui > 60) { rui = 0; nota(160 + Math.random() * 60, 120, .07, 0, 'sawtooth', .035); } if (d >= meta) { window.RESP = null; quitaMano(); ok(); } } }); let s = 0; window.RESP = () => { s = !s; return { ruta: [punto(Z, .5, s ? .25 : .75), punto(Z, .5, s ? .75 : .25)] }; }; ayuda(() => punto(Z, .5, .25), () => punto(Z, .5, .75), 1800); }); await sigo(v); fx('bien'); await mueve(Y, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }); await espera(300); await sigo(v);
  escena('seb', 'barro', `<div class="abu" data-q="abuela">${im('abuela', 'k')}${im('abuela-b', 'b')}</div><div class="cue_"><div class="se">${im('sebucan')}</div><i class="cho"></i><div class="asi"></div></div><div class="oll">${im('olla')}</div>`); await di('sebucan'); await sigo(v); di('jala');
  const C = $('.cue_', E), SE = $('.se', E), H = $('.asi', E), CH = $('.cho', E); let t = 0, seco_ = 0; const pon = () => { C.style.setProperty('--t', t); C.style.setProperty('--s', seco_); CH.style.opacity = t > .15 && seco_ < 3 ? 1 : 0; }; pon();
  for (let n = 0; n < 3; n++) {
    await new Promise(ok => {
      let fin = 0, y0 = null, ult = 0; const suelta = async () => { fin = 1; window.RESP = null; quitaMano(); fx('traga'); await espera(420); CH.style.opacity = 0; for (let i = 0; i < 8; i++) { t *= .6; C.style.setProperty('--t', t); await espera(20); } t = 0; seco_++; pon(); ok(); };
      tira(H, { puede: () => { y0 = null; return !fin && v === VIDA; }, va: (_x, y) => { if (fin) return; y0 ??= y; t = Math.max(0, Math.min(1, (y - y0) / (caja_(C).h * .17))); pon(); if (t - ult > .15) { ult = t; nota(220 + t * 160, 210 + t * 150, .09, 0, 'triangle', .08); } if (t >= 1) suelta(); }, fin: async toque => { if (fin) return; if (toque) { for (; t < 1;) { t = Math.min(1, t + .08); pon(); await espera(16); } suelta(); } else { t = 0; pon(); } } });
      const ab = () => { const r = caja_(H), c = caja_(C); return { px: r.x + r.w / 2, py: r.y + r.h / 2 + c.h * .25 }; }; window.RESP = () => ({ ruta: [punto(H, .5, .5), ab()] }); ayuda(() => H, ab, n ? 3500 : 1500);
    }); await sigo(v); if (n === 0) di('aprieta');
  } fx('bien'); await di('niunagota'); await espera(300); await sigo(v);
}

/* 3 · el budare: se riega hasta la orilla y se voltea */
async function torta_(v) {
  escena('tor', 'fogon', `<div class="abu" data-q="abuela">${im('abuela', 'k')}${im('abuela-b', 'b')}</div><div class="bud">${im('budare')}<div class="mas_r">${im('masa', 'cru')}${im('casabe', 'coc')}</div></div>`); const Z = $('.bud', E), M = $('.mas_r', E), K = 48, R = Array(K).fill(.34); M.style.setProperty('--m', `url(${ruta_('masa')})`);
  const pon = () => { M.style.clipPath = `polygon(${R.map((r, i) => { const a = i / K * Math.PI * 2; return `${(50 + 50 * r * Math.cos(a)).toFixed(1)}% ${(50 + 50 * r * Math.sin(a)).toFixed(1)}%`; }).join(',')})`; }; pon(); await di('budare'); await sigo(v); di('riega');
  await new Promise(ok => { let fin = 0, son = 0; const flojo = () => R.indexOf(Math.min(...R));
    frota(Z, { puede: () => !fin && v === VIDA, va: (_m, x, y) => { if (fin) return; const c = caja_(M), dx = x - c.x - c.w / 2, dy = y - c.y - c.h / 2, a = (Math.atan2(dy, dx) / Math.PI / 2 * K + K) % K, r = Math.min(1, Math.hypot(dx, dy) / (c.w / 2) + .1); let cre = 0; for (let i = 0; i < K; i++) { let g = Math.abs(i - a); g = Math.min(g, K - g); const q = r - g * g * .004; if (q > R[i]) { cre += q - R[i]; R[i] = q; } } pon(); son += cre; if (son > .5) { son = 0; nota(300 + Math.random() * 120, 260, .06, 0, 'sine', .1); } if (Math.min(...R) > .86) { fin = 1; window.RESP = null; quitaMano(); R.fill(1.03); pon(); ok(); } } });
    const orilla = () => { const a = flojo() / K * Math.PI * 2, c = caja_(M); return { px: c.x + c.w / 2 + Math.cos(a) * c.w * .47, py: c.y + c.h / 2 + Math.sin(a) * c.h * .47 }; }; window.RESP = () => ({ ruta: [punto(M, .5, .5), orilla()] }); ayuda(() => punto(M, .5, .5), orilla, 1800); }); await sigo(v); fx('caja'); await espera(350); di('voltea');
  await new Promise(ok => { const B = Z; window.RESP = B; ayuda(() => B, null, 1500); let ya = 0; B.onpointerdown = null; B.onclick = async () => { if (ya || v !== VIDA) return; ya = 1; window.RESP = null; quitaMano(); fx('agarra'); await mueve(M, [{ transform: 'none' }, { transform: 'scale(1.12) scaleX(0)' }], { duration: 240, easing: 'ease-in' }); M.classList.add('hecho'); await mueve(M, [{ transform: 'scale(1.12) scaleX(0)' }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }); fx('fiesta'); B.onclick = null; ok(); }; }); await sigo(v); await di('crujiente'); await sigo(v); await di('todavia'); await espera(300); await sigo(v);
}

/* 4 · la casa dice dónde se vive */
const CASAS = [['palafito', 'rio', 'Warao'], ['shabono', 'selva', 'Yanomami'], ['guajira', 'seco', 'Wayuu']];
async function casas(v) {
  const orden = mezcla(['rio', 'selva', 'seco']); escena('cas', 'maiz', `<div class="lug">${orden.map(l => `<div class="sit" data-l="${l}">${im(l, 'lo')}<div class="ho_"></div><b class="nom"></b></div>`).join('')}</div><div class="toca_"></div>`); const P = $('.toca_', E); await di('muchos'); await sigo(v); let uno = 1;
  for (const [c, l, n] of mezcla(CASAS)) {
    const h = cosa(c, 'casa'); P.replaceChildren(h); mueve(h, [{ transform: 'translateY(80px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,1.2,.4,1)' }); if (uno) { await di('lacasadice'); await sigo(v); uno = 0; } di('p_' + c); const S_ = $$('.sit', E), buena = S_.find(s => s.dataset.l === l), mala = S_.find(s => s !== buena && !s.dataset.ya); let falla = window.FALLA && mala;
    await new Promise(ok => { let oc = 0; const sig = () => { window.RESP = () => [h, falla ? mala : buena]; ayuda(() => h, () => buena, 9000); }; sig();
      arrastra(h, { metas: () => [buena, ...S_.filter(s => s !== buena && !s.dataset.ya)], puede: () => !oc && v === VIDA, suelta: async (s, d, toque) => {
        oc = 1; window.RESP = null; quitaMano(); if (toque) { fx('toque'); mueve(h, [{ scale: 1 }, { scale: 1.1 }, { scale: 1 }], { duration: 260 }); await di('p_' + c); if (v !== VIDA) return; oc = 0; return sig(); }
        $('.ho_', s).append(h); await vuela(h, d, 240, 0); if (v !== VIDA) return; if (s === buena) { s.dataset.ya = 1; h.onpointerdown = null; h.classList.remove('asa'); fx('caja'); salta(s, 1.05); return ok(); }
        fx('casi'); falla = 0; await di('no_' + c); if (v !== VIDA) return; await lleva(h, P, 380, 30); oc = 0; sig(); } }); }); await sigo(v); const b = $('.nom', buena); b.textContent = n; salta(b, 1.3); await di('si_' + c); await espera(200); await sigo(v);
  } await di('siguen'); await sigo(v); $$('.sit', E).forEach((s, i) => setTimeout(() => salta(s, 1.05), i * 120)); await di('yakera'); await espera(400); await sigo(v);
}

/* 5 · el cuento al que le faltan palabras */
const CUENTO = [['Me monté en la', 'canoa'], ['Me dormí en la', 'hamaca'], ['Me comí una', 'arepa'], ['Me despertó una', 'iguana']];
async function palabras(v) {
  escena('pal', 'onoto', `<div class="fra"></div><div class="esce"><div class="gte" data-q="buche">${im('buche-n', 'k')}${im('buche', 'b')}</div><div class="hueco_"></div></div><div class="fich">${mezcla(CUENTO.map(c => c[1])).map(w => `<div class="sl" data-w="${w}"></div>`).join('')}</div>`); const F = $('.fra', E), H = $('.hueco_', E); $$('.sl', E).forEach(s => s.append(plato_(s.dataset.w))); await di('dejaron'); await sigo(v); di('ponla'); let uno = 1;
  for (const [t, w] of CUENTO) {
    F.innerHTML = `${t} <u>&nbsp;</u>`; mueve(F, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 260 }); H.replaceChildren(); if (uno) { await espera(2600); uno = 0; } await sigo(v); await voz('buche', t + '…'); await sigo(v);
    await new Promise(ok => { let oc = 0; const bu_ = () => $(`.sl .cz[data-n=${w}]`, E), ma = window.FALLA && $$('.sl .cz', E).find(c => c.dataset.n !== w); let f = ma; const sig = () => { window.RESP = () => [f || bu_(), H]; ayuda(bu_, () => H, 8000); }; sig();
      $$('.sl .cz', E).forEach(c => arrastra(c, { metas: () => [H], puede: () => !oc && v === VIDA, suelta: async (_m, d) => {
        oc = 1; window.RESP = null; quitaMano(); const casa = c.parentNode; H.append(c); const U = $('u', F); U.textContent = c.dataset.n; U.className = 'lle'; await vuela(c, d, 220, 0); if (v !== VIDA) return;
        if (c.dataset.n === w) { c.onpointerdown = null; c.classList.remove('asa'); fx('bien'); salta(c, 1.15); await voz('buche', `${t} ${w}.`); return ok(); }
        fx('casi'); salta(c, 1.1); await voz('buche', `¿${t} ${c.dataset.n}?`); if (v !== VIDA) return; f = 0; U.textContent = '\u00a0'; U.className = ''; await lleva(c, casa, 320, 30); oc = 0; sig(); } })); }); await sigo(v); await espera(250);
  }
  const G = nodo(im('iguana', 'k') + im('iguana-b', 'b'), 'gte'); G.dataset.q = 'iguana'; H.replaceChildren(G); await di('minombre'); await sigo(v); F.innerHTML = CUENTO.map(c => `<u class="lle">${c[1]}</u>`).join(' '); F.classList.add('todas'); $$('u', F).forEach((u, i) => mueve(u, [{ scale: .5, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 260, delay: i * 160, fill: 'both' })); await di('primero'); await sigo(v); await di('islas'); await espera(400); await sigo(v);
}

/* 6 · el desayuno de antes, y la arepa con queso */
async function desayuno(v) {
  escena('des', 'dia', `<div class="marea"><div class="barc">${im('barco')}</div><div class="gte" data-q="buche">${im('buche-n', 'k')}${im('buche', 'b')}</div></div><div class="pla4">${'<i></i>'.repeat(4)}</div><div class="mesa_"></div>`); const T = $('.mesa_', E), P = $('.pla4', E), B = $('.barc', E); mezcla(COMIDA).forEach(n => T.append(plato_(n))); await di('quiero'); await sigo(v); di('cuatro');
  await new Promise(ok => { let n = 0, oc = 0, f = window.FALLA; const C = () => $$('.mesa_ .cz:not([style*=hidden])', E), sig = () => { window.RESP = () => { const L = C(), x = L.find(c => DEAQUI.includes(c.dataset.n) !== !!f); return [x, P]; }; ayuda(() => C().find(c => DEAQUI.includes(c.dataset.n)), () => P, 9000); }; sig();
    C().forEach(c => arrastra(c, { metas: () => [P], puede: () => !oc && v === VIDA, suelta: async (_m, d) => {
      const h = $$('i', P).find(x => !x.firstChild); if (!h) return; oc = 1; window.RESP = null; quitaMano(); const r = document.createElement('i'); c.before(r); r.className = 'cz'; h.append(c); await vuela(c, d, 220, 0); if (v !== VIDA) return;
      if (DEAQUI.includes(c.dataset.n)) { c.onpointerdown = null; c.classList.remove('asa'); n++; sube(n * 2); salta(c, 1.15); if (n === 4) return ok(); oc = 0; return sig(); }
      fx('casi'); f = 0; r.remove(); await llega(B); if (v !== VIDA) return; await embarca(B, [c]); await Promise.all([zarpa(B), di('viene')]); if (v !== VIDA) return; c.remove(); $$('.car_g', B).forEach(x => x.remove()); oc = 0; sig(); } })); }); await sigo(v); fx('fiesta'); brinca($('.gte', E)); await di('rico'); await espera(200); await sigo(v);
  escena('mitad', 'maiz', `<div class="mita de_a"><b>De aquí</b></div><div class="mita de_b"><b>En barco</b></div><div class="ar_">${im('arepa')}</div><div class="qu_"></div>`); const q = plato_('queso'), AR = $('.ar_', E), Q = $('.qu_', E); Q.append(q); await di('volvamos'); await sigo(v); di('ponqueso');
  await new Promise(ok => { window.RESP = () => [q, AR]; ayuda(() => q, () => AR, 1800); arrastra(q, { metas: () => [AR], puede: () => v === VIDA, suelta: (_m, d) => { q.onpointerdown = null; window.RESP = null; quitaMano(); AR.append(q); vuela(q, d, 240, 0).then(ok); } }); }); await sigo(v); AR.innerHTML = im('arepa-q'); E.classList.add('unidos'); fx('caja'); salta(AR, 1.2); await espera(300); await di('mitades'); await sigo(v); fx('fiesta'); lluvia(); await di('cuenta_'); await espera(500); await sigo(v);
}

clase_('antes', {
  nombre: 'Antes de los barcos', musica: 'valle', dib: ['barco', 'pueblo', 'abuela', 'abuela-b', 'rallo', 'yuca', 'masa', 'sebucan', 'olla', 'budare', 'casabe', 'rio', 'selva', 'seco', 'palafito', 'shabono', 'guajira', 'canoa', 'hamaca', 'iguana', 'arepa-q'],
  frases: {
    hoy: ['yuli', 'Este es el desayuno de Buche. El de hoy.'], atras: ['yuli', 'Lleva el sol para atrás. Vamos a antes.'], mas: ['yuli', 'Sigue. Más atrás.'], ymimango: ['buche', '¡Epa! ¿Y mi mango?'],
    sinmango: ['yuli', 'El mango vino de Asia, en barco. Todavía no ha llegado.'], sincafe: ['yuli', 'El café también vino en barco.'], sinqueso: ['yuli', 'Aquí no había vacas ni gallinas. Adiós, queso. Adiós, huevo.'],
    sindesayuno: ['buche', '¡Me quedé sin desayuno!'], loquequeda: ['yuli', 'No. Mira todo lo que ya estaba aquí.'], vivia: ['yuli', 'Y aquí ya vivía muchísima gente.'],
    visita: ['abuela', 'Hoy viene visita. ¿Me ayudas con el casabe?'], espan: ['yuli', 'El casabe es un pan de yuca.'], dano: ['yuli', 'Esta yuca cruda hace daño. Hay que sacarle el jugo.'], ralla: ['yuli', 'Primero se ralla. Para arriba y para abajo.'],
    sebucan: ['yuli', 'Esto es un sebucán. Abraza la yuca y la exprime.'], jala: ['yuli', 'Jálalo para abajo.'], aprieta: ['yuli', 'Mientras más lo estiras, más aprieta.'], niunagota: ['abuela', 'Ya no le queda ni una gota.'],
    budare: ['yuli', 'Ahora va al budare, que está caliente.'], riega: ['yuli', 'Riégala con el dedo hasta la orilla.'], voltea: ['yuli', 'Dale un toque para voltearla.'], crujiente: ['abuela', 'Crujiente. Así dura semanas y no se daña.'], todavia: ['yuli', 'Todavía se hace así. Es patrimonio de la humanidad.'],
    muchos: ['yuli', 'Aquí no vivía un solo pueblo. Vivían muchos.'], lacasadice: ['yuli', 'La casa te dice dónde se vive. Llévala a su sitio.'], p_palafito: ['yuli', 'Esta tiene las patas largas.'], p_shabono: ['yuli', 'Esta es redonda, hecha con palos y hojas.'], p_guajira: ['yuli', 'Esta es de madera de cardón, el de las espinas.'],
    si_palafito: ['yuli', 'Los warao viven sobre el agua.'], si_shabono: ['yuli', 'Los yanomami viven en la selva, todos alrededor del patio.'], si_guajira: ['yuli', 'Los wayuu viven donde casi no llueve.'], no_palafito: ['yuli', '¿Y para qué las patas, si ahí no hay agua?'], no_shabono: ['yuli', 'Busca dónde hay muchos árboles.'], no_guajira: ['yuli', 'Busca dónde crece el cardón.'],
    siguen: ['yuli', 'Y siguen aquí. Hoy son más de cuarenta pueblos.'], yakera: ['yuli', 'Yakera. Así saludan los warao.'],
    dejaron: ['yuli', 'También nos dejaron palabras. A este cuento le faltan.'], ponla: ['yuli', 'Lleva la que falta.'], minombre: ['iguana', '¿Yo también? ¡Mi nombre es de aquí!'], primero: ['yuli', 'Canoa, hamaca, arepa, iguana. Ellos las dijeron primero.'], islas: ['yuli', 'Unas nacieron en esta costa. Otras, en las islas.'],
    quiero: ['buche', 'Quiero desayunar como hace seiscientos años.'], cuatro: ['yuli', 'Dale las cuatro cosas que ya estaban aquí.'], viene: ['yuli', 'Eso todavía viene en barco.'], rico: ['buche', '¡Qué rico se comía antes!'],
    volvamos: ['yuli', 'Ahora volvamos a hoy.'], ponqueso: ['yuli', 'Ponle queso a la arepa.'], mitades: ['yuli', 'La arepa ya estaba aquí. El queso llegó en barco.'], cuenta_: ['yuli', 'Tu desayuno cuenta la historia.'], fin_: ['yuli', '¿Y quién venía en esos barcos? Eso viene después.']
  },
  voces: () => CUENTO.flatMap(([t, w]) => [['buche', t + '…'], ['buche', `${t} ${w}.`], ...CUENTO.filter(c => c[1] !== w).map(c => ['buche', `¿${t} ${c[1]}?`])]),
  partes: [atras, jugo, torta_, casas, palabras, desayuno],
  fin: { h: 'Antes de<br>los barcos', r: `${im('arepa')}<em>+</em>${im('queso')}<em>=</em>${im('arepa-q')}`, g: ['abuela', 'buche-n', 'iguana'], k: 'fin_', color: 'maiz', otra: 'Otra vez' },
  profe: ['Qué había en Venezuela antes de 1498: su gente, su comida, sus casas y sus palabras. Y que esos pueblos siguen aquí.', 'Nada. Con la voz basta.', '¿Qué desayunaste hoy? ¿Qué ya estaba aquí y qué llegó en barco? Ojo: la yuca amarga cruda es venenosa; el casabe se hace con quien sabe.']
});
