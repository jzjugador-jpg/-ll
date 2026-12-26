/* ════════ LAS DOS CAPAS ════════
   🎨 EL DECORADO (imperfecto): cómo era todo cuando pasó algo.
   💥 ¡PUM! (indefinido): lo que pasó de repente.
   En el texto: {era} = decorado · [oí] = ¡PUM! */
const F = {
  ser:   { f: 'era',    c: '#FF6FB5', e: '🌙', en: 'was (how things were)', q: '¿Cuándo era? ¿Cómo era?', ej: 'Era de noche.' },
  haber: { f: 'había',  c: '#14B8C4', e: '🌳', en: 'there was / there were', q: '¿Qué había?', ej: 'Había mucha gente.' },
  hacer: { f: 'hacía',  c: '#FFB020', e: '🌡️', en: 'it was (weather)', q: '¿Qué tiempo hacía?', ej: 'Hacía frío.' },
  estar: { f: 'estaba', c: '#2BC48A', e: '📍', en: 'I was (place / mood)', q: '¿Dónde estaba? ¿Cómo estaba?', ej: 'Estaba en mi cuarto.' },
  tener: { f: 'tenía',  c: '#3EA0FF', e: '🎒', en: 'I had / I was (age, hungry, scared)', q: '¿Qué tenía?', ej: 'Tenía miedo.' }
};
const FK = Object.keys(F);
const FONDO_C = { era: '#FF6FB5', había: '#14B8C4', hacía: '#FFB020', estaba: '#2BC48A', tenía: '#3EA0FF', llovía: '#14B8C4', iba: '#FF5A5F', decía: '#C56BFF', vivía: '#8B5CF6', jugaba: '#8B5CF6' };
const PUM_C = { fui: '#FF5A5F', fue: '#FF5A5F', hice: '#FFB020', hizo: '#FFB020', tuve: '#3EA0FF', tuvo: '#3EA0FF', estuve: '#2BC48A', estuvo: '#2BC48A', dije: '#C56BFF', dijo: '#C56BFF' };
const ACC = '#E11D48';
/* decorado: pastilla discontinua y el final -aba / -ía en blanco */
const fd = f => { const m = f.match(/^(.*?)(aba|ía)$/i), c = FONDO_C[f.toLowerCase()] || '#8B5CF6';
  return '<span class="vb fd" style="background:' + c + '">' + (m ? m[1] + '<span class="tr">' + m[2] + '</span>' : f) + '</span>'; };
/* ¡PUM!: bloque inclinado, la última letra en blanco (como en la clase 3) */
const pm = f => '<span class="vb pm" style="background:' + (PUM_C[f.toLowerCase()] || ACC) + '">' + f.slice(0, -1) + '<span class="tr">' + f.slice(-1) + '</span></span>';
const marca = t => esc(t).replace(/\{([^}]+)\}/g, (m, f) => fd(f)).replace(/\[([^\]]+)\]/g, (m, f) => pm(f));
const limpio = t => String(t).replace(/[{}\[\]]/g, '');
/* marca una palabra concreta dentro de una frase (sirve con tildes: oí, apareció) */
const marcaPal = (t, w, tipo) => t.replace(new RegExp('(?<![\\p{L}])(' + w + ')(?![\\p{L}])', 'iu'), tipo === 'fd' ? '{$1}' : '[$1]');
const CAPA_FD = '<span class="capa fd">🎨 decorado</span>', CAPA_PM = '<span class="capa pm">💥 ¡PUM!</span>';

/* viñeta de dos capas */
function vineta2(x, fase, o) {
  o = o || {};
  return '<div class="vineta dos' + (fase > 1 ? ' con-pum' : '') + (o.estatica ? ' estatica' : '') + (o.sinPie ? ' sin-pie' : '') + '" style="--c:' + (x.c || '#E7F0FF') + '"><svg class="marco" viewBox="0 0 300 200" preserveAspectRatio="none"><rect x="4.5" y="4.5" width="291" height="191" rx="6"/></svg>' +
    (x.cap ? '<div class="cap">' + esc(x.cap) + '</div>' : '') +
    (fase >= 1 ? '<div class="fondo-l">' + x.fe.map(e => '<span class="em">' + e + '</span>').join('') + '</div>' : '<div class="escena-v"><span class="em e1">✏️</span></div>') +
    (fase >= 2 ? '<div class="pum-l"><span class="em">' + x.pe + '</span></div><div class="ono">' + esc(x.ono) + '</div>' : '') +
    (o.sinPie ? '' : '<div class="pie">' + (fase >= 1 ? marca(x.ft) : '…') + (fase >= 2 ? '<span class="l2">' + marca(x.pt) + '</span>' : '') + '</div>') + '</div>';
}

/* las seis escenas de la clase */
const ESC = [
  { cap: 'ESA NOCHE…', c: '#D9DEFF', fe: ['🌙', '🌬️', '🏚️'], ft: '{Era} de noche. {Hacía} mucho viento.', pe: '🔊', ono: '¡CRAC!', pt: 'De repente, [oí] un ruido.', en: 'It was night. It was very windy. Suddenly, I heard a noise.' },
  { cap: 'EN VERANO…', c: '#BDEBFF', fe: ['☀️', '🏖️', '👨‍👩‍👧'], ft: '{Hacía} sol. {Había} mucha gente en la playa.', pe: '🐬', ono: '¡SPLASH!', pt: 'De repente, [apareció] un delfín.', en: 'It was sunny. There were lots of people. Suddenly, a dolphin appeared.' },
  { cap: 'EL DOMINGO…', c: '#FFE3F1', fe: ['🛏️', '😴', '🕘'], ft: '{Estaba} en mi cuarto. {Tenía} mucho sueño.', pe: '📱', ono: '¡RIIING!', pt: 'De repente, [sonó] el teléfono.', en: 'I was in my room. I was very sleepy. Suddenly, the phone rang.' },
  { cap: 'MI CUMPLE…', c: '#FFF0C2', fe: ['🎂', '🎈', '😄'], ft: '{Era} mi cumpleaños. {Estaba} muy contento.', pe: '🌧️', ono: '¡PLOF!', pt: 'De repente, [empezó] a llover.', en: 'It was my birthday. I was very happy. Suddenly, it started to rain.' },
  { cap: 'EN EL BOSQUE…', c: '#D2F7E6', fe: ['🌲', '🌫️', '😨'], ft: '{Había} mucha niebla. {Tenía} miedo.', pe: '🐕', ono: '¡GUAU!', pt: 'De repente, mi perro [salió] corriendo.', en: 'There was a lot of fog. I was scared. Suddenly, my dog ran off.' },
  { cap: 'EL LUNES…', c: '#FFE2C2', fe: ['🏫', '👩‍🏫', '📚'], ft: '{Era} lunes. La profe {estaba} en la pizarra.', pe: '🐈', ono: '¡MIAU!', pt: 'De repente, [entró] un gato en la clase.', en: 'It was Monday. The teacher was at the board. Suddenly, a cat came into the class.' }
];

/* ════════════════════════════════════════════════════════════════
   LAS 10 ACTIVIDADES
   ════════════════════════════════════════════════════════════════ */
const SI = 'style="background:var(--ok);color:#fff"';

const ACTS = [
/* ─── 1 · EL DECORADO DE BOLI ─── */
{ id: 'decorado', e: '🎨', t: 'Boli pinta el decorado', d: 'Primero el fondo… ¡luego PUM!', min: 7, n: 6,
  bo: 'Yo dibujo en dos capas. Primero pinto el decorado… y luego, ¡PUM!, pasa algo.', boEn: 'I draw in two layers. First I paint the background… then, BOOM, something happens.', orden: 'Fondo… y ¡PUM!',
  en: 'Press 🎨 to paint the background (how things were). Press 💥 for what happened suddenly. Repeat both sentences.',
  nota: '<b>Objetivo:</b> ver las dos capas antes de explicar nada. El decorado sale despacio y se queda quieto (es una foto: <i>era, había, hacía, estaba, tenía</i>). El ¡PUM! salta encima (es lo que pasa: <i>oí, apareció, sonó</i>).<span class="guion">"Mira. ¿Pasa algo? No… es solo el decorado: era de noche, hacía viento. Y ahora… ¡PUM! De repente, oí un ruido."</span>Fíjate en la forma: el decorado va en pastilla discontinua y termina en <b>-aba / -ía</b>; el ¡PUM! va en bloque y es el pasado de la clase 3.<b>Criterio:</b> que repita las dos frases de cada escena; desde la cuarta, que lea él el decorado antes de que hable Boli. Al final sale la regla: pregúntale <q>¿Yo estaba o él estaba?</q> (¡son iguales!).',
  init(z) {
    let k = 0, fase = 0;
    z.innerHTML = '<div class="comic-grande" id="dg"></div><div class="nota-en" id="de" style="display:none"></div>' +
      '<div class="botonera"><button class="big fd" id="b1">🎨 Pinta el decorado</button><button class="big pm" id="b2" disabled>💥 ¡PUM!</button><button class="big" id="b3" disabled>Siguiente ▶</button></div><div id="dr"></div>';
    const pinta = () => { $('#dg').innerHTML = vineta2(ESC[k], fase); $('#b1').disabled = fase !== 0; $('#b2').disabled = fase !== 1; $('#b3').disabled = fase !== 2 || k >= ESC.length - 1; };
    $('#b1').onclick = () => { fase = 1; pinta(); boliDibuja(1300); TIMERS.push(setTimeout(() => habla(limpio(ESC[k].ft), .85), 900)); };
    $('#b2').onclick = () => {
      fase = 2; pinta(); tono(120, 60, .25, 'square', .2); tono(900, 300, .2, 'sawtooth', .08, .05); TIMERS.push(setTimeout(() => habla(limpio(ESC[k].pt)), 500));
      if (document.body.classList.contains('en-on')) { $('#de').style.display = 'block'; $('#de').textContent = ESC[k].en; }
      prog(k + 1);
      if (k === ESC.length - 1) { $('#b3').disabled = true; TIMERS.push(setTimeout(regla, 2600)); }
    };
    $('#b3').onclick = () => { if (k < ESC.length - 1) { k++; fase = 0; pinta(); sPop(); } };
    const regla = () => {
      $('#dr').innerHTML = '<div class="regla2"><div><h3>🎨 El decorado</h3><div class="lin">' + FK.map(f => F[f].e + ' ' + fd(F[f].f) + ' <small>' + F[f].q + '</small>').join('<br>') + '</div></div>' +
        '<div style="animation-delay:.3s"><h3>💥 ¡PUM!</h3><div class="lin">De repente… / Entonces…<br>' + ['oí', 'apareció', 'sonó', 'empezó', 'salió'].map(pm).join(' ') + '<br>' + ['fui', 'hice', 'tuve', 'dije'].map(pm).join(' ') + '<br><small>¡El pasado de la clase 3!</small></div></div></div>' +
        '<div class="panel" style="margin-top:12px;text-align:center"><div class="frase">🙋 yo ' + fd('estaba') + ' = 👉 él ' + fd('estaba') + '</div><div class="msg">En el decorado, yo y él son iguales.</div></div>';
      habla('El decorado: era, había, hacía, estaba, tenía. Y de repente… ¡pum!'); TIMERS.push(setTimeout(() => cerrar('¡Seis escenas!'), 6000));
    };
    pinta();
  } },

/* ─── 2 · LLUVIA DE FRASES ─── */
{ id: 'lluvia', e: '🌧️', t: 'Lluvia de frases', d: '¿Decorado o ¡PUM!? ¡Antes del suelo!', min: 5, n: 12,
  bo: '¡Caen frases del cielo! ¿Es decorado o es ¡PUM!? ¡Rápido, antes de que toquen el suelo!', boEn: 'Sentences are falling! Background or BOOM? Quick, before they hit the floor!', orden: '¿Decorado o ¡PUM!?',
  en: 'Background (how things were) or BOOM (what happened)? Tap before the sentence hits the floor. Keys: ← and →.',
  nota: '<b>Objetivo:</b> separar las dos capas a toda velocidad. Las frases salen <b>sin colores</b> a propósito: aquí tiene que decidir él. La pista: ¿es una foto quieta (era, hacía, estaba…) o algo que pasa (de repente, entonces, fui, dije…)?<span class="guion">"¿Hacía mucho frío… es una foto o pasa algo? ¡Foto! Decorado."</span>Cada frase cae un poco más rápido que la anterior. Si llega al suelo cuenta como fallo, pero sigue.<b>Criterio:</b> 10 de 12, sigue. Si falla las de <i>estaba / tenía</i>, vuelve a la actividad 1 y que lea solo los decorados.',
  init(z) {
    const FDS = ['Era de noche.', 'Hacía mucho frío.', 'Había un perro en la puerta.', 'Estaba en el parque.', 'Tenía ocho años.', 'Mi abuela estaba en la cocina.', 'Llovía mucho.', 'Tenía mucha hambre.', 'Era un día muy bonito.', 'Había mucha nieve.', 'Mi hermano estaba muy cansado.'];
    const PMS = ['De repente, oí un grito.', 'Entonces, mi hermano abrió la puerta.', 'De repente, el perro saltó.', 'Fui a la ventana.', 'De repente, apareció un fantasma.', 'Dije: «¡Socorro!».', 'Hice una foto.', 'De repente, se fue la luz.', 'Tuve una idea genial.', 'Encontré una llave.', 'Mi madre dijo: «¡Corre!».'];
    const IT = baraja(baraja(FDS).slice(0, 6).map(t => [t, 'fd']).concat(baraja(PMS).slice(0, 6).map(t => [t, 'pm'])));
    let i = 0, ok = 0, raf, bloq, y0;
    z.innerHTML = '<div class="cielo" id="lc"><div class="gota" id="lg"></div></div><div class="dos-cajas"><button class="fd" data-c="fd"><span class="e">🎨</span>DECORADO<small>era · hacía · estaba…</small></button><button class="pm" data-c="pm"><span class="e">💥</span>¡PUM!<small>de repente · fui · dije…</small></button></div><div class="msg" id="lm"></div>';
    const g = $('#lg');
    const ronda = () => {
      bloq = false; const [t] = IT[i]; g.className = 'gota'; g.textContent = t; $('#lm').textContent = '';
      const H = $('#lc').clientHeight - g.offsetHeight - 26, D = Math.max(3600, 7600 - i * 340), t0 = performance.now();
      const tick = now => { const k = Math.min(1, (now - t0) / D); y0 = k * H; g.style.top = y0 + 'px'; if (k >= 1) resp(null); else raf = requestAnimationFrame(tick); };
      if (REDUCE) { g.style.top = (H / 2) + 'px'; } else raf = requestAnimationFrame(tick);
    };
    const resp = c => {
      if (bloq) return; bloq = true; cancelAnimationFrame(raf); const [t, q] = IT[i];
      const marcada = q === 'fd' ? marcaPal(t, 'era|hacía|había|estaba|tenía|llovía', 'fd') : marcaPal(t, 'oí|abrió|saltó|fui|apareció|dije|hice|fue|tuve|encontré|dijo', 'pm');
      if (c === q) { ok++; sOk(); g.className = 'gota bien'; } else { sMal(); g.className = 'gota malo'; }
      g.innerHTML = marca(marcada);
      $('#lm').innerHTML = (c === q ? '✅ ' : c === null ? '⏰ ' : '🙈 ') + (q === 'fd' ? CAPA_FD : CAPA_PM);
      habla(t); i++; prog(i);
      if (i < IT.length) TIMERS.push(setTimeout(ronda, 1700)); else TIMERS.push(setTimeout(() => cerrar(ok + ' de 12'), 1600));
    };
    $$('.dos-cajas button').forEach(b => b.onclick = () => resp(b.dataset.c));
    const tecla = e => { if (e.key === 'ArrowLeft') resp('fd'); if (e.key === 'ArrowRight') resp('pm'); };
    document.addEventListener('keydown', tecla);
    window._lluvia = () => IT[i] && IT[i][1];
    SALIR = () => { cancelAnimationFrame(raf); document.removeEventListener('keydown', tecla); };
    ronda();
  } },

/* ─── 3 · EL INTERRUPTOR ─── */
{ id: 'interruptor', e: '🎚️', t: 'El interruptor', d: 'Dos formas: ¿cuál va?', min: 6, n: 10,
  bo: 'Cada verbo tiene dos formas: la del decorado y la del ¡PUM! Pulsa el lado bueno del interruptor.', boEn: 'Each verb has two forms: background and BOOM. Press the right side of the switch.', orden: '¿Cuál va?',
  en: 'Choose the right form. Background (estaba, tenía, era…) or what happened (estuve, tuve, fue…)?',
  nota: '<b>Objetivo:</b> elegir entre las dos formas <b>del mismo verbo</b>: estaba / estuve, tenía / tuve, era / fue, hacía / hizo. Las pistas: <b>cuando…</b> y la edad (<i>tenía seis años</i>) llevan decorado; <b>de repente, entonces, al final</b> llevan ¡PUM!.<span class="guion">"Yo ___ en el sofá cuando entró mi hermano. ¿Estaba o estuve? Es el decorado: ¿dónde estaba cuando pasó? ¡Estaba!"</span>Si falla, Boli le dice qué capa era. <b>Criterio:</b> que lea la frase entera con la forma buena. Si confunde tenía / tuve con la edad, repite la regla: <q>los años, siempre tenía</q>.',
  init(z) {
    const IT = baraja([['Cuando salí de casa, ___ mucho frío.', 'hacía', 'hizo', 'fd'], ['___ en mi cuarto cuando sonó el teléfono.', 'Estaba', 'Estuve', 'fd'], ['De repente, ___ una idea genial.', 'tuve', 'tenía', 'pm'],
      ['Cuando ___ cinco años, vivía en un piso.', 'tenía', 'tuve', 'fd'], ['___ de noche y no había luz.', 'Era', 'Fue', 'fd'], ['De repente, mi perro ___ por la ventana.', 'saltó', 'saltaba', 'pm'],
      ['Yo ___ en el sofá cuando entró mi hermano.', 'estaba', 'estuve', 'fd'], ['Entonces, mi madre ___: «¡A la cama!».', 'dijo', 'decía', 'pm'], ['La casa ___ muy vieja y daba miedo.', 'era', 'fue', 'fd'],
      ['Al final, ___ a casa corriendo.', 'fui', 'iba', 'pm'], ['Mi abuelo ___ muy cansado cuando llegamos.', 'estaba', 'estuvo', 'fd'], ['De repente, ___ un ruido en la cocina.', 'oí', 'oía', 'pm']]).slice(0, 10);
    let i = 0, bloq;
    z.innerHTML = '<div class="panel"><div class="frase" id="iq"></div><div class="inter"><div class="caja-i" id="ib"></div></div><div class="msg" id="im"></div></div>';
    const ronda = () => {
      bloq = false; const it = IT[i]; $('#iq').innerHTML = esc(it[0]).replace('___', '<span class="hueco">?</span>'); $('#im').textContent = '';
      $('#ib').innerHTML = baraja([it[1], it[2]]).map(o => '<button data-o="' + o + '">' + o + '</button>').join('');
      $$('#ib button').forEach(b => b.onclick = () => {
        if (bloq) return;
        if (b.dataset.o !== it[1]) { sMal(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); $('#im').innerHTML = it[3] === 'fd' ? '🤔 Es el ' + CAPA_FD + ': ¿cómo era todo?' : '🤔 Es un ' + CAPA_PM + ': ¡pasó de repente!'; return; }
        bloq = true; sOk(); b.classList.add('si'); tono(500, 900, .08, 'square', .06);
        const marcada = it[0].replace('___', it[3] === 'fd' ? '{' + it[1] + '}' : '[' + it[1] + ']');
        $('#iq').innerHTML = marca(marcada); $('#im').innerHTML = '✅ ' + (it[3] === 'fd' ? CAPA_FD : CAPA_PM); habla(limpio(marcada));
        i++; prog(i); if (i < IT.length) TIMERS.push(setTimeout(ronda, 1900)); else TIMERS.push(setTimeout(() => cerrar('¡Diez interruptores!'), 1700));
      });
    };
    window._inter = () => IT[i] && IT[i][1];
    ronda();
  } },

/* ─── 4 · EL DIRECTOR ─── */
{ id: 'director', e: '🎥', t: 'El director', d: 'Completa la escena: dos huecos', min: 6, n: 8,
  bo: 'Tú eres el director. Mira la escena y completa el guion: primero el decorado, luego el ¡PUM!', boEn: 'You are the director. Look at the scene and fill in the script: first the background, then the BOOM.', orden: 'Completa la escena',
  en: 'Row 1: which background verb fits? (era de noche, hacía frío, había gente, estaba en…, tenía miedo). Row 2: what happened?',
  nota: '<b>Objetivo:</b> dos cosas en una frase. En la fila 1 elige <b>qué verbo de decorado</b> va con cada cosa: <i>era</i> + de noche / lunes / mi cumple; <i>hacía</i> + frío / sol; <i>había</i> + gente / niebla; <i>estaba</i> + en un sitio / contento; <i>tenía</i> + años / miedo / hambre. En la fila 2, el ¡PUM! en indefinido.<span class="guion">"¿Era frío o hacía frío? ¡Hacía! El tiempo va con hacía."</span><b>Criterio:</b> que diga las dos frases seguidas en voz alta cuando estén bien. <b>Se puede saltar</b> si la clase es de 50 minutos.',
  init(z) {
    const IT = baraja([
      { e: ['🌙', '🏚️'], p: '🔊', t: ['___ de noche.', 'De repente, ___ un ruido.'], g1: ['Era', 'Hacía', 'Tenía'], g2: ['oí', 'oía', 'oigo'] },
      { e: ['🥶', '❄️'], p: '⛄', t: ['___ mucho frío.', 'De repente, mi hermano ___ un muñeco de nieve.'], g1: ['Hacía', 'Era', 'Había'], g2: ['hizo', 'hacía', 'hace'] },
      { e: ['🏖️', '👨‍👩‍👧'], p: '🦀', t: ['___ mucha gente en la playa.', 'De repente, ___ un cangrejo en mi toalla.'], g1: ['Había', 'Estaba', 'Tenía'], g2: ['apareció', 'aparecía', 'aparece'] },
      { e: ['🛏️', '😴'], p: '📱', t: ['___ en mi cama.', 'De repente, ___ el teléfono.'], g1: ['Estaba', 'Había', 'Era'], g2: ['sonó', 'sonaba', 'suena'] },
      { e: ['🎂', '6️⃣'], p: '🎁', t: ['___ seis años.', 'De repente, ___ un regalo debajo de la mesa.'], g1: ['Tenía', 'Era', 'Hacía'], g2: ['encontré', 'encontraba', 'encuentro'] },
      { e: ['🏫', '📅'], p: '🐈', t: ['___ lunes.', 'De repente, ___ un gato en la clase.'], g1: ['Era', 'Había', 'Estaba'], g2: ['entró', 'entraba', 'entra'] },
      { e: ['🌲', '😨'], p: '🐕', t: ['___ mucho miedo.', 'De repente, mi perro ___ corriendo.'], g1: ['Tenía', 'Estaba', 'Hacía'], g2: ['salió', 'salía', 'sale'] },
      { e: ['☀️', '🌳'], p: '🌧️', t: ['___ sol en el parque.', 'De repente, ___ a llover.'], g1: ['Hacía', 'Era', 'Tenía'], g2: ['empezó', 'empezaba', 'empieza'] },
      { e: ['🏠', '👵'], p: '🆘', t: ['Mi abuela ___ en la cocina.', 'De repente, ___: «¡Socorro!».'], g1: ['estaba', 'había', 'tenía'], g2: ['dijo', 'decía', 'dice'] },
      { e: ['🚗', '🛣️'], p: '💡', t: ['___ en el coche con mi madre.', 'De repente, ___ una idea genial.'], g1: ['Estaba', 'Era', 'Hacía'], g2: ['tuve', 'tenía', 'tengo'] }
    ]).slice(0, 8);
    let i = 0, s1 = null, s2 = null, bloq;
    z.innerHTML = '<div class="panel"><div class="escenario" id="re"></div><div class="frase" id="rq" style="margin-top:6px"></div>' +
      '<div class="fila-op" id="r1"></div><div class="fila-op" id="r2"></div><div class="msg" id="rm"></div></div>';
    const frase = () => { const it = IT[i]; return '1️⃣ ' + esc(it.t[0]).replace('___', s1 ? '<b>' + s1 + '</b>' : '<span class="hueco">?</span>') + '<br>2️⃣ ' + esc(it.t[1]).replace('___', s2 ? '<b>' + s2 + '</b>' : '<span class="hueco">?</span>'); };
    const ronda = () => {
      bloq = false; s1 = s2 = null; const it = IT[i];
      $('#re').innerHTML = it.e.join(' ') + ' <span class="pumi">' + it.p + '</span>'; $('#rq').innerHTML = frase(); $('#rm').textContent = '';
      $('#r1').innerHTML = '<span class="lbl">1 · 🎨 DECORADO</span>' + baraja(it.g1).map(o => '<button class="op" data-o="' + o + '">' + o + '</button>').join('');
      $('#r2').innerHTML = '<span class="lbl">2 · 💥 ¡PUM!</span>' + baraja(it.g2).map(o => '<button class="op" data-o="' + o + '">' + o + '</button>').join('');
      $$('#r1 .op').forEach(b => b.onclick = () => { if (bloq) return; s1 = b.dataset.o; $$('#r1 .op').forEach(x => x.classList.toggle('sel', x === b)); sPop(); prueba(); });
      $$('#r2 .op').forEach(b => b.onclick = () => { if (bloq) return; s2 = b.dataset.o; $$('#r2 .op').forEach(x => x.classList.toggle('sel', x === b)); sPop(); prueba(); });
    };
    const prueba = () => {
      $('#rq').innerHTML = frase(); if (!s1 || !s2) return; const it = IT[i];
      const b1 = s1 === it.g1[0], b2 = s2 === it.g2[0];
      if (b1 && b2) {
        bloq = true; sOk(); const txt = it.t[0].replace('___', '{' + s1 + '}') + ' ' + it.t[1].replace('___', '[' + s2 + ']');
        $('#rq').innerHTML = marca(txt); $('#rm').textContent = '🎬 ¡Corten! ¡Escena perfecta!'; habla(limpio(txt)); i++; prog(i);
        if (i < IT.length) TIMERS.push(setTimeout(ronda, 2600)); else TIMERS.push(setTimeout(() => cerrar('¡Ocho escenas!'), 2200));
      } else {
        sMal(); $('#rm').textContent = !b1 ? '🤔 El decorado no es. ' + ({ Hacía: 'El tiempo → hacía.', Era: 'De noche, lunes… → era.', Había: 'Gente, cosas → había.', Estaba: 'Un sitio → estaba.', Tenía: 'Años, miedo → tenía.', estaba: 'Un sitio → estaba.' }[it.g1[0]] || '') : '🤔 El ¡PUM! no es: pasó de repente, ¡una vez!';
        if (!b1) { s1 = null; $$('#r1 .op').forEach(x => x.classList.remove('sel')); } if (!b2) { s2 = null; $$('#r2 .op').forEach(x => x.classList.remove('sel')); } $('#rq').innerHTML = frase();
      }
    };
    window._dir = () => IT[i] && [IT[i].g1[0], IT[i].g2[0]];
    ronda();
  } },

/* ─── 5 · LA LUPA ─── */
{ id: 'lupa', e: '🔍', t: 'La lupa', d: 'Busca el verbo que está mal', min: 6, n: 8,
  bo: '¡Alguien ha estropeado mis guiones! En cada frase hay un verbo mal. ¡Encuéntralo con la lupa!', boEn: 'Someone messed up my scripts! One verb in each sentence is wrong. Find it!', orden: '¿Qué palabra está mal?',
  en: 'Tap the wrong word. Then say the whole sentence correctly.',
  nota: '<b>Objetivo:</b> reconocer los errores que va a cometer al contar: <b>«de repente» con -aba / -ía</b> (de repente sonaba), <b>la edad con tuve</b> (cuando tuve seis años), <b>estuve en el decorado</b> (yo estuve en la cama cuando…), <b>fue para describir</b> (la casa fue vieja) y dos rebeldes de la clase 3 (hací, dició).<span class="guion">"Lee la frase despacio… ¿qué palabra suena rara? Tócala. Y ahora dila bien."</span><b>Criterio:</b> después de cada una, que diga la frase buena entera. Si toca palabras que no son verbos, recuérdale: <q>busca solo los verbos</q>.',
  init(z) {
    const IT = baraja([['De repente, sonaba el teléfono.', 'sonaba', 'De repente, [sonó] el teléfono.'], ['Cuando tuve seis años, vivía en Lima.', 'tuve', 'Cuando {tenía} seis años, {vivía} en Lima.'],
      ['Era de noche y de repente aparecía un gato.', 'aparecía', '{Era} de noche y de repente [apareció] un gato.'], ['Yo estuve en la cama cuando oí un ruido.', 'estuve', 'Yo {estaba} en la cama cuando [oí] un ruido.'],
      ['La casa fue muy vieja y tenía un jardín.', 'fue', 'La casa {era} muy vieja y {tenía} un jardín.'], ['Hacía frío y de repente yo hací una foto.', 'hací', '{Hacía} frío y de repente [hice] una foto.'],
      ['Mi padre estaba en el jardín y entonces dició: «¡Corre!».', 'dició', 'Mi padre {estaba} en el jardín y entonces [dijo]: «¡Corre!».'], ['Había mucha gente y de repente yo fue a la puerta.', 'fue', '{Había} mucha gente y de repente [fui] a la puerta.'],
      ['De repente, el perro saltaba al agua.', 'saltaba', 'De repente, el perro [saltó] al agua.']]).slice(0, 8);
    let i = 0, bloq;
    z.innerHTML = '<span class="lupa-ico">🔍</span><div class="panel"><div class="lupa-frase" id="lf"></div><div class="frase" id="lb"></div><div class="msg" id="lm"></div></div>';
    const quita = w => w.replace(/[.,:;!¡?¿«»]/g, '');
    const ronda = () => {
      bloq = false; const it = IT[i]; $('#lb').innerHTML = ''; $('#lm').textContent = '';
      $('#lf').innerHTML = it[0].split(' ').map((w, j) => '<button class="palabra" data-w="' + esc(quita(w)) + '">' + esc(w) + '</button>').join('');
      $$('#lf .palabra').forEach(b => b.onclick = () => {
        if (bloq) return;
        if (b.dataset.w !== it[1]) { sMal(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); $('#lm').textContent = '🙂 Esa está bien. Busca otro verbo.'; return; }
        bloq = true; sOk(); b.classList.add('pillada'); $('#lb').innerHTML = '✅ ' + marca(it[2]); habla(limpio(it[2]));
        i++; prog(i); if (i < IT.length) TIMERS.push(setTimeout(ronda, 2600)); else TIMERS.push(setTimeout(() => cerrar('¡Ocho errores cazados!'), 2200));
      });
    };
    window._lupa = () => IT[i] && IT[i][1];
    ronda();
  } },

/* ─── 6 · ESCUCHA Y MONTA LA ESCENA ─── */
{ id: 'escucha', e: '🎧', t: 'Escucha y monta', d: 'Oye la historia y móntala', min: 7, n: 12,
  bo: 'Te cuento tres historias. Escucha bien y monta el decorado… ¡y el ¡PUM!!', boEn: 'I\'ll tell you three stories. Listen and build the background… and the BOOM!', orden: 'Escucha y monta',
  en: 'Listen to Boli. Choose: when was it, what was the weather like, where was he, and what happened suddenly?',
  nota: '<b>Objetivo:</b> entender una historia entera con las dos capas. Las tres historias usan opciones distintas, así que no se puede adivinar: hay que escuchar.<span class="guion">"Escucha… ¿Qué tiempo hacía? Contesta con frase: hacía mucho frío."</span>El texto (📝) solo después. <b>Criterio:</b> que conteste cada pregunta con la frase entera en voz alta antes de tocar. Si falla dos en la misma historia, ponle otra vez el audio.',
  init(z) {
    const PQ = [['¿Cuándo era?', [['🌙', 'de noche'], ['🌅', 'por la mañana'], ['🎂', 'mi cumpleaños']]], ['¿Qué tiempo hacía?', [['🥶', 'hacía frío'], ['😎', 'hacía sol'], ['🌧️', 'llovía']]],
      ['¿Dónde estaba?', [['🌲', 'en el bosque'], ['🏖️', 'en la playa'], ['🏠', 'en casa']]], ['¿Qué pasó de repente?', [['🐺', 'oyó un lobo'], ['🌊', 'una ola se llevó su toalla'], ['🕯️', 'se fue la luz']]]];
    const H = [{ t: '{Era} de noche. {Hacía} mucho frío. Boli {estaba} en el bosque con su tío. {Tenía} un poco de miedo. De repente, [oyó] un lobo: ¡auuu! Al final, [fueron] a casa corriendo.', s: [0, 0, 0, 0] },
      { t: '{Era} sábado por la mañana. {Hacía} mucho sol. Boli {estaba} en la playa con su hermana. {Había} mucha gente. De repente, una ola enorme [se llevó] su toalla. Su hermana [dijo]: «¡Qué risa!».', s: [1, 1, 1, 1] },
      { t: '{Era} el cumpleaños de Boli. {Llovía} mucho. Boli {estaba} en casa con sus amigos. {Estaban} muy contentos. De repente, [se fue] la luz. Entonces, Boli [tuvo] una idea: ¡una fiesta con linternas!', s: [2, 2, 2, 2] }];
    let h = 0, n = 0, hechos = 0;
    z.innerHTML = '<div class="monta-esc"><div><div class="comic-grande" id="ev"></div><div class="radio" style="margin-top:10px"><div class="onda parada" id="eo">' + Array.from({ length: 10 }, (_, j) => '<i style="animation-delay:' + (j * .07) + 's"></i>').join('') + '</div><button class="op" id="ep">▶ Escuchar</button><button class="op" id="et">📝</button></div><div class="transcripcion" id="ex"></div></div><div class="panel" id="eq"></div></div><div class="msg" id="em"></div>';
    const elegidos = [null, null, null, null];
    const pintaV = () => { const fe = [0, 1, 2].map(j => elegidos[j] === null ? '❔' : PQ[j][1][elegidos[j]][0]); const pe = elegidos[3] === null ? null : PQ[3][1][elegidos[3]][0];
      $('#ev').innerHTML = vineta2({ cap: 'HISTORIA ' + (h + 1), c: ['#D9DEFF', '#BDEBFF', '#FFE3F1'][h], fe, pe: pe || '', ono: '¡PUM!', ft: 'Tu escena…', pt: '' }, pe ? 2 : 1, { estatica: true, sinPie: true }); };
    const suena = () => { const o = $('#eo'); o.classList.remove('parada'); habla(limpio(H[h].t), .85); TIMERS.push(setTimeout(() => o.classList.add('parada'), 11000)); };
    const historia = () => {
      hechos = 0; elegidos.fill(null); $('#ex').style.display = 'none'; $('#ex').innerHTML = marca(H[h].t); $('#em').textContent = '';
      $('#eq').innerHTML = PQ.map((p, j) => '<div class="picker" data-j="' + j + '"><div class="q">' + p[0] + '</div><div class="ops3">' + baraja(p[1].map((o, m) => [o, m])).map(([o, m]) => '<button data-m="' + m + '"><span class="e">' + o[0] + '</span>' + esc(o[1]) + '</button>').join('') + '</div></div>').join('');
      $$('#eq .picker').forEach(pk => { const j = +pk.dataset.j; $$('button', pk).forEach(b => b.onclick = () => {
        if (pk.classList.contains('hecho')) return; const m = +b.dataset.m;
        if (m !== H[h].s[j]) { sMal(); b.classList.add('malo'); setTimeout(() => b.classList.remove('malo'), 450); return; }
        sOk(); b.classList.add('bien'); pk.classList.add('hecho'); elegidos[j] = m; pintaV(); n++; hechos++; prog(n);
        if (hechos === 4) { h++; if (h < H.length) { $('#em').textContent = '🎬 ¡Escena montada! Siguiente historia…'; TIMERS.push(setTimeout(historia, 2200)); } else TIMERS.push(setTimeout(() => cerrar('¡Tres escenas montadas!'), 1600)); }
      }); });
      pintaV(); bo('Historia ' + (h + 1) + ' de 3. ¡Escucha!', 'Story ' + (h + 1) + ' of 3. Listen!', false); TIMERS.push(setTimeout(suena, 700));
    };
    $('#ep').onclick = suena; $('#et').onclick = () => { const x = $('#ex'); x.style.display = x.style.display === 'block' ? 'none' : 'block'; };
    window._esc = () => H[h] && H[h].s;
    SALIR = () => { try { speechSynthesis.cancel(); } catch (e) {} };
    historia();
  } },

/* ─── 7 · LOS GEMELOS ─── */
{ id: 'gemelos', e: '👯', t: 'Los gemelos', d: 'Memoria: decorado + ¡PUM!', min: 5, n: 6,
  bo: 'Cada verbo tiene dos gemelos: uno tranquilo (el decorado) y uno ruidoso (el ¡PUM!). ¡Encuentra las parejas!', boEn: 'Each verb has two twins: a calm one (background) and a noisy one (BOOM). Find the pairs!', orden: 'Encuentra las parejas',
  en: 'Memory game: find each verb\'s two forms. Calm twin = background. Noisy twin = what happened.',
  nota: '<b>Objetivo:</b> que vea juntos los dos pasados de cada verbo: <i>era / fue, estaba / estuve, tenía / tuve, hacía / hice, iba / fui, decía / dije</i>. Es el resumen de toda la ruta en seis parejas.<span class="guion">"Tenía… ¿quién es su gemelo? ¡Tuve! Tenía seis años… tuve una idea."</span>Cuando encuentra una pareja, que diga las dos frases de ejemplo. <b>Criterio:</b> terminar en 14 vueltas o menos es muy buena memoria; no cuenta para nada, es el juego. <b>Se puede saltar</b> si la clase es de 50 minutos.',
  init(z) {
    const PAR = [['era', 'fue', 'Era de noche.', 'Fue increíble.'], ['estaba', 'estuve', 'Estaba en casa.', 'Estuve allí dos horas.'], ['tenía', 'tuve', 'Tenía seis años.', 'Tuve una idea.'],
      ['hacía', 'hice', 'Hacía frío.', 'Hice una foto.'], ['iba', 'fui', 'Antes iba al parque.', 'Ayer fui al cine.'], ['decía', 'dije', 'Siempre decía «hola».', 'Dije «¡socorro!».']];
    const cartas = baraja(PAR.flatMap((p, j) => [{ j, f: p[0], t: 'fd' }, { j, f: p[1], t: 'pm' }]));
    let abiertas = [], pares = 0, vueltas = 0, bloq = false;
    z.innerHTML = '<div class="racha">🔄 vueltas: <b id="gv">0</b></div><div class="mem" id="gm">' + cartas.map((c, k) => '<button class="mc" data-k="' + k + '" aria-label="carta"><span class="in"><span class="cara-a">❓</span><span class="cara-b"><span class="e">' + (c.t === 'fd' ? '🎨' : '💥') + '</span>' + (c.t === 'fd' ? fd(c.f) : pm(c.f)) + '<small>' + (c.t === 'fd' ? 'decorado' : '¡PUM!') + '</small></span></span></button>').join('') + '</div><div class="pares-hechos" id="gp"></div>';
    $$('#gm .mc').forEach(b => b.onclick = () => {
      if (bloq || b.classList.contains('vuelta') || b.classList.contains('par')) return; const c = cartas[+b.dataset.k];
      b.classList.add('vuelta'); sPop(); habla(c.f); abiertas.push(b);
      if (abiertas.length === 2) {
        vueltas++; $('#gv').textContent = vueltas; const [a, d] = abiertas.map(x => cartas[+x.dataset.k]);
        if (a.j === d.j && a.t !== d.t) {
          sOk(); abiertas.forEach(x => { x.classList.remove('vuelta'); x.classList.add('par'); }); abiertas = []; pares++; prog(pares); const p = PAR[a.j];
          $('#gp').insertAdjacentHTML('beforeend', '<span>' + marca(marcaPal(p[2], p[0], 'fd')) + ' · ' + marca(marcaPal(p[3], p[1], 'pm')) + '</span>');
          TIMERS.push(setTimeout(() => habla(p[2] + ' ' + p[3]), 500));
          if (pares === PAR.length) { G.vueltas = vueltas; TIMERS.push(setTimeout(() => cerrar('¡Seis parejas en ' + vueltas + ' vueltas!'), 2600)); }
        } else { bloq = true; TIMERS.push(setTimeout(() => { sMal(); abiertas.forEach(x => x.classList.remove('vuelta')); abiertas = []; bloq = false; }, 1100)); }
      }
    });
  } },

/* ─── 8 · EL NARRADOR ─── */
{ id: 'narrador', e: '🎙️', t: 'El narrador', d: 'Cuenta el decorado… ¡y la sorpresa!', min: 6, n: 5,
  bo: 'Tú eres el narrador. Cuenta el decorado que ves. Luego el profe pulsa ¡PUM! y sale una sorpresa. ¡Cuéntala!', boEn: 'You are the narrator. Describe the background. Then the teacher presses BOOM and a surprise appears. Tell it!', orden: 'Cuenta la escena',
  en: 'Say 3-4 background sentences (Era… Hacía… Estaba… Tenía…). Then the BOOM card: start with "De repente…".',
  nota: '<b>Objetivo: ganar hablando.</b> Ve cuatro dibujos de decorado (cuándo, tiempo, dónde, cómo estaba) y los cuenta en imperfecto. Luego tú pulsas <b>💥 ¡PUM!</b> y sale una sorpresa que tiene que contar en indefinido empezando por <b>De repente…</b>.<span class="guion">"Era de noche… hacía viento… estaba en el autobús… tenía sueño. Y de repente… ¡apareció un dragón!"</span><b>Cuenta como ✓:</b> tres decorados bien en imperfecto y el ¡PUM! en indefinido. 💡 enseña las frases (entonces no cuenta: que lo intente con la siguiente escena).',
  init(z) {
    const CU = [['🌙', 'Era de noche.'], ['🌅', 'Era muy temprano.'], ['🎄', 'Era Navidad.'], ['🎂', 'Era mi cumpleaños.'], ['📅', 'Era domingo.']];
    const TI = [['🥶', 'Hacía mucho frío.'], ['🥵', 'Hacía mucho calor.'], ['🌬️', 'Hacía viento.'], ['🌧️', 'Llovía mucho.'], ['❄️', 'Había nieve en la calle.']];
    const DO = [['🏠', 'Estaba en casa.'], ['🏕️', 'Estaba en un camping.'], ['🚌', 'Estaba en el autobús.'], ['🏊', 'Estaba en la piscina.'], ['🏰', 'Estaba en un castillo.']];
    const CO = [['😴', 'Tenía mucho sueño.'], ['😋', 'Tenía hambre.'], ['😨', 'Tenía miedo.'], ['😄', 'Estaba muy contento.'], ['🥱', 'Estaba aburrido.']];
    const PUMS = [['🐉', 'aparecer', 'De repente, apareció un dragón.'], ['📞', 'sonar', 'De repente, sonó el teléfono.'], ['🐒', 'entrar', 'De repente, entró un mono por la ventana.'], ['💡', 'tener', 'De repente, tuve una idea.'],
      ['🆘', 'decir', 'De repente, dije: «¡Socorro!».'], ['🏃', 'salir', 'De repente, salí corriendo.'], ['📸', 'hacer', 'De repente, hice una foto.'], ['🔊', 'oír', 'De repente, oí un ruido.'], ['🚪', 'ir', 'De repente, fui a la puerta.'], ['🌩️', 'empezar', 'De repente, empezó una tormenta.']];
    let n = 0, esc4 = null, sor = null, gir = false;
    const mazo = baraja(PUMS);
    z.innerHTML = '<div class="deco4" id="nd"></div><div class="sorpresa vacia" id="ns"><span class="e">❓</span><span class="v">¡PUM!</span></div>' +
      '<div class="ops"><button class="op" id="np">💡</button><button class="big" id="nb">💥 ¡PUM!</button><button class="op" id="nok" ' + SI + ' disabled>✓ ¡Lo contó!</button></div><div class="msg" id="nm"></div>';
    const nueva = () => {
      esc4 = [azar(CU), azar(TI), azar(DO), azar(CO)]; sor = null; $('#nok').disabled = true; $('#nd').classList.remove('pistas'); $('#nm').textContent = '';
      $('#nd').innerHTML = esc4.map((x, j) => '<div style="animation-delay:' + (j * .12) + 's">' + ['¿CUÁNDO?', '¿QUÉ TIEMPO?', '¿DÓNDE?', '¿CÓMO?'][j] + '<span class="e">' + x[0] + '</span><span class="t">' + marca(x[1].replace(/^(\S+)/, '{$1}')) + '</span></div>').join('');
      const s = $('#ns'); s.className = 'sorpresa vacia'; s.innerHTML = '<span class="e">❓</span><span class="v">¡PUM!</span>';
    };
    $('#np').onclick = () => { $('#nd').classList.add('pistas'); if (sor) $('#nm').innerHTML = '💡 ' + marca(sor[2].replace(/, (\p{L}+)/u, ', [$1]')); };
    $('#nb').onclick = () => {
      if (gir || sor || n >= 5) return; gir = true; const s = $('#ns'); s.className = 'sorpresa gira';
      const iv = setInterval(() => { const x = azar(PUMS); s.innerHTML = '<span class="e">' + x[0] + '</span><span class="v">' + x[1] + '</span>'; tono(700, 700, .03, 'square', .03); }, 80); TIMERS.push(iv);
      TIMERS.push(setTimeout(() => { clearInterval(iv); sor = mazo[n % mazo.length]; s.className = 'sorpresa'; s.innerHTML = '<span class="e">' + sor[0] + '</span><span class="v">' + sor[1] + '</span>'; tono(120, 60, .3, 'square', .2); gir = false; $('#nok').disabled = false; habla('De repente…'); }, REDUCE ? 50 : 1300));
    };
    $('#nok').onclick = () => { if (!sor || n >= 5) return; $('#nm').innerHTML = '✅ ' + marca(sor[2].replace(/, (\p{L}+)/u, ', [$1]')); n++; prog(n); sOk(); elogio(); $('#nok').disabled = true; if (n >= 5) TIMERS.push(setTimeout(() => cerrar('¡Cinco escenas narradas!'), 1600)); else TIMERS.push(setTimeout(nueva, 2200)); };
    window._nar = () => !!sor;
    nueva();
  } },

/* ─── 9 · ¿DÓNDE ESTABAS CUANDO…? ─── */
{ id: 'entrevista', e: '🎤', t: '¿Dónde estabas cuando…?', d: 'Preguntas de verdad: tú y el profe', min: 6, n: 6,
  bo: '¡Preguntas de verdad! Unas veces contestas tú; otras preguntas tú al profe y me lo cuentas.', boEn: 'Real questions! Sometimes you answer; sometimes you ask your teacher and tell me.', orden: '',
  en: 'Orange card: answer about you (estaba, tenía, hacía, era…). Blue card: ask your teacher, then tell Boli (el profe estaba… — the same form!).',
  nota: '<b>Objetivo:</b> conversación real con el decorado. <b>Tarjeta naranja 🙋:</b> tú preguntas, él contesta (<i>Estaba en…, Tenía siete años, Hacía sol</i>). <b>Tarjeta azul 👉:</b> él te pregunta, tú contestas y él se lo cuenta a Boli: <q>El profe estaba en la cocina.</q> ¡La forma no cambia!<span class="guion">"¿Cuántos años tenías cuando aprendiste a montar en bici? — Tenía… ¿Y dónde estabas? ¿Qué pasó?"</span>Las formas de tú (<i>estabas, tenías</i>) solo las lee. <b>Haz una repregunta con ¡PUM! en cada tarjeta:</b> <q>¿Y qué pasó?</q>',
  init(z) {
    const YO = baraja([['🚲', '¿Cuántos años tenías cuando aprendiste a montar en bici?', 'Tenía… años.'], ['🏠', '¿Dónde estabas cuando empezó esta clase?', 'Estaba en…'], ['🌦️', '¿Qué tiempo hacía cuando saliste de casa hoy?', 'Hacía…'],
      ['🏫', '¿Cómo era tu primer cole?', 'Era…'], ['🧸', '¿Qué había en tu habitación cuando eras pequeño?', 'Había…'], ['😨', '¿Dónde estabas la última vez que tuviste miedo?', 'Estaba en… y de repente…']]).slice(0, 3);
    const PR = baraja([['🍳', '¿Dónde estabas antes de la clase?', 'El profe estaba en…'], ['👶', '¿Cómo eras de pequeño?', 'El profe era…'], ['🌍', '¿Qué tiempo hacía ayer en tu ciudad?', 'En su ciudad hacía…'],
      ['🎒', '¿Cuántos años tenías en tu primer día de cole?', 'El profe tenía…'], ['🏡', '¿Qué había cerca de tu casa de pequeño?', 'Cerca de su casa había…']]).slice(0, 3);
    const T = [YO[0], PR[0], YO[1], PR[1], YO[2], PR[2]]; let i = 0, bloq = false;
    z.innerHTML = '<div class="carta-t" id="et"></div><div class="ops"><button class="op" id="ep">💡</button><button class="op" id="eok" ' + SI + '>✓ ¡Frase entera!</button></div>';
    const carga = () => { bloq = false; const yo = i % 2 === 0, c = T[i]; $('#et').className = 'carta-t ' + (yo ? 'yo' : 'pr');
      $('#et').innerHTML = '<div class="quien">' + (yo ? '🙋 El profe te pregunta' : '👉 Pregunta tú al profe… ¡y cuéntaselo a Boli!') + '</div><div style="font-size:80px;line-height:1">' + c[0] + '</div><div class="frase">' + c[1] + '</div><div class="ayuda" id="eh" style="display:none">💡 ' + c[2] + '</div>'; if (yo) habla(c[1]); };
    $('#ep').onclick = () => { const h = $('#eh'); if (h) h.style.display = 'block'; };
    $('#eok').onclick = () => { if (bloq || i >= 6) return; bloq = true; i++; prog(i); sOk(); if (i < 6) TIMERS.push(setTimeout(carga, 900)); else TIMERS.push(setTimeout(() => cerrar('¡Gran entrevista!'), 900)); };
    carga();
  } },

/* ─── 10 · MI ESCENA ─── */
{ id: 'escena', e: '🎬', t: 'Mi escena', d: 'Tu decorado y tu ¡PUM!', min: 6, n: 4,
  bo: '¡Ahora tu escena! Puede ser tu anécdota de la semana pasada. Elige el decorado, cuéntalo… ¡y luego el ¡PUM!!', boEn: 'Now your scene! It can be last week\'s story. Choose the background, say it… and then the BOOM!', orden: '',
  en: 'Four lines: when, weather, where / how you were, and what happened suddenly. Choose a sticker and say the sentence.',
  nota: '<b>Objetivo: la salida de la clase.</b> Cuatro frases: <b>tres de decorado</b> en imperfecto y <b>un ¡PUM!</b> en indefinido. Lo ideal es que sea el principio de su anécdota de la clase 3 (la del audio del inicio).<span class="guion">"Tu historia de la playa… ¿Qué día era? ¿Qué tiempo hacía? ¿Con quién estabas? ¿Y qué pasó de repente?"</span>Por cada línea: él toca una pegatina y dice la frase; tú pulsas ✓ cuando el verbo esté bien. <b>Cuenta como ✓:</b> imperfecto en las tres primeras (era, hacía / llovía / había, estaba / tenía) e indefinido en la cuarta. Si dice «estuve en la playa cuando…», repite tú <q>¿estaba?</q> y que lo vuelva a decir.',
  init(z) {
    const LIN = [['1 · 🎨 ¿Cuándo era?', 'Era…', ['🌙', '🌅', '☀️', '🎂', '🎄', '📅', '🏫', '🏖️']], ['2 · 🎨 ¿Qué tiempo hacía?', 'Hacía… / Llovía… / Había…', ['☀️', '🥶', '🥵', '🌬️', '🌧️', '❄️', '🌫️', '⛈️']],
      ['3 · 🎨 ¿Dónde estabas? ¿Cómo estabas?', 'Estaba en… / Tenía…', ['🏠', '🏖️', '🌲', '🏊', '🚗', '😴', '😨', '😄']], ['4 · 💥 ¿Qué pasó de repente?', 'De repente… (fui, hice, tuve, dije, oí…)', ['🐉', '🔊', '🐶', '🌊', '📱', '🎁', '💡', '🆘', '🏃', '🌧️']]];
    const el = [null, null, null, null]; let j = 0;
    z.innerHTML = '<input class="nombre-in" id="xt" placeholder="Título: Aquella noche…" style="max-width:none;margin-bottom:12px"><div id="xl"></div>' +
      '<div class="ops"><button class="op" id="xok" ' + SI + '>✓ ¡Frase buena!</button></div><div class="msg" id="xm"></div><div id="xv" style="margin-top:12px"></div>';
    const pinta = () => {
      $('#xl').innerHTML = LIN.map((l, k) => '<div class="linea-esc' + (k === j ? ' activa' : '') + (k < j ? ' lista' : '') + '"><span class="n">' + l[0] + '<br><small style="font-family:Nunito;font-weight:800;color:#6B7280">' + l[1] + '</small></span><span class="stk">' +
        l[2].map(s => '<button data-k="' + k + '"' + (k !== j ? ' disabled' : '') + ' class="' + (el[k] === s ? 'on' : '') + '">' + s + '</button>').join('') + '</span></div>').join('');
      $$('#xl .stk button').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (k !== j) return; el[k] = b.textContent; sPop(); boliDibuja(500); pinta(); });
      const fe = [0, 1, 2].map(k => el[k] || '❔');
      $('#xv').innerHTML = '<div class="escena-final">' + vineta2({ cap: ($('#xt') && $('#xt').value.trim().toUpperCase()) || 'MI ESCENA', c: '#FFF7D6', fe, pe: el[3] || '', ono: '¡PUM!', ft: '', pt: '' }, el[3] && j >= 4 ? 2 : 1, { estatica: true, sinPie: true }) + '</div>';
    };
    $('#xok').onclick = () => {
      if (j >= 4) return; if (!el[j]) { sMal(); $('#xm').textContent = '👆 Elige una pegatina.'; return; }
      sOk(); $('#xm').textContent = ''; j++; prog(j); pinta();
      if (j >= 4) { tono(120, 60, .3, 'square', .2); G.escena = { titulo: $('#xt').value.trim() || 'Mi escena', e: el.slice() }; confeti(40, ['🎬', '💥', '🎨', '⭐']); TIMERS.push(setTimeout(() => cerrar('¡Escena rodada!'), 1400)); }
    };
    $('#xt').addEventListener('input', pinta);
    pinta();
  } }
];

/* ════════ PLAN, CERTIFICADO Y ARRANQUE ════════ */
function planHTML() { return '<p><b>Ruta:</b> Cuento lo que pasó · <b>clase 4 de 6</b> · A2 · 9-11 años · <b>60 min</b>. Va después de <i>Un día me pasó algo</i> (irregulares) y antes de <i>Mi mejor historia</i> (integración).</p>' +
  '<p><b>Por qué existe esta clase:</b> la ruta enseñaba el indefinido (clases 1 y 3) y el imperfecto para hablar de <i>antes</i> (clase 2), pero nunca los dos <b>dentro de la misma historia</b>. Sin esta clase, la integración pediría algo que no se ha enseñado.</p>' +
  '<p><b>Objetivo (can-do):</b> empieza una historia pintando el decorado en imperfecto y sigue con lo que pasó de repente en indefinido.</p>' +
  '<p><b>Punto de lengua (uno):</b> 🎨 decorado = ' + FK.map(f => fd(F[f].f)).join(' ') + ' (una foto quieta: cuándo, tiempo, dónde, cómo estaba, edad) · 💥 ¡PUM! = ' + ['oí', 'apareció', 'fui', 'tuve', 'dije'].map(pm).join(' ') + ' (lo que pasa, con <i>de repente / entonces / al final</i>). En el decorado, yo y él son iguales (yo estaba, él estaba).</p>' +
  '<p><b>Sale pudiendo:</b> decir tres frases de decorado y un «de repente» sin mezclar (actividad 10).</p>' +
  '<table><tr><th>Min</th><th>Juego</th><th>Para qué</th></tr>' +
  [['0-3', 'Inicio: el audio de la clase 3', 'Descubrir que a su anécdota le falta el decorado'], ['3-10', '1 · Boli pinta el decorado', 'Ver las dos capas; la regla'], ['10-15', '2 · Lluvia de frases', 'Separar decorado y ¡PUM! con velocidad'],
   ['15-21', '3 · El interruptor', 'estaba / estuve, tenía / tuve, era / fue'], ['21-27', '4 · El director', 'Qué verbo de decorado va con qué (se puede saltar)'], ['27-33', '5 · La lupa', 'Los errores que va a cometer al contar'],
   ['33-40', '6 · Escucha y monta', 'Entender una historia con las dos capas'], ['40-45', '7 · Los gemelos', 'Las seis parejas de verbos (se puede saltar)'], ['45-51', '8 · El narrador', 'Ganar hablando: decorado + sorpresa'],
   ['51-57', '9 · ¿Dónde estabas cuando…?', 'Conversación de verdad'], ['57-60', '10 · Mi escena + certificado', '<b>Salida</b>']].map(r => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</table>' +
  '<p><b>Si la clase es de 50 minutos:</b> salta la 4 y la 7. <b>Con 40:</b> 1, 2, 3, 8 y 10.</p>' +
  '<h3>Lo que NO se corrige hoy</h3><p>El imperfecto progresivo (<i>estaba durmiendo</i>): si sale, felicítalo, pero no se enseña. Tampoco los plurales (<i>estábamos, fuimos</i>): la ruta trabaja yo y él / ella. Y «de repente» con <i>hubo</i>: no aparece.</p>' +
  '<h3>Repaso de la ruta</h3><p>Los regulares de la clase 1 son casi todos los ¡PUM! (oí, apareció, sonó, saltó). Los irregulares de la clase 3 salen en la 3, la 5, la 7 y la 8. El «antes» de la clase 2 (iba, decía) está en los gemelos.</p>' +
  '<h3>Sistemas</h3><p>Estrellas (10) y certificado. Sin sistema extra: la velocidad de la lluvia sube sola. Todo lo jugable sale al azar.</p>' +
  '<h3>Deber</h3><p>La tarea en PDF (<i>clase-fondo-y-accion-era-de-noche.pdf</i>): chuleta de las dos capas, trampas, código secreto y su anécdota de la clase 3 reescrita con decorado. Reto de voz: contar su escena en 30 segundos. La clase 5 empieza por ese audio.</p>'; }
function pintaCert() {
  const c = G.escena;
  $('#cert-caja').innerHTML = '<div class="t">Cuento lo que pasó · clase 4 de 6 · A2</div><h2>Certificado de director de escenas</h2><div>Este certificado es para</div><div class="nom">' + esc(S.nombre || '________') + '</div>' +
    '<div style="font-size:1.12rem;max-width:62ch;margin:0 auto">que ya pinta el decorado de una historia y luego cuenta lo que pasó de repente, sin mezclar los dos tiempos.</div>' +
    '<div class="lista">' + FK.map(f => '<span style="background:#fff">' + F[f].e + ' ' + fd(F[f].f) + '</span>').join('') + '</div>' +
    '<div class="lista"><span style="background:#FFF7D6">💥 De repente… ' + ['oí', 'apareció', 'sonó'].map(pm).join(' ') + '</span></div>' +
    '<div class="lista"><span style="background:#F3F4F6">⚽ jugué · comió</span><span style="background:#F3F4F6">🧸 antes iba · era</span><span style="background:#F3F4F6">✏️ fui · hice · tuve · estuve · dije</span></div>' +
    (c ? '<div style="font-family:Fredoka;font-size:1.3rem">🎬 «' + esc(c.titulo) + '»</div><div class="escena-final">' + vineta2({ cap: c.titulo.toUpperCase().slice(0, 28), c: '#FFF7D6', fe: c.e.slice(0, 3), pe: c.e[3], ono: '¡PUM!', ft: '', pt: '' }, 2, { estatica: true, sinPie: true }) + '</div>' : '') +
    (G.vueltas ? '<div>👯 Los gemelos, en <b>' + G.vueltas + '</b> vueltas</div>' : '') +
    '<div style="font-family:Fredoka;font-size:1.3rem">⭐ ' + S.est + ' / ' + N() + ' estrellas</div>' +
    '<div class="deber"><b>📝 Deber para la próxima clase</b><br>Haz la tarea en PDF. Al final, vuelve a escribir <b>tu anécdota de la clase 3</b>, pero ahora empieza con <b>tres frases de decorado</b> (Era… Hacía… Estaba…) y sigue con <b>De repente…</b><br>🎙️ Grábate contando tu escena en 30 segundos <b>sin leer el papel</b> y mándame el audio. ¡En la próxima clase la convertimos en tu mejor historia!</div>' +
    '<div class="noimp" style="margin-top:16px"><button class="big" onclick="window.print()">Imprimir 🖨️</button></div>';
}
$('#est-tot').textContent = N();
$('#boli-inicio').innerHTML = boliSVG(); $('#cara-menu').innerHTML = boliSVG();
$('#leyenda').innerHTML = FK.map(f => '<span class="ley" style="background:' + F[f].c + ';border-style:dashed">' + F[f].e + ' ' + F[f].f + '</span>').join('') + '<span class="ley" style="background:' + ACC + '">💥 ¡PUM! oí · fui · tuve</span>';
$('#b-profe').onclick = function () { const on = document.body.classList.toggle('profe-on'); this.setAttribute('aria-pressed', on); };
$('#b-en').onclick = function () { const on = document.body.classList.toggle('en-on'); this.setAttribute('aria-pressed', on); };
$('#b-son').onclick = function () { S.sonido = !S.sonido; this.setAttribute('aria-pressed', S.sonido); this.textContent = S.sonido ? '🔊' : '🔇'; if (!S.sonido) try { speechSynthesis.cancel(); } catch (e) {} };
$('#nombre').addEventListener('input', e => S.nombre = e.target.value.trim());
$('#c-forzar').onclick = () => { S.forzado = true; ir('cert'); };
$('#b-vamos').onclick = () => { ac(); habla(S.nombre ? '¡Hola, ' + S.nombre + '! ¡Luces, cámara… acción!' : '¡Luces, cámara… acción!'); ir('menu'); };
(function () { const t = $('#titulo'), txt = t.textContent; t.innerHTML = ''; let i = 0;
  txt.split(' ').forEach(w => { const pw = document.createElement('span'); pw.style.cssText = 'display:inline-block;white-space:nowrap;margin-right:.25em;animation:none';
    Array.from(w).forEach(l => { const s = document.createElement('span'); s.textContent = l; s.style.color = PAL[i % PAL.length]; s.style.animationDelay = (i++ * .08) + 's'; pw.appendChild(s); }); t.appendChild(pw); }); })();
