/* ════════ DE DÓNDE SALE CADA ÍTEM ════════
   c: 1 La Cápsula (indefinido regular) · 2 El Álbum de Ulo (imperfecto: antes / ahora)
      3 Un día me pasó algo (indefinido irregular) · 4 Era de noche (decorado y ¡PUM!) · 5 Mi mejor historia (integración) */
const CL = {
  1: { e: '📸', t: 'Clase 1 · La Cápsula del Sábado', q: 'el pasado regular', rep: 'Repite «¿-é o -í?» y «Tú contra el profe».' },
  2: { e: '📔', t: 'Clase 2 · El Álbum de Ulo', q: 'cómo era antes', rep: 'Repite «¿Antes o ahora?» y «Dilo en voz alta».' },
  3: { e: '✏️', t: 'Clase 3 · Un día me pasó algo', q: 'los rebeldes', rep: 'Repite «La fábrica de verbos» y «Caza la trampa».' },
  4: { e: '🎬', t: 'Clase 4 · Era de noche y… ¡PUM!', q: 'decorado y ¡PUM!', rep: 'Repite «El interruptor» y «El narrador».' },
  5: { e: '⏱️', t: 'Clase 5 · Mi mejor historia', q: 'contar una historia entera', rep: 'Repite «Mi plan» y «¡Acción!» con dos tomas.' }
};
const P1 = [
  { a: 'Ayer yo ___ al tenis con mi primo.', o: ['jugué', 'jugo', 'juego'], c: 1 },
  { a: 'El domingo mi padre ___ una paella.', o: ['cocinó', 'cociné', 'cocina'], c: 1 },
  { a: 'Cuando era pequeño, ___ al parque todos los días.', o: ['iba', 'fui', 'voy'], c: 2 },
  { a: 'Antes yo no ___ leer. ¡Ahora leo mucho!', o: ['sabía', 'supe', 'sé'], c: 2 },
  { a: 'El sábado pasado yo ___ a casa de mi tía.', o: ['fui', 'fue', 'fuí'], c: 3 },
  { a: 'Mi hermano ___ los deberes en cinco minutos.', o: ['hizo', 'hizó', 'hació'], c: 3 },
  { a: 'Ayer la profe ___: «¡Muy bien!».', o: ['dijo', 'dició', 'dije'], c: 3 },
  { a: '___ de noche y de repente oí un ruido.', o: ['Era', 'Fue', 'Es'], c: 4 },
  { a: 'Yo ___ en la ducha cuando sonó el teléfono.', o: ['estaba', 'estuve', 'estoy'], c: 4 },
  { a: 'Hacía sol y de repente ___ a llover.', o: ['empezó', 'empezaba', 'empieza'], c: 4 }
];
const P2 = [
  { a: 'Ayer yo ___ con mi abuela por teléfono.', p: 'hablar', s: ['hablé'], c: 1 },
  { a: 'El viernes mi amiga ___ a mi casa a las seis.', p: 'llegar', s: ['llegó'], c: 1 },
  { a: 'Cuando yo ___ cinco años, vivía en Quito.', p: 'tener', s: ['tenía'], c: 2 },
  { a: 'Antes mi perro ___ en mi cama todas las noches.', p: 'dormir', s: ['dormía'], c: 2 },
  { a: 'El verano pasado yo ___ dos semanas en Italia.', p: 'estar', s: ['estuve'], c: 3 },
  { a: 'Para mi cumple, mi madre ___ una tarta enorme.', p: 'hacer', s: ['hizo'], c: 3 },
  { a: '___ mucho frío cuando salí de casa.', p: 'hacer', s: ['hacía'], c: 4 },
  { a: 'Yo estaba en el parque y de repente ___ un grito.', p: 'oír', s: ['oí'], c: 4 }
];
/* 6 tareas × 3 criterios = 18 criterios = 50 puntos */
const P3 = [
  { pide: '¿Qué hiciste el fin de semana pasado?', sub: 'Cuenta tres cosas del sábado o del domingo.', dib: '📅 ⚽ 🍕 🎮',
    cr: [['Tres verbos regulares en pasado', 'jugué · comí · salí', 1], ['No vuelve al presente a mitad', '«el sábado jugué», no «el sábado juego»', 1], ['Una frase sobre otra persona (él / ella)', 'mi hermano jugó · mi madre cocinó', 1]] },
  { pide: '¿Cómo eras de pequeño? ¿Y ahora?', sub: 'Cuando tenías cinco años: cómo eras y qué hacías.', dib: '👶 <span class="flecha">▶</span> 🧒',
    cr: [['Dos frases de cómo era', 'era pequeño · tenía el pelo largo', 2], ['Una cosa que hacía siempre', 'iba al parque · jugaba con…', 2], ['Lo compara con ahora, en presente', 'pero ahora soy… / ahora juego…', 2]] },
  { pide: 'Mira el cómic. ¿Qué le pasó a Leo el sábado?', sub: 'Cuéntalo así: Leo fue…, hizo…, tuvo…', dib: '🏖️ <span class="flecha">▶</span> 🏰 <span class="flecha">▶</span> 🥵 <span class="flecha">▶</span> 🌊',
    cr: [['Tres rebeldes en él / ella', 'fue · hizo · tuvo · estuvo · dijo', 3], ['Ninguno regularizado', 'hizo, no «hació» · tuvo, no «tenió»', 3], ['La persona bien: Leo + -o', 'Leo fue / hizo, no «Leo fui / hice»', 3]] },
  { pide: 'Mira la escena: primero el decorado… ¡y luego el ¡PUM!', sub: 'Era… Hacía… Estaba… y de repente…', dib: '🌙 🥶 🏠 😴 <span class="flecha">▶</span> <span class="pumi">🔊</span>',
    cr: [['Dos frases de decorado en imperfecto', 'era de noche · hacía frío · estaba en casa', 4], ['El ¡PUM! en indefinido, con «de repente»', 'de repente oí un ruido', 4], ['No mezcla los dos', 'ni «de repente sonaba» ni «estuve en la cama cuando…»', 4]] },
  { pide: '¡Cuéntame tu mejor historia!', sub: 'La de la clase 5. Un minuto, sin papel.', dib: '🕰️ 🎨 💥 😱 🏁',
    cr: [['Habla 45 segundos o más sin parar', 'usa el cronómetro de la izquierda', 5], ['Tiene antes, decorado, ¡PUM! y final', 'las partes de la receta', 5], ['Dos rebeldes en yo, sin error', 'fui · hice · tuve · estuve · dije', 3]] },
  { pide: 'Ahora te hago tres preguntas sobre tu historia.', sub: '¡Contesta con frase entera!', dib: '🎤 ❓ ❓ ❓',
    cr: [['«¿Qué tiempo hacía? ¿Dónde estabas?» → imperfecto', 'hacía… · estaba…', 4], ['«¿Qué hiciste después?» → indefinido', 'después fui… / hice…', 1], ['«¿Cómo eras entonces?» → era / tenía', 'era muy pequeño · tenía seis años', 2]] }
];
const PUEDE = [
  ['📸', 'Cuenta lo que hizo un día concreto con verbos regulares en pasado (jugué, comió, salí).'],
  ['📔', 'Cuenta cómo era y qué hacía de pequeño, y lo compara con ahora.'],
  ['✏️', 'Usa los pasados rebeldes más frecuentes sin regularizarlos: fui, hice, tuve, estuve, dije.'],
  ['🎬', 'Empieza una historia pintando el decorado (era, hacía, estaba) y cuenta lo que pasó de repente.'],
  ['⏱️', 'Cuenta durante un minuto una historia suya de principio a fin y contesta preguntas sobre ella.']
];
const CAMINO = ['📸 La Cápsula del Sábado', '📔 El Álbum de Ulo', '✏️ Un día me pasó algo', '🎬 Era de noche y… ¡PUM!', '⏱️ Mi mejor historia', '🏅 Evaluación'];

/* ════════ ESTADO (solo en memoria) ════════ */
const R = { p1: [], p2: [], p3: P3.map(() => [false, false, false]), t: 0, preview: false };
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ]/g, '');

/* ════════ NAVEGACIÓN POR PASOS ════════ */
const PASOS = $$('.paso'); let paso = 0;
function pintaPasos() {
  $('#pasos').innerHTML = PASOS.map((s, i) => '<button data-i="' + i + '" class="' + (i === paso ? 'on' : i < paso ? 'hecho' : '') + (i === 6 ? ' opc' : '') + '">' + (i + 1) + ' · ' + s.dataset.t + '</button>').join('');
  $$('#pasos button').forEach(b => b.onclick = () => irPaso(+b.dataset.i));
  $('#paso-n').textContent = paso + 1; $('#b-atras').disabled = paso === 0; $('#b-sig').textContent = paso >= PASOS.length - 1 ? '—' : PASOS[paso + 1].dataset.t + ' ▶'; $('#b-sig').disabled = paso >= PASOS.length - 1;
}
function irPaso(i) {
  paraReloj(); try { speechSynthesis.cancel(); } catch (e) {}
  paso = Math.max(0, Math.min(PASOS.length - 1, i)); PASOS.forEach((s, k) => s.classList.toggle('on', k === paso));
  if (PASOS[paso].dataset.t === 'Resultado') resultado();
  if (PASOS[paso].dataset.t === 'Certificado') certificado();
  if (PASOS[paso].dataset.t === 'Hablar') pintaTarea();
  pintaPasos(); scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' });
}
$('#b-sig').onclick = () => { sPop(); irPaso(paso + 1); };
$('#b-atras').onclick = () => { sPop(); irPaso(paso - 1); };

/* ════════ PARTE 1 · ELEGIR ════════ */
function pintaP1() {
  $('#p1').innerHTML = P1.map((x, i) => '<div class="p1-it" data-i="' + i + '"><span class="num">' + (i + 1) + '</span><span class="fr">' + esc(x.a).replace('___', '<span style="border-bottom:4px dashed #9CA3AF;padding:0 26px"></span>') + '</span><div class="ops">' +
    baraja(x.o).map(o => '<button class="op" data-o="' + o + '">' + o + '</button>').join('') + '</div></div>').join('');
  $$('#p1 .p1-it').forEach(it => { const i = +it.dataset.i; $$('.op', it).forEach(b => b.onclick = () => {
    if (R.p1[i] !== undefined) return; const bien = b.dataset.o === P1[i].o[0]; R.p1[i] = bien;
    b.classList.add(bien ? 'si' : 'no'); it.classList.add('hecho'); bien ? sOk() : sMal();
    if (!bien) $$('.op', it).forEach(x => { if (x.dataset.o === P1[i].o[0]) x.classList.add('si'); });
    $('#c1').textContent = R.p1.filter(v => v !== undefined).length + ' / 10';
  }); });
  $('#c1').textContent = '0 / 10';
}

/* ════════ PARTE 2 · ESCRIBIR ════════ */
function pintaP2() {
  $('#p2').innerHTML = P2.map((x, i) => '<div class="p2-it" data-i="' + i + '">' + (i + 1) + '. ' + esc(x.a).replace('___', '<input aria-label="hueco ' + (i + 1) + '" autocomplete="off" autocapitalize="off" spellcheck="false">') +
    ' <span class="pista">(' + x.p + ')</span> <span class="sol">→ ' + x.s[0] + '</span></div>').join('');
  $$('#p2 input').forEach((inp, i) => {
    const corrige = () => { if (R.p2[i] !== undefined || !inp.value.trim()) return; const v = inp.value.trim().toLowerCase(); const bien = P2[i].c === 1 ? P2[i].s.includes(v) : P2[i].s.some(s => norm(s) === norm(v)); R.p2[i] = bien; inp.classList.add(bien ? 'ok' : 'mal'); inp.readOnly = true; bien ? sOk() : sMal();
      $('#c2').textContent = R.p2.filter(v => v !== undefined).length + ' / 8'; const sig = $$('#p2 input')[i + 1]; if (sig) sig.focus(); };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') corrige(); }); inp.addEventListener('blur', corrige);
  });
  $('#c2').textContent = '0 / 8';
  $$('#p2 input').forEach(inp => inp.addEventListener('focus', () => ULT = inp));
}
/* teclas de tildes: escriben en el último hueco tocado */
let ULT = null;
$$('#tildes button').forEach(b => b.onmousedown = e => { e.preventDefault(); const inp = ULT; if (!inp || inp.readOnly) return; const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a; inp.value = inp.value.slice(0, a) + b.textContent + inp.value.slice(z); inp.selectionStart = inp.selectionEnd = a + 1; inp.focus(); });
$('#b-sol').onclick = () => { const n = R.p2.filter(v => v !== undefined).length; if (n < 8 && !confirmaSol) { confirmaSol = true; $('#b-sol').textContent = '👀 Faltan ' + (8 - n) + '. ¿Seguro? Pulsa otra vez'; return; } $$('#p2 .p2-it').forEach(x => x.classList.add('ver')); };
let confirmaSol = false;

/* ════════ PARTE 3 · HABLAR ════════ */
let reloj = null, rSeg = 0, rT0 = 0;
function paraReloj() { if (reloj) { clearInterval(reloj); reloj = null; } }
function pintaTarea() {
  const t = P3[R.t]; paraReloj(); rSeg = 0; $('#h-go').textContent = '⏱️ 0 s';
  $('#c3').textContent = 'tarea ' + (R.t + 1) + ' de 6'; $('#h-pide').innerHTML = esc(t.pide); $('#h-dib').innerHTML = t.dib; $('#h-sub').textContent = t.sub;
  $('#h-crits').innerHTML = t.cr.map((c, k) => '<button class="crit" data-k="' + k + '" aria-pressed="' + R.p3[R.t][k] + '"><span class="c">' + (R.p3[R.t][k] ? '✅' : '⬜') + '</span><span>' + esc(c[0]) + '<span class="cl">' + CL[c[2]].e + ' ' + c[2] + '</span><small>' + esc(c[1]) + '</small></span></button>').join('');
  $$('#h-crits .crit').forEach(b => b.onclick = () => { const k = +b.dataset.k; R.p3[R.t][k] = !R.p3[R.t][k]; sPop(); pintaTarea(); });
  $('#h-atras').disabled = R.t === 0; $('#h-sig').textContent = R.t < 5 ? 'Siguiente tarea ▶' : 'Ver el resultado ▶';
  boliDibuja(700);
}
$('#h-go').onclick = () => { if (reloj) { paraReloj(); tono(300, 150, .2, 'square', .1); return; } ac(); rT0 = performance.now() - rSeg * 1000; tono(120, 60, .2, 'square', .15);
  reloj = setInterval(() => { rSeg = Math.floor((performance.now() - rT0) / 1000); $('#h-go').textContent = '⏱️ ' + rSeg + ' s' + (rSeg >= 45 ? ' ✅' : ''); }, 250); };
$('#h-atras').onclick = () => { if (R.t > 0) { R.t--; pintaTarea(); } };
$('#h-sig').onclick = () => { if (R.t < 5) { R.t++; pintaTarea(); habla(P3[R.t].pide); } else irPaso(paso + 1); };
$('#b-tapar').onclick = () => { const r = $('#rub'); r.classList.toggle('tapada'); $('#b-tapar').textContent = r.classList.contains('tapada') ? '👀 Mostrar' : '🙈 Ocultar al alumno'; };

/* ════════ RESULTADO Y DIAGNÓSTICO ════════ */
function cuentas() {
  const a1 = R.p1.filter(Boolean).length, a2 = R.p2.filter(Boolean).length, cr = R.p3.flat().filter(Boolean).length;
  const n1 = a1 * 2, n2 = Math.round(a2 * 30 / 8), n3 = Math.round(cr * 50 / 18), nt = n1 + n2 + n3;
  const por = {}; [1, 2, 3, 4, 5].forEach(c => por[c] = { ok: 0, tot: 0 });
  P1.forEach((x, i) => { por[x.c].tot++; if (R.p1[i]) por[x.c].ok++; });
  P2.forEach((x, i) => { por[x.c].tot++; if (R.p2[i]) por[x.c].ok++; });
  P3.forEach((t, i) => t.cr.forEach((c, k) => { por[c[2]].tot++; if (R.p3[i][k]) por[c[2]].ok++; }));
  return { n1, n2, n3, nt, cr, por, aprueba: nt >= 70 && cr >= 11, sinHacer: 10 - R.p1.filter(v => v !== undefined).length + 8 - R.p2.filter(v => v !== undefined).length };
}
function flojas(r) { return [1, 2, 3, 4, 5].filter(c => r.por[c].tot && r.por[c].ok / r.por[c].tot < .6); }
function resultado() {
  const r = cuentas(); $('#n1').textContent = r.n1; $('#n2').textContent = r.n2; $('#n3').textContent = r.n3; $('#nt').textContent = r.nt;
  const fl = flojas(r);
  $('#veredicto').innerHTML = r.aprueba
    ? '<div class="veredicto si"><div style="font-size:64px">🏅</div><div class="frase">¡Certificado de ruta conseguido!</div><div>' + r.nt + ' puntos y ' + r.cr + ' de 18 criterios hablados.</div></div>'
    : '<div class="veredicto no"><div style="font-size:64px">🧭</div><div class="frase">Casi: te falta una cosa concreta.</div><div>' + r.nt + ' puntos (hacen falta 70) y ' + r.cr + ' de 18 criterios hablados (hacen falta 11).' + (r.cr < 11 && r.nt >= 70 ? ' Los puntos están, pero falta la parte de hablar.' : '') + '</div>' +
      (fl.length ? '<div style="margin-top:8px"><b>Repetimos:</b> ' + fl.map(c => CL[c].t).join(' · ') + '</div>' : '') + '</div>';
  if (r.sinHacer) $('#veredicto').insertAdjacentHTML('beforeend', '<p class="msg">⚠️ Quedan ' + r.sinHacer + ' preguntas de las partes 1 y 2 sin contestar: cuentan como fallo.</p>');
  $('#diagnostico').innerHTML = '<div class="orden" style="font-size:clamp(22px,3.4vw,32px);margin-top:16px">Por clase</div><div class="diag-c">' + [1, 2, 3, 4, 5].map(c => { const p = r.por[c], pc = Math.round(p.ok / p.tot * 100);
    return '<div class="' + (pc < 60 ? 'flojo' : '') + '"><b>' + CL[c].e + ' ' + CL[c].t + '</b><span class="pc" style="display:block">' + p.ok + ' / ' + p.tot + '</span><small>' + (pc < 60 ? '🔁 ' + CL[c].rep : '✅ ' + CL[c].q + ': lo tiene.') + '</small></div>'; }).join('') + '</div>';
  if (r.aprueba) { sEstrella(); confeti(40, ['🏅', '⭐', '✏️', '🎉']); }
}

/* ════════ CERTIFICADO DE RUTA ════════ */
function certificado() {
  const r = cuentas();
  if (!r.aprueba && !R.preview) {
    const fl = flojas(r);
    $('#zona-cert').innerHTML = '<div class="todavia"><div style="font-size:70px">🧭</div><div class="frase">El certificado te espera</div><p style="margin-top:8px;font-size:1.1rem">' +
      (fl.length >= 4 ? 'Hoy no era el día. Repasamos un poco y hacemos la evaluación otra vez más adelante.' : 'Te falta poco. Volvemos a ' + (fl.length ? fl.map(c => '<b>' + CL[c].t + '</b>').join(' y ') : '<b>la parte de hablar</b>') + ' y repetimos solo esa parte.') + ' ¡La ruta se puede reintentar siempre!</p></div>';
    $('#b-imp').style.display = 'none'; return;
  }
  $('#b-imp').style.display = '';
  const hoy = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  $('#zona-cert').innerHTML = '<div class="cert-ruta">' + (R.preview && !r.aprueba ? '<div style="position:absolute;top:14px;left:-40px;transform:rotate(-30deg);background:#EF4444;color:#fff;font-family:Space Mono;padding:4px 50px;font-size:.8rem">VISTA PREVIA</div>' : '') +
    '<div class="medalla">🏅</div><div class="t">Certificado de ruta · A2 · 9-11 años</div><h2>Cuento lo que pasó</h2><div>Este certificado reconoce que</div><div class="nom">' + esc(S.nombre || '________') + '</div>' +
    '<div style="font-size:1.12rem">ha terminado la ruta y ya sabe:</div><ul class="puede">' + PUEDE.map(p => '<li><span>' + p[0] + '</span>' + esc(p[1]) + '</li>').join('') + '</ul>' +
    '<div class="camino">' + CAMINO.map(c => '<span>' + c + '</span>').join('') + '</div>' +
    '<div class="firmas"><div>Fecha: ' + hoy + '</div><div>Firma del profe</div></div><div class="boli-c">' + boliSVG() + '</div></div>';
}
$('#b-forzar').onclick = () => { R.preview = true; certificado(); };

/* ════════ PLAN ════════ */
$('#plan-caja').innerHTML = '<p><b>Ruta:</b> Cuento lo que pasó · <b>sesión 6 de 6</b> · A2 · 9-11 años · <b>35 min</b>. Nada nuevo: ítems mezclados de las cinco clases.</p>' +
  '<table><tr><th>Parte</th><th>Qué</th><th>Vale</th><th>Min</th></tr><tr><td>Inicio</td><td>Explicar que la mitad es hablar</td><td>—</td><td>2</td></tr><tr><td>1 · Elegir</td><td>10 frases, una oportunidad</td><td>20</td><td>5</td></tr>' +
  '<tr><td>2 · Escribir</td><td>8 huecos con el infinitivo</td><td>30</td><td>8</td></tr><tr><td>3 · Hablar</td><td>6 tareas, 18 criterios</td><td>50</td><td>17</td></tr><tr><td>Resultado y certificado</td><td></td><td></td><td>3</td></tr><tr><td><b>Total</b></td><td></td><td><b>100</b></td><td><b>35</b></td></tr></table>' +
  '<h3>Umbral</h3><p><b>70 puntos y 11 de 18 criterios hablados.</b> Las dos condiciones, no una. Alguien puede sacar 72 con las partes 1 y 2 perfectas y 7 criterios hablados: no se lleva el certificado, porque la ruta prometía que iba a <i>contar</i> lo que pasó.</p>' +
  '<h3>De dónde sale cada ítem</h3><p>' + [1, 2, 3, 4, 5].map(c => CL[c].e + ' ' + CL[c].t + ': ' + (P1.filter(x => x.c === c).length + P2.filter(x => x.c === c).length) + ' ítems escritos y ' + P3.flatMap(t => t.cr).filter(x => x[2] === c).length + ' criterios hablados').join('<br>') + '</p>' +
  '<p>El diagnóstico marca en rojo la clase con menos del 60 % y dice qué actividad repetir. Si sale roja una sola, se repite esa clase y la semana siguiente se hace <b>solo la parte que falló</b>.</p>' +
  '<h3>La parte 3, tarea por tarea</h3><p>1 y 2 son preguntas sobre su vida (clases 1 y 2). 3 y 4 son dibujos: Leo en la playa (en él / ella, clase 3) y la escena del decorado (clase 4). 5 es su mejor historia (la trae ensayada de la clase 5: usa el cronómetro). 6 son tres repreguntas sobre esa historia; hazlas tal cual están en los criterios.</p>' +
  '<h3>El certificado</h3><p>No lleva nota: enumera las cinco cosas que sabe hacer. Es el que se reenvía a la familia. La nota está en «Resultado», para ti.</p>' +
  '<h3>Después</h3><p>Sobran unos 25 minutos de una clase de 60. Úsalos <b>después</b>, con lo que marque el diagnóstico, o para empezar la ruta siguiente.</p>';

/* ════════ ARRANQUE ════════ */
$('#boli-inicio').innerHTML = boliSVG(); $('#cara-h').innerHTML = boliSVG();
$('#b-profe').onclick = function () { const on = document.body.classList.toggle('profe-on'); this.setAttribute('aria-pressed', on); };
$('#b-en').onclick = function () { const on = document.body.classList.toggle('en-on'); this.setAttribute('aria-pressed', on); };
$('#b-son').onclick = function () { S.sonido = !S.sonido; this.setAttribute('aria-pressed', S.sonido); this.textContent = S.sonido ? '🔊' : '🔇'; if (!S.sonido) try { speechSynthesis.cancel(); } catch (e) {} };
$('#nombre').addEventListener('input', e => S.nombre = e.target.value.trim());
$('#b-reset').onclick = () => { R.p1 = []; R.p2 = []; R.p3 = P3.map(() => [false, false, false]); R.t = 0; R.preview = false; confirmaSol = false; $('#b-sol').textContent = '👀 Ver soluciones'; S.nombre = ''; $('#nombre').value = ''; pintaP1(); pintaP2(); irPaso(0); };
(function () { const t = $('#titulo'), txt = t.textContent; t.innerHTML = ''; let i = 0;
  txt.split(' ').forEach(w => { const pw = document.createElement('span'); pw.style.cssText = 'display:inline-block;white-space:nowrap;margin-right:.25em;animation:none';
    Array.from(w).forEach(l => { const s = document.createElement('span'); s.textContent = l; s.style.color = PAL[i % PAL.length]; s.style.animationDelay = (i++ * .08) + 's'; pw.appendChild(s); }); t.appendChild(pw); }); })();
pintaP1(); pintaP2(); pintaPasos();
