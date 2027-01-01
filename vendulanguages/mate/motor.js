/* ── EL MOTOR DE MATEMÁTICAS ── voces, sonidos, arrastrar y las piezas sueltas. Las escenas compartidas están en piezas.js, y cada clase en clases/ */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], MUNDO = window.MUNDO_ || {}, CURSO = { llave: MUNDO.llave || 'vendu-mate' }, APP = $('#app'), VUELO = $('#vuelo');
const CALMA = matchMedia('(prefers-reduced-motion: reduce)').matches, RAP = window.RAPIDO || 1, espera = ms => new Promise(r => setTimeout(r, ms / RAP)), azar = L => L[Math.random() * L.length | 0], _ = t => t;
/* otra materia puede usar este motor y pedir prestados dibujos: MUNDO_ = { llave, presta: [nombres] } */
const ruta_ = n => `${window.IMGS?.[n] || ((MUNDO.presta || []).includes(n.replace(/-[bnw]$|-ll$/, '')) ? '../mate/' : '') + `img/${n}.webp`}`, im = (n, c = '') => `<img class="${c}" src="${ruta_(n)}" alt="" draggable="false">`, nodo = (h, c = '') => { const d = document.createElement('div'); d.className = c; d.innerHTML = h; return d; };
let S = { h: [], sub: 0 }; try { S = { ...S, ...JSON.parse(localStorage.getItem(CURSO.llave) || '{}') }; } catch { } const guarda = () => { try { localStorage.setItem(CURSO.llave, JSON.stringify(S)); } catch { } };
/* al salir de una pantalla, lo que estaba a medias se queda ahí y no vuelve */
let VIDA = 0; const NUNCA = new Promise(() => { }), sigo = v => v === VIDA ? undefined : NUNCA;

/* ── sonidos hechos en el momento: suaves, nada que suene a golpe ── */
let AC; const ac = () => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch { } return AC; };
const nota = (f, g, d, t = 0, tipo = 'sine', v = .2) => { const a = ac(); if (!a) return; const o = a.createOscillator(), n = a.createGain(), t0 = a.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(Math.max(20, g), t0 + d); n.gain.setValueAtTime(.0001, t0); n.gain.exponentialRampToValueAtTime(v, t0 + .008); n.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(n).connect(a.destination); o.start(t0); o.stop(t0 + d + .05); };
const FX = {
  toque: () => nota(520, 700, .06, 0, 'triangle', .12), agarra: () => nota(300, 420, .08, 0, 'sine', .16), suelta: () => nota(420, 300, .1, 0, 'sine', .14),
  traga: () => { nota(420, 130, .22, 0, 'sine', .26); nota(180, 260, .14, .2, 'sine', .16); }, caja: () => { nota(196, 196, .16, 0, 'triangle', .26); [392, 523, 784].forEach((f, i) => nota(f, f, .3, .08 + i * .07, 'triangle', .13)); },
  bien: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, f, .24, i * .07, 'triangle', .13)), casi: () => { nota(392, 392, .16, 0, 'sine', .14); nota(330, 330, .24, .14, 'sine', .14); },
  fiesta: () => [523, 659, 784, 1047, 784, 1047, 1319, 1568].forEach((f, i) => nota(f, f, .3, i * .1, 'triangle', .13)), infla: () => nota(110, 520, 1.5, 0, 'sine', .22)
};
const fx = n => { try { FX[n]?.(); } catch { } }, sube = n => nota(330 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 19][n % 11] / 12), 330 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 19][n % 11] / 12), .18, 0, 'triangle', .16);

/* ── voces ── */
const A = new Audio(); let HAB = 0, ULT = null;
const clave = (q, t) => { let h = 2166136261, k = 5381; for (const c of q + '|' + t) { const n = c.codePointAt(0); h = Math.imul(h ^ n, 16777619) >>> 0; k = (Math.imul(k, 33) ^ n) >>> 0; } return h.toString(36) + k.toString(36); };
const calla = () => { HAB++; try { A.pause(); } catch { } $$('.habla').forEach(e => e.classList.remove('habla')); $$('#sub').forEach(e => e.textContent = ''); };
/* dice una frase y espera a que acabe; si empieza otra, la primera se corta */
function voz(q, t) {
  calla(); const yo = HAB, C = $$(`[data-q="${q}"]`); C.forEach(e => e.classList.add('habla')); $$('#sub').forEach(e => e.textContent = t); Musica.baja();
  return new Promise(r => {
    let ya = 0; const fin = () => { if (ya) return; ya = 1; clearTimeout(tope); if (yo === HAB) { C.forEach(e => e.classList.remove('habla')); Musica.sube(); } r(yo === HAB); };
    const tope = setTimeout(fin, window.MUDO ? (350 + t.length * 45) / RAP : 9000), mira = setInterval(() => { if (yo !== HAB || ya) { clearInterval(mira); fin(); } }, 80);
    if (window.MUDO) return; A.onended = fin; A.onerror = () => setTimeout(fin, 500 + t.length * 60); A.src = window.VOCES ? 'data:audio/mpeg;base64,' + VOCES[clave(q, t)] : `voz/${clave(q, t)}.mp3`; A.play().catch(() => yo === HAB && setTimeout(fin, 500 + t.length * 60));
  });
}
const frase = (k, o = {}) => { const [q, t] = CL?.frases?.[k] || FRASES[k]; return [q, mayus(t.replace(/\{(\w)\}/g, (_x, x) => typeof o[x] === 'number' ? LETRAS(o[x]) : o[x]))]; };
/* «di» explica (se puede repetir); «cuenta» solo nombra un número */
const di = async (k, o) => { const f = frase(k, o); if (f[0] === 'yuli') ULT = f; await voz(...f); }, cuenta = n => voz('yuli', NUMERO(n));

/* la copia que vuela conserva lo que dibuja su pedazo */
const vars_ = e => ['--n', '--i', '--w'].map(k => [k, k === '--w' ? getComputedStyle(e).getPropertyValue(k) : e.style.getPropertyValue(k)]).filter(x => x[1]).map(x => `;${x[0]}:${x[1]}`).join('');
/* ── mover cosas ── el dibujo vuela por encima de todo y el de verdad ya está en su sitio */
const caja_ = e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
const mueve = (e, K, o) => { if (!e?.animate) return Promise.resolve(); const a = e.animate(K, { ...o, duration: CALMA ? 1 : (o.duration || 300) / RAP, delay: (o.delay || 0) / RAP }); return a.finished.catch(() => { }); };
const salta = (e, k = 1.12) => mueve(e, [{ scale: 1 }, { scale: k }, { scale: 1 }], { duration: 300, easing: 'ease-out' });
async function vuela(e, r0, ms = 420, arco = 60) {
  const r1 = caja_(e); if (!r1.w) return; const c = e.cloneNode(true); c.removeAttribute('style'); c.classList.add('vu'); c.style.cssText = `left:${r1.x}px;top:${r1.y}px;width:${r1.w}px;height:${r1.h}px${vars_(e)}`; VUELO.append(c); e.style.visibility = 'hidden';
  const k = r0.w / r1.w, x = r0.x - r1.x, y = r0.y - r1.y; await mueve(c, [{ transform: `translate(${x}px,${y}px) scale(${k})` }, { transform: `translate(${x / 2}px,${y / 2 - arco}px) scale(${(k + 1) / 2})` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.35,0,.25,1)' });
  c.remove(); e.style.visibility = '';
}
const lleva = (e, a, ms, arco) => { const r = caja_(e); a.append(e); return vuela(e, r, ms, arco); };

/* ── arrastrar ── también vale tocar: la cosa va sola a su sitio. «metas» son los sitios donde se puede soltar */
function arrastra(e, { metas, suelta, puede = () => true }) {
  e.classList.add('asa'); e.onpointerdown = w => {
    if (!puede() || e.dataset.va) return; w.preventDefault(); quitaMano(); ac(); fx('agarra'); const r = caja_(e), c = e.cloneNode(true), dx = w.clientX - r.x, dy = w.clientY - r.y; let mov = 0; e.dataset.va = 1;
    c.className = e.className + ' vu en'; c.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px${vars_(e)}`; VUELO.append(c); e.style.visibility = 'hidden'; const M = metas(); M.forEach(m => m.classList.add('meta'));
    const ve = q => M.find(m => { const b = caja_(m), g = 24; return q.clientX > b.x - g && q.clientX < b.x + b.w + g && q.clientY > b.y - g && q.clientY < b.y + b.h + g; });
    const sigue = q => { if (q.pointerId !== w.pointerId) return; mov = Math.max(mov, Math.hypot(q.clientX - w.clientX, q.clientY - w.clientY)); c.style.transform = `translate(${q.clientX - w.clientX}px,${q.clientY - w.clientY}px) scale(1.12)`; const a = ve(q); M.forEach(m => m.classList.toggle('sobre', m === a)); };
    const fin = q => { if (q.pointerId !== w.pointerId) return; removeEventListener('pointermove', sigue); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin); const d = caja_(c), a = mov < 9 ? M[0] : ve(q); c.remove(); M.forEach(m => m.classList.remove('meta', 'sobre')); delete e.dataset.va; e.style.visibility = ''; if (a && q.type !== 'pointercancel' && puede()) suelta(a, d, mov < 9); else { fx('suelta'); vuela(e, d, 240, 0); } };
    addEventListener('pointermove', sigue); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
  };
}
/* ── la mano que enseña ── sale si nadie toca en un rato */
let MAN = 0, MANO = null; const quitaMano = () => { clearTimeout(MAN); MANO?.remove(); MANO = null; };
function ayuda(de, a, ms = 7000) {
  quitaMano(); const v = VIDA; MAN = setTimeout(async () => {
    if (v !== VIDA) return; const d = de(); if (!d) return; const h = MANO = nodo(`<img src="${window.IMGS?.mano || '../img/mano.webp'}" alt="">`, 'mano'); document.body.append(h); const q = e => { if (e.px) return `translate(${e.px}px,${e.py}px)`; const r = caja_(e); return `translate(${r.x + r.w * .5}px,${r.y + r.h * .55}px)`; }, x = a?.();
    for (let i = 0; i < 3 && h.isConnected; i++) { const D = de(); if (!D) break; await mueve(h, x ? [{ transform: q(D), opacity: 0 }, { transform: q(D), opacity: 1, offset: .2 }, { transform: q(x), opacity: 1, offset: .8 }, { transform: q(x), opacity: 0 }] : [{ transform: q(D), opacity: 0 }, { transform: q(D) + ' scale(1.15)', opacity: 1, offset: .3 }, { transform: q(D) + ' scale(.9)', opacity: 1, offset: .55 }, { transform: q(D) + ' scale(1.1)', opacity: 0 }], { duration: 1700, easing: 'ease-in-out' }); }
    h.remove(); if (MANO === h) ayuda(de, a, 6000);
  }, ms / RAP);
}
