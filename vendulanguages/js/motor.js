/* ── MOTOR: pantalla, voz, micrófono, sonidos y guardado. Lo comparten los dos juegos (inglés y español) ──
   _('texto') busca la traducción de la interfaz en TR (js/textos.js del juego de español); si no hay, deja el texto como está */
const TX = typeof TR === 'undefined' ? {} : TR, FALTA_TR = new Set(), _ = (t, ...a) => { if (CURSO.ui !== 'es' && !(t in TX)) FALTA_TR.add(t); return (TX[t] ?? (CURSO.lengua ? t.replace(/inglés/g, CURSO.lengua) : t)).replace(/\{(\d)\}/g, (m, i) => a[i]); };
const $ = (s, e = document) => s ? e.querySelector(s) : null, $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const espera = ms => new Promise(r => setTimeout(r, ms)), azar = a => a[Math.floor(Math.random() * a.length)], mezcla = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CALMA = matchMedia('(prefers-reduced-motion: reduce)').matches;
const IC = { pausa: '<rect x="6" y="5" width="4" height="14" rx="1.4"/><rect x="14" y="5" width="4" height="14" rx="1.4"/>', play: '<path d="M8 5.2v13.600a1 1 0 0 0 1.5.9l11-6.800a1 1 0 0 0 0-1.700l-11-6.800a1 1 0 0 0-1.500.8z"/>', mano: '<path d="M9 11V4.6a1.6 1.6 0 0 1 3.2 0V10l5.2 1.1c1.3.3 2.1 1.4 1.9 2.7l-.8 5.2c-.2 1.2-1.2 2-2.4 2h-4.7c-.8 0-1.5-.4-2-1L5.3 14.8c-.6-.8-.5-1.9.3-2.5.7-.5 1.6-.5 2.2.1L9 13.5z"/>', mus: '<path d="M9 18V6l10-2v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><ellipse cx="6.5" cy="18" rx="3" ry="2.4"/><ellipse cx="16.5" cy="15.5" rx="3" ry="2.4"/>', ruta: '<path d="M6 20C6 14 18 15 18 9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 3.4"/><circle cx="6" cy="20" r="2.4"/><path d="M18 10c-2.6-2.7-3.6-3.9-3.6-5.4a3.6 3.6 0 0 1 7.2 0C21.6 6.1 20.6 7.3 18 10z"/>', caso: '<circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M15 15l6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>', cartas: '<rect x="3" y="6" width="10" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 3.500l8.5 1.800a1.5 1.5 0 0 1 1.2 1.800l-2.2 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', yo: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.5-7.5 8-7.500s8 2.5 8 7.500z"/>', son: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', x: '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>', candado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>', ok: '<path d="M5 13l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', lento: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IC[n]}</svg>`;

/* ── guardado: en este teléfono, y en un código que cabe en un enlace ── */
const LLAVE = CURSO.llave, NCL = CLASES(Object.keys(VAR)[0], {}).length, VACIO = { n: '', x: '', c: '', h: [], o: [], p: [], d: 0, fin: '', k: null, g: 2 };
const limpiaS = o => { const s = { ...VACIO }; if (o && typeof o === 'object') { s.n = String(o.n || '').slice(0, 16); s.x = VAR[o.x] ? o.x : ''; s.c = PAISES.some(p => p[0] === o.c) ? o.c : ''; s.h = Array.from({ length: NCL }, (_, i) => i + 1).filter(i => Array.isArray(o.h) && o.h.includes(i)); s.o = Object.keys(PERDIDOS).filter(k => Array.isArray(o.o) && o.o.includes(k)); s.p = Object.keys(PELIS).filter(k => Array.isArray(o.p) && o.p.includes(k)); s.d = Math.min(99999, Math.max(0, o.d | 0)); s.fin = o.fin === 'si' || o.fin === 'no' ? o.fin : ''; s.k = o.g === 2 && Array.isArray(o.k) && o.k.length === 2 && o.k.every(n => Number.isInteger(n) && n >= 0 && n < 99) && o.k[0] < NCL ? o.k : null; } return s; };
let S = { ...VACIO }, GUARDA = true, PRUEBA = false;
const aCodigo = s => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deCodigo = c => { try { const m = /([A-Za-z0-9_-]{12,})=*\s*$/.exec(c.trim()); const b = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')); const s = limpiaS(JSON.parse(new TextDecoder().decode(Uint8Array.from(b, x => x.charCodeAt(0))))); return s.n && s.x ? s : null; } catch { return null; } };
const guarda = () => { try { localStorage.setItem(LLAVE, JSON.stringify(S)); } catch { GUARDA = false; } };
const carga = () => { try { return limpiaS(JSON.parse(localStorage.getItem(LLAVE))); } catch { GUARDA = false; return { ...VACIO }; } };

/* ── sonidos hechos en el momento ── */
let AC = window.AC_; const ac = () => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch { } return AC; };
const nota = (f, g, d, t = 0, tipo = 'sine', v = .2) => { const a = ac(); if (!a) return; const o = a.createOscillator(), n = a.createGain(), t0 = a.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(Math.max(20, g), t0 + d); n.gain.setValueAtTime(.0001, t0); n.gain.exponentialRampToValueAtTime(v, t0 + .008); n.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(n).connect(a.destination); o.start(t0); o.stop(t0 + d + .05); };
const ruido = (d, f, t = 0, v = .2, q = 1) => { const a = ac(); if (!a) return; const b = a.createBuffer(1, a.sampleRate * d, a.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / c.length); const s = a.createBufferSource(), F = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.value = v; s.connect(F).connect(g).connect(a.destination); s.start(a.currentTime + t); };
const FX = {
  toque: () => { nota(520, 700, .06, 0, 'triangle', .12); }, carta: () => ruido(.07, 2600, 0, .25), quita: () => ruido(.07, 1200, 0, .2), ding: () => { nota(2093, 2090, .9, 0, 'sine', .16); nota(4186, 4180, .5, 0, 'sine', .05); },
  sello: () => { ruido(.12, 300, 0, .8); nota(110, 60, .16, 0, 'triangle', .4); }, bien: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, f, .22, i * .07, 'triangle', .14)), mal: () => { nota(180, 120, .22, 0, 'square', .05); nota(150, 95, .25, .1, 'square', .05); },
  uh: () => { [233, 277, 349].forEach(f => nota(f, f * .97, 1.3, 0, 'sawtooth', .025)); }, magia: () => { for (let i = 0; i < 9; i++) nota(700 + i * 190, 900 + i * 200, .14, i * .035, 'sine', .07); ruido(.4, 5000, 0, .06); }, grito: () => { nota(300, 900, .18, 0, 'sawtooth', .05); ruido(.2, 900, 0, .15); },
  liga: () => { for (let i = 0; i < 6; i++) nota(190 - i * 12, 150, .08, i * .045, 'triangle', .22 - i * .03); }, prensa: () => { ruido(.7, 5200, 0, .3, .6); nota(90, 60, .18, 0, 'triangle', .4); }, garra: () => { for (let i = 0; i < 8; i++) nota(140, 135, .05, i * .07, 'square', .04); }, moneda: () => { nota(1318, 1318, .1, 0, 'square', .06); nota(1760, 1760, .35, .08, 'square', .06); },
  puerta: () => { nota(90, 160, .35, 0, 'sawtooth', .05); ruido(.1, 200, .38, .8); nota(1800, 1790, .5, .05, 'sine', .06); }, pasos: () => [0, .28, .56, .84].forEach(t => ruido(.06, 240, t, .7)), golpes: () => [0, .22, .44].forEach(t => { ruido(.09, 170, t, 1); nota(95, 60, .1, t, 'triangle', .35); }), cerradura: () => { ruido(.05, 2400, 0, .5, 4); ruido(.06, 1500, .18, .6, 4); nota(210, 120, .1, .34, 'square', .08); }, viento: () => { const a = ac(); if (!a) return; [0, .5].forEach(t => ruido(1.4, 700 + t * 500, t, .35, 2)); }, tictac: () => [0, .5, 1, 1.5].forEach((t, i) => nota(i % 2 ? 900 : 1300, 700, .035, t, 'square', .09)), grillos: () => { for (let i = 0; i < 10; i++) nota(4300, 4200, .04, i * .11 + (i > 4 ? .35 : 0), 'sine', .03); }, timbre: () => { for (let i = 0; i < 16; i++) nota(i % 2 ? 950 : 1250, i % 2 ? 950 : 1250, .05, i * .05, 'square', .05); },
  retumba: () => { nota(70, 32, 1.1, 0, 'sawtooth', .25); ruido(1, 120, 0, .9); }, tic: () => { nota(1200, 900, .04, 0, 'square', .1); nota(900, 700, .04, .5, 'square', .1); nota(523, 523, .8, 1, 'triangle', .12); }, tic1: () => nota(1100, 800, .03, 0, 'square', .06), estatica: () => { ruido(.22, 4200, 0, .22, .4); }, chispa: () => { ruido(.3, 3200, 0, .5, 3); nota(120, 118, .5, 0, 'sawtooth', .07); }
};
const fx = n => { try { FX[n]?.(); } catch { } };

/* ── voz: cada frase es un archivo grabado ── */
const A = window.A_ || new Audio(); A.preload = 'auto'; let LENTO = false, HAB = 0;
/* lo que se lee debajo cuando el idioma no usa nuestras letras (el japonés trae su propio LEE en lengua.js) */
const lee_ = t => typeof LEE === 'function' ? LEE(String(t)) : '', leeH = (t, e = 'p') => { const r = lee_(t); return r ? `<${e} class="lee">${esc(r)}</${e}>` : ''; };
const llena = t => String(t).replace(/ ([?!:;»])/g, '\u00a0$1').replaceAll('{N}', S.n).replaceAll('{C}', S.c || PAISES[0][0]).replaceAll('{P}', (PAISES.find(p => p[0] === S.c) || PAISES[0])[1]);
const voz = t => String(t).replaceAll('{C}', S.c || PAISES[0][0]).replace(/\s*\{N\}\s*\.?/g, '').trim();
const calla = () => { HAB++; A.onended = A.onerror = null; A.pause(); Musica.sube(); $$('.habla').forEach(e => cierraBoca(e)); };
const CON_B = ['dot', 'walt', 'june', 'yo', 'earl', 'horse', 'moon', 'sandwich', 'cactus', 'pigeon', 'breakfast', 'gallina', 'portero', 'vera', 'otis', 'kevin', 'chela', 'wilmer', 'aurora', 'nelson', 'colette', 'marcel', 'escargot', 'gargola', 'lune', 'fromage', 'caniche', 'baguette', 'macaron', 'haruko', 'tanuki', 'kiku', 'rana', 'neko', 'onigiri', 'daruma', 'kasa', 'tako', 'jefe', 'burro', 'chiguire', 'arepa', 'guacamaya', 'avila', 'marisol', 'tito', 'pancho', 'mar', 'mango', 'greca'], CON_W = ['dot', 'walt', 'june', 'yo', 'vera', 'otis', 'kevin', 'chela', 'wilmer', 'aurora', 'nelson', 'marisol', 'tito'];
const abreBoca = e => { clearInterval(e._i); if (/-w\./.test($('img', e)?.src) ? anima(e, 's', 'queda') : anima(e, 'h', 'bucle')) { e.classList.add('habla', 'solo'); return; } e.classList.add('habla'); let a = 0; const I = $('img', e), B = $('img.b', e); if (B) e._i = setInterval(() => { a = !a; B.style.opacity = a ? 1 : 0; }, 130); };
const cierraBoca = e => { clearInterval(e._i); if (e.classList.contains('solo')) quieta(e); e.classList.remove('habla', 'solo'); const B = $('img.b', e); if (B) B.style.opacity = 0; };
function habla(q, t, lento) {
  calla(); const id = HAB, tx = voz(t); if (!tx || tx === '…') return espera(500); const e = $(`#esc .act[data-q="${q}"], #esc .act[data-v="${q}"]`); Musica.baja();
  return new Promise(r => {
    let ya = 0; const fin = () => { if (ya) return; ya = 1; if (e) cierraBoca(e); if (id === HAB) Musica.sube(); r(id === HAB); };
    A.src = ruta(`${VOZDIR}${clave(q, tx)}.mp3`); A.playbackRate = lento ? .7 : 1; if ('preservesPitch' in A) A.preservesPitch = true; if (e) abreBoca(e);
    A.onended = fin; A.onerror = () => { (window.FALTAN ||= new Set()).add(q + '|' + tx); setTimeout(fin, 400 + tx.length * 45); }; const p = A.play(); if (p) p.catch(() => setTimeout(fin, 400 + tx.length * 45)); setTimeout(fin, 9000);
  });
}

/* ── micrófono: reconoce si se puede; si no, graba y compara; si no, deja seguir ── */
const RE = window.SpeechRecognition || window.webkitSpeechRecognition;
let MODO = RE ? 'oye' : (navigator.mediaDevices && window.MediaRecorder ? 'graba' : 'nada');
const norma = t => CURSO.norma(t.toLowerCase().replace(/[’`]/g, "'")).replace(/[^a-záéíóúñü0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
/* cuánto se parece lo oído a lo esperado, palabra por palabra y en orden (0 a 1) */
function parecido(oido, meta) { const n = CURSO.oido || norma, a = n(oido).split(' '), b = n(meta).split(' ').filter(Boolean); if (!b.length) return 0; const M = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0)); for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) M[i][j] = a[i - 1] === b[j - 1] ? M[i - 1][j - 1] + 1 : Math.max(M[i - 1][j], M[i][j - 1]); return M[a.length][b.length] / b.length; }
let ESC = null;
function escucha(alOir) {
  return new Promise(r => {
    let R; try { R = new RE(); } catch { return r({ e: 'nada' }); }
    let mejor = [], ya = 0; const fin = o => { if (ya) return; ya = 1; ESC = null; clearTimeout(T); try { R.stop(); } catch { } r(o); }; const T = setTimeout(() => fin(mejor.length ? { t: mejor } : { e: 'silencio' }), 8000);
    ESC = () => fin(mejor.length ? { t: mejor } : { e: 'silencio' }); R.lang = CURSO.voz; R.interimResults = true; R.maxAlternatives = 4;
    R.onresult = v => { const u = v.results[v.results.length - 1]; mejor = [...v.results].length > 1 ? [[...v.results].map(x => x[0].transcript).join(' ')] : [...u].map(x => x.transcript); alOir?.(mejor[0]); if (u.isFinal) fin({ t: mejor }); };
    R.onerror = v => { if (v.error === 'no-speech' || v.error === 'aborted') return fin({ e: 'silencio' }); MODO = 'nada'; fin({ e: v.error }); }; R.onend = () => fin(mejor.length ? { t: mejor } : { e: 'silencio' });
    try { R.start(); } catch { fin({ e: 'nada' }); }
  });
}
async function graba(ms) {
  const s = await navigator.mediaDevices.getUserMedia({ audio: true }); const R = new MediaRecorder(s), P = []; R.ondataavailable = e => P.push(e.data);
  return new Promise(r => { R.onstop = () => { s.getTracks().forEach(t => t.stop()); ESC = null; r(URL.createObjectURL(new Blob(P, { type: R.mimeType }))); }; ESC = () => R.state !== 'inactive' && R.stop(); R.start(); setTimeout(() => ESC?.(), ms); });
}

/* ── la escena: decorado, personaje, cosas, narrador y globo ──
   f_ = decorado donde se paran los personajes · s_ = viñeta de cine (se ve entera) · p_ = la puerta abierta a un lugar */
const CINE = ['regla', 'reloj', 'sol', 'cuentas', 'mesa4', 'camino', 'motel', 'letrero', 'valle', 'vacio', 'nota', 'seco', 'postal', 'enseigne', 'kanban'], VIDEO = { camino: 'v_camino', dia: 'v_dia' };
const fondoDe = f => f.startsWith('p_') ? f : (CINE.includes(f) ? 's_' : 'f_') + f;
const ruta = u => window.RUTA ? RUTA(u) : u, src = n => ruta(`img/${n}.webp`), im = (n, cl = '') => `<img class="${cl}" src="${src(n)}" alt="" draggable="false">`;
/* lo que se ve por la puerta abierta, recortado */
const lug = n => `<i class="lug" style="background-image:url(${src(n)})"></i>`;
const agujas = h => { const [H, M] = h.split(':').map(Number); return `<svg class="agujas" viewBox="-50 -50 100 100" aria-hidden="true"><g style="--g:${H * 30 + M / 2}deg"><path d="M0 4V-16" stroke-width="2.6"/></g><g style="--g:${M * 6}deg"><path d="M0 5V-25" stroke-width="1.7"/></g><circle r="2.4"/></svg>`; };
const palabras = t => esc(t).split(' ').map((w, i) => `<button class="pal${conoce(w) ? ' sabe' : ''}" style="animation-delay:${i * 60}ms" data-w="${w.replace(/&#39;/g, '’')}">${w}</button>`).join(' ');
function escenario({ f, q, cara = '', y = [], c = '', oscuro, calor, voz, reloj, video }) {
  quitaPeli(); const E = $('#esc'); f ||= E.dataset.f; const kf = f + (reloj || '');
  if (f && E.dataset.kf !== kf) {
    const antes = E.dataset.f; E.dataset.f = f; E.dataset.kf = kf; const n = fondoDe(f), v = video && VIDEO[f] && !CALMA;
    if (antes === f && reloj && $('.agujas')) { const [H, M] = reloj.split(':').map(Number), G = $$('.agujas g'); G[0].style.setProperty('--g', H * 30 + M / 2 + 'deg'); G[1].style.setProperty('--g', M * 6 + 'deg'); }
    else { $('#fon').innerHTML = `${CINE.includes(f) ? im(n, 'bor') : ''}<div class="cuadro">${v ? `<video src="${ruta(`img/${VIDEO[f]}.mp4`)}" poster="${src(n)}" autoplay muted playsinline></video>` : im(n)}${reloj ? agujas(reloj) : ''}</div>`; const V = $('#fon video'); if (V) { V.onerror = () => { V.outerHTML = im(n); }; V.play?.().catch(() => { }); }
      if (!CALMA) $('#fon').animate([{ opacity: 0, transform: 'scale(1.06)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
  }
  E.className = [c, oscuro && 'oscuro', calor && 'calor', CINE.includes(f) && 'cine', f?.startsWith('p_') && 'lado', ['puerta', 'bus', 'pasillo'].includes(f) && q && !/^yo/.test(q) && 'apar'].filter(Boolean).join(' '); const kk = [q, cara, voz, ...y].join();
  if (E.dataset.k !== kk) {
    const antes = E.dataset.q; E.dataset.k = kk; E.dataset.q = q || ''; const w = cara === 'w' && CON_W.includes(q);
    $('#acts').innerHTML = q ? `<div class="act ${q}" data-q="${q}" data-v="${voz || ''}">${im(q + (w ? '-w' : ''))}${CON_B.includes(q) ? im(q + '-b', 'b') + (w ? '' : im(q + '-p', 'p')) : ''}${y.includes('hat') && q !== 'walt' ? im('hat', 'gorro') : ''}</div>${y.filter(n => n !== 'hat' || q === 'walt').map((n, i) => `<div class="cosa c${i}">${im(n)}</div>`).join('')}` : '';
    if (!CALMA) { if (antes !== q) $('.act')?.animate([{ transform: 'translateY(60%) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,1.3,.4,1)' }); else $('.act')?.animate([{ transform: 'scale(1.05,.95)' }, { transform: 'scale(.98,1.02)' }, { transform: 'none' }], { duration: 300 }); $$('.cosa').forEach(e => e.animate([{ transform: 'scale(0) rotate(-40deg)' }, { transform: 'none' }], { duration: 520, delay: 160, fill: 'backwards', easing: 'cubic-bezier(.2,1.6,.4,1)' })); }
  }
  const llueve = (n, h) => Array.from({ length: n }, (_, i) => h(i)).join(''); $('#nieve').innerHTML = c === 'nieve' ? llueve(34, i => `<i style="left:${i * 3}%;animation-delay:${-(i * 7 % 30) / 10}s"></i>`) : c === 'panquecas' || c === 'arepas' ? llueve(22, i => `<img src="${src(c === 'arepas' ? 'arepita' : 'pancakes')}" alt="" style="left:${(i * 37) % 96 - 6}%;width:${64 + (i * 29) % 60}px;animation-delay:${-(i * 13 % 20) / 10}s;animation-duration:${1.3 + (i % 5) * .22}s">`) : '';
}
/* de vez en cuando, parpadean */
setInterval(() => { const p = $('#acts img.p'); if (!p || CALMA || p.parentNode.classList.contains('habla') || Math.random() < .45) return; p.style.opacity = 1; setTimeout(() => { p.style.opacity = 0; }, 130); }, 1700);
/* el narrador: una línea en español que cuenta lo que no dicen los personajes */
function narra(t, fig) { const N = $('#nar'); N.hidden = !t; if (!t) return; N.innerHTML = `${fig ? `<b>${FIG[fig][0]}</b>` : ''}<span>${esc(llena(t))}</span>`; if (!CALMA) N.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: 120, fill: 'backwards', easing: 'ease-out' }); }
function globo(t, es, q) {
  const G = $('#globo'); G.hidden = !t || t === '…'; if (G.hidden) return; G.innerHTML = `<p class="en">${palabras(llena(t))}</p>${leeH(llena(t))}<p class="es" ${AJ.trad && es ? '' : 'hidden'}>${esc(llena(es || ''))}</p><div class="gb"><button data-g="oir" aria-label="${_('Escuchar otra vez')}">${ic('son')}</button><button data-g="len" aria-label="${_('Escuchar despacio')}">${ic('lento')}<span>${_('Lento')}</span></button>${es ? `<button data-g="es" data-c="${CURSO.ui.toUpperCase()}" aria-pressed="${!!AJ.trad}">${_('Español')}</button><button data-g="exp" aria-label="${_('Explicar palabra por palabra')}"><i class="duda">?</i><span>${_('Explicar')}</span></button>` : ''}</div>`;
  G.onclick = v => { v.stopPropagation(); const b = v.target.closest('[data-g]'), w = v.target.closest('.pal'); if (b) { if (b.dataset.g === 'es') { const p = $('.es', G); p.hidden = !p.hidden; ajusta('trad', p.hidden ? 0 : 1); b.setAttribute('aria-pressed', !p.hidden); } else if (b.dataset.g === 'exp') desarma(t, es); else habla(q, t, b.dataset.g === 'len'); } else if (w) traduce(w); };
}
function traduce(w) { const k = w.dataset.w.toLowerCase().replace(/’/g, "'").replace(/[^\p{L}\p{M}ー' -]/gu, '').trim(), e = DIC[k]; $('.trad')?.remove(); if (!e) return; const d = document.createElement('div'); d.className = 'trad'; d.textContent = e; document.body.append(d); const r = w.getBoundingClientRect(); d.style.left = Math.max(8, Math.min(innerWidth - d.offsetWidth - 8, r.left + r.width / 2 - d.offsetWidth / 2)) + 'px'; d.style.top = r.bottom + 6 + 'px'; setTimeout(() => d.remove(), 1900); }
const panel = (h, cl = '') => { GUIA = null; const p = $('#pan'); p.className = cl; p.innerHTML = h; p.scrollTop = 0; if (!CALMA) p.animate([{ transform: 'translateY(24px)', opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' }); return p; };
const clic = (s, e = $('#pan')) => new Promise(r => { $(s, e).onclick = v => { fx('toque'); r(v); }; });
/* ── QUÉ HAY QUE HACER ──
   Regla de la casa: el reto puede ser difícil, pero nunca es un misterio qué hay que tocar.
   haz() es la línea con la mano: siempre dice el siguiente paso. guia() es el dedo: enseña cada mecánica la primera vez
   (señala paso a paso hasta terminar) y después solo aparece si alguien lleva 9 segundos sin tocar nada. */
const haz = t => `<p class="haz" aria-live="polite">${ic('mano')}<span>${t}</span></p>`;
const pideHaz = t => { const h = $('#pan .haz'); if (!h) return; h.classList.toggle('fuera', !t); const s = $('span', h); if (t && s.innerHTML !== t) { s.innerHTML = t; if (!CALMA) h.animate([{ transform: 'scale(1.06)' }, { transform: 'none' }], { duration: 260 }); } };
let GUIA = null, NUEVA = false, QUIETO = Date.now(); const VISTO = (() => { try { return new Set(JSON.parse(localStorage.getItem(CURSO.llave + '-visto')) || []); } catch { return new Set(); } })();
function guia(id, f) { NUEVA = !VISTO.has(id); GUIA = f; QUIETO = Date.now(); VISTO.add(id); try { localStorage.setItem(CURSO.llave + '-visto', JSON.stringify([...VISTO])); } catch { } }
addEventListener('pointerdown', () => { QUIETO = Date.now(); $('#dedo').hidden = true; }, true);
setInterval(() => { const D = $('#dedo'), e = GUIA && !$('dialog') && !$('#juego').hidden ? GUIA(NUEVA) : null; if (!e || !e.isConnected || e.disabled || Date.now() - QUIETO < (NUEVA ? 1100 : 9000)) { D.hidden = true; return; } const b = e.getBoundingClientRect(); if (!b.width || b.bottom > innerHeight + 20 || b.top < 0) { D.hidden = true; return; } D.className = e.classList.contains('tira') ? 'arrastra' : ''; D.style.left = b.left + b.width / 2 + 'px'; D.style.top = b.top + b.height * .6 + 'px'; D.hidden = false; }, 300);
/* la cuenta: el papel donde se apunta todo */
const cuenta = ({ l = [], sello = '', cl = '', mesa = CURSO.mesa, hora = CURSO.hora }) => { const C = CURSO.cuenta; return `<div class="cuenta ${cl}"><header><b>${C[0]}</b><i>No. 000${mesa}</i></header><div class="ct"><span>${C[1]} <b>${mesa}</b></span><span>${C[2]} <b>${hora}</b></span></div>${l.map(x => `<p>${x}</p>`).join('')}${sello ? `<em class="sello">${sello}</em>` : ''}</div>`; };
/* una nota escrita a mano */
const nota_ = (l, firma = '') => `<div class="papelnota">${l.map(x => `<p>${x}</p>`).join('')}${firma ? `<i>${firma}</i>` : ''}</div>`;
