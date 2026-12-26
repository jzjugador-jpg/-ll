
/* ════════════════════════════════════════════════════════════════
   CLASE 3 · ES ALTO, TIENE EL PELO RIZADO
   ════════════════════════════════════════════════════════════════ */
const MENU_HOLA = '¡Plim busca actores para su película! Elige un juego. 🎬';
const G = {};   // lo que se guarda para el certificado
const CARPETA = 'fotos/clase-describir-plim-es-alto-tiene-el-pelo-rizado/';

const ACTS = [
/* ─── 1 · EL CÁSTING ─── */
{ id: 'casting', e: '🎬', t: 'El cásting de Plim', d: 'Mira, toca y escucha', min: 6, c: '#C8B6FF', n: 6,
  bo: '¡Hago una película y necesito actores! Toca a cada persona.', boEn: "I'm making a film and I need actors! Tap each person.", orden: 'Toca y escucha',
  en: 'Tap each actor. Listen: ES is for the whole person, TIENE is for a part or a thing.',
  nota: '<b>Objetivo:</b> ver el contraste antes de explicarlo. Cada actor sale descrito con <b>ES</b> (morado) y <b>TIENE</b> (naranja).<span class="guion">"Plim busca actores. Toca a Lucía… Es alta. Tiene el pelo rizado. Repite conmigo."</span>Al terminar sale la regla: <b>ES = cómo es la persona entera · TIENE = una parte del cuerpo o una cosa</b>. Que la diga con sus palabras (en inglés si quiere).<b>Criterio:</b> que repita cada frase. Si en el cuarto actor ya dice él «es» o «tiene» antes que Plim, quita el sonido. Los actores salen al azar cada vez.',
  init(z) {
    const gente = []; while (gente.length < 6) { const p = personaAzar(gente.length % 2 ? 'f' : 'm', gente.map(x => x.nom)); gente.push(p); }
    const vistos = new Set();
    z.innerHTML = '<div class="duo"><div class="pcards" id="cg" style="grid-template-columns:repeat(3,minmax(0,1fr))"></div><div class="panel"><div id="cp"><div class="msg" style="color:#7B76A8">👆 Toca un actor</div></div></div></div><div id="cr"></div>';
    $('#cg').innerHTML = gente.map((p, i) => '<button class="pcard" data-i="' + i + '">' + personaSVG(p) + '<div class="nomc">' + p.nom + '</div></button>').join('');
    $$('#cg .pcard').forEach(b => b.onclick = () => {
      const p = gente[+b.dataset.i]; sPop();
      $('#cp').innerHTML = '<div class="retrato" style="max-width:200px">' + personaSVG(p, { regla: true }) + '</div><h3 style="margin:6px 0">' + p.nom + '</h3><div class="desc">' + describe(p).map((f, j) => '<span class="linea-d" style="animation-delay:' + (j * .35) + 's">' + f.html + '</span>').join('') + '</div>';
      habla(p.nom + '. ' + textoP(p)); vistos.add(p.nom); b.style.outline = '5px solid var(--sol)'; prog(vistos.size);
      if (vistos.size === 6 && !$('#cr').innerHTML) TIMERS.push(setTimeout(() => {
        $('#cr').innerHTML = '<div class="panel" style="margin-top:14px"><div class="frase">' + esChip('ES') + ' = la persona entera <span style="font-size:.7em">(alto, baja, fuerte, joven, mayor)</span></div>' +
          '<div class="frase" style="margin-top:8px">' + tieneChip('TIENE') + ' = una parte o una cosa <span style="font-size:.7em">(el pelo, los ojos, gafas, barba)</span></div></div>';
        habla('Es: la persona entera. Tiene: una parte o una cosa.'); TIMERS.push(setTimeout(() => cerrar('¡Seis actores!'), 5000));
      }, 2200));
    });
  } },

/* ─── 2 · LOS IMANES ─── */
{ id: 'imanes', e: '🧲', t: 'Los imanes', d: '¡De pie! ¿ES o TIENE?', min: 5, c: '#FFB8D9', n: 10,
  bo: 'Cada palabra va a su imán. ¿ES o TIENE?', boEn: 'Each word goes to its magnet. ES or TIENE?', orden: '¡De pie! ¿ES o TIENE?',
  en: 'Stand up! ES: stretch your whole body. TIENE: touch the part. Then tap the magnet.',
  nota: '<b>Objetivo:</b> decidir rápido. Truco para él: <b>si lleva el / los, o es una cosa → TIENE</b>.<span class="guion">"Alta… ¿es alta o tiene alta? ¡Es alta!"</span><b>Momento de pie:</b> que se levante. Con ES estira todo el cuerpo (¡la persona entera!); con TIENE se toca la parte (el pelo, los ojos) o hace las gafas con los dedos. Lo hace antes de pulsar.<b>Criterio:</b> cuando la palabra se pegue, que diga la frase entera: <q>Es fuerte. Tiene gafas.</q> Si falla dos seguidas, vuelve al cartel de la actividad 1.',
  init(z) {
    const ES = ['alto', 'alta', 'baja', 'bajo', 'fuerte', 'joven', 'mayor'], TI = ['el pelo rizado', 'gafas', 'barba', 'los ojos verdes', 'el pelo largo', 'el pelo liso', 'los ojos marrones', 'el pelo corto'];
    const IT = baraja(baraja(ES).slice(0, 5).map(w => [w, 'es']).concat(baraja(TI).slice(0, 5).map(w => [w, 'tiene']))); let i = 0, bloq = false;
    z.innerHTML = '<div style="text-align:center;min-height:90px"><span class="palabra-vuela" id="pv"></span></div><div class="imanes"><button class="iman es" data-k="es"><span class="u">🧲</span><h3>ES</h3><div class="pegadas" id="pe"></div></button><button class="iman tiene" data-k="tiene"><span class="u">🧲</span><h3>TIENE</h3><div class="pegadas" id="pt"></div></button></div><div class="msg" id="im" style="text-align:center"></div>';
    const muestra = () => { bloq = false; const w = $('#pv'); w.className = 'palabra-vuela'; w.textContent = IT[i][0]; habla(IT[i][0]); };
    $$('.iman').forEach(b => b.onclick = () => {
      if (bloq) return; const it = IT[i];
      if (b.dataset.k !== it[1]) { sMal(); b.style.animation = 'fallo .4s'; setTimeout(() => b.style.animation = '', 450); $('#im').textContent = it[1] === 'tiene' ? '¿Es una parte o una cosa?' : '¿Es toda la persona?'; return; }
      bloq = true; sOk(); b.classList.remove('tira'); void b.offsetWidth; b.classList.add('tira'); $('#pv').classList.add(it[1] === 'es' ? 'izq' : 'der');
      const f = (it[1] === 'es' ? 'Es ' : 'Tiene ') + it[0] + '.'; $('#im').innerHTML = (it[1] === 'es' ? esChip('Es') : tieneChip('Tiene')) + ' ' + it[0] + '.'; habla(f);
      setTimeout(() => { $(it[1] === 'es' ? '#pe' : '#pt').insertAdjacentHTML('beforeend', '<span>' + it[0] + '</span>'); }, 450);
      i++; prog(i); if (i < IT.length) TIMERS.push(setTimeout(muestra, 1500)); else TIMERS.push(setTimeout(() => cerrar('¡Imanes llenos!'), 1500));
    });
    muestra();
  } },

/* ─── 3 · ¿QUIÉN ES? ─── */
{ id: 'quien', e: '🔎', t: '¿Quién es?', d: 'Escucha y encuentra', min: 6, c: '#BFE6FF', n: 8,
  bo: 'Escucha bien. ¿Quién es?', boEn: 'Listen carefully. Who is it?', orden: 'Escucha y toca',
  en: 'Listen to the description and tap the right person.',
  nota: '<b>Objetivo:</b> entender una descripción de oído. Plim da solo las pistas justas para que haya una única persona posible (se calculan solas).<span class="guion">"Escucha a Plim… ¿Quién es? Ahora dímelo tú: es alto, tiene…"</span><b>Criterio:</b> después de acertar, que repita la descripción. Si falla dos veces, pulsa 🔊 otra vez y señala las personas una a una preguntando <q>¿Tiene gafas?</q>',
  init(z) {
    let r = 0, gente, obj, pistas, bloq;
    z.innerHTML = '<div style="text-align:center"><button class="big lila" id="qo">🔊 Otra vez</button><div class="desc" id="qd" style="margin-top:8px;min-height:1.4em;color:#fff"></div></div><div class="pcards seis" id="qg" style="margin-top:12px"></div>';
    const frase = () => pistas.map(k => RASGOS[k].t(obj, true)).join('. ') + '.';
    const ronda = () => {
      bloq = false; gente = []; while (gente.length < 6) gente.push(personaAzar(azar(['m', 'f']), gente.map(x => x.nom)));
      obj = azar(gente); pistas = pistasUnicas(obj, gente, 3); if (!pistas) return ronda();
      $('#qd').textContent = '❓'; $('#qg').innerHTML = gente.map((p, i) => '<button class="pcard" data-i="' + i + '">' + personaSVG(p) + '</button>').join('');
      $$('#qg .pcard').forEach(b => b.onclick = () => toca(+b.dataset.i, b)); setTimeout(() => habla(frase()), 400);
    };
    const toca = (i, b) => {
      if (bloq) return;
      if (gente[i] !== obj) { sMal(); b.classList.add('malo'); setTimeout(() => b.classList.remove('malo'), 450); return; }
      bloq = true; b.classList.add('bien'); sOk(); elogio(); $('#qd').textContent = frase() + ' ¡Es ' + obj.nom + '!'; habla('¡Es ' + obj.nom + '!');
      r++; prog(r); if (r < 8) TIMERS.push(setTimeout(ronda, 2600)); else TIMERS.push(setTimeout(() => cerrar('¡Buen detective!'), 2000));
    };
    $('#qo').onclick = () => habla(frase()); ronda();
  } },

/* ─── 4 · LA MÁQUINA DE PERSONAS ─── */
{ id: 'maquina', e: '🕹️', t: 'La máquina de personas', d: 'Tú dictas, el profe construye', min: 7, c: '#7ED957', n: 4,
  bo: 'Mira el modelo y díctaselo al profe. ¡El profe no lo ve!', boEn: 'Look at the model and dictate it. Your teacher cannot see it!', orden: 'Tú dictas, el profe construye',
  en: 'Describe the model. Your teacher builds the person with the machine.',
  nota: '<b>Objetivo: ganar hablando.</b> Él dicta con es / tiene; tú construyes con los botones. Haz como que no ves el modelo.<span class="guion">"No veo nada… ¿Cómo es? ¿Es alto o bajo? ¿Tiene gafas?"</span><b>Construye solo lo que diga.</b> Si dice «es gafas», pon cara rara: <q>¿Es gafas? ¿Qué es eso?</q> y que se corrija. Debajo va saliendo la descripción bien escrita de tu persona.<b>Criterio:</b> la ronda se cierra sola cuando tu persona es igual al modelo. Los modelos salen al azar.',
  init(z) {
    let r = 0, meta, P, hecho;
    z.innerHTML = '<div class="lab"><div><div class="objetivo-card"><div style="font-family:Fredoka;font-size:1.3rem">🎯 El modelo</div><div id="mm" style="max-width:220px;margin:0 auto"></div></div>' +
      '<div class="retrato" style="max-width:220px;margin-top:10px" id="mw"></div><div class="desc" id="md" style="background:#fff;border-radius:18px;padding:8px 12px;margin-top:8px;font-size:clamp(16px,2.2vw,20px)"></div></div><div class="panel" id="mc"></div></div>';
    const nueva = () => {
      hecho = false; meta = personaAzar(); P = { nom: '?', g: meta.g, alt: 'alto', fuerte: false, edad: 'joven', largo: 'corto', tipo: 'liso', pc: 'negro', oc: 'marrón', gafas: false, barba: false, piel: meta.piel, ropa: meta.ropa };
      window._meta = meta; $('#mm').innerHTML = personaSVG(meta); pinta(); maquinaPersona($('#mc'), P, pinta);
    };
    const pinta = () => {
      $('#mw').innerHTML = personaSVG(P); $('#md').innerHTML = describe(P).map(f => f.html).join(' ');
      if (!hecho && mismaPersona(P, meta)) { hecho = true; r++; prog(r); sOk(); elogio(); confeti(14); bo('¡Igual que el modelo!', 'Just like the model!'); if (r >= 4) TIMERS.push(setTimeout(() => cerrar('¡Cuatro personas construidas!'), 1500)); else TIMERS.push(setTimeout(nueva, 2400)); }
    };
    nueva();
  } },

/* ─── 5 · EL DETECTOR ─── */
{ id: 'detector', e: '🚨', t: 'El detector de errores', d: 'Contra el reloj: ¿bien o mal?', min: 5, c: '#FF9F1C', n: 10,
  bo: 'Mi robot escribe frases… ¡y a veces se equivoca!', boEn: 'My robot writes sentences… and sometimes gets them wrong!', orden: '¿Bien o mal?',
  en: 'Is the sentence right? Look at the picture: ES or TIENE? alto or alta?',
  nota: '<b>Objetivo:</b> detectar los dos errores de la salida: <b>«es el pelo largo»</b> y <b>«tiene alto»</b>, y la concordancia de la clase 2 (<i>Lucía es alto</i>). <b>Sistema extra de esta clase: el reloj</b> (solo aquí).<span class="guion">"¡Rápido! ¿Bien o mal? Si está mal, dila bien."</span>Reloj: <button class="mini-btn" onclick="RELOJ=12">🐢 12 s</button> <button class="mini-btn" onclick="RELOJ=8">8 s</button> <button class="mini-btn" onclick="RELOJ=5">⚡ 5 s</button><b>Criterio:</b> si acierta 9-10, repítelo con 5 s otro día. Si falla más de 3, vuelve a los imanes.',
  init(z) {
    let i = 0, ok = 0, bloq, raf, fr;
    z.innerHTML = '<div class="duo"><div class="retrato" id="dr" style="max-width:220px"></div><div class="panel"><div class="frase" id="df"></div><div class="reloj"><i id="dt"></i></div>' +
      '<div class="ops"><button class="op" id="dsi" style="background:var(--ok);color:#fff">✅ Bien</button><button class="op" id="dno" style="background:var(--mal);color:#fff">🚨 Mal</button></div><div class="msg" id="dm"></div><div class="msg" id="dk" style="font-size:1rem;color:#7B76A8"></div></div></div>';
    const malas = (p, f) => {
      if (f.k === 'es' && f.rasgo === 'alt') return azar([f.txt.replace('Es ', 'Tiene '), 'Es ' + (p.g === 'f' ? p.alt : p.alt.slice(0, -1) + 'a') + '.']);
      if (f.k === 'es') return f.txt.replace('Es ', 'Tiene ');
      return f.txt.replace('Tiene ', 'Es ');
    };
    const ronda = () => {
      bloq = false; const p = personaAzar(); const f = azar(describe(p)); const buena = Math.random() < .5;
      fr = { p, bien: buena, txt: buena ? f.txt : malas(p, f), sol: f.txt };
      $('#dr').innerHTML = personaSVG(p, { nombre: true }); $('#df').textContent = p.nom + ': ' + fr.txt; $('#dm').textContent = ''; habla(p.nom + '. ' + fr.txt);
      const t0 = performance.now(), dur = RELOJ * 1000;
      const tick = now => { const k = Math.max(0, 1 - (now - t0) / dur); const bar = $('#dt'); if (!bar) return; bar.style.width = (k * 100) + '%'; if (k <= 0) resp(null); else { raf = requestAnimationFrame(tick); TIMERS.push(raf); } };
      raf = requestAnimationFrame(tick); TIMERS.push(raf);
    };
    const resp = v => {
      if (bloq) return; bloq = true; cancelAnimationFrame(raf);
      if (v === fr.bien) { ok++; sOk(); $('#dm').innerHTML = fr.bien ? '✅ ¡Correcto!' : '🚨 ¡Pillado! → ' + fr.sol; if (!fr.bien) habla(fr.sol); }
      else { sMal(); $('#dm').innerHTML = (v === null ? '⏰ ¡Tiempo! ' : '🙈 ') + (fr.bien ? 'Estaba bien.' : 'Lo bueno: ' + fr.sol); }
      i++; prog(i); $('#dk').textContent = 'aciertos: ' + ok + ' / ' + i;
      if (i < 10) TIMERS.push(setTimeout(ronda, 2400)); else TIMERS.push(setTimeout(() => cerrar(ok + ' de 10'), 1800));
    };
    $('#dsi').onclick = () => resp(true); $('#dno').onclick = () => resp(false); ronda();
  } },

/* ─── 6 · LA FRASE EN PIEZAS ─── */
{ id: 'piezas', e: '🧩', t: 'La frase en piezas', d: 'Monta la frase de la foto', min: 6, c: '#2EC4B6', n: 6,
  bo: 'Monta la frase. ¡Ojo con las piezas trampa!', boEn: 'Build the sentence. Watch out for trap pieces!', orden: 'Monta la frase',
  en: 'Tap the pieces in order to describe the person. Some pieces are traps.',
  nota: '<b>Objetivo:</b> escribir la frase entera con el verbo bueno y la terminación buena. Las piezas trampa son el otro verbo y la otra terminación (alto / alta).<span class="guion">"Mira la foto. ¿Empieza con Es o con Tiene?"</span><b>Criterio:</b> que lea la frase al terminar. Si se equivoca dos veces en la misma, pulsa tú la primera pieza.',
  init(z) {
    let r = 0, obj, toks, puestas;
    z.innerHTML = '<div class="duo"><div class="retrato" id="fr" style="max-width:220px"></div><div class="panel"><div class="montaje" id="fm"></div><div class="piezas" id="fp"></div><div class="ops"><button class="op" id="fb">⌫</button><button class="op" id="fok" style="background:var(--ok);color:#fff">✓ Comprobar</button></div><div class="msg" id="fmsg"></div></div></div>';
    const ronda = () => {
      const p = personaAzar(); const F = describe(p); obj = r % 2 === 0 ? F[0] : azar(F.slice(2));
      toks = obj.txt.replace('.', '').split(' ');
      const trampa = [obj.k === 'es' ? 'Tiene' : 'Es'];
      if (obj.rasgo === 'alt') trampa.push(p.g === 'f' ? p.alt : p.alt.slice(0, -1) + 'a');
      window._obj = obj; puestas = []; $('#fr').innerHTML = personaSVG(p, { nombre: true }); $('#fmsg').textContent = '';
      const todas = baraja(toks.map((t, j) => ({ t, j })).concat(trampa.map(t => ({ t, j: -1 }))));
      $('#fp').innerHTML = todas.map((o, n) => '<button class="pieza ' + (o.t === 'Es' ? 'es-p' : o.t === 'Tiene' ? 'tiene-p' : '') + '" data-n="' + n + '">' + o.t + '</button>').join('');
      $('#fp').dataset.todas = JSON.stringify(todas);
      $$('#fp .pieza').forEach(b => b.onclick = () => { b.classList.add('usada'); puestas.push(+b.dataset.n); sPop(); monta(); });
      monta();
    };
    const monta = () => { const todas = JSON.parse($('#fp').dataset.todas); $('#fm').innerHTML = puestas.map(n => '<span class="pieza">' + todas[n].t + '</span>').join('') || '<span style="color:#A59DCB">👆 toca las piezas</span>'; };
    $('#fb').onclick = () => { const n = puestas.pop(); if (n === undefined) return; $('#fp .pieza[data-n="' + n + '"]').classList.remove('usada'); monta(); };
    $('#fok').onclick = () => {
      const todas = JSON.parse($('#fp').dataset.todas); const txt = puestas.map(n => todas[n].t).join(' ');
      if (txt + '.' === obj.txt || txt === obj.txt.replace('.', '')) { sOk(); elogio(); $('#fmsg').innerHTML = obj.html; habla(obj.txt); r++; prog(r); if (r < 6) TIMERS.push(setTimeout(ronda, 2000)); else TIMERS.push(setTimeout(() => cerrar('¡Seis frases montadas!'), 1600)); }
      else { sMal(); $('#fmsg').textContent = puestas.some(n => todas[n].j === -1) ? '¡Has usado una pieza trampa! 🪤' : 'Revisa el orden 🤔'; }
    };
    ronda();
  } },

/* ─── 7 · MI FAMILIA DE VERDAD ─── */
{ id: 'familia', e: '👨‍👩‍👧', t: 'Mi gente de verdad', d: 'Describe a dos personas de tu vida', min: 8, c: '#FFE08A', n: 6,
  bo: '¡Ahora personas de verdad! ¿A quién describimos?', boEn: 'Now real people! Who shall we describe?', orden: 'Dos personas de tu vida',
  en: 'Choose two real people (family, friends). Dictate them to your teacher, then say three sentences about each.',
  nota: '<b>Objetivo: la salida de la clase.</b> Dos personas de su vida, tres frases cada una, sin «es el pelo largo» ni «tiene alto».<b>Fotos:</b> si te ha mandado fotos, guárdalas como <code>fotos/clase-describir-plim-es-alto-tiene-el-pelo-rizado/persona1.jpg</code> y <code>persona2.jpg</code> (ver LEEME). Salen al lado del dibujo; sin fotos, solo el dibujo. <b>O toca el recuadro 📷</b> y elige una foto en el momento (por ejemplo, la que te mandó por el chat): se ve al instante y no se guarda.<span class="guion">"¿Quién es la primera persona? ¿Tu madre? ¿Cómo es? Yo la construyo."</span>Primero él dicta y tú construyes. Después pulsas «¡A describir!» y cuenta tres frases sin mirar; tú pulsas ✓ en cada una.<b>Cuenta como ✓:</b> es + adjetivo / tiene + parte + adjetivo con la terminación bien.',
  init(z) {
    let k = 0, ok = 0, P;
    z.innerHTML = '<div class="lab"><div><input class="nombre-in" id="gn" placeholder="¿Quién es? (mi madre…)" style="font-size:1.2rem;margin-bottom:8px"><div class="duo" style="grid-template-columns:1fr 1fr"><div class="retrato" id="gr"></div><div class="retrato" id="gf" style="display:grid;place-items:center;min-height:120px"><span style="color:#7B76A8;font-size:.9rem">📷 foto (opcional)</span></div></div><div class="desc" id="gd" style="background:#fff;border-radius:18px;padding:8px 12px;margin-top:8px;font-size:clamp(16px,2.2vw,20px)"></div></div>' +
      '<div class="panel" id="gc"></div></div><div class="ops"><button class="op" id="gya" style="background:var(--lila,#9B6BFF);color:#fff">¡A describir! ▶</button><button class="op" id="gok" style="background:var(--ok);color:#fff;display:none">✓ ¡Lo dijo! (<span id="gnum">0</span>/3)</button></div>';
    const nueva = () => {
      P = { nom: '', g: 'f', alt: 'alto', fuerte: false, edad: 'joven', largo: 'corto', tipo: 'liso', pc: 'negro', oc: 'marrón', gafas: false, barba: false, piel: azar(PIEL), ropa: azar(ROPA) };
      $('#gn').value = ''; $('#gok').style.display = 'none'; $('#gya').style.display = ''; ok = 0; $('#gnum').textContent = 0;
      $('#gf').innerHTML = '<img src="' + CARPETA + 'persona' + (k + 1) + '.jpg" alt="" style="max-width:100%;border-radius:14px" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{textContent:\'📷 foto (opcional)\',style:\'color:#7B76A8;font-size:.9rem\'}))">';
      maquinaPersona($('#gc'), P, pinta); $('#gc').insertAdjacentHTML('afterbegin', '<div class="mq-fila"><span class="mq-lbl">⚧</span><button class="mq-op" data-g="m">chico / hombre</button><button class="mq-op on" data-g="f">chica / mujer</button></div>');
      $$('#gc [data-g]').forEach(b => b.onclick = () => { P.g = b.dataset.g; $$('#gc [data-g]').forEach(x => x.classList.toggle('on', x === b)); pinta(); });
      pinta(); bo(k === 0 ? '¿Quién es la primera persona? Díctasela al profe.' : '¡Muy bien! Ahora la segunda persona.', k === 0 ? 'Who is the first person?' : 'Now the second person.');
    };
    const pinta = () => { $('#gr').innerHTML = personaSVG(P); $('#gd').innerHTML = describe(P).map(f => f.html).join(' '); };
    /* la foto también se puede elegir en el momento (no se guarda): tocar el recuadro */
    const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.style.display = 'none'; z.appendChild(fi);
    $('#gf').style.cursor = 'pointer'; $('#gf').title = 'Toca para elegir una foto'; $('#gf').onclick = () => fi.click();
    fi.onchange = () => { const f = fi.files[0]; if (f) $('#gf').innerHTML = '<img src="' + URL.createObjectURL(f) + '" alt="" style="max-width:100%;border-radius:14px">'; fi.value = ''; };
    $('#gya').onclick = () => { P.nom = $('#gn').value.trim() || (k ? 'la segunda persona' : 'la primera persona'); $('#gya').style.display = 'none'; $('#gok').style.display = ''; bo('¡Cuéntame cómo es ' + P.nom + '! Tres frases.', 'Tell me what they look like! Three sentences.'); };
    $('#gok').onclick = () => {
      ok++; $('#gnum').textContent = ok; prog(k * 3 + ok); sOk();
      if (ok >= 3) { (G.gente = G.gente || []).push(Object.assign({}, P)); k++; if (k >= 2) TIMERS.push(setTimeout(() => cerrar('¡Dos personas descritas!'), 1000)); else { elogio(); TIMERS.push(setTimeout(nueva, 1600)); } }
    };
    nueva();
  } },

/* ─── 8 · TU ÍDOLO ─── */
{ id: 'idolo', e: '🌟', t: 'Tu ídolo secreto', d: 'Descríbelo… ¡el profe adivina!', min: 6, c: '#FFC9A8', n: 3,
  bo: 'Piensa en una persona famosa. ¡No digas el nombre!', boEn: "Think of a famous person. Don't say the name!", orden: '¿Quién es tu ídolo?',
  en: 'Think of a famous person (a footballer, a singer, a YouTuber…). Describe them; your teacher guesses.',
  nota: '<b>Objetivo:</b> describir a alguien real que le importa (futbolistas, youtubers…). Tú adivinas.<span class="guion">"Piensa en alguien famoso. No me digas quién es. ¿Es alto? ¿Tiene barba?"</span>Pulsa ✓ por cada frase buena. Intenta adivinar después de la tercera (y si lo sabes antes, ¡haz como que no!). Al final escribe el nombre: va al certificado.<b>Criterio:</b> si solo dice el nombre del equipo o de la canción, recuérdale: <q>Cómo es por fuera.</q>',
  init(z) {
    let n = 0;
    z.innerHTML = '<div class="panel"><div style="font-size:120px;line-height:1">🤫</div><div class="frase" id="ia">' + esChip('Es') + ' … · ' + tieneChip('Tiene') + ' …</div><div class="ops"><button class="op" id="iok" style="background:var(--ok);color:#fff">✓ ¡Una frase buena!</button></div>' +
      '<div id="ifin" style="display:none;margin-top:10px"><input class="nombre-in" id="inom" placeholder="¿Quién era?" style="font-size:1.3rem"><div class="ops"><button class="op" id="iver">🎉 ¡Era…!</button></div></div></div>';
    $('#iok').onclick = () => { if (n >= 3) return; n++; prog(n); sOk(); $('#ia').innerHTML = '⭐'.repeat(n) + ' ' + ['¡Una pista!', '¡Dos pistas!', '¡Tres pistas! Profe: ¿quién es?'][n - 1]; if (n === 3) $('#ifin').style.display = ''; };
    $('#iver').onclick = () => { if (n < 3) return; G.idolo = $('#inom').value.trim() || '¡un secreto!'; confeti(30); cerrar('¡Era ' + G.idolo + '!'); };
  } },

/* ─── 9 · PLIM SE DISFRAZA ─── */
{ id: 'disfraz', e: '🥸', t: 'Plim se disfraza', d: 'Gafas, barba, colores… ¡dilo todo!', min: 5, c: '#9BE7C4', n: 6,
  bo: '¡Me disfrazo! ¿Cómo soy ahora?', boEn: "I'm dressing up! What do I look like now?", orden: 'Describe a Plim',
  en: 'Plim changes. Describe him with tiene + colours and sizes from lessons 1 and 2.',
  nota: '<b>Objetivo:</b> la <b>reaparición forzada</b> de las clases 1 y 2: Plim lleva colores y tamaños, y además gafas, barba o pelo rizado.<span class="guion">"Plim tiene… las orejas grandes y rojas, tiene gafas…"</span><b>Cuenta como ✓:</b> tres rasgos seguidos con la concordancia bien. Pulsa 👀 para ver el modelo escrito si se atasca.',
  init(z) {
    let r = 0, cfg, ex;
    z.innerHTML = '<div class="lab"><div class="stage"><div class="plim-box" id="pd"></div></div><div class="panel"><div class="frase" id="pdt" style="font-size:clamp(20px,3vw,28px);min-height:3em">Plim tiene…</div><div class="ops"><button class="op" id="pdv">👀</button><button class="op" id="pdok" style="background:var(--ok);color:#fff">✓ ¡Lo dijo!</button></div></div></div>';
    const pl = nuevoPlim($('#pd'));
    const ronda = () => {
      pl.reset(); pl.sinColor(); cfg = cfgAzar(2); const cols = {}; baraja(ORDEN).slice(0, 2).forEach(k => cols[k] = azar(COLS));
      Object.keys(cfg).forEach(k => pl.set(k, cfg[k], true)); Object.keys(cols).forEach(k => pl.pinta(k, cols[k], true));
      ex = { gafas: Math.random() < .6, barba: Math.random() < .5, rizado: Math.random() < .5, peloC: COL[cols.pelo || azar(COLS)].h, barbaC: azar(['#7A4A26', '#2A2A3E', '#FFFFFF']) };
      if (!ex.gafas && !ex.barba && !ex.rizado) ex.gafas = true;
      plimExtras(pl, ex); pl.efecto('cabeza', 'wig'); sBoing(true);
      const fr = Array.from(new Set(Object.keys(cfg).concat(Object.keys(cols)))).map(k => cols[k] ? fraseCol(k, cols[k], cfg[k]) : palabra(k) + ' ' + marcaTam(k, cfg[k]))
        .concat([ex.gafas ? '<b>gafas</b>' : null, ex.barba ? '<b>barba</b>' : null, ex.rizado ? palabra('pelo') + ' <b>rizado</b>' : null].filter(Boolean));
      $('#pdt').dataset.m = 'Plim ' + tieneChip('tiene') + ' ' + yLista(fr) + '.'; $('#pdt').innerHTML = 'Plim tiene… 🤔';
    };
    $('#pdv').onclick = () => $('#pdt').innerHTML = $('#pdt').dataset.m;
    $('#pdok').onclick = () => { $('#pdt').innerHTML = $('#pdt').dataset.m; sOk(); elogio(); r++; prog(r); if (r < 6) TIMERS.push(setTimeout(ronda, 1800)); else TIMERS.push(setTimeout(() => cerrar('¡Qué disfraces!'), 1500)); };
    ronda();
  } },

/* ─── 10 · LA RULETA DE PERSONAJES ─── */
{ id: 'ruleta', e: '🎡', t: 'La ruleta de personajes', d: 'Inventa cómo es cada uno', min: 6, c: '#FF6FB5', n: 6,
  bo: '¡Gira! ¿Cómo es una bruja? ¿Y un pirata?', boEn: 'Spin! What does a witch look like? And a pirate?', orden: 'Gira e inventa',
  en: 'Spin the wheel and invent what the character looks like: two sentences with ES and two with TIENE.',
  nota: '<b>Objetivo:</b> producir con imaginación (no hay respuesta correcta). Pide <b>dos frases con es y dos con tiene</b>.<span class="guion">"La bruja… ¿es joven o mayor? ¿Tiene la nariz grande?"</span>Puede usar las partes del cuerpo de la clase 1: <i>tiene la nariz larga y verde</i>. <b>Cuenta como ✓:</b> las cuatro frases. 💡 enseña un ejemplo.',
  init(z) {
    const PJ = [['🧙‍♀️', 'la bruja', 'La bruja es mayor y alta. Tiene la nariz larga y el pelo negro.'], ['🏴‍☠️', 'el pirata', 'El pirata es fuerte. Tiene barba y el pelo rizado.'], ['🤖', 'el robot', 'El robot es alto y fuerte. Tiene los ojos rojos.'],
      ['👸', 'la princesa', 'La princesa es joven. Tiene el pelo largo y rubio.'], ['🧑‍🚀', 'la astronauta', 'La astronauta es alta. Tiene el pelo corto y los ojos verdes.'], ['🧛', 'el vampiro', 'El vampiro es alto y mayor. Tiene los dientes largos.'],
      ['🧑‍🍳', 'el cocinero', 'El cocinero es bajo. Tiene bigote y las manos grandes.'], ['🦸‍♀️', 'la superheroína', 'La superheroína es fuerte. Tiene el pelo largo y negro.']];
    const COLR = ['#FF5A5F', '#FF9F1C', '#FFD23F', '#7ED957', '#2EC4B6', '#3EA0FF', '#9B6BFF', '#FF6FB5'];
    let r = 0, giro = 0, usados = {}, actual = -1, gir = false;
    const seg = PJ.map((p, i) => { const a0 = (i * 45 - 90) * Math.PI / 180, a1 = ((i + 1) * 45 - 90) * Math.PI / 180, am = ((i + .5) * 45 - 90) * Math.PI / 180, tx = 200 + 125 * Math.cos(am), ty = 200 + 125 * Math.sin(am);
      return '<path d="M200 200 L' + (200 + 190 * Math.cos(a0)) + ' ' + (200 + 190 * Math.sin(a0)) + ' A190 190 0 0 1 ' + (200 + 190 * Math.cos(a1)) + ' ' + (200 + 190 * Math.sin(a1)) + ' Z" fill="' + COLR[i] + '" stroke="#1D2A35" stroke-width="5"/><text x="' + tx + '" y="' + ty + '" font-size="46" text-anchor="middle" dominant-baseline="middle">' + p[0] + '</text>'; }).join('');
    z.innerHTML = '<div class="lab"><div><div class="ruleta-p"><span class="flecha">🔻</span><svg viewBox="0 0 400 400"><g class="rueda" id="rr">' + seg + '</g><circle cx="200" cy="200" r="30" fill="#fff" stroke="#1D2A35" stroke-width="6"/></svg></div><div class="fila" style="justify-content:center"><button class="big" id="rg">🎡 ¡Gira!</button></div></div>' +
      '<div class="panel"><div style="font-size:110px;line-height:1" id="re">❓</div><div class="frase" id="rt"></div><div class="msg" id="rh" style="font-size:1.1rem;color:#7B76A8"></div><div class="ops"><button class="op" id="rp">💡</button><button class="op" id="rok" style="background:var(--ok);color:#fff">✓ ¡Lo dijo!</button></div></div></div>';
    $('#rg').onclick = () => {
      if (gir || r >= 6) return; const libres = PJ.map((_, i) => i).filter(i => !usados[i]); actual = azar(libres); usados[actual] = true; gir = true;
      giro = giro - (giro % 360) + 1800 + (360 - (actual * 45 + 22.5)); $('#rr').style.transform = 'rotate(' + giro + 'deg)'; tono(300, 900, 1.4, 'triangle', .05);
      TIMERS.push(setTimeout(() => { gir = false; const p = PJ[actual]; $('#re').textContent = p[0]; $('#rt').innerHTML = '¿Cómo es ' + p[1] + '?'; $('#rh').textContent = ''; habla('¿Cómo es ' + p[1] + '?'); }, REDUCE ? 50 : 3300));
    };
    $('#rp').onclick = () => { if (actual >= 0) $('#rh').textContent = '💡 ' + PJ[actual][2]; };
    $('#rok').onclick = () => { if (actual < 0) return; actual = -1; r++; prog(r); sOk(); elogio(); $('#rt').textContent = '¡Genial! Gira otra vez.'; if (r >= 6) TIMERS.push(setTimeout(() => cerrar('¡Seis personajes!'), 1200)); };
  } },

/* ─── 11 · LA ENTREVISTA ─── */
{ id: 'entrevista', e: '🎤', t: 'La entrevista de Plim', d: '¿Cómo es tu gente?', min: 6, c: '#C8F2EC', n: 6,
  bo: '¡Hola! Soy Plim, periodista del espacio. ¿Puedo preguntarte?', boEn: "Hi! I'm Plim, space reporter. Can I ask you?", orden: '',
  en: 'Answer about real people in your life. Use es and tiene.',
  nota: '<b>Objetivo:</b> conversar sobre personas reales, siempre en él / ella (yo / tú es la clase 6). <b>Haz una repregunta tuya</b> después de cada respuesta.<b>Cuenta como ✓:</b> una frase con es y otra con tiene. 💡 da el principio.',
  init(z) {
    const Q = baraja([['👩', '¿Cómo es tu madre? ¿Es alta o baja?', 'Mi madre es… Tiene el pelo…'], ['🧒', '¿Cómo es tu mejor amigo o amiga?', 'Mi mejor amigo es… Tiene…'], ['👴', '¿Quién es mayor en tu familia? ¿Cómo es?', 'Mi abuelo es mayor. Tiene…'],
      ['👓', '¿Quién tiene gafas en tu familia?', 'Mi padre tiene gafas. Es…'], ['🍎', '¿Cómo es tu profe de español? ¡Descríbeme!', 'Mi profe es… Tiene…'], ['💇', '¿Quién tiene el pelo rizado en tu clase?', '… tiene el pelo rizado. Es…'],
      ['📺', '¿Cómo es tu personaje de dibujos favorito?', 'Es… Tiene…'], ['⚽', '¿Cómo es tu futbolista o cantante favorito?', 'Es alto… Tiene…']]).slice(0, 6);
    let i = 0, bloq = false;
    z.innerHTML = '<div class="panel"><div style="font-size:90px;line-height:1" id="ee"></div><div class="frase" id="eq"></div><div class="msg" id="ep" style="color:#7B76A8"></div><div class="ops"><button class="op" id="eo">🔊</button><button class="op" id="epb">💡</button><button class="op" id="eok" style="background:var(--ok);color:#fff">✓ ¡Lo dijo!</button></div></div>';
    const carga = () => { bloq = false; $('#ee').textContent = Q[i][0]; $('#eq').textContent = Q[i][1]; $('#ep').textContent = ''; habla(Q[i][1]); };
    $('#eo').onclick = () => { if (Q[i]) habla(Q[i][1]); }; $('#epb').onclick = () => { if (Q[i]) $('#ep').textContent = '💡 ' + Q[i][2]; };
    $('#eok').onclick = () => { if (bloq || i >= 6) return; bloq = true; i++; prog(i); sOk(); if (i < 6) { bo(azar(['¡Qué interesante!', '¡Ah, sí!', '¡Genial!', '¡No me digas!']) + ' Siguiente pregunta…', 'Next question…'); TIMERS.push(setTimeout(carga, 1500)); } else TIMERS.push(setTimeout(() => cerrar('¡Gran entrevista!'), 1000)); };
    carga();
  } },

/* ─── 12 · SE BUSCA ─── */
{ id: 'sebusca', e: '🤠', t: '¡Se busca!', d: 'Tu cartel: créalo y descríbelo', min: 7, c: '#FFB8C9', n: 4,
  bo: '¡Alguien se ha comido mi tarta! Haz el cartel de SE BUSCA.', boEn: 'Someone ate my cake! Make a WANTED poster.', orden: '¡Se busca!',
  en: 'Dictate the suspect to your teacher, then describe them: two sentences with ES and two with TIENE.',
  nota: '<b>Objetivo: producción final.</b> Inventa al ladrón de la tarta de Plim: dicta, tú construyes, y después lo describe con <b>dos frases con es y dos con tiene</b> (al menos una con color).<span class="guion">"¿Cómo es el ladrón? Yo lo dibujo…"</span><b>Cuenta como ✓:</b> cada frase buena sobre el cartel. El cartel va al certificado.',
  init(z) {
    const P = { nom: 'el ladrón', g: 'm', alt: 'bajo', fuerte: false, edad: 'joven', largo: 'corto', tipo: 'liso', pc: 'negro', oc: 'marrón', gafas: false, barba: false, piel: azar(PIEL), ropa: '#1D2A35' };
    let n = 0;
    z.innerHTML = '<div class="lab"><div class="cartel"><h3>SE BUSCA</h3><div class="marco-f" id="sb"></div><div class="desc" id="sd" style="font-size:clamp(15px,2vw,18px)"></div><div class="recomp">Recompensa: 🍰 una tarta</div></div>' +
      '<div><div class="mq-fila" style="color:#fff"><span class="mq-lbl">⚧</span><button class="mq-op on" data-g="m">ladrón</button><button class="mq-op" data-g="f">ladrona</button></div><div class="panel" id="sc"></div>' +
      '<div class="ops"><button class="op" id="sok" style="background:var(--ok);color:#fff">✓ ¡Frase buena! (<span id="sn">0</span>/4)</button></div></div></div>';
    const pinta = () => { $('#sb').innerHTML = personaSVG(P); $('#sd').innerHTML = describe(P).map(f => f.html).join(' '); };
    maquinaPersona($('#sc'), P, pinta);
    $$('[data-g]', z).forEach(b => b.onclick = () => { P.g = b.dataset.g; P.nom = P.g === 'f' ? 'la ladrona' : 'el ladrón'; $$('[data-g]', z).forEach(x => x.classList.toggle('on', x === b)); pinta(); });
    $('#sok').onclick = () => { if (n >= 4) return; n++; $('#sn').textContent = n; prog(n); sOk(); if (n >= 4) { G.ladron = Object.assign({}, P); confeti(40); TIMERS.push(setTimeout(() => cerrar('¡Cartel publicado!'), 1000)); } };
    pinta();
  } }
];
let RELOJ = 8;
Object.defineProperty(window, 'RELOJ', { set(v) { RELOJ = v; }, get() { return RELOJ; } });

function planHTML() { return '<p><b>Ruta:</b> Te lo describo · del cero al A1 · <b>clase 3 de 13</b> · A1 · 9-11 años · <b>75 min</b> (Plim).</p>' +
  '<p><b>Objetivo (can-do):</b> describe a una persona real con <b>es</b> (alto, bajo, fuerte, joven, mayor) y <b>tiene</b> (el pelo rizado / liso / largo / corto, los ojos marrones, gafas, barba).</p>' +
  '<p><b>Entra sabiendo:</b> las partes del cuerpo y los tamaños (clase 1), los colores con su concordancia (clase 2).<br><b>Sale pudiendo:</b> describir a dos personas de su vida en tres frases cada una, sin decir «es el pelo largo» ni «tiene alto».</p>' +
  '<table><tr><th>Min</th><th>Juego</th><th>Para qué</th></tr>' +
  [['0-3', 'Inicio: la foto del deber', 'El deber de la clase 2 era una foto con cuatro frases'], ['3-9', '1 · El cásting', 'Ver ES / TIENE en personas'], ['9-14', '2 · Los imanes', 'Decidir ES o TIENE'], ['14-20', '3 · ¿Quién es?', 'Entender una descripción'],
   ['20-27', '4 · La máquina', 'Ganar hablando: él dicta, tú construyes'], ['27-32', '5 · El detector', 'Los errores típicos, con reloj (se puede saltar)'], ['32-38', '6 · La frase en piezas', 'Escribir la frase (se puede saltar)'],
   ['38-46', '7 · Mi gente de verdad', '<b>Salida:</b> dos personas de su vida'], ['46-52', '8 · Tu ídolo secreto', 'Describir para que adivines'], ['52-57', '9 · Plim se disfraza', 'Reaparición de las clases 1 y 2'],
   ['57-63', '10 · La ruleta de personajes', 'Producción libre'], ['63-69', '11 · La entrevista', 'Conversar con repreguntas'], ['69-75', '12 · ¡Se busca! + certificado', 'Producción final']].map(r => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</table>' +
  '<p>Si la clase es de 60 minutos, salta la 5 y la 6.</p>' +
  '<h3>El punto de lengua</h3><p>' + esChip('ES') + ' + adjetivo de la persona entera · ' + tieneChip('TIENE') + ' + parte del cuerpo + adjetivo, o + una cosa (gafas, barba). Truco: <b>si lleva el / los, o es una cosa → TIENE</b>. La concordancia de la clase 2 sigue: <i>es alta, tiene el pelo rizado, los ojos verdes</i>.</p>' +
  '<h3>Lo que NO se corrige hoy</h3><p>«soy / tengo» para hablar de sí mismo (es la clase 6): si sale, acéptalo. Tampoco el orden de los adjetivos («el pelo negro y largo» o «largo y negro»).</p>' +
  '<h3>Fotos</h3><p>La actividad 7 enseña <code>fotos/clase-describir-plim-es-alto-tiene-el-pelo-rizado/persona1.jpg</code> y <code>persona2.jpg</code> si existen. Sin fotos, solo sale el dibujo. Ver el LEEME de la carpeta.</p>' +
  '<h3>Sistemas</h3><p>Estrellas (12) y certificado. Sistema extra: <b>el reloj</b>, solo en la 5. Todo lo jugable se genera al azar (personas, descripciones, ladrones…).</p>' +
  '<h3>Lo que prepara para la clase 4</h3><p>El deber: pensar en tres personas famosas y escribir tres frases de cada una sin el nombre. En la clase 4 (<i>¿Quién es?</i>) se juega al Adivina quién.</p>'; }
function pintaCert() {
  const gal = (G.gente || []).map(p => '<div class="pcard">' + personaSVG(p) + '<div class="nomc">' + esc(p.nom) + '</div><div class="txt">' + describe(p, 3).map(f => f.html).join(' ') + '</div></div>').join('') +
    (G.ladron ? '<div class="pcard">' + personaSVG(G.ladron) + '<div class="nomc">🤠 SE BUSCA</div><div class="txt">' + describe(G.ladron, 3).map(f => f.html).join(' ') + '</div></div>' : '');
  $('#cert-caja').innerHTML = '<div class="t">Te lo describo · clase 3 de 13 · A1</div><h2>Certificado de director/a de cásting</h2><div>Este certificado es para</div><div class="nom">' + esc(S.nombre || '________') + '</div>' +
    '<div style="font-size:1.12rem;max-width:62ch;margin:0 auto">que ya describe a personas de verdad con ' + esChip('es') + ' y ' + tieneChip('tiene') + ': <i>es alta, tiene el pelo rizado y los ojos verdes</i>.</div>' +
    '<div class="lista">' + ['alto / alta', 'bajo / baja', 'fuerte', 'joven', 'mayor'].map(w => '<span style="background:#EDE4FF">🟰 ' + w + '</span>').join('') + '</div>' +
    '<div class="lista">' + ['el pelo largo / corto', 'el pelo liso / rizado', 'los ojos…', 'gafas', 'barba'].map(w => '<span style="background:#FFEDD5">🎒 ' + w + '</span>').join('') + '</div>' +
    (gal ? '<div class="galeria">' + gal + '</div>' : '') + (G.idolo ? '<div>🌟 Su ídolo secreto: <b>' + esc(G.idolo) + '</b></div>' : '') +
    '<div style="font-family:Fredoka;font-size:1.3rem">⭐ ' + S.est + ' / ' + N() + ' estrellas</div>' +
    '<div class="deber"><b>📝 Deber para la próxima clase</b><br>Piensa en <b>tres personas famosas</b> (futbolistas, cantantes, youtubers…) y escribe <b>tres frases</b> de cada una <b>sin el nombre</b>: <i>Es alto. Tiene barba y el pelo corto…</i><br>En la clase 4 jugamos a <b>¿Quién es?</b>: ¡el profe tiene que adivinar!</div>' +
    '<div class="noimp" style="margin-top:16px"><button class="big" onclick="window.print()">Imprimir 🖨️</button></div>';
}
/* portada: Plim y tres actores al azar */
(function () { const g = []; while (g.length < 3) g.push(personaAzar(g.length === 1 ? 'f' : 'm', g.map(x => x.nom)));
  $('#inicio-escena').innerHTML = '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;align-items:end"><div>' + plimSVG() + '</div>' + g.map(p => '<div>' + personaSVG(p, { nombre: true }) + '</div>').join('') + '</div><div style="text-align:center;font-family:Fredoka;font-size:1.4rem;color:#fff;margin-top:6px">🎬 CÁSTING</div>'; })();
