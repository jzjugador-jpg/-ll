
const $ = s => document.querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const azar = a => a[Math.floor(Math.random() * a.length)];
const baraja = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ════════ LENGUA ════════ */
const P = {
  cara:   { t: 'la cara',    e: '🙂', c: '#9B6BFF', n: 's', en: 'face' },
  pelo:   { t: 'el pelo',    e: '💇', c: '#FFC300', n: 's', en: 'hair' },
  ojos:   { t: 'los ojos',   e: '👀', c: '#3EA0FF', n: 'p', en: 'eyes' },
  nariz:  { t: 'la nariz',   e: '👃', c: '#FF9F1C', n: 's', en: 'nose' },
  boca:   { t: 'la boca',    e: '👄', c: '#FF5A5F', n: 's', en: 'mouth' },
  orejas: { t: 'las orejas', e: '👂', c: '#FF6FB5', n: 'p', en: 'ears' }
};
const ORDEN = Object.keys(P);
const COL = {
  rojo:     { h: '#FF3B3B', en: 'red' },    azul:   { h: '#2F7BFF', en: 'blue' },
  verde:    { h: '#22C55E', en: 'green' },  amarillo: { h: '#FFD60A', en: 'yellow' },
  rosa:     { h: '#FF7EC4', en: 'pink' },   naranja:  { h: '#FF8A1C', en: 'orange' },
  morado:   { h: '#9B5DE5', en: 'purple' }, negro:    { h: '#2A2A3E', en: 'black' }
};
const COLS = Object.keys(COL);
const palabra = k => '<span class="w" style="background:' + P[k].c + '">' + P[k].t + '</span>';
const colw = c => '<span class="col" style="--h:' + COL[c].h + '">' + c + '</span>';
const orden = (k, c) => '<span class="pinta">Pinta</span> ' + palabra(k) + ' de ' + colw(c);
const ordenTxt = (k, c) => 'Pinta ' + P[k].t + ' de ' + c;
const tuParte = k => ({ cara: 'tu cara', pelo: 'tu pelo', ojos: 'tus ojos', nariz: 'tu nariz', boca: 'tu boca', orejas: 'tus orejas' })[k];

/* ════════ ESTADO ════════ */
const S = { nombre: '', est: 0, hechas: {}, sonido: true, forzado: false, obra: null, obraNombre: '', ordenes: [] };

/* ════════ SONIDO ════════ */
let AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (AC.state === 'suspended') AC.resume(); return AC; }
function tono(f1, f2, dur, tipo, vol, t0) {
  if (!S.sonido) return; const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + (t0 || 0);
  o.type = tipo || 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2 || f1, t + dur);
  g.gain.setValueAtTime(vol || .18, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .02);
}
const sOk = () => { tono(523, 523, .12, 'triangle', .2); tono(659, 659, .12, 'triangle', .2, .1); tono(784, 1046, .25, 'triangle', .2, .2); };
const sMal = () => tono(220, 130, .3, 'sawtooth', .09);
const sPop = () => tono(900, 300, .12, 'square', .09);
const sPinta = () => { tono(300, 900, .18, 'sine', .18); tono(900, 1300, .1, 'triangle', .1, .12); };
const sLengua = () => tono(1400, 200, .25, 'sawtooth', .08);
const sEstrella = () => [523, 659, 784, 1046, 1318].forEach((f, i) => tono(f, f, .18, 'triangle', .18, i * .09));
let VOZ = null;
function cargaVoces() { if (!window.speechSynthesis) return; const vs = speechSynthesis.getVoices(); VOZ = vs.find(v => /^es[-_](ES|MX|US)/i.test(v.lang)) || vs.find(v => /^es/i.test(v.lang)) || null; }
if (window.speechSynthesis) { cargaVoces(); speechSynthesis.onvoiceschanged = cargaVoces; }
const limpia = t => String(t).replace(/<[^>]+>/g, ' ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
function habla(t) {
  if (!window.speechSynthesis || !S.sonido) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(limpia(t)); u.lang = VOZ ? VOZ.lang : 'es-ES'; if (VOZ) u.voice = VOZ; u.pitch = 1.3; u.rate = .82; speechSynthesis.speak(u); } catch (e) {}
}

/* ════════ EFECTOS ════════ */
const ELOGIOS = ['¡Muy bien!', '¡Bravo!', '¡Genial!', '¡Súper!', '¡Olé!', '¡Eso es!'];
const ARCO = ['#FF3B3B', '#FF8A1C', '#FFD60A', '#22C55E', '#2F7BFF', '#9B5DE5', '#FF7EC4'];
function elogio(t) {
  const d = document.createElement('div'); d.className = 'elogio';
  d.innerHTML = Array.from(t || azar(ELOGIOS)).map((l, i) => '<span style="color:' + ARCO[i % ARCO.length] + '">' + (l === ' ' ? '&nbsp;' : l) + '</span>').join('');
  document.body.appendChild(d); setTimeout(() => d.remove(), 1500);
}
function confeti(n, em) {
  if (REDUCE) return;
  em = em || ['⭐', '🎨', '🖍️', '🦎', '🎉', '💧'];
  for (let i = 0; i < (n || 18); i++) {
    const s = document.createElement('span'); s.className = 'confeti'; s.textContent = azar(em);
    s.style.left = (Math.random() * 100) + 'vw'; s.style.top = '-50px'; document.body.appendChild(s);
    s.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(' + (innerHeight + 100) + 'px) rotate(' + (Math.random() * 720 - 360) + 'deg)' }],
      { duration: 1600 + Math.random() * 1300, easing: 'cubic-bezier(.3,.6,.6,1)', delay: Math.random() * 300 }).onfinish = () => s.remove();
  }
}

/* ════════ LALO, EL CAMALEÓN ════════ */
const L = 'stroke="#2B2340" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
function laloSVG(color) {
  return '<svg class="lalo" viewBox="0 0 280 200" style="--piel:' + (color || '#22C55E') + '" role="img" aria-label="Lalo, el camaleón"><g class="todo">' +
    '<g class="cola"><path class="piel-s linea" d="M76 116 Q20 124 20 86 Q22 54 52 56 Q76 60 72 84 Q68 102 50 96 Q38 90 46 80" fill="none" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M76 116 Q20 124 20 86 Q22 54 52 56 Q76 60 72 84 Q68 102 50 96 Q38 90 46 80" fill="none" stroke="#2B2340" stroke-width="3" stroke-dasharray="2 10" opacity=".35"/></g>' +
    '<path class="piel linea" d="M96 150 L86 182 L104 182 M168 150 L172 182 L190 182" fill="none" stroke="#2B2340" stroke-width="6"/>' +
    '<ellipse class="piel linea" cx="132" cy="118" rx="66" ry="42" ' + L + '/>' +
    '<path d="M86 104 Q132 88 178 104" fill="none" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>' +
    '<path class="piel linea" d="M84 84 L94 66 L104 80 L114 62 L124 78 L134 60 L144 78 L154 62 L162 82" ' + L + '/>' +
    '<path class="lengua" d="M222 112 L272 112" stroke="#FF5A8A" stroke-width="9" stroke-linecap="round"/><circle class="lengua" cx="272" cy="112" r="9" fill="#FF5A8A"/>' +
    '<path class="piel linea" d="M170 90 Q214 70 238 104 Q232 128 196 132 Q172 130 166 112 Z" ' + L + '/>' +
    '<path d="M206 118 Q222 120 234 112" fill="none" stroke="#2B2340" stroke-width="4" stroke-linecap="round"/>' +
    '<circle class="piel linea" cx="200" cy="92" r="21" ' + L + '/><circle cx="200" cy="92" r="12" fill="#fff" stroke="#2B2340" stroke-width="4"/>' +
    '<g class="pupila"><circle cx="203" cy="92" r="6" fill="#2B2340"/><circle cx="205" cy="90" r="2" fill="#fff"/></g>' +
    '<circle cx="186" cy="118" r="6" fill="#FF8FB1" opacity=".55"/>' +
  '</g></svg>';
}
function lalo(cont, color) {
  cont.innerHTML = laloSVG(color); const svg = cont.querySelector('svg');
  return {
    svg,
    color(c) { svg.style.setProperty('--piel', c in COL ? COL[c].h : c); },
    accion(cls, ms) { svg.classList.remove(cls); void svg.getBoundingClientRect(); svg.classList.add(cls); setTimeout(() => svg.classList.remove(cls), ms || 800); }
  };
}
/* caras de Lalo en los bocadillos: cada una con un color distinto */
$$('.charla .cara-lalo').forEach((c, i) => { c.innerHTML = laloSVG(COL[COLS[i % COLS.length]].h); });

/* ════════ LA CARA PARA COLOREAR ════════ */
const T = 'stroke="#2B2340" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
function caraSVG() {
  const B = '#FFFFFF';
  return '<svg viewBox="0 0 320 340" role="img" aria-label="una cara para colorear" style="overflow:visible">' +
    '<g class="parte" data-parte="orejas"><ellipse data-f="orejas" cx="40" cy="196" rx="32" ry="42" fill="' + B + '" ' + T + '/><path d="M30 178 Q48 196 30 214" fill="none" stroke="#2B2340" stroke-width="4"/>' +
      '<ellipse data-f="orejas" cx="280" cy="196" rx="32" ry="42" fill="' + B + '" ' + T + '/><path d="M290 178 Q272 196 290 214" fill="none" stroke="#2B2340" stroke-width="4"/></g>' +
    '<g class="parte" data-parte="cara"><ellipse data-f="cara" cx="160" cy="196" rx="108" ry="122" fill="' + B + '" ' + T + '/></g>' +
    '<g class="parte" data-parte="pelo"><path data-f="pelo" d="M50 160 Q36 66 108 54 Q116 14 160 40 Q204 10 214 56 Q288 66 270 160 Q246 104 204 110 Q182 72 160 108 Q134 74 116 110 Q76 100 50 160 Z" fill="' + B + '" ' + T + '/></g>' +
    '<g class="parte" data-parte="ojos"><g class="blink"><ellipse cx="116" cy="186" rx="26" ry="30" fill="#fff" ' + T + '/><circle data-f="ojos" cx="118" cy="190" r="14" fill="' + B + '" ' + T + '/><circle cx="120" cy="192" r="6" fill="#2B2340"/><circle cx="114" cy="185" r="4" fill="#fff"/></g>' +
      '<g class="blink"><ellipse cx="204" cy="186" rx="26" ry="30" fill="#fff" ' + T + '/><circle data-f="ojos" cx="202" cy="190" r="14" fill="' + B + '" ' + T + '/><circle cx="204" cy="192" r="6" fill="#2B2340"/><circle cx="198" cy="185" r="4" fill="#fff"/></g></g>' +
    '<g class="parte" data-parte="nariz"><path data-f="nariz" d="M160 206 Q146 240 150 246 Q160 252 170 246 Q174 240 160 206 Z" fill="' + B + '" ' + T + '/></g>' +
    '<g class="parte" data-parte="boca"><path data-f="boca" d="M106 266 Q160 326 214 266 Q160 284 106 266 Z" fill="' + B + '" ' + T + '/><path d="M146 292 Q160 304 174 292" fill="none" stroke="#2B2340" stroke-width="4" stroke-linecap="round"/></g>' +
  '</svg>';
}
function crearCara(cont) {
  cont.innerHTML = caraSVG(); const svg = cont.querySelector('svg'), col = {};
  return {
    svg, col,
    pinta(k, c, mudo) { if (c) col[k] = c; else delete col[k]; $$('[data-f="' + k + '"]', svg).forEach(e => e.setAttribute('fill', c ? COL[c].h : '#FFFFFF')); if (!mudo) { sPinta(); this.efecto(k, 'brilla'); } },
    borra() { ORDEN.forEach(k => this.pinta(k, null, true)); },
    colores(o) { this.borra(); Object.keys(o).forEach(k => this.pinta(k, o[k], true)); },
    efecto(k, cls) { const g = svg.querySelector('[data-parte="' + k + '"]'); if (!g) return; g.classList.remove('menea', 'brilla'); void g.getBoundingClientRect(); g.classList.add(cls); setTimeout(() => g.classList.remove(cls), 1000); },
    sel(k) { $$('.parte', svg).forEach(g => g.classList.toggle('sel', g.dataset.parte === k)); },
    onTap(fn) { svg.addEventListener('click', e => { const g = e.target.closest('.parte'); if (g) fn(g.dataset.parte); }); }
  };
}
const igual = (a, b) => { const ks = new Set(Object.keys(a).concat(Object.keys(b))); for (const k of ks) if (a[k] !== b[k]) return false; return true; };
function gotas(cont, alTocar, cols) {
  cont.innerHTML = (cols || COLS).map(c => '<button class="gota" data-c="' + c + '" style="--h:' + COL[c].h + '"><i></i><b>' + c + '</b></button>').join('');
  $$('.gota', cont).forEach(b => b.onclick = () => alTocar(b.dataset.c, b));
}
function botonesPartes(cont, alTocar) {
  cont.innerHTML = ORDEN.map(k => '<button class="pbtn" data-k="' + k + '" style="background:' + P[k].c + '" aria-pressed="false">' + P[k].e + ' ' + P[k].t + '</button>').join('');
  $$('.pbtn', cont).forEach(b => b.onclick = () => { $$('.pbtn', cont).forEach(x => x.setAttribute('aria-pressed', x === b)); sPop(); alTocar(b.dataset.k); });
}

