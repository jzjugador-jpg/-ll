/* ── HISTORIA 3 · LOS QUE DEFENDIERON LA COSTA ── los nombres de los caciques siguen en los letreros.
   Los datos: Guaicaipuro, cacique de los teques, reunió a otros pueblos contra los españoles en la década de 1560. Las crónicas nombran con él a Naiguatá, Guaicamacuto, Chacao y Baruta. Casi todo lo que se sabe viene de un libro escrito siglo y medio después. */
(() => {
Object.assign(FONDO, { ruta8: ['#16A37B', '#17151F'], vara8: ['#FFB52E', '#17151F'], alba8: ['#FF7B54', '#17151F'], plaza8: ['#7C4DFF', '#fff'] });
const QUIEN = [['naiguata', 'Naiguatá'], ['macuto', 'Macuto'], ['chacao', 'Chacao'], ['baruta', 'Baruta']];

/* 1 · el autobús que dice sus nombres */
const VIA_ = { p: [[10, 92], [50, 92], [90, 92], [90, 70], [50, 70], [10, 70], [10, 48], [50, 48], [90, 48], [90, 27], [44, 27]], a: [[4, 84], [13, 84], [24, 82], [32, 74], [39, 74], [48, 78], [56, 84], [64, 84], [72, 80], [80, 75], [88, 75]] }, PARAN = [1, 4, 7, 10];
async function autobus(v) {
  const A = ancho_(), PU = VIA_[A ? 'a' : 'p'], pts = PU.map(p => p.join()).join(' ');
  lienzo('h-bus', 'ruta8', `<svg class="h-via" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts}" class="a"/><polyline points="${pts}" class="b"/></svg>` + PARAN.map((i, k) => { const [x, y] = PU[i]; return solo_(QUIEN[k][0], [x, y - 3, 27, 18], [x, y - 6, 24, 48], 'h-pie h-cac') + q_(`<b>${k === 1 ? '<s>Guaica</s>macuto' : QUIEN[k][1]}</b>`, 'h-et h-cac', [x + (k % 2 ? 24 : -28), y - 9, 0, 0], [x, 94, 0, 0]); }).join('') + q_(im('bus'), 'h-mov', [0, 0, 27, 16], [0, 0, 15, 27]));
  const C = $$('.h-cac', E), B = $('.h-mov', E); await di('sube'); await sigo(v); di('maneja');
  await camino(v, E, B, PU, { paso: (f, d) => { const k = PARAN.findIndex(i => d < i / 10 && f >= i / 10); if (k < 0) { if ((f * 40 | 0) !== (d * 40 | 0)) nota(120, 110, .05, 0, 'triangle', .12); return; } return (async () => {
    C[k * 2].classList.add('ver'); C[k * 2 + 1].classList.add('ver'); entra_(C[k * 2]); entra_(C[k * 2 + 1], { delay: 120 }); fx('caja'); if (k === 1) { await di('p_macuto'); if (v !== VIDA) return; C[3].classList.add('h-cor'); fx('bien'); await espera(600); } else await di('p_' + QUIEN[k][0]); if (k < 3 && v === VIDA) ayuda(() => B, null, 2500); return PARAN[k] / 10; })(); } });
  C.forEach((c, i) => i % 2 || brinca(c)); await di('dices'); await espera(300); await sigo(v);
}

/* 2 · una vara sola se dobla; juntas, no */
const DUREZA = [1, .5, .28, .14, .05];
async function varas(v) {
  lienzo('h-var', 'vara8', q_('<svg viewBox="0 0 100 100"></svg>', 'h-haz', [50, 30, 92, 53], [24, 50, 56, 96]) + gente_('guaica', [23, 66, 50, 29], [50, 38, 26, 50]) + '<div class="h-jun"></div><div class="h-esp">' + '</div>'); const H = $('.h-haz', E), SV = $('svg', H), J = $('.h-jun', E), F = $('.h-esp', E); let n = 1, b = 0;
  const pon = () => { SV.innerHTML = Array.from({ length: n }, (_x, i) => { const k = (i - (n - 1) / 2) * 6.5, t = b * DUREZA[n - 1] * 62, f = Math.abs(t) * .36; return `<path d="M${50 + k * .5} 98C${50 + k * .6} 66 ${50 + k + t * .25} 40 ${50 + k + t} ${9 + f}" stroke="${['#7A4A2C', '#8E5A33', '#6B3F25', '#9C6A3F', '#7A4A2C'][i]}"/>`; }).join('') + (n > 1 ? `<path class="ata" d="M${50 - n * 3.4} 66h${n * 6.8}"/>` : ''); }; pon();
  const dobla = ms => new Promise(ok => { let fin = 0, x0 = null, m = 0; const pt = () => punto(H, .5, .14), vuelve = async () => { while (Math.abs(b) > .02) { b *= .6; pon(); await espera(16); } b = 0; pon(); }, listo_ = async () => { fin = 1; window.RESP = null; quitaMano(); await espera(500); await vuelve(); ok(); }; window.RESP = () => ({ ruta: [pt(), punto(H, .95, .2)] }); ayuda(pt, () => punto(H, .9, .2), ms);
    tira(H, { puede: () => { x0 = null; return !fin && v === VIDA; }, va: x => { if (fin) return; x0 ??= x; b = Math.max(-1, Math.min(1, (x - x0) / (caja_(H).w * .4))); pon(); if (Math.abs(b) - m > .12) { m = Math.abs(b); nota(200 + n * 40, 180 + n * 40, .08, 0, 'triangle', .1); } if (Math.abs(b) >= .96) listo_(); }, fin: async tq => { if (fin) return; if (tq) { for (; b < .97;) { b += .08; pon(); await espera(18); } listo_(); } else vuelve(); } }); });
  await di('oro'); await sigo(v); await di('vivian'); await sigo(v); di('unavara'); await dobla(1500); await sigo(v); await di('sola'); await sigo(v); QUIEN.forEach(([q], i) => { const c = plato_(q); F.append(c); entra_(c, { delay: i * 100 }); }); di('llama');
  for (let i = 0; i < 4; i++) { await ponle(v, $$('.cz', F), { ms: i ? 4000 : 1500, metas: () => [H], mete: (_m, e) => J.append(e) }); n++; pon(); sube(n); salta(H, 1.05); }
  await di('otravez'); await sigo(v); await dobla(900); await sigo(v); fx('fiesta'); brinca($('[data-q=guaica]', E)); await di('juntos'); await sigo(v); await di('reunio'); await espera(300); await sigo(v);
}

/* 3 · el caracol que llega lejos: se mantiene apretado */
async function soplo(v) {
  lienzo('h-sop', 'alba8', '<div class="h-onda"></div>' + [['naiguata', 30, 27, 86, 42], ['chacao', 72, 43, 64, 52], ['macuto', 28, 59, 41, 62]].map(([q, x, y, X, Y]) => solo_('cerro', [x, y, 84, 50], [X, Y, 32, 60], 'h-cer') + solo_(q, [x, y - 13, 24, 15], [X, Y - 20, 13, 24], 'h-avi')).join('') + gente_('buche', [20, 101, 40, 24], [84, 103, 18, 34], 'h-pie') + q_(im('caracol'), 'h-car', [60, 86, 46, 27], [13, 80, 24, 42])); const C = $('.h-car', E), O = $('.h-onda', E), M = $$('.h-cer', E), P = $$('.h-avi', E), cc = () => { const r = caja_(C), e = caja_(E); return [r.x + r.w / 2 - e.x, r.y + r.h / 2 - e.y]; }, dis = m => { const a = caja_(m), e = caja_(E), [x, y] = cc(); return Math.hypot(a.x + a.w / 2 - e.x - x, a.y + a.h * .4 - e.y - y); };
  const [cx, cy] = cc(); O.style.left = cx + 'px'; O.style.top = cy + 'px'; const L = M.map((m, i) => [m, P[i], dis(m)]).sort((a, b) => a[2] - b[2]), vel = L[2][2] / 2.1; await di('lejos'); await sigo(v); await di('telefono'); await sigo(v); di('sopla');
  for (const [m, p, d] of L) await aguanta(v, C, { seg: d / vel, ms: 1400, va: t => { const r = t * vel; O.style.width = O.style.height = r * 2 + 'px'; O.style.opacity = 1; C.classList.add('h-vib'); if ((t * 8 | 0) !== C._n) { C._n = t * 8 | 0; nota(210 + t * 14, 214 + t * 14, .16, 0, 'sawtooth', .05); } m.classList.toggle('luz', r >= d); }, fin: async t => {
    C.classList.remove('h-vib'); const r = t * vel; if (r < d) { fx('casi'); await mueve(O, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }); O.style.width = O.style.height = 0; await di('nollega'); return false; }
    fx('bien'); p.classList.add('ver'); entra_(p); await mueve(O, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }); O.style.width = O.style.height = 0; nota(260, 262, .5, .1, 'sawtooth', .04); return true; } });
  P.forEach(brinca); await di('vienen'); await sigo(v); await di('anos'); await sigo(v); await di('nopudieron'); await sigo(v); await di('quedaron'); await espera(300); await sigo(v);
}

/* 4 · un letrero a tu gusto */
async function letrero(v) {
  lienzo('h-pla', 'plaza8', q_('<small>Plaza</small><b>&nbsp;</b>', 'h-let h-gra', [46, 36, 78, 46], [32, 46, 36, 62]) + q_(im('bus'), 'h-par', [28, 63, 46, 28], [74, 74, 28, 50]) + gente_('buche', [77, 61, 34, 20], [92, 72, 16, 30], 'h-bu') + '<div class="h-esp"></div>'); const F = $('.h-esp', E), L = $('.h-let', E); QUIEN.forEach(([q], i) => { const c = plato_(q); F.append(c); entra_(c, { delay: i * 90 }); }); await di('falta'); await sigo(v); di('escoge');
  const [e] = await ponle(v, $$('.cz', F), { ms: 2500, metas: () => [L] }), n = QUIEN.find(x => x[0] === e.dataset.n)[1]; const W = $('b', L); W.textContent = n; salta(W, 1.3); fx('fiesta'); lluvia(); $$('.cz', F).forEach(brinca); await voz('buche', `¡Próxima parada: plaza ${n}!`); await sigo(v); await di('nadielosborra'); await espera(400); await sigo(v);
}

clase_('costa', {
  nombre: 'Los que defendieron la costa', musica: 'valle', dib: ['bus', 'naiguata', 'macuto', 'chacao', 'baruta', 'guaica', 'guaica-b', 'caracol', 'cerro'],
  frases: {
    sube: ['buche', '¡Súbete, que nos vamos!'], maneja: ['yuli', 'Lleva el autobús por la carretera.'], p_naiguata: ['yuli', 'Naiguatá. Así se llamaba un cacique, el jefe de su pueblo.'], p_macuto: ['yuli', 'Guaicamacuto, otro cacique. ¿Ves qué nombre tiene adentro?'], p_chacao: ['yuli', 'Chacao. Cacique también.'], p_baruta: ['yuli', 'Baruta. Dicen que era hijo de Guaicaipuro.'], dices: ['yuli', 'Dices sus nombres cada vez que pides la parada.'],
    oro: ['yuli', 'Llegaron hombres de España buscando oro y tierras.'], vivian: ['guaica', 'Esta tierra ya tiene gente.'], unavara: ['yuli', 'Una vara es un pueblo. Empújala por la punta.'], sola: ['yuli', 'Una sola se dobla facilito.'], llama: ['yuli', 'Trae a los demás caciques.'], otravez: ['yuli', 'Ahora empuja otra vez.'], juntos: ['guaica', '¡Juntos no nos doblan!'], reunio: ['yuli', 'Guaicaipuro reunió a los pueblos, hace más de cuatro siglos.'],
    lejos: ['yuli', 'Cada pueblo vivía lejos. ¿Cómo les avisas?'], telefono: ['buche', '¿Y si los llamo por teléfono?'], sopla: ['yuli', 'Con un caracol. Mantenlo apretado para que llegue lejos.'], nollega: ['yuli', 'No llegó tan lejos. Sopla más tiempo.'], vienen: ['guaica', 'Ya vienen todos.'], anos: ['yuli', 'Defendieron su tierra durante años.'], nopudieron: ['yuli', 'Al final no pudieron detener a los que llegaban.'], quedaron: ['yuli', 'Pero sus nombres se quedaron.'],
    falta: ['yuli', 'Esta plaza todavía no tiene nombre.'], escoge: ['yuli', 'Escoge tú a quién ponerle.'], nadielosborra: ['yuli', 'Un letrero también cuenta historia.'], fin_: ['yuli', 'Después cambió el trabajo, y cambió quién lo hacía.']
  },
  voces: () => QUIEN.map(q => ['buche', `¡Próxima parada: plaza ${q[1]}!`]),
  partes: [autobus, varas, soplo, letrero],
  fin: { h: 'Los que<br>defendieron<br>la costa', r: 'Siglo XVI', g: ['macuto', 'guaica', 'naiguata'], k: 'fin_', color: 'ruta8', otra: 'Otra vez' },
  profe: ['Que los pueblos de la costa y del valle de Caracas se unieron para defenderse, y que sus caciques siguen nombrados en Naiguatá, Macuto, Chacao y Baruta.', 'Nada.', '¿De dónde viene el nombre de tu calle, tu barrio o tu escuela? Lo que se sabe de Guaicaipuro viene sobre todo de la crónica de Oviedo y Baños, escrita mucho después; nadie dibujó a estos caciques, así que las caras y los trajes son imaginados.']
});
})();
