/* ════════ FICHAS ════════
   {vivía} imperfecto (antes y decorado) · [fui] indefinido (¡PUM!) · ~vivo~ presente (ahora) */
const FONDO_C = { era: '#FF6FB5', eran: '#FF6FB5', había: '#14B8C4', hacía: '#FFB020', estaba: '#2BC48A', tenía: '#3EA0FF', llovía: '#14B8C4', iba: '#FF5A5F', decía: '#C56BFF', vivía: '#8B5CF6', jugaba: '#8B5CF6', dibujaba: '#8B5CF6', celebraba: '#8B5CF6' };
const PUM_C = { fui: '#FF5A5F', fue: '#FF5A5F', hice: '#FFB020', hizo: '#FFB020', tuve: '#3EA0FF', tuvo: '#3EA0FF', estuve: '#2BC48A', estuvo: '#2BC48A', dije: '#C56BFF', dijo: '#C56BFF' };
const ACC = '#E11D48';
const fd = f => { const m = f.match(/^(.*?)(aba|ía|ían)$/i), c = FONDO_C[f.toLowerCase()] || '#8B5CF6';
  return '<span class="vb fd" style="background:' + c + '">' + (m ? m[1] + '<span class="tr">' + m[2] + '</span>' : f) + '</span>'; };
const pm = f => '<span class="vb pm" style="background:' + (PUM_C[f.toLowerCase()] || ACC) + '">' + f.slice(0, -1) + '<span class="tr">' + f.slice(-1) + '</span></span>';
const pr = f => '<span class="vb pr">' + f + '</span>';
const marca = t => esc(t).replace(/\{([^}]+)\}/g, (m, f) => fd(f)).replace(/\[([^\]]+)\]/g, (m, f) => pm(f)).replace(/~([^~]+)~/g, (m, f) => pr(f));
const limpio = t => String(t).replace(/[{}\[\]~]/g, '');
const SI = 'style="background:var(--ok);color:#fff"';

/* las cinco partes de una buena historia (la receta) */
const PARTES = [
  { id: 'antes', e: '🕰️', t: 'Antes', c: '#FFB4A2', ay: 'Cuando era pequeño… vivía… iba…', cl: 'clase 2' },
  { id: 'deco', e: '🎨', t: 'El decorado', c: '#9AD8FF', ay: 'Un día… Era… Hacía… Estaba…', cl: 'clase 4' },
  { id: 'pum', e: '💥', t: '¡PUM!', c: '#FFD166', ay: 'De repente… abrí, fui, hice…', cl: 'clases 1 y 3' },
  { id: 'prob', e: '😱', t: 'El problema', c: '#C7A8FF', ay: 'Entonces… tuve, dije, estuve…', cl: 'clase 3' },
  { id: 'fin', e: '🏁', t: 'Al final y ahora', c: '#7CE3B1', ay: 'Al final… Ahora…', cl: 'clase 2' }
];
const recetaHTML = (extra) => '<div class="receta">' + PARTES.map((p, k) => '<div style="--pc:' + p.c + ';animation-delay:' + (k * .1) + 's"><span class="e">' + p.e + '</span>' + p.t + '<small>' + (extra ? extra(k) : p.ay) + '</small></div>').join('') + '</div>';
/* las cuatro clases anteriores */
const CLASES = [
  { n: 1, e: '📸', t: 'La Cápsula del Sábado', c: '#FFB4A2', q: 'el pasado regular (jugué, comió)' },
  { n: 2, e: '📔', t: 'El Álbum de Ulo', c: '#9AD8FF', q: 'antes y ahora (era, iba, vivía)' },
  { n: 3, e: '✏️', t: 'Un día me pasó algo', c: '#FFD166', q: 'los rebeldes (fui, hice, tuve, estuve, dije)' },
  { n: 4, e: '🎬', t: 'Era de noche y… ¡PUM!', c: '#C7A8FF', q: 'decorado y ¡PUM! (estaba / estuve)' }
];

/* ════════════════════════════════════════════════════════════════
   LAS 8 ACTIVIDADES
   ════════════════════════════════════════════════════════════════ */
const ACTS = [
/* ─── 1 · LA RUEDA DE LA RUTA ─── */
{ id: 'rueda', e: '🎡', t: 'La rueda de la ruta', d: 'Un poco de cada clase', min: 6, n: 8,
  bo: '¡Calentamos! La rueda elige una clase de la ruta y te hace una pregunta. ¿Te acuerdas de todo?', boEn: 'Warm-up! The wheel picks a class from the route and asks you a question. Do you remember everything?', orden: 'Gira y contesta',
  en: 'Spin the wheel. It lands on one of the four classes. Choose the right verb.',
  nota: '<b>Objetivo:</b> calentar con las cuatro clases de la ruta mezcladas, para que entre en la historia con todo fresco. No se explica nada: si falla, la pantalla le dice de qué clase era.<span class="guion">"¡Ha caído en Ulo! ¿Te acuerdas? Antes… todos los días… ¿iba o fui?"</span><b>Criterio:</b> apunta qué clase falla dos veces: es lo que vigilas en la toma final. <b>Se puede saltar</b> si la clase es de 50 minutos.',
  init(z) {
    const BANCO = [
      [['Ayer yo ___ al fútbol con mi padre.', 'jugué', ['jugo', 'juego']], ['El sábado mi hermana ___ pizza.', 'comió', ['comí', 'come']], ['Anoche yo ___ con mis primos.', 'salí', ['salió', 'salgo']]],
      [['De pequeño, yo ___ en un piso.', 'vivía', ['viví', 'vivo']], ['Antes yo ___ al parque todos los días.', 'iba', ['fui', 'voy']], ['Cuando era pequeña, ___ el pelo largo.', 'tenía', ['tuve', 'tengo']]],
      [['El domingo yo ___ a la playa.', 'fui', ['fue', 'iba']], ['Mi madre ___ una tarta enorme.', 'hizo', ['hizó', 'hice']], ['La profe ___: «¡Silencio!».', 'dijo', ['dició', 'dije']]],
      [['___ de noche y de repente oí un ruido.', 'Era', ['Fue', 'Es']], ['Yo ___ en la cama cuando sonó el teléfono.', 'estaba', ['estuve', 'estoy']], ['Hacía sol y de repente ___ a llover.', 'empezó', ['empezaba', 'empieza']]]
    ];
    const usados = [[], [], [], []]; let n = 0, rot = 0, gir = false, actual = null, bloq = true;
    z.innerHTML = '<div class="rueda-zona"><div class="rueda-caja"><div class="rueda" id="rr">' + CLASES.map((c, k) => { const a = (k * 90 + 45) * Math.PI / 180; return '<span style="left:' + (50 + 30 * Math.sin(a)) + '%;top:' + (50 - 30 * Math.cos(a)) + '%;transform:translate(-50%,-50%)">' + c.e + '</span>'; }).join('') + '</div>' +
      '<div class="ops"><button class="big" id="rg">🎡 ¡Gira!</button></div></div><div class="panel"><div id="rc"></div><div class="frase" id="rq">¡Gira la rueda!</div><div class="ops" id="ro"></div><div class="msg" id="rm"></div></div></div>';
    $('#rg').onclick = () => {
      if (gir || !bloq || n >= 8) return; gir = true; $('#ro').innerHTML = ''; $('#rm').textContent = ''; $('#rc').innerHTML = '';
      let k = Math.floor(Math.random() * 4); if (usados[k].length >= 3) k = usados.findIndex(u => u.length < 3);
      rot += 1080 + ((360 - (k * 90 + 45)) - (rot % 360) + 360) % 360; $('#rr').style.transform = 'rotate(' + rot + 'deg)';
      for (let t = 0; t < 10; t++) TIMERS.push(setTimeout(() => tono(500 + t * 40, 500 + t * 40, .03, 'square', .04), t * 180));
      TIMERS.push(setTimeout(() => {
        gir = false; bloq = false; const libres = [0, 1, 2].filter(j => !usados[k].includes(j)); const j = azar(libres); usados[k].push(j); const it = BANCO[k][j]; actual = { k, it };
        $('#rc').innerHTML = '<span class="clase-tag" style="background:' + CLASES[k].c + '">' + CLASES[k].e + ' Clase ' + CLASES[k].n + ' · ' + CLASES[k].t + '</span>';
        $('#rq').innerHTML = esc(it[0]).replace('___', '<span class="aguj">?</span>');
        $('#ro').innerHTML = baraja([it[1]].concat(it[2])).map(o => '<button class="op" data-o="' + o + '">' + o + '</button>').join('');
        $$('#ro .op').forEach(b => b.onclick = () => {
          if (bloq) return;
          if (b.dataset.o !== it[1]) { sMal(); b.classList.add('no'); $('#rm').textContent = '🤔 Acuérdate: ' + CLASES[k].q + '.'; return; }
          bloq = true; sOk(); b.classList.add('si'); $('#rq').innerHTML = esc(it[0]).replace('___', '<b>' + it[1] + '</b>'); habla(it[0].replace('___', it[1])); n++; prog(n);
          if (n >= 8) TIMERS.push(setTimeout(() => cerrar('¡Ruta repasada!'), 1500));
        });
      }, REDUCE ? 60 : 2300));
    };
    window._rueda = () => actual && !bloq ? actual.it[1] : null;
  } },

/* ─── 2 · LA HISTORIA DE BOLI ─── */
{ id: 'modelo', e: '📖', t: 'La historia de Boli', d: 'Cinco partes: tócalas', min: 6, n: 5,
  bo: 'Te cuento mi mejor historia: ¡cómo llegué a la mochila de una niña! Tiene cinco partes. Tócalas en orden.', boEn: 'Here\'s my best story: how I ended up in a girl\'s backpack! It has five parts. Tap them in order.', orden: 'Toca y escucha',
  en: 'Tap each part of Boli\'s story. Listen and read it aloud. Look at the colours: dashed = how things were; block = what happened; grey = now.',
  nota: '<b>Objetivo:</b> ver una historia modelo con <b>las cinco partes</b> y los dos pasados en su sitio. Fíjate con él en las fichas: <b>discontinuas</b> = imperfecto (antes y decorado), <b>bloque</b> = indefinido (lo que pasó), <b>gris</b> = presente (ahora).<span class="guion">"¿Qué parte es esta? El decorado: era, hacía, había, estaba… Ahora léela tú."</span>Ojo en la parte 4: <i>estuve diez minutos sin dibujar</i> es ¡PUM! (cuenta cuánto duró), no decorado.<b>Criterio:</b> que lea cada parte en voz alta después de oírla. Al final sale la receta: déjala en pantalla un momento y pregúntale <q>¿Tu historia tiene las cinco?</q>',
  init(z) {
    const TX = ['Cuando {era} pequeño, {vivía} en un estuche muy oscuro. Todos los días {dibujaba} en el mismo cuaderno. ¡Qué aburrido!',
      'Un día de invierno, {era} muy temprano. {Hacía} mucho frío y {había} niebla en la ventana. Yo {estaba} solo en la mesa y {tenía} sueño.',
      'De repente, una niña [abrió] el estuche. Me [llevó] al cole y allí [hice] un dibujo enorme: ¡un dragón!',
      'Entonces [tuve] un problema: ¡mi punta [se rompió]! [Estuve] diez minutos sin dibujar. La niña [dijo]: «¡Tranquilo, Boli!».',
      'Al final, la niña me [sacó] punta y [terminé] el dragón. Ahora ~vivo~ en su mochila y ~dibujo~ historias todos los días.'];
    const vistos = new Set();
    z.innerHTML = '<div class="partes" id="mp">' + PARTES.map((p, k) => '<button style="--pc:' + p.c + '" data-k="' + k + '"><span class="e">' + p.e + '</span>' + (k + 1) + '. ' + p.t + '</button>').join('') + '</div><div id="mt"></div><div id="mr"></div>';
    $$('#mp button').forEach(b => b.onclick = () => {
      const k = +b.dataset.k; b.classList.add('visto'); boliDibuja(900);
      $('#mt').innerHTML = '<div class="panel texto-parte" style="--pc:' + PARTES[k].c + '"><div class="clase-tag" style="background:' + PARTES[k].c + '">' + PARTES[k].e + ' ' + PARTES[k].t + ' · ' + PARTES[k].cl + '</div><div class="frase">' + marca(TX[k]) + '</div></div>';
      TIMERS.push(setTimeout(() => habla(limpio(TX[k]), .88), 300)); vistos.add(k); prog(vistos.size);
      if (vistos.size === 5 && !$('#mr').innerHTML) TIMERS.push(setTimeout(() => { $('#mr').innerHTML = '<div class="orden" style="margin-top:14px">La receta</div>' + recetaHTML(); habla('Antes. El decorado. ¡Pum! El problema. Al final y ahora.'); TIMERS.push(setTimeout(() => cerrar('¡Ya tienes la receta!'), 5000)); }, 5000));
    });
  } },

/* ─── 3 · EL TREN DE LA HISTORIA ─── */
{ id: 'tren', e: '🚂', t: 'El tren de la historia', d: 'Engancha los vagones en orden', min: 6, n: 3,
  bo: 'Cada historia es un tren de cinco vagones. ¡Engánchalos en orden o el tren descarrila!', boEn: 'Each story is a five-carriage train. Hook them up in order or the train derails!', orden: 'Engancha en orden',
  en: 'Tap the carriages in order: before → background → BOOM → problem → ending and now.',
  nota: '<b>Objetivo:</b> reconocer las cinco partes en historias de otros niños. Las pistas para ordenar están en los verbos y en las palabras de arriba: <i>cuando era pequeño / un día / de repente / entonces / al final, ahora</i>.<span class="guion">"¿Qué vagón va detrás de la locomotora? El de antes: ¡cuando era pequeña!"</span>Cuando el tren está entero, <b>que lo lea entero en voz alta</b> y pulsa ✓. <b>Criterio:</b> lectura sin pararse en los verbos. <b>Se puede saltar</b> si la clase es de 50 minutos.',
  init(z) {
    const TR = baraja([
      ['🐕 El susto del perro', ['De pequeña, {tenía} miedo de los perros.', 'Un sábado, {hacía} sol y yo {estaba} en el parque.', 'De repente, un perro enorme [corrió] hacia mí.', 'Yo [dije]: «¡Socorro!» y [fui] detrás de un árbol.', 'Al final, el perro me [lamió] la mano. Ahora ~tengo~ un perro.']],
      ['❄️ La primera nieve', ['Cuando {era} pequeño, {vivía} en una ciudad sin nieve.', 'Un día de enero, {era} muy temprano y {hacía} mucho frío.', 'De repente, [abrí] la ventana: ¡todo blanco!', 'Entonces [hice] un muñeco de nieve, pero [tuve] mucho frío en las manos.', 'Al final, [estuve] toda la tarde en el sofá. Ahora ~me encanta~ la nieve.']],
      ['🎂 El cumple con lluvia', ['Antes, {celebraba} mi cumpleaños siempre en casa.', 'El año pasado, {era} mi cumpleaños y {llovía} mucho.', 'De repente, [sonó] el timbre: ¡mis amigos!', 'Mi madre [hizo] una tarta, pero el perro se la [comió].', 'Al final, mi padre [fue] a comprar pizza. Ahora ese ~es~ mi cumple favorito.']],
      ['🏊 La piscina', ['Cuando {tenía} seis años, no {sabía} nadar.', 'Un día de verano, {hacía} mucho calor y yo {estaba} en la piscina.', 'De repente, mi primo me [empujó] al agua.', 'Entonces [tuve] mucho miedo y [dije]: «¡Ayuda!».', 'Al final, [aprendí] a nadar ese verano. Ahora ~nado~ todos los sábados.']]
    ]).slice(0, 3);
    let k = 0, puestos = [], bloq;
    z.innerHTML = '<div class="frase" id="tt" style="margin-bottom:10px"></div><div class="via"><div class="tren" id="tv"></div></div><div class="cartas-t" id="tc"></div>' +
      '<div class="ops"><button class="op" id="tok" ' + SI + ' disabled>✓ ¡Lo leyó entero!</button></div><div class="msg" id="tm"></div>';
    const pinta = () => { const st = TR[k][1];
      $('#tv').innerHTML = '<span class="loco">🚂</span>' + [0, 1, 2, 3, 4].map(j => j < puestos.length ? '<div class="vagon" style="--pc:' + PARTES[j].c + '"><span class="t">' + PARTES[j].e + ' ' + PARTES[j].t + '</span>' + marca(st[puestos[j]]) + '</div>' : '<div class="vagon vacio">' + PARTES[j].e + '</div>').join(''); };
    const ronda = () => {
      bloq = false; puestos = []; $('#tt').textContent = TR[k][0]; $('#tm').textContent = ''; $('#tok').disabled = true;
      $('#tc').innerHTML = baraja([0, 1, 2, 3, 4]).map(j => '<button data-j="' + j + '">' + marca(TR[k][1][j]) + '</button>').join('');
      $$('#tc button').forEach(b => b.onclick = () => {
        if (bloq) return; const j = +b.dataset.j, sig = puestos.length;
        if (j !== sig) { sMal(); const v = $$('#tv .vagon')[sig]; if (v) { v.classList.add('descarrila'); setTimeout(() => pinta(), 600); } $('#tm').textContent = '🤔 Ahora toca: ' + PARTES[sig].e + ' ' + PARTES[sig].t + ' (' + PARTES[sig].ay + ')'; return; }
        sOk(); tono(300, 200, .1, 'square', .1); b.classList.add('usada'); puestos.push(j); pinta(); $('#tm').textContent = '';
        if (puestos.length === 5) { bloq = true; tono(600, 900, .4, 'sine', .15); $('#tm').textContent = '🚂 ¡Chu, chuuu! Ahora léelo entero en voz alta.'; $('#tok').disabled = false; habla(TR[k][1].map(limpio).join(' ')); }
      });
      pinta();
    };
    $('#tok').onclick = () => { if (!bloq) return; $('#tok').disabled = true; k++; prog(k); elogio(); if (k < TR.length) TIMERS.push(setTimeout(ronda, 900)); else TIMERS.push(setTimeout(() => cerrar('¡Tres trenes!'), 900)); };
    ronda();
  } },

/* ─── 4 · EL CUENTO CON AGUJEROS ─── */
{ id: 'agujeros', e: '🕳️', t: 'El cuento con agujeros', d: 'Doce huecos de toda la ruta', min: 8, n: 12,
  bo: '¡A mi cuento se le han caído doce verbos! Ponlos en su sitio, uno a uno.', boEn: 'My story has lost twelve verbs! Put them back, one by one.', orden: '¿Qué verbo va?',
  en: 'Fill each gap in order. Before / background → -aba, -ía. What happened → fui, oí, subí. Now → present.',
  nota: '<b>Objetivo:</b> comprobar la forma de las cuatro clases dentro de una historia larga. Cada hueco viene de una clase; al terminar sale un <b>diagnóstico</b>: cuántos acertó a la primera de cada clase.<span class="guion">"Cuando era pequeño… todos los veranos… ¿iba o fui? Lee la frase entera y decide."</span>No ayudes durante la actividad: el diagnóstico solo vale si lo hace solo.<b>Criterio:</b> si en una clase acierta 1 de 3 o menos, antes de la toma final haz dos minutos de esa clase (la tarjeta del diagnóstico te dice cuál). Si están todas en 2 o 3, adelante.',
  init(z) {
    const PZ = ['Cuando ', ['era', 'fui', 'soy', 2], ' pequeño, ', ['iba', 'fui', 'voy', 2], ' al campo todos los veranos con mis abuelos. Un día, ', ['era', 'fue', 'es', 4], ' muy temprano y ', ['hacía', 'hizo', 'hace', 4],
      ' mucho calor. Yo ', ['estaba', 'estuve', 'estoy', 4], ' en el jardín con mi primo. De repente, ', ['oí', 'oía', 'oigo', 1], ' un ruido raro en un árbol. ', ['Subí', 'Subía', 'Subo', 1], ' al árbol y ', ['encontré', 'encontraba', 'encuentro', 1],
      ' un gatito. Entonces ', ['tuve', 'tenía', 'tení', 3], ' una idea: ', ['fui', 'iba', 'fue', 3], ' a la casa y ', ['dije', 'decía', 'dijo', 3], ': «¡Abuela, un gato!». Al final, mi abuela dijo que sí. Ahora el gato ', ['vive', 'vivía', 'vivió', 2], ' con nosotros.'];
    const H = PZ.filter(x => Array.isArray(x)); const ok1 = { 1: 0, 2: 0, 3: 0, 4: 0 }, tot = { 1: 0, 2: 0, 3: 0, 4: 0 }; H.forEach(h => tot[h[3]]++);
    let i = 0, fallo = false, bloq = false;
    const fichaDe = (h, f) => h[3] === 1 || h[3] === 3 ? pm(f) : (h[3] === 2 && h === H[H.length - 1]) ? pr(f) : fd(f);
    z.innerHTML = '<div class="cuento" id="ac"></div><div class="ops" id="ao"></div><div class="msg" id="am"></div><div id="ad"></div>';
    const pinta = () => { let hi = 0;
      $('#ac').innerHTML = PZ.map(x => { if (!Array.isArray(x)) return esc(x); const j = hi++; return j < i ? '<span class="aguj lleno">' + fichaDe(x, x[0]) + '</span>' : '<span class="aguj' + (j === i ? ' activo' : '') + '">' + (j === i ? '?' : '&nbsp;') + '</span>'; }).join('');
      if (i < H.length) { $('#ao').innerHTML = baraja(H[i].slice(0, 3)).map(o => '<button class="op" data-o="' + o + '">' + o + '</button>').join('');
        $$('#ao .op').forEach(b => b.onclick = () => resp(b)); } else $('#ao').innerHTML = ''; };
    const resp = b => {
      if (bloq) return; const h = H[i];
      if (b.dataset.o !== h[0]) { sMal(); fallo = true; b.classList.add('no'); $('#am').textContent = '🤔 Lee la frase otra vez, desde el principio.'; return; }
      bloq = true; sOk(); if (!fallo) ok1[h[3]]++; fallo = false; $('#am').textContent = ''; i++; prog(i); pinta(); bloq = false;
      if (i >= H.length) {
        G.diag = ok1; habla(limpio(PZ.map(x => Array.isArray(x) ? x[0] : x).join('')), .9);
        $('#ad').innerHTML = '<div class="orden" style="margin-top:12px;font-size:clamp(22px,3.4vw,32px)">A la primera</div><div class="diag">' + CLASES.map(c => '<div style="background:' + c.c + '">' + c.e + ' Clase ' + c.n + '<b>' + ok1[c.n] + ' / ' + tot[c.n] + '</b><small>' + c.q + '</small></div>').join('') + '</div>';
        TIMERS.push(setTimeout(() => cerrar('¡Cuento completo!'), 7000));
      }
    };
    window._aguj = () => H[i] && H[i][0];
    pinta();
  } },

/* ─── 5 · LAS CARTAS DEL CUENTACUENTOS ─── */
{ id: 'cartas', e: '🃏', t: 'Las cartas del cuentacuentos', d: 'Tres cartas, una historia', min: 9, n: 3,
  bo: 'Saca tres cartas: ¿quién?, ¿dónde? y ¿qué problema? Con eso inventas una historia corta. ¡El profe escucha!', boEn: 'Draw three cards: who?, where? and what problem? Make up a short story. Your teacher listens!', orden: 'Saca e inventa',
  en: 'Tell a short story with the three cards: the background (era, hacía, estaba), what happened (de repente…) and the ending (al final…).',
  nota: '<b>Objetivo: ganar hablando.</b> Una historia inventada de tres o cuatro frases con las tres capas. Si sale un personaje (<i>mi abuelo, un pirata</i>), el ¡PUM! va en él / ella: <i>fue, hizo, tuvo, dijo</i>. El decorado no cambia (<i>estaba</i>).<span class="guion">"Un pirata… en el cole… un fantasma. ¡Venga! Era… estaba… de repente… al final…"</span>Mientras habla, <b>marca lo que oigas</b> en los tres botones. ✓ se activa cuando están los tres. Si falta uno, haz una sola repregunta (<q>¿Y cómo terminó?</q>).',
  init(z) {
    const QU = [['🙋', 'yo'], ['👴', 'mi abuelo'], ['🏴‍☠️', 'un pirata'], ['🐶', 'mi perro'], ['👩‍🚀', 'una astronauta'], ['🧒', 'mi mejor amiga']];
    const DO = [['🏖️', 'en la playa'], ['🏰', 'en un castillo'], ['🚀', 'en el espacio'], ['🏫', 'en el cole'], ['🌲', 'en el bosque'], ['🛒', 'en el súper']];
    const PB = [['🦈', 'un tiburón'], ['⛈️', 'una tormenta'], ['👻', 'un fantasma'], ['🕳️', 'un agujero'], ['🍰', 'una tarta gigante'], ['🐝', 'una abeja']];
    let n = 0, mano = null; const marc = { deco: false, pum: false, fin: false };
    z.innerHTML = '<div class="tres-cartas" id="cm"></div><div class="ops"><button class="big" id="cs">🃏 Sacar cartas</button></div>' +
      '<div class="checks" id="ck"><button data-c="deco" aria-pressed="false">🎨 decorado</button><button data-c="pum" aria-pressed="false">💥 ¡PUM!</button><button data-c="fin" aria-pressed="false">🏁 final</button></div>' +
      '<div class="ops"><button class="op" id="cp">💡</button><button class="op" id="cok" ' + SI + ' disabled>✓ ¡Historia completa!</button></div><div class="msg" id="cx"></div>';
    const vacias = () => { $('#cm').innerHTML = ['¿QUIÉN?', '¿DÓNDE?', '¿QUÉ PROBLEMA?'].map(l => '<div class="cc"><span class="lbl">' + l + '</span><span class="e">❓</span></div>').join(''); };
    const pintaCk = () => { $$('#ck button').forEach(b => b.setAttribute('aria-pressed', marc[b.dataset.c])); $('#cok').disabled = !(mano && marc.deco && marc.pum && marc.fin); };
    $('#cs').onclick = () => {
      if (mano || n >= 3) return; mano = [azar(QU), azar(DO), azar(PB)]; Object.keys(marc).forEach(k => marc[k] = false); pintaCk(); $('#cx').textContent = '';
      $('#cm').innerHTML = mano.map((m, j) => '<div class="cc gira" style="animation-delay:' + (j * .15) + 's"><span class="lbl">' + ['¿QUIÉN?', '¿DÓNDE?', '¿QUÉ PROBLEMA?'][j] + '</span><span class="e">' + m[0] + '</span><span class="v">' + m[1] + '</span></div>').join('');
      sPop(); habla(mano.map(m => m[1]).join('… '));
    };
    $$('#ck button').forEach(b => b.onclick = () => { if (!mano) return; marc[b.dataset.c] = !marc[b.dataset.c]; sPop(); pintaCk(); });
    $('#cp').onclick = () => { if (!mano) return; const yo = mano[0][1] === 'yo', su = yo ? 'Yo' : mano[0][1].charAt(0).toUpperCase() + mano[0][1].slice(1);
      $('#cx').innerHTML = '💡 ' + marca('{Era} de noche. ' + su + ' {estaba} ' + mano[1][1] + '. De repente, [apareció] ' + mano[2][1] + '. ' + (yo ? 'Yo [dije]' : su + ' [dijo]') + ': «¡Socorro!». Al final…'); };
    $('#cok').onclick = () => { if ($('#cok').disabled || n >= 3) return; n++; prog(n); sOk(); elogio(); confeti(16, ['🃏', '⭐', '📖']); mano = null; $('#cok').disabled = true; if (n >= 3) TIMERS.push(setTimeout(() => cerrar('¡Tres historias inventadas!'), 1500)); else TIMERS.push(setTimeout(() => { vacias(); Object.keys(marc).forEach(k => marc[k] = false); pintaCk(); $('#cx').textContent = ''; }, 1200)); };
    vacias(); pintaCk();
  } },

/* ─── 6 · LAS PREGUNTAS INCÓMODAS ─── */
{ id: 'incomodas', e: '🎤', t: 'Las preguntas incómodas', d: 'Tu historia: ¿aguantas las preguntas?', min: 7, n: 6,
  bo: 'Cuéntale al profe tu historia, en corto. Luego te hace preguntas incómodas. ¡Contesta con frase entera!', boEn: 'Tell your teacher your story, briefly. Then they\'ll ask you tricky questions. Answer with a full sentence!', orden: '',
  en: 'Answer about YOUR story. Each card shows which layer you need: 🎨 background, 💥 what happened, 🕰️ before, 🏁 ending.',
  nota: '<b>Objetivo:</b> las tres preguntas incómodas de la regla de integración, y alguna más. Primero él cuenta su historia en corto (la del inicio). Después, <b>tú lees cada tarjeta</b> como pregunta sobre su historia. Cada una obliga a usar una capa (está escrito en la tarjeta).<span class="guion">"Vale, el perro te persiguió… pero ¿qué tiempo hacía? ¿Y cuántos años tenías?"</span><b>✓</b> si contesta con frase entera y el verbo en el tiempo bueno. <b>🔁 Otra vez</b> no cuenta: reformula tú la pregunta y que lo intente de nuevo. Lo que conteste aquí lo puede meter en la toma final.',
  init(z) {
    const DEC = [['🌡️', '¿Qué tiempo hacía?', 'Hacía…'], ['🎂', '¿Cuántos años tenías?', 'Tenía… años.'], ['📍', '¿Dónde estabas exactamente?', 'Estaba en…'], ['👀', '¿Quién estaba contigo?', 'Estaba con…'], ['🕘', '¿Qué hora era, más o menos?', 'Era por la mañana / tarde / noche.']];
    const PUM = [['➡️', '¿Y qué hiciste justo después?', 'Después, hice / fui…'], ['💬', '¿Qué dijiste en ese momento?', 'Dije: «…»'], ['😬', '¿Tuviste miedo?', 'Sí, tuve… / No, no tuve…'], ['🚪', '¿Adónde fuiste?', 'Fui a…']];
    const OTR = [['🧒', '¿Cómo eras entonces?', 'Era… Tenía…', '🕰️ antes'], ['🏁', '¿Cómo terminó?', 'Al final…', '🏁 al final'], ['🔄', '¿Y ahora? ¿Es igual que antes?', 'Ahora…', '🏁 ahora']];
    const T = baraja(baraja(DEC).slice(0, 2).map(x => x.concat('🎨 decorado')).concat(baraja(PUM).slice(0, 2).map(x => x.concat('💥 ¡PUM!'))).concat(baraja(OTR).slice(0, 2)));
    let i = 0, bloq = false;
    z.innerHTML = '<div class="incomoda" id="it"></div><div class="ops"><button class="op" id="ip">💡</button><button class="op" id="iot">🔁 Otra vez</button><button class="op" id="iok" ' + SI + '>✓ ¡Respuesta buena!</button></div><div class="msg" id="im"></div>';
    const carga = () => { bloq = false; const c = T[i]; $('#im').textContent = '';
      $('#it').innerHTML = '<div class="quien" style="font-family:Fredoka;font-size:1.2rem">🎤 Pregunta ' + (i + 1) + ' de 6</div><div style="font-size:80px;line-height:1">' + c[0] + '</div><div class="frase" style="color:#fff;text-shadow:2px 2px 0 #000">' + c[1] + '</div><span class="capa-i">' + c[3] + '</span><div class="ayuda" id="ih" style="display:none">💡 ' + c[2] + '</div>'; habla(c[1]); };
    $('#ip').onclick = () => { const h = $('#ih'); if (h) h.style.display = 'block'; };
    $('#iot').onclick = () => { sMal(); $('#im').textContent = '🔁 Otra vez: ¡frase entera!'; };
    $('#iok').onclick = () => { if (bloq || i >= 6) return; bloq = true; i++; prog(i); sOk(); if (i < 6) TIMERS.push(setTimeout(carga, 900)); else TIMERS.push(setTimeout(() => cerrar('¡Seis preguntas aguantadas!'), 900)); };
    carga();
  } },

/* ─── 7 · MI PLAN ─── */
{ id: 'miplan', e: '🗺️', t: 'Mi plan', d: 'Planea tu historia con pegatinas', min: 6, n: 5,
  bo: 'Antes de rodar, el plan. Para cada parte de tu historia, elige una pegatina y los verbos que vas a usar.', boEn: 'Before filming, the plan. For each part of your story, choose a sticker and the verbs you\'ll use.', orden: 'Planea tu historia',
  en: 'For each part: choose a sticker and tap the verbs you will use. Say the sentence out loud.',
  nota: '<b>Objetivo:</b> que planee su historia de verdad sin escribirla: <b>pegatinas y verbos</b>, no frases. Si escribe frases, en la toma las leerá.<span class="guion">"¿Cómo eras antes? Elige una pegatina. ¿Qué verbos vas a usar? ¿Era? ¿Vivía? Dímelo en una frase."</span>Por cada fila: elige pegatina, toca uno o dos verbos, <b>dice la frase en voz alta</b> y tú pulsas ✓. Los verbos son una sugerencia: si usa otro bien, vale.<b>Criterio:</b> que en la fila del ¡PUM! y la del problema haya al menos dos rebeldes (fui, hice, tuve, estuve, dije).',
  init(z) {
    const STK = [['👶', '🏠', '🏙️', '🧸', '😴', '😨', '⚽', '🐶'], ['🌙', '☀️', '🥶', '🌧️', '🏖️', '🌲', '🏫', '🎂'], ['🐉', '🔊', '🐶', '🌊', '📱', '🎁', '🚪', '🏃'], ['😱', '🤕', '💡', '🆘', '🌩️', '🕳️', '🐝', '😭'], ['🏆', '😂', '🏠', '❤️', '🍕', '🎉', '😴', '🙂']];
    const VBS = [['era', 'vivía', 'iba', 'tenía', 'jugaba'], ['era', 'hacía', 'había', 'estaba', 'tenía'], ['fui', 'hice', 'abrí', 'oí', 'encontré', 'salí'], ['tuve', 'dije', 'estuve', 'fue'], ['al final', 'ahora']];
    const plan = PARTES.map(() => ({ e: null, v: [] })); let j = 0;
    z.innerHTML = '<div id="pl"></div><div class="ops"><button class="op" id="pok" ' + SI + '>✓ ¡Lo dijo!</button></div><div class="msg" id="pm"></div>';
    const ficha = (k, v) => k === 4 ? (v === 'ahora' ? pr(v) : v) : k >= 2 ? pm(v) : fd(v);
    const pinta = () => {
      $('#pl').innerHTML = PARTES.map((p, k) => '<div class="plan-fila' + (k === j ? ' activa' : '') + (k < j ? ' lista' : '') + '" style="--pc:' + p.c + '"><span class="n">' + p.e + ' ' + p.t + '<small>' + p.ay + '</small></span><div><div class="stk">' +
        STK[k].map(s => '<button data-k="' + k + '"' + (k !== j ? ' disabled' : '') + ' class="' + (plan[k].e === s ? 'on' : '') + '">' + s + '</button>').join('') + '</div><div class="vbs">' +
        VBS[k].map(v => '<button data-k="' + k + '" data-v="' + v + '"' + (k !== j ? ' disabled' : '') + ' class="' + (plan[k].v.includes(v) ? 'on' : '') + '">' + v + '</button>').join('') + '</div></div></div>').join('');
      $$('#pl .stk button').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (k !== j) return; plan[k].e = b.textContent; sPop(); boliDibuja(500); pinta(); });
      $$('#pl .vbs button').forEach(b => b.onclick = () => { const k = +b.dataset.k, v = b.dataset.v; if (k !== j) return; const a = plan[k].v; a.includes(v) ? a.splice(a.indexOf(v), 1) : a.push(v); sPop(); habla(v); pinta(); });
    };
    $('#pok').onclick = () => {
      if (j >= 5) return; if (!plan[j].e) { sMal(); $('#pm').textContent = '👆 Elige una pegatina.'; return; }
      sOk(); $('#pm').textContent = ''; j++; prog(j); pinta();
      if (j >= 5) { G.plan = plan.map(p => ({ e: p.e, v: p.v.slice() })); confeti(30, ['🗺️', '⭐', '✏️']); TIMERS.push(setTimeout(() => cerrar('¡Plan listo!'), 1300)); }
    };
    window._plan = () => j;
    pinta();
  } },

/* ─── 8 · ¡ACCIÓN! MI MEJOR HISTORIA ─── */
{ id: 'tomas', e: '🎬', t: '¡Acción! Mi mejor historia', d: 'Dos tomas de un minuto', min: 10, n: 2,
  bo: '¡Luces, cámara…! Toma 1 con tu plan delante. Toma 2… ¡sin plan! Intenta llegar a un minuto.', boEn: 'Lights, camera…! Take 1 with your plan. Take 2… without it! Try to reach one minute.', orden: '',
  en: 'Tell your whole story. Take 1: you can look at your plan. Take 2: the plan is hidden. Aim for 60 seconds.',
  nota: '<b>Objetivo: la salida de la clase y de la ruta.</b> Su historia entera, dos veces. <b>Sistema extra de esta clase: el cronómetro</b> (solo aquí). La barra se pone amarilla al llegar a 60 segundos.<b>Cómo se hace:</b> (1) pulsa ▶ y él habla sin parar; tú <b>no interrumpes</b>; (2) mientras habla, marca la rúbrica; (3) ⏹ al terminar y ✓ guarda la toma. En la toma 2 el plan se tapa solo.<span class="guion">"Toma uno. Tienes tu plan delante. Cuéntamela entera. ¡Acción!"</span>Entre toma y toma, <b>una sola corrección</b>: la más importante de la rúbrica. Normalmente la toma 2 es más larga y mejor: díselo.<b>Rúbrica:</b> solo marca lo que oyes completo. «Casi» no cuenta.',
  init(z) {
    const RUB = [['🕰️', 'Antes: una frase con era / vivía / iba / tenía'], ['🎨', 'Decorado: dos frases (era, hacía, estaba, había, tenía)'], ['💥', 'Tres acciones en indefinido'], ['✏️', 'Dos rebeldes sin error (fui, hice, tuve, estuve, dije)'], ['🔀', 'No mezcla: ni «de repente sonaba» ni «estuve en la cama cuando…»'], ['🏁', 'Al final… y ahora…']];
    let toma = 0, t0 = 0, seg = 0, iv = null, corriendo = false; let rub = RUB.map(() => false); G.tomas = G.tomas || [];
    const planMini = () => G.plan ? G.plan.map((p, k) => PARTES[k].e + p.e).join(' ') : PARTES.map(p => p.e).join(' ');
    z.innerHTML = '<div class="toma"><div><div class="reloj"><div class="claqueta" id="tc"></div><div class="seg" id="ts">0</div><div class="barra" id="tb"><i></i></div><div class="ops"><button class="big" id="tgo">▶ ¡Acción!</button><button class="big" id="tst" style="background:#fff">⏹ Corten</button></div></div>' +
      '<div class="mini-plan" id="tp" style="margin-top:12px"></div><div class="tomas-res" id="tr"></div></div>' +
      '<div class="rubrica"><h3>📋 Rúbrica (la marca el profe)</h3><div id="trb"></div><div class="ops"><button class="op" id="tok" ' + SI + '>✓ Guardar la toma</button></div></div></div>';
    const pintaRub = () => { $('#trb').innerHTML = RUB.map((r, k) => '<button data-k="' + k + '" aria-pressed="' + rub[k] + '"><span class="c">' + (rub[k] ? '✅' : '⬜') + '</span>' + r[0] + ' ' + r[1] + '</button>').join('');
      $$('#trb button').forEach(b => b.onclick = () => { const k = +b.dataset.k; rub[k] = !rub[k]; sPop(); pintaRub(); }); };
    const pintaT = () => { $('#ts').textContent = seg; const b = $('#tb'); b.querySelector('i').style.width = Math.min(100, seg / 60 * 100) + '%'; b.classList.toggle('meta', seg >= 60); };
    const prepara = () => { seg = 0; corriendo = false; rub = RUB.map(() => false); pintaT(); pintaRub();
      $('#tc').textContent = '🎬 TOMA ' + (toma + 1) + (toma === 0 ? ' · con plan' : ' · ¡sin plan!'); $('#tp').textContent = planMini(); $('#tp').classList.toggle('tapado', toma > 0);
      $('#tr').innerHTML = G.tomas.map((x, k) => '<span>Toma ' + (k + 1) + ': ⏱️ ' + x.seg + ' s · ✅ ' + x.ok + ' / 6</span>').join(''); };
    $('#tgo').onclick = () => { if (corriendo || toma >= 2) return; corriendo = true; ac(); tono(120, 60, .25, 'square', .2); t0 = performance.now() - seg * 1000;
      iv = setInterval(() => { seg = Math.floor((performance.now() - t0) / 1000); pintaT(); if (seg === 60) { sEstrella(); elogio('¡1 minuto!'); } }, 250); TIMERS.push(iv); };
    $('#tst').onclick = () => { if (!corriendo) return; corriendo = false; clearInterval(iv); tono(300, 150, .2, 'square', .1); };
    $('#tok').onclick = () => {
      if (toma >= 2) return; if (corriendo) { corriendo = false; clearInterval(iv); }
      G.tomas.push({ seg, ok: rub.filter(Boolean).length, rub: rub.slice() }); toma++; prog(toma); sOk(); confeti(24, ['🎬', '⭐', '🍿']);
      if (toma >= 2) { prepara(); TIMERS.push(setTimeout(() => cerrar('¡Dos tomas! ¡Historia rodada!'), 1500)); } else { prepara(); bo('¡Toma 1 guardada! Ahora la toma 2… ¡sin plan!', 'Take 1 saved! Now take 2… without the plan!'); }
    };
    SALIR = () => clearInterval(iv);
    prepara();
  } }
];

/* ════════ PLAN, CERTIFICADO Y ARRANQUE ════════ */
function planHTML() { return '<p><b>Ruta:</b> Cuento lo que pasó · <b>clase 5 de 6</b> · A2 · 9-11 años · <b>60 min</b>. <b>Integración</b>: no hay gramática nueva. Va después de <i>Era de noche y… ¡PUM!</i> y antes de la evaluación.</p>' +
  '<p><b>Objetivo (can-do):</b> cuenta durante un minuto una historia suya de verdad con los dos pasados en su sitio y contesta tres preguntas incómodas sobre ella.</p>' +
  '<p><b>Qué se junta:</b> ' + CLASES.map(c => c.e + ' clase ' + c.n + ': ' + c.q).join(' · ') + '.</p>' +
  '<p><b>La receta (las cinco partes):</b></p>' + recetaHTML(k => PARTES[k].cl) +
  '<table style="margin-top:12px"><tr><th>Min</th><th>Juego</th><th>Para qué</th></tr>' +
  [['0-2', 'Inicio: el audio de la clase 4', 'Saber cuál es su historia'], ['2-8', '1 · La rueda de la ruta', 'Calentar con las cuatro clases (se puede saltar)'], ['8-14', '2 · La historia de Boli', 'Una historia modelo y la receta'],
   ['14-20', '3 · El tren de la historia', 'Reconocer las cinco partes (se puede saltar)'], ['20-28', '4 · El cuento con agujeros', 'La forma, con diagnóstico por clase'], ['28-37', '5 · Las cartas del cuentacuentos', 'Ganar hablando: historias cortas inventadas'],
   ['37-44', '6 · Las preguntas incómodas', 'Aguantar repreguntas sobre su historia'], ['44-50', '7 · Mi plan', 'Planear con pegatinas, sin escribir'], ['50-60', '8 · ¡Acción! + certificado', '<b>Salida</b>: dos tomas de un minuto']].map(r => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</table>' +
  '<p><b>Si la clase es de 50 minutos:</b> salta la 1 y la 3. <b>Nunca</b> la 8: es la razón de la clase.</p>' +
  '<h3>Si el diagnóstico de la 4 sale bajo en una clase</h3><p>Clase 1 (regulares): dos minutos de «¿-é o -í?» de <i>La Cápsula</i>. Clase 2 (antes): la carrera del álbum de <i>Ulo</i>. Clase 3 (rebeldes): la caza de la trampa de <i>Un día me pasó algo</i>. Clase 4 (decorado): el interruptor de <i>Era de noche</i>. No más de dos minutos: hoy es para contar.</p>' +
  '<h3>Lo que NO se corrige hoy</h3><p>Los plurales (<i>fuimos, estábamos</i>), el vocabulario que le falte y el orden de las frases. Durante las tomas no se interrumpe nunca: una corrección entre toma y toma, la más importante.</p>' +
  '<h3>Sistemas</h3><p>Estrellas (8) y certificado. Sistema extra: <b>el cronómetro</b>, solo en la 8.</p>' +
  '<h3>Deber</h3><p>La tarea en PDF (<i>clase-mi-mejor-historia.pdf</i>): repaso de la receta, cuento con agujeros, código secreto y su historia escrita en ocho o diez frases. Reto de voz: su historia en un minuto, sin papel. Es el ensayo de la evaluación (clase 6).</p>'; }
function pintaCert() {
  const t = G.tomas && G.tomas.length ? G.tomas.reduce((a, b) => (b.ok > a.ok || (b.ok === a.ok && b.seg > a.seg)) ? b : a) : null;
  $('#cert-caja').innerHTML = '<div class="t">Cuento lo que pasó · clase 5 de 6 · A2</div><h2>Certificado de cuentacuentos</h2><div>Este certificado es para</div><div class="nom">' + esc(S.nombre || '________') + '</div>' +
    '<div style="font-size:1.12rem;max-width:62ch;margin:0 auto">que ya cuenta una historia suya de principio a fin: cómo era antes, el decorado, lo que pasó de repente y cómo terminó.</div>' +
    recetaHTML(k => G.plan ? '<span style="font-size:1.8rem">' + G.plan[k].e + '</span>' + (G.plan[k].v.length ? '<br>' + G.plan[k].v.join(' · ') : '') : PARTES[k].ay) +
    (t ? '<div style="font-family:Fredoka;font-size:1.3rem">🎬 Su mejor toma: ⏱️ <b>' + t.seg + ' segundos</b> · ✅ ' + t.ok + ' de 6</div>' : '') +
    '<div class="lista"><span style="background:#fff">🕰️ antes ' + ['era', 'vivía', 'iba'].map(fd).join(' ') + '</span><span style="background:#fff">🎨 ' + ['hacía', 'estaba', 'tenía'].map(fd).join(' ') + '</span><span style="background:#fff">💥 ' + ['fui', 'hice', 'tuve', 'dije'].map(pm).join(' ') + '</span></div>' +
    '<div style="font-family:Fredoka;font-size:1.3rem">⭐ ' + S.est + ' / ' + N() + ' estrellas</div>' +
    '<div class="deber"><b>📝 Deber: ¡la próxima clase es la evaluación!</b><br>Haz la tarea en PDF. Al final, escribe <b>tu mejor historia en ocho o diez frases</b>, con las cinco partes.<br>🎙️ Grábate contándola en <b>un minuto, sin leer el papel</b>, y mándame el audio. Así llegas a la evaluación con la historia lista.</div>' +
    '<div class="noimp" style="margin-top:16px"><button class="big" onclick="window.print()">Imprimir 🖨️</button></div>';
}
$('#est-tot').textContent = N();
$('#boli-inicio').innerHTML = boliSVG(); $('#cara-menu').innerHTML = boliSVG();
$('#leyenda').innerHTML = PARTES.map(p => '<span class="ley" style="background:' + p.c + ';color:#141826;text-shadow:none">' + p.e + ' ' + p.t + '</span>').join('');
$('#b-profe').onclick = function () { const on = document.body.classList.toggle('profe-on'); this.setAttribute('aria-pressed', on); };
$('#b-en').onclick = function () { const on = document.body.classList.toggle('en-on'); this.setAttribute('aria-pressed', on); };
$('#b-son').onclick = function () { S.sonido = !S.sonido; this.setAttribute('aria-pressed', S.sonido); this.textContent = S.sonido ? '🔊' : '🔇'; if (!S.sonido) try { speechSynthesis.cancel(); } catch (e) {} };
$('#nombre').addEventListener('input', e => S.nombre = e.target.value.trim());
$('#c-forzar').onclick = () => { S.forzado = true; ir('cert'); };
$('#b-vamos').onclick = () => { ac(); habla(S.nombre ? '¡Hola, ' + S.nombre + '! ¡Hoy cuentas tu mejor historia!' : '¡Hoy cuentas tu mejor historia!'); ir('menu'); };
(function () { const t = $('#titulo'), txt = t.textContent; t.innerHTML = ''; let i = 0;
  txt.split(' ').forEach(w => { const pw = document.createElement('span'); pw.style.cssText = 'display:inline-block;white-space:nowrap;margin-right:.25em;animation:none';
    Array.from(w).forEach(l => { const s = document.createElement('span'); s.textContent = l; s.style.color = PAL[i % PAL.length]; s.style.animationDelay = (i++ * .08) + 's'; pw.appendChild(s); }); t.appendChild(pw); }); })();
