/* ── MOTOR: pantalla, voz, micrófono, sonidos y guardado ── */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const espera = ms => new Promise(r => setTimeout(r, ms)), azar = a => a[Math.floor(Math.random() * a.length)], mezcla = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CALMA = matchMedia('(prefers-reduced-motion: reduce)').matches;
const IC = { son: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', x: '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>', candado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>', ok: '<path d="M5 13l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', lento: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IC[n]}</svg>`;

/* ── guardado: en este teléfono, y en un código que cabe en un enlace ── */
const LLAVE = 'vendulanguages-1', VACIO = { n: '', x: '', c: '', h: [], o: [], d: 0, fin: '' };
const limpiaS = o => { const s = { ...VACIO }; if (o && typeof o === 'object') { s.n = String(o.n || '').slice(0, 16); s.x = VAR[o.x] ? o.x : ''; s.c = PAISES.some(p => p[0] === o.c) ? o.c : ''; s.h = [1, 2, 3, 4].filter(i => Array.isArray(o.h) && o.h.includes(i)); s.o = Object.keys(PERDIDOS).filter(k => Array.isArray(o.o) && o.o.includes(k)); s.d = Math.min(99999, Math.max(0, o.d | 0)); s.fin = o.fin === 'si' || o.fin === 'no' ? o.fin : ''; } return s; };
let S = { ...VACIO }, GUARDA = true, PRUEBA = false;
const aCodigo = s => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deCodigo = c => { try { const m = /([A-Za-z0-9_-]{12,})=*\s*$/.exec(c.trim()); const b = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')); const s = limpiaS(JSON.parse(new TextDecoder().decode(Uint8Array.from(b, x => x.charCodeAt(0))))); return s.n && s.x ? s : null; } catch { return null; } };
const guarda = () => { try { localStorage.setItem(LLAVE, JSON.stringify(S)); } catch { GUARDA = false; } };
const carga = () => { try { return limpiaS(JSON.parse(localStorage.getItem(LLAVE))); } catch { GUARDA = false; return { ...VACIO }; } };

/* ── sonidos hechos en el momento ── */
let AC; const ac = () => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch { } return AC; };
const nota = (f, g, d, t = 0, tipo = 'sine', v = .2) => { const a = ac(); if (!a) return; const o = a.createOscillator(), n = a.createGain(), t0 = a.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(Math.max(20, g), t0 + d); n.gain.setValueAtTime(.0001, t0); n.gain.exponentialRampToValueAtTime(v, t0 + .008); n.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(n).connect(a.destination); o.start(t0); o.stop(t0 + d + .05); };
const ruido = (d, f, t = 0, v = .2, q = 1) => { const a = ac(); if (!a) return; const b = a.createBuffer(1, a.sampleRate * d, a.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / c.length); const s = a.createBufferSource(), F = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.value = v; s.connect(F).connect(g).connect(a.destination); s.start(a.currentTime + t); };
const FX = {
  toque: () => { nota(520, 700, .06, 0, 'triangle', .12); }, carta: () => ruido(.07, 2600, 0, .25), quita: () => ruido(.07, 1200, 0, .2), ding: () => { nota(2093, 2090, .9, 0, 'sine', .16); nota(4186, 4180, .5, 0, 'sine', .05); },
  sello: () => { ruido(.12, 300, 0, .8); nota(110, 60, .16, 0, 'triangle', .4); }, bien: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, f, .22, i * .07, 'triangle', .14)), mal: () => { nota(180, 120, .22, 0, 'square', .05); nota(150, 95, .25, .1, 'square', .05); },
  uh: () => { [233, 277, 349].forEach(f => nota(f, f * .97, 1.3, 0, 'sawtooth', .025)); }, magia: () => { for (let i = 0; i < 9; i++) nota(700 + i * 190, 900 + i * 200, .14, i * .035, 'sine', .07); ruido(.4, 5000, 0, .06); }, grito: () => { nota(300, 900, .18, 0, 'sawtooth', .05); ruido(.2, 900, 0, .15); },
  liga: () => { for (let i = 0; i < 6; i++) nota(190 - i * 12, 150, .08, i * .045, 'triangle', .22 - i * .03); }, prensa: () => { ruido(.7, 5200, 0, .3, .6); nota(90, 60, .18, 0, 'triangle', .4); }, garra: () => { for (let i = 0; i < 8; i++) nota(140, 135, .05, i * .07, 'square', .04); }, moneda: () => { nota(1318, 1318, .1, 0, 'square', .06); nota(1760, 1760, .35, .08, 'square', .06); },
  puerta: () => { nota(90, 160, .35, 0, 'sawtooth', .05); ruido(.1, 200, .38, .8); nota(1800, 1790, .5, .05, 'sine', .06); }, pasos: () => [0, .28, .56, .84].forEach(t => ruido(.06, 240, t, .7)), grillos: () => { for (let i = 0; i < 10; i++) nota(4300, 4200, .04, i * .11 + (i > 4 ? .35 : 0), 'sine', .03); }, timbre: () => { for (let i = 0; i < 16; i++) nota(i % 2 ? 950 : 1250, i % 2 ? 950 : 1250, .05, i * .05, 'square', .05); },
  retumba: () => { nota(70, 32, 1.1, 0, 'sawtooth', .25); ruido(1, 120, 0, .9); }, tic: () => { nota(1200, 900, .04, 0, 'square', .1); nota(900, 700, .04, .5, 'square', .1); nota(523, 523, .8, 1, 'triangle', .12); }, chispa: () => { ruido(.3, 3200, 0, .5, 3); nota(120, 118, .5, 0, 'sawtooth', .07); }
};
const fx = n => { try { FX[n]?.(); } catch { } };

/* ── voz: cada frase es un archivo grabado ── */
const A = new Audio(); A.preload = 'auto'; let LENTO = false, HAB = 0;
const llena = t => String(t).replaceAll('{N}', S.n).replaceAll('{C}', S.c || 'Venezuela');
const voz = t => String(t).replaceAll('{C}', S.c || 'Venezuela').replace(/\s*\{N\}\s*\.?/g, '').trim();
const calla = () => { HAB++; A.onended = A.onerror = null; A.pause(); $$('.habla').forEach(e => cierraBoca(e)); };
const CON_B = ['dot', 'walt', 'june', 'yo', 'earl', 'horse', 'moon', 'sandwich', 'cactus', 'pigeon', 'breakfast'], CON_W = ['dot', 'walt', 'june', 'yo'];
const abreBoca = e => { const b = e.dataset.b; if (!b) return; e.classList.add('habla'); clearInterval(e._i); let a = 0; const I = $('img', e), B = $('img.b', e); if (B) e._i = setInterval(() => { a = !a; B.style.opacity = a ? 1 : 0; }, 130); };
const cierraBoca = e => { clearInterval(e._i); e.classList.remove('habla'); const B = $('img.b', e); if (B) B.style.opacity = 0; };
function habla(q, t, lento) {
  calla(); const id = HAB, tx = voz(t); if (!tx || tx === '…') return espera(500); const e = $(`#esc .act[data-q="${q}"]`);
  return new Promise(r => {
    let ya = 0; const fin = () => { if (ya) return; ya = 1; if (e) cierraBoca(e); r(id === HAB); };
    A.src = `voz/${clave(q, tx)}.mp3`; A.playbackRate = lento ? .7 : 1; if ('preservesPitch' in A) A.preservesPitch = true; if (e) abreBoca(e);
    A.onended = fin; A.onerror = () => { (window.FALTAN ||= new Set()).add(q + '|' + tx); setTimeout(fin, 400 + tx.length * 45); }; const p = A.play(); if (p) p.catch(() => setTimeout(fin, 400 + tx.length * 45)); setTimeout(fin, 9000);
  });
}

/* ── micrófono: reconoce si se puede; si no, graba y compara; si no, deja seguir ── */
const RE = window.SpeechRecognition || window.webkitSpeechRecognition;
let MODO = RE ? 'oye' : (navigator.mediaDevices && window.MediaRecorder ? 'graba' : 'nada');
const NUM = { 9: 'nine', 4: 'four' };
const norma = t => t.toLowerCase().replace(/[’`]/g, "'").replace(/\bwhat's\b/g, 'what is').replace(/\bi'm\b/g, 'i am').replace(/\byou're\b/g, 'you are').replace(/\bit's\b/g, 'it is').replace(/\bpancake\b/g, 'pancakes').replace(/\bdon't\b/g, 'do not').replace(/[^a-záéíóúñü0-9 ]/g, ' ').replace(/\b[49]\b/g, m => NUM[m]).replace(/\s+/g, ' ').trim();
/* cuánto se parece lo oído a lo esperado, palabra por palabra y en orden (0 a 1) */
function parecido(oido, meta) { const a = norma(oido).split(' '), b = norma(meta).split(' ').filter(Boolean); if (!b.length) return 0; const M = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0)); for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) M[i][j] = a[i - 1] === b[j - 1] ? M[i - 1][j - 1] + 1 : Math.max(M[i - 1][j], M[i][j - 1]); return M[a.length][b.length] / b.length; }
let ESC = null;
function escucha(alOir) {
  return new Promise(r => {
    let R; try { R = new RE(); } catch { return r({ e: 'nada' }); }
    let mejor = [], ya = 0; const fin = o => { if (ya) return; ya = 1; ESC = null; clearTimeout(T); try { R.stop(); } catch { } r(o); }; const T = setTimeout(() => fin(mejor.length ? { t: mejor } : { e: 'silencio' }), 8000);
    ESC = () => fin(mejor.length ? { t: mejor } : { e: 'silencio' }); R.lang = 'en-US'; R.interimResults = true; R.maxAlternatives = 4;
    R.onresult = v => { const u = v.results[v.results.length - 1]; mejor = [...v.results].length > 1 ? [[...v.results].map(x => x[0].transcript).join(' ')] : [...u].map(x => x.transcript); alOir?.(mejor[0]); if (u.isFinal) fin({ t: mejor }); };
    R.onerror = v => { if (v.error === 'no-speech' || v.error === 'aborted') return fin({ e: 'silencio' }); MODO = 'nada'; fin({ e: v.error }); }; R.onend = () => fin(mejor.length ? { t: mejor } : { e: 'silencio' });
    try { R.start(); } catch { fin({ e: 'nada' }); }
  });
}
async function graba(ms) {
  const s = await navigator.mediaDevices.getUserMedia({ audio: true }); const R = new MediaRecorder(s), P = []; R.ondataavailable = e => P.push(e.data);
  return new Promise(r => { R.onstop = () => { s.getTracks().forEach(t => t.stop()); ESC = null; r(URL.createObjectURL(new Blob(P, { type: R.mimeType }))); }; ESC = () => R.state !== 'inactive' && R.stop(); R.start(); setTimeout(() => ESC?.(), ms); });
}

/* ── la escena: fondo, personaje, cosas y globo ── */
const FONDO = { noche: 'f_noche', barra: 'f_barra', mesa: 'f_mesa', puerta: 'f_puerta', dia: 'f_dia' };
const src = n => `img/${n}.webp`, im = (n, cl = '') => `<img class="${cl}" src="${src(n)}" alt="" draggable="false">`;
const palabras = t => esc(t).split(' ').map((w, i) => `<button class="pal" style="animation-delay:${i * 60}ms" data-w="${w.replace(/&#39;/g, '’')}">${w}</button>`).join(' ');
function escenario({ f, q, cara = '', y = [], c = '', cartel, oscuro, calor }) {
  const E = $('#esc'); if (f && E.dataset.f !== f) { E.dataset.f = f; $('#fon').innerHTML = im(FONDO[f]); $('#fon img').onerror = null; if (!CALMA) $('#fon').animate([{ opacity: .2, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'ease-out' }); }
  E.className = [c, oscuro && 'oscuro', calor && 'calor'].filter(Boolean).join(' '); const kk = [q, cara, ...y].join();
  if (E.dataset.k !== kk) {
    const antes = E.dataset.q; E.dataset.k = kk; E.dataset.q = q || '';
    $('#acts').innerHTML = q ? `<div class="act ${q}" data-q="${q}" data-b="${CON_B.includes(q) ? 1 : ''}">${im(q + (cara === 'w' && CON_W.includes(q) ? '-w' : ''))}${CON_B.includes(q) ? im(q + '-b', 'b') : ''}${y.includes('hat') && q !== 'walt' ? im('hat', 'gorro') : ''}</div>${y.filter(n => n !== 'hat' || q === 'walt').map((n, i) => `<div class="cosa c${i}">${im(n)}</div>`).join('')}` : '';
    if (!CALMA) { if (antes !== q) $('.act')?.animate([{ transform: 'translateY(60%) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,1.3,.4,1)' }); else $('.act')?.animate([{ transform: 'scale(1.03,.97)' }, { transform: 'none' }], { duration: 220 }); $$('.cosa').forEach(e => e.animate([{ transform: 'scale(0) rotate(-40deg)' }, { transform: 'none' }], { duration: 520, delay: 160, fill: 'backwards', easing: 'cubic-bezier(.2,1.6,.4,1)' })); }
  }
  $('#cartel').textContent = cartel || ''; $('#cartel').hidden = !cartel; $('#nieve').innerHTML = c === 'nieve' ? Array.from({ length: 34 }, (_, i) => `<i style="left:${i * 3}%;animation-delay:${-(i * 7 % 30) / 10}s"></i>`).join('') : '';
}
function globo(t, es, q) {
  const G = $('#globo'); G.hidden = !t || t === '…'; if (G.hidden) return; G.innerHTML = `<p class="en">${palabras(llena(t))}</p><p class="es" hidden>${esc(llena(es || ''))}</p><div class="gb"><button data-g="oir" aria-label="Escuchar otra vez">${ic('son')}</button><button data-g="len" aria-label="Escuchar despacio">${ic('lento')}<span>Lento</span></button>${es ? '<button data-g="es">Español</button>' : ''}</div>`;
  G.onclick = v => { v.stopPropagation(); const b = v.target.closest('[data-g]'), w = v.target.closest('.pal'); if (b) { if (b.dataset.g === 'es') { const p = $('.es', G); p.hidden = !p.hidden; } else habla(q, t, b.dataset.g === 'len'); } else if (w) traduce(w); };
}
function traduce(w) { const k = w.dataset.w.toLowerCase().replace(/’/g, "'").replace(/[^a-z' ]/g, ''), e = DIC[k]; $('.trad')?.remove(); if (!e) return; const d = document.createElement('div'); d.className = 'trad'; d.textContent = e; document.body.append(d); const r = w.getBoundingClientRect(); d.style.left = Math.max(8, Math.min(innerWidth - d.offsetWidth - 8, r.left + r.width / 2 - d.offsetWidth / 2)) + 'px'; d.style.top = r.bottom + 6 + 'px'; setTimeout(() => d.remove(), 1900); }
const panel = (h, cl = '') => { const p = $('#pan'); p.className = cl; p.innerHTML = h; p.scrollTop = 0; if (!CALMA) p.animate([{ transform: 'translateY(24px)', opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' }); return p; };
const clic = (s, e = $('#pan')) => new Promise(r => { $(s, e).onclick = v => { fx('toque'); r(v); }; });
/* la cuenta del diner */
const cuenta = ({ l = [], sello = '', cl = '', mesa = 9, hora = '3:07 AM' }) => `<div class="cuenta ${cl}"><header><b>GUEST CHECK</b><i>No. 000${mesa}</i></header><div class="ct"><span>TABLE <b>${mesa}</b></span><span>TIME <b>${hora}</b></span></div>${l.map(x => `<p>${x}</p>`).join('')}${sello ? `<em class="sello">${sello}</em>` : ''}</div>`;
const TICKET = {
  nombre: () => cuenta({ l: [`NAME <q>${esc(S.n)}</q>`, '<s class="mancha"></s>'] }), tapado: () => cuenta({ l: [`NAME <q>${esc(S.n)}</q>`, '<s class="mancha gorda"></s>', '&nbsp;'] }), pagado: () => cuenta({ l: [`NAME <q>${esc(S.n)}</q>`, `<q class="tacha">${VAR[S.x].pide}</q>`, 'TOTAL <b>$3.07</b>'], sello: 'PAID', hora: '3:08 AM' }),
  foto: () => `<div class="polaroid">${im('f_mesa')}${im('yo', 'yo')}<b>3:07 a.m.</b></div>`, june: () => cuenta({ mesa: 4, l: ['NAME <q>June</q>', '<q>I want more time.</q>', '1987'], sello: 'OPEN' })
};
