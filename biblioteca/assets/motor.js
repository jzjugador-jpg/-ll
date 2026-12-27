/* Motor de clases. Cada clase es solo contenido: CLASE({...}). Un arreglo aquí mejora todas.
   Marcas en los textos: {rojo} y [azul]. Nada se guarda en el navegador. */
'use strict';
const BASE = document.documentElement.dataset.base || '../', IMG = BASE + 'assets/img/', $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const S = { modo: new URLSearchParams(location.search).get('modo') === 'teen' ? 'teen' : 'peque', nombre: '', hechas: new Set(), act: null, vol: .5 };
let C, TIM = [], RAF = 0, TOT = 0;
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const md = t => esc(t).replace(/\{([^}]+)\}/g, '<span class="va">$1</span>').replace(/\[([^\]]+)\]/g, '<span class="vb">$1</span>');
const pl = t => String(t).replace(/[{}\[\]]/g, '');
const baraja = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const T = (f, ms) => { const t = setTimeout(f, ms); TIM.push(t); return t; };
const limpiaT = () => { TIM.forEach(clearTimeout); TIM = []; cancelAnimationFrame(RAF); calla(); };
/* 'leo:mal' → leo-peque-mal.webp o leo-teen-mal.webp según el modo */
/* cada unidad tiene su guía: donde pone curi-… sale el protagonista de la unidad (C.guia). C.tono es su versión en esa clase: Lalo recupera el color poco a poco */
const src = n => { if (n.includes(':')) n = n.replace(':', '-' + S.modo + '-'); else if (C && C.guia) { if (n.startsWith('curi-')) n = C.guia + (S.fin && C.n === 4 && ['nam', 'tos', 'chi', 'lal'].includes(C.guia) ? '-nombre' + (n.endsWith('-b') ? '-b' : '') : (C.tono || '') + n.slice(4)); else if (C.tono && n.startsWith(C.guia + '-') && !n.includes('-nombre')) n = C.guia + C.tono + n.slice(C.guia.length); } return IMG + n + '.webp'; };
const GUIA = () => (C && C.guiaNom) || 'Curi';
const BOCA = /^((curi|nam|tos|chi|lal\d?)-(hola|feliz|piensa|senala|gafas|nombre)|eco-voz|h_[a-z]+|[a-z]+:(mal|feliz)|a_[a-z]+|v_(pie|muela|ojo|cabeza|barriga|mochila|nube))$/;
const im = (n, c) => n.startsWith('m_') ? monstruo(n, c) : n[0] === '#' ? `<b class="carta-n" style="--c:${COL[+n.slice(1) % 8]}">${n.slice(1)}</b>` : n.includes('*') ? `<span class="mont n${n.split('*')[1]}">${im(n.split('*')[0]).repeat(+n.split('*')[1])}</span>` : BOCA.test(n) ? `<span class="fig ${c || ''}" data-q="${n.split(/[-:]/)[0].replace(/^lal\d/, 'lal')}"><img src="${src(n)}" alt=""><img src="${n.includes(':') ? src(n).replace('.webp', '-b.webp') : src(n + '-b')}" alt=""></span>` : `<img src="${src(n)}" alt="" class="${c || ''}">`;
const quien = () => S.nombre || (S.modo === 'teen' ? 'alumno' : 'campeón');
/* ─────────── SONIDO ───────────
   Las voces están grabadas (assets/voz/*.js): no dependen del navegador. */
let AC, MAS, ANA, VOZ = null, HAB = null, FINV = 0; const BUF = {}, VDATA = window.VDATA = window.VDATA || {};
function audio() { if (AC) { if (AC.state === 'suspended') AC.resume(); return AC; } const K = window.AudioContext || window.webkitAudioContext; if (!K) return null; AC = new K(); MAS = AC.createGain(); MAS.gain.value = S.vol * S.vol; const c = AC.createDynamicsCompressor(); MAS.connect(c).connect(AC.destination); ANA = AC.createAnalyser(); ANA.fftSize = 256; ANA.connect(MAS); return AC; }
addEventListener('pointerdown', audio, true); addEventListener('keydown', audio, true);
function volumen(v) { S.vol = v; if (MAS) MAS.gain.setTargetAtTime(v * v, AC.currentTime, .02); }
/* nota corta con glissando: base de todos los efectos */
function nota(f, g, d, t = 0, ty = 'sine', v = .16) { if (!audio()) return; const o = AC.createOscillator(), k = AC.createGain(), n = AC.currentTime + t; o.type = ty; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(Math.max(20, g), n + d); k.gain.setValueAtTime(.0001, n); k.gain.linearRampToValueAtTime(v, n + .012); k.gain.exponentialRampToValueAtTime(.0001, n + d); o.connect(k).connect(MAS); o.start(n); o.stop(n + d + .02); }
function ruido(d, f0, f1, v = .2, t = 0) { if (!audio()) return; const n = AC.currentTime + t, L = AC.sampleRate * d | 0, b = AC.createBuffer(1, L, AC.sampleRate), x = b.getChannelData(0); for (let i = 0; i < L; i++) x[i] = Math.random() * 2 - 1; const s = AC.createBufferSource(), q = AC.createBiquadFilter(), k = AC.createGain(); s.buffer = b; q.type = 'bandpass'; q.Q.value = 1.2; q.frequency.setValueAtTime(f0, n); q.frequency.exponentialRampToValueAtTime(f1, n + d); k.gain.setValueAtTime(v, n); k.gain.exponentialRampToValueAtTime(.0001, n + d); s.connect(q).connect(k).connect(MAS); s.start(n); }
const FX = {
  pop: () => nota(420, 900, .09), tic: () => nota(900, 700, .03, 0, 'triangle', .05),
  ok: () => { nota(523, 530, .14, 0, 'triangle', .13); nota(784, 790, .26, .09, 'triangle', .13); },
  boing: () => { for (let i = 0; i < 5; i++) nota(170 + i * 26, 330 - i * 30, .13, i * .085, 'sine', .22 - i * .035); },
  mal: () => { nota(300, 170, .2, 0, 'triangle', .16); nota(210, 95, .34, .17, 'triangle', .16); },
  sube: () => nota(280, 1300, .42, 0, 'sine', .12), baja: () => nota(1200, 160, .6, 0, 'sine', .12),
  plof: () => { ruido(.16, 500, 90, .5); nota(150, 45, .22, 0, 'sine', .35); },
  aire: () => ruido(.5, 300, 2600, .16), prrt: () => { for (let i = 0; i < 9; i++) nota(120 - i * 5, 70, .05, i * .045, 'sawtooth', .07); },
  /* risa y estornudo: vocales hechas con filtros, como una boca de dibujos */
  boca: (f, g, d, t, F, v = .5) => { if (!audio()) return; const n = AC.currentTime + t, o = AC.createOscillator(), k = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(g, n + d); k.gain.setValueAtTime(.0001, n); k.gain.linearRampToValueAtTime(v, n + .02); k.gain.exponentialRampToValueAtTime(.0001, n + d); F.forEach((h, i) => { const q = AC.createBiquadFilter(), a = AC.createGain(); q.type = 'bandpass'; q.frequency.value = h; q.Q.value = 7; a.gain.value = [1, .7, .25][i]; o.connect(q).connect(a).connect(k); }); k.connect(MAS); o.start(n); o.stop(n + d + .03); },
  risa: () => { const b = 330 + Math.random() * 110; for (let i = 0; i < 6; i++) { const t = i * .165; ruido(.07, 1500, 1100, .1, t); FX.boca(b * (1.25 - i * .05), b * (.95 - i * .05), .12, t + .035, [980, 1500, 2900], .55 - i * .05); } },
  achis: () => { FX.boca(300, 470, .3, 0, [900, 1400, 2800], .4); ruido(.38, 5200, 2600, .5, .38); FX.boca(620, 300, .26, .42, [340, 2500, 3200], .6); },
  redoble: d => { for (let t = 0; t < d; t += .055) ruido(.05, 260, 180, .1 + .16 * t / d, t); },
  tachan: () => { [392, 523, 659, 784].forEach(f => nota(f, f, .16, 0, 'triangle', .08)); [523, 659, 784, 1047].forEach(f => nota(f, f, 1.1, .2, 'triangle', .08)); },
  fin: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, f, .2, i * .1, 'triangle', .11))
};
const tono = (f, d, t) => nota(f, f * 1.04, d, t || 0, 'triangle', .08), sOk = () => { FX.ok(); gag('bien'); }, sMal = () => { FX.mal(); gag('mal'); }, sFin = () => FX.fin();
function cargaVoz(n) { if (cargaVoz[n]) return cargaVoz[n]; return cargaVoz[n] = new Promise(r => { const e = document.createElement('script'); e.src = BASE + 'assets/voz/' + n + '.js'; e.onload = r; e.onerror = r; document.head.append(e); }); }
const clave = (t, q) => (q === 'curi' && C && C.guia ? C.guia : q) + '|' + pl(t).trim();
async function buf(k) { if (BUF[k]) return BUF[k]; const d = (VDATA[S.modo] || {})[k] || (VDATA.comun || {})[k]; if (!d) { (window.SINVOZ = window.SINVOZ || new Set()).add(S.modo + ' ' + k); return null; } const b = atob(d), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return BUF[S.modo + k] || (BUF[S.modo + k] = await audio().decodeAudioData(u.buffer).catch(() => null)); }
function calla() { HAB = null; if (VOZ) { try { VOZ.stop(); } catch (e) { } VOZ = null; } FINV = 0; $$('.fig.b').forEach(f => f.classList.remove('b')); }
/* habla(texto, quién, velocidad). También acepta una lista para decir trozos seguidos. */
async function habla(t, q = 'voz', r = 1) {
  calla(); if (!audio()) return; const yo = HAB = {}, L = (Array.isArray(t) ? t : [t]).map(x => clave(x, q)); FINV = performance.now() + 900 * L.length;
  await Promise.all([cargaVoz('comun'), C && cargaVoz(C.voz + '-' + S.modo)]); const bs = await Promise.all(L.map(buf)); if (HAB !== yo) return; if (!S.vol) { FINV = 0; HAB = null; return; }
  FINV = performance.now() + bs.reduce((s, b) => s + (b ? b.duration : 0), 0) * 1000 / r;
  const sig = i => { if (HAB !== yo) return; if (i >= bs.length) { calla(); return; } if (!bs[i]) return sig(i + 1); VOZ = AC.createBufferSource(); VOZ.buffer = bs[i]; VOZ.playbackRate.value = r; VOZ.connect(ANA); VOZ.onended = () => sig(i + 1); VOZ.start(); }; sig(0);
  /* la boca sigue el volumen real de la voz */
  const F = $$(`.fig[data-q="${q}"]`), d = new Uint8Array(ANA.frequencyBinCount); let ab = 0, ult = 0; if (F.length) (function m(t) { if (HAB !== yo) return; requestAnimationFrame(m); if (t - ult < 70) return; ult = t; ANA.getByteTimeDomainData(d); let x = 0; for (const v of d) x = Math.max(x, Math.abs(v - 128)); const o = x > 9 && !ab; ab = o; F.forEach(f => f.classList.toggle('b', !!o)); })(0);
}
/* espera a que termine la voz antes de seguir */
let BLOQ = false; /* una sorpresa está en pantalla: el juego espera */
const sigue = (f, ms) => { T(function e() { if (BLOQ) return T(e, 150); const q = FINV - performance.now(); q > 0 ? T(e, q + 260) : f(); }, ms); };
let PROG = 0; const prog = n => { if (n > PROG && window.avanza) avanza(n); PROG = n; $('#pn').textContent = n + ' / ' + TOT; $('#pb').style.transform = `scaleX(${n / TOT})`; };
const msg = t => { const m = $('#msg'); if (m) m.innerHTML = t ? md(t) : ''; };
const BIEN = ['¡Muy bien!', '¡Genial!', '¡Eso es!', '¡Perfecto!'], bien = () => BIEN[Math.random() * BIEN.length | 0];

/* ─────────── CURI, LA ACTRIZ ─────────── */
const LENTO = matchMedia('(prefers-reduced-motion:reduce)').matches;
const MUELLE = 'linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)';
const mueve = (e, k, o) => { if (!e || LENTO) return { finished: Promise.resolve() }; const a = e.animate(k, Object.assign({ duration: 600, easing: 'ease-in-out' }, o)); a.finished.catch(() => { }); return a; };
const FR = {
  peque: { mal: ['Casi, casi. Otra vez.', 'Pobre tirita.', 'Me he despegado.', 'Todo me da vueltas.'], toca: ['Cosquillas no, por favor.', 'Cuidado, que me despegas.', 'Otra vez, otra vez.'], bien: ['¡Toma ya!', '¡Baile de la tirita!', '¡Choca esos cinco!', '¡Qué máquina!'] },
  teen: { mal: ['Eso ha dolido un poco.', 'Casi. Mi abuela también falló.', 'Tranquilo todo el mundo, nadie lo ha visto.', 'Error de novato. Otra vez.'], toca: ['Un respeto, que soy sanitaria.', '¿No tienes deberes?', 'Vale, ha tenido gracia.'], bien: ['Brutal.', 'Nivel experto.', 'Ni el médico lo dice mejor.', 'Demasiado fácil para ti.'] }
};
let POSE = 'hola', OCUP = false, RACHA = 0, OCIO = 0, ANTES = '';
const act = () => $('#act');
function pose(p) { const a = act(); if (a) a.innerHTML = im('curi-' + p); }
const uno = a => { let x; do x = a[Math.random() * a.length | 0]; while (a.length > 1 && x === ANTES); return ANTES = x; };
const GAG = {
  salto: async a => { FX.sube(); await mueve(a, [{ transform: 'scale(1.15,.8)', offset: .15 }, { transform: 'translateY(-70px) scale(.9,1.12) rotate(180deg)', offset: .5 }, { transform: 'translateY(0) scale(1.18,.78) rotate(360deg)', offset: .8 }, { transform: 'rotate(360deg)' }], { duration: 750 }).finished; },
  baile: async a => { for (let i = 0; i < 8; i++) { pose(i % 2 ? 'baile1' : 'baile2'); nota(i % 2 ? 392 : 523, i % 2 ? 392 : 523, .09, 0, 'triangle', .07); await mueve(a, [{ transform: 'none' }, { transform: `translate(${i % 2 ? 12 : -12}px,-22px) rotate(${i % 2 ? 9 : -9}deg)` }, { transform: 'none' }], { duration: 210 }).finished; } },
  gafas: async a => { pose('gafas'); FX.tachan(); await mueve(a, [{ transform: 'scale(1)' }, { transform: 'scale(1.14) rotate(-4deg)', offset: .25 }, { transform: 'scale(1.14) rotate(-4deg)', offset: .8 }, { transform: 'none' }], { duration: 1500 }).finished; },
  aplasta: async a => { FX.baja(); await espera(420); FX.plof(); await mueve(a, [{ transform: 'none' }, { transform: 'scale(1.5,.12)', offset: .12 }, { transform: 'scale(1.5,.12)', offset: .6 }, { transform: 'scale(.78,1.25)', offset: .75 }, { transform: 'scale(1.08,.94)', offset: .88 }, { transform: 'none' }], { duration: 1200 }).finished; FX.boing(); },
  mareo: async a => { pose('mareo'); FX.boing(); await mueve(a, [0, 14, -14, 11, -11, 6, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 1500 }).finished; },
  despega: async a => { pose('sorpresa'); await espera(180); FX.baja(); await mueve(a, [{ transform: 'none' }, { transform: 'rotate(14deg)', offset: .15 }, { transform: 'rotate(88deg) translateX(-14px)', offset: .42 }, { transform: 'rotate(80deg)', offset: .5 }, { transform: 'rotate(88deg) translateX(-14px)', offset: .7 }, { transform: 'none' }], { duration: 1500, easing: 'ease-in' }).finished; FX.boing(); },
  achis: async a => { pose('sorpresa'); await mueve(a, [{ transform: 'none' }, { transform: 'rotate(-9deg) scale(1,1.08)' }], { duration: 650 }).finished; pose('achis'); FX.achis(); T(FX.aire, 420); const w = innerWidth; await mueve(a, [{ transform: 'none' }, { transform: `translate(${w}px,-260px) rotate(1080deg)` }], { duration: 850, easing: 'cubic-bezier(.3,0,.8,.6)' }).finished; pose('mareo'); await mueve(a, [{ transform: 'translateX(-320px)' }, { transform: 'translateX(-210px) translateY(-12px) rotate(6deg)' }, { transform: 'translateX(-120px) rotate(-6deg)' }, { transform: 'translateX(-50px) translateY(-12px) rotate(5deg)' }, { transform: 'none' }], { duration: 1500, easing: 'linear' }).finished; },
  duerme: async a => { pose('duerme'); for (let i = 0; i < 3; i++) { nota(130, 90, .5, i * 1.3, 'triangle', .07); nota(500, 760, .4, i * 1.3 + .6, 'sine', .035); } await mueve(a, [{ transform: 'none' }, { transform: 'rotate(7deg) scale(1.04,.97)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(9deg) scale(1.04,.97)' }, { transform: 'rotate(5deg)' }], { duration: 3800 }).finished; pose('sorpresa'); FX.pop(); await mueve(a, [{ transform: 'translateY(0)' }, { transform: 'translateY(-34px)' }, { transform: 'none' }], { duration: 380 }).finished; }
};
const espera = ms => new Promise(r => setTimeout(r, ms));
async function actua(n, frase, voz) { const a = act(); if (!a || OCUP) return; OCUP = true; const antes = $('#cu') && $('#cu').innerHTML; if (frase) { di(frase); if (voz) habla(frase, 'curi'); } try { await GAG[n](a); } catch (e) { } if (act() === a) { pose(POSE); if (frase) { await espera(700); if (act() === a && $('#cu').textContent === pl(frase)) $('#cu').innerHTML = antes; } } OCUP = false; }
function gag(t) {
  OCIO = performance.now(); const F = (C.fr || FR)[S.modo];
  if (t === 'bien') { RACHA++; if (RACHA % 3 === 0) actua(uno(S.modo === 'teen' ? ['gafas', 'baile', 'salto'] : ['baile', 'salto', 'gafas']), uno(F.bien)); else if (!OCUP) mueve(act(), [{ transform: 'none' }, { transform: 'scale(1.1,.88)', offset: .2 }, { transform: 'translateY(-30px) scale(.95,1.08)', offset: .5 }, { transform: 'scale(1.08,.92)', offset: .8 }, { transform: 'none' }], { duration: 520 }); }
  if (t === 'mal') { RACHA = 0; if (window.memeMal && memeMal()) return; actua(uno(['aplasta', 'mareo', 'despega']), uno(F.mal), true); }
  if (t === 'toca') { if (Math.random() < .35) { FX.risa(); actua('baile', '¡Ja, ja, ja!'); } else actua(uno(['achis', 'baile', 'salto', 'aplasta']), uno(F.toca), true); }
}
setInterval(() => { if (C && act() && !OCUP && !HAB && !document.hidden && performance.now() - OCIO > 24000) { OCIO = performance.now(); actua(uno(['achis', 'duerme'])); } }, 2000);

/* objeto que cae en la cabeza y rebota */
async function cae(z, obj, dest) { const r = dest.getBoundingClientRect(), i = new Image(); i.src = src(obj); i.className = 'cae'; document.body.append(i); const t = Math.min(170, r.height * .5); i.style.cssText = `width:${t}px;left:${r.left + r.width / 2 - t / 2}px;top:${r.top - t * .55}px`; await espera(250); FX.baja(); await mueve(i, [{ transform: `translateY(${-r.top - t}px) rotate(-40deg)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.5,0,1,.7)' }).finished; FX.plof(); FX.boing(); mueve(dest, [{ transform: 'none' }, { transform: 'scale(1.22,.62)', offset: .18 }, { transform: 'scale(.9,1.12)', offset: .45 }, { transform: 'none' }], { duration: 650 }); await mueve(i, [{ transform: 'none' }, { transform: 'translate(120px,-90px) rotate(160deg)', offset: .4 }, { transform: 'translate(300px,520px) rotate(420deg)', opacity: 1 }], { duration: 950, easing: 'cubic-bezier(.3,.2,.7,1)' }).finished; i.remove(); }
/* chispas de color donde aciertas */
function chispas(e, n = 12) { if (LENTO || !e) return; const r = e.getBoundingClientRect(); for (let i = 0; i < n; i++) { const c = document.createElement('i'); c.className = 'chispa'; c.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${COL[i % 8]}`; document.body.append(c); const a = i / n * 6.28, d = 60 + Math.random() * 70; c.animate([{ transform: 'scale(1)' }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 30}px) scale(0)` }], { duration: 620, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => c.remove(); } }
/* entra con rebote, uno detrás de otro */
const entra = (L, d = 45) => [...L].forEach((e, i) => mueve(e, [{ transform: 'translateY(46px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 760, delay: i * d, easing: MUELLE, fill: 'backwards' }));
/* mueve suavemente lo que ha cambiado de sitio */
function flip(sel, f) { const A = {}; $$(sel).forEach(e => A[e.dataset.x] = e.getBoundingClientRect()); f(); $$(sel).forEach(e => { const a = A[e.dataset.x], b = e.getBoundingClientRect(); if (a && (Math.abs(a.left - b.left) + Math.abs(a.top - b.top) > 3)) mueve(e, [{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 520, easing: MUELLE }); }); }

function CLASE(c) {
  C = c; document.title = c.titulo; document.documentElement.style.setProperty('--ac', c.color);
  document.body.innerHTML = `<div class="fondo"><img src="${IMG}${c.fondo || 'fondo'}-peque.webp" alt=""><img src="${IMG}${c.fondo || 'fondo'}-teen.webp" alt=""></div><header class="barra"><a class="bt barro" href="${BASE}index.html#/u/${c.unidad}" title="Volver a la biblioteca">← Biblioteca</a><div class="n">${c.titulo}<small>${c.ruta} · ${c.n} de 4</small></div>
  <div class="estr barro" id="est"></div><div class="modos" role="group" aria-label="Edad"><button data-m="peque">Peque</button><button data-m="teen">Teen</button></div>
  <label class="vol barro"><span>Volumen</span><input type="range" id="vo" min="0" max="100" value="${S.vol * 100}"></label><button class="bt barro" id="be" aria-pressed="false">English</button><button class="bt barro" id="bp" aria-pressed="false">Modo profe</button></header><main id="m"></main>`;
  $$('.modos button').forEach(b => b.onclick = () => { S.modo = b.dataset.m; pinta(); FX.pop(); S.act === null ? portada() : S.act < 0 ? menu() : juega(S.act); });
  $('#vo').oninput = e => volumen(e.target.value / 100); $('#vo').onchange = () => FX.ok();
  const tg = (id, f) => $(id).onclick = e => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); f(on); };
  tg('#be', on => document.body.classList.toggle('ver-en', on)); tg('#bp', on => document.body.classList.toggle('ver-profe', on));
  addEventListener('pointerdown', () => OCIO = performance.now(), true);
  addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || !/^[1-6]$/.test(e.key)) return; const b = $$('.op:not(:disabled)')[e.key - 1]; if (b) b.click(); });
  pinta(); portada(); T(precarga, 400);
}
/* todo listo antes de jugar: sin parones a mitad de un juego */
const DIBUJOS = new Set('a_abuela a_abuela-b a_cactus a_cactus-b a_caja a_caja-b a_caracol a_caracol-b a_croqueta a_croqueta-b a_huevo a_huevo-b a_patata a_patata-b a_pepino a_pepino-b a_platano a_platano-b a_pollo a_pollo-b a_pulpo a_pulpo-b a_vaca a_vaca-b a_vater a_vater-b abuela agua ahora album0 album1 an_conejo an_elefante an_gato an_jirafa an_leon an_mono an_pajaro an_perrito an_perro an_pez an_raton an_serpiente an_tortuga ana-peque-feliz ana-peque-feliz-b ana-peque-mal ana-peque-mal-b ana-peque-susto ana-teen-feliz ana-teen-feliz-b ana-teen-mal ana-teen-mal-b ana-teen-susto antes arbol ayer b_barriga b_boca b_brazo b_cabeza b_dedo b_dientes b_mano b_nariz b_ojo b_oreja b_pelo b_pie b_pierna balon c_bien c_cansado c_fiebre c_frio c_hambre c_mareado c_mocos c_sed c_tos cactus caja_cerrada caja_magica calcetin cama car_base car_boca_amarillo car_boca_azul car_boca_gris car_boca_morado car_boca_naranja car_boca_rojo car_boca_rosa car_boca_verde car_nariz_amarillo car_nariz_azul car_nariz_gris car_nariz_morado car_nariz_naranja car_nariz_rojo car_nariz_rosa car_nariz_verde car_ojos_amarillo car_ojos_azul car_ojos_gris car_ojos_morado car_ojos_naranja car_ojos_rojo car_ojos_rosa car_ojos_verde car_orejas_amarillo car_orejas_azul car_orejas_gris car_orejas_morado car_orejas_naranja car_orejas_rojo car_orejas_rosa car_orejas_verde car_pelo_amarillo car_pelo_azul car_pelo_gris car_pelo_morado car_pelo_naranja car_pelo_rojo car_pelo_rosa car_pelo_verde cartel cartel8 casa chi-achis chi-baile1 chi-baile2 chi-duerme chi-feliz chi-feliz-b chi-gafas chi-gafas-b chi-hola chi-hola-b chi-mal chi-mareo chi-nombre chi-nombre-b chi-piensa chi-piensa-b chi-senala chi-senala-b chi-sorpresa ciudad colegio comida comparar compras condicional cuando cuerpo curi-achis curi-baile1 curi-baile2 curi-duerme curi-feliz curi-feliz-b curi-gafas curi-gafas-b curi-hola curi-hola-b curi-mal curi-mareo curi-piensa curi-piensa-b curi-senala curi-senala-b curi-sorpresa describir deseos dia dragon eco-dedo eco-triste eco-voz eco-voz-b f_abuela f_abuelo f_bebe f_hermana f_hermano f_mama f_papa familia fiesta fondo-casa-peque fondo-casa-teen fondo-espejos-peque fondo-espejos-teen fondo-peque fondo-plaza-peque fondo-plaza-teen fondo-teen fondo-tienda-peque fondo-tienda-teen foto0 foto_a foto_a2 foto_b foto_b2 foto_c foto_c2 foto_d foto_e frases futuro gato gorro h_coco h_coco-b h_lalo h_lalo-b h_lola h_lola-b h_madame h_madame-b h_momo h_momo-b h_paco h_paco-b h_plim h_plim-b h_tuki h_tuki-b hola hoy isla-a11 isla-a12 isla-a21 isla-a22 isla-b11 isla-b12 jabon jarabe l_a l_h l_l l_m l_n l_nn l_o lal-achis lal-baile1 lal-baile2 lal-duerme lal-feliz lal-feliz-b lal-gafas lal-gafas-b lal-hola lal-hola-b lal-mal lal-mareo lal-nombre lal-nombre-b lal-piensa lal-piensa-b lal-senala lal-senala-b lal-sorpresa lal2-achis lal2-baile1 lal2-baile2 lal2-duerme lal2-feliz lal2-feliz-b lal2-gafas lal2-gafas-b lal2-hola lal2-hola-b lal2-mal lal2-mareo lal2-piensa lal2-piensa-b lal2-senala lal2-senala-b lal2-sorpresa lal3-achis lal3-baile1 lal3-baile2 lal3-duerme lal3-feliz lal3-feliz-b lal3-gafas lal3-gafas-b lal3-hola lal3-hola-b lal3-mal lal3-mareo lal3-piensa lal3-piensa-b lal3-senala lal3-senala-b lal3-sorpresa lal4-achis lal4-baile1 lal4-baile2 lal4-duerme lal4-feliz lal4-feliz-b lal4-gafas lal4-gafas-b lal4-hola lal4-hola-b lal4-mal lal4-mareo lal4-piensa lal4-piensa-b lal4-senala lal4-senala-b lal4-sorpresa lalo_gris leo-peque-feliz leo-peque-feliz-b leo-peque-mal leo-peque-mal-b leo-peque-susto leo-teen-feliz leo-teen-feliz-b leo-teen-mal leo-teen-mal-b leo-teen-susto llave_mi llevo maletin medalla medijo moneda mp_boca_amarillo mp_boca_azul mp_boca_gris mp_boca_morado mp_boca_naranja mp_boca_rojo mp_boca_rosa mp_boca_verde mp_brazo_amarillo mp_brazo_azul mp_brazo_gris mp_brazo_morado mp_brazo_naranja mp_brazo_rojo mp_brazo_rosa mp_brazo_verde mp_cuerpo_amarillo mp_cuerpo_azul mp_cuerpo_gris mp_cuerpo_morado mp_cuerpo_naranja mp_cuerpo_rojo mp_cuerpo_rosa mp_cuerpo_verde mp_nariz_amarillo mp_nariz_azul mp_nariz_gris mp_nariz_morado mp_nariz_naranja mp_nariz_rojo mp_nariz_rosa mp_nariz_verde mp_ojo_amarillo mp_ojo_azul mp_ojo_gris mp_ojo_morado mp_ojo_naranja mp_ojo_rojo mp_ojo_rosa mp_ojo_verde mp_oreja_amarillo mp_oreja_azul mp_oreja_gris mp_oreja_morado mp_oreja_naranja mp_oreja_rojo mp_oreja_rosa mp_oreja_verde mp_pierna_amarillo mp_pierna_azul mp_pierna_gris mp_pierna_morado mp_pierna_naranja mp_pierna_rojo mp_pierna_rosa mp_pierna_verde mundo mundo-roto nam-achis nam-baile1 nam-baile2 nam-duerme nam-feliz nam-feliz-b nam-gafas nam-gafas-b nam-hola nam-hola-b nam-mal nam-mareo nam-nombre nam-nombre-b nam-piensa nam-piensa-b nam-senala nam-senala-b nam-sorpresa nevera nico-peque-feliz nico-peque-feliz-b nico-peque-mal nico-peque-mal-b nico-peque-susto nico-teen-feliz nico-teen-feliz-b nico-teen-mal nico-teen-mal-b nico-teen-susto nohagas numeros opinar ordenes p_amarillo p_azul p_blanco p_marron p_morado p_naranja p_negro p_rojo p_rosa p_verde panuelos pasados pastillas pieza pincel pinguino platano pronombres pulpo queso razones registradora relativos robot ropa rutina salud sara-peque-feliz sara-peque-feliz-b sara-peque-mal sara-peque-mal-b sara-peque-susto sara-teen-feliz sara-teen-feliz-b sara-teen-mal sara-teen-mal-b sara-teen-susto selodoy situviera sopa t_barco t_coche t_coche_rojo t_cometa t_dino t_globo t_globo_amarillo t_globo_rojo t_globo_verde t_gorra t_moto t_oso t_pato t_pelota t_pelota_azul tampon tarta telefono termometro tos-achis tos-baile1 tos-baile2 tos-duerme tos-feliz tos-feliz-b tos-gafas tos-gafas-b tos-hola tos-hola-b tos-mal tos-mareo tos-nombre tos-nombre-b tos-piensa tos-piensa-b tos-senala tos-senala-b tos-sorpresa v_barriga v_barriga-b v_cabeza v_cabeza-b v_espejo v_espejo2 v_marco v_mochila v_mochila-b v_muela v_muela-b v_nube v_nube-b v_ojo v_ojo-b v_orilla v_pie v_pie-b v_puerta v_tabla v_tablade vampiro vela vela10 viajes'.split(' ')); /* esta lista la escribe construir.py */
function precarga() {
  cargaVoz(C.voz + '-' + S.modo); const v = new Set('mal baile1 baile2 achis sorpresa mareo gafas duerme hola feliz piensa senala'.split(' ').map(p => 'curi-' + p)); JSON.stringify(C.acts, (k, x) => { if (typeof x === 'string' && (x.includes(':') ? /^[a-z]+:(mal|feliz)$/.test(x) : DIBUJOS.has(x = x.split('*')[0]))) v.add(x); return x; });
  for (const q of ['leo', 'ana', 'nico', 'sara']) if (v.has(q + ':mal')) v.add(q + ':feliz');
  (precarga.l = precarga.l || {})[S.modo] = [...v].flatMap(x => BOCA.test(x) ? [src(x), x.includes(':') ? src(x).replace('.webp', '-b.webp') : src(x + '-b')] : [src(x)]).map(u => { const i = new Image(); i.src = u; if (i.decode) i.decode().catch(() => { }); return i; });
}
function pinta() { document.body.classList.toggle('teen', S.modo === 'teen'); $$('.modos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === S.modo)); $('#est').textContent = '★ ' + S.hechas.size + ' / ' + C.acts.length; if (S.act !== null || precarga.l) precarga.l && !precarga.l[S.modo] && precarga(); }
/* escenario: Curi a la izquierda, el juego a la derecha */
const curi = (t, p) => { POSE = p || 'hola'; OCUP = false; return `<aside class="lado"><div class="globo"><div id="cu">${md(t)}</div></div><button id="act" aria-label="Tocar al personaje">${im('curi-' + POSE)}</button></aside>`; };
const di = t => { const c = $('#cu'); if (c) { c.innerHTML = md(t); mueve(c.parentNode, [{ transform: 'scale(.94)' }, { transform: 'none' }], { duration: 420, easing: MUELLE }); } };
const vivo = () => { const a = act(); if (a) { a.onclick = () => gag('toca'); mueve(a, [{ transform: 'translateX(-240px) rotate(-16deg)' }, { transform: 'none' }], { duration: 900, easing: MUELLE }); } OCIO = performance.now(); };

function portada() {
  limpiaT(); S.act = null; const i = C.intro[S.modo];
  $('#m').innerHTML = `<div class="portada"><button id="act" aria-label="Tocar al personaje">${im('curi-hola')}</button><div><h1>${C.titulo}</h1><p class="sub">${i}</p><form id="f"><label for="nom">¿Cómo te llamas?</label><div class="fila"><input id="nom" maxlength="18" autocomplete="off" value="${esc(S.nombre).replace(/"/g, '&quot;')}" placeholder="Tu nombre"><button class="gr barro">¡Empezamos!</button></div></form></div></div><span id="cu" hidden></span>`;
  POSE = 'hola'; OCUP = false; act().onclick = () => gag('toca'); mueve(act(), [{ transform: 'translateY(420px) scale(.8,1.2)' }, { transform: 'none' }], { duration: 1100, easing: MUELLE }); entra($$('.portada h1,.portada .sub,.portada form'), 90);
  $('#f').onsubmit = e => { e.preventDefault(); S.nombre = $('#nom').value.trim(); const ir = () => { menu(); habla(C.saludo, 'curi'); }; window.arranque ? arranque(ir) : ir(); };
}
const COL = ['#FFD45E', '#FFA9BE', '#A6DDFB', '#B6EBC6', '#D3C1FF', '#FFC29A', '#9FE8DE', '#F6E3A1'];
function menu() {
  limpiaT(); S.act = -1; pinta(); const todo = S.hechas.size >= C.acts.length;
  $('#m').innerHTML = `<div class="esc">${curi(todo ? '¡Lo has conseguido, ' + quien() + '! Abre el final.' : C.saludo, todo ? 'feliz' : 'senala')}<div class="menu">${C.acts.map((a, k) => `<button class="barro ${S.hechas.has(k) ? 'hecha' : ''}" style="--c:${COL[k % 8]}" data-k="${k}">${im(S.bichos && S.bichos[k] ? 'a_' + S.bichos[k] : a.ico)}<b>${k + 1}. ${a.t}</b><span>${a.d}</span><i>${S.hechas.has(k) ? '★' : a.min + ' min'}</i></button>`).join('')}<button class="barro fin ${todo ? 'listo' : ''}" id="ce" ${todo ? '' : 'disabled'}>${im(C.n === 4 ? 'medalla' : 'pasados')}<b>${C.n === 4 ? 'Gran final y certificado' : 'Final del episodio'}</b><span>${todo ? '¡Ábrelo!' : S.hechas.size + ' de ' + C.acts.length + ' estrellas'}</span></button><button class="barro fin" id="pl">${im('hoy')}<b>Plan de clase</b><span>Para el profe</span></button></div></div>`;
  vivo(); entra($$('.menu>button'), 35); $$('.menu button[data-k]').forEach(b => b.onclick = () => { FX.pop(); juega(+b.dataset.k); }); $('#ce').onclick = final; $('#pl').onclick = plan;
}
function juega(k) {
  limpiaT(); S.act = k; RACHA = 0; const a = C.acts[k], d = Object.assign({}, a.datos || {}, a[S.modo] || {}); TOT = d.n || (d.items || []).length;
  $('#m').innerHTML = `<div class="cab"><button class="bt barro" id="vm">← Menú</button><h2>${k + 1}. ${a.t}</h2><span class="p" id="pn"></span><div class="pb"><div id="pb"></div></div></div><div class="esc">${curi(d.bo || a.bo, a.pose || 'senala')}<section><div class="nota">${a.nota}</div><div class="orden">${a.orden}</div><div class="z" id="z"></div></section></div>`;
  $('#vm').onclick = menu; prog(0); vivo(); JUEGOS[a.tipo]($('#z'), d); if (a.tipo !== 'cuento') entra($('#z').children, 70); if (!HAB) habla(d.bo || a.bo, 'curi'); scrollTo(0, 0);
}
function cerrar(t) {
  sigue(() => {
    limpiaT(); S.hechas.add(S.act); pinta(); sFin(); const v = document.createElement('div'); v.className = 'velo'; const u = S.hechas.size >= C.acts.length;
    v.innerHTML = `<div class="pan" role="dialog" aria-modal="true"><div class="bai">${im('curi-baile1')}${im('curi-baile2')}</div><h2>${t || '¡Una estrella más!'}</h2><div class="fila" style="justify-content:center"><button class="gr barro" id="fin">${u ? 'Ver el final' : 'Seguir'}</button></div></div>`;
    document.body.append(v); mueve(v.firstChild, [{ transform: 'translateY(-80vh) rotate(-14deg)' }, { transform: 'none' }], { duration: 950, easing: MUELLE }); confeti(); const ya = () => { v.remove(); u ? final() : menu(); }; $('#fin').onclick = ya; if (window.caja) caja(v, ya, u);
  }, 900);
}
/* confeti en lienzo: cien papeles sin frenar la página */
function confeti(n = 130) {
  if (LENTO) return; const c = document.createElement('canvas'), x = c.getContext('2d'); c.className = 'lienzo'; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
  const P = Array.from({ length: n }, (_, i) => ({ x: c.width * (i % 2 ? .02 : .98), y: c.height * .75, vx: (i % 2 ? 1 : -1) * (3 + Math.random() * 13), vy: -10 - Math.random() * 15, r: Math.random() * 6, g: Math.random() * .3 - .15, w: 8 + Math.random() * 9, c: COL[i % 7] })); let a = 0, t0 = 0;
  (function f(t) { const k = Math.min(3, (t - (a || t)) / 16.7); a = t; t0 = t0 || t; x.clearRect(0, 0, c.width, c.height); for (const p of P) { p.vy += .42 * k; p.vx *= 1 - .012 * k; if (p.vy > 5) p.vy = 5; p.x += (p.vx + Math.sin(p.r) * 1.2) * k; p.y += p.vy * k; p.r += p.g * k; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, Math.cos(p.r * 2)); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.w / 3, p.w, p.w * .66); x.restore(); } if (t - t0 < 4200) requestAnimationFrame(f); else c.remove(); })(0);
}
function plan() {
  limpiaT(); S.act = -1; const m = C.acts.reduce((s, a) => s + a.min, 0);
  $('#m').innerHTML = `<div class="pan plan" style="max-width:none"><h2>Plan de clase · ${m} minutos</h2><h3>Objetivo</h3><p>${C.puede}</p><h3>Antes de empezar</h3><p>${C.antes}</p><h3>Recorrido</h3><table>${C.acts.map((a, k) => `<tr><td>${k + 1}. ${a.t}<br>${a.min} min</td><td>${a.nota}</td></tr>`).join('')}</table><h3>Peque o Teen</h3><p>${C.edad}</p><h3>Si falta tiempo</h3><p>${C.corto}</p><div class="fila" style="margin-top:18px"><button class="gr barro" id="vm">Volver al menú</button><button class="gr bl barro" id="ab">${C.n === 4 ? 'Ir al final y al certificado' : 'Ir al final del episodio'}</button></div></div>`;
  $('#vm').onclick = menu; $('#ab').onclick = final;
}

/* ─────────── JUEGOS ─────────── */
const btn = (t, x, c) => `<button class="op barro ${c || ''}" data-x="${x}">${t}</button>`;
/* pregunta genérica: opciones hasta acertar. ops: [texto…], la primera es la buena */
/* si solo una respuesta lleva color, el color la delata: entonces, todas sin color */
const parejo = L => L.every(o => /[{\[]/.test(o)) ? md : o => esc(pl(o));
function elige(box, ops, buena, ayuda, luego, html) {
  const M = html || parejo(ops); let ya = false; box.innerHTML = baraja(ops.map((o, i) => [o, i])).map(([o, i]) => btn(M(o), i)).join('');
  [...box.children].forEach(b => b.onclick = () => { if (ya || b.disabled) return; if (+b.dataset.x === buena) { ya = true; b.classList.add('si'); sOk(); chispas(b); luego(ops[buena]); } else { b.classList.add('no', 'fuera'); b.disabled = true; sMal(); msg(typeof ayuda === 'function' ? ayuda(+b.dataset.x) : ayuda || 'Casi. Prueba otra.'); } });
}
const carap = (q, c) => q.startsWith('a_') ? q : q + c;
/* cada parte del cuerpo duele a su manera */
function dolor(p, b) {
  const f = $('.per .fig'); if (!f) return; if (f.firstChild.src.includes('-mal')) { b.innerHTML = '<i class="curita"></i>'; const s = new Image(); s.src = f.firstChild.src.replace('-mal', '-susto'); s.className = 'susto'; f.append(s); T(() => s.remove(), 700); }
  const K = { cabeza: [['50% 60%', 'scale(1.35)'], 'scale(.92)', 'scale(1.12)'], ojos: [['50% 30%', 'scale(1.2,.85)'], 'scale(.9,1.12)', 'scale(1.06)'], pies: [['50% 100%', 'translateY(-60px) rotate(-8deg)'], 'none', 'translateY(-38px) rotate(8deg)'], pierna: [['50% 100%', 'translateY(-46px) rotate(12deg)'], 'none', 'translateY(-26px) rotate(-9deg)'], barriga: [['50% 60%', 'scale(1.32,.86)'], 'scale(.82,1.1)', 'scale(1.18,.94)'], mano: [['80% 60%', 'rotate(-17deg)'], 'rotate(14deg)', 'rotate(-9deg)'], brazo: [['80% 60%', 'rotate(-17deg)'], 'rotate(14deg)', 'rotate(-9deg)'] }[p] || [['50% 90%', 'translateX(-15px)'], 'translateX(15px)', 'translateX(-12px)'];
  f.style.transformOrigin = K[0][0]; mueve(f, [{ transform: 'none' }, { transform: K[0][1] }, { transform: K[1] }, { transform: K[2] }, { transform: 'none' }], { duration: 850 });
}
/* todo lo que se dice en voz alta en cada juego: [texto, quién]. Lo usa voces.py para grabar. */
const VOCES = {
  cuento: d => d.items.map(s => [s.t, s.q || (s.img[0].includes(':') ? s.img[0].split(':')[0] : 'curi')]),
  cuerpo: d => d.items.map(i => [i[2], d.quien]), dos: d => d.items.map(i => [i[3] || i[0], 'voz']), fabrica: d => d.items.map(i => [i[0].split('|').join(' '), 'voz']),
  atrapa: d => d.items.flatMap(r => [r.busca, ...r.si]).map(t => [t, 'voz']), trampa: d => d.items.map(i => [i[1], 'voz']), hueco: d => d.items.map(i => [i[0].replace('___', i[1][0]), 'voz']), memo: d => d.items.map(i => [i[0], 'voz']),
  cestas: d => d.items.map(i => [i[3], 'voz']), oye: d => d.items.map(i => [i[0], 'voz']), une: d => d.items.map(i => [i[4], 'voz']), jefe: d => d.items.map(i => [i[0].replace('___', i[1][0]), 'voz']), fusion: () => [], ruleta: d => d.items.map(i => [i[2], 'voz']), duelo: d => d.items.map(i => [i[1], 'voz']),
  chat: d => d.items.flatMap(i => [[i[0], 'curi'], [i[1][0], 'voz']]), decide: d => d.items.flatMap(i => [[i[1], 'voz'], [i[2][0], 'voz']]), consulta: d => d.items.flatMap(p => [[p.dice, p.q], [p.consejo[0], 'voz']]), habla: () => [], maquina: d => d.tiras.flat().map(x => [x[0], 'curi'])
};
let vocesDe = (c, m) => [[c.saludo, 'curi'], ...['mal', 'toca'].flatMap(k => (c.fr || FR)[m][k].map(t => [t, 'curi'])), ...Object.entries(c.abs || {}).map(([q, t]) => [t, 'a_' + q]), ...c.acts.flatMap(a => { const d = Object.assign({}, a.datos || {}, a[m] || {}); return [[d.bo || a.bo, 'curi'], ...VOCES[a.tipo](d)]; })];
const EMO = { peque: ['como un robot', 'muy, muy bajito', 'llorando', 'cantando', 'como un monstruo', 'riéndote', 'con la nariz tapada'], teen: ['como en una telenovela', 'como un narrador de fútbol', 'susurrando un secreto', 'rapeando', 'como un robot sin batería', 'como tu abuela', 'a cámara lenta'] };
const JUEGOS = {
  /* tragaperras de disparates: tres tiras y una forma de decirlo. En las dos últimas el final lo inventa el alumno */
  maquina(z, d) {
    TOT = 5; prog(0); let n = 0, gira = false, sal = []; const M = baraja(EMO[S.modo]), P = d.tiras.map(baraja), usa = [0, 0, 0];
    z.innerHTML = `<div class="maq barro"><div class="tiras">${d.tiras.map((t, k) => `<div class="tira"><div class="cinta">${im(t[0][1])}<b>${['¿Quién?', '¿Qué?', '¿Y…?'][k]}</b></div></div>`).join('')}</div><button class="palanca" id="pa" aria-label="Tirar de la palanca"><i></i></button></div><div class="fr" id="fr" style="color:var(--fuerte);min-height:2.4em"></div><div class="ops" id="o"><button class="gr barro" id="ti">¡Tira de la palanca!</button></div>`;
    const tira = () => {
      if (gira) return; gira = true; FX.sube(); mueve($('#pa i'), [{ transform: 'none' }, { transform: 'translateY(96px)', offset: .35 }, { transform: 'none' }], { duration: 700 }); $('#fr').innerHTML = ''; $('#o').innerHTML = ''; const inv = n >= 3; let quedan = 3;
      sal = P.map((t, k) => t[usa[k]++ % t.length]); $$('.cinta').forEach((c, k) => { const fila = [...Array(7)].map((_, i) => d.tiras[k][(i + n) % d.tiras[k].length]), f = k === 2 && inv ? ['¿…?', 'curi-sorpresa'] : sal[k]; c.innerHTML = [f, ...fila].map(x => `<div>${im(x[1])}<b>${md(x[0])}</b></div>`).join(''); const h = c.parentNode.clientHeight; const fin = () => { c.innerHTML = `${im(f[1])}<b>${md(f[0])}</b>`; FX.plof(); mueve(c.parentNode, [{ transform: 'none' }, { transform: 'translateY(9px)' }, { transform: 'none' }], { duration: 260 }); if (!--quedan) listo(inv); }; if (LENTO) return fin(); c.animate([{ transform: `translateY(${-h * 7}px)` }, { transform: 'none' }], { duration: 1000 + k * 520, easing: 'cubic-bezier(.12,.6,.25,1.03)' }).onfinish = fin; for (let i = 0; i < 9 + k * 4; i++) T(FX.tic, i * 105); });
    };
    const listo = inv => {
      gira = false; const T3 = sal.slice(0, inv ? 2 : 3).map(x => x[0]); $('#fr').innerHTML = `<span>${T3.map(x => `<span>${md(x)}</span>`).join(' ')}</span>${inv ? ' <span class="hueco">¡invéntalo!</span>' : ''}<small>Dilo ${M[n % M.length]}</small>`; entra($$('#fr'), 0); habla(T3, 'curi'); $$('.tira').forEach((t, k) => mueve(t.querySelector('.cinta img,.cinta .fig'), [{ transform: 'none' }, { transform: `rotate(${k % 2 ? 13 : -13}deg) scale(1.12)` }, { transform: `rotate(${k % 2 ? -13 : 13}deg) scale(1.12)` }, { transform: 'none' }], { duration: 520, iterations: 3 }));
      $('#o').innerHTML = '<button class="gr ver barro" id="si">¡Lo dijo!</button><button class="gr bl barro" id="oy">Escuchar</button><button class="gr bl barro" id="ri">¡Nos hemos reído!</button>'; $('#oy').onclick = () => habla(T3, 'curi');
      $('#ri').onclick = e => { e.currentTarget.disabled = true; calla(); FX.risa(); T(FX.risa, 900); confeti(40); actua('baile', '¡Ja, ja, ja!'); }; $('#si').onclick = () => { sOk(); prog(++n); if (n >= TOT) { $('#o').innerHTML = ''; cerrar(d.fin); } else tira(); };
    };
    $('#pa').onclick = () => { if ($('#ti')) tira(); }; $('#ti').onclick = tira;
  },
  /* explicación animada: escenas [{img:[], t, b, op?:[…]}] */
  cuento(z, d) {
    let i = 0; TOT = d.items.length; const ver = () => {
      const s = d.items[i]; z.innerHTML = `<div class="pan"><div class="imgs ${s.fx || ''}">${s.img.map((g, k) => im(g, k && !g.includes(':') ? 'ch' : '')).join('')}</div><p class="fr" style="margin-top:12px">${md(s.t)}</p>${s.x ? `<p class="fr" style="font-size:clamp(19px,2.2vw,27px);margin-top:8px;font-weight:500">${md(s.x)}</p>` : ''}<div class="msg" id="msg"></div><div class="ops" id="o"></div></div><div class="fila"><button class="gr bl barro" id="at" ${i ? '' : 'disabled'}>Atrás</button><button class="gr bl barro" id="oy">Escuchar</button><button class="gr barro" id="sg">${i === TOT - 1 ? '¡Entendido!' : 'Siguiente'}</button></div>`;
      di(s.b); const Q = z.querySelector('.fig'), q = s.q || (s.img[0].includes(':') ? s.img[0].split(':')[0] : 'curi'); entra(z.querySelectorAll('.imgs>*'), 130); if (s.cae && Q) cae(z, s.cae, Q).then(() => { if (HAB === null) habla(s.t, q); }); else habla(s.t, q); const di2 = () => habla(s.t, q); prog(i + (s.op ? 0 : 1));
      if (s.op) { $('#sg').disabled = true; elige($('#o'), s.op, 0, s.ay, () => { msg(bien() + ' ' + (s.ok || '')); $('#sg').disabled = false; prog(i + 1); }); }
      $('#at').onclick = () => { i--; ver(); }; $('#oy').onclick = di2; $('#sg').onclick = () => { if (++i >= TOT) { $('#sg').disabled = true; i = TOT - 1; cerrar(d.fin); } else ver(); };
    }; ver();
  },
  /* tocar partes del cuerpo. oye:true → escucha y busca */
  cuerpo(z, d) {
    const P = PUNTOS[d.quien + '-' + S.modo + (d.pose ? '-' + d.pose : '')]; let n = 0, orden = baraja(d.items), ya = new Set();
    z.innerHTML = `<div class="dos-col grande"><div class="per">${im(d.quien + ':' + (d.pose || 'mal'))}${d.items.map(it => `<button class="pt" data-p="${it[0]}" aria-label="${d.oye ? 'punto' : it[1]}" style="left:${P[it[0]][0]}%;top:${P[it[0]][1]}%"></button>`).join('')}</div><div class="pan"><div class="fr" id="fr">${d.oye ? '' : 'Toca un punto rojo'}</div><div class="msg" id="msg"></div>${d.oye ? '<div class="ops"><button class="op barro" id="ot">Escuchar otra vez</button><button class="op barro" id="lee">Leer la frase</button></div>' : ''}<div class="lista" id="l"></div></div></div>`;
    const ap = it => { ya.add(it[0]); $(`.pt[data-p=${it[0]}]`).classList.add('hecho'); $('#l').insertAdjacentHTML('beforeend', `<span>${pl(it[1])}</span>`); prog(++n); if (n === TOT) cerrar(d.fin); };
    const pide = () => { if (n < TOT) { $('#fr').innerHTML = d.que || '¿Dónde le duele?'; habla(orden[n][2], d.quien); } };
    if (d.oye) { pide(); $('#ot').onclick = () => habla((orden[n] || orden[TOT - 1])[2], d.quien, .85); $('#lee').onclick = () => { if (n < TOT) $('#fr').innerHTML = md(orden[n][2]); }; }
    $$('.pt').forEach(b => b.onclick = () => {
      const it = d.items.find(x => x[0] === b.dataset.p);
      if (!d.oye) { $('#fr').innerHTML = md(it[2]); FX.boing(); dolor(it[0], b); habla(it[2], d.quien); if (!ya.has(it[0])) ap(it); return; }
      if (n >= TOT || ya.has(it[0])) return;
      if (it[0] === orden[n][0]) { sOk(); dolor(it[0], b); chispas(b); $('#fr').innerHTML = md(it[2]); msg(bien()); ap(it); T(pide, 1500); } else { sMal(); msg('Eso es ' + it[1] + '. Escucha otra vez.'); sigue(() => { if (!HAB) habla(orden[n][2], d.quien, .85); }, 600); }
    });
  },
  /* semáforo de dos botones con reloj */
  dos(z, d) {
    const L = baraja(d.items); z.classList.add('gig'); let n = 0, racha = 0, rel, lim = d.seg * 1000, t0, ok;
    z.innerHTML = `<div class="cosa" id="co"></div><div class="reloj"><div id="rj"></div></div><div class="ops" style="gap:24px">${d.bot.map((b, i) => `<button class="op barro bb" data-i="${i}" style="min-width:min(260px,40vw);--c:${['#FF9AA2', '#9CC4FF'][i]}">${esc(b)}</button>`).join('')}</div><div class="msg" id="msg"></div>`;
    const sig = () => { ok = false; const it = L[n]; $('#co').innerHTML = (it[2] ? im(it[2]) : '') + `<div class="pan fr" style="width:auto">${md(it[0])}</div>`; t0 = performance.now();  if (rel) rel.cancel(); rel = $('#rj').animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: lim, fill: 'forwards' }); entra($('#co').children, 90); };
    $$('.bb').forEach(b => b.onclick = () => { if (ok) return; const it = L[n]; if (+b.dataset.i === it[1]) { ok = true; rel.pause(); chispas(b); racha = performance.now() - t0 < lim ? racha + 1 : 1; sOk(); b.classList.add('si'); $('#co .pan').innerHTML = md(it[3] || it[0]); habla(it[3] || it[0]); msg(racha > 2 ? '¡Racha de ' + racha + '!' : bien()); prog(++n); sigue(() => { b.classList.remove('si'); if (n < TOT) { msg(''); sig(); } else cerrar(d.fin); }, 1100); } else { racha = 0; sMal(); b.classList.add('no'); T(() => b.classList.remove('no'), 450); msg(d.ay); } });
    sig();
  },
  /* ordenar palabras: items ['frase con | separadores', imagen] */
  fabrica(z, d) {
    let n = 0; const sig = () => { const [f, g] = d.items[n], W = f.split('|'); let puesto = [];
      z.innerHTML = `<div class="pan">${g ? `<div class="imgs">${/\*|^m_/.test(g) ? im(g) : `<img src="${src(g)}" alt="" style="height:min(24vh,190px)">`}</div>` : ''}<div class="via" id="v"></div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div>`;
      const mez = (() => { let m; do m = baraja(W.map((w, i) => i)); while (m.every((v, i) => v === i)); return m; })();
      const pin = () => flip('#v .op,#o .op', () => { $('#v').innerHTML = puesto.map(i => btn(parejo(W)(W[i]), i)).join(''); $('#o').innerHTML = mez.filter(i => !puesto.includes(i)).map(i => btn(parejo(W)(W[i]), i)).join('');
        $$('#o .op').forEach(b => b.onclick = () => { puesto.push(+b.dataset.x); tono(380 + puesto.length * 60, .08); pin(); if (puesto.length === W.length) { const s = puesto.map(i => W[i]).join(' '); if (s === W.join(' ')) { sOk(); $$('#v .op').forEach((b, k) => { b.classList.add('si'); b.disabled = true; mueve(b, [{ transform: 'none' }, { transform: 'translateY(-24px) rotate(-5deg)' }, { transform: 'none' }], { duration: 420, delay: k * 110 }); }); chispas($('#v'), 18); habla(s); msg(bien()); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1500); } else { sMal(); msg('Mira el orden. Toca una palabra para quitarla.'); } } });
        $$('#v .op').forEach(b => b.onclick = () => { puesto = puesto.filter(i => i !== +b.dataset.x); FX.pop(); pin(); }); }); pin(); entra(z.querySelectorAll('.imgs img,#o .op'), 60); }; sig();
  },
  /* atrapar los buenos: rondas [{busca, si:[], no:[], n}] */
  atrapa(z, d) {
    TOT = d.items.reduce((s, r) => s + r.n, 0); prog(0); let n = 0, r = 0, c = 0, G = [], ult = 0, ant = 0, bolsa = [];
    z.innerHTML = `<div class="fr" id="bu" style="color:var(--fuerte)"></div><div class="campo" id="ca"></div><div class="msg" id="msg"></div>`; const ca = $('#ca'), ron = () => { $('#bu').innerHTML = md(d.items[r].busca); habla(d.items[r].busca); };
    const crea = () => { const R = d.items[r], hay = G.some(g => g.ok && !g.f), ok = !hay || Math.random() < .5; if (!bolsa.length) bolsa = [baraja(R.si), baraja(R.no)]; const l = bolsa[ok ? 0 : 1]; if (!l.length) { bolsa[ok ? 0 : 1] = baraja(ok ? R.si : R.no); return crea(); } const w = l.pop(), b = document.createElement('button'); b.className = 'gota barro'; b.innerHTML = md(w); ca.append(b); const g = { b, ok, w, y: -70, x: Math.random() * Math.max(10, ca.clientWidth - b.offsetWidth - 10) + 5, v: ca.clientHeight / d.seg * (.85 + Math.random() * .3), a: Math.random() * 6 };
      b.style.transform = `translate(${g.x}px,-70px)`; b.onpointerdown = b.onclick = () => { if (g.f) return; if (g.ok) { g.f = 1; b.classList.add('si'); FX.pop(); gag('bien'); chispas(b); mueve(b, [{ transform: b.style.transform }, { transform: b.style.transform + ' scale(1.5)', opacity: 0 }], { duration: 380 }); habla(w); prog(++n); c++; T(() => b.remove(), 420); if (n === TOT) { cancelAnimationFrame(RAF); return cerrar(d.fin); } if (c >= R.n) { c = 0; r++; bolsa = []; G.forEach(g => { g.f = 1; g.b.remove(); }); G = []; ron(); } } else { g.f = 1; b.classList.add('no'); sMal(); msg(d.ay); T(() => b.remove(), 500); } }; G.push(g); };
    const f = t => { const dt = Math.min(.05, (t - (ant || t)) / 1000); ant = t; if (t - ult > d.cada) { ult = t; if (G.length < 6) crea(); } G = G.filter(g => { if (g.f) return false; g.y += g.v * dt; if (g.y > ca.clientHeight) { g.b.remove(); return false; } g.b.style.transform = `translate(${g.x + Math.sin(t / 700 + g.a) * 14}px,${g.y}px)`; return true; }); RAF = requestAnimationFrame(f); }; ron(); RAF = requestAnimationFrame(f);
  },
  /* tocar la palabra equivocada: ['El|error*|aquí', 'frase buena', 'por qué'] */
  trampa(z, d) {
    let n = 0; const sig = () => { const [f, buena, pq] = d.items[n]; let ya = false; z.innerHTML = `<div class="pan gran"><div class="ops" id="o">${f.split('|').map(w => btn(esc(w.replace('*', '')), w.includes('*') ? 1 : 0)).join('')}</div><div class="fr" id="fr" style="min-height:1.3em;margin-top:18px"></div><div class="msg" id="msg">Hay una palabra mal. ¿Cuál es?</div></div>`;
      $$('#o .op').forEach(b => b.onclick = () => { if (ya) return; if (+b.dataset.x) { ya = true; sOk(); b.classList.add('no'); mueve(b, [{ transform: 'none' }, { transform: 'translateY(-60px) rotate(30deg)', offset: .3 }, { transform: 'translate(90px,90vh) rotate(300deg)' }], { duration: 1000, easing: 'ease-in', fill: 'forwards' }); FX.baja(); $('#fr').innerHTML = md(buena); habla(buena); msg(pq); prog(++n); z.insertAdjacentHTML('beforeend', '<button class="gr barro" id="sg">Siguiente</button>'); $('#sg').onclick = () => { $('#sg').remove(); n < TOT ? sig() : cerrar(d.fin); }; if (n === TOT) { $('#sg').remove(); T(() => cerrar(d.fin), 1600); } } else { sMal(); b.classList.add('fuera'); msg('Esa está bien. Busca otra.'); } }); }; sig();
  },
  /* frase con hueco: ['Me ___ la cabeza', ['duele','duelen'], imagen, ayuda] · la primera opción es la buena */
  hueco(z, d) {
    let n = 0; z.innerHTML = `<div class="pan">${`<div class="ruta-j"><img src="${src(d.movil || 'curi-senala')}" id="mv" alt="" style="left:1%"><img class="meta" src="${src(d.meta)}" alt=""></div>`}<div class="imgs" id="g"></div><div class="fr" id="fr" style="margin:10px 0 16px"></div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div>`;
    const pista = z.querySelector('.ruta-j'), mv = $('#mv'); let px = 0; const corre = k => { const x = k * (pista.clientWidth * .82), p0 = px; px = x; mv.style.transform = `translateX(${x}px)`; FX.aire(); mueve(mv, [0, 1, 2, 3, 4, 5, 6].map(i => ({ transform: `translate(${p0 + (x - p0) * i / 6}px,${i % 2 ? -13 : 0}px) rotate(${i % 2 ? 9 : -4}deg)` })), { duration: 900, easing: 'linear' }); }; const sig = () => { const [f, ops, g, ay] = d.items[n]; msg(''); $('#g').innerHTML = g ? (/\*|^m_/.test(g) ? im(g) : `<img src="${src(g)}" alt="" style="height:min(19vh,150px)">`) : ''; $('#fr').innerHTML = md(f).replace('___', '<span class="hueco">?</span>'); elige($('#o'), ops, 0, ay || d.ay, o => { const s = f.replace('___', '{' + o + '}'); $('#fr').innerHTML = md(s); habla(s); msg(bien()); prog(++n); corre(n / TOT); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1300); }); }; sig();
  },
  /* parejas imagen + palabra */
  memo(z, d) {
    const vuelta = (e, f) => { if (LENTO) return f(); e.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 130, easing: 'ease-in' }).onfinish = () => { f(); e.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'none' }], { duration: 320, easing: MUELLE }); }; };
    const L = baraja(d.items.flatMap((p, i) => [{ i, h: im(p[1]) }, { i, h: esc(p[0]), t: p[0] }])); let ab = [], n = 0, inten = 0;
    z.innerHTML = `<div class="memo" style="--cols:${d.items.length > 6 ? 7 : 6}">${L.map((c, k) => `<button class="barro tapa" data-k="${k}" aria-label="Carta ${k + 1}"></button>`).join('')}</div><div class="msg" id="msg"></div>`;
    $$('.memo button').forEach(b => b.onclick = () => { if (ab.length > 1 || !b.classList.contains('tapa')) return; const c = L[b.dataset.k]; b.classList.remove('tapa'); vuelta(b, () => { if (!b.classList.contains('par')) { if (!ab.includes(b)) return; b.className = 'barro ab'; } b.innerHTML = c.h; }); if (c.t) habla(c.t); else FX.pop(); ab.push(b); if (ab.length < 2) return; inten++; const [x, y] = ab, ok = L[x.dataset.k].i === L[y.dataset.k].i; T(() => { if (ok) { sOk(); chispas(y); x.className = y.className = 'barro par'; [x, y].forEach(e => mueve(e, [{ transform: 'none' }, { transform: 'scale(1.16) rotate(-5deg)' }, { transform: 'none' }], { duration: 450 })); msg('{' + d.items[c.i][0] + '} · ahora dilo tú'); habla(d.items[c.i][0]); prog(++n); if (n === TOT) cerrar('¡En ' + inten + ' intentos!'); } else { FX.prrt(); [x, y].forEach(e => vuelta(e, () => { e.className = 'barro tapa'; e.innerHTML = ''; })); } ab = []; }, ok ? 450 : 1100); });
  },
  /* clasificar en cestas: items [texto, cesta, imagen, frase] */
  cestas(z, d) {
    const L = baraja(d.items); let n = 0, ya; z.innerHTML = `<div class="cosa" id="co"></div><div class="cestas">${d.cestas.map((c, i) => `<button class="cesta barro" data-i="${i}" style="--c:${d.unColor || ['#D93A45', '#2F6FE4', '#1F9D63'][i]}">${c}<small></small></button>`).join('')}</div><div class="msg" id="msg"></div>`;
    const sig = () => { ya = false; $('#co').remove(); z.insertAdjacentHTML('afterbegin', `<div class="cosa" id="co">${L[n][2] ? im(L[n][2]) : ''}<div class="pan fr" style="width:auto;padding:10px 34px 16px">${esc(L[n][0])}</div></div>`); };
    $$('.cesta').forEach(b => b.onclick = () => { if (ya) return; const it = L[n]; if (+b.dataset.i === it[1]) { ya = true; sOk(); { const g = $('#co>*:first-child'), a = g.getBoundingClientRect(), c = b.getBoundingClientRect(), k = g.cloneNode(true); k.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;margin:0;z-index:8`; document.body.append(k); const f = () => { k.remove(); FX.plof(); mueve(b, [{ transform: 'none' }, { transform: 'scale(1.1,.82)' }, { transform: 'none' }], { duration: 380 }); chispas(b, 9); }; if (LENTO) f(); else k.animate([{ transform: 'none' }, { transform: `translate(${(c.left + c.width / 2 - a.left - a.width / 2) * .5}px,-90px) scale(.8) rotate(160deg)`, offset: .45 }, { transform: `translate(${c.left + c.width / 2 - a.left - a.width / 2}px,${c.top + c.height / 2 - a.top - a.height / 2}px) scale(.15) rotate(360deg)` }], { duration: 620, easing: 'ease-in-out' }).onfinish = f; } $('#co .pan').innerHTML = md(it[3]); habla(it[3]); if (it[2]) b.querySelector('small').insertAdjacentHTML('beforeend', im(it[2])); msg(bien()); prog(++n); sigue(() => { if (n < TOT) { msg(''); sig(); } else cerrar(d.fin); }, 1300); } else { sMal(); b.animate([{ transform: 'translateX(-9px)' }, { transform: 'translateX(9px)' }, { transform: 'none' }], 280); msg(d.ay); } }); sig();
  },
  /* escuchar y elegir imagen: items [frase, imagen] */
  oye(z, d) {
    const L = baraja(d.items); let n = 0; z.innerHTML = `<div class="fila"><button class="gr barro" id="ot">Escuchar</button><button class="gr bl barro" id="lee">Leer</button></div><div class="fr" id="fr" style="color:var(--fuerte);min-height:1.3em"></div><div class="ops" id="o"></div><div class="msg" id="msg"></div>`;
    $('#ot').onclick = () => habla(L[Math.min(n, TOT - 1)][0], 'voz', .85); $('#lee').onclick = () => $('#fr').innerHTML = md(L[Math.min(n, TOT - 1)][0]);
    const sig = () => { const it = L[n]; $('#fr').innerHTML = ''; msg(''); habla(it[0]); const ot = baraja(d.items.filter(x => x[1] !== it[1])).slice(0, S.modo === 'teen' ? 3 : 2); elige($('#o'), [it].concat(ot), 0, 'Escucha otra vez.', () => { $('#fr').innerHTML = md(it[0]); msg(bien()); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1100); }, o => im(o[1])); entra($$('#o .op'), 80); }; sig();
  },
  /* unir columnas: [imagen, texto izq, texto der] */
  une(z, d) {
    let a = null, n = 0; const A = baraja(d.items), B = baraja(d.items); z.innerHTML = `<div class="une">${A.map((x, i) => `<button class="barro l" data-i="${d.items.indexOf(x)}">${im(x[0])}<span>${x[1]}</span></button><button class="barro r" data-i="${d.items.indexOf(B[i])}">${im(B[i][3])}<span>${B[i][2]}</span></button>`).join('')}</div><div class="msg" id="msg">Toca un problema y su remedio.</div>`;
    $$('.une button').forEach(b => b.onclick = () => { if (b.disabled) return; if (!a || a.classList.contains('l') === b.classList.contains('l')) { if (a) a.classList.remove('sel'); a = b; b.classList.add('sel'); tono(420, .08); return; } const o = a; a = null; o.classList.remove('sel'); if (o.dataset.i === b.dataset.i) { sOk(); [o, b].forEach(e => { e.style.setProperty('--c', COL[n]); e.disabled = true; }); const it = d.items[b.dataset.i]; msg(it[4]); habla(it[4]); prog(++n); if (n === TOT) cerrar(d.fin); } else { sMal(); msg('¡Uy, ese remedio no sirve!'); } });
  },
  /* ruleta: hablar y el profe decide. items [imagen, pista, modelo] */
  ruleta(z, d) {
    const N = d.items.length, g = 360 / N; TOT = d.n; prog(0); let rot = 0, n = 0, gira = false, pend = [];
    z.innerHTML = `<div class="dos-col"><div class="rul"><div class="d" id="d" style="background:conic-gradient(${d.items.map((_, i) => `${COL[i % 8]} ${i * g}deg ${(i + 1) * g}deg`).join(',')})">${d.items.map((it, i) => { const a = (i + .5) * g * Math.PI / 180; return `<img src="${src(it[0].split("*")[0])}" alt="" style="left:${50 + 33 * Math.sin(a)}%;top:${50 - 33 * Math.cos(a)}%">`; }).join('')}</div><i class="fl"></i></div><div class="pan"><div class="fr" id="fr">Gira la ruleta</div><div class="msg" id="msg"></div><div class="ops" id="o"></div></div></div>`;
    const gb = () => { $('#o').innerHTML = '<button class="gr barro" id="gi">¡Girar!</button>'; $('#gi').onclick = () => { if (gira) return; gira = true; $('#gi').disabled = true; if (!pend.length) pend = baraja(d.items.map((_, i) => i)); const k = pend.pop(); rot += 1440 + ((360 - (k + .5) * g) - rot % 360 + 360) % 360; $('#d').style.transform = `rotate(${rot}deg)`; for (let i = 0; i < 15; i++) T(() => { FX.tic(); mueve($('.rul .fl'), [{ transform: 'rotate(-24deg)' }, { transform: 'none' }], { duration: 110 }); }, i * i * 11); T(() => { gira = false; const it = d.items[k]; $('#fr').innerHTML = md(it[1]); msg(''); $('#o').innerHTML = '<button class="gr ver barro" id="si">¡Lo dijo!</button><button class="gr bl barro" id="ot">Otra vez</button><button class="gr bl barro" id="ay">Ayuda</button>'; $('#ay').onclick = $('#ot').onclick = () => { msg(it[2]); habla(it[2]); }; $('#si').onclick = () => { sOk(); prog(++n); if (n >= TOT) { $('#o').innerHTML = ''; msg('¡Qué bien hablas!'); cerrar(d.fin); } else { $('#fr').textContent = '¡Muy bien! Gira otra vez'; msg(''); gb(); } }; }, 2500); }; }; gb();
  },
  /* contra el profe: [imagen, solución] */
  duelo(z, d) {
    const L = baraja(d.items); let n = 0, a = 0, p = 0; const sig = () => { z.innerHTML = `<div class="pan"><div class="marca"><div>${esc(quien())}<b>${a}</b></div><div>Profe<b>${p}</b></div></div><div class="imgs">${im(L[n][0])}</div><div class="fr oculta" id="fr">${md(L[n][1])}</div><div class="ops" style="margin-top:16px"><button class="op barro" id="v">Ver la frase</button><button class="op barro" id="pa" style="--c:#BFF0D4">Punto para ${esc(quien())}</button><button class="op barro" id="pp">Punto para el profe</button></div></div>`; const v = () => { $('#fr').classList.remove('oculta'); }; $('#v').onclick = () => { v(); habla(L[n][1]); }; const pt = q => { q ? a++ : p++; sOk(); v(); $$('#pa,#pp').forEach(b => b.disabled = true); prog(++n); T(() => n < TOT ? sig() : cerrar(a > p ? `¡${esc(quien())} gana ${a} a ${p}!` : a === p ? '¡Empate! Qué partido.' : `Gana el profe ${p} a ${a}. ¡Revancha!`), 900); }; $('#pa').onclick = () => pt(1); $('#pp').onclick = () => pt(0); }; sig();
  },
  /* conversación: [lo que dice el otro, [buena, mala, mala], ayuda] */
  chat(z, d) {
    let n = 0; z.innerHTML = `<div class="dos-col"><div class="per" style="height:min(46vh,400px)">${im(d.quien)}</div><div class="pan"><div class="chat" id="ch"></div><div class="msg" id="msg"></div><div class="ops" id="o" style="flex-direction:column"></div></div></div>`;
    const pon = (t, c) => { $('#ch').insertAdjacentHTML('beforeend', `<p class="${c || ''}">${md(t)}</p>`); $('#ch').scrollTop = 1e5; }; const sig = () => { const it = d.items[n]; pon(it[0]); habla(it[0], 'curi'); msg(''); elige($('#o'), it[1], 0, it[2], o => { msg(''); $('#o').innerHTML = ''; pon(o, 'yo'); habla(o); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1500); }); }; sig();
  },
  /* historia con decisiones: [img[], texto, [buena, mala…], reacción si falla] */
  decide(z, d) {
    let n = 0; const sig = () => { const [g, t, ops, mal] = d.items[n]; z.innerHTML = `<div class="pan"><div class="imgs">${g.map((x, k) => im(x, k ? 'ch' : '')).join('')}</div><div class="fr" style="margin:10px 0 16px;font-size:clamp(22px,2.8vw,34px)">${md(t)}</div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div>`; entra(z.querySelectorAll('.imgs>*'), 130); habla(t); elige($('#o'), ops, 0, mal, o => { msg(bien()); habla(o); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 1000); }); }; sig();
  },
  /* pacientes: {q, dice, pasa:[…], consejo:[…]} */
  consulta(z, d) {
    let n = 0; TOT = d.items.length; const sig = () => { const p = d.items[n]; z.innerHTML = `<div class="dos-col"><div class="per" style="height:min(56vh,480px)"><div id="pi">${im(carap(p.q, ':mal'))}</div></div><div class="pan"><div class="fr" id="fr">Paciente ${n + 1}</div><div class="ops" style="margin:14px 0"><button class="op barro" id="ot">Escuchar</button><button class="op barro" id="lee">Leer</button></div><div class="fr" id="q" style="font-size:26px"></div><div class="ops" id="o" style="margin-top:12px"></div><div class="msg" id="msg"></div></div></div>`; entra($$('#pi'), 0); habla(p.dice, p.q); $('#ot').onclick = () => habla(p.dice, p.q, .85); $('#lee').onclick = () => { $('#fr').style.fontSize = 'clamp(20px,2.3vw,28px)'; $('#fr').innerHTML = md(p.dice); };
      $('#q').textContent = '¿Qué le pasa?'; elige($('#o'), p.pasa, 0, 'Escucha otra vez al paciente.', () => sigue(() => { msg(''); $('#q').textContent = '¿Qué tiene que hacer?'; elige($('#o'), p.consejo, 0, '¡Eso no le ayuda!', o => { habla(o); $('#pi').innerHTML = im(carap(p.q, ':feliz')); FX.sube(); chispas($('#pi'), 20); mueve($('#pi'), [0, -46, 0, -34, 0, -20, 0].map((y, i) => ({ transform: `translateY(${y}px) rotate(${i % 2 ? (i % 4 === 1 ? 7 : -7) : 0}deg) scale(${i % 2 ? '.95,1.06' : '1.08,.93'})` })), { duration: 1500 }); msg('¡Paciente curado! Ahora dale el consejo tú, en voz alta.'); prog(++n); sigue(() => n < TOT ? sig() : cerrar(d.fin), 2600); }); }, 1200)); }; sig();
  },
  /* hablar seguido: lista de cosas que el profe marca, con cronómetro */
  habla(z, d) {
    let n = 0, s = 0, iv = null; z.innerHTML = `<div class="dos-col"><div class="per" style="height:min(48vh,420px)">${im(d.quien)}</div><div class="pan"><div class="fila" style="justify-content:space-between"><div class="crono" id="cr">0:00</div><button class="gr barro" id="go">Empezar</button></div><div class="check" style="margin-top:16px">${d.items.map(t => `<button class="barro">${md(t)}</button>`).join('')}</div><div class="msg" id="msg">El profe marca lo que oye.</div></div></div>`;
    const tic = () => { s++; $('#cr').textContent = (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); iv = T(tic, 1000); }; $('#go').onclick = e => { if (iv) { clearTimeout(iv); iv = null; e.target.textContent = 'Seguir'; } else { iv = T(tic, 1000); e.target.textContent = 'Parar'; } };
    $$('.check button').forEach(b => b.onclick = () => { if (b.classList.contains('ok')) return; b.classList.add('ok'); sOk(); prog(++n); if (n === TOT) { clearTimeout(iv); cerrar(s ? `¡${s} segundos hablando!` : '¡Lo has contado todo!'); } });
  }
};
