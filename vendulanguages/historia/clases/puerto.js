/* ── HISTORIA 5 · EL PUERTO Y EL CAMINO ── siglo XVIII. De la hacienda al mar, a lomo de mula.
   Los datos: las recuas de mulas bajaban el cacao de Caracas a La Guaira por el Camino de los Españoles. Salían cacao, añil y cueros; entraban harina, aceite y telas. La Compañía Guipuzcoana tuvo el negocio para ella sola desde 1728 hasta 1785;
   en 1749 Juan Francisco de León llevó a mucha gente hasta Caracas a reclamar. */
(() => {
Object.assign(FONDO, { mula8: ['#F9C846', '#17151F'], monte8: ['#9BDCF2', '#17151F'], muelle8: ['#3AB7E0', '#17151F'], venta8: ['#B5305A', '#fff'] });

/* 1 · la carga pareja: la mula se ladea si un lado pesa más */
async function carga(v) {
  lienzo('h-cga', 'mula8', q_(`<div class="h-bal"><i></i><div class="h-ces" data-l="0"></div><div class="h-ces" data-l="1"></div></div>${im('mula')}`, 'h-mul', [50, 43, 94, 60], [46, 42, 50, 88]) + gente_('arriero', [18, 101, 38, 22], [88, 103, 22, 40], 'h-pie') + '<div class="h-sue"></div>'); const M = $('.h-mul', E), C = $$('.h-ces', E), F = $('.h-sue', E); let falla = window.FALLA;
  [3, 2, 2, 1].forEach(p => { const s = cosa('saco'); s.style.setProperty('--t', [0, .66, .84, 1][p]); s.p = p; F.append(s); }); const S = $$('.cz', F), lado = s => s.parentNode === F ? -1 : +s.parentNode.dataset.l, peso = l => S.reduce((a, s) => a + (lado(s) === l ? s.p : 0), 0), pon = () => M.style.setProperty('--g', Math.max(-3, Math.min(3, peso(1) - peso(0))) * 4.5 + 'deg'); pon();
  const plan = () => { if (falla) { const i = S.findIndex(s => lado(s) < 0); return [S[i], C[i < 2 ? 0 : 1]]; } const g = lado(S[0]) < 0 ? 0 : lado(S[0]), T = [g, 1 - g, 1 - g, g], i = S.findIndex((s, k) => lado(s) !== T[k]); return i < 0 ? null : [S[i], C[T[i]]]; };
  await di('meta'); await sigo(v); di('reparte');
  await new Promise(ok => { let oc = 0; const s = ms => { window.RESP = () => oc ? null : plan(); ayuda(() => plan()?.[0], () => plan()?.[1], ms); }; s(1500);
    S.forEach(e => arrastra(e, { metas: () => C.filter(c => c !== e.parentNode), puede: () => !oc && v === VIDA, suelta: async (m, d) => { oc = 1; window.RESP = null; quitaMano(); m.append(e); await vuela(e, d, 220, 0); if (v !== VIDA) return; fx('caja'); pon(); await espera(260); if (S.some(x => lado(x) < 0)) { oc = 0; return s(5000); } if (peso(0) === peso(1)) return ok(); falla = 0; fx('casi'); await di('ladea'); if (v !== VIDA) return; oc = 0; s(3500); } })); });
  await sigo(v); fx('bien'); salta(M, 1.06); await di('pareja'); await espera(200); await sigo(v);
}

/* 2 · el camino por la montaña */
async function subida(v) {
  const A = ancho_(), PU = A ? [[6, 90], [26, 84], [12, 68], [34, 60], [20, 44], [44, 36], [54, 30], [66, 44], [82, 56], [70, 70], [90, 80]] : [[12, 90], [84, 84], [16, 73], [84, 63], [22, 52], [78, 42], [50, 33], [20, 26], [70, 19]], pts = PU.map(p => p.join()).join(' '), cima = A ? .6 : .75;
  lienzo('h-mon', 'monte8', `<div class="h-sea"></div><svg class="h-via h-tie_" viewBox="0 0 100 100" preserveAspectRatio="none"><path class="m" d="${A ? 'M-2 102L-2 74C14 56 30 18 53 20C72 22 82 46 96 62L70 102Z' : 'M-5 102L-5 52C12 34 30 29 50 29C70 29 88 36 105 54L105 102Z'}"/><polyline points="${pts}" class="a"/><polyline points="${pts}" class="b"/></svg>` + solo_('casona', A ? [0, 0, 1, 1] : [84, 93, 30, 17], [8, 76, 14, 24], 'h-hac') + solo_('barco', [32, 15, 30, 17], [92, 62, 20, 36], 'h-flota') + `<div class="h-nie"><i></i><i></i><i></i></div>` + q_(im('mula'), 'h-mov', [0, 0, 24, 15], [0, 0, 13, 24])); const B = $('.h-mov', E), N_ = $('.h-nie', E); await di('montana'); await sigo(v); di('derecho');
  const PA = [.3, cima]; await camino(v, E, B, PU, { paso: (f, d) => { N_.style.setProperty('--o', Math.max(0, 1 - Math.abs(f - cima) / .22)); if ((f * 30 | 0) !== (d * 30 | 0)) { nota(520, 420, .035, 0, 'square', .05); nota(420, 340, .035, .09, 'square', .04); } const k = PA.findIndex(x => d < x && f >= x); if (k < 0) return; return (async () => { await di(k ? 'severelmar' : 'zigzag'); if (v === VIDA) ayuda(() => B, null, 2500); return PA[k] + .002; })(); } });
  fx('fiesta'); salta(B, 1.2); await di('camino'); await espera(300); await sigo(v);
}

/* 3 · lo que sale y lo que llega */
const MERCA = [['saco', 1], ['telas', 0], ['anil', 1], ['botija', 0], ['cueros', 1], ['barril', 0]];
async function muelle(v) {
  lienzo('h-mue', 'muelle8', '<div class="h-sea"></div>' + q_(im('barco') + '<div class="h-bod"></div>', 'h-bar_', [40, 27, 76, 44], [28, 40, 42, 74], 'data-l="1"') + q_(im('casona') + '<div class="h-bod"></div>', 'h-alm', [70, 62, 62, 34], [74, 50, 38, 62], 'data-l="0"') + gente_('arriero', [19, 76, 38, 22], [90, 103, 22, 38], 'h-pie') + q_('', 'h-cua', [60, 89, 30, 18], [50, 84, 18, 30])); const B = $('.h-bar_', E), A = $('.h-alm', E), K = $('.h-cua', E); await di('guaira'); await sigo(v); await di('barcoqui'); await sigo(v);
  for (const [n, sale] of MERCA) { const c = plato_(n); K.append(c); entra_(c); await di('m_' + n); await sigo(v); if (n === 'saco') di('dondeva'); const si = sale ? B : A; await ponle(v, [c], { ms: n === 'saco' ? 1600 : 3500, metas: () => [B, A], si: (_e, m) => m === si, mete: (m, e) => $('.h-bod', m).append(e), mal: () => di(sale ? 'sesale' : 'sequeda') }); await espera(180); await sigo(v); }
  fx('suelta'); mueve(B, [{}, { transform: 'translateX(-130cqw)' }], { duration: 1500, easing: 'ease-in', fill: 'forwards' }); await di('unos'); await espera(200); await sigo(v);
}

/* 4 · un solo comprador, y luego varios */
async function precio(v) {
  lienzo('h-pre', 'venta8', `<div class="h-tie2">${[1, 3, 5].map((n, i) => `<button class="h-vent" data-i="${i}"><span class="h-mos">${im('moneda').repeat(n)}</span><u></u><u></u></button>`).join('')}</div>` + gente_('arriero', [24, 101, 52, 31], [16, 103, 26, 48], 'h-pie') + '<div class="h-sac"></div><div class="h-bol"></div>'); const V = $$('.h-vent', E), F = $('.h-sac', E), K = $('.h-bol', E); for (let i = 0; i < 3; i++) F.append(nodo('', 'h-hue')); $$('.h-hue', F).forEach(h => h.append(cosa('saco'))); const vende = async (V2, ms) => { const [s, w] = await ponle(v, $$('.h-hue .cz', F).slice(0, 1), { ms, metas: () => V2, mete: (m, e) => m.append(e) }); await fuera(s, { opacity: 0, scale: .4 }, 260); s.remove(); const M = $$('.h-mos img', w); for (const m of M) { const c = m.cloneNode(); m.replaceWith(Object.assign(document.createElement('s'))); K.append(c); fx('moneda'); mueve(c, [{ translate: '0 -60px', opacity: 0 }, { translate: 0, opacity: 1 }], { duration: 240 }); await espera(130); } await sigo(v); return w; };
  await di('vendelo'); await sigo(v); V[1].classList.add('h-ab'); $('.h-mos', V[1]).innerHTML = im('moneda'); fx('suelta'); await vende([V[1]], 1300); await di('unasola'); await sigo(v); await di('compania'); await sigo(v); $('.h-mos', V[1]).innerHTML = im('moneda').repeat(3); V[1].classList.remove('h-ab'); await di('reclamar'); await sigo(v); di('abreventanas');
  for (let i = 0; i < 3; i++) { const C = V.filter(x => !x.classList.contains('h-ab')), w = await toca(v, C, { ms: i ? 3500 : 1500 }); w.classList.add('h-ab'); fx('suelta'); } await di('escoge'); await sigo(v); const w = await vende(V, 1800); fx('fiesta'); brinca($('[data-q=arriero]', E)); await di(w.dataset.i === '2' ? 'mejor' : 'tuescoges'); await sigo(v); await di('cerro'); await espera(300); await sigo(v);
}

clase_('puerto', {
  nombre: 'El puerto y el camino', musica: 'playa', dib: ['mula', 'saco', 'arriero', 'arriero-b', 'casona', 'barco', 'telas', 'anil', 'botija', 'cueros', 'barril', 'moneda'],
  frases: {
    meta: ['arriero', 'Este cacao va para La Guaira.'], reparte: ['yuli', 'Reparte los sacos: que los dos lados pesen igual.'], ladea: ['arriero', 'Se ladea. Cambia un saco de lado.'], pareja: ['arriero', 'Quedó parejita. Así no se cansa.'],
    montana: ['yuli', 'Entre Caracas y el mar hay una montaña enorme.'], derecho: ['yuli', 'Lleva la mula por el camino.'], zigzag: ['arriero', 'Derecho es muy empinado. Por eso va en zigzag.'], severelmar: ['arriero', '¡Mira, el mar!'], camino: ['yuli', 'Es el Camino de los Españoles. Se hacía a pie y en mula.'],
    guaira: ['yuli', 'La Guaira: la puerta por donde todo entra y sale.'], barcoqui: ['yuli', 'Lo de aquí va al barco. Lo de España se queda en la casa.'], m_saco: ['arriero', 'Cacao, de aquí mismo.'], dondeva: ['yuli', '¿Dónde va?'], m_telas: ['arriero', 'Telas, de España.'], m_anil: ['arriero', 'Añil, de aquí. Sirve para teñir de azul.'], m_botija: ['arriero', 'Aceite de oliva, de España.'], m_cueros: ['arriero', 'Cueros, de los llanos.'], m_barril: ['arriero', 'Harina de trigo, de España.'], sesale: ['arriero', 'Eso es de aquí. Se va en el barco.'], sequeda: ['arriero', 'Eso viene de España. Se queda en la casa.'], unos: ['yuli', 'Unas cosas se iban y otras llegaban. Así vivía el puerto.'],
    vendelo: ['yuli', 'Ahora vende un saco. Llévalo a la ventana.'], unasola: ['arriero', '¿Una sola moneda?'], compania: ['yuli', 'Una sola compañía podía comprar. Y ella ponía el precio.'], reclamar: ['yuli', 'Mucha gente caminó hasta Caracas a reclamar.'], abreventanas: ['yuli', '¿Y si compraran varios? Abre las ventanas.'], escoge: ['yuli', 'Tú escoges a quién venderle.'], mejor: ['arriero', '¡Cinco! Ahora sí escojo yo.'], tuescoges: ['arriero', 'Bueno, por lo menos ahora escojo yo.'], cerro: ['yuli', 'Con el tiempo, aquella compañía cerró.'], fin_: ['yuli', 'Por ese mismo puerto entraron también ideas.']
  },
  partes: [carga, subida, muelle, precio],
  fin: { h: 'El puerto<br>y el camino', r: 'Siglo XVIII', g: ['arriero', 'mula', 'buche-n'], k: 'fin_', color: 'muelle8', otra: 'Otra vez' },
  profe: ['Por qué La Guaira fue tan importante: por ahí entraba y salía casi todo. Y qué pasa cuando hay un solo comprador.', 'Nada.', '¿Qué cosas de tu casa vinieron de lejos? ¿Por dónde entraron? La compañía era la Guipuzcoana (1728–1785), y la gran protesta fue en 1749, con Juan Francisco de León. Los precios en monedas son un ejemplo para entender la idea.']
});
})();
