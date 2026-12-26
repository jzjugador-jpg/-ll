
/* ════════════════════════════════════════════════════════════════
   CLASE 4 · ¿QUIÉN ES?  (integración 1-3, nada nuevo)
   ════════════════════════════════════════════════════════════════ */
const MENU_HOLA = '¡Doce sospechosos y un misterio! ¿Quién es quién? 🕵️';
const G = { tu: 0, profe: 0 };   // el marcador (sistema extra de esta clase)

/* ── el tablero: 12 personas distintas en los 9 rasgos, fijo durante toda la clase ── */
const TABLERO = (function () {
  const ks = Object.keys(RASGOS);
  for (let intento = 0; intento < 400; intento++) {
    const t = []; for (let i = 0; i < 12; i++) t.push(personaAzar(i % 2 ? 'f' : 'm', t.map(x => x.nom)));
    const firmas = new Set(t.map(p => ks.map(k => RASGOS[k].si(p) ? 1 : 0).join('')));
    if (firmas.size < 12) continue;
    const ok = ks.every(k => { const n = t.filter(p => RASGOS[k].si(p)).length; return k === 'barba' || k === 'rubio' || k === 'ojosAz' ? n >= 2 && n <= 7 : n >= 3 && n <= 9; });
    if (ok || intento > 350) return t;
  }
})();
const PREG = [['chico', '¿Es un chico?', P => P.g === 'm', P => P.g === 'm' ? 'Es un chico' : 'Es una chica']]
  .concat(Object.keys(RASGOS).map(k => [k, k === 'alto' ? '¿Es alto o alta?' : RASGOS[k].q, RASGOS[k].si, P => RASGOS[k].t(P, RASGOS[k].si(P))]));
const respuesta = (P, q) => (q[2](P) ? 'Sí. ' : 'No. ') + q[3](P) + '.';

/* tablero de tarjetas que se tumban */
function tablero(cont, alTocar) {
  cont.innerHTML = '<div class="pcards seis tab12">' + TABLERO.map((p, i) => '<button class="pcard" data-i="' + i + '">' + personaSVG(p) + '<div class="nomc">' + p.nom + '</div></button>').join('') + '</div>';
  $$('.pcard', cont).forEach(b => b.onclick = () => alTocar(+b.dataset.i, b));
  return { quedan: () => $$('.pcard:not(.tumbada)', cont).length, tumba: (b, on) => { b.classList.toggle('tumbada', on); tono(on ? 300 : 500, on ? 160 : 700, .15, 'triangle', .12); } };
}
const marcador = () => '<div class="marcador"><span>🧒 Tú <b id="m-tu">' + G.tu + '</b></span><span>👨‍🏫 Profe <b id="m-pr">' + G.profe + '</b></span></div>';
const punto = q => { G[q]++; $$('#m-tu').forEach(e => e.textContent = G.tu); $$('#m-pr').forEach(e => e.textContent = G.profe); };

/* frase de un rasgo para las diferencias */
const TRZ = {
  alt: ['📏', P => 'es ' + fa(P, P.alt, P.alt.slice(0, -1) + 'a')], fuerte: ['💪', P => P.fuerte ? 'es fuerte' : 'no es fuerte'], edad: ['🎂', P => 'es ' + P.edad],
  largo: ['💇', P => 'tiene el pelo ' + P.largo], tipo: ['〰️', P => 'tiene el pelo ' + P.tipo], pc: ['🎨', P => 'tiene el pelo ' + colDe(P.pc).f[0]],
  oc: ['👀', P => 'tiene los ojos ' + colDe(P.oc).f[2]], gafas: ['👓', P => P.gafas ? 'tiene gafas' : 'no tiene gafas'], barba: ['🧔', P => P.barba ? 'tiene barba' : 'no tiene barba']
};
function cambiaRasgo(P, k) {
  const otro = (arr, v) => azar(arr.filter(x => x !== v));
  if (k === 'alt') P.alt = P.alt === 'alto' ? 'bajo' : 'alto'; else if (k === 'edad') P.edad = P.edad === 'joven' ? 'mayor' : 'joven';
  else if (k === 'largo') P.largo = P.largo === 'largo' ? 'corto' : 'largo'; else if (k === 'tipo') P.tipo = P.tipo === 'liso' ? 'rizado' : 'liso';
  else if (k === 'pc') P.pc = otro(PELO_C, P.pc); else if (k === 'oc') P.oc = otro(OJOS_C, P.oc); else P[k] = !P[k];
}
const rasgosPosibles = P => Object.keys(TRZ).filter(k => k !== 'barba' || P.g === 'm');

const ACTS = [
/* ─── 1 · REPASO RELÁMPAGO ─── */
{ id: 'repaso', e: '⚡', t: 'Repaso relámpago', d: 'Clases 1, 2 y 3 en diez frases', min: 5, c: '#FFE08A', n: 10,
  bo: '¿Te acuerdas de todo? ¡Elige la frase buena!', boEn: 'Do you remember everything? Pick the right sentence!', orden: '¿Cuál es la frase buena?',
  en: 'Pick the correct sentence. Check the verb (es / tiene) and the ending (-o / -a / -os / -as).',
  nota: '<b>Objetivo:</b> calentar con las tres clases a la vez: tamaños (1), colores con concordancia (2), es / tiene (3). Las trampas son siempre la terminación equivocada o el verbo equivocado.<span class="guion">"Lee las tres en voz alta. ¿Cuál es la buena? ¿Por qué la otra no?"</span><b>Criterio:</b> que diga <b>por qué</b> la trampa está mal (en inglés si hace falta). Si falla 3 o más, en la 3 usa las pistas más lentas.',
  init(z) {
    let i = 0, ok = 0, bloq, pl = null;
    z.innerHTML = '<div class="duo"><div id="rv"></div><div class="panel"><div class="ops" id="ro" style="flex-direction:column;align-items:stretch"></div><div class="msg" id="rm"></div></div></div>';
    const plimItem = () => {
      $('#rv').innerHTML = '<div class="stage"><div class="plim-box" id="rvp"></div></div>'; pl = nuevoPlim($('#rvp'), { estatico: true });
      const k = azar(ORDEN);
      if (Math.random() < .55) {
        const c = azar(COLS.filter(c => cambia(c) && c !== 'blanco')); pl.pinta(k, c, true); const bien = cForma(k, c);
        return { bien: 'Plim tiene ' + P[k].t + ' ' + bien + '.', malas: ['Plim tiene ' + P[k].t + ' ' + azar(colDe(c).f.filter(f => f !== bien)) + '.', 'Plim es ' + P[k].t + ' ' + bien + '.'] };
      }
      const a = azar(ADJ_DE[P[k].tipo]); pl.set(k, a, true); const bien = forma(k, a);
      return { bien: 'Plim tiene ' + P[k].t + ' ' + bien + '.', malas: ['Plim tiene ' + P[k].t + ' ' + azar(ADJ[a].filter(f => f !== bien)) + '.', 'Plim es ' + P[k].t + ' ' + bien + '.'] };
    };
    const persItem = () => {
      const p = azar(TABLERO); $('#rv').innerHTML = '<div class="retrato" style="max-width:240px">' + personaSVG(p, { nombre: true }) + '</div>'; const f = azar(describe(p).filter(x => x.rasgo !== 'pelo'));
      const malas = [f.k === 'es' ? f.txt.replace('Es ', 'Tiene ') : f.txt.replace('Tiene ', 'Es ')];
      if (f.rasgo === 'alt') malas.push('Es ' + fa(p, p.alt.slice(0, -1) + 'a', p.alt) + '.');
      else if (f.rasgo === 'ojos') malas.push('Tiene los ojos ' + azar(colDe(p.oc).f.filter(x => x !== colDe(p.oc).f[2])) + '.');
      else malas.push(f.k === 'es' ? 'Es ' + (p.edad === 'joven' ? 'mayor' : 'joven') + '.' : 'No ' + f.txt.charAt(0).toLowerCase() + f.txt.slice(1));
      return { bien: p.nom + ': ' + f.txt, malas: malas.map(m => p.nom + ': ' + m) };
    };
    const ronda = () => {
      bloq = false; const it = i % 2 ? persItem() : plimItem(); const ops = baraja([it.bien].concat(Array.from(new Set(it.malas)).filter(m => m !== it.bien)));
      $('#rm').textContent = ''; $('#ro').innerHTML = ops.map(o => '<button class="op" style="text-align:left">' + esc(o) + '</button>').join('');
      $$('#ro .op').forEach(b => b.onclick = () => {
        if (bloq) return; bloq = true;
        if (b.textContent === it.bien) { ok++; sOk(); b.style.background = 'var(--ok)'; b.style.color = '#fff'; } else { sMal(); b.style.background = 'var(--mal)'; b.style.color = '#fff'; $$('#ro .op').forEach(x => { if (x.textContent === it.bien) x.style.outline = '5px solid var(--ok)'; }); }
        habla(it.bien); i++; prog(i); $('#rm').textContent = '✔ ' + ok + ' / ' + i;
        if (i < 10) TIMERS.push(setTimeout(ronda, 1900)); else TIMERS.push(setTimeout(() => cerrar(ok + ' de 10'), 1500));
      });
    };
    ronda();
  } },

/* ─── 2 · LOS DOCE SOSPECHOSOS ─── */
{ id: 'sospechosos', e: '🕵️', t: 'Los doce sospechosos', d: 'Conoce el tablero', min: 5, c: '#C8B6FF', n: 6,
  bo: 'Alguien se ha llevado mi nave. ¡Hay doce sospechosos!', boEn: 'Someone took my spaceship. There are twelve suspects!', orden: 'Toca a seis y descríbelos',
  en: 'Tap a suspect, listen, and then describe them yourself.',
  nota: '<b>Objetivo:</b> conocer el tablero que se usa en toda la clase (es el mismo en las actividades 3, 7 y 8).<span class="guion">"¿Quién es este? Es Pablo. ¿Cómo es Pablo? Ahora tú."</span>Primero lo dice Plim; a partir del tercero, <b>pulsa 🔇 en la cabecera</b> y que lo describa él antes de oír a Plim.<b>Criterio:</b> tres frases por persona.',
  init(z) {
    const vistos = new Set();
    z.innerHTML = '<div id="st"></div><div class="panel" style="margin-top:12px"><div class="desc" id="sd" style="min-height:2.6em"><span style="color:#7B76A8">👆 Toca a un sospechoso</span></div></div>';
    const tb = tablero($('#st'), (i, b) => {
      const p = TABLERO[i]; sPop(); $$('#st .pcard').forEach(x => x.classList.remove('secreto')); b.classList.add('secreto');
      $('#sd').innerHTML = '<b>' + p.nom + '</b>: ' + htmlP(p); habla(p.nom + '. ' + textoP(p)); vistos.add(i); prog(vistos.size);
      if (vistos.size === 6) TIMERS.push(setTimeout(() => cerrar('¡Ya conoces a los sospechosos!'), 4500));
    });
  } },

/* ─── 3 · EL SECRETO DE PLIM ─── */
{ id: 'secreto', e: '🤫', t: 'El secreto de Plim', d: 'Pregunta y tumba tarjetas', min: 8, c: '#BFE6FF', n: 3,
  bo: 'Yo sé quién se llevó mi nave. ¡Pregúntame!', boEn: 'I know who took my spaceship. Ask me!', orden: 'Pregunta, escucha, tumba',
  en: 'Say the question out loud, then tap it. Plim answers. Tap cards to knock them down. When you know, press 🎯.',
  nota: '<b>Objetivo:</b> preguntar (sí / no) y entender la respuesta completa de Plim. <b>Primero dice la pregunta en voz alta</b>, después la toca.<span class="guion">"¿Qué preguntas? ¿Tiene gafas? Dilo tú… ahora tócalo."</span>Plim contesta con frase entera (<q>No. Es baja.</q>): pídele que la repita y que tumbe las tarjetas que ya no valen (tocar una tarjeta la tumba o la levanta).<b>Criterio:</b> que no pregunte nada inútil (si todas tienen gafas, no sirve). En 6 preguntas o menos es un ⭐ de oro.',
  init(z) {
    let r = 0, sec, nq, apuntar = false;
    z.innerHTML = '<div id="sx"></div><div class="panel" style="margin-top:12px"><div class="ops" id="sq" style="justify-content:center"></div><div class="frase" id="sa" style="min-height:1.5em"></div><div class="msg" id="sn"></div><div class="ops"><button class="op" id="sg" style="background:var(--sol)">🎯 ¡Ya lo sé!</button></div></div>';
    $('#sq').innerHTML = PREG.map((q, i) => '<button class="mq-op" data-q="' + i + '">' + q[1] + '</button>').join('');
    let tb;
    const ronda = () => {
      sec = azar(TABLERO); nq = 0; apuntar = false; $('#sa').textContent = '🤔'; $('#sn').textContent = '';
      tb = tablero($('#sx'), (i, b) => {
        if (!apuntar) { tb.tumba(b, !b.classList.contains('tumbada')); return; }
        apuntar = false; $('#sg').classList.remove('on');
        if (TABLERO[i] === sec) { b.classList.add('bien'); sOk(); confeti(24); bo('¡Sí! ¡Es ' + sec.nom + '! ' + (nq <= 6 ? '¡Con solo ' + nq + ' preguntas!' : ''), "Yes! That's right!"); r++; prog(r);
          if (r < 3) TIMERS.push(setTimeout(ronda, 2800)); else TIMERS.push(setTimeout(() => cerrar('¡Tres secretos!'), 2200)); }
        else { b.classList.add('malo'); sMal(); bo('No es ' + TABLERO[i].nom + '. ¡Sigue preguntando!', 'Keep asking!'); setTimeout(() => b.classList.remove('malo'), 450); tb.tumba(b, true); }
      });
    };
    $$('#sq .mq-op').forEach(b => b.onclick = () => { const q = PREG[+b.dataset.q]; nq++; const a = respuesta(sec, q); $('#sa').textContent = a; $('#sn').textContent = '❓ ' + nq + ' preguntas'; habla(a); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 700); });
    $('#sg').onclick = () => { apuntar = true; $('#sg').classList.add('on'); bo('¿Quién es? ¡Toca la tarjeta!', 'Who is it? Tap the card!'); };
    window._sec = () => TABLERO.indexOf(sec);
    ronda();
  } },

/* ─── 4 · LA RUEDA DE RECONOCIMIENTO ─── */
{ id: 'rueda', e: '🚔', t: 'La rueda de reconocimiento', d: 'Mira, recuerda, describe', min: 6, c: '#9BE7C4', n: 4,
  bo: '¡Mira bien al ladrón! Solo tienes cinco segundos.', boEn: 'Look carefully at the thief! You only have five seconds.', orden: 'Mira · recuerda · encuentra',
  en: 'Look at the thief for 5 seconds. Then describe them from memory, and find them in the line-up.',
  nota: '<b>Objetivo:</b> describir de memoria (más difícil que mirando). Los otros cuatro de la rueda se parecen mucho: cada uno cambia en <b>un solo rasgo</b>.<span class="guion">"¿Cómo era? ¿Era alto? ¿Tenía gafas?"</span>Tú puedes usar «era / tenía» sin explicarlo; él responde en presente y vale.<b>Momento de pie:</b> antes de la rueda, que se levante y <b>se ponga como el ladrón</b>: de puntillas si es alto, agachado si es bajo, con bastón si es mayor, músculos si es fuerte, gafas con los dedos.<b>Criterio:</b> pulsa ✓ cuando haya dicho tres rasgos. Solo entonces sale la rueda.',
  init(z) {
    let r = 0, lad, fila, bloq;
    z.innerHTML = '<div id="ru"></div>';
    const ronda = () => {
      bloq = false; lad = personaAzar(); lad.nom = '???';
      $('#ru').innerHTML = '<div class="retrato" style="max-width:230px;position:relative">' + personaSVG(lad) + '<div class="cuenta-atras" id="ca">5</div></div>';
      let t = 5; const iv = setInterval(() => { t--; const c = $('#ca'); if (c) c.textContent = t; sTic(); if (t <= 0) { clearInterval(iv); oculta(); } }, 1000); TIMERS.push(iv);
      window._lad = () => { clearInterval(iv); oculta(); };
    };
    const oculta = () => {
      if (!$('#ca')) return;
      $('#ru').innerHTML = '<div class="panel"><div style="font-size:110px;line-height:1">🕶️</div><div class="frase">¿Cómo era el ladrón?</div><div class="msg" style="color:#7B76A8">🧍 ¡De pie! Ponte como el ladrón.</div><div class="ops"><button class="op" id="rk" style="background:var(--ok);color:#fff">✓ Dijo tres rasgos</button></div></div>';
      habla('¿Cómo era el ladrón?'); $('#rk').onclick = linea;
    };
    const linea = () => {
      const ks = baraja(rasgosPosibles(lad)).slice(0, 4);
      fila = baraja([lad].concat(ks.map(k => { const q = Object.assign({}, lad); cambiaRasgo(q, k); return q; })));
      $('#ru').innerHTML = '<div class="rueda-fila">' + fila.map((p, i) => '<button class="pcard" data-i="' + i + '"><div class="altura"></div>' + personaSVG(p) + '<div class="nomc">' + (i + 1) + '</div></button>').join('') + '</div><div class="msg" id="rmsg" style="text-align:center"></div>';
      window._ladI = fila.indexOf(lad);
      $$('#ru .pcard').forEach(b => b.onclick = () => {
        if (bloq) return; const p = fila[+b.dataset.i];
        if (p === lad) { bloq = true; b.classList.add('bien'); sOk(); confeti(20, ['🚔', '⭐']); $('#rmsg').textContent = '¡Es el número ' + (+b.dataset.i + 1) + '! ' + textoP(lad).split('.').slice(0, 2).join('.') + '.'; r++; prog(r);
          if (r < 4) TIMERS.push(setTimeout(ronda, 2600)); else TIMERS.push(setTimeout(() => cerrar('¡Ladrones atrapados!'), 2000)); }
        else { b.classList.add('malo'); sMal(); const k = Object.keys(TRZ).find(k => p[k] !== lad[k]); $('#rmsg').textContent = '¡No! El ladrón ' + TRZ[k][1](lad) + '.'; habla($('#rmsg').textContent); setTimeout(() => b.classList.remove('malo'), 450); }
      });
    };
    ronda();
  } },

/* ─── 5 · LAS DIFERENCIAS ─── */
{ id: 'diferencias', e: '👯', t: 'Las gemelas y los gemelos', d: 'Encuentra tres diferencias', min: 6, c: '#FFB8D9', n: 4,
  bo: '¡Son gemelos! Pero hay tres diferencias. ¿Cuáles?', boEn: 'They are twins! But there are three differences. Which?', orden: 'Tres diferencias',
  en: 'Find three differences. Tap the right button and say the sentence: "Number 1 has glasses, number 2 doesn\'t."',
  nota: '<b>Objetivo:</b> comparar diciendo las dos frases: <q>El uno tiene gafas; el dos no tiene gafas.</q> Prepara la clase de comparar más adelante.<span class="guion">"¿Qué es diferente? Dímelo con dos frases."</span><b>Criterio:</b> toca el botón él, pero la estrella es la frase. Si solo señala, pregunta <q>¿Y cómo lo dices?</q>',
  init(z) {
    let r = 0, A, B, difs, hallados;
    z.innerHTML = '<div class="gemelos"><div class="retrato"><div id="ga"></div><div class="nomc" style="text-align:center;font-family:Fredoka">1</div></div><div class="retrato"><div id="gb"></div><div class="nomc" style="text-align:center;font-family:Fredoka">2</div></div></div>' +
      '<div class="panel" style="margin-top:12px"><div class="ops" id="gk" style="justify-content:center"></div><div class="difs" id="gd"></div></div>';
    const ronda = () => {
      A = personaAzar(); B = Object.assign({}, A); difs = baraja(rasgosPosibles(A)).slice(0, 3); difs.forEach(k => cambiaRasgo(B, k)); hallados = new Set();
      $('#ga').innerHTML = personaSVG(A); $('#gb').innerHTML = personaSVG(B); $('#gd').innerHTML = '';
      $('#gk').innerHTML = Object.keys(TRZ).map(k => '<button class="mq-op" data-k="' + k + '">' + TRZ[k][0] + ' ' + { alt: 'altura', fuerte: 'fuerte', edad: 'edad', largo: 'largo / corto', tipo: 'liso / rizado', pc: 'color del pelo', oc: 'ojos', gafas: 'gafas', barba: 'barba' }[k] + '</button>').join('');
      window._difs = difs;
      $$('#gk .mq-op').forEach(b => b.onclick = () => {
        const k = b.dataset.k; if (hallados.has(k)) return;
        if (!difs.includes(k)) { sMal(); b.style.animation = 'fallo .4s'; setTimeout(() => b.style.animation = '', 450); return; }
        hallados.add(k); b.classList.add('on'); sOk(); const f = 'El uno ' + TRZ[k][1](A) + '; el dos ' + TRZ[k][1](B) + '.';
        $('#gd').insertAdjacentHTML('beforeend', '<div class="d-ok">' + TRZ[k][0] + ' ' + f + '</div>'); habla(f);
        if (hallados.size === 3) { r++; prog(r); elogio(); if (r < 4) TIMERS.push(setTimeout(ronda, 3200)); else TIMERS.push(setTimeout(() => cerrar('¡Ojo de detective!'), 2600)); }
      });
    };
    ronda();
  } },

/* ─── 6 · EL RETRATO ROBOT ─── */
{ id: 'robot', e: '🖼️', t: 'El retrato robot', d: 'Escucha y construye', min: 7, c: '#7ED957', n: 3,
  bo: 'Un testigo vio al ladrón. Escucha y haz el retrato.', boEn: 'A witness saw the thief. Listen and build the portrait.', orden: 'Escucha y construye',
  en: 'Listen to the witness and build the person with the machine. Now YOU press the buttons.',
  nota: '<b>Objetivo:</b> al revés que en la clase 3: ahora <b>él</b> maneja la máquina y escucha. El dibujo se cierra solo cuando es igual que el del testigo.<span class="guion">"Escucha… ¿qué ha dicho? ¿alta o baja?"</span>🔊 repite; 📝 enseña el texto (úsalo solo si se atasca dos veces).<b>Criterio:</b> que diga cada rasgo en voz alta al pulsarlo.',
  init(z) {
    let r = 0, meta, P2, hecho;
    z.innerHTML = '<div class="lab"><div><div class="retrato" id="xr" style="max-width:220px"></div><div class="ops"><button class="op" id="xo">🔊 Testigo</button><button class="op" id="xt">📝</button></div><div class="msg" id="xm" style="font-size:1.05rem"></div></div><div class="panel" id="xc"></div></div>';
    const ronda = () => {
      hecho = false; meta = personaAzar(); P2 = { nom: '?', g: meta.g, alt: 'alto', fuerte: false, edad: 'joven', largo: 'corto', tipo: 'liso', pc: 'negro', oc: 'marrón', gafas: false, barba: false, piel: meta.piel, ropa: meta.ropa };
      window._meta = meta; $('#xm').textContent = ''; maquinaPersona($('#xc'), P2, pinta); pinta(); TIMERS.push(setTimeout(() => habla(textoP(meta)), 500));
    };
    const pinta = () => {
      $('#xr').innerHTML = personaSVG(P2);
      if (!hecho && mismaPersona(P2, meta)) { hecho = true; r++; prog(r); sOk(); confeti(20); bo('¡Es igual! ¡Gran retrato!', 'Perfect portrait!'); if (r < 3) TIMERS.push(setTimeout(ronda, 2400)); else TIMERS.push(setTimeout(() => cerrar('¡Tres retratos!'), 1800)); }
    };
    $('#xo').onclick = () => habla(textoP(meta)); $('#xt').onclick = () => $('#xm').innerHTML = htmlP(meta);
    ronda();
  } },

/* ─── 7 · EL DUELO ─── */
{ id: 'duelo', e: '⚔️', t: 'El duelo', d: 'Tú contra el profe', min: 9, c: '#FF9F1C', n: 4,
  bo: '¡Duelo! Un turno piensa el profe, otro turno piensas tú.', boEn: 'Duel! One turn your teacher thinks of someone, the next turn you do.', orden: '',
  en: 'Turn A: your teacher thinks of a person; you ask and guess. Turn B: you think of a person; answer with full sentences.',
  nota: '<b>Objetivo: la ida y vuelta.</b> Turnos alternos sobre el mismo tablero. <b>Sistema extra de esta clase: el marcador</b> 🧒 / 👨‍🏫.<b>Turno A (piensa el profe):</b> elige en tu cabeza (o apúntalo en un papel), él pregunta en voz alta, tú respondes con frase entera, él tumba.<b>Turno B (piensa él):</b> tú preguntas, <b>él responde con frase entera</b> (<q>No, no tiene gafas. Tiene el pelo rizado.</q>), tú tumbas.<b>Punto</b> para quien adivina en 5 preguntas o menos; si no, punto para el otro. Pulsa ✓ / ✗.',
  init(z) {
    let t = 0;
    z.innerHTML = marcador() + '<div class="turno" id="dt"></div><div id="dx"></div><div class="ops"><button class="op" id="dsi" style="background:var(--ok);color:#fff">✓ ¡Adivinó!</button><button class="op" id="dno" style="background:var(--mal);color:#fff">✗ No adivinó</button></div>';
    const turno = () => {
      const tuyo = t % 2 === 0;
      $('#dt').innerHTML = tuyo ? '🧒 <b>Tú preguntas.</b> El profe piensa en alguien.' : '👨‍🏫 <b>El profe pregunta.</b> Tú piensas en alguien… ¡no lo digas!';
      bo(tuyo ? '¡Pregunta tú! ¿Es un chico? ¿Tiene gafas?' : '¡Piensa en alguien! Responde con frases enteras.', tuyo ? 'You ask!' : 'Think of someone! Answer with full sentences.');
      const tb = tablero($('#dx'), (i, b) => tb.tumba(b, !b.classList.contains('tumbada')));
    };
    const fin = gana => {
      const tuyo = t % 2 === 0; punto(gana === tuyo ? 'tu' : 'profe'); gana ? sOk() : sMal(); t++; prog(t);
      if (t < 4) { confeti(12); TIMERS.push(setTimeout(turno, 1200)); } else TIMERS.push(setTimeout(() => cerrar(G.tu >= G.profe ? '¡Ganas el duelo!' : '¡Revancha otro día!'), 1000));
    };
    $('#dsi').onclick = () => { if (t < 4) fin(true); }; $('#dno').onclick = () => { if (t < 4) fin(false); };
    turno();
  } },

/* ─── 8 · CINCO PISTAS ─── */
{ id: 'cinco', e: '🖐️', t: 'Cinco pistas', d: 'Describe y el profe adivina', min: 8, c: '#FF6FB5', n: 3,
  bo: 'Elige a alguien en secreto y da cinco pistas.', boEn: 'Choose someone secretly and give five clues.', orden: 'Cinco pistas',
  en: 'Choose a secret person. Give five clues: es + tiene + colour + size. Your teacher guesses.',
  nota: '<b>Objetivo: la salida de la clase.</b> Cinco rasgos seguidos de un personaje (es + tiene + color + tamaño), sin preguntas tuyas.<span class="guion">"Elige a alguien. No me digas quién. Cinco pistas… ¡te escucho!"</span>Pulsa ✓ por cada pista bien dicha (verbo y terminación); tumba tarjetas mientras escuchas. Después de la quinta, adivina.<b>Criterio de salida:</b> al menos una ronda con 5 ✓ sin ayuda. Ronda 3: que elija un personaje de las clases 1-2 (Plim o su monstruo) en lugar del tablero.',
  init(z) {
    let r = 0, n = 0;
    z.innerHTML = '<div class="manos" id="cm"></div><div id="cx"></div><div class="ops"><button class="op" id="cok" style="background:var(--ok);color:#fff">✓ ¡Pista buena!</button><button class="op" id="cfin" style="display:none;background:var(--sol)">🎯 El profe adivina</button></div>';
    const pinta = () => { $('#cm').innerHTML = [0, 1, 2, 3, 4].map(i => '<span class="' + (i < n ? 'on' : '') + '">' + (i < n ? '⭐' : '☆') + '</span>').join(''); };
    const ronda = () => { n = 0; pinta(); $('#cfin').style.display = 'none'; const tb = tablero($('#cx'), (i, b) => tb.tumba(b, !b.classList.contains('tumbada')));
      if (r === 2) bo('¡Última! Ahora describe a Plim o a tu monstruo de la clase 1.', 'Last one! Describe Plim or your monster from lesson 1.'); };
    $('#cok').onclick = () => { if (n >= 5) return; n++; pinta(); sOk(); if (n === 5) { $('#cfin').style.display = ''; confeti(14); } };
    $('#cfin').onclick = () => { r++; prog(r); G.cinco = (G.cinco || 0) + 1; elogio(); if (r < 3) TIMERS.push(setTimeout(ronda, 1200)); else TIMERS.push(setTimeout(() => cerrar('¡Quince pistas!'), 900)); };
    ronda();
  } },

/* ─── 9 · LOS PRIMOS DISFRAZADOS ─── */
{ id: 'primos', e: '👾', t: 'Plim y sus dobles', d: 'Monstruos: colores y tamaños', min: 6, c: '#C8F2EC', n: 4,
  bo: '¡Cuatro Plims! Escucha: ¿cuál soy yo de verdad?', boEn: 'Four Plims! Listen: which one is the real me?', orden: 'Escucha, toca… y describe a otro',
  en: 'Listen and tap the right Plim. Then describe the Plim with the 👉.',
  nota: '<b>Objetivo:</b> los monstruos del tablero y la <b>reaparición forzada</b> de las clases 1 y 2: los cuatro Plims solo se distinguen por <b>color + tamaño + concordancia</b>.<span class="guion">"Escucha bien… ¿las orejas rojas o rojos?"</span>Después describe él al Plim del 👉 y tú pulsas ✓.<b>Criterio:</b> la concordancia de cada color.',
  init(z) {
    let r = 0, vs, obj, fase;
    z.innerHTML = '<div class="dobles" id="pv"></div><div class="panel" style="margin-top:10px"><div class="frase" id="pt">🔊</div><div class="ops"><button class="op" id="po">🔊</button><button class="op" id="pok" style="display:none;background:var(--ok);color:#fff">✓ ¡Lo describió!</button></div></div>';
    const ronda = () => {
      fase = 1; const ks = baraja(ORDEN).slice(0, 3); const vistos = new Set(); vs = [];
      while (vs.length < 4) { const v = { c0: azar(COLS.filter(c => cambia(c) && c !== 'blanco')), c1: azar(COLS.filter(c => c !== 'blanco')), a2: azar(ADJ_DE[P[ks[2]].tipo]) }; const f = v.c0 + v.c1 + v.a2; if (!vistos.has(f)) { vistos.add(f); vs.push(v); } }
      $('#pv').innerHTML = vs.map((v, i) => '<button class="pcard" data-i="' + i + '"><div id="pd' + i + '"></div><span class="dedo" id="pf' + i + '"></span></button>').join('');
      vs.forEach((v, i) => { const pl = nuevoPlim($('#pd' + i), { estatico: true }); pl.pinta(ks[0], v.c0, true); pl.pinta(ks[1], v.c1, true); pl.set(ks[2], v.a2, true);
        v.txt = 'Tengo ' + textoCol(ks[0], v.c0) + ', ' + textoCol(ks[1], v.c1) + ' y ' + P[ks[2]].t + ' ' + forma(ks[2], v.a2) + '.';
        v.html = fraseCol(ks[0], v.c0) + ', ' + fraseCol(ks[1], v.c1) + ' y ' + palabra(ks[2]) + ' ' + marcaTam(ks[2], v.a2); });
      obj = azar([0, 1, 2, 3]); window._obj = obj; $('#pt').textContent = '🔊 ¿Cuál soy yo?'; $('#pok').style.display = 'none'; TIMERS.push(setTimeout(() => habla(vs[obj].txt), 400));
      $$('#pv .pcard').forEach(b => b.onclick = () => {
        if (fase !== 1) return; const i = +b.dataset.i;
        if (i !== obj) { b.classList.add('malo'); sMal(); setTimeout(() => b.classList.remove('malo'), 450); return; }
        fase = 2; b.classList.add('bien'); sOk(); $('#pt').innerHTML = 'Plim tiene ' + vs[obj].html + '.';
        const otro = azar([0, 1, 2, 3].filter(x => x !== obj)); $('#pf' + otro).textContent = '👉'; window._otro = otro;
        TIMERS.push(setTimeout(() => { bo('¡Sí! Ahora tú: ¿cómo es el Plim del 👉?', 'Now you: describe the Plim with 👉!'); $('#pok').style.display = ''; }, 1400));
      });
    };
    $('#po').onclick = () => { if (vs) habla(vs[obj].txt); };
    $('#pok').onclick = () => { if (fase !== 2) return; fase = 3; r++; prog(r); sOk(); elogio(); if (r < 4) TIMERS.push(setTimeout(ronda, 1400)); else TIMERS.push(setTimeout(() => cerrar('¡Cuatro dobles!'), 1200)); };
    ronda();
  } },

/* ─── 10 · EL FAMOSO MISTERIOSO ─── */
{ id: 'famoso', e: '🌟', t: 'El famoso misterioso', d: 'Tu deber: ¡el profe adivina!', min: 6, c: '#FFC9A8', n: 3,
  bo: '¿Has traído a tus tres famosos? ¡Léelos sin decir el nombre!', boEn: 'Did you bring your three famous people? Read them without the name!', orden: 'Lee tu deber',
  en: 'Read your homework: three sentences about a famous person, without the name. Your teacher guesses.',
  nota: '<b>Objetivo:</b> usar el deber de la clase 3 (tres famosos, tres frases de cada uno). Si no lo trae, que elija ahora un personaje de dibujos o un futbolista y lo describa en el momento.<span class="guion">"Léeme el primero… mmm… ¿Es…?"</span>Pulsa el botón de lo que pasó. Si adivinas, punto para él (¡lo describió bien!). Si no aciertas, que añada una pista más.',
  init(z) {
    let r = 0;
    z.innerHTML = marcador() + '<div class="panel"><div style="font-size:100px;line-height:1" id="fe">🎭</div><div class="frase" id="ft">Famoso número 1</div><input class="nombre-in" id="fn" placeholder="¿Quién era?" style="font-size:1.2rem;margin:8px auto;display:block"><div class="ops"><button class="op" id="fsi" style="background:var(--ok);color:#fff">✓ ¡El profe adivinó!</button><button class="op" id="fpi">➕ Una pista más</button></div></div>';
    $('#fpi').onclick = () => { sPop(); bo('¡Otra pista! ¿Tiene…? ¿Es…?', 'Another clue!'); };
    $('#fsi').onclick = () => { if (r >= 3) return; (G.famosos = G.famosos || []).push($('#fn').value.trim() || '¿?'); $('#fn').value = ''; punto('tu'); r++; prog(r); sOk(); confeti(16, ['🌟', '🎭']); $('#ft').textContent = r < 3 ? 'Famoso número ' + (r + 1) : '¡Los tres!'; if (r >= 3) TIMERS.push(setTimeout(() => cerrar('¡Tres famosos!'), 1000)); };
  } },

/* ─── 11 · PREGUNTA Y RESPONDE ─── */
{ id: 'preguntas', e: '💬', t: 'Pregunta y responde', d: 'Tu gente y la del profe', min: 6, c: '#FFB8C9', n: 6,
  bo: '¡Ahora personas de verdad! Unas preguntas las haces tú.', boEn: 'Real people now! You ask some of the questions.', orden: '',
  en: 'Purple cards: you ask your teacher. Orange cards: your teacher asks you.',
  nota: '<b>Objetivo:</b> conversación de ida y vuelta con preguntas de sí / no sobre personas reales. <b>Tarjeta 🧒</b>: pregunta él (a ti). <b>Tarjeta 👨‍🏫</b>: preguntas tú.<span class="guion">"¿Tu madre tiene el pelo largo? — Sí, tiene el pelo largo y rizado."</span><b>Criterio:</b> respuestas con frase entera (no solo «sí»). Haz una repregunta tuya en cada tarjeta.',
  init(z) {
    const T = baraja([['👩', '¿Tu madre tiene el pelo largo?'], ['👨', '¿Tu padre es alto?'], ['🧒', '¿Tu mejor amigo tiene gafas?'], ['👴', '¿Tu abuelo tiene barba?'], ['👧', '¿Tu hermano o tu hermana es alto?'], ['🍎', '¿Tu profe del cole tiene los ojos azules?'], ['⚽', '¿Tu futbolista favorito tiene el pelo rizado?'], ['🐶', '¿Tu perro o tu gato es grande?']]);
    let i = 0, bloq = false;
    z.innerHTML = '<div class="carta-p" id="pc"></div><div class="ops"><button class="op" id="pok" style="background:var(--ok);color:#fff">✓ ¡Respuesta entera!</button></div>';
    const carga = () => { bloq = false; const yo = i % 2 === 0; $('#pc').className = 'carta-p ' + (yo ? 'yo' : 'pr');
      $('#pc').innerHTML = '<div class="quien">' + (yo ? '🧒 Pregunta tú al profe' : '👨‍🏫 El profe te pregunta') + '</div><div style="font-size:80px;line-height:1">' + T[i][0] + '</div><div class="frase">' + T[i][1] + '</div>'; if (!yo) habla(T[i][1]); };
    $('#pok').onclick = () => { if (bloq || i >= 6) return; bloq = true; i++; prog(i); sOk(); if (i < 6) TIMERS.push(setTimeout(carga, 900)); else TIMERS.push(setTimeout(() => cerrar('¡Buena conversación!'), 900)); };
    carga();
  } },

/* ─── 12 · TU CARTA ─── */
{ id: 'carta', e: '🃏', t: 'Tu carta para el tablero', d: 'Crea un sospechoso y preséntalo', min: 7, c: '#FFD23F', n: 5,
  bo: 'Crea un sospechoso nuevo para el juego. ¡Y preséntalo!', boEn: 'Create a new suspect for the game. And present it!', orden: 'Crea y presenta',
  en: 'Build a new suspect with the machine, give them a name, then describe them with five clues.',
  nota: '<b>Objetivo: producción final.</b> Crea un personaje con la máquina, le pone nombre y lo presenta con <b>cinco frases</b> (es + tiene + colores). La carta va al certificado.<span class="guion">"¿Cómo se llama? ¿Cómo es? Cinco frases."</span>Pulsa ✓ por cada frase bien dicha.',
  init(z) {
    const C = { nom: '', g: 'f', alt: 'alto', fuerte: false, edad: 'joven', largo: 'largo', tipo: 'rizado', pc: 'rojo', oc: 'verde', gafas: false, barba: false, piel: azar(PIEL), ropa: azar(ROPA) };
    let n = 0;
    z.innerHTML = '<div class="lab"><div class="carta-j"><input class="nombre-in" id="kn" placeholder="Nombre" style="font-size:1.3rem"><div id="kr"></div><div class="desc" id="kd" style="font-size:clamp(14px,1.9vw,17px)"></div></div>' +
      '<div><div class="mq-fila" style="color:#fff"><span class="mq-lbl">⚧</span><button class="mq-op" data-g="m">chico</button><button class="mq-op on" data-g="f">chica</button></div><div class="panel" id="kc"></div>' +
      '<div class="ops"><button class="op" id="kok" style="background:var(--ok);color:#fff">✓ ¡Frase buena! (<span id="kk">0</span>/5)</button></div></div></div>';
    const pinta = () => { $('#kr').innerHTML = personaSVG(C); $('#kd').innerHTML = htmlP(C); };
    maquinaPersona($('#kc'), C, pinta);
    $$('[data-g]', z).forEach(b => b.onclick = () => { C.g = b.dataset.g; if (C.g === 'f') C.barba = false; $$('[data-g]', z).forEach(x => x.classList.toggle('on', x === b)); maquinaPersona($('#kc'), C, pinta); pinta(); });
    $('#kn').oninput = e => C.nom = e.target.value.trim();
    $('#kok').onclick = () => { if (n >= 5) return; n++; $('#kk').textContent = n; prog(n); sOk(); if (n >= 5) { C.nom = C.nom || 'Sin nombre'; G.carta = Object.assign({}, C); confeti(40, ['🃏', '⭐']); TIMERS.push(setTimeout(() => cerrar('¡Carta lista!'), 1000)); } };
    pinta();
  } }
];

function planHTML() { return '<p><b>Ruta:</b> Te lo describo · del cero al A1 · <b>clase 4 de 13</b> · A1 · 9-11 años · <b>75 min</b> (Plim) · cierra el módulo «Cómo es por fuera».</p>' +
  '<p><b>Objetivo (can-do):</b> describe a un personaje con cinco rasgos (es + tiene + color + tamaño) para que el otro lo adivine, y entiende las descripciones del otro.</p>' +
  '<p><b>Gramática nueva:</b> ninguna. Es la clase de integración de la 1, la 2 y la 3. <b>El 60 % del tiempo habla él</b> (actividades 4, 5, 7, 8, 10, 11 y 12).</p>' +
  '<p><b>Sale pudiendo:</b> describir a un personaje con cinco rasgos sin ayuda (actividad 8).</p>' +
  '<table><tr><th>Min</th><th>Juego</th><th>Para qué</th></tr>' +
  [['0-5', '1 · Repaso relámpago', 'Calentar con las clases 1, 2 y 3'], ['5-10', '2 · Los doce sospechosos', 'Conocer el tablero'], ['10-18', '3 · El secreto de Plim', 'Preguntar y entender (Adivina quién automático)'],
   ['18-24', '4 · La rueda de reconocimiento', 'Describir de memoria'], ['24-30', '5 · Los gemelos', 'Comparar con dos frases (se puede saltar)'], ['30-37', '6 · El retrato robot', 'Escuchar y construir (se puede saltar)'],
   ['37-46', '7 · El duelo', 'Adivina quién de ida y vuelta, con marcador'], ['46-54', '8 · Cinco pistas', '<b>Salida:</b> cinco rasgos para que adivines'], ['54-60', '9 · Plim y sus dobles', 'Monstruos: reaparición de las clases 1 y 2'],
   ['60-66', '10 · El famoso misterioso', 'El deber de la clase 3'], ['66-72', '11 · Pregunta y responde', 'Conversación sobre personas reales'], ['72-75', '12 · Tu carta + certificado', 'Producción final']].map(r => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</table>' +
  '<p>Si la clase es de 60 minutos, salta la 5 y la 6.</p>' +
  '<h3>El tablero</h3><p>Doce personas que salen al azar al abrir la clase, pero que no cambian hasta que se recarga: es el mismo tablero en las actividades 2, 3, 7 y 8. El programa comprueba que no haya dos iguales en los nueve rasgos. Los monstruos entran en la 9 y en la ronda 3 de la 8.</p>' +
  '<h3>Lo que NO se corrige hoy</h3><p>«soy / tengo» y «eres / tienes» (es la clase 6): si sale «¿tienes gafas?» en el duelo, acéptalo. Tampoco «era / tenía» en la 4: tú lo puedes usar sin explicarlo.</p>' +
  '<h3>Sistemas</h3><p>Estrellas (12) y certificado. Sistema extra: <b>el marcador</b> 🧒 / 👨‍🏫 en el duelo y en el famoso misterioso.</p>' +
  '<h3>Lo que prepara para la clase 5</h3><p>Hasta aquí todo era por fuera. El deber: escribir de una persona de su familia <b>tres frases por fuera</b> y pensar <b>una palabra de cómo es por dentro</b> (en inglés si no la sabe). La clase 5 (<i>Simpático y valiente</i>) empieza por ahí.</p>'; }
function pintaCert() {
  const c = G.carta;
  $('#cert-caja').innerHTML = '<div class="t">Te lo describo · clase 4 de 13 · A1 · módulo «Cómo es por fuera» completo</div><h2>Certificado de detective</h2><div>Este certificado es para</div><div class="nom">' + esc(S.nombre || '________') + '</div>' +
    '<div style="font-size:1.12rem;max-width:62ch;margin:0 auto">que ya describe a cualquiera para que lo adivinen: cómo ' + esChip('es') + ', qué ' + tieneChip('tiene') + ', de qué color y de qué tamaño.</div>' +
    '<div class="lista">' + ['🧍 las partes del cuerpo', '📏 grande / pequeño / largo / corto', '🎨 los colores: -o / -a / -os / -as', '🟰 es alto, es joven', '🎒 tiene el pelo rizado, tiene gafas'].map(w => '<span style="background:#EDE4FF">' + w + '</span>').join('') + '</div>' +
    (c ? '<div class="galeria" style="max-width:260px;margin:10px auto"><div class="pcard">' + personaSVG(c) + '<div class="nomc">🃏 ' + esc(c.nom) + '</div><div class="txt">' + htmlP(c) + '</div></div></div>' : '') +
    '<div style="font-family:Fredoka;font-size:1.3rem">⚔️ Marcador: 🧒 ' + G.tu + ' · 👨‍🏫 ' + G.profe + '</div>' +
    (G.famosos && G.famosos.length ? '<div>🌟 Sus famosos: <b>' + G.famosos.map(esc).join(', ') + '</b></div>' : '') +
    '<div style="font-family:Fredoka;font-size:1.3rem">⭐ ' + S.est + ' / ' + N() + ' estrellas</div>' +
    '<div class="deber"><b>📝 Deber para la próxima clase</b><br>Elige a una persona de tu familia. Escribe <b>tres frases de cómo es por fuera</b> (<i>Es alta. Tiene el pelo rizado…</i>) y piensa <b>una palabra de cómo es por dentro</b>: ¿es divertida? ¿es seria? (puede ser en inglés).<br>En la clase 5 descubrimos cómo es la gente <b>por dentro</b>.</div>' +
    '<div class="noimp" style="margin-top:16px"><button class="big" onclick="window.print()">Imprimir 🖨️</button></div>';
}
/* portada: el tablero en pequeño con Plim detective */
(function () { $('#inicio-escena').innerHTML = '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px">' + TABLERO.slice(0, 8).map(p => '<div style="background:#fff;border-radius:12px;border:3px solid #1D2A35">' + personaSVG(p) + '</div>').join('') + '</div><div style="text-align:center;font-family:Fredoka;font-size:1.5rem;color:#fff;margin-top:6px">🕵️ ¿QUIÉN ES?</div>'; })();
