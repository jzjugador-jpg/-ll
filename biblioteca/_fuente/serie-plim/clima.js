
/* ════════════════════════════════════════════════════════════════
   CLASE DEL TIEMPO · ¿QUÉ TIEMPO HACE?  (serie Plim, suelta)
   HACE sol / calor / frío / viento · ESTÁ nublado · HAY tormenta / niebla / un arcoíris · LLUEVE · NIEVA
   ════════════════════════════════════════════════════════════════ */
const MENU_HOLA = '¡Mi máquina del tiempo se ha vuelto loca! ¿Me ayudas? 🌦️';
const CONFE = ['☀️', '🌧️', '❄️', '🌈', '⛈️', '💨', '⭐'];
const G = {};

/* ── el motor del tiempo ── */
const CLI0 = { cielo: 'sol', cae: 'nada', viento: false, tormenta: false, niebla: false, arco: false, temp: 'normal' };
const VERBO = { hace: 'HACE', esta: 'ESTÁ', hay: 'HAY', solo: '¡SOLO!' };
const vChip = (k, t) => '<span class="v-chip v-' + k + '">' + t + '</span>';
const WX = {
  sol:      { txt: 'Hace sol',        v: 'hace', resto: 'sol',        e: '☀️', en: "It's sunny",          st: {} },
  calor:    { txt: 'Hace calor',      v: 'hace', resto: 'calor',      e: '🥵', en: "It's hot",            st: { temp: 'calor' } },
  frio:     { txt: 'Hace frío',       v: 'hace', resto: 'frío',       e: '🥶', en: "It's cold",           st: { temp: 'frio' } },
  viento:   { txt: 'Hace viento',     v: 'hace', resto: 'viento',     e: '💨', en: "It's windy",          st: { viento: true } },
  nublado:  { txt: 'Está nublado',    v: 'esta', resto: 'nublado',    e: '☁️', en: "It's cloudy",         st: { cielo: 'nublado' } },
  llueve:   { txt: 'Llueve',          v: 'solo', resto: '',           e: '🌧️', en: "It's raining",        st: { cielo: 'nublado', cae: 'llueve' } },
  nieva:    { txt: 'Nieva',           v: 'solo', resto: '',           e: '❄️', en: "It's snowing",        st: { cielo: 'nublado', cae: 'nieva', temp: 'frio' } },
  tormenta: { txt: 'Hay tormenta',    v: 'hay',  resto: 'tormenta',   e: '⛈️', en: "There's a storm",     st: { cielo: 'nublado', cae: 'llueve', tormenta: true } },
  niebla:   { txt: 'Hay niebla',      v: 'hay',  resto: 'niebla',     e: '🌫️', en: "It's foggy",          st: { cielo: 'nublado', niebla: true } },
  arco:     { txt: 'Hay un arcoíris', v: 'hay',  resto: 'un arcoíris', e: '🌈', en: "There's a rainbow",  st: { arco: true } }
};
const WXK = Object.keys(WX);
const htmlWX = k => { const w = WX[k]; return w.v === 'solo' ? vChip('solo', w.txt) : vChip(w.v, w.txt.split(' ')[0]) + ' ' + w.resto; };
const stWX = k => Object.assign({}, CLI0, WX[k].st);

/* las frases de un estado del cielo, en orden */
function frasesClima(s) {
  const F = [], add = k => F.push({ k, txt: WX[k].txt + '.', html: htmlWX(k) + '.' });
  if (s.cielo === 'sol') add('sol'); else add('nublado');
  if (s.tormenta) add('tormenta'); if (s.cae === 'llueve') add('llueve'); if (s.cae === 'nieva') add('nieva');
  if (s.temp === 'calor') add('calor'); if (s.temp === 'frio') add('frio');
  if (s.viento) add('viento'); if (s.niebla) add('niebla'); if (s.arco) add('arco');
  return F;
}
const textoClima = s => frasesClima(s).map(f => f.txt).join(' ');
const htmlClima = s => frasesClima(s).map(f => f.html).join(' ');
const igualClima = (a, b) => Object.keys(CLI0).every(k => a[k] === b[k]);
/* coherencia: lo que cae o la tormenta tapan el sol; la nieve trae frío; el arcoíris sale con sol */
function coherente(s, ultimo) {
  if (s.tormenta && s.cae === 'nada') s.cae = 'llueve';
  if (ultimo === 'cae' && s.cae === 'nada') s.tormenta = false;
  if (s.cae !== 'nada' || s.tormenta || s.niebla) { s.cielo = 'nublado'; s.arco = false; }
  if (ultimo === 'cielo' && s.cielo === 'sol') { s.cae = 'nada'; s.tormenta = false; s.niebla = false; }
  if (s.arco) { s.cielo = 'sol'; s.cae = 'nada'; s.tormenta = false; s.niebla = false; }
  if (s.cae === 'nieva' && ultimo === 'cae') s.temp = 'frio';
  if (s.cae === 'nieva' && s.temp === 'calor') s.temp = 'frio';
  return s;
}
function climaAzar() {
  const base = azar(['sol', 'sol', 'nublado', 'llueve', 'nieva', 'tormenta', 'niebla', 'arco']);
  const s = stWX(base);
  if (base === 'sol' && Math.random() < .6) s.temp = azar(['calor', 'calor', 'frio']);
  if (['sol', 'nublado', 'llueve', 'nieva'].includes(base) && Math.random() < .4) s.viento = true;
  if ((base === 'nublado' || base === 'niebla' || base === 'llueve') && Math.random() < .35) s.temp = 'frio';
  if (base === 'arco' && Math.random() < .3) s.temp = 'calor';
  return s;
}
const GOTAS = n => Array.from({ length: n }, () => '<i style="left:' + (Math.random() * 105) + '%;animation-delay:-' + (Math.random() * .7).toFixed(2) + 's;animation-duration:' + (.5 + Math.random() * .3).toFixed(2) + 's"></i>').join('');
const COPOS = n => Array.from({ length: n }, () => '<i style="left:' + (Math.random() * 100) + '%;animation-delay:-' + (Math.random() * 5).toFixed(2) + 's">❄</i>').join('');
const RAYO = '<svg class="rayo" viewBox="0 0 60 100"><path d="M34 0 L8 54 H28 L18 100 L54 38 H32 L44 0 Z" fill="#FDE047" stroke="#1D2A35" stroke-width="4" stroke-linejoin="round"/></svg>';
function escena(cont, st, o) {
  o = o || {};
  const n = o.mini ? 16 : 42;
  cont.innerHTML = '<div class="escena' + (o.mini ? ' mini' : '') + '"><div class="cielo"></div><div class="arco"></div><div class="sol"></div>' +
    '<div class="nube n1"></div><div class="nube n2"></div><div class="nube n3"></div><div class="flash"></div>' + RAYO +
    '<div class="suelo"></div><div class="arbol">🌳</div><div class="casa">🏠</div><div class="mono">⛄</div><div class="cactus">🌵</div>' +
    (o.plim === false ? '' : '<div class="plimsito">' + plimSVG() + '</div><div class="reac r-calor">💦</div><div class="reac r-frio">🥶</div><div class="accs"></div>') +
    '<div class="gotas">' + GOTAS(n) + '</div><div class="copos">' + COPOS(Math.round(n * .7)) + '</div>' +
    '<div class="viento"><i style="top:18%"></i><i style="top:40%;animation-delay:-.5s"></i><i style="top:62%;animation-delay:-1s;width:30%"></i>' + (o.mini ? '' : '<b style="top:30%">🍃</b><b style="top:55%;animation-delay:-1.1s">🍂</b>') + '</div>' +
    '<div class="niebla"></div><div class="termo"><i></i></div>' + (o.etiqueta ? '<div class="etiqueta">' + o.etiqueta + '</div>' : '') + '</div>';
  const el = cont.firstChild;
  const api = {
    el, st: null,
    set(s) { api.st = Object.assign({}, CLI0, s); const x = api.st;
      el.className = 'escena' + (o.mini ? ' mini' : '') + ' c-' + x.cielo + ' cae-' + x.cae + ' t-' + x.temp + (x.viento ? ' vie' : '') + (x.tormenta ? ' tor' : '') + (x.niebla ? ' nie' : '') + (x.arco ? ' arc' : ''); },
    acc(lista) { const a = el.querySelector('.accs'); if (a) a.innerHTML = (lista || []).map(e => '<span>' + e + '</span>').join(''); }
  };
  api.set(st || CLI0); return api;
}
/* los mandos para construir el tiempo (los usa el profe al dictado, o el alumno) */
function mandosClima(cont, st, alCambiar) {
  const fila = (lbl, ops, k) => '<div class="mq-fila"><span class="mq-lbl">' + lbl + '</span>' + ops.map(o => '<button class="mq-op" data-k="' + k + '" data-v="' + o[0] + '">' + o[1] + '</button>').join('') + '</div>';
  cont.innerHTML =
    fila('🌤️', [['sol', '☀️ sol'], ['nublado', '☁️ nublado']], 'cielo') +
    fila('💧', [['nada', '—'], ['llueve', '🌧️ llueve'], ['nieva', '❄️ nieva']], 'cae') +
    fila('🌡️', [['calor', '🥵 calor'], ['normal', '—'], ['frio', '🥶 frío']], 'temp') +
    fila('✨', [['viento', '💨 viento'], ['tormenta', '⛈️ tormenta'], ['niebla', '🌫️ niebla'], ['arco', '🌈 arcoíris']], 'extra');
  const marca = () => $$('.mq-op', cont).forEach(b => b.classList.toggle('on', b.dataset.k === 'extra' ? !!st[b.dataset.v] : st[b.dataset.k] === b.dataset.v));
  $$('.mq-op', cont).forEach(b => b.onclick = () => {
    const k = b.dataset.k, v = b.dataset.v;
    if (k === 'extra') st[v] = !st[v]; else st[k] = v;
    coherente(st, k === 'extra' ? v : k); sPop(); marca(); alCambiar(st);
  });
  marca();
}

/* ── sonidos del tiempo (WebAudio, sin archivos) ── */
function ruido(a, dur) { const b = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(); s.buffer = b; return s; }
function envolvente(a, g, t, dur, vol) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .4); g.gain.setValueAtTime(vol, t + dur - .6); g.gain.exponentialRampToValueAtTime(.0001, t + dur); }
const SONIDOS = {
  llueve(a, t) { const s = ruido(a, 3.2), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = .6; envolvente(a, g, t, 3.2, .35); s.connect(f); f.connect(g); g.connect(a.destination); s.start(t);
    for (let i = 0; i < 22; i++) tono(1400 + Math.random() * 1400, 700, .05, 'sine', .05, Math.random() * 3); },
  viento(a, t) { const s = ruido(a, 3.6), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'lowpass'; f.Q.value = 6; [300, 1100, 450, 1300, 380].forEach((v, i) => f.frequency.linearRampToValueAtTime(v, t + i * .85)); envolvente(a, g, t, 3.6, .45); s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); },
  tormenta(a, t) { SONIDOS.llueve(a, t); const s = ruido(a, 2.6), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'lowpass'; f.frequency.value = 170; g.gain.setValueAtTime(.0001, t + .7); g.gain.exponentialRampToValueAtTime(1.4, t + .8); g.gain.exponentialRampToValueAtTime(.0001, t + 3.2); s.connect(f); f.connect(g); g.connect(a.destination); s.start(t + .6); },
  sol() { [0, .35, .5, 1.2, 1.35, 1.5, 2.2, 2.35].forEach(d => { tono(2600 + Math.random() * 600, 4200, .09, 'sine', .12, d); tono(4200, 3000, .07, 'sine', .08, d + .1); }); },
  calor(a, t) { const o = a.createOscillator(), l = a.createOscillator(), lg = a.createGain(), g = a.createGain(), f = a.createBiquadFilter(); o.type = 'square'; o.frequency.value = 4300; l.frequency.value = 45; lg.gain.value = .5;
    f.type = 'bandpass'; f.frequency.value = 4300; l.connect(lg); lg.connect(g.gain); envolvente(a, g, t, 3, .12); o.connect(f); f.connect(g); g.connect(a.destination); o.start(t); l.start(t); o.stop(t + 3.1); l.stop(t + 3.1); },
  nieva() { const N = [1568, 1760, 2093, 2349, 2637]; for (let i = 0; i < 11; i++) tono(azar(N), null, .9, 'sine', .07, i * .28 + Math.random() * .1); },
  niebla(a, t) { [0, 1.7].forEach(d => { [98, 147].forEach(fq => { const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(); o.type = 'sawtooth'; o.frequency.value = fq; f.type = 'lowpass'; f.frequency.value = 420; envolvente(a, g, t + d, 1.4, .14); o.connect(f); f.connect(g); g.connect(a.destination); o.start(t + d); o.stop(t + d + 1.5); }); }); }
};
function suena(k) { if (!S.sonido) return; const a = ac(); if (!a || !SONIDOS[k]) return; try { SONIDOS[k](a, a.currentTime + .05); } catch (e) {} }

/* ── objetos para la maleta de Plim ── */
const OBJ = {
  gafas: ['🕶️', 'las gafas de sol'], gorra: ['🧢', 'la gorra'], helado: ['🍦', 'un helado'], banador: ['🩳', 'el bañador'], abrigo: ['🧥', 'el abrigo'], bufanda: ['🧣', 'la bufanda'],
  paraguas: ['☂️', 'el paraguas'], botas: ['👢', 'las botas'], guantes: ['🧤', 'los guantes'], cometa: ['🪁', 'la cometa'], linterna: ['🔦', 'la linterna'], casa: ['🏠', '¡en casa!']
};
const NECESITA = { sol: ['gafas', 'gorra'], calor: ['helado', 'banador'], frio: ['abrigo', 'bufanda'], viento: ['cometa', 'abrigo'], llueve: ['paraguas', 'botas'], nieva: ['guantes', 'bufanda'], tormenta: ['casa', 'paraguas'], niebla: ['linterna', 'abrigo'] };

/* ── ciudades ── */
const CIUDADES = [['Caracas', '🇻🇪'], ['Bogotá', '🇨🇴'], ['Lima', '🇵🇪'], ['Buenos Aires', '🇦🇷'], ['Ciudad de México', '🇲🇽'], ['Madrid', '🇪🇸'], ['Santiago', '🇨🇱'], ['La Habana', '🇨🇺'], ['Quito', '🇪🇨'], ['Montevideo', '🇺🇾'], ['Barcelona', '🇪🇸'], ['San José', '🇨🇷'], ['Ushuaia', '🇦🇷']];
/* tiempos posibles de cada ciudad (más o menos de verdad: en La Habana no nieva) */
const CLIMA_C = { 'Caracas': ['sol', 'calor', 'llueve', 'nublado', 'tormenta'], 'Bogotá': ['llueve', 'nublado', 'niebla', 'frio'], 'Lima': ['nublado', 'niebla'], 'Buenos Aires': ['sol', 'frio', 'llueve', 'viento', 'nublado'],
  'Ciudad de México': ['sol', 'llueve', 'tormenta', 'nublado'], 'Madrid': ['sol', 'calor', 'frio', 'nublado', 'viento'], 'Santiago': ['sol', 'frio', 'nublado', 'calor'], 'La Habana': ['sol', 'calor', 'tormenta', 'llueve', 'viento'],
  'Quito': ['llueve', 'nublado', 'sol', 'frio'], 'Montevideo': ['viento', 'sol', 'nublado', 'frio', 'llueve'], 'Barcelona': ['sol', 'calor', 'nublado', 'llueve', 'arco'], 'San José': ['llueve', 'sol', 'nublado', 'tormenta', 'arco'], 'Ushuaia': ['nieva', 'frio', 'viento'] };
function climaDe(ciudad, base) {
  base = base || azar(CLIMA_C[ciudad] || WXK); const s = base === 'frio' ? Object.assign(stWX('sol'), { temp: 'frio' }) : stWX(base);
  const calido = ['Caracas', 'La Habana', 'San José'].includes(ciudad);
  if (base === 'sol' && Math.random() < .5) s.temp = calido ? 'calor' : azar(['calor', 'frio']);
  if ((base === 'nublado' || base === 'llueve') && !calido && Math.random() < .35) s.temp = 'frio';
  if (base === 'viento' && ciudad === 'Ushuaia') { s.cielo = 'nublado'; s.temp = 'frio'; }
  if (['sol', 'nublado', 'llueve'].includes(base) && ['Buenos Aires', 'Montevideo', 'Ushuaia'].includes(ciudad) && Math.random() < .4) s.viento = true;
  return coherente(s);
}
const grados = s => s.temp === 'calor' ? 29 + Math.floor(Math.random() * 7) : s.temp === 'frio' ? (s.cae === 'nieva' ? Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 7)) : 14 + Math.floor(Math.random() * 9);
const gradosTxt = g => g + (g === 1 ? ' grado' : ' grados');

const ACTS = [
/* ─── 1 · LA MÁQUINA DEL TIEMPO ─── */
{ id: 'maquina', e: '🎛️', t: 'La máquina del tiempo', d: 'Toca y mira qué pasa', min: 6, c: '#BFE6FF', n: 10,
  bo: '¡Esta es mi máquina del tiempo! Toca cada botón.', boEn: 'This is my weather machine! Tap each button.', orden: 'Toca, mira y repite',
  en: 'Tap each button. Look at the colour of the first word: HACE (blue), ESTÁ (grey), HAY (green), or the verb on its own (purple).',
  nota: '<b>Objetivo:</b> ver y oír los diez tiempos antes de explicar nada. Cada frase sale con su verbo en color: <b>HACE</b> azul, <b>ESTÁ</b> gris, <b>HAY</b> verde, <b>llueve / nieva</b> morado (van solos).<span class="guion">"¿Qué tiempo hace? ¡Hace sol! Repite conmigo."</span>Al terminar sale la regla. Pregunta: <q>¿Por qué «llueve» no lleva nada?</q> (es un verbo él solo, como en inglés <i>it rains</i>).<b>Criterio:</b> que repita cada frase; desde la sexta, que la diga él antes que Plim.',
  init(z) {
    const vistos = new Set();
    z.innerHTML = '<div class="lab"><div id="mx"></div><div class="panel"><div class="ops" id="mb" style="justify-content:center"></div><div class="frase" id="mf" style="min-height:1.5em;font-size:clamp(26px,4vw,40px)">¿Qué tiempo hace?</div><div class="nota-en" id="me" style="display:block"></div></div></div><div id="mr"></div>';
    const esc_ = escena($('#mx'), CLI0);
    $('#mb').innerHTML = WXK.map(k => '<button class="mq-op" data-k="' + k + '" style="font-size:1.2rem">' + WX[k].e + '</button>').join('');
    $$('#mb .mq-op').forEach(b => b.onclick = () => {
      const k = b.dataset.k; esc_.set(stWX(k)); $('#mf').innerHTML = htmlWX(k) + '.'; $('#me').textContent = WX[k].en; habla(WX[k].txt); suena(k); b.classList.add('on');
      vistos.add(k); prog(vistos.size);
      if (vistos.size === 10 && !$('#mr').innerHTML) TIMERS.push(setTimeout(() => {
        $('#mr').innerHTML = '<div class="panel" style="margin-top:14px"><div class="frase">' + vChip('hace', 'HACE') + ' sol · calor · frío · viento</div><div class="frase">' + vChip('esta', 'ESTÁ') + ' nublado</div>' +
          '<div class="frase">' + vChip('hay', 'HAY') + ' tormenta · niebla · un arcoíris</div><div class="frase">' + vChip('solo', 'LLUEVE') + ' ' + vChip('solo', 'NIEVA') + ' <span style="font-size:.7em">¡solos!</span></div></div>';
        habla('Hace sol. Está nublado. Hay tormenta. Llueve.'); TIMERS.push(setTimeout(() => cerrar('¡Diez tiempos!'), 6000));
      }, 2500));
    });
  } },

/* ─── 2 · LA VENTANA ─── */
{ id: 'ventana', e: '🪟', t: 'La ventana cerrada', d: 'Escucha… ¿qué tiempo hace?', min: 6, c: '#FFB8C9', n: 7,
  bo: 'La ventana está cerrada. ¡Escucha! ¿Qué tiempo hace fuera?', boEn: "The window is closed. Listen! What's the weather like outside?", orden: 'Escucha, dilo y elige',
  en: 'Listen to the sound. Say the weather out loud, then choose. The curtains open!',
  nota: '<b>Objetivo:</b> decir el tiempo sin verlo, solo con el oído (sonidos hechos con el ordenador: pájaros, lluvia, viento, trueno, chicharras, campanitas, sirena de barco).<span class="guion">"Shhh… escucha. ¿Qué tiempo hace? ¡Dilo antes de tocar!"</span><b>Criterio:</b> la frase entera en voz alta antes de tocar. Si dice solo «lluvia», pregunta <q>¿Cómo se dice? Llu…</q>. Las chicharras (calor) y las campanitas (nieva) son las difíciles: dale 🔊 otra vez.',
  init(z) {
    const ORD = baraja(['sol', 'llueve', 'viento', 'tormenta', 'calor', 'nieva', 'niebla']); let i = 0, bloq;
    z.innerHTML = '<div class="verdad"><div class="ventana" id="vv"><div id="vx"></div><div class="cortina izq"></div><div class="cortina der"></div></div><div class="panel"><div class="oreja-son">👂</div><div class="ops"><button class="op" id="vo">🔊 Otra vez</button></div><div class="ops" id="vop" style="flex-direction:column;align-items:stretch"></div><div class="msg" id="vm"></div></div></div>';
    const ve = escena($('#vx'), CLI0);
    const ronda = () => {
      bloq = false; const k = ORD[i]; $('#vv').classList.remove('abierta'); ve.set(stWX(k)); $('#vm').textContent = '';
      const ops = baraja([k].concat(baraja(ORD.filter(x => x !== k)).slice(0, 2)));
      $('#vop').innerHTML = ops.map(o => '<button class="op" data-k="' + o + '">' + htmlWX(o) + '.</button>').join('');
      $$('#vop .op').forEach(b => b.onclick = () => {
        if (bloq) return;
        if (b.dataset.k !== k) { sMal(); b.style.animation = 'fallo .4s'; setTimeout(() => b.style.animation = '', 450); $('#vm').textContent = '🤔 Escucha otra vez…'; return; }
        bloq = true; $('#vv').classList.add('abierta'); sOk(); habla('¡' + WX[k].txt + '!'); $('#vm').innerHTML = '🪟 ' + htmlWX(k) + '.';
        i++; prog(i); if (i < ORD.length) TIMERS.push(setTimeout(ronda, 2800)); else TIMERS.push(setTimeout(() => cerrar('¡Qué buen oído!'), 2400));
      });
      TIMERS.push(setTimeout(() => suena(k), 500));
    };
    $('#vo').onclick = () => suena(ORD[i]); window._ventana = () => ORD[i];
    ronda();
  } },

/* ─── 3 · LAS NUBES MENSAJERAS ─── */
{ id: 'nubes', e: '☁️', t: 'Las nubes mensajeras', d: '¡Atrapa la nube en su cubo!', min: 6, c: '#C8B6FF', n: 10,
  bo: 'Las nubes llevan palabras. ¡Mételas en su cubo antes de que se vayan!', boEn: 'The clouds carry words. Put them in the right bucket before they fly away!', orden: '¿HACE, ESTÁ, HAY… o SOLO?',
  en: 'Tap the right bucket while the cloud is in the sky. If it escapes, it comes back later.',
  nota: '<b>Objetivo:</b> elegir el verbo rápido. Salen palabras nuevas que no estaban en la máquina: <i>buen tiempo, mal tiempo, despejado, nubes, 30 grados</i>.<span class="guion">"¡Frío! ¿Hace frío o está frío? ¡Rápido!"</span><b>Criterio:</b> después de cada cubo, que diga la frase: <q>Hace buen tiempo.</q> Si se escapa una nube, vuelve al final.',
  init(z) {
    const PAL_ = baraja([['sol', 'hace'], ['frío', 'hace'], ['calor', 'hace'], ['viento', 'hace'], ['buen tiempo', 'hace'], ['mal tiempo', 'hace'], ['30 grados', 'hace'], ['nublado', 'esta'], ['despejado', 'esta'],
      ['tormenta', 'hay'], ['niebla', 'hay'], ['un arcoíris', 'hay'], ['nubes', 'hay'], ['llueve', 'solo'], ['nieva', 'solo']]).slice(0, 10);
    const cola = PAL_.slice(); let ok = 0, actual = null, anim = null, bloq;
    z.innerHTML = '<div class="cielo-juego" id="nc"></div><div class="cubos">' + ['hace', 'esta', 'hay', 'solo'].map(k => '<button class="cubo ' + k + '" data-k="' + k + '">' + VERBO[k] + '<small>' + { hace: 'sol, frío…', esta: 'nublado…', hay: 'tormenta…', solo: 'llueve…' }[k] + '</small><div class="dentro"></div></button>').join('') + '</div><div class="msg" id="nm" style="text-align:center"></div>';
    const sale = () => {
      bloq = false; actual = cola.shift(); const n = document.createElement('div'); n.className = 'nube-p'; n.textContent = actual[0]; $('#nc').innerHTML = ''; $('#nc').appendChild(n); habla(actual[0]);
      const W = $('#nc').clientWidth;
      if (REDUCE) { n.style.left = Math.max(0, (W - n.offsetWidth) / 2) + 'px'; return; }
      anim = n.animate([{ transform: 'translateX(-' + (n.offsetWidth + 10) + 'px)' }, { transform: 'translateX(' + (W + 10) + 'px)' }], { duration: 8500, easing: 'linear' });
      anim.onfinish = () => { if (bloq) return; $('#nm').textContent = '💨 ¡Se escapó! Vuelve luego.'; cola.push(actual); TIMERS.push(setTimeout(sale, 600)); };
    };
    $$('.cubo').forEach(b => b.onclick = () => {
      if (bloq || !actual) return; const n = $('#nc .nube-p');
      if (b.dataset.k !== actual[1]) { sMal(); b.style.animation = 'fallo .4s'; setTimeout(() => b.style.animation = '', 450); return; }
      bloq = true; if (anim) anim.pause(); sOk();
      const r1 = n.getBoundingClientRect(), r2 = b.getBoundingClientRect(); n.style.setProperty('--x', (r2.left + r2.width / 2 - r1.left - r1.width / 2) + 'px'); n.classList.add('llueve');
      const f = actual[1] === 'solo' ? actual[0].charAt(0).toUpperCase() + actual[0].slice(1) + '.' : { hace: 'Hace', esta: 'Está', hay: 'Hay' }[actual[1]] + ' ' + actual[0] + '.';
      $('#nm').innerHTML = (actual[1] === 'solo' ? vChip('solo', f) : vChip(actual[1], f.split(' ')[0]) + ' ' + f.split(' ').slice(1).join(' ')); habla(f);
      b.querySelector('.dentro').insertAdjacentHTML('beforeend', '<span>' + actual[0] + '</span>');
      ok++; prog(ok); if (ok < 10) TIMERS.push(setTimeout(sale, 1500)); else TIMERS.push(setTimeout(() => cerrar('¡Todas las nubes en su cubo!'), 1500));
    });
    window._nube = () => actual && actual[1];
    SALIR = () => { if (anim) { anim.onfinish = null; anim.cancel(); } };
    sale();
  } },

/* ─── 4 · ¿CUÁL VA? ─── */
{ id: 'hueco', e: '🧩', t: '¿Cuál va?', d: 'Hace, está, hay… ¡o nada!', min: 6, c: '#FFE08A', n: 10,
  bo: 'A mi parte del tiempo le faltan palabras. ¿Cuál va?', boEn: 'My weather report is missing words. Which one goes here?', orden: 'Completa y lee',
  en: 'Choose the missing word. Watch out: some options are wrong on purpose ("es sol", "hace lluvia").',
  nota: '<b>Objetivo:</b> evitar los errores típicos: <b>«es sol», «hace nublado», «está lluvia», «hace llueve»</b>. Las opciones trampa son esos errores.<span class="guion">"Lee la frase entera con la palabra buena."</span><b>Criterio:</b> que lea la frase completa al acertar. Si falla, pregunta: <q>¿Es la persona? No… es el tiempo: ¿hace, está o hay?</q>',
  init(z) {
    const IT = baraja([
      ['', 'sol', 'hace', ['Hace', 'Es', 'Está', 'Hay'], 'sol'], ['', 'frío', 'hace', ['Hace', 'Es', 'Tiene', 'Está'], 'frio'], ['', 'viento', 'hace', ['Hace', 'Hay', 'Está', 'Es'], 'viento'],
      ['', 'nublado', 'esta', ['Está', 'Hace', 'Hay', 'Es'], 'nublado'], ['', 'tormenta', 'hay', ['Hay', 'Hace', 'Está', 'Es'], 'tormenta'], ['', 'niebla', 'hay', ['Hay', 'Hace', 'Es', 'Está'], 'niebla'],
      ['', 'un arcoíris', 'hay', ['Hay', 'Hace', 'Está', 'Es'], 'arco'], ['Hoy ', '', 'solo', ['llueve', 'hace lluvia', 'está lluvia', 'es lluvia'], 'llueve'], ['En la montaña ', '', 'solo', ['nieva', 'hace nieve', 'hay nieva', 'está nieve'], 'nieva'],
      ['', 'calor', 'hace', ['Hace', 'Es', 'Está', 'Tiene'], 'calor'], ['Llueve y ', 'frío', 'hace', ['hace', 'es', 'está', 'hay'], 'frio'], ['Hace sol y ', 'un arcoíris', 'hay', ['hay', 'hace', 'es', 'está'], 'arco'],
      ['', 'mucho calor', 'hace', ['Hace', 'Es', 'Está', 'Hay'], 'calor'], ['Hoy ', 'muy nublado', 'esta', ['está', 'hace', 'es', 'hay'], 'nublado']]).slice(0, 10);
    let i = 0, ok = 0, bloq;
    z.innerHTML = '<div class="duo"><div id="hx"></div><div class="panel"><div class="frase" id="hf" style="font-size:clamp(26px,4vw,40px)"></div><div class="ops" id="ho"></div><div class="msg" id="hm"></div></div></div>';
    const he = escena($('#hx'), CLI0);
    const ronda = () => {
      bloq = false; const it = IT[i]; let s = stWX(it[4]); if (it[0] === 'Llueve y ') s = coherente(Object.assign(stWX('llueve'), { temp: 'frio' })); if (it[0] === 'Hace sol y ') s = stWX('arco'); he.set(s);
      $('#hf').innerHTML = it[0] + '<span class="hueco" id="hh">?</span> ' + it[1] + '.'; $('#hm').textContent = '';
      $('#ho').innerHTML = baraja(it[3].slice()).map(o => '<button class="op" data-o="' + o + '">' + o + '</button>').join('');
      $$('#ho .op').forEach(b => b.onclick = () => {
        if (bloq) return; const o = b.dataset.o;
        if (o !== it[3][0]) { sMal(); b.style.background = 'var(--mal)'; b.style.color = '#fff'; $('#hm').textContent = '«' + it[0] + o + ' ' + it[1] + '» ❌'; ok -= .5; return; }
        bloq = true; sOk(); const h = $('#hh'); h.textContent = o; h.classList.add('lleno'); h.innerHTML = vChip(it[2], o); const f = (it[0] + o + ' ' + it[1]).trim() + '.'; habla(f);
        i++; ok++; prog(i); if (i < 10) TIMERS.push(setTimeout(ronda, 1900)); else TIMERS.push(setTimeout(() => cerrar('¡Parte completo!'), 1600));
      });
    };
    window._hueco = () => IT[i] && IT[i][3][0];
    ronda();
  } },

/* ─── 5 · LA MALETA DE PLIM ─── */
{ id: 'maleta', e: '🧳', t: 'La maleta de Plim', d: '¿Qué necesita Plim?', min: 6, c: '#9BE7C4', n: 6,
  bo: '¡Me voy de viaje! ¿Qué tiempo hace? ¿Qué me llevo?', boEn: "I'm going on a trip! What's the weather like? What do I take?", orden: 'Dos cosas para Plim',
  en: 'Say the weather, then give Plim the TWO things he needs.',
  nota: '<b>Objetivo:</b> decir el tiempo y relacionarlo con la ropa y las cosas (vocabulario de regalo: <i>el paraguas, la bufanda, las gafas de sol…</i>).<span class="guion">"¿Qué tiempo hace? Llueve. Entonces… ¡el paraguas!"</span>Modelo de frase: <q>Llueve: el paraguas y las botas.</q> Con 10 años puede llegar a <q>Cuando llueve, Plim necesita el paraguas.</q><b>Criterio:</b> la frase del tiempo antes de tocar.',
  init(z) {
    const ORD = baraja(Object.keys(NECESITA)).slice(0, 6); let i = 0, puestos;
    z.innerHTML = '<div class="duo"><div id="lx"></div><div class="panel"><div class="frase" id="lf">¿Qué tiempo hace?</div><div class="objetos" id="lo"></div><div class="msg" id="lm"></div></div></div>';
    const le = escena($('#lx'), CLI0);
    $('#lo').innerHTML = Object.keys(OBJ).map(k => '<button class="obj" data-k="' + k + '"><span class="e">' + OBJ[k][0] + '</span>' + OBJ[k][1] + '</button>').join('');
    const ronda = () => { puestos = []; const k = ORD[i]; le.set(stWX(k)); le.acc([]); $('#lf').textContent = '¿Qué tiempo hace?'; $('#lm').textContent = ''; $$('#lo .obj').forEach(b => b.className = 'obj'); habla('¿Qué tiempo hace?'); };
    $$('#lo .obj').forEach(b => b.onclick = () => {
      const k = ORD[i], o = b.dataset.k; if (!k || puestos.length >= 2 || puestos.includes(o)) return;
      if (!NECESITA[k].includes(o)) { b.classList.add('malo'); sMal(); setTimeout(() => b.classList.remove('malo'), 450); $('#lm').textContent = '¿Con ' + WX[k].txt.toLowerCase() + '? ¡No! 😅'; return; }
      puestos.push(o); b.classList.add('bien'); sPop(); le.acc(puestos.map(p => OBJ[p][0]));
      if (puestos.length === 2) { sOk(); const f = WX[k].txt + ': ' + puestos.map(p => OBJ[p][1]).join(' y ') + '.'; $('#lf').innerHTML = htmlWX(k) + ': ' + puestos.map(p => OBJ[p][1]).join(' y ') + '.'; habla(f);
        i++; prog(i); if (i < 6) TIMERS.push(setTimeout(ronda, 2600)); else TIMERS.push(setTimeout(() => cerrar('¡Maleta lista!'), 2200)); }
    });
    window._maleta = () => NECESITA[ORD[i]];
    ronda();
  } },

/* ─── 6 · EL PROFE MANDA EL TIEMPO ─── */
{ id: 'dicta', e: '🕹️', t: 'Tú mandas el tiempo', d: 'Dicta la postal, el profe la construye', min: 7, c: '#7ED957', n: 4,
  bo: 'Mira la postal y díctasela al profe. ¡El profe no la ve!', boEn: "Look at the postcard and dictate it. Your teacher can't see it!", orden: 'Tú dictas, el profe pulsa',
  en: 'Describe the postcard (2 or 3 sentences). Your teacher builds the weather with the controls.',
  nota: '<b>Objetivo: ganar hablando.</b> Él dicta el tiempo de la postal con dos o tres frases; tú pulsas los mandos. Haz como que no ves la postal.<span class="guion">"No veo nada… ¿Qué tiempo hace? ¿Hace frío? ¿Hay algo más?"</span><b>Pulsa solo lo que diga.</b> Si dice «hace nublado», pon cara rara y espera. Debajo sale la descripción correcta de lo que vas construyendo.<b>Criterio:</b> la ronda se cierra sola cuando tu cielo es igual que la postal.',
  init(z) {
    let r = 0, meta, st, hecho;
    z.innerHTML = '<div class="lab"><div><div class="objetivo-card"><div style="font-family:Fredoka;font-size:1.3rem">📮 La postal</div><div id="dp"></div></div><div id="dw" style="margin-top:10px"></div><div class="desc" id="dd" style="background:#fff;border-radius:18px;padding:8px 12px;margin-top:8px;font-size:clamp(16px,2.2vw,20px)"></div></div><div class="panel" id="dc"></div></div>';
    const pe = escena($('#dp'), CLI0, { mini: true, plim: false }), we = escena($('#dw'), CLI0);
    const pinta = () => { we.set(st); $('#dd').innerHTML = htmlClima(st);
      if (!hecho && igualClima(st, meta)) { hecho = true; r++; prog(r); sOk(); elogio(); confeti(14, CONFE); bo('¡Igual que la postal!', 'Just like the postcard!'); if (r >= 4) TIMERS.push(setTimeout(() => cerrar('¡Cuatro postales!'), 1500)); else TIMERS.push(setTimeout(nueva, 2400)); } };
    const nueva = () => { hecho = false; do { meta = coherente(climaAzar()); } while (frasesClima(meta).length < 2); st = Object.assign({}, CLI0); pe.set(meta); window._meta = meta; mandosClima($('#dc'), st, pinta); pinta(); };
    nueva();
  } },

/* ─── 7 · EL MAPA DEL TIEMPO ─── */
{ id: 'mapa', e: '🗺️', t: 'El mapa del tiempo', d: '¿Qué tiempo hace en…?', min: 7, c: '#FF9F1C', n: 6,
  bo: 'Hoy hace un tiempo diferente en cada ciudad. ¡Pregunta y responde!', boEn: 'The weather is different in every city today. Ask and answer!', orden: '',
  en: 'Purple turn: your teacher asks, you answer. Orange turn: YOU ask "¿Qué tiempo hace en…?" and your teacher answers.',
  nota: '<b>Objetivo:</b> la pregunta <b>¿Qué tiempo hace en…?</b> y la respuesta con <b>En + ciudad + frase</b>. Turnos alternos: 🧒 responde él / 👨‍🏫 pregunta él y respondes tú (equivócate a propósito alguna vez para que te corrija).<span class="guion">"¿Qué tiempo hace en Lima? — En Lima está nublado y hace frío."</span>Los grados son un extra: si sabe los números, <q>Hace 30 grados</q>.<b>Criterio:</b> dos frases por ciudad.',
  init(z) {
    const C = baraja(CIUDADES).slice(0, 6).map(c => { const s = climaDe(c[0]); return { n: c[0], f: c[1], s, g: grados(s) }; });
    let i = 0;
    z.innerHTML = '<div class="mapa-t" id="mt"></div><div class="panel" style="margin-top:12px"><div class="turno" id="mq"></div><div class="desc" id="ma" style="min-height:1.5em"></div><div class="ops"><button class="op" id="mv">👀</button><button class="op" id="mok" style="background:var(--ok);color:#fff">✓ ¡Lo dijo!</button></div></div>';
    $('#mt').innerHTML = C.map((c, j) => '<div class="ciudad" id="ci' + j + '"><div id="ce' + j + '"></div><div class="cn">' + c.f + ' ' + c.n + '</div><div class="gr">' + c.g + ' °C</div></div>').join('');
    C.forEach((c, j) => escena($('#ce' + j), c.s, { mini: true, plim: false }));
    const carga = () => {
      $$('.ciudad').forEach((e, j) => { e.classList.toggle('activa', j === i); e.classList.toggle('hecha', j < i); }); const c = C[i], tu = i % 2 === 0;
      $('#mq').innerHTML = tu ? '👨‍🏫 → 🧒 ¿Qué tiempo hace en <b>' + c.n + '</b>?' : '🧒 → 👨‍🏫 Pregunta tú: <b>¿Qué tiempo hace en ' + c.n + '?</b>'; $('#ma').innerHTML = '';
      if (tu) habla('¿Qué tiempo hace en ' + c.n + '?');
    };
    $('#mv').onclick = () => { const c = C[i]; if (c) { $('#ma').innerHTML = 'En ' + c.n + ' ' + htmlClima(c.s).replace(/^<span class="v-chip v-(\w+)">(\w+)/, (m, k, w) => '<span class="v-chip v-' + k + '">' + w.toLowerCase()) + ' ' + vChip('hace', 'Hace') + ' ' + gradosTxt(c.g) + '.'; } };
    $('#mok').onclick = () => { if (i >= 6) return; $('#mv').onclick(); sOk(); i++; prog(i); if (i < 6) TIMERS.push(setTimeout(carga, 1800)); else { G.mapa = C; TIMERS.push(setTimeout(() => cerrar('¡Seis ciudades!'), 1800)); } };
    carga();
  } },

/* ─── 8 · ¿VERDAD O MENTIRA? ─── */
{ id: 'records', e: '🏆', t: 'Récords del tiempo', d: '¿Verdad o mentira?', min: 6, c: '#FFC9A8', n: 8,
  bo: 'Plim ha leído cosas sobre el tiempo de verdad. ¿Verdad o mentira?', boEn: 'Plim has read real facts about the weather. True or false?', orden: '¿Verdad o mentira?',
  en: 'Real facts about the weather in Latin America and Spain. Guess: true or false?',
  nota: '<b>Objetivo:</b> aprender algo de verdad sobre el clima de Latinoamérica y España, y leer frases del tiempo nuevas (<i>casi nunca, mucho, en julio</i>).<span class="guion">"¿Tú qué crees? ¿Verdad o mentira? ¿Por qué?"</span>Después de cada respuesta, que lea en voz alta la frase de abajo. El del Catatumbo (Venezuela) da para hablar: <q>¿Has visto una tormenta muy grande?</q>',
  init(z) {
    const D = baraja([
      [true, 'En el lago de Maracaibo (Venezuela) hay más relámpagos que en ningún otro lugar del mundo.', 'tormenta', '¡Verdad! Es el «relámpago del Catatumbo»: casi todas las noches hay tormenta.', 'True! The Catatumbo lightning: storms almost every night.'],
      [true, 'En el desierto de Atacama (Chile) casi nunca llueve.', 'calor', '¡Verdad! Es uno de los lugares más secos del mundo.', 'True! It is one of the driest places on Earth.'],
      [false, 'En Caracas nieva en diciembre.', 'sol', '¡Mentira! En Caracas no nieva: en diciembre hace fresco y hace sol.', 'False! It never snows in Caracas.'],
      [true, 'En Buenos Aires, en julio, hace frío.', 'frio', '¡Verdad! En el sur del mundo, julio es invierno.', 'True! In the southern hemisphere, July is winter.'],
      [false, 'En Bogotá hace mucho calor todo el año.', 'llueve', '¡Mentira! Bogotá está muy alta, en las montañas: hace fresco y llueve mucho.', 'False! Bogotá is high in the mountains: it is cool and rainy.'],
      [true, 'En Ushuaia (Argentina) nieva en invierno.', 'nieva', '¡Verdad! Es una de las ciudades más al sur del mundo.', "True! It's one of the southernmost cities in the world."],
      [true, 'En la Patagonia hace mucho viento.', 'viento', '¡Verdad! El viento de la Patagonia es famoso.', 'True! Patagonian wind is famous.'],
      [false, 'En Madrid, en agosto, hace frío.', 'calor', '¡Mentira! En agosto en Madrid hace mucho calor.', 'False! Madrid is very hot in August.'],
      [true, 'En Ciudad de México llueve mucho en verano.', 'llueve', '¡Verdad! De junio a septiembre llueve casi todas las tardes.', 'True! From June to September it rains most afternoons.'],
      [true, 'En diciembre, en Argentina, es verano.', 'sol', '¡Verdad! Allí celebran Navidad en la playa, con calor.', 'True! They celebrate Christmas at the beach.'],
      [false, 'En Cartagena (Colombia) hace frío todo el año.', 'calor', '¡Mentira! En Cartagena hace calor todo el año: está en el Caribe.', 'False! Cartagena is hot all year: it is on the Caribbean.']]).slice(0, 8);
    let i = 0, ok = 0, bloq;
    z.innerHTML = '<div class="verdad"><div id="rx"></div><div class="panel"><div class="frase" id="rf" style="font-size:clamp(20px,2.8vw,28px)"></div><div class="ops"><button class="op" id="rsi" style="background:var(--ok);color:#fff">✅ Verdad</button><button class="op" id="rno" style="background:var(--mal);color:#fff">❌ Mentira</button></div><div id="rd"></div><div class="msg" id="rk" style="font-size:1rem;color:#7B76A8"></div></div></div>';
    const re = escena($('#rx'), CLI0, { plim: false });
    const ronda = () => { bloq = false; const d = D[i]; re.set(CLI0); $('#rx .escena').style.filter = 'grayscale(1) blur(2px)'; $('#rf').textContent = d[1]; $('#rd').innerHTML = ''; habla(d[1]); };
    const resp = v => {
      if (bloq) return; bloq = true; const d = D[i]; re.set(stWX(d[2])); $('#rx .escena').style.filter = '';   /* la escena enseña siempre lo que pasa de verdad */
      if (v === d[0]) { ok++; sOk(); } else sMal();
      $('#rd').innerHTML = '<div class="dato">' + (v === d[0] ? '🎯 ' : '🙈 ') + d[3] + '<span class="en">' + d[4] + '</span></div>'; habla(d[3]);
      i++; prog(i); $('#rk').textContent = 'aciertos: ' + ok + ' / ' + i;
      if (i < 8) TIMERS.push(setTimeout(ronda, 4200)); else TIMERS.push(setTimeout(() => cerrar(ok + ' de 8'), 3500));
    };
    $('#rsi').onclick = () => resp(true); $('#rno').onclick = () => resp(false);
    ronda();
  } },

/* ─── 9 · PLIM CON FRÍO, PLIM CON CALOR ─── */
{ id: 'plimtiempo', e: '👾', t: 'Plim con frío, Plim con calor', d: 'El tiempo y cómo es Plim', min: 5, c: '#C8F2EC', n: 5,
  bo: '¡Cuando cambia el tiempo, yo cambio de color!', boEn: 'When the weather changes, I change colour!', orden: 'El tiempo + cómo es Plim',
  en: 'Say the weather AND describe Plim: "Hace frío. Plim tiene la nariz azul y las orejas grandes."',
  nota: '<b>Objetivo:</b> la <b>reaparición forzada</b> de las clases de Plim: una frase del tiempo y otra de cómo es Plim, con los colores y la concordancia (clase 2) y los tamaños (clase 1).<span class="guion">"¿Qué tiempo hace? ¿Y cómo es Plim hoy?"</span><b>Cuenta como ✓:</b> el tiempo + dos rasgos de Plim con la terminación bien. 👀 enseña el modelo.',
  init(z) {
    let r = 0;
    z.innerHTML = '<div class="lab"><div id="px"></div><div class="panel"><div class="stage" style="max-width:260px;margin:0 auto"><div class="plim-box" id="pp"></div></div><div class="frase" id="pt" style="font-size:clamp(18px,2.6vw,26px);min-height:3em">🤔</div><div class="ops"><button class="op" id="pv">👀</button><button class="op" id="pok" style="background:var(--ok);color:#fff">✓ ¡Lo dijo!</button></div></div></div>';
    const pe = escena($('#px'), CLI0, { plim: false }); const pl = nuevoPlim($('#pp'), { estatico: true });
    const ronda = () => {
      const k = azar(['frio', 'calor', 'llueve', 'nieva', 'viento', 'sol']); pe.set(stWX(k)); pl.reset(); pl.sinColor();
      const cols = k === 'frio' || k === 'nieva' ? ['azul', 'blanco'] : k === 'calor' || k === 'sol' ? ['rojo', 'naranja', 'amarillo'] : ['verde', 'azul', 'negro', 'rosa'];
      const ks = baraja(ORDEN).slice(0, 2); const c = {}; ks.forEach(p => c[p] = azar(cols)); ks.forEach(p => pl.pinta(p, c[p], true));
      const t = azar(ORDEN.filter(p => !ks.includes(p))); const a = azar(ADJ_DE[P[t].tipo]); pl.set(t, a, true);
      $('#pt').dataset.m = htmlWX(k) + '. Plim ' + tieneChip('tiene') + ' ' + ks.map(p => fraseCol(p, c[p])).join(', ') + ' y ' + palabra(t) + ' ' + marcaTam(t, a) + '.';
      $('#pt').innerHTML = '¿Qué tiempo hace? ¿Cómo es Plim?';
    };
    $('#pv').onclick = () => $('#pt').innerHTML = $('#pt').dataset.m;
    $('#pok').onclick = () => { if (r >= 5) return; $('#pt').innerHTML = $('#pt').dataset.m; sOk(); elogio(); r++; prog(r); if (r < 5) TIMERS.push(setTimeout(ronda, 2000)); else TIMERS.push(setTimeout(() => cerrar('¡Plim de todos los colores!'), 1600)); };
    ronda();
  } },

/* ─── 10 · AQUÍ Y ALLÍ ─── */
{ id: 'aqui', e: '🪟', t: 'Aquí y allí', d: 'El tiempo de verdad: tu ciudad y la del profe', min: 7, c: '#FFD23F', n: 4,
  bo: '¡Mira por la ventana! ¿Qué tiempo hace hoy en tu ciudad?', boEn: "Look out of the window! What's the weather like in your city today?", orden: '',
  en: 'Real weather! Look out of your window and describe it. Then ask your teacher: ¿Qué tiempo hace en…?',
  nota: '<b>Objetivo:</b> el tiempo <b>de verdad</b>. <b>Momento de pie:</b> que vaya a la ventana y lo mire.<b>Pasos:</b> 1) dice el tiempo de su ciudad hoy y tú lo construyes a la izquierda. 2) Él te pregunta <q>¿Qué tiempo hace en Caracas?</q> (o donde estés), tú respondes y <b>él</b> construye el de la derecha. 3) <q>¿Qué tiempo hace en tu ciudad en invierno?</q> 4) <q>¿Qué tiempo te gusta? ¿Por qué?</q> (<i>Me gusta cuando nieva</i>).<b>Criterio:</b> ✓ en cada paso con dos frases.',
  init(z) {
    const PASOS = ['🧍 ¡De pie! Mira por la ventana. ¿Qué tiempo hace hoy en tu ciudad?', '🧒 Pregunta al profe: ¿Qué tiempo hace en tu ciudad?', '❄️ ¿Y en tu ciudad, en invierno? ¿Qué tiempo hace?', '💛 ¿Qué tiempo te gusta? ¿Por qué?'];
    let i = 0; const A = Object.assign({}, CLI0), B = Object.assign({}, CLI0);
    z.innerHTML = '<div class="turno" id="aq"></div><div class="dos-esc"><div><div id="ax"></div><div class="desc" id="ad" style="background:#fff;border-radius:16px;padding:6px 10px;margin-top:6px;font-size:clamp(15px,2vw,19px)"></div><div class="panel" id="ac" style="margin-top:8px"></div></div>' +
      '<div><div id="bx"></div><div class="desc" id="bd" style="background:#fff;border-radius:16px;padding:6px 10px;margin-top:6px;font-size:clamp(15px,2vw,19px)"></div><div class="panel" id="bc" style="margin-top:8px"></div></div></div><div class="ops"><button class="op" id="aok" style="background:var(--ok);color:#fff">✓ ¡Lo dijo!</button></div>';
    const ea = escena($('#ax'), A, { etiqueta: '🏠 Aquí' }), eb = escena($('#bx'), B, { etiqueta: '👨‍🏫 Allí', plim: false });
    mandosClima($('#ac'), A, s => { ea.set(s); $('#ad').innerHTML = htmlClima(s); }); mandosClima($('#bc'), B, s => { eb.set(s); $('#bd').innerHTML = htmlClima(s); });
    $('#ad').innerHTML = htmlClima(A); $('#bd').innerHTML = htmlClima(B);
    const carga = () => { $('#aq').innerHTML = PASOS[i]; habla(PASOS[i].replace(/^\S+\s/, '')); };
    $('#aok').onclick = () => { if (i >= 4) return; if (i === 0) G.aqui = Object.assign({}, A); i++; prog(i); sOk(); if (i < 4) carga(); else TIMERS.push(setTimeout(() => cerrar('¡Tiempo de verdad!'), 900)); };
    carga();
  } },

/* ─── 11 · LAS CHARADAS ─── */
{ id: 'charadas', e: '🎭', t: 'Las charadas del tiempo', d: '¡De pie! Actúa el tiempo', min: 5, c: '#FF6FB5', n: 6,
  bo: '¡De pie! Actúa el tiempo sin hablar… ¡y el otro adivina!', boEn: 'Stand up! Act out the weather without talking… the other one guesses!', orden: '¡De pie!',
  en: 'Your turn: act out the weather on the card (no words!). Teacher\'s turn: guess what your teacher is acting and say the full sentence.',
  nota: '<b>Objetivo:</b> moverse y decir la frase entera. Turnos alternos.<b>Turno 🧒 actúa él:</b> tú <b>no mires</b> la tarjeta (gira la cabeza); él la ve, la actúa (temblar de frío, abanicarse, abrir un paraguas, taparse los oídos con el trueno…) y tú adivinas con frase entera (a veces mal, para que te corrija).<b>Turno 👨‍🏫 actúas tú:</b> elige un tiempo sin decirlo; él adivina con frase entera.<b>Criterio:</b> ✓ con la frase entera, no solo «¡frío!».',
  init(z) {
    const T = baraja(WXK.slice()); let i = 0, vista = false;
    z.innerHTML = '<div class="carta-p" id="cc"></div><div class="ops"><button class="op" id="cv">🙈 Ver la tarjeta</button><button class="op" id="cok" style="background:var(--ok);color:#fff">✓ ¡Frase entera!</button></div>';
    const carga = () => { vista = false; const yo = i % 2 === 0; $('#cc').className = 'carta-p ' + (yo ? 'yo' : 'pr'); $('#cv').style.display = yo ? '' : 'none';
      $('#cc').innerHTML = yo ? '<div class="quien">🧒 Actúas tú · Profe: ¡no mires!</div><div style="font-size:90px;line-height:1">🎴</div><div class="frase">Toca «Ver la tarjeta»</div>' : '<div class="quien">👨‍🏫 Actúa el profe</div><div style="font-size:90px;line-height:1">🤔</div><div class="frase">¿Qué tiempo hace?</div>'; };
    $('#cv').onclick = () => { if (vista) return; vista = true; const k = T[i % T.length]; $('#cc').innerHTML = '<div class="quien">🧒 ¡Actúa sin hablar!</div><div style="font-size:100px;line-height:1">' + WX[k].e + '</div><div class="frase" style="color:#fff">' + WX[k].txt + '</div>'; sPop(); };
    $('#cok').onclick = () => { if (i >= 6) return; i++; prog(i); sOk(); confeti(10, CONFE); if (i < 6) TIMERS.push(setTimeout(carga, 900)); else TIMERS.push(setTimeout(() => cerrar('¡Grandes actores!'), 900)); };
    carga();
  } },

/* ─── 12 · EL PARTE DEL TIEMPO ─── */
{ id: 'parte', e: '📺', t: 'El hombre o la mujer del tiempo', d: '¡Presenta el tiempo en la tele!', min: 8, c: '#FFB8D9', n: 6,
  bo: '¡Estás en la tele! Presenta el tiempo de cuatro ciudades.', boEn: "You're on TV! Present the weather for four cities.", orden: '',
  en: 'You are the TV weather presenter. Say hello, present 4 cities, say goodbye. The audience meter goes up with every good sentence!',
  nota: '<b>Objetivo: la salida de la clase.</b> Presenta el tiempo de cuatro ciudades con <b>cuatro tiempos distintos</b> y el verbo bien (hace / está / hay / llueve).<b>Sistema extra de esta clase: la audiencia</b> 📈 (solo aquí): sube con cada frase buena.<span class="guion">"¡Tres, dos, uno… en directo!"</span>Guion: <q>¡Buenas tardes! Soy…, y este es el tiempo. En Madrid hace sol… ¡Hasta mañana!</q> Pulsa ✓ en el saludo, en cada ciudad y en la despedida. 🔄 cambia el tiempo de una ciudad si se repite. 💡 enseña el guion.',
  init(z) {
    /* cuatro ciudades con cuatro tiempos distintos (el primero de cada lista de frases) */
    let T; do { const usados = new Set(); T = baraja(CIUDADES).map(c => { const b = CLIMA_C[c[0]].filter(x => !usados.has(x)); if (!b.length) return null; const k = azar(b); usados.add(k); return { n: c[0], f: c[1], s: climaDe(c[0], k), b: k }; }).filter(Boolean).slice(0, 4); } while (T.length < 4);
    let n = 0;
    z.innerHTML = '<div class="tele"><span class="directo">● EN DIRECTO</span><div class="pantalla"><div class="mapa-t" id="tm" style="border:none;box-shadow:none;grid-template-columns:repeat(2,minmax(0,1fr))"></div></div>' +
      '<div class="audiencia">📈 Audiencia <div class="barra"><i id="tb"></i></div><span id="tn">0</span></div></div><div class="desc" id="tg" style="background:#fff;border-radius:16px;padding:8px 12px;margin-top:10px;display:none;font-size:clamp(15px,2vw,19px)"></div>' +
      '<div class="ops"><button class="op" id="tp">💡 Guion</button><button class="op" id="tok" style="background:var(--ok);color:#fff">✓ ¡Frase buena!</button></div>';
    const pinta = () => { $('#tm').innerHTML = T.map((c, j) => '<div class="ciudad' + (n === j + 1 ? ' activa' : '') + '"><div id="te' + j + '"></div><div class="cn">' + c.f + ' ' + c.n + ' <button class="mini-btn" data-j="' + j + '">🔄</button></div></div>').join('');
      T.forEach((c, j) => escena($('#te' + j), c.s, { mini: true, plim: false }));
      $$('#tm [data-j]').forEach(b => b.onclick = () => { const j = +b.dataset.j; T[j].s = climaDe(T[j].n); pinta(); }); };
    const guion = () => '¡Buenas tardes! Soy ' + esc(S.nombre || '…') + ' y este es el tiempo.<br>' + T.map(c => 'En ' + c.n + ': ' + htmlClima(c.s)).join('<br>') + '<br>¡Hasta mañana!';
    $('#tp').onclick = () => { const g = $('#tg'); g.style.display = g.style.display === 'none' ? '' : 'none'; g.innerHTML = guion(); };
    $('#tok').onclick = () => { if (n >= 6) return; n++; prog(n); sOk(); $('#tb').style.width = (n / 6 * 100) + '%'; $('#tn').textContent = (n * 175000).toLocaleString('es'); if (n <= 5) pinta();
      if (n === 1) bo('¡Muy bien! Ahora la primera ciudad.', 'Now the first city!'); else if (n === 5) bo('¡Y para terminar…!', 'And to finish…');
      if (n >= 6) { G.parte = T.map(c => ({ n: c.n, f: c.f, s: c.s })); confeti(40, ['📺', '⭐', '☀️', '🌧️']); TIMERS.push(setTimeout(() => cerrar('¡Un millón de espectadores!'), 1000)); } };
    pinta();
  } }
];

function planHTML() { return '<p><b>Serie Plim</b> · clase suelta (no está en ninguna ruta todavía) · A1 · 9-11 años · <b>75 min</b>. Encaja después de «Te lo describo» 1-4: usa los colores, los tamaños y <i>es / tiene</i>.</p>' +
  '<p><b>Objetivo (can-do):</b> dice qué tiempo hace aquí y en otras ciudades, y pregunta <b>¿Qué tiempo hace en…?</b></p>' +
  '<p><b>Punto de lengua:</b> ' + vChip('hace', 'HACE') + ' sol / calor / frío / viento / buen tiempo · ' + vChip('esta', 'ESTÁ') + ' nublado · ' + vChip('hay', 'HAY') + ' tormenta / niebla / un arcoíris · ' + vChip('solo', 'LLUEVE') + ' ' + vChip('solo', 'NIEVA') + ' solos.</p>' +
  '<p><b>Sale pudiendo:</b> presentar el tiempo de cuatro ciudades con cuatro tiempos distintos, sin «es sol», «hace nublado» ni «hace lluvia» (actividad 12).</p>' +
  '<table><tr><th>Min</th><th>Juego</th><th>Para qué</th></tr>' +
  [['0-6', '1 · La máquina del tiempo', 'Ver y oír los diez tiempos; la regla'], ['6-12', '2 · La ventana cerrada', 'Decirlo solo con el oído'], ['12-18', '3 · Las nubes mensajeras', 'Elegir el verbo, con movimiento'],
   ['18-24', '4 · ¿Cuál va?', 'Los errores típicos (se puede saltar)'], ['24-30', '5 · La maleta de Plim', 'El tiempo y lo que necesitas'], ['30-37', '6 · Tú mandas el tiempo', 'Ganar hablando: él dicta, tú pulsas'],
   ['37-44', '7 · El mapa del tiempo', '¿Qué tiempo hace en…? de ida y vuelta'], ['44-50', '8 · Récords del tiempo', 'Datos reales (se puede saltar)'], ['50-55', '9 · Plim con frío, Plim con calor', 'Reaparición de colores y tamaños'],
   ['55-62', '10 · Aquí y allí', 'Su tiempo de verdad y el tuyo (de pie)'], ['62-67', '11 · Las charadas', 'De pie: actuar y adivinar'], ['67-75', '12 · El parte del tiempo + certificado', '<b>Salida</b>']].map(r => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</table>' +
  '<p>Si la clase es de 60 minutos, salta la 4 y la 8.</p>' +
  '<h3>Lo que NO se corrige hoy</h3><p>«tengo frío / tengo calor» (de la persona, no del tiempo): si sale, dile que está bien, que es otra cosa, y sigue. Tampoco los números de los grados: son un extra.</p>' +
  '<h3>Sonido</h3><p>La actividad 2 necesita el sonido encendido y que lo oiga bien: en Preply, comparte la pestaña <b>con el audio</b>. Si no se oye, imita tú el sonido (¡también vale!).</p>' +
  '<h3>Sistemas</h3><p>Estrellas (12) y certificado. Sistema extra: <b>la audiencia</b> 📈, solo en la 12. Todo lo jugable sale al azar (ciudades, postales, tiempos, datos).</p>' +
  '<h3>Deber</h3><p>Un diario del tiempo: tres días mirando por la ventana y escribiendo dos frases cada día, y una foto del cielo para enseñarla en la próxima clase.</p>'; }
function pintaCert() {
  const par = (G.parte || []).map(c => '<div class="ciudad"><div class="ce-c"></div><div class="cn">' + c.f + ' ' + esc(c.n) + '</div><div style="font-size:.85rem;text-align:left">' + htmlClima(c.s) + '</div></div>').join('');
  $('#cert-caja').innerHTML = '<div class="t">Serie Plim · ¿Qué tiempo hace? · A1</div><h2>Certificado de ' + (S.nombre ? 'presentador/a' : 'presentador/a') + ' del tiempo</h2><div>Este certificado es para</div><div class="nom">' + esc(S.nombre || '________') + '</div>' +
    '<div style="font-size:1.12rem;max-width:62ch;margin:0 auto">que ya dice qué tiempo hace aquí y en cualquier ciudad, y pregunta <i>¿Qué tiempo hace en…?</i></div>' +
    '<div class="lista"><span style="background:#E0F2FE">' + vChip('hace', 'hace') + ' sol, calor, frío, viento</span><span style="background:#F1F5F9">' + vChip('esta', 'está') + ' nublado</span><span style="background:#DCFCE7">' + vChip('hay', 'hay') + ' tormenta, niebla, un arcoíris</span><span style="background:#EDE4FF">' + vChip('solo', 'llueve') + ' ' + vChip('solo', 'nieva') + '</span></div>' +
    (par ? '<div style="font-family:Fredoka;font-size:1.2rem;margin-top:8px">📺 Su parte del tiempo</div><div class="parte">' + par + '</div>' : '') +
    '<div style="font-family:Fredoka;font-size:1.3rem">⭐ ' + S.est + ' / ' + N() + ' estrellas</div>' +
    '<div class="deber"><b>📝 Deber para la próxima clase: mi diario del tiempo</b><br>Tres días, mira por la ventana y escribe <b>dos frases</b> cada día: <i>Lunes: hace sol y hace calor. Martes: está nublado y llueve…</i><br>Haz una foto del cielo el día más raro y enséñamela en la próxima clase.</div>' +
    '<div class="noimp" style="margin-top:16px"><button class="big" onclick="window.print()">Imprimir 🖨️</button></div>';
  $$('#cert-caja .ce-c').forEach((e, j) => escena(e, G.parte[j].s, { mini: true, plim: false }));
}
/* portada: el tiempo cambia solo */
(function () { const pe = escena($('#inicio-escena'), CLI0); let j = 0; const orden = ['sol', 'nublado', 'llueve', 'tormenta', 'arco', 'nieva', 'viento', 'niebla', 'calor'];
  const iv = setInterval(() => { if (!$('#p-inicio').classList.contains('on')) { clearInterval(iv); return; } pe.set(stWX(orden[j++ % orden.length])); }, 2600); })();
