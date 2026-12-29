/* ── MOTOR ── un solo escenario grande (el restaurante entero) y una cámara que lo recorre.
   Arriba pasa todo (#esc). Abajo te acompaña Earl (#pan): él lo cuenta con la voz y tú tocas. En español no hay nada escrito, salvo que prendas los subtítulos. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], _ = t => t, CURSO = { llave: 'vl-prueba2' };
const CALMA = matchMedia('(prefers-reduced-motion: reduce)').matches, RAP = window.RAPIDO || 1, espera = ms => new Promise(r => setTimeout(r, ms / RAP)), azar = L => L[Math.random() * L.length | 0];
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), im = (n, c = '') => `<img class="${c}" src="img/${n}.webp" alt="" draggable="false">`;
let S = { n: '', h: 0 }; try { const o = JSON.parse(localStorage.getItem(CURSO.llave)); if (o?.n) S = { n: String(o.n).slice(0, 16), h: o.h ? 1 : 0 }; } catch { }
const guarda = () => { try { localStorage.setItem(CURSO.llave, JSON.stringify(S)); } catch { } }, llena = t => t.replaceAll('{N}', S.n);

/* ── sonidos hechos en el momento ── */
let AC; const ac = () => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch { } return AC; };
const nota = (f, g, d, t = 0, tipo = 'sine', v = .2) => { const a = ac(); if (!a) return; const o = a.createOscillator(), n = a.createGain(), t0 = a.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(Math.max(20, g), t0 + d); n.gain.setValueAtTime(.0001, t0); n.gain.exponentialRampToValueAtTime(v, t0 + .008); n.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(n).connect(a.destination); o.start(t0); o.stop(t0 + d + .05); };
const ruido = (d, f, t = 0, v = .2, q = 1) => { const a = ac(); if (!a) return; const b = a.createBuffer(1, a.sampleRate * d, a.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / c.length); const s = a.createBufferSource(), F = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.value = v; s.connect(F).connect(g).connect(a.destination); s.start(a.currentTime + t); };
const FX = {
  ring: () => [0, .5].forEach(t => { for (let i = 0; i < 9; i++) nota(i % 2 ? 1500 : 1250, i % 2 ? 1500 : 1250, .045, t + i * .04, 'triangle', .1); }), toque: () => nota(520, 700, .06, 0, 'triangle', .12), ding: () => { nota(2093, 2090, .9, 0, 'sine', .14); nota(4186, 4180, .5, 0, 'sine', .04); }, sello: () => { ruido(.12, 300, 0, .8); nota(110, 60, .16, 0, 'triangle', .4); },
  bien: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, f, .22, i * .07, 'triangle', .13)), magia: () => { for (let i = 0; i < 9; i++) nota(700 + i * 190, 900 + i * 200, .14, i * .035, 'sine', .06); ruido(.4, 5000, 0, .06); }, viento: () => ruido(.4, 700, 0, .4, .7),
  rompe: () => { [0, .05, .11, .2].forEach(t => ruido(.16, 3800 - t * 6000, t, .3, 2)); [2600, 3100, 2200].forEach((f, i) => nota(f, f * .9, .2, i * .05, 'sine', .05)); }, blando: () => { ruido(.1, 240, 0, .7); nota(140, 80, .12, 0, 'triangle', .25); }, salpica: () => { ruido(.35, 1300, 0, .4, .8); nota(500, 200, .2, .02, 'sine', .08); },
  carrete: () => { for (let i = 0; i < 9; i++) nota(1100, 800, .02, i * .06, 'square', .04); }, retumba: () => { nota(70, 32, .9, 0, 'sawtooth', .22); ruido(.8, 120, 0, .8); }, redoble: () => { for (let i = 0; i < 14; i++) ruido(.05, 420, i * .05, .15 + i * .02, 2); }, mastica: () => [0, .16, .32, .5].forEach(t => ruido(.07, 900, t, .4, 2)), huevo: () => { nota(300, 900, .12, 0, 'sine', .2); ruido(.05, 1500, .1, .3); }, lapiz: () => [0, .09, .2].forEach(t => ruido(.08, 4200, t, .12, 3))
};
const fx = n => { try { FX[n]?.(); } catch { } };

/* ── personajes: dibujos de Blender con hojas de gestos (h hablar · j alegría · s susto) ── */
const GN = { h: 8, j: 10, s: 8 }, GEST = { yo: 'hjs', dot: 'hjs', dotx: 'hs', walt: 'hjs', gary: 'h', garys: 'hj', earls: 'hj' }, CARAS = { yo: 'bw', dot: 'bw', dotx: 'bw', walt: 'bw', waltc: 'w', waltd: 'b', earls: 'bw', gary: 'bw', garys: 'b', gallina: 'b', pres: 'bw' }, HOJAS = {};
const hoja = (q, g) => HOJAS[q + g] ||= Object.assign(new Image(), { src: `img/a_${q}_${g}.webp` }), reparto = L => L.forEach(q => [...(GEST[q] || '')].forEach(g => hoja(q, g)));
const act = (q, cl = '') => { const e = document.createElement('div'); e.className = 'act ' + cl; viste(e, q); return e; };
const viste = (e, q) => { quieta(e); clearInterval(e._i); e.dataset.q = q; $$(':scope>img:not(.pu)', e).forEach(i => i.remove()); e.insertAdjacentHTML('afterbegin', im(q, 'n') + [...(CARAS[q] || '')].map(c => im(q + '-' + c, c)).join('')); return e; };
const cara = (e, k = '') => { e.dataset.k = k; };
const quieta = e => { clearInterval(e._a); e._a = 0; e.classList.remove('vivo'); $('.an', e)?.remove(); };
function anima(e, g, modo = 'una') {
  const q = e.dataset.q, I = $('img.n', e); if (CALMA || !I || !GEST[q]?.includes(g)) return false; const H = hoja(q, g); if (!H.complete || !H.naturalWidth || !I.naturalWidth) return false;
  quieta(e); const n = GN[g], filas = Math.ceil(n / 5), r = Math.min(e.clientWidth / I.naturalWidth, e.clientHeight / I.naturalHeight), w = I.naturalWidth * r * 1.24, h = I.naturalHeight * r * 1.3, d = document.createElement('i'); d.className = 'an';
  d.style.cssText = `width:${w}px;height:${h}px;left:${(e.clientWidth - w) / 2}px;background:url(${H.src}) 0 0/500% ${filas * 100}%`; e.append(d); e.classList.add('vivo'); let i = 0;
  e._a = setInterval(() => { i++; if (i >= n) { if (modo === 'bucle') i = 0; else if (modo === 'queda') i = n - 3; else return quieta(e); } d.style.backgroundPosition = `${(i % 5) * 25}% ${filas > 1 ? Math.floor(i / 5) * 100 / (filas - 1) : 0}%`; }, 83); return true;
}
const abre = (e, fuerte) => { clearInterval(e._i); if (anima(e, 'h', 'bucle')) return; let a = 0; e._i = setInterval(() => { a = !a; cara(e, a ? (fuerte ? 'w' : 'b') : ''); }, 120); }, cierra = e => { clearInterval(e._i); cara(e); if (e._a) quieta(e); };
const mueve = (e, K, o) => CALMA ? (Object.assign(e.style, o.fill === 'forwards' ? K[K.length - 1] : {}), Promise.resolve()) : e.animate(K, { easing: 'cubic-bezier(.3,1.3,.5,1)', ...o, duration: o.duration / RAP, delay: (o.delay || 0) / RAP }).finished.catch(() => { });

/* ── voces ── */
const A = new Audio(), norma = n => n.toLowerCase().replace(/ñ/g, 'ny').normalize('NFD').replace(/[^a-z]/g, ''); let HAB = 0; A.preload = 'auto';
const calla = () => { HAB++; A.onended = A.onerror = null; A.pause(); try { speechSynthesis.cancel(); } catch { } Musica.sube(); };
/* di('d1', actor): suena la frase grabada y el personaje mueve la boca. Con nombre: di('n/y_', actor, "I'm {N}.") */
function di(k, e, t = '') {
  calla(); const id = HAB, con = k.startsWith('n/'), nom = norma(S.n), hay = !con || NOMBRES.has(nom); Musica.baja(); if (e) abre(e, e.dataset.q === 'pres');
  return new Promise(r => {
    let ya = 0; const fin = () => { if (ya) return; ya = 1; if (e) cierra(e); if (id === HAB) Musica.sube(); r(); };
    if (window.MUDO) return setTimeout(fin, 60);
    if (!hay) { try { const u = new SpeechSynthesisUtterance(llena(t)); u.lang = 'en-US'; u.rate = .85; u.onend = u.onerror = fin; speechSynthesis.speak(u); return setTimeout(fin, 3200); } catch { return setTimeout(fin, 1200); } }
    A.src = `voz/${k}${con ? nom : ''}.mp3`; A.onended = fin; A.onerror = () => { (window.FALTAN ||= new Set()).add(k); subt(true); setTimeout(fin, 900); }; A.play().catch(() => { subt(true); setTimeout(fin, 1600); }); setTimeout(fin, 9000);
  });
}

/* ── el restaurante y la cámara. Posiciones en tanto por ciento del dibujo ── */
const E = $('#esc'), P = $('#pan'); let M, YO;
const LUG = { dot: [29.1, 73, 31], walt: [52.6, 78.5, 30], gary: [67.4, 79, 31], repisa: [32.3, 33.5, 12] };
function local() {
  E.innerHTML = `<div id="mun">${im('l_diner', 'fo')}<div id="gen"></div>${im('l_diner_f', 'fo')}<div id="del"></div></div><div id="yo_"></div><div id="glo"></div>`; M = $('#mun'); YO = act('yo'); $('#yo_').append(YO); YO.hidden = true;
}
let CAM = [30, 52, .7]; const camara = (x, y, f, ms = 900) => { CAM = [x, y, f]; pon(ms); return espera(CALMA ? 0 : ms); };
function pon(ms = 0) { if (!M) return; const h = E.clientHeight, w = E.clientWidth, H = h / CAM[2], W = H * AN; let x = w / 2 - W * CAM[0] / 100, y = h / 2 - H * CAM[1] / 100; x = Math.min(0, Math.max(w - W, x)); y = Math.min(0, Math.max(h - H, y)); const h0 = h * 1.4; M.style.height = h0 + 'px'; M.style.width = h0 * AN + 'px'; M.style.transition = CALMA || !ms ? 'none' : `transform ${ms / RAP}ms cubic-bezier(.5,0,.2,1)`; M.style.transform = `translate(${x}px,${y}px) scale(${H / h0})`; }
const AN = 28.1 / 8.05; addEventListener('resize', () => pon());
const pone = (q, l, cl) => { const e = act(q, cl), [x, y, h] = LUG[l]; e.style.cssText = `left:${x}%;bottom:${100 - y}%;height:${h}%`; $('#gen').append(e); return e; };
const cosa = (n, x, y, h, donde = '#del', cl = '') => { const e = document.createElement('div'); e.className = 'cosa ' + cl; e.innerHTML = im(n); e.style.cssText = `left:${x}%;bottom:${100 - y}%;height:${h}%`; $(donde).append(e); return e; };
const rect = e => { const a = e.getBoundingClientRect(), b = E.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
/* ── globos: lo que dicen (en inglés; tócalo y sale en español) y lo que piensan (con dibujos) ── */
const quitaG = () => $('#glo')?.replaceChildren();
function globo(e, en, es, cl = '') {
  quitaG(); const r = rect(e), b = document.createElement('button'); b.className = 'globo ' + cl; b.innerHTML = cl.includes('piensa') ? en : `<b>${esc(llena(en))}</b>`; $('#glo').append(b);
  const w = b.offsetWidth, h = b.offsetHeight, cx = r.x + r.w / 2, x = Math.max(8, Math.min(E.clientWidth - w - 8, cx - w / 2)), arr = r.y + r.h * (e === YO ? .02 : 0) - h - 14, y = Math.max(8, arr); b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.setProperty('--c', Math.max(22, Math.min(w - 22, cx - x)) + 'px');
  if (es) b.onclick = () => { fx('toque'); b.classList.toggle('es'); $('b', b).textContent = llena(b.classList.contains('es') ? es : en); }; else b.disabled = true; return b;
}
const dice = async (e, k, en, es) => { globo(e, en, es); await di(k, e, en); await espera(260); };
const piensa = (e, n) => { fx('toque'); return globo(e, im(n), '', 'piensa'); };

/* ── Earl, tu compañero: siempre abajo, una frase corta cada vez ── */
P.innerHTML = '<div class="nar"></div><div class="lad"><p class="sub_"></p><div id="que"></div></div>'; const EA = act('earls'), Q = $('#que'); $('.nar', P).append(EA);
let SUB = false; const subt = v => { SUB = v; $('#app').toggleAttribute('data-sub', v); $('#sub').setAttribute('aria-pressed', v); }; $('#sub').onclick = () => { fx('toque'); subt(!SUB); };
const earl = async (k, t, e = EA, d = P) => { $('.sub_', d).innerHTML = t; e.classList.add('dice_'); await di(k, e); e.classList.remove('dice_'); await espera(220); };
const limpia = () => { Q.replaceChildren(); $('.sub_', P).textContent = ''; };
const FLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>', FLECHA = `<button class="gr fle" aria-label="Seguir">${FLE}</button>`;
/* la luz: lo que toca se ilumina, lo demás se apaga, y una mano enseña el gesto */
const apaga = () => $$('.luz').forEach(x => x.remove());
function luz(e, mano = 1, d = $('#app')) { apaga(); const r = e.getBoundingClientRect(), o = $('#app').getBoundingClientRect(), L = document.createElement('i'); L.className = 'luz'; L.style.cssText = `left:${r.left - o.left - 10}px;top:${r.top - o.top - 8}px;width:${r.width + 20}px;height:${r.height + 16}px`; if (mano) L.innerHTML = im('mano'); d.append(L); }
/* esperar a que toques algo. sel: qué vale · bien: cuál tocaría el robot de pruebas */
const toca = (sel, bien = sel, mal = '') => new Promise(r => { window.RESP = bien; window.MAL = mal; const f = v => { const b = v.target.closest(sel); if (!b || b.disabled) return; document.removeEventListener('click', f); window.RESP = window.MAL = ''; apaga(); fx('toque'); r(b); }; document.addEventListener('click', f); });
const cartas = L => `<div class="car">${L.map(o => `<button class="ca" data-i="${o.i}" aria-label="${esc(o.a)}"${o.ya ? ' disabled' : ''}>${im(o.g)}${o.n ? `<b>${esc(o.n)}</b>` : ''}</button>`).join('')}</div>`;

/* ── tu voz: solo si quieres ── */
const RE = window.SpeechRecognition || window.webkitSpeechRecognition; let MIC = !!RE && !window.SINMIC;
const oye = () => new Promise(r => { let R, ya = 0; const fin = v => { if (ya) return; ya = 1; try { R.stop(); } catch { } r(v); }; try { R = new RE(); R.lang = 'en-US'; R.maxAlternatives = 5; R.onresult = v => fin([...v.results[0]].map(x => x.transcript.toLowerCase().replace(/[’`]/g, "'"))); R.onerror = v => { if (!['no-speech', 'aborted'].includes(v.error)) MIC = false; fin([]); }; R.onend = () => fin([]); R.start(); setTimeout(() => fin([]), 7000); } catch { MIC = false; fin([]); } });
function confeti() { if (CALMA) return; const D = document.createElement('div'); D.className = 'confeti'; D.innerHTML = Array.from({ length: 30 }, (_, i) => `<i style="--x:${(Math.random() * 2 - 1) * 50}vw;--y:${-14 - Math.random() * 44}vh;--g:${Math.random() * 1400 - 700}deg;background:${['#FFB52E', '#E84A33', '#7CC4B0', '#FFF4DF'][i % 4]}"></i>`).join(''); $('#app').append(D); setTimeout(() => D.remove(), 2100); }
/* un «¡puf!» y te conviertes en lo que dijiste */
async function puf(e, q) { fx('magia'); const r = document.createElement('i'); r.className = 'puf'; e.append(r); await mueve(e, [{ transform: 'none' }, { transform: 'scale(1.15,.7)' }, { transform: 'scale(.2,1.3) rotate(20deg)' }], { duration: 260 }); viste(e, q); await mueve(e, [{ transform: 'scale(.2,1.3)' }, { transform: 'scale(1.2,.8)' }, { transform: 'none' }], { duration: 420 }); r.remove(); }
