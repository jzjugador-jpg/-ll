/* ── MOTOR ── piezas sueltas: estado, sonidos, personajes, voces, globos, la luz y las tarjetas.
   Lo que pasa en cada clase está en cursos/<curso>/clases.js, y quien lo pone en escena es js/escena.js. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], CURSO = { llave: 'vendu-2' };
const CALMA = matchMedia('(prefers-reduced-motion: reduce)').matches, RAP = window.RAPIDO || 1, espera = ms => new Promise(r => setTimeout(r, ms / RAP)), azar = L => L[Math.random() * L.length | 0];
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), im = (n, c = '') => `<img class="${c}" src="img/${n}.webp" alt="" draggable="false">`;
/* n: tu nombre · ui: el idioma que hablas · c: curso abierto · h: temas terminados de cada curso (antes era cuántos; se convierte) */
let S = { n: '', ui: /^es/.test(navigator.language || 'es') ? 'es' : 'en', c: '', h: {} };
try { const o = JSON.parse(localStorage.getItem(CURSO.llave)); if (o?.n) S = { n: String(o.n).slice(0, 16), ui: o.ui === 'en' ? 'en' : 'es', c: ['en', 'es', 'fr', 'ja'].includes(o.c) ? o.c : '', h: Object.fromEntries(Object.entries(o.h || {}).map(([k, v]) => [k, Number.isInteger(v) ? Array.from({ length: Math.min(v, 12) }, (_, i) => i) : Array.isArray(v) ? v.filter(Number.isInteger) : null]).filter(x => x[1])) }; } catch { }
const guarda = () => { try { localStorage.setItem(CURSO.llave, JSON.stringify(S)); } catch { } };
/* la interfaz: casi todo son dibujos, así que son muy pocas palabras */
const EN = { 'Quitar la música': 'Turn the music off', 'Poner la música': 'Turn the music on', 'Subtítulos': 'Subtitles', 'Seguir': 'Continue', 'Saltar': 'Skip', 'Contestar el teléfono': 'Answer the phone', 'Temas': 'Topics', 'Practicar': 'Practice', 'Repetir': 'Repeat', '¿Qué significa?': 'What does it mean?', 'Hecho': 'Done', 'Elige un tema': 'Pick a topic', '¿Qué idioma quieres aprender?': 'Which language do you want to learn?', 'temas': 'topics', 'hechos': 'done', 'con': 'with', 'Nueva York': 'New York', 'París': 'Paris', 'Tokio': 'Tokyo', 'Sin traducción': 'No translation', 'Otro pasaporte': 'Another passport', 'Pasaporte': 'Passport', 'Nombre': 'Name', 'Habla': 'Speaks', 'Cambiar tu nombre': 'Change your name', 'Toca una palabra para oírla otra vez': 'Tap a word to hear it again', 'Tu nombre': 'Your name', 'Otro idioma': 'Languages', 'Volver al inicio': 'Back to the start', 'Decirlo con tu voz': 'Say it out loud', 'Otra vez': 'Play again', 'Explicación': 'Explanation', 'Prueba otra vez.': 'Try again.', 'Inglés': 'English', 'Francés': 'French', 'Japonés': 'Japanese', 'Español': 'Spanish', 'Idiomas': 'Languages', 'Listo': 'Done' };
let UIA = S.ui;                                                                // en qué idioma se explica ahora: el del pasaporte que elegiste
const _ = t => UIA === 'en' ? EN[t] || t : t;
/* salir de una pantalla: lo que estaba a medias se queda ahí y no vuelve */
let VIDA = 0; const NUNCA = new Promise(() => { }), sigo = v => v === VIDA ? undefined : NUNCA;

/* ── sonidos hechos en el momento ── */
let AC; const ac = () => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch { } return AC; };
const nota = (f, g, d, t = 0, tipo = 'sine', v = .2) => { const a = ac(); if (!a) return; const o = a.createOscillator(), n = a.createGain(), t0 = a.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(Math.max(20, g), t0 + d); n.gain.setValueAtTime(.0001, t0); n.gain.exponentialRampToValueAtTime(v, t0 + .008); n.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(n).connect(a.destination); o.start(t0); o.stop(t0 + d + .05); };
const ruido = (d, f, t = 0, v = .2, q = 1) => { const a = ac(); if (!a) return; const b = a.createBuffer(1, a.sampleRate * d, a.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / c.length); const s = a.createBufferSource(), F = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.value = v; s.connect(F).connect(g).connect(a.destination); s.start(a.currentTime + t); };
const FX = {
  ring: () => [0, .5].forEach(t => { for (let i = 0; i < 9; i++) nota(i % 2 ? 1500 : 1250, i % 2 ? 1500 : 1250, .045, t + i * .04, 'triangle', .1); }), toque: () => nota(520, 700, .06, 0, 'triangle', .12), tictac: () => [0, .5, 1, 1.5].forEach((t, i) => ruido(.03, i % 2 ? 1800 : 2600, t, .5, 6)), motor: () => { for (let i = 0; i < 12; i++) nota(60 + i * 3, 50, .09, i * .07, 'sawtooth', .12); }, ola: () => ruido(1.4, 600, 0, .5, .5), ding: () => { nota(2093, 2090, .9, 0, 'sine', .14); nota(4186, 4180, .5, 0, 'sine', .04); }, sello: () => { ruido(.12, 300, 0, .8); nota(110, 60, .16, 0, 'triangle', .4); },
  bien: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, f, .22, i * .07, 'triangle', .13)), magia: () => { for (let i = 0; i < 9; i++) nota(700 + i * 190, 900 + i * 200, .14, i * .035, 'sine', .06); ruido(.4, 5000, 0, .06); }, viento: () => ruido(.4, 700, 0, .4, .7),
  rompe: () => { [0, .05, .11, .2].forEach(t => ruido(.16, 3800 - t * 6000, t, .3, 2)); [2600, 3100, 2200].forEach((f, i) => nota(f, f * .9, .2, i * .05, 'sine', .05)); }, blando: () => { ruido(.1, 240, 0, .7); nota(140, 80, .12, 0, 'triangle', .25); }, salpica: () => { ruido(.35, 1300, 0, .4, .8); nota(500, 200, .2, .02, 'sine', .08); },
  carrete: () => { for (let i = 0; i < 9; i++) nota(1100, 800, .02, i * .06, 'square', .04); }, retumba: () => { nota(70, 32, .9, 0, 'sawtooth', .22); ruido(.8, 120, 0, .8); }, redoble: () => { for (let i = 0; i < 14; i++) ruido(.05, 420, i * .05, .15 + i * .02, 2); }, mastica: () => [0, .16, .32, .5].forEach(t => ruido(.07, 900, t, .4, 2)), huevo: () => { nota(300, 900, .12, 0, 'sine', .2); ruido(.05, 1500, .1, .3); }, raya: () => { ruido(.32, 1800, 0, .7, 3); nota(1400, 160, .3, 0, 'sawtooth', .12); }, eructo: () => { nota(95, 60, .55, 0, 'sawtooth', .22); nota(70, 48, .5, .06, 'square', .1); }, silba: () => nota(500, 1700, .28, 0, 'sine', .12), cohete: () => { ruido(1.2, 500, 0, .8, .5); nota(90, 700, .9, 0, 'sawtooth', .12); }, campana: () => { [880, 1320, 2217].forEach((f, i) => nota(f, f * .99, 1.3, 0, 'sine', .13 - i * .03)); }, campanas: () => [523, 659, 784, 1047, 1319].forEach((f, i) => { nota(f, f, 1.1, i * .09, 'sine', .1); nota(f * 2, f * 2, .5, i * .09, 'sine', .03); }), drama: () => [[110, 131, 165], [104, 131, 156]].forEach((A_, i) => A_.forEach(f => { nota(f, f * .995, .5 + i * .5, i * .2, 'sawtooth', .07); nota(f * 2, f * 2, .5 + i * .5, i * .2, 'triangle', .08); })), galope: () => [0, .1, .2, .42, .52, .62, .84, .94, 1.04].forEach(t => ruido(.05, 700, t, .6, 3)), lapiz: () => [0, .09, .2].forEach(t => ruido(.08, 4200, t, .12, 3))
};
const fx = n => { try { FX[n]?.(); } catch { } };

/* ── personajes: dibujos de Blender con hojas de gestos (h hablar · j alegría · s susto) ── */
const GN = { h: 8, j: 10, s: 8, n: 6 }, HOJAS = {};                            // h hablar · j alegría · s susto · n decir que no. CARAS y GEST: js/dibujos.js
const hoja = (q, g) => HOJAS[q + g] ||= (() => { const i = Object.assign(new Image(), { src: `img/a_${q}_${g}.webp` }); i.decode().then(() => i._ya = 1, () => { }); return i; })(), reparto = L => L.forEach(q => [...(GEST[q] || '')].forEach(g => hoja(q, g)));
const act = (q, cl = '') => { const e = document.createElement('div'); e.className = 'act ' + cl; viste(e, q); return e; };
const viste = (e, q) => { quieta(e); clearInterval(e._i); e.dataset.q = q; $$(':scope>img:not(.pu)', e).forEach(i => i.remove()); e.insertAdjacentHTML('afterbegin', im(q, 'n') + [...(CARAS[q] || '')].map(c => im(q + '-' + c, c)).join('')); return e; };
const cara = (e, k = '') => { e.dataset.k = k; };
const quieta = e => { clearInterval(e._a); e._a = 0; e.classList.remove('vivo'); $('.an', e)?.remove(); };
function anima(e, g, modo = 'una') {
  const q = e.dataset.q, I = $('img.n', e); if (CALMA || !I || !GEST[q]?.includes(g)) return false; const H = hoja(q, g); if (!H._ya || !I.naturalWidth) return false;
  quieta(e); const n = GN[g], filas = Math.ceil(n / 5), r = Math.min(e.clientWidth / I.naturalWidth, e.clientHeight / I.naturalHeight), w = I.naturalWidth * r * 1.24, h = I.naturalHeight * r * 1.3, d = document.createElement('i'); d.className = 'an';
  d.style.cssText = `width:${w}px;height:${h}px;left:${(e.clientWidth - w) / 2}px;background:url(${H.src}) 0 0/500% ${filas * 100}%`; e.append(d); requestAnimationFrame(() => requestAnimationFrame(() => d.isConnected && e.classList.add('vivo'))); let i = 0;
  e._a = setInterval(() => { i++; if (i >= n) { if (modo === 'bucle') i = 0; else if (modo === 'queda') i = n - 3; else return quieta(e); } d.style.backgroundPosition = `${(i % 5) * 25}% ${filas > 1 ? Math.floor(i / 5) * 100 / (filas - 1) : 0}%`; }, 83); return true;
}
const abre = (e, fuerte) => { clearInterval(e._i); if (anima(e, 'h', 'bucle')) return; let a = 0; e._i = setInterval(() => { a = !a; cara(e, a ? (fuerte ? 'w' : 'b') : ''); }, 120); }, cierra = e => { clearInterval(e._i); cara(e); if (e._a) quieta(e); };
const mueve = (e, K, o) => CALMA ? (Object.assign(e.style, o.fill === 'forwards' ? K[K.length - 1] : {}), Promise.resolve()) : e.animate(K, { easing: 'cubic-bezier(.3,1.3,.5,1)', ...o, duration: o.duration / RAP, delay: (o.delay || 0) / RAP }).finished.catch(() => { });

/* ── voces ── cada frase es un archivo; su nombre sale de quién la dice y qué dice */
const A = new Audio(), norma = n => n.toLowerCase().replace(/ñ/g, 'ny').normalize('NFD').replace(/[^a-z]/g, ''); let HAB = 0, DIR = 'cursos/en/voz/', LENG = 'en-US'; A.preload = 'auto';
function clave(q, t) { let h = 2166136261, k = 5381; for (const c of q + '|' + t) { const n = c.codePointAt(0); h = Math.imul(h ^ n, 16777619) >>> 0; k = (Math.imul(k, 33) ^ n) >>> 0; } return h.toString(36) + k.toString(36); }
/* tu nombre: en japonés se escribe con sus letras */
const llena = t => t.replaceAll('{N}', S.c === 'ja' ? kana(S.n) : S.n);
const sig = t => t.replaceAll('{N}', S.n);                                     // el significado lleva tu nombre como tú lo escribes
const calla = () => { HAB++; A.onended = A.onerror = null; A.pause(); try { speechSynthesis.cancel(); } catch { } Musica.sube(); };
/* habla(quién, qué, actor): suena la frase y el personaje mueve la boca */
function habla(q, t, e, dir = DIR, leng = LENG) {
  calla(); const id = HAB, con = t.includes('{N}'), nom = norma(S.n), hay = !con || (window.NOMBRES || new Set()).has(nom); Musica.baja(); if (e) abre(e);
  return new Promise(r => {
    let ya = 0; const fin = () => { if (ya) return; ya = 1; if (e) cierra(e); if (id === HAB) Musica.sube(); r(); }, boca = () => { try { const u = new SpeechSynthesisUtterance(llena(t).replace(/[[\]]/g, '')); u.lang = leng; u.rate = .85; u.onend = u.onerror = fin; speechSynthesis.speak(u); setTimeout(fin, 900 + t.length * 95); } catch { setTimeout(fin, 1200); } };
    if (window.MUDO) { (window.DICHO ||= []).push(dir + clave(q, t) + (con ? '_jose' : '')); return setTimeout(fin, 40); }
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return setTimeout(fin, 700);            // todavía no has tocado nada: el teléfono no deja sonar
    if (!hay) return boca();
    const r_ = A._r || 1; A._r = 0; A.preservesPitch = r_ === 1; A.defaultPlaybackRate = r_;                        // _r: la misma voz, más aguda o más grave, una sola vez
    A.src = `${dir}${clave(q, t)}${con ? '_' + nom : ''}.mp3`; A.onended = fin; A.onerror = () => { (window.FALTAN ||= new Set()).add(q + '|' + t); if (id === HAB) boca(); }; A.play().catch(x => { if (x.name === 'NotAllowedError') { subt(true); setTimeout(fin, 1600); } }); setTimeout(fin, 14000);
  });
}
const rect = (e, b = $('#esc')) => { const a = e.getBoundingClientRect(), o = b.getBoundingClientRect(); return { x: a.left - o.left, y: a.top - o.top, w: a.width, h: a.height }; };
/* ── los sitios, de un solo color ── cada dibujo de fondo se repinta una vez con el color del tema (claros y oscuros del mismo color) y se guarda; así no cuesta nada moverlo */
const TINTES = new Map(), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), CLIMAS = { calor: '#FF7A1C', noche: '#2C2A86' };
const tono = () => CLIMAS[$('#esc').dataset.clima] || $('#app').style.getPropertyValue('--pc').trim() || '#2F5BFF';
const tinta = (src, col = tono()) => {
  const k = src + '|' + col; if (TINTES.has(k)) return TINTES.get(k);
  const p = (async () => {
    const I = new Image(); I.src = src; await I.decode(); const z = Math.min(1, 2600 / I.naturalWidth), c = document.createElement('canvas'); c.width = I.naturalWidth * z; c.height = I.naturalHeight * z; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(I, 0, 0, c.width, c.height);
    const D = g.getImageData(0, 0, c.width, c.height), d = D.data, T = rgb(col).map(x => { const q = [x * .42, x * .86, x + (255 - x) * .22, x + (255 - x) * .62]; return Uint8ClampedArray.from({ length: 256 }, (_x, i) => { const u = i / 85, n = Math.min(2, Math.floor(u)); return q[n] + (q[n + 1] - q[n]) * (u - n); }); });
    for (let i = 0; i < d.length; i += 4) { const l = (d[i] * 77 + d[i + 1] * 151 + d[i + 2] * 28) >> 8; d[i] = T[0][l]; d[i + 1] = T[1][l]; d[i + 2] = T[2][l]; }
    g.putImageData(D, 0, 0); return URL.createObjectURL(await new Promise(r => c.toBlob(r, src.includes('_diner_f') ? 'image/png' : 'image/jpeg', .88)));
  })().catch(() => src);
  TINTES.set(k, p); return p;
};
/* pinta un <img> del fondo. Mientras tanto se ve el color liso */
const tine = async (e, col = tono()) => { const o = e.dataset.o ||= e.getAttribute('src'); e._col = col; if (!e.src.startsWith('blob:')) e.style.visibility = 'hidden'; const u = await tinta(o, col); if (e._col !== col) return; e.src = u; try { await e.decode(); } catch { } e.style.visibility = ''; return u; };

/* ── globos ── en el idioma que aprendes y, debajo, lo que significa. Cuando toca escuchar, el significado se esconde y se pide con un botón */
const quitaG = () => $$('.glo').forEach(g => g.replaceChildren());
function globo(cx, e, t, es, cl = '') {
  quitaG(); const G = cx.glo, r = e ? rect(e, G) : { x: G.clientWidth / 2, y: G.clientHeight * .3, w: 0, h: 0 }, b = document.createElement('button'), tr = es && es !== t ? sig(es) : ''; b.className = 'globo ' + cl; b.innerHTML = cl.includes('piensa') ? t : `<b>${esc(llena(t))}</b>${lee(t)}<small>${esc(tr)}</small>`; b.disabled = true; G.append(b);
  /* la letra, lo más grande que quepa entre el letrero y la cabeza de quien habla */
  if (!cl.includes('piensa')) { const L_ = cx.raiz && $('.let.hay', cx.raiz), hueco = Math.min(210, (e ? r.y + r.h * .06 - 12 : G.clientHeight * .6) - (L_ ? rect(L_, G).y + rect(L_, G).h + 4 : cx.alto || 58)); let z = Math.min(72, G.clientWidth * .19); do b.style.setProperty('--gz', z + 'px'); while ((b.offsetHeight > hueco || b.scrollWidth > b.clientWidth + 1) && (z -= 3) > (S.c === 'ja' ? 19 : 25)); }
  const w = b.offsetWidth, h = b.offsetHeight, W = G.clientWidth, c = r.x + r.w / 2, x = Math.max(8, Math.min(W - w - 8, c - w / 2)), arr = r.y + r.h * .06 - h - 12, le = cx.raiz && $('.let.hay', cx.raiz), y = Math.max(cx.alto || 58, arr, le ? rect(le, G).y + rect(le, G).h + 4 : 0); b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.setProperty('--c', Math.max(24, Math.min(w - 24, c - x)) + 'px');
  return b;
}
/* japonés: debajo de cada frase, cómo suena con nuestras letras */
const lee = t => S.c === 'ja' ? `<i class="lee">${esc(romaji(llena(t)))}</i>` : '';

/* ── tu compañero: siempre abajo, una frase corta cada vez ── */
const P = $('#pan'); P.innerHTML = '<div class="nar"></div><div class="lad"><p class="sub_"></p><div class="que"></div></div>';
let SUB = false; const subt = v => { SUB = v; $('#app').toggleAttribute('data-sub', v); $('#sub').setAttribute('aria-pressed', v); }; $('#sub').onclick = () => { fx('toque'); subt(!SUB); };
const limpia = (d = P) => { $('.que', d).replaceChildren(); $('.sub_', d).textContent = ''; };
const FLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>', FLECHA = () => `<button class="gr fle" aria-label="${_('Seguir')}">${FLE}</button>`;
/* la luz: lo que toca se ilumina, lo demás se apaga, y una mano enseña el gesto */
const apaga = () => $$('.luz,.ense').forEach(x => x.remove());
function luz(e, mano = 1, d = $('#app')) { if (!e?.isConnected) return; apaga(); const r = e.getBoundingClientRect(), o = $('#app').getBoundingClientRect(), L = document.createElement('i'); L.className = 'luz'; L.style.cssText = `left:${r.left - o.left - 10}px;top:${r.top - o.top - 8}px;width:${r.width + 20}px;height:${r.height + 16}px`; if (mano) L.innerHTML = im('mano'); d.append(L); }

/* ── tu voz: solo si quieres ── */
const RE = window.SpeechRecognition || window.webkitSpeechRecognition; let MIC = !!RE && !window.SINMIC;
const oye = () => new Promise(r => { let R, ya = 0; const fin = v => { if (ya) return; ya = 1; try { R.stop(); } catch { } r(v); }; try { R = new RE(); R.lang = LENG; R.maxAlternatives = 5; R.onresult = v => fin([...v.results[0]].map(x => x.transcript.toLowerCase().replace(/[’`]/g, "'"))); R.onerror = v => { if (!['no-speech', 'aborted'].includes(v.error)) MIC = false; fin([]); }; R.onend = () => fin([]); R.start(); setTimeout(() => fin([]), 7000); } catch { MIC = false; fin([]); } });
function confeti() { if (CALMA) return; const D = document.createElement('div'); D.className = 'confeti'; D.innerHTML = Array.from({ length: 30 }, (_, i) => `<i style="--x:${(Math.random() * 2 - 1) * 50}vw;--y:${-14 - Math.random() * 44}vh;--g:${Math.random() * 1400 - 700}deg;background:${['#FFB52E', '#E84A33', '#7CC4B0', '#FFF4DF'][i % 4]}"></i>`).join(''); $('#app').append(D); setTimeout(() => D.remove(), 2100); }
/* un «¡puf!» y te conviertes en lo que dijiste */
async function puf(e, q) { const X = e.matches('.ob') ? 'translateX(-50%) ' : ''; fx('magia'); const r = document.createElement('i'); r.className = 'puf'; e.append(r); await mueve(e, [{ transform: X + 'scale(1)' }, { transform: X + 'scale(1.15,.7)' }, { transform: X + 'scale(.2,1.3) rotate(20deg)' }], { duration: 260 }); viste(e, q); await mueve(e, [{ transform: X + 'scale(.2,1.3)' }, { transform: X + 'scale(1.2,.8)' }, { transform: X + 'scale(1)' }], { duration: 420 }); r.remove(); }
