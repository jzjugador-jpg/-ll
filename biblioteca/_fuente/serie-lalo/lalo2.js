
/* ════════════════════════════════════════════════════════════════
   EL TALLER DE LALO · 2 · ¡MUEVE LOS BRAZOS!   (el cuerpo + «Mueve…»)
   ════════════════════════════════════════════════════════════════ */
const MENU_HOLA = '¡Bienvenido a mi gimnasio! Yo soy el entrenador. ¡Elige un juego! 💪';
const CONFE = ['⭐', '💪', '🦶', '👐', '🦎', '🎉'];
const G = {};
const B = {
  cabeza:  { t: 'la cabeza',  e: '🙆', c: '#B79BFF', en: 'head' },
  brazos:  { t: 'los brazos', e: '💪', c: '#2EC4B6', en: 'arms' },
  manos:   { t: 'las manos',  e: '👐', c: '#7ED957', en: 'hands' },
  barriga: { t: 'la barriga', e: '🍩', c: '#FF9F1C', en: 'tummy' },
  piernas: { t: 'las piernas', e: '🦵', c: '#4D7CFE', en: 'legs' },
  pies:    { t: 'los pies',   e: '🦶', c: '#FF7A45', en: 'feet' }
};
const BK = Object.keys(B);
const wB = k => '<span class="w" style="background:' + B[k].c + '">' + B[k].t + '</span>';
const mueve = k => '<span class="pinta">Mueve</span> ' + wB(k);
const mueveTxt = k => 'Mueve ' + B[k].t;
const tuB = k => ({ cabeza: 'tu cabeza', brazos: 'tus brazos', manos: 'tus manos', barriga: 'tu barriga', piernas: 'tus piernas', pies: 'tus pies' })[k];

/* ── el niño del gimnasio: cada parte se mueve sola ── */
const K = 'stroke="#2B2340" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
function ninoSVG(o) {
  o = o || {}; const piel = o.piel || '#F6C9A0', pelo = o.pelo || '#5B3A1E';
  const pierna = (lado, x) => '<g class="bp pierna ' + lado + '" data-b="piernas" style="--h:' + B.piernas.c + '"><rect x="' + x + '" y="228" width="30" height="96" rx="12" fill="#4D7CFE" ' + K + '/>' +
    '<g class="bp pie" data-b="pies" style="--h:' + B.pies.c + '"><path d="M' + (x - (lado === 'izq' ? 14 : 2)) + ' 344 Q' + (x - (lado === 'izq' ? 14 : 2)) + ' 320 ' + (x + 15) + ' 320 Q' + (x + 44 - (lado === 'izq' ? 12 : 0)) + ' 322 ' + (x + 44 - (lado === 'izq' ? 12 : 0)) + ' 344 Z" fill="#FF7A45" ' + K + '/></g></g>';
  const brazo = (lado, x, mx) => '<g class="bp brazo ' + lado + '" data-b="brazos" style="--h:' + B.brazos.c + '"><rect x="' + x + '" y="146" width="24" height="84" rx="12" fill="#2EC4B6" ' + K + '/>' +
    '<g class="bp mano" data-b="manos" style="--h:' + B.manos.c + '"><circle cx="' + mx + '" cy="236" r="15" fill="' + piel + '" ' + K + '/><path d="M' + (mx - 6) + ' 244 v8 M' + mx + ' 246 v8 M' + (mx + 6) + ' 244 v8" ' + K + '/></g></g>';
  return '<svg class="nino" viewBox="0 0 240 360" role="img" aria-label="un niño en el gimnasio"><ellipse cx="120" cy="350" rx="80" ry="8" fill="rgba(0,0,0,.12)"/><g class="todo">' +
    pierna('izq', 88) + pierna('der', 122) +
    brazo('izq', 52, 64) + brazo('der', 164, 176) +
    '<g class="bp barriga" data-b="barriga" style="--h:' + B.barriga.c + '"><path d="M74 150 Q120 128 166 150 L162 236 Q120 248 78 236 Z" fill="#FF9F1C" ' + K + '/><circle cx="120" cy="206" r="4" fill="#2B2340"/><path d="M96 170 h48" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/></g>' +
    '<g class="bp cabeza" data-b="cabeza" style="--h:' + B.cabeza.c + '"><rect x="110" y="122" width="20" height="20" fill="' + piel + '" ' + K + '/>' +
      '<ellipse data-f="orejas" cx="78" cy="88" rx="10" ry="14" fill="' + piel + '" ' + K + '/><ellipse data-f="orejas" cx="162" cy="88" rx="10" ry="14" fill="' + piel + '" ' + K + '/>' +
      '<circle cx="120" cy="84" r="44" fill="' + piel + '" ' + K + '/>' +
      '<path data-f="pelo" d="M76 80 Q72 34 120 34 Q170 34 164 80 Q150 58 128 62 Q112 50 98 64 Q86 62 76 80 Z" fill="' + pelo + '" ' + K + '/>' +
      '<g class="blink"><circle cx="104" cy="86" r="9" fill="#fff" stroke="#2B2340" stroke-width="3"/><circle data-f="ojos" cx="105" cy="87" r="5" fill="#3B2F2F"/><circle cx="136" cy="86" r="9" fill="#fff" stroke="#2B2340" stroke-width="3"/><circle data-f="ojos" cx="137" cy="87" r="5" fill="#3B2F2F"/></g>' +
      '<path data-f="nariz" d="M120 92 Q114 104 120 106 Q126 104 120 92 Z" fill="#E9A57E" stroke="#2B2340" stroke-width="3"/>' +
      '<path data-f="boca" d="M104 112 Q120 126 136 112 Q120 118 104 112 Z" fill="#FF5A5F" stroke="#2B2340" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="94" cy="104" r="6" fill="#FF8FB1" opacity=".5"/><circle cx="146" cy="104" r="6" fill="#FF8FB1" opacity=".5"/></g>' +
    '</g></svg>';
}
function nino(cont, o) {
  cont.innerHTML = ninoSVG(o); const svg = cont.querySelector('svg');
  const api = {
    svg,
    mueve(k, mudo) { svg.classList.remove('m-' + k); void svg.getBoundingClientRect(); svg.classList.add('m-' + k); if (!mudo) sMueve(k); clearTimeout(api['t' + k]); api['t' + k] = setTimeout(() => svg.classList.remove('m-' + k), 1700); },
    marca(k) { $$('.bp', svg).forEach(g => g.classList.toggle('marca', g.dataset.b === k)); },
    pinta(f, c) { $$('[data-f="' + f + '"]', svg).forEach(e => e.setAttribute('fill', COL[c].h)); sPinta(); },
    oculta(k, si) { $$('.bp[data-b="' + k + '"]', svg).forEach(g => { g.classList.toggle('oculta', si); if (!si) { g.classList.remove('aparece'); void g.getBoundingClientRect(); g.classList.add('aparece'); } }); },
    onTap(fn) { svg.addEventListener('click', e => { const g = e.target.closest('.bp'); if (g) { e.stopPropagation(); fn(g.dataset.b); } }); }
  };
  return api;
}
const sMueve = k => ({ cabeza: () => tono(500, 700, .2, 'sine', .15), brazos: () => { tono(300, 900, .25, 'triangle', .14); tono(900, 300, .25, 'triangle', .14, .25); }, manos: () => { for (let i = 0; i < 5; i++) tono(1200, 1500, .05, 'square', .05, i * .08); },
  barriga: () => { tono(160, 120, .2, 'sine', .25); tono(160, 120, .2, 'sine', .25, .3); }, piernas: () => tono(200, 600, .3, 'sawtooth', .08), pies: () => { for (let i = 0; i < 4; i++) tono(180, 90, .07, 'square', .1, i * .2); } })[k]();
function botonesB(cont, alTocar, lista) {
  cont.innerHTML = (lista || BK).map(k => '<button class="bparte" data-k="' + k + '" style="background:' + B[k].c + '"><span class="e">' + B[k].e + '</span>' + B[k].t + '</button>').join('');
  $$('.bparte', cont).forEach(b => b.onclick = () => alTocar(b.dataset.k, b));
}

/* la música del gimnasio (para el baile congelado y mi baile) */
let MUSICA = null;
function musica(on) {
  if (MUSICA) { clearInterval(MUSICA); MUSICA = null; } if (!on) return;
  const N = [523, 659, 784, 659, 587, 698, 880, 698]; let i = 0;
  MUSICA = setInterval(() => { tono(N[i % 8], N[i % 8], .18, 'triangle', .1); if (i % 2 === 0) tono(131, 131, .12, 'square', .06); i++; }, 230);
}

const ACTS = [
/* ─── 1 · ¡HOLA, CUERPO! ─── */
{ id: 'hola', e: '🙆', t: '¡Hola, cuerpo!', d: 'Toca y repite', min: 5, c: '#D9C8FF', n: 6,
  bo: '¡Toca al niño! ¡Se mueve!', boEn: 'Tap the boy! He moves!', orden: 'Toca y repite',
  nota: '<b>Objetivo:</b> las seis palabras nuevas con su referente: <b>la cabeza, los brazos, las manos, la barriga, las piernas, los pies</b>. Es lo único nuevo de la clase.<span class="guion">"Toca… ¡los brazos! ¡Mueve tus brazos! Repite: los brazos."</span>Cada vez que toque una parte, sale «¡Mueve tus…!»: <b>que la mueva de verdad</b> delante de la cámara (y tú también). Así el cuerpo aprende la palabra.<b>Criterio:</b> que repita cada palabra con su <i>el / la / los / las</i> pegado (no lo expliques). Si dice solo «brazos», vale.',
  init(z) {
    const vistos = new Set();
    z.innerHTML = '<div class="lab"><div class="stage" id="hn"></div><div class="panel"><div class="etq-grande" id="he">👆</div><div class="msg" id="ht"></div><div class="palabras" id="hp">' + BK.map(k => '<span class="pal" data-k="' + k + '">' + B[k].t + '</span>').join('') + '</div></div></div>';
    const ni = nino($('#hn'));
    const toca = k => { ni.mueve(k); ni.marca(k); $('#he').innerHTML = B[k].e + ' ' + wB(k); $('#ht').innerHTML = '¡' + mueve(k).replace('</span> ', '</span> ') + '!'; $('#ht').innerHTML = '🙋 ¡Mueve ' + tuB(k) + '!';
      habla(B[k].t + '. ¡Mueve ' + tuB(k) + '!'); const p = $('#hp .pal[data-k="' + k + '"]'); p.classList.add('si'); p.style.background = B[k].c; p.style.color = 'var(--tinta)'; p.style.borderStyle = 'solid'; p.style.borderColor = 'var(--tinta)';
      vistos.add(k); prog(vistos.size); if (vistos.size === 6 && !z.dataset.fin) { z.dataset.fin = 1; TIMERS.push(setTimeout(() => cerrar('¡Seis partes!'), 3000)); } };
    ni.onTap(toca); window._hola = toca;
  } },

/* ─── 2 · LA CARRERA ─── */
{ id: 'carrera', e: '🏃', t: 'La carrera', d: 'Escucha y mueve', min: 6, c: '#BFE6FF', n: 8,
  bo: '¡A correr! Escucha lo que digo y toca la parte.', boEn: 'Let\'s run! Listen and tap the body part.', orden: 'Escucha y toca',
  nota: '<b>Objetivo:</b> entender la orden de hoy de oído: <b>«¡Mueve las piernas!»</b>. El niño corre y en cada obstáculo Lalo grita una orden; si toca bien, salta el obstáculo.<span class="guion">"¡Un río! Lalo dice: ¡mueve las piernas! ¿Dónde están las piernas?"</span>Las palabras de los botones también se leen, pero lo que cuenta es el oído: pulsa 🔊 las veces que haga falta.<b>Criterio:</b> si toca bien a la primera 6 de 8, sigue. Si no, repite la actividad 1.',
  init(z) {
    const OB = { piernas: ['🌊', '¡Un río!'], pies: ['⚽', '¡Una pelota!'], brazos: ['🍎', '¡Una manzana arriba!'], manos: ['🥁', '¡Un tambor!'], barriga: ['🎵', '¡Música!'], cabeza: ['🌿', '¡Una rama!'] };
    const R = baraja(BK).concat(baraja(BK).slice(0, 2)); let i = 0, bloq;
    z.innerHTML = '<div class="pista-c parada" id="cp"><div class="suelo"></div><span class="nube">☁️</span><div class="corredor" id="cn"></div><div class="obst" id="co"></div></div>' +
      '<div class="ops"><button class="op" id="cr">🔊</button></div><div class="bpartes" id="cb"></div><div class="msg" id="cm"></div>';
    const ni = nino($('#cn'));
    const ronda = () => { bloq = false; const k = R[i]; $('#cp').classList.remove('parada'); const o = $('#co'); o.className = 'obst'; o.textContent = OB[k][0]; void o.offsetWidth; o.classList.add('llega'); $('#cm').textContent = '';
      TIMERS.push(setTimeout(() => { $('#cp').classList.add('parada'); habla(OB[k][1] + ' ¡Mueve ' + B[k].t + '!'); $('#cm').innerHTML = OB[k][1]; }, 950)); };
    botonesB($('#cb'), (k, b) => {
      if (bloq || $('#cp').classList.contains('parada') === false) return; const ok = R[i];
      if (k !== ok) { sMal(); b.classList.add('malo'); setTimeout(() => b.classList.remove('malo'), 450); habla('¡Mueve ' + B[ok].t + '!'); return; }
      bloq = true; sOk(); ni.mueve(k); $('#cm').innerHTML = '¡' + mueve(k) + '!'; TIMERS.push(setTimeout(() => $('#co').classList.add('pasa'), 600));
      i++; prog(i); if (i < R.length) TIMERS.push(setTimeout(ronda, 1900)); else TIMERS.push(setTimeout(() => cerrar('¡Carrera terminada!'), 1700));
    });
    $('#cr').onclick = () => { if (R[i]) habla('¡Mueve ' + B[R[i]].t + '!'); };
    window._carrera = () => R[i];
    ronda();
  } },

/* ─── 3 · EL MUÑECO DESMONTADO ─── */
{ id: 'puzle', e: '🧩', t: 'El muñeco desmontado', d: '¡Ponle las piezas!', min: 5, c: '#FFE7A3', n: 6,
  bo: '¡Oh, no! Al muñeco le faltan piezas. ¡Ayúdame!', boEn: 'Oh no! The doll is missing pieces. Help me!', orden: '¿Dónde está…?',
  nota: '<b>Objetivo:</b> reconocer las palabras de oído y verlas en su sitio del cuerpo.<span class="guion">"¡La barriga! ¿Dónde está la barriga? ¡Tócala!"</span>Al poner la pieza, que diga <q>¡Aquí! La barriga.</q> y se toque la suya.<b>Criterio:</b> si duda, pulsa 🔊 otra vez. No es una actividad de lectura: puedes tapar las palabras con la mano.',
  init(z) {
    const R = baraja(['cabeza', 'barriga', 'brazos', 'piernas']);   /* las manos van después de los brazos y los pies después de las piernas */
    R.splice(R.indexOf('brazos') + 1 + Math.floor(Math.random() * (R.length - R.indexOf('brazos'))), 0, 'manos');
    R.splice(R.indexOf('piernas') + 1 + Math.floor(Math.random() * (R.length - R.indexOf('piernas'))), 0, 'pies');
    let i = 0, bloq;
    z.innerHTML = '<div class="lab"><div class="stage" id="pn"></div><div class="panel"><div class="ops"><button class="op" id="po">🔊</button></div><div class="bpartes" id="pb"></div><div class="msg" id="pm"></div></div></div>';
    const ni = nino($('#pn')); BK.forEach(k => ni.oculta(k, true)); $$('.bp', ni.svg).forEach(g => g.classList.remove('aparece'));
    const pide = () => { bloq = false; habla('¿Dónde está ' + B[R[i]].t + '?'); $('#pm').textContent = '🔊 ¿…?'; };
    botonesB($('#pb'), (k, b) => {
      if (bloq || b.disabled) return; if (k !== R[i]) { sMal(); b.classList.add('malo'); setTimeout(() => b.classList.remove('malo'), 450); return; }
      bloq = true; b.disabled = true; b.style.opacity = .35; sPinta(); ni.oculta(k, false); if (k === 'brazos') ni.oculta('manos', $$('#pb .bparte[data-k="manos"]')[0].disabled === false); if (k === 'piernas') ni.oculta('pies', $$('#pb .bparte[data-k="pies"]')[0].disabled === false);
      $('#pm').innerHTML = '✅ ' + wB(k); habla('¡Aquí! ' + B[k].t); i++; prog(i);
      if (i < 6) TIMERS.push(setTimeout(pide, 1600)); else TIMERS.push(setTimeout(() => { ni.mueve('brazos'); ni.mueve('piernas', true); cerrar('¡Muñeco completo!'); }, 1300));
    });
    $('#po').onclick = () => { if (R[i]) habla('¿Dónde está ' + B[R[i]].t + '?'); };
    window._puzle = () => R[i];
    TIMERS.push(setTimeout(pide, 700));
  } },

/* ─── 4 · LOS GLOBOS ─── */
{ id: 'globos', e: '🎈', t: 'Los globos', d: '¡Pincha el globo!', min: 4, c: '#FFD3E8', n: 8,
  bo: '¡Globos! Pincha el globo que digo. ¡Rápido, que se van!', boEn: 'Balloons! Pop the one I say. Quick, before they fly away!', orden: '¡Pincha el globo!',
  nota: '<b>Objetivo:</b> reconocer la palabra deprisa, con movimiento. Los globos suben y se escapan: <b>la dificultad está en la velocidad</b>, no en la palabra.<span class="guion">"¡Las manos! ¡Rápido, pínchalo!"</span><b>Criterio:</b> al pinchar, que diga la palabra en voz alta. Si se le escapan muchos, pulsa 🐢 abajo.<div style="margin-top:6px"><button class="mini-b hbtn" onclick="window.GLOBO_LENTO=true">🐢 Lento</button> <button class="mini-b hbtn" onclick="window.GLOBO_LENTO=false">🎈 Normal</button></div>',
  init(z) {
    let n = 0, meta = null, anims = [], gen = null;
    z.innerHTML = '<div class="cielo-g" id="gc"></div><div class="ops"><button class="op" id="go">🔊</button></div><div class="msg" id="gm"></div>';
    const nuevaMeta = () => { meta = azar(BK); habla('¡' + B[meta].t + '!'); };
    const suelta = (forzar) => {
      const W = $('#gc').clientWidth, k = forzar || azar(BK), g = document.createElement('button');
      g.className = 'globo-b'; g.style.left = Math.max(0, Math.random() * (W - 120)) + 'px'; g.dataset.k = k;
      g.innerHTML = '<span class="bola" style="background:' + B[k].c + '">' + B[k].e + '</span><span class="hilo"></span>' + B[k].t; $('#gc').appendChild(g);
      if (REDUCE) { g.style.bottom = (40 + Math.random() * 200) + 'px'; return; }
      const H = $('#gc').clientHeight + 220, a = g.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-' + H + 'px)' }], { duration: window.GLOBO_LENTO ? 9500 : 6500, easing: 'linear' });
      anims.push(a); a.onfinish = () => g.remove();
      g.onclick = () => {
        if (g.classList.contains('pum')) return;
        if (k !== meta) { sMal(); g.style.filter = 'grayscale(1)'; setTimeout(() => g.style.filter = '', 400); return; }
        a.pause(); g.classList.add('pum'); sPop(); tono(1200, 300, .2, 'square', .1); $('#gm').innerHTML = '💥 ' + wB(k); setTimeout(() => g.remove(), 320); n++; prog(n);
        if (n >= 8) { clearInterval(gen); TIMERS.push(setTimeout(() => cerrar('¡Ocho globos!'), 900)); } else TIMERS.push(setTimeout(() => { nuevaMeta(); suelta(meta); }, 700));
      };
    };
    $('#go').onclick = () => { if (meta) habla('¡' + B[meta].t + '!'); };
    gen = setInterval(() => suelta(Math.random() < .35 ? meta : null), 1100); TIMERS.push(gen);
    SALIR = () => { anims.forEach(a => { try { a.cancel(); } catch (e) {} }); };
    nuevaMeta(); suelta(meta);
    window._globo = () => { const g = $$('#gc .globo-b').find(x => x.dataset.k === meta && !x.classList.contains('pum')); if (g) g.click(); else { suelta(meta); $$('#gc .globo-b').filter(x => x.dataset.k === meta).pop().click(); } };
  } },

/* ─── 5 · MEMORIA ─── */
{ id: 'memoria', e: '🃏', t: 'Memoria del cuerpo', d: 'Encuentra las parejas', min: 5, c: '#C8F7E6', n: 6,
  bo: '¡Encuentra las parejas! El dibujo y su palabra.', boEn: 'Find the pairs! The picture and its word.', orden: 'Encuentra las parejas',
  nota: '<b>Objetivo:</b> leer las seis palabras (dibujo ↔ palabra).<span class="guion">"Levanta una… ¿qué es? ¡Los pies! ¿Dónde está la otra?"</span>Al levantar cada carta, <b>que diga la palabra en voz alta</b> antes de levantar la segunda. Puedes jugar contra él: un turno cada uno (tú tocas en su pantalla cuando te toque).<b>Criterio:</b> no hay fallo posible; si se atasca, dale una pista señalando tu propio cuerpo.',
  init(z) {
    const cartas = baraja(BK.flatMap(k => [{ k, t: 'e' }, { k, t: 'w' }])); let abiertas = [], hechas = 0, bloq = false;
    z.innerHTML = '<div class="memo" id="mm">' + cartas.map((c, i) => '<button class="carta-m" data-i="' + i + '"><div class="in"><div class="fr">🦎</div><div class="dt">' + (c.t === 'e' ? '<span class="e">' + B[c.k].e + '</span>' : '<span style="background:' + B[c.k].c + ';border-radius:10px;padding:2px 6px;border:3px solid #2B2340">' + B[c.k].t + '</span>') + '</div></div></button>').join('') + '</div><div class="msg" id="mg"></div>';
    $$('#mm .carta-m').forEach(b => b.onclick = () => {
      const c = cartas[+b.dataset.i]; if (bloq || b.classList.contains('vuelta') || b.classList.contains('hecha')) return;
      b.classList.add('vuelta'); sPop(); habla(B[c.k].t); abiertas.push(b);
      if (abiertas.length === 2) { bloq = true; const [x, y] = abiertas.map(e => cartas[+e.dataset.i]);
        if (x.k === y.k) { TIMERS.push(setTimeout(() => { abiertas.forEach(e => { e.classList.remove('vuelta'); e.classList.add('hecha'); }); abiertas = []; bloq = false; sOk(); hechas++; prog(hechas); $('#mg').innerHTML = '✅ ' + wB(x.k);
            if (hechas === 6) TIMERS.push(setTimeout(() => cerrar('¡Todas las parejas!'), 900)); }, 600)); }
        else TIMERS.push(setTimeout(() => { abiertas.forEach(e => e.classList.remove('vuelta')); abiertas = []; bloq = false; }, 1100)); }
    });
    window._memo = () => BK.forEach(k => { cartas.forEach((c, i) => { if (c.k === k) $('#mm .carta-m[data-i="' + i + '"]').classList.add('hecha'); }); });
  } },

/* ─── 6 · ¿PINTA O MUEVE? (repaso de la clase 1) ─── */
{ id: 'pintamueve', e: '🎨', t: '¿Pinta o mueve?', d: 'La cara de la clase 1 + el cuerpo', min: 5, c: '#FFC9B8', n: 8,
  bo: '¡Mira qué pasa! ¿Qué orden di yo?', boEn: 'Look what happens! Which order did I give?', orden: '¿Qué dijo Lalo?',
  nota: '<b>Objetivo:</b> <b>reaparición forzada de la clase 1</b>: unas veces el niño <i>se pinta</i> la cara (Pinta la nariz de verde) y otras <i>se mueve</i> (Mueve los pies). Mira lo que pasa y elige la orden.<span class="guion">"¿Qué ha pasado? ¡La nariz es verde! Entonces… Pinta la nariz de verde."</span><b>Criterio:</b> que diga la orden en voz alta antes de tocar. Si se lía con «pinta / mueve», haz tú el gesto de pintar o de moverte.',
  init(z) {
    let i = 0, bloq, ni;
    z.innerHTML = '<div class="lab"><div class="stage" id="xn"></div><div class="panel"><div class="ops"><button class="op" id="xv">👀 Otra vez</button></div><div class="ops" id="xo" style="flex-direction:column"></div><div class="msg" id="xm"></div></div></div>';
    const CARA = ['pelo', 'ojos', 'nariz', 'boca', 'orejas'];
    let actual = null;
    const hace = () => { if (!actual) return; if (actual.tipo === 'm') ni.mueve(actual.k); else ni.pinta(actual.k, actual.c); };
    const ronda = () => {
      bloq = false; ni = nino($('#xn')); const tipo = i % 2 ? 'p' : 'm';
      if (tipo === 'm') { const k = azar(BK); actual = { tipo, k, html: mueve(k), txt: mueveTxt(k) }; const otros = baraja(BK.filter(x => x !== k)).slice(0, 1).map(x => ({ html: mueve(x) })).concat([{ html: orden(azar(CARA), azar(COLS)) }]); actual.ops = baraja([actual].concat(otros)); }
      else { const k = azar(CARA), c = azar(COLS.filter(x => x !== 'negro')); actual = { tipo, k, c, html: orden(k, c), txt: ordenTxt(k, c) }; const c2 = azar(COLS.filter(x => x !== c && x !== 'negro')), k2 = azar(CARA.filter(x => x !== k));
        actual.ops = baraja([actual, { html: orden(k, c2) }, { html: orden(k2, c) }]); }
      $('#xm').textContent = ''; $('#xo').innerHTML = actual.ops.map((o, j) => '<button class="op" data-j="' + j + '" style="font-size:clamp(18px,2.6vw,26px)">' + o.html + '</button>').join('');
      $$('#xo .op').forEach(b => b.onclick = () => {
        if (bloq) return; if (actual.ops[+b.dataset.j] !== actual) { sMal(); b.style.animation = 'temblor .4s'; setTimeout(() => b.style.animation = '', 450); return; }
        bloq = true; sOk(); b.style.background = '#C9F7D8'; habla(actual.txt); i++; prog(i); if (i < 8) TIMERS.push(setTimeout(ronda, 1700)); else TIMERS.push(setTimeout(() => cerrar('¡Pintor y entrenador!'), 1400));
      });
      TIMERS.push(setTimeout(hace, 500));
    };
    $('#xv').onclick = () => { if (actual && actual.tipo === 'm') ni.mueve(actual.k); else if (actual) { ni = nino($('#xn')); setTimeout(hace, 200); } };
    window._pm = () => { const j = actual.ops.indexOf(actual); $('#xo .op[data-j="' + j + '"]').click(); };
    ronda();
  } },

/* ─── 7 · EL PROFE ROBOT ─── */
{ id: 'robot', e: '🤖', t: 'El profe robot', d: '¡Tú mandas!', min: 6, c: '#E6F99B', n: 6,
  bo: '¡El profe es un robot! Tú das las órdenes. ¡Dilo en voz alta!', boEn: 'Your teacher is a robot! You give the orders. Say them out loud!', orden: '¡Tú mandas!',
  nota: '<b>Objetivo: ganar hablando.</b> Él da la orden («¡Mueve los brazos!»), tú la haces delante de la cámara como un robot <b>y</b> tocas la parte en el niño de la pantalla. Después pulsas ✓.<span class="guion">"Soy un robot… bip bip… ¿Qué muevo?"</span><b>Haz solo lo que diga.</b> Si dice «brazos» sin «mueve», quédate quieto y espera: <q>¿Qué hago con los brazos?</q><b>Cuenta como ✓:</b> «Mueve + parte». A partir de la tercera, que no mire los botones.',
  init(z) {
    let n = 0, k = null;
    z.innerHTML = '<div class="lab"><div class="stage" id="rn"></div><div class="panel"><div style="font-size:70px">🤖</div><div class="bpartes" id="rb"></div><div class="ordenes" id="ro"></div><div class="ops"><button class="op verde" id="rok">✓ ¡Lo dijo!</button></div><div class="msg" id="rm"></div></div></div>';
    const ni = nino($('#rn'));
    const pon = kk => { k = kk; ni.mueve(kk); ni.marca(kk); tono(800, 400, .1, 'square', .06); tono(400, 800, .1, 'square', .06, .12); };
    botonesB($('#rb'), pon); ni.onTap(pon);
    $('#rok').onclick = () => { if (n >= 6) return; if (!k) { sMal(); $('#rm').textContent = '👆 Profe: toca la parte que ha dicho.'; return; } $('#ro').insertAdjacentHTML('beforeend', '<span style="background:' + B[k].c + '">Mueve ' + B[k].t + '</span>'); k = null; ni.marca(null); $('#rm').textContent = ''; n++; prog(n); sOk(); if (n >= 6) TIMERS.push(setTimeout(() => cerrar('¡Buen jefe de robots!'), 1200)); };
  } },

/* ─── 8 · EL BAILE CONGELADO ─── */
{ id: 'baile', e: '🕺', t: 'El baile congelado', d: '¡De pie! Baila y… ¡quieto!', min: 4, c: '#FFB8D9', n: 6,
  bo: '¡De pie! Cuando suena la música, mueve lo que digo. Cuando para… ¡QUIETO!', boEn: 'Stand up! When the music plays, move what I say. When it stops… FREEZE!', orden: '¡De pie!',
  nota: '<b>Objetivo:</b> descanso activo con el cuerpo de verdad. Sale una parte; suena la música y la mueve; cuando para, se queda <b>congelado</b>.<span class="guion">"¡Mueve la barriga! ♪… ¡Quieto!"</span>Baila tú también. Pulsa ✓ si se congeló a tiempo (y si se movió la parte correcta). Al final, que diga él la orden y bailes tú.<b>Criterio:</b> diversión. Si ya lo hace perfecto, pide dos partes a la vez.',
  init(z) {
    let n = 0, k, fase = 0;
    z.innerHTML = '<div class="lab"><div class="stage" id="bn"></div><div class="panel"><div class="notas-m" id="bmu"></div><div class="congela" id="bc">🎵</div><div class="ops"><button class="big" id="bgo">▶ ¡Música!</button></div><div class="ops"><button class="op verde" id="bok">✓ ¡Se congeló!</button></div></div></div>';
    const ni = nino($('#bn')); let iv = null;
    $('#bgo').onclick = () => {
      if (fase === 1 || n >= 6) return; fase = 1; k = azar(BK); $('#bc').className = 'congela'; $('#bc').innerHTML = B[k].e + ' ' + mueve(k); habla('¡Mueve ' + B[k].t + '!'); musica(true); $('#bmu').innerHTML = '<span>🎵</span><span style="animation-delay:.2s">🎶</span><span style="animation-delay:.4s">🎵</span>';
      iv = setInterval(() => ni.mueve(k, true), 900); TIMERS.push(iv);
      TIMERS.push(setTimeout(() => { musica(false); clearInterval(iv); fase = 2; $('#bmu').innerHTML = ''; $('#bc').className = 'congela quieto'; $('#bc').textContent = '🧊 ¡QUIETO!'; habla('¡Quieto!'); }, REDUCE ? 1500 : 3500 + Math.random() * 3000));
    };
    $('#bok').onclick = () => { if (fase !== 2) return; fase = 0; n++; prog(n); sOk(); elogio(); $('#bc').textContent = '🎵'; if (n >= 6) TIMERS.push(setTimeout(() => cerrar('¡Grandes bailarines!'), 1000)); };
    SALIR = () => { musica(false); clearInterval(iv); };
  } },

/* ─── 9 · MI BAILE ─── */
{ id: 'mibaile', e: '💃', t: 'Mi baile', d: 'Inventa un baile de 4 pasos', min: 6, c: '#B8F2C9', n: 4,
  bo: '¡Ahora inventas tú un baile! Cuatro pasos. ¡Dímelos!', boEn: 'Now you invent a dance! Four steps. Tell me!', orden: '¡Inventa tu baile!',
  nota: '<b>Objetivo: la salida de la clase.</b> Inventa un baile de cuatro pasos diciendo cuatro órdenes «¡Mueve + parte!». Tú tocas la parte que dice y pulsas ✓. Al final, ▶ y el niño de la pantalla baila su coreografía (¡y vosotros dos también!).<span class="guion">"Paso uno… ¿qué movemos?"</span><b>Criterio de salida:</b> las dos últimas órdenes, sin mirar los botones. El baile va al certificado.',
  init(z) {
    const pasos = []; let sel = null;
    z.innerHTML = '<div class="lab"><div class="stage" id="mn"></div><div class="panel"><div class="paso" id="mp"></div><div class="bpartes" id="mb"></div><div class="ops"><button class="op verde" id="mok">✓ ¡Lo dijo!</button><button class="big" id="mgo" style="display:none">▶ ¡A bailar!</button></div></div></div>';
    const ni = nino($('#mn'));
    const pinta = () => { $('#mp').innerHTML = [0, 1, 2, 3].map(j => pasos[j] ? '<div class="lleno" style="background:' + B[pasos[j]].c + '"><span class="e">' + B[pasos[j]].e + '</span>Mueve ' + B[pasos[j]].t + '</div>' : '<div class="' + (j === pasos.length ? 'ahora' : '') + '">' + (j === pasos.length && sel ? '<span class="e">' + B[sel].e + '</span>' + B[sel].t : 'Paso ' + (j + 1)) + '</div>').join(''); };
    botonesB($('#mb'), k => { if (pasos.length >= 4) return; sel = k; ni.mueve(k); pinta(); }); ni.onTap(k => { if (pasos.length >= 4) return; sel = k; ni.mueve(k); pinta(); });
    const baila = () => { musica(true); pasos.forEach((k, j) => TIMERS.push(setTimeout(() => { ni.mueve(k, true); habla('¡' + B[k].t + '!'); }, j * 1700))); TIMERS.push(setTimeout(() => musica(false), pasos.length * 1700 + 400)); };
    $('#mok').onclick = () => { if (pasos.length >= 4) return; if (!sel) { sMal(); return; } pasos.push(sel); sel = null; sOk(); prog(pasos.length); pinta();
      if (pasos.length === 4) { G.baile = pasos.slice(); $('#mok').style.display = 'none'; $('#mgo').style.display = ''; baila(); TIMERS.push(setTimeout(() => cerrar('¡Qué baile!'), 7400)); } };
    $('#mgo').onclick = baila; SALIR = () => musica(false);
    pinta();
  } }
];

function planHTML() { return '<p><b>Ruta:</b> El taller de Lalo · <b>clase 2</b> · A1 · 6-8 años (pensada para un niño de 7) · <b>45 min</b> · personaje: Lalo, el camaleón (ahora entrenador de gimnasio).</p>' +
  '<p><b>Objetivo (can-do):</b> nombra seis partes del cuerpo y da órdenes para moverlas: «¡Mueve los brazos! ¡Mueve la barriga!».</p>' +
  '<p><b>Salida:</b> inventa un baile de cuatro pasos con cuatro órdenes «Mueve + parte», las dos últimas sin mirar.</p>' +
  '<table><tr><th>Min</th><th>Juego</th><th>Para qué</th></tr>' +
  [['0-2', 'Inicio: el dibujo del deber', 'La cara que pintó su familia (deber de la clase 1)'], ['2-7', '1 · ¡Hola, cuerpo!', 'Lo nuevo: seis partes, moviendo la suya'], ['7-13', '2 · La carrera', 'Entender la orden de oído'],
   ['13-18', '3 · El muñeco desmontado', 'Reconocer y colocar (se puede saltar)'], ['18-22', '4 · Los globos', 'Juego de movimiento'], ['22-27', '5 · Memoria del cuerpo', 'Leer las palabras (se puede saltar)'],
   ['27-32', '6 · ¿Pinta o mueve?', 'Repaso de la clase 1 (la cara)'], ['32-37', '7 · El profe robot', 'Ganar hablando: él manda'], ['37-39', '8 · El baile congelado', 'De pie'],
   ['39-45', '9 · Mi baile + certificado', 'Producción final']].map(r => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</table>' +
  '<h3>Por qué «Mueve…»</h3><p>Es la misma forma que <i>Pinta</i> de la clase 1: una orden al principio y la palabra detrás. El niño no aprende una frase nueva, solo cambia el verbo, y todas las palabras del cuerpo caben en ella sin tocar la concordancia.</p>' +
  '<h3>Las palabras de hoy</h3><p>' + BK.map(k => B[k].e + ' ' + B[k].t).join(' · ') + ' · mueve. Repaso: la cara (el pelo, los ojos, la nariz, la boca, las orejas), pinta… de… y los colores.</p>' +
  '<h3>Lo que NO se corrige hoy</h3><p>Los artículos (<i>la pies</i>) ni que diga «muevo» o «mueve» mezclados. Solo que la orden tenga las dos cosas: el verbo y la parte.</p>' +
  '<h3>Sistemas</h3><p>Estrellas (9) y certificado. Sin sistema extra: el reto está en el movimiento (la carrera, los globos, el baile). Todo sale al azar cada vez.</p>' +
  '<h3>Deber</h3><p>La tarea en PDF: unir, colorear y dibujar el cuerpo, y el juego de casa: «Lalo entrenador» (él da las órdenes y la familia se mueve).</p>'; }
function pintaCert() {
  $('#cert-caja').innerHTML = '<div class="t">El taller de Lalo · clase 2 · A1 · 6-8 años</div><h2>Certificado de entrenador/a</h2><div>Este certificado es para</div><div class="nom">' + esc(S.nombre || '________') + '</div>' +
    '<div style="font-size:1.15rem;max-width:60ch;margin:0 auto">que ya sabe las partes del cuerpo y da órdenes de entrenador: <i>¡Mueve los brazos!</i></div>' +
    '<div class="lista">' + BK.map(k => '<span style="background:' + B[k].c + '">' + B[k].e + ' ' + B[k].t + '</span>').join('') + '</div>' +
    '<div class="lista">' + ORDEN.map(k => '<span style="background:' + P[k].c + '">' + P[k].e + ' ' + P[k].t + '</span>').join('') + '</div>' +
    (G.baile ? '<div style="font-family:\'Baloo 2\';font-size:1.5rem">💃 Mi baile</div><div class="paso" style="max-width:640px;margin:0 auto">' + G.baile.map((k, j) => '<div class="lleno" style="background:' + B[k].c + '"><span class="e">' + B[k].e + '</span>' + (j + 1) + '. Mueve ' + B[k].t + '</div>').join('') + '</div>' : '') +
    '<div style="font-family:\'Baloo 2\';font-size:1.5rem">⭐ ' + S.est + ' / ' + N() + ' estrellas</div>' +
    '<div class="deber"><b>📝 Deber para la próxima clase</b><br>Haz la tarea en PDF. Y juega en casa a <b>«Lalo entrenador»</b>: tú das las órdenes (<i>¡Mueve la cabeza!</i>) y tu familia se mueve. ¡Enseña tu baile a alguien!<br><i>At home: your child gives the orders ("¡Mueve los pies!") and the family moves.</i></div>' +
    '<div class="noimp" style="margin-top:16px"><button class="big" onclick="window.print()">Imprimir 🖨️</button></div>';
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* portada: el niño hace gimnasia con Lalo */
(function () { const c = $('#inicio-escena'); c.innerHTML = '<div style="display:grid;grid-template-columns:1fr 1.2fr;align-items:end;gap:6px"><div id="ini-lalo"></div><div id="ini-nino"></div></div>';
  $('#ini-lalo').innerHTML = laloSVG('#22C55E'); const ni = nino($('#ini-nino')); let j = 0;
  const iv = setInterval(() => { if (!$('#p-inicio').classList.contains('on')) { clearInterval(iv); return; } ni.mueve(BK[j++ % 6], true); }, 1800); })();
