
/* ════════════════════════════════════════════════════════════════
   EL TALLER DE LALO · 3 · ¿CUÁNTOS OJOS TIENE?   (tiene + número + parte)
   ════════════════════════════════════════════════════════════════ */
const MENU_HOLA = '¡Mis amigos monstruos han venido a verme! ¿Contamos sus ojos? 👀';
const CONFE = ['⭐', '👀', '👾', '🦎', '🎉', '🔢'];
const G = {};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis'];
const NC = ['#999', '#FF3B3B', '#FF8A1C', '#FFD60A', '#22C55E', '#2F7BFF', '#9B5DE5'];   // un color por número
const M = {
  cabezas: { s: 'cabeza', p: 'cabezas', f: true,  e: '🙂', c: '#B79BFF', max: 3, en: 'head' },
  ojos:    { s: 'ojo',    p: 'ojos',    f: false, e: '👁️', c: '#3EA0FF', max: 6, en: 'eye' },
  brazos:  { s: 'brazo',  p: 'brazos',  f: false, e: '💪', c: '#2EC4B6', max: 6, en: 'arm' },
  piernas: { s: 'pierna', p: 'piernas', f: true,  e: '🦵', c: '#4D7CFE', max: 4, en: 'leg' }
};
const MK = Object.keys(M);
/* «una cabeza», «un ojo», «tres ojos» */
const cuantos = (k, n) => n === 1 ? (M[k].f ? 'una ' : 'un ') + M[k].s : NUM[n] + ' ' + M[k].p;
const cuantosHTML = (k, n) => '<span class="w" style="background:' + NC[n] + ';color:' + (n === 3 ? 'var(--tinta)' : '#fff') + '">' + (n === 1 ? (M[k].f ? 'una' : 'un') : NUM[n]) + '</span> <span class="w" style="background:' + M[k].c + '">' + (n === 1 ? M[k].s : M[k].p) + '</span>';
const tieneHTML = (k, n) => '<span class="pinta">Tiene</span> ' + cuantosHTML(k, n);
const describeM = (m, ks) => (ks || MK).map(k => 'Tiene ' + cuantos(k, m[k]) + '.').join(' ');

/* ── el monstruo, dibujado a partir de sus números ── */
const KM = 'stroke="#2B2340" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
function monstruoSVG(m) {
  const col = COL[m.color] ? COL[m.color].h : (m.color || '#22C55E');
  const H = { 1: [[130, 82, 40]], 2: [[92, 88, 34], [168, 88, 34]], 3: [[70, 100, 29], [130, 72, 29], [190, 100, 29]] }[m.cabezas];
  let s = '<svg class="monstruo" viewBox="0 0 260 300" role="img" aria-label="un monstruo"><ellipse cx="130" cy="290" rx="78" ry="8" fill="rgba(0,0,0,.14)"/><g class="todo">';
  /* piernas */
  for (let i = 0; i < m.piernas; i++) { const x = 130 + (i - (m.piernas - 1) / 2) * 32; s += '<g class="pierna"><rect x="' + (x - 11) + '" y="222" width="22" height="52" rx="10" fill="' + col + '" ' + KM + '/><ellipse cx="' + x + '" cy="278" rx="17" ry="9" fill="' + col + '" ' + KM + '/></g>'; }
  /* brazos */
  for (let i = 0; i < m.brazos; i++) { const d = i % 2, nivel = Math.floor(i / 2), y = 150 + nivel * 26, x0 = d ? 192 : 68, x1 = d ? 238 : 22;
    s += '<g class="brazo ' + (d ? 'd' : 'i') + '" style="animation-delay:-' + (i * .2) + 's"><path d="M' + x0 + ' ' + y + ' Q' + ((x0 + x1) / 2) + ' ' + (y - 14) + ' ' + x1 + ' ' + (y - 6) + '" fill="none" stroke="#2B2340" stroke-width="15" stroke-linecap="round"/><path d="M' + x0 + ' ' + y + ' Q' + ((x0 + x1) / 2) + ' ' + (y - 14) + ' ' + x1 + ' ' + (y - 6) + '" fill="none" stroke="' + col + '" stroke-width="8" stroke-linecap="round"/><circle cx="' + x1 + '" cy="' + (y - 6) + '" r="9" fill="' + col + '" ' + KM + '/></g>'; }
  /* cuerpo */
  s += '<ellipse cx="130" cy="172" rx="68" ry="64" fill="' + col + '" ' + KM + '/><ellipse cx="130" cy="186" rx="38" ry="30" fill="#fff" opacity=".35"/>';
  /* cabezas con sus ojos y su boca */
  const porCab = H.map((_, j) => Math.floor(m.ojos / m.cabezas) + (j < m.ojos % m.cabezas ? 1 : 0));
  H.forEach(([hx, hy, r], j) => {
    s += '<circle cx="' + hx + '" cy="' + hy + '" r="' + r + '" fill="' + col + '" ' + KM + '/>';
    const e = porCab[j], er = e > 2 ? r * .22 : r * .3;
    for (let q = 0; q < e; q++) { const ex = hx + (q - (e - 1) / 2) * (er * 2.3), ey = hy - r * .15 - (e > 3 && q % 2 ? er * 1.4 : 0);
      s += '<g class="ojo" style="animation-delay:-' + (Math.random() * 3).toFixed(2) + 's"><circle cx="' + ex + '" cy="' + ey + '" r="' + er + '" fill="#fff" stroke="#2B2340" stroke-width="3"/><circle cx="' + (ex + er * .2) + '" cy="' + (ey + er * .15) + '" r="' + (er * .5) + '" fill="#2B2340"/></g>'; }
    s += '<path d="M' + (hx - r * .4) + ' ' + (hy + r * .42) + ' Q' + hx + ' ' + (hy + r * .78) + ' ' + (hx + r * .4) + ' ' + (hy + r * .42) + '" fill="#fff" stroke="#2B2340" stroke-width="3.5" stroke-linejoin="round"/>';
  });
  return s + '</g></svg>';
}
const COLS_M = ['rojo', 'azul', 'verde', 'amarillo', 'rosa', 'naranja', 'morado'];
function monstruoAzar() { return { cabezas: azar([1, 1, 1, 2, 2, 3]), ojos: 1 + Math.floor(Math.random() * 6), brazos: 1 + Math.floor(Math.random() * 6), piernas: 1 + Math.floor(Math.random() * 4), color: azar(COLS_M) }; }
const igualM = (a, b) => MK.every(k => a[k] === b[k]);
function monstruosDistintos(n, clave) {
  const out = []; let t = 0;
  while (out.length < n && t++ < 500) { const m = monstruoAzar(); if (out.every(o => clave ? o[clave] !== m[clave] : !igualM(o, m))) out.push(m); }
  return out;
}
/* la máquina de monstruos: − n + para cada parte */
function maquinaM(cont, m, alCambiar) {
  cont.innerHTML = MK.map(k => '<div class="contador"><span class="ic">' + M[k].e + '</span><span>' + M[k].p + '</span><button data-k="' + k + '" data-d="-1">−</button><b id="mq-' + k + '">' + m[k] + '</b><button data-k="' + k + '" data-d="1">+</button></div>').join('');
  $$('button', cont).forEach(b => b.onclick = () => { const k = b.dataset.k, v = m[k] + (+b.dataset.d); if (v < 1 || v > M[k].max) { sMal(); return; } m[k] = v; $('#mq-' + k).textContent = v; tono(400 + v * 90, 400 + v * 90, .1, 'triangle', .12); alCambiar(m, k); });
}
const dadoHTML = n => { const P_ = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n]; return Array.from({ length: 9 }, (_, i) => '<i style="visibility:' + (P_.includes(i) ? 'visible' : 'hidden') + '"></i>').join(''); };
/* el cuerpo de la clase 2, para el dado loco */
const B2 = { cabeza: ['la cabeza', '🙆'], brazos: ['los brazos', '💪'], manos: ['las manos', '👐'], barriga: ['la barriga', '🍩'], piernas: ['las piernas', '🦵'], pies: ['los pies', '🦶'] };

const ACTS = [
/* ─── 1 · LOS NÚMEROS ─── */
{ id: 'numeros', e: '🎲', t: 'Los números', d: 'Del uno al seis', min: 4, c: '#FFE7A3', n: 6,
  bo: '¡Toca un dado! Cuento los bichos.', boEn: 'Tap a dice! I count the bugs.', orden: 'Toca y cuenta',
  nota: '<b>Objetivo:</b> repasar (o aprender) los números del uno al seis, que hoy van dentro de la frase. Cada número tiene su color y lo conserva toda la clase.<span class="guion">"Toca el tres… ¡uno, dos, tres bichos! Cuenta conmigo con los dedos."</span><b>Criterio:</b> que cuente en voz alta con los dedos. Si ya los sabe, hazlo en dos minutos y pasa al 2.',
  init(z) {
    const vistos = new Set();
    z.innerHTML = '<div class="panel"><div class="grande-n" id="nn">🎲</div><div class="bichos" id="nb"></div><div class="dado-cara" id="nd">' + [1, 2, 3, 4, 5, 6].map(n => '<button class="dado" data-n="' + n + '" style="border-color:' + NC[n] + '">' + dadoHTML(n) + '</button>').join('') + '</div></div>';
    $$('#nd .dado').forEach(b => b.onclick = () => {
      const n = +b.dataset.n; b.classList.remove('gira'); void b.offsetWidth; b.classList.add('gira', 'visto'); $('#nn').innerHTML = '<span style="color:' + NC[n] + '">' + n + '</span> ' + NUM[n];
      $('#nb').innerHTML = ''; const bi = azar(['🐞', '🪰', '🦋', '🐛', '🐝']); (z._t || []).forEach(clearTimeout); z._t = [];
      for (let i = 0; i < n; i++) { const t = setTimeout(() => { $('#nb').insertAdjacentHTML('beforeend', '<span>' + bi + '</span>'); tono(500 + i * 80, 500 + i * 80, .1, 'triangle', .14); }, i * 350); z._t.push(t); TIMERS.push(t); }
      TIMERS.push(setTimeout(() => habla(Array.from({ length: n }, (_, i) => NUM[i + 1]).join(', ') + '. ¡' + NUM[n] + '!'), 200));
      vistos.add(n); prog(vistos.size); if (vistos.size === 6 && !z.dataset.fin) { z.dataset.fin = 1; TIMERS.push(setTimeout(() => cerrar('¡Del uno al seis!'), 4200)); }
    });
    window._num = n => $('#nd .dado[data-n="' + n + '"]').click();
  } },

/* ─── 2 · ¿CUÁNTOS? ─── */
{ id: 'cuantos', e: '👀', t: '¿Cuántos ojos?', d: 'Cuenta y toca', min: 5, c: '#BFE6FF', n: 8,
  bo: '¡Mi amigo monstruo! Cuenta… ¿cuántos tiene?', boEn: 'My monster friend! Count… how many?', orden: '¿Cuántos?',
  nota: '<b>Objetivo:</b> contar las partes del monstruo y oír la frase de hoy: <b>Tiene tres ojos</b>.<span class="guion">"¿Cuántos ojos tiene? Cuenta con el dedo… ¡Tiene tres ojos!"</span>Después de tocar, que repita la frase entera con Lalo.<b>Criterio:</b> si falla al contar, que toque cada ojo en la pantalla con el dedo mientras cuenta.',
  init(z) {
    let i = 0, bloq, m, k;
    z.innerHTML = '<div class="lab"><div class="stage" id="cm"></div><div class="panel"><div class="frase" id="cq"></div><div class="cuenta-num" id="cn">' + [1, 2, 3, 4, 5, 6].map(n => '<button class="num" data-n="' + n + '" style="color:' + NC[n] + '">' + n + '<small>' + NUM[n] + '</small></button>').join('') + '</div><div class="msg" id="cr"></div></div></div>';
    const ronda = () => { bloq = false; m = monstruoAzar(); k = MK[i % 4]; if (k === 'cabezas' && m.cabezas === 1 && Math.random() < .6) m.cabezas = 2; $('#cm').innerHTML = monstruoSVG(m);
      const q = M[k].f ? '¿Cuántas ' : '¿Cuántos '; $('#cq').innerHTML = q + '<span class="w" style="background:' + M[k].c + '">' + M[k].p + '</span> tiene?'; $('#cr').textContent = ''; $$('#cn .num').forEach(b => b.className = 'num'); habla(q + M[k].p + ' tiene?'); };
    $$('#cn .num').forEach(b => b.onclick = () => {
      if (bloq) return; const n = +b.dataset.n;
      if (n !== m[k]) { sMal(); b.classList.add('malo'); setTimeout(() => b.classList.remove('malo'), 450); return; }
      bloq = true; b.classList.add('bien'); sOk(); $('#cr').innerHTML = tieneHTML(k, n) + '.'; habla('¡Tiene ' + cuantos(k, n) + '!');
      i++; prog(i); if (i < 8) TIMERS.push(setTimeout(ronda, 2000)); else TIMERS.push(setTimeout(() => cerrar('¡Gran contador!'), 1700));
    });
    window._cuantos = () => m[k];
    ronda();
  } },

/* ─── 3 · ¿UNO O MUCHOS? ─── */
{ id: 'unomuchos', e: '☝️', t: '¿Uno o muchos?', d: 'ojo u ojos', min: 4, c: '#D9C8FF', n: 10,
  bo: '¿Uno o muchos? ¡Mira el número!', boEn: 'One or many? Look at the number!', orden: '¿Ojo u ojos?',
  nota: '<b>Objetivo:</b> la <b>-s</b> de muchos: <i>un ojo / dos ojos</i>, <i>una pierna / tres piernas</i>. Solo hay que mirar el número.<span class="guion">"Dos… ¿ojo u ojos? ¡Ojos! Con dos, la ese."</span>Exagera la <b>-s</b> al decirlo: <q>ojossss</q>.<b>Criterio:</b> 8 de 10 o más, sigue. Si falla con «una», no es la -s: es el «un / una», y hoy no se corrige.',
  init(z) {
    const IT = baraja(Array.from({ length: 10 }, (_, j) => { const k = azar(MK), n = j % 3 === 0 ? 1 : 2 + Math.floor(Math.random() * (M[k].max - 1)); return { k, n }; }));
    let i = 0, bloq;
    z.innerHTML = '<div class="panel"><div class="grande-n" id="ug"></div><div class="bichos" id="ub"></div><div class="unomuchos" id="uo"></div><div class="msg" id="um"></div></div>';
    const ronda = () => { bloq = false; const { k, n } = IT[i]; $('#ug').innerHTML = '<span style="color:' + NC[n] + '">' + (n === 1 ? (M[k].f ? 'una' : 'un') : NUM[n]) + '</span> …';
      $('#ub').innerHTML = Array.from({ length: n }, () => '<span>' + M[k].e + '</span>').join(''); $('#um').textContent = '';
      const ops = baraja([M[k].s, M[k].p]); $('#uo').innerHTML = ops.map(o => '<button data-o="' + o + '">' + o + '</button>').join('');
      $$('#uo button').forEach(b => b.onclick = () => {
        if (bloq) return; const bien = n === 1 ? M[k].s : M[k].p;
        if (b.dataset.o !== bien) { sMal(); b.classList.add('malo'); setTimeout(() => b.classList.remove('malo'), 450); return; }
        bloq = true; b.classList.add('bien'); sOk(); $('#um').innerHTML = cuantosHTML(k, n); habla(cuantos(k, n));
        i++; prog(i); if (i < 10) TIMERS.push(setTimeout(ronda, 1500)); else TIMERS.push(setTimeout(() => cerrar('¡Uno o muchos!'), 1300));
      }); };
    window._um = () => { const { k, n } = IT[i]; return n === 1 ? M[k].s : M[k].p; };
    ronda();
  } },

/* ─── 4 · LA MÁQUINA DE MONSTRUOS ─── */
{ id: 'maquina', e: '🏭', t: 'La máquina de monstruos', d: 'Escucha y construye', min: 6, c: '#C8F7E6', n: 4,
  bo: 'Te digo cómo es mi amigo. ¡Constrúyelo con la máquina!', boEn: 'I tell you what my friend looks like. Build it with the machine!', orden: 'Escucha y construye',
  nota: '<b>Objetivo:</b> entender la descripción entera (cuatro frases con <i>tiene</i>) y construir el monstruo. La ronda se cierra sola cuando es igual.<span class="guion">"Escucha a Lalo: tiene dos cabezas… ¿cuántas cabezas? ¡Dos! Pulsa más."</span>🔊 repite; 📝 enseña el texto (úsalo solo si se atasca).<b>Criterio:</b> que diga cada número en voz alta al pulsarlo.',
  init(z) {
    let r = 0, meta, m, hecho;
    z.innerHTML = '<div class="lab"><div class="stage" id="qv"></div><div class="panel"><div class="ops"><button class="op" id="qo">🔊</button><button class="op" id="qt">📝</button></div><div class="msg" id="qx" style="font-size:1.2rem"></div><div id="qc"></div></div></div>';
    const pinta = () => { $('#qv').innerHTML = monstruoSVG(m); if (!hecho && igualM(m, meta)) { hecho = true; r++; prog(r); sOk(); confeti(16, CONFE); bo('¡Es igual! ¡Hola, amigo!', 'Same! Hello, friend!'); if (r >= 4) TIMERS.push(setTimeout(() => cerrar('¡Cuatro monstruos!'), 1600)); else TIMERS.push(setTimeout(nueva, 2400)); } };
    const nueva = () => { hecho = false; do { meta = monstruoAzar(); } while (meta.cabezas === 1 && meta.ojos === 1 && meta.brazos === 1 && meta.piernas === 1); m = { cabezas: 1, ojos: 1, brazos: 1, piernas: 1, color: meta.color }; window._meta = meta;
      $('#qx').textContent = ''; maquinaM($('#qc'), m, pinta); pinta(); TIMERS.push(setTimeout(() => habla(describeM(meta)), 500)); };
    $('#qo').onclick = () => habla(describeM(meta)); $('#qt').onclick = () => $('#qx').innerHTML = MK.map(k => tieneHTML(k, meta[k])).join('<br>');
    nueva();
  } },

/* ─── 5 · ¿CUÁL ES? ─── */
{ id: 'cual', e: '🔍', t: '¿Cuál es?', d: 'Escucha y toca', min: 5, c: '#FFD3E8', n: 6,
  bo: 'Tres monstruos. Escucha la pista: ¿cuál es?', boEn: 'Three monsters. Listen to the clue: which one?', orden: 'Escucha y toca',
  nota: '<b>Objetivo:</b> entender una frase con <i>tiene</i> y encontrar el monstruo. Los tres se diferencian solo en lo que dice la pista.<span class="guion">"Tiene cinco brazos… ¡cuenta los brazos de cada uno!"</span><b>Criterio:</b> después de tocar, que diga la frase de otro monstruo: <q>Este tiene dos brazos.</q>',
  init(z) {
    let i = 0, bloq, ms, obj, k;
    z.innerHTML = '<div class="panel" style="margin-bottom:12px"><div class="frase" id="wq"></div><div class="ops"><button class="op" id="wo">🔊</button></div></div><div class="tres-m" id="wm"></div><div class="msg" id="wr"></div>';
    const ronda = () => { bloq = false; k = MK[i % 4]; ms = monstruosDistintos(3, k); obj = azar([0, 1, 2]);
      $('#wm').innerHTML = ms.map((m, j) => '<button data-j="' + j + '" class="mini-m">' + monstruoSVG(m) + '</button>').join(''); $('#wq').innerHTML = tieneHTML(k, ms[obj][k]) + '.'; $('#wr').textContent = '';
      habla('Tiene ' + cuantos(k, ms[obj][k]) + '. ¿Cuál es?');
      $$('#wm button').forEach(b => b.onclick = () => { if (bloq) return; if (+b.dataset.j !== obj) { sMal(); b.classList.add('malo'); setTimeout(() => b.classList.remove('malo'), 450); return; }
        bloq = true; b.classList.add('bien'); sOk(); elogio(); i++; prog(i); if (i < 6) TIMERS.push(setTimeout(ronda, 1800)); else TIMERS.push(setTimeout(() => cerrar('¡Buen detective!'), 1400)); }); };
    $('#wo').onclick = () => habla('Tiene ' + cuantos(k, ms[obj][k]) + '.');
    window._cual = () => $('#wm button[data-j="' + obj + '"]').click();
    ronda();
  } },

/* ─── 6 · LOS MONSTRUOS SE ESCAPAN ─── */
{ id: 'escapan', e: '🏃', t: '¡Se escapan!', d: 'Atrapa al monstruo', min: 5, c: '#FFC9B8', n: 8,
  bo: '¡Mis amigos se escapan del taller! Atrapa al que digo.', boEn: 'My friends are escaping! Catch the one I say.', orden: '¡Atrápalo!',
  nota: '<b>Objetivo:</b> reconocer la frase deprisa, con movimiento: los monstruos cruzan el prado y hay que tocar el bueno antes de que se vaya.<span class="guion">"¡El de cuatro piernas! ¡Rápido, que se va!"</span><b>Criterio:</b> que diga la frase al atraparlo: <q>¡Tiene cuatro piernas!</q> Si le cuesta, pulsa 🐢.<div style="margin-top:6px"><button class="hbtn" onclick="window.PRADO_LENTO=true">🐢 Lento</button> <button class="hbtn" onclick="window.PRADO_LENTO=false">🏃 Normal</button></div>',
  init(z) {
    let n = 0, meta = null, anims = [], gen = null;
    z.innerHTML = '<div style="text-align:center;margin-bottom:10px"><span class="pista-g" id="ep"></span> <button class="op" id="eo">🔊</button></div><div class="prado" id="ed"></div><div class="msg" id="er"></div>';
    const nuevaMeta = () => { const k = azar(['ojos', 'brazos', 'piernas', 'cabezas']); const v = 1 + Math.floor(Math.random() * M[k].max); meta = { k, v }; $('#ep').innerHTML = tieneHTML(k, v); habla('¡El que tiene ' + cuantos(k, v) + '!'); };
    const suelta = forzar => {
      const W = $('#ed').clientWidth, H = $('#ed').clientHeight; let m = monstruoAzar();
      if (forzar) m[meta.k] = meta.v; else while (m[meta.k] === meta.v) m = monstruoAzar();
      const b = document.createElement('button'); b.className = 'camina'; b.innerHTML = monstruoSVG(m); b.style.top = (H * .32 + Math.random() * (H * .38)) + 'px'; b._m = m; $('#ed').appendChild(b);
      if (REDUCE) { b.style.left = Math.random() * (W - 130) + 'px'; } else { const izq = Math.random() < .5, a = b.animate([{ transform: 'translateX(' + (izq ? -140 : W + 10) + 'px)' }, { transform: 'translateX(' + (izq ? W + 10 : -140) + 'px)' }], { duration: window.PRADO_LENTO ? 11000 : 7000, easing: 'linear' }); anims.push(a); a.onfinish = () => b.remove(); }
      b.onclick = () => { if (b.classList.contains('pillado')) return;
        if (m[meta.k] !== meta.v) { sMal(); b.style.filter = 'grayscale(1)'; setTimeout(() => b.style.filter = '', 400); return; }
        b.getAnimations().forEach(a => a.pause()); b.classList.add('pillado'); sOk(); $('#er').innerHTML = '🥅 ¡' + tieneHTML(meta.k, meta.v) + '!'; n++; prog(n);
        if (n >= 8) { clearInterval(gen); TIMERS.push(setTimeout(() => cerrar('¡Todos atrapados!'), 1000)); } else TIMERS.push(setTimeout(() => { nuevaMeta(); suelta(true); }, 800)); };
    };
    $('#eo').onclick = () => { if (meta) habla('¡El que tiene ' + cuantos(meta.k, meta.v) + '!'); };
    gen = setInterval(() => suelta(Math.random() < .4), 1500); TIMERS.push(gen);
    SALIR = () => anims.forEach(a => { try { a.cancel(); } catch (e) {} });
    nuevaMeta(); suelta(true);
    window._escapa = () => { const ok = x => x._m[meta.k] === meta.v && !x.classList.contains('pillado'); let b = $$('#ed .camina').find(ok); if (!b) { suelta(true); b = $$('#ed .camina').filter(ok).pop(); } b.click(); };
  } },

/* ─── 7 · DIBUJO A CIEGAS ─── */
{ id: 'ciegas', e: '🙈', t: 'Dibujo a ciegas', d: 'Tú describes, el profe construye', min: 7, c: '#E6F99B', n: 3,
  bo: '¡El profe no mira! Abre la carta y descríbele el monstruo.', boEn: "Your teacher doesn't look! Open the card and describe the monster.", orden: '¡Tú describes!',
  nota: '<b>Objetivo: ganar hablando.</b> Él abre la carta (tú <b>miras a otro lado</b>) y te dicta el monstruo: <q>Tiene dos cabezas. Tiene cinco ojos…</q> Tú lo construyes con la máquina. La ronda se cierra sola cuando es igual.<span class="guion">"No veo nada… ¿Cuántas cabezas tiene?"</span><b>Pulsa solo lo que diga.</b> Si dice «cinco» sin la parte, pregunta: <q>¿Cinco qué?</q><b>Criterio:</b> frases con «tiene» + número + parte. El color no hace falta.',
  init(z) {
    let r = 0, meta, m, hecho;
    z.innerHTML = '<div class="lab"><div><div class="carta-sec" id="sc"><div class="stage" id="sm"></div><div class="tapa" id="st">🙈 Toca para abrir<br><small>(¡el profe no mira!)</small></div></div><div class="stage" id="sv" style="margin-top:12px"></div></div><div class="panel" id="sq"></div></div>';
    const pinta = () => { $('#sv').innerHTML = monstruoSVG(m); if (!hecho && igualM(m, meta)) { hecho = true; r++; prog(r); sOk(); confeti(20, CONFE); $('#sc').classList.add('abierta'); bo('¡Igual! ¡Lo has descrito genial!', 'Same! Great description!'); if (r >= 3) TIMERS.push(setTimeout(() => cerrar('¡Tres monstruos a ciegas!'), 1800)); else TIMERS.push(setTimeout(nueva, 2600)); } };
    const nueva = () => { hecho = false; do { meta = monstruoAzar(); } while (meta.ojos + meta.brazos + meta.piernas < 6); m = { cabezas: 1, ojos: 1, brazos: 1, piernas: 1, color: meta.color }; window._meta = meta;
      $('#sm').innerHTML = monstruoSVG(meta); $('#sc').classList.remove('abierta'); maquinaM($('#sq'), m, pinta); pinta(); };
    $('#st').onclick = () => { $('#sc').classList.add('abierta'); sPop(); };
    nueva();
  } },

/* ─── 8 · EL DADO LOCO ─── */
{ id: 'dado', e: '🎲', t: 'El dado loco', d: '¡De pie! Mueve y cuenta', min: 4, c: '#FFB8D9', n: 6,
  bo: '¡De pie! Tiro dos dados: ¿qué mueves y cuántas veces?', boEn: 'Stand up! I roll two dice: what do you move and how many times?', orden: '¡De pie!',
  nota: '<b>Objetivo:</b> <b>repaso de la clase 2</b> (el cuerpo y «Mueve…») con los números de hoy: <q>¡Mueve los brazos tres veces!</q>. Él lo hace contando en voz alta.<span class="guion">"¡Los pies… cuatro veces! Uno, dos, tres, cuatro."</span>Hazlo tú con él. Pulsa ✓ si cuenta bien en español. Al final, que tire él y lo hagas tú.<b>Criterio:</b> diversión y contar sin inglés.',
  init(z) {
    let n = 0, gir = false, ok = false;
    z.innerHTML = '<div class="dados2"><div class="dd" id="d1">🎲</div><div class="dd" id="d2">🎲</div></div><div class="frase" id="df" style="margin-top:14px;min-height:1.3em"></div><div class="ops"><button class="big" id="dt">🎲 ¡Tira!</button><button class="op verde" id="dok">✓ ¡Lo hizo!</button></div>';
    $('#dt').onclick = () => {
      if (gir || n >= 6) return; gir = true; ok = false; const num = 2 + Math.floor(Math.random() * 5), k = azar(Object.keys(B2));
      ['#d1', '#d2'].forEach(s => { $(s).classList.remove('gira'); void $(s).offsetWidth; $(s).classList.add('gira'); }); tono(300, 900, .5, 'square', .05);
      TIMERS.push(setTimeout(() => { $('#d1').innerHTML = '<span style="color:' + NC[num] + '">' + num + '<small>' + NUM[num] + '</small></span>'; $('#d2').innerHTML = B2[k][1] + '<small>' + B2[k][0] + '</small>';
        $('#df').innerHTML = '¡<span class="pinta">Mueve</span> ' + B2[k][0] + ' <span class="w" style="background:' + NC[num] + ';color:#fff">' + NUM[num] + '</span> veces!'; habla('¡Mueve ' + B2[k][0] + ' ' + NUM[num] + ' veces!'); gir = false; ok = true; }, REDUCE ? 50 : 1000));
    };
    $('#dok').onclick = () => { if (!ok || n >= 6) return; ok = false; n++; prog(n); sOk(); elogio(); if (n >= 6) TIMERS.push(setTimeout(() => cerrar('¡Qué ejercicio!'), 1000)); };
  } },

/* ─── 9 · MI MONSTRUO ─── */
{ id: 'mimonstruo', e: '👾', t: 'Mi monstruo', d: 'Créalo y preséntalo', min: 7, c: '#B8F2C9', n: 4,
  bo: '¡Ahora inventa tu monstruo! Después me lo presentas.', boEn: 'Now invent your monster! Then introduce it to me.', orden: '¡Crea y presenta!',
  nota: '<b>Objetivo: la salida de la clase.</b> Construye su monstruo, le pone nombre y lo presenta con <b>cuatro frases con «tiene»</b> (una por parte), sin mirar la máquina.<span class="guion">"¿Cómo se llama tu monstruo? ¿Cuántos ojos tiene?"</span>Pulsa ✓ por cada frase bien dicha (número + parte). Las frases quedan escritas debajo. El monstruo va al certificado.<b>Criterio de salida:</b> las dos últimas frases sin mirar.',
  init(z) {
    const m = { cabezas: 1, ojos: 2, brazos: 2, piernas: 2, color: 'verde' }; let n = 0; const dichas = new Set();
    z.innerHTML = '<div class="lab"><div><input class="nombre-in" id="yn" placeholder="¿Cómo se llama?" style="font-size:1.5rem;margin-bottom:8px"><div class="stage" id="yv"></div><div class="frases-m" id="yf"></div></div>' +
      '<div class="panel"><div id="yq"></div><div class="gotas" id="yc" style="margin-top:8px"></div><div class="ops"><button class="op verde" id="yok">✓ ¡Frase buena!</button></div><div class="msg" id="ym"></div></div></div>';
    const pinta = () => { $('#yv').innerHTML = monstruoSVG(m); };
    maquinaM($('#yq'), m, pinta); gotas($('#yc'), c => { m.color = c; sPinta(); pinta(); }, COLS_M);
    $('#yok').onclick = () => { if (n >= 4) return; const k = MK.find(x => !dichas.has(x)); dichas.add(k); n++; prog(n); sOk();
      $('#yf').insertAdjacentHTML('beforeend', '<div>' + tieneHTML(k, m[k]) + '.</div>');
      if (n >= 4) { G.monstruo = Object.assign({}, m); G.nombre = $('#yn').value.trim() || 'Mi monstruo'; confeti(40, CONFE); TIMERS.push(setTimeout(() => cerrar('¡' + G.nombre + ' es genial!'), 1000)); } };
    pinta();
  } }
];

function planHTML() { return '<p><b>Ruta:</b> El taller de Lalo · <b>clase 3</b> · A1 · 6-8 años (pensada para un niño de 7) · <b>45 min</b> · personaje: Lalo y sus amigos monstruos.</p>' +
  '<p><b>Objetivo (can-do):</b> describe un monstruo diciendo cuántas partes tiene: «Tiene dos cabezas. Tiene cinco ojos.».</p>' +
  '<p><b>Salida:</b> presenta su monstruo con cuatro frases «Tiene + número + parte», las dos últimas sin mirar.</p>' +
  '<table><tr><th>Min</th><th>Juego</th><th>Para qué</th></tr>' +
  [['0-2', 'Inicio: su baile', 'El deber de la clase 2 (Lalo entrenador)'], ['2-6', '1 · Los números', 'Del uno al seis'], ['6-11', '2 · ¿Cuántos ojos?', 'Contar y oír «tiene tres ojos»'],
   ['11-15', '3 · ¿Uno o muchos?', 'La -s de muchos (se puede saltar)'], ['15-21', '4 · La máquina de monstruos', 'Entender la descripción entera'], ['21-26', '5 · ¿Cuál es?', 'Escuchar y elegir (se puede saltar)'],
   ['26-31', '6 · ¡Se escapan!', 'Juego de movimiento'], ['31-38', '7 · Dibujo a ciegas', 'Ganar hablando: él describe'], ['38-40', '8 · El dado loco', 'De pie: repaso de la clase 2'],
   ['40-45', '9 · Mi monstruo + certificado', 'Producción final']].map(r => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</table>' +
  '<h3>El punto de lengua</h3><p><b>Tiene + número + parte.</b> Con dos o más, la parte lleva <b>-s</b> (ojo → ojos). Con uno, va <i>un ojo / una cabeza</i>: se aprende pegado, no se explica.</p>' +
  '<h3>Las palabras de hoy</h3><p>uno, dos, tres, cuatro, cinco, seis · la cabeza, el ojo, el brazo, la pierna (y sus plurales) · tiene. Repaso: el cuerpo y «Mueve…» (clase 2), los colores (clase 1).</p>' +
  '<h3>Lo que NO se corrige hoy</h3><p><i>un / una</i> (si dice «uno ojo», vale) ni la concordancia del color. Se corrige solo que diga el número y la parte, y la -s cuando son muchos.</p>' +
  '<h3>Sistemas</h3><p>Estrellas (9) y certificado. Sin sistema extra. Los monstruos salen al azar cada vez: la clase nunca es igual.</p>' +
  '<h3>Deber</h3><p>La tarea en PDF: contar y unir, la -s, y dibujar su monstruo con cuatro frases. Juego de casa: «el monstruo misterioso».</p>'; }
function pintaCert() {
  const m = G.monstruo;
  $('#cert-caja').innerHTML = '<div class="t">El taller de Lalo · clase 3 · A1 · 6-8 años</div><h2>Certificado de cazamonstruos</h2><div>Este certificado es para</div><div class="nom">' + esc(S.nombre || '________') + '</div>' +
    '<div style="font-size:1.15rem;max-width:60ch;margin:0 auto">que ya cuenta hasta seis y describe monstruos: <i>Tiene dos cabezas y cinco ojos.</i></div>' +
    '<div class="lista">' + [1, 2, 3, 4, 5, 6].map(n => '<span style="background:' + NC[n] + ';color:' + (n === 3 ? 'var(--tinta)' : '#fff') + '">' + n + ' ' + NUM[n] + '</span>').join('') + '</div>' +
    '<div class="lista">' + MK.map(k => '<span style="background:' + M[k].c + '">' + M[k].e + ' ' + M[k].s + ' · ' + M[k].p + '</span>').join('') + '</div>' +
    '<div class="lista">' + Object.keys(B2).map(k => '<span style="background:#fff">' + B2[k][1] + ' ' + B2[k][0] + '</span>').join('') + '</div>' +
    (m ? '<div class="obra"><div style="max-width:220px;margin:0 auto">' + monstruoSVG(m) + '</div><div><b style="font-family:\'Baloo 2\';font-size:1.6rem">' + esc(G.nombre) + '</b><br>' + MK.map(k => tieneHTML(k, m[k])).join('<br>') + '</div></div>' : '') +
    '<div style="font-family:\'Baloo 2\';font-size:1.5rem">⭐ ' + S.est + ' / ' + N() + ' estrellas</div>' +
    '<div class="deber"><b>📝 Deber para la próxima clase</b><br>Haz la tarea en PDF: ¡dibuja tu monstruo! Y juega en casa a <b>«el monstruo misterioso»</b>: alguien dibuja un monstruo en secreto y tú preguntas «¿Cuántos ojos tiene?».<br><i>At home: someone draws a secret monster and your child asks «¿Cuántos ojos tiene?».</i></div>' +
    '<div class="noimp" style="margin-top:16px"><button class="big" onclick="window.print()">Imprimir 🖨️</button></div>';
}
/* portada: Lalo y dos amigos monstruos */
(function () { const a = monstruoAzar(), b = monstruoAzar(); a.cabezas = 2; b.ojos = 1; b.cabezas = 1;
  $('#inicio-escena').innerHTML = '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;gap:4px"><div>' + monstruoSVG(a) + '</div><div>' + laloSVG('#22C55E') + '</div><div>' + monstruoSVG(b) + '</div></div>'; })();
