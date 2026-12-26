/* ════════════════════════════════════════════════════════════════
   CLASE 3 · ¡EMPATE EN LA SELVA! · tan… como · menos… que
   ════════════════════════════════════════════════════════════════ */
const N = 12;
const PALABRAS = {más:'mas', menos:'menos', tan:'tan',
  mejor:{cls:'rebelde',c:'#FACC15'}, peor:{cls:'rebelde',c:'#F43F5E'}, mayor:{cls:'rebelde',c:'#38BDF8'}, menor:{cls:'rebelde',c:'#4ADE80'},
  mejores:{cls:'rebelde',c:'#FACC15'}, peores:{cls:'rebelde',c:'#F43F5E'}};
const DISPARA = ['más','menos','tan','mejor','peor','mayor','menor','mejores','peores'];
const SIM = {'>':{c:'#FACC15', w:'más', p:'que', en:'more … than'}, '<':{c:'#8B5CF6', w:'menos', p:'que', en:'less … than'}, '=':{c:'#2DD4BF', w:'tan', p:'como', en:'as … as'}};
const may = s => s.charAt(0).toUpperCase() + s.slice(1);
const SALUDO = () => `¡Hola, ${E.nombre}! ¡Empiezan las Olimpiadas de la Selva!`;
const MENU_HOLA = () => `¡Bienvenid${g('a','o')} a las Olimpiadas, ${esc(E.nombre || '')}! Mi primo Chiqui y yo competimos… ¡y siempre empatamos! 🏅`;
const chiqui = id => `<span class="chiqui" style="display:block">${cocoSVG(id, 'gorra')}</span>`;
/* frase según el símbolo: compara(A,'>', 'rápido', B) → «A es más rápido que B» */
function compara(A, s, adj, B, verbo){ return `${may(A)} ${verbo || 'es'} ${SIM[s].w} ${adj} ${SIM[s].p} ${B}.`; }
const simbolo = s => `<span style="font-family:Space Mono;font-weight:700;color:${SIM[s].c}">${s}</span>`;

const ACTS = [
/* ───────────── 1 · LA INAUGURACIÓN ───────────── */
{id:'inaugura', emo:'🏟️', tit:'¡Empiezan las Olimpiadas!', desc:'Tres pruebas: Coco contra Chiqui', en:'Three events: Coco vs Chiqui', min:6, c:'#2DD4BF', n:4,
 nota:`<b>Objetivo:</b> ver los tres signos de la comparación con algo que se mide: <b>&gt; más… que</b> (clase 1), <b>&lt; menos… que</b> y <b>= tan… como</b> (lo nuevo).<br>
  Guion: <q>Coco y su primo Chiqui compiten en tres pruebas. Mira los resultados… ¡Empate! Cuando empatan decimos TAN rápido COMO.</q><br>
  Al terminar sale la tabla de los tres signos. Señálala y di: <q>Con tan va como. Con más y menos va que.</q><br>
  <b>Si</b> pregunta por «tanto como», di que es otra clase; hoy, solo con adjetivos (tan alto, tan rápido).`,
 init(el, a){
  const P = [
    {k:'carrera', e:'🏃', t:'La carrera', A:'12 segundos', B:'12 segundos', s:'=', f:'Coco es tan rápido como Chiqui.', en:'Coco is as fast as Chiqui.'},
    {k:'altura', e:'📏', t:'La altura', A:'60 cm', B:'65 cm', s:'<', f:'Coco es menos alto que Chiqui.', en:'Coco is less tall than Chiqui (shorter).'},
    {k:'peso', e:'⚖️', t:'El peso', A:'40 kilos', B:'40 kilos', s:'=', f:'Coco es tan pesado como Chiqui.', en:'Coco is as heavy as Chiqui.'}
  ];
  const vistas = new Set();
  el.innerHTML = marco(a, `<div class="coco-fila"><div class="slot" id="c1">${cocoSVG()}</div><div class="burbuja" id="c1-b">¡Hola! Este es mi primo Chiqui. ¡Hoy competimos!<div class="en">Hi! This is my cousin Chiqui. Today we compete!</div></div><div class="slot">${chiqui()}</div></div>
    <div class="pruebas-btn">${P.map((p,i) => `<button data-i="${i}">${p.e} ${p.t}</button>`).join('')}</div>
    <div id="iRes"></div><div id="iSim"></div>`);
  $$('.pruebas-btn button').forEach(b => b.onclick = () => {
    const p = P[+b.dataset.i]; b.classList.add('visto'); sPop();
    $('#iRes').innerHTML = `<div class="prueba"><div class="balanza-g" id="bal"></div><div class="panel-oscuro" style="--c:${SIM[p.s].c}">
      <div class="frase-grande" style="font-size:clamp(22px,3.4vw,34px)">${p.e} ${p.t}</div><div class="datos"><span>🦫 Coco: ${p.A}</span><span>🐹 Chiqui: ${p.B}</span></div>
      <div class="frase-grande" style="font-size:clamp(26px,4vw,40px)">${simbolo(p.s)} ${pinta(p.f)}</div><div class="en">${p.en}</div></div></div>`;
    balanza('#bal', '🦫', '🐹', p.s === '=' ? 0 : p.s === '>' ? -1 : 1, true);
    habla(p.t + '. ' + p.f); cocoAccion('c1', p.s === '=' ? 'salta' : 'triste');
    vistas.add(p.k); prog(vistas.size, 4);
    if (vistas.size === 3 && !$('#iSim').innerHTML) TIMERS.push(setTimeout(() => {
      $('#iSim').innerHTML = `<div class="simbolos">${Object.keys(SIM).map(s => `<div class="simbolo" style="--c:${SIM[s].c}"><div class="s">${s}</div><div class="f">${pinta(SIM[s].w + ' alto ' + SIM[s].p)}</div><div class="en">${SIM[s].en}</div></div>`).join('')}</div>`;
      prog(4, 4); habla('Más alto que. Menos alto que. Tan alto como.'); $('#iSim').scrollIntoView({behavior: REDUCE ? 'auto' : 'smooth', block:'center'});
      TIMERS.push(setTimeout(() => estrella('inaugura','¡Ya conoces los tres signos!'), 5200));
    }, 2600));
  });
 }},

/* ───────────── 2 · LA BALANZA MÁGICA ───────────── */
{id:'balanza', emo:'⚖️', tit:'La balanza mágica', desc:'¿Más, menos o igual? Elige el signo', en:'More, less or the same? Pick the sign', min:6, c:'#8B5CF6', n:8,
 nota:`<b>Objetivo:</b> elegir la estructura por los números: <b>&gt;</b> más… que, <b>&lt;</b> menos… que, <b>=</b> tan… como.<br>
  Guion: <q>Mira los números. ¿Más, menos o igual? Toca el signo… y lee la frase.</q> La frase sale con el primero de la izquierda como sujeto: si dice «Chiqui es más…» al revés, también vale si es verdad.<br>
  <b>Criterio:</b> que lea cada frase en voz alta. <b>Si</b> falla dos «=», vuelve a la carrera de la actividad 1.`,
 init(el, a){
  const B = [
    ['🦫','Coco',40,'🐹','Chiqui',40,'pesado','kilos'], ['🍕','la pizza',10,'🍔','la hamburguesa',10,'cara','euros'], ['🎒','mi mochila',3,'🧳','la maleta',12,'pesada','kilos'],
    ['🐢','la tortuga',1,'🐇','el conejo',50,'rápida','km/h'], ['🏫','mi colegio',300,'🏥','el hospital',300,'grande','metros'], ['📘','el libro azul',200,'📕','el libro rojo',120,'largo','páginas'],
    ['🍦','el helado',2,'🍫','el chocolate',2,'barato','euros'], ['🦒','la jirafa',5,'🐘','el elefante',3,'alta','metros'], ['🐱','mi gato',4,'🐶','mi perro',20,'pesado','kilos'],
    ['🌞','el lunes',30,'🌞','el martes',30,'caluroso','grados'], ['🚲','mi bici',20,'🛴','mi patinete',15,'rápida','km/h'], ['🏊','la piscina',25,'🌊','el lago',2000,'grande','metros']
  ];
  const IT = mezcla(B).slice(0,8); let i = 0, bloq = false;
  el.innerHTML = marco(a, `${bocadillo('c2','¿Más, menos o igual? ¡La balanza nunca miente!','More, less or the same? The scale never lies!')}
    <div class="balanza-g" id="bal2"></div><div class="datos" id="bD"></div>
    <div class="botones-sim">${Object.keys(SIM).map(s => `<button class="bsim" data-s="${s}" style="background:${SIM[s].c}">${s}</button>`).join('')}</div>
    <div class="fb" id="bF"></div>`);
  const carga = () => { bloq = false; const x = IT[i]; $('#bD').innerHTML = `<span>${x[0]} ${may(x[1])}: ${x[2]} ${x[7]}</span><span>${x[3]} ${may(x[4])}: ${x[5]} ${x[7]}</span>`; $('#bF').textContent = ''; balanza('#bal2', x[0], x[3], 0, false); };
  $$('.bsim').forEach(b => b.onclick = () => {
    if (bloq) return; const x = IT[i], s = x[2] > x[5] ? '>' : x[2] < x[5] ? '<' : '=';
    if (b.dataset.s !== s){ sMal(); b.classList.remove('mal'); void b.offsetWidth; b.classList.add('mal'); $('#bF').className = 'fb mal'; $('#bF').textContent = '¡Mira los números!'; return; }
    bloq = true; sOk(); balanza('#bal2', x[0], x[3], s === '=' ? 0 : s === '>' ? -1 : 1, true);
    const f = compara(x[1], s, x[6], x[4]); $('#bF').className = 'fb bien'; $('#bF').innerHTML = simbolo(s) + ' ' + pinta(f); habla(f);
    i++; prog(i, 8); if (i < 8) TIMERS.push(setTimeout(carga, 3000)); else TIMERS.push(setTimeout(() => estrella('balanza','¡Balanza dominada!'), 2400));
  });
  carga();
 }},

/* ───────────── 3 · ¿QUE O COMO? ───────────── */
{id:'quecomo', emo:'🔤', tit:'¿Que o como?', desc:'La palabrita que falta', en:'The little missing word', min:4, c:'#14B8A6', n:10,
 nota:`<b>Objetivo:</b> el error típico de hoy: <b>tan… que</b> o <b>más… como</b>. La regla: <b>tan → como</b>; <b>más / menos → que</b>.<br>
  Guion: <q>Mira la palabra de color de antes del hueco. ¿Tan? Entonces como.</q><br>
  <b>Criterio:</b> si acierta 9 o 10, salta la 10 (memoria). Las frases salen al azar.`,
 init(el, a){
  const B = [['Coco es tan alto ___ Chiqui.','como'],['Mi gato es menos rápido ___ mi perro.','que'],['La pizza es más rica ___ la sopa.','que'],['Mi hermana es tan divertida ___ mi prima.','como'],
    ['El lunes es menos divertido ___ el sábado.','que'],['Quito es más alta ___ Bogotá.','que'],['Este libro es tan largo ___ ese.','como'],['El jaguar es tan fuerte ___ el puma.','como'],
    ['Mi casa es menos grande ___ la tuya.','que'],['Yo soy tan rápida ___ tú.','como'],['El invierno es menos caluroso ___ el verano.','que'],['Tu mochila es tan pesada ___ la mía.','como'],
    ['El helado es mejor ___ la fruta.','que'],['Lima es menos alta ___ La Paz.','que']];
  const IT = mezcla(B).slice(0,10); let i = 0, bloq = false;
  el.innerHTML = marco(a, `${bocadillo('c3','¿Que o como? ¡Mira la palabra de color!','Que or como? Look at the coloured word!')}
    <div class="orden">¿Que o como?<div class="en">Que or como?</div></div><div class="frase-grande" id="qF"></div>
    <div class="cartas-ops"><button class="carta-op" data-w="que">que</button><button class="carta-op" data-w="como">como</button></div><div class="fb" id="qFb"></div>`);
  const carga = () => { bloq = false; $('#qF').innerHTML = pinta(IT[i][0]).replace('___','<span style="border-bottom:5px solid #FACC15;padding:0 .8em">&nbsp;</span>'); $('#qFb').textContent = ''; $$('.carta-op').forEach(c => c.className = 'carta-op'); };
  $$('.carta-op').forEach(b => b.onclick = () => {
    if (bloq) return; const ok = IT[i][1];
    if (b.dataset.w !== ok){ sMal(); b.classList.add('mal'); $('#qFb').className = 'fb mal'; $('#qFb').textContent = ok === 'como' ? '¡Hay un TAN! → como' : '¡Hay un MÁS / MENOS! → que'; setTimeout(() => b.classList.remove('mal'), 500); return; }
    bloq = true; b.classList.add('bien'); sOk(); const f = IT[i][0].replace('___', ok); $('#qF').innerHTML = pinta(f); habla(f);
    i++; prog(i, 10); if (i < 10) TIMERS.push(setTimeout(carga, 1700)); else TIMERS.push(setTimeout(() => estrella('quecomo','¡Ni un fallo de que y como!'), 1700));
  });
  carga();
 }},

/* ───────────── 4 · LA CARRERA DE LOS PRIMOS ───────────── */
{id:'carrera', emo:'🏃', tit:'La carrera de los primos', desc:'Mira la carrera… ¡y cuéntala tú!', en:'Watch the race… and tell it!', min:6, c:'#FB923C', n:5,
 nota:`<b>Objetivo: ganar hablando.</b> Después de cada carrera, ella cuenta el resultado: <q>Coco es más / menos / tan rápido (que / como) Chiqui.</q> Las carreras salen al azar, y a veces hay <b>foto finish</b> (empate).<br>
  Guion: <q>¡Preparados, listos… ya! ¿Quién ha ganado? Dilo con más, menos o tan.</q><br>
  <b>Cuenta como ✓:</b> la frase entera con la palabrita buena. Pregunta después al revés: <q>¿Y Chiqui?</q> → <q>Chiqui es menos rápido que Coco.</q>`,
 init(el, a){
  let i = 0, res = null, corriendo = false;
  const empates = mezcla([true, true, false, false, false]);
  el.innerHTML = marco(a, `${bocadillo('c4','¡Preparados, listos… ¡YA!','Ready, steady… GO!')}
    <div class="escenario" style="min-height:300px;border-color:#FB923C" id="pista"><span class="etq">🏁 pista de la selva</span><div class="meta"></div>
      <div class="carril" style="top:12%"><span class="corredor" id="rC" style="width:120px">${cocoSVG()}</span></div>
      <div class="carril" style="top:50%"><span class="corredor" id="rH" style="width:120px">${chiqui()}</span></div></div>
    <div class="fila-btn"><button class="btn" style="--c:#EA580C" id="ya">🏁 ¡Ya!</button></div>
    <div class="fb" id="cF"></div>
    <div class="fila-btn" id="cB" style="display:none"><button class="btn sec peq" id="cV">👀 Ver la frase</button><button class="btn ok" id="cOk">✓ ¡Lo dijo!</button></div>`);
  $$('#pista .corredor').forEach(c => { c.style.transform = 'none'; });
  $('#ya').onclick = () => {
    if (corriendo || i >= 5) return; corriendo = true; $('#cB').style.display = 'none'; $('#cF').textContent = '';
    const rc = $('#rC'), rh = $('#rH'), W = $('#pista').clientWidth - 150;
    [rc, rh].forEach(r => { r.style.transition = 'none'; r.style.left = '0px'; });
    const emp = empates[i], tc = 2 + Math.random() * 1.6, th = emp ? tc : (Math.random() < .5 ? tc - .7 - Math.random() : tc + .7 + Math.random());
    res = emp ? '=' : (tc < th ? '>' : '<');
    tono(600,600,.2,'square',.08); tono(600,600,.2,'square',.08,.5); tono(1200,1200,.4,'square',.1,1);
    TIMERS.push(setTimeout(() => { requestAnimationFrame(() => { rc.style.transition = `left ${REDUCE ? .01 : tc}s linear`; rh.style.transition = `left ${REDUCE ? .01 : th}s linear`; rc.style.left = W + 'px'; rh.style.left = W + 'px'; }); }, 1100));
    TIMERS.push(setTimeout(() => { corriendo = false; sFanfarria();
      $('#cF').className = 'fb bien'; $('#cF').innerHTML = res === '=' ? '📸 ¡FOTO FINISH! ¡Empate!' : res === '>' ? '🏆 ¡Gana Coco!' : '🏆 ¡Gana Chiqui!';
      habla(res === '=' ? '¡Empate! ¿Cómo lo dices?' : '¿Cómo lo dices?'); $('#cB').style.display = ''; }, 1300 + Math.max(tc, th) * (REDUCE ? 10 : 1000)));
  };
  $('#cV').onclick = () => { if (res) $('#cF').innerHTML = simbolo(res) + ' ' + pinta(compara('Coco', res, 'rápido', 'Chiqui')); };
  $('#cOk').onclick = () => { if (!res) return; const f = compara('Coco', res, 'rápido', 'Chiqui'); $('#cF').innerHTML = simbolo(res) + ' ' + pinta(f); habla(f); res = null; i++; prog(i, 5); sOk(); confeti(30); $('#cB').style.display = 'none';
    if (i >= 5) TIMERS.push(setTimeout(() => estrella('carrera','¡Cinco carreras narradas!'), 1800)); };
 }},

/* ───────────── 5 · LABORATORIO 3.0 ───────────── */
{id:'lab', emo:'💻', tit:'Laboratorio de código 3.0', desc:'Programa con tan, como, menos y que', en:'Code with tan, como, menos and que', min:7, c:'#A855F7', n:6,
 nota:`<b>Objetivo:</b> montar la frase con la pareja buena: <b>tan + como</b>, <b>menos + que</b>. Los bloques trampa son la otra pareja.<br>
  Guion: <q>Lee la misión: ¿es =, &lt; o &gt;? Elige los bloques.</q><br>
  <b>Criterio:</b> que lea el bug sola. Si falla dos veces, pulsa tú el primer bloque. Al acertar, que diga la frase.`,
 init(el, a){
  const P = [
    {s:'Coco', ok:['es','tan','rápido','como','Chiqui'], x:['que','más'], m:'🦫 = 🐹  ⚡', tipo:'=', A:'🦫', B:'🐹'},
    {s:'Bogotá', ok:['es','menos','alta','que','Quito'], x:['como','tan'], m:'🏙️ 2.640 m < 2.850 m 🏙️', tipo:'<', A:'🏙️', B:'🏔️'},
    {s:'Mi mochila', ok:['es','tan','pesada','como','la tuya'], x:['que','menos'], m:'🎒 = 🎒  ⚖️', tipo:'=', A:'🎒', B:'🎒'},
    {s:'La tortuga', ok:['es','menos','rápida','que','el conejo'], x:['como','más'], m:'🐢 < 🐇  ⚡', tipo:'<', A:'🐢', B:'🐇'},
    {s:'El Salto Ángel', ok:['es','más','alto','que','el Iguazú'], x:['como','tan'], m:'🏞️ 979 m > 82 m 💦', tipo:'>', A:'🏞️', B:'💦'},
    {s:'La pizza', ok:['es','tan','cara','como','la hamburguesa'], x:['que','mejor'], m:'🍕 10 € = 10 € 🍔', tipo:'=', A:'🍕', B:'🍔'}
  ];
  let k = 0, linea = [], pal = [];
  el.innerHTML = marco(a, `${bocadillo('c5','¡Laboratorio 3.0! Hoy los bloques van en pareja.','Lab 3.0! Today the blocks come in pairs.')}
    <div class="lab"><div class="escenario" id="esc5" style="min-height:280px"></div>
      <div class="editor"><div class="barra-ed"><i style="background:#F43F5E"></i><i style="background:#FACC15"></i><i style="background:#22C55E"></i>&nbsp; coco3.exe</div>
        <div class="coment">// misión: <span class="mis" id="mis5" style="font-size:clamp(20px,2.6vw,28px)"></span></div>
        <div class="linea"><span class="num">1</span><div class="codigo" id="cod5"></div></div><div class="paleta" id="pal5"></div>
        <div class="fila-btn" style="margin:4px 0"><button class="btn ok peq" id="run5">▶ EJECUTAR</button><button class="btn sec peq" id="bor5">⌫ Borrar</button></div>
        <div class="consola" id="con5">&gt; esperando programa…</div></div></div>`);
  const col = b => b === 'más' ? 'b-mas' : b === 'que' ? 'b-que' : b === 'es' ? 'b-es' : '';
  const est = b => b === 'tan' ? 'background:#2DD4BF' : b === 'como' ? 'background:#14B8A6;color:#fff' : b === 'menos' ? 'background:#8B5CF6;color:#fff' : b === 'mejor' ? 'background:#FACC15' : '';
  const blq = (b,i,d) => `<button class="bloque ${col(b)}" style="${est(b)}" data-i="${i}" data-d="${d}">${esc(b)}</button>`;
  const pintaL = () => { const p = P[k];
    $('#cod5').innerHTML = `<span class="fn">coco.di(</span><span class="bloque fijo">${esc(p.s)}</span>` + linea.map((b,i) => blq(b,i,'q')).join('') + `<span class="fn">)</span>`;
    $('#pal5').innerHTML = pal.map((b,i) => b === null ? '' : blq(b,i,'p')).join('') || '<span class="coment">// ¡todo puesto! pulsa ▶</span>';
    $$('#cod5 .bloque[data-d], #pal5 .bloque[data-d]').forEach(x => x.onclick = () => { const i = +x.dataset.i;
      if (x.dataset.d === 'p'){ linea.push(pal[i]); pal[i] = null; } else { const b = linea.splice(i,1)[0]; const h = pal.indexOf(null); if (h >= 0) pal[h] = b; else pal.push(b); } sPop(); pintaL(); }); };
  const cargar = () => { const p = P[k]; linea = []; pal = mezcla(p.ok.concat(p.x)); $('#mis5').textContent = p.m; $('#con5').innerHTML = '&gt; esperando programa…'; balanza('#esc5', p.A, p.B, 0, false); pintaL(); };
  $('#bor5').onclick = () => { linea = []; pal = mezcla(P[k].ok.concat(P[k].x)); pintaL(); };
  $('#run5').onclick = async () => {
    const p = P[k], con = $('#con5'); con.innerHTML = '&gt; compilando…'; await espera(450); let bug = null;
    if (linea.includes('tan') && linea.includes('que')) bug = '🐞 Bug: con <b>TAN</b> va <b>COMO</b>, no «que».';
    else if ((linea.includes('más') || linea.includes('menos')) && linea.includes('como')) bug = '🐞 Bug: con <b>MÁS / MENOS</b> va <b>QUE</b>, no «como».';
    else if (p.x.some(b => b !== 'que' && b !== 'como' && linea.includes(b))) bug = '🐞 Bug: ¡mira la misión! ' + p.m.match(/[=<>]/)[0] + ' → ' + SIM[p.tipo].w + '.';
    else if (linea.length < p.ok.length) bug = '🐞 Bug: faltan bloques.';
    else if (linea.join('|') !== p.ok.join('|')) bug = '🐞 Bug: revisa el orden.';
    if (bug){ con.innerHTML = `&gt; compilando…<br><span class="err">${bug}</span>`; sMal(); cocoAccion('c5','triste'); return; }
    const f = p.s + ' ' + p.ok.join(' ') + '.'; con.innerHTML = `&gt; compilando…<br><span class="ok">✓ 0 errores</span><br>&gt; ${pinta(f)}`; habla(f); sOk(); cocoAccion('c5','salta');
    balanza('#esc5', p.A, p.B, p.tipo === '=' ? 0 : p.tipo === '>' ? -1 : 1, true);
    k++; prog(k, 6);
    if (k < P.length) TIMERS.push(setTimeout(() => { con.insertAdjacentHTML('beforeend', `<br><button class="btn peq" style="--c:#A855F7;margin-top:8px" id="sig5">Siguiente programa ▶</button>`); $('#sig5').onclick = cargar; }, 1300));
    else TIMERS.push(setTimeout(() => estrella('lab','¡Seis programas perfectos!'), 3000));
  };
  cargar();
 }},

/* ───────────── 6 · ¿EN QUÉ SE PARECEN? ───────────── */
{id:'parecen', emo:'🧬', tit:'¿En qué se parecen?', desc:'Encuentra el empate entre dos', en:'Find where the two are tied', min:5, c:'#F472B6', n:6,
 nota:`<b>Objetivo:</b> encontrar la igualdad entre dos personajes y decirla con <b>tan… como</b>.<br>
  Guion: <q>Mira las barras. ¿En qué son iguales?</q> Al acertar, que diga la frase y una más con menos: <q>Y Lola es menos fuerte que Lalo.</q><br>
  <b>Criterio:</b> los personajes y las barras salen al azar. Si se fija solo en los nombres, tapa la pantalla y pregunta: <q>¿Quién es más alto?</q>`,
 init(el, a){
  const GENTE = [['👧','Lola'],['👦','Lalo'],['🦫','Coco'],['🐹','Chiqui'],['👩‍🏫','la profe Ana'],['🧑‍🚀','Tomás'],['🐶','Toby'],['🐱','Mimí']];
  const ST = [['alto','alta'],['rápido','rápida'],['fuerte','fuerte'],['divertido','divertida'],['ordenado','ordenada'],['dormilón','dormilona']];
  const fem = n => /^(Lola|Mimí|la )/.test(n);
  let i = 0, ronda = null, bloq = false;
  el.innerHTML = marco(a, `${bocadillo('c6','Mira las barras. ¿En qué son iguales?','Look at the bars. Where are they the same?')}
    <div class="fichas-stats" id="pF"></div><div class="stat-btns" id="pB"></div><div class="fb" id="pFb"></div>`);
  const carga = () => {
    bloq = false; const [A, B] = mezcla(GENTE).slice(0,2); const sts = mezcla(ST).slice(0,4), igual = Math.floor(Math.random()*4);
    const va = sts.map(() => 1 + Math.floor(Math.random()*5)), vb = va.map((v,j) => j === igual ? v : (v === 5 ? v - 1 - Math.floor(Math.random()*3) : v === 1 ? v + 1 + Math.floor(Math.random()*3) : v + (Math.random() < .5 ? -1 : 1)));
    ronda = {A, B, sts, igual, va, vb};
    const ficha = (P, v, c) => `<div class="ficha-st" style="--c:${c}"><div class="cab"><span class="em">${P[0]}</span>${may(P[1])}</div>${sts.map((s,j) => `<div class="stat"><span>${fem(P[1]) ? s[1] : s[0]}</span><span class="tira"><i style="width:0" data-w="${v[j]*20}"></i></span></div>`).join('')}</div>`;
    $('#pF').innerHTML = ficha(A, va, '#F472B6') + ficha(B, vb, '#38BDF8');
    requestAnimationFrame(() => requestAnimationFrame(() => $$('#pF .tira i').forEach(t => t.style.width = t.dataset.w + '%')));
    $('#pB').innerHTML = sts.map((s,j) => `<button data-j="${j}">= ${s[0]}</button>`).join(''); $('#pFb').textContent = '';
    $$('#pB button').forEach(b => b.onclick = () => toca(+b.dataset.j, b)); habla('¿En qué son iguales?');
  };
  const toca = (j, b) => {
    if (bloq) return; const r = ronda;
    if (j !== r.igual){ sMal(); b.classList.add('mal'); setTimeout(() => b.classList.remove('mal'), 500); $('#pFb').className = 'fb mal'; $('#pFb').textContent = '¡Mira bien las barras!'; return; }
    bloq = true; b.classList.add('bien'); sOk(); const adj = fem(r.A[1]) ? r.sts[j][1] : r.sts[j][0];
    const f = compara(r.A[1], '=', adj, r.B[1]); $('#pFb').className = 'fb bien'; $('#pFb').innerHTML = '= ' + pinta(f); habla(f);
    i++; prog(i, 6); if (i < 6) TIMERS.push(setTimeout(carga, 3000)); else TIMERS.push(setTimeout(() => estrella('parecen','¡Ojo de detective!'), 2400));
  };
  carga();
 }},

/* ───────────── 7 · LATINOAMÉRICA EN LAS ALTURAS ───────────── */
{id:'alturas', emo:'🏔️', tit:'Ciudades en las alturas', desc:'¿Qué capital está más alta?', en:'Which capital is higher?', min:7, c:'#38BDF8', n:6,
 nota:`<b>Objetivo:</b> datos reales de Latinoamérica (altura sobre el mar) y <b>producir</b> la comparación con <b>más / menos… que</b>. Siguiendo la clase 1: La Paz es la capital más alta del mundo.<br>
  Guion: <q>Mira las montañas: ¿Lima es más alta o menos alta que Bogotá?</q> Ella lo dice; tú pulsas ✓.<br>
  Datos aproximados (sede de gobierno): La Paz 3.640 m · Quito 2.850 · Bogotá 2.640 · Ciudad de México 2.240 · Caracas 900 · Lima 150 · Buenos Aires 25.<br>
  <b>Cuenta como ✓:</b> la frase con más o con menos, siempre que sea verdad. Ella elige cuál.`,
 init(el, a){
  const C = [['La Paz',3640],['Quito',2850],['Bogotá',2640],['Ciudad de México',2240],['Caracas',900],['Lima',150],['Buenos Aires',25]];
  const pares = []; while (pares.length < 6){ const [x, y] = mezcla(C).slice(0,2); if (!pares.some(p => p[0] === x && p[1] === y)) pares.push([x, y]); }
  let i = 0;
  el.innerHTML = marco(a, `${bocadillo('c7','¡Expedición a las capitales! ¿Cuál está más alta?','Expedition to the capitals! Which one is higher?')}
    <div class="alturas" id="aCi">${C.map(c => `<div class="ciudad" data-n="${c[0]}"><span class="alt">${c[1].toLocaleString('es')} m</span><div class="monte" data-h="${Math.max(6, c[1]/3640*86)}"></div><span class="nom">${c[0]}</span></div>`).join('')}</div>
    <div class="frase-grande" id="aQ" style="margin-top:12px"></div>
    <div class="fila-btn"><button class="btn sec peq" id="aV">👀 Ver la frase</button><button class="btn ok" id="aOk">✓ ¡Lo dijo!</button></div><div class="fb bien" id="aF"></div>`);
  requestAnimationFrame(() => requestAnimationFrame(() => $$('#aCi .monte').forEach(m => m.style.height = m.dataset.h + '%')));
  const carga = () => { const [x, y] = pares[i]; $$('.ciudad').forEach(c => c.classList.toggle('sel', c.dataset.n === x[0] || c.dataset.n === y[0]));
    $('#aQ').innerHTML = `¿${x[0]} es ${pinta('más')} alta o ${pinta('menos')} alta que ${y[0]}?`; $('#aF').textContent = ''; habla(`¿${x[0]} es más alta o menos alta que ${y[0]}?`); };
  const sol = () => { const [x, y] = pares[i]; return compara(x[0], x[1] > y[1] ? '>' : '<', 'alta', y[0]); };
  $('#aV').onclick = () => { $('#aF').innerHTML = pinta(sol()); };
  $('#aOk').onclick = () => { if (i >= 6) return; const f = sol(); $('#aF').innerHTML = pinta(f); habla(f); i++; prog(i, 6); sOk(); cocoAccion('c7','salta');
    if (i < 6) TIMERS.push(setTimeout(carga, 2400)); else TIMERS.push(setTimeout(() => estrella('alturas','¡Expedición a los Andes completada!'), 2200)); };
  carga();
 }},

/* ───────────── 8 · TÚ Y YO ───────────── */
{id:'tuyyo', emo:'👯', tit:'Tú y yo', desc:'Compárate con tu profe', en:'Compare yourself with your teacher', min:7, c:'#F472B6', n:6,
 nota:`<b>Objetivo: personas de verdad.</b> Ella se puntúa a sí misma y a ti (de 1 a 5 estrellas) y después compara: <q>Soy más ordenada que tú. Soy tan divertida como tú.</q><br>
  Primero rellenad la tabla juntos (vale reírse y negociar). Después cada ronda sale una pregunta; ella contesta con la frase entera.<br>
  <b>Cuenta como ✓:</b> la estructura buena según las estrellas. Si hay empate, tiene que salir <b>tan… como</b>.`,
 init(el, a){
  const RAS = [['alto','alta','📏'],['rápido','rápida','⚡'],['divertido','divertida','😂'],['ordenado','ordenada','🧹'],['dormilón','dormilona','😴'],['hablador','habladora','🗣️']];
  const v = {yo: RAS.map(() => 3), pr: RAS.map(() => 3)}; let i = 0, orden = mezcla(RAS.map((_,j) => j));
  el.innerHTML = marco(a, `${bocadillo('c8','¿Cómo eres tú? ¿Y tu profe? ¡Pon las estrellas!','What are you like? And your teacher? Give the stars!')}
    <div id="tyT"><div class="yo-tu"><span></span><span class="h">🙋 Yo</span><span class="h">🍎 Mi profe</span>
      ${RAS.map((r,j) => `<span class="lbl2">${r[2]} ${g(r[1], r[0])}</span>${['yo','pr'].map(q => `<span class="estrellas5" data-q="${q}" data-j="${j}">${[1,2,3,4,5].map(n => `<button data-n="${n}" class="${n<=3?'on':''}">⭐</button>`).join('')}</span>`).join('')}`).join('')}</div>
      <div class="fila-btn"><button class="btn" style="--c:#DB2777" id="tyGo">¡Listo! A comparar ▶</button></div></div>
    <div id="tyJ" style="display:none"><div class="frase-grande" id="tyQ"></div><div class="fila-btn"><button class="btn sec peq" id="tyV">👀 Ver la frase</button><button class="btn ok" id="tyOk">✓ ¡Lo dijo!</button></div><div class="fb bien" id="tyF"></div></div>`);
  $$('.estrellas5').forEach(s => s.onclick = e => { const b = e.target.closest('button'); if (!b) return; const n = +b.dataset.n; v[s.dataset.q][+s.dataset.j] = n; $$('button', s).forEach(x => x.classList.toggle('on', +x.dataset.n <= n)); sPop(); });
  const sol = () => { const j = orden[i], a = v.yo[j], b = v.pr[j], adj = g(RAS[j][1], RAS[j][0]); const s = a > b ? '>' : a < b ? '<' : '='; return `Yo soy ${SIM[s].w} ${adj} ${SIM[s].p} tú.`; };
  const carga = () => { const j = orden[i]; $('#tyQ').innerHTML = `${RAS[j][2]} ¿Eres más ${g(RAS[j][1], RAS[j][0])}, menos ${g(RAS[j][1], RAS[j][0])} o tan ${g(RAS[j][1], RAS[j][0])} como tu profe?`; $('#tyF').textContent = ''; habla(`¿Eres más o menos ${g(RAS[j][1], RAS[j][0])} que tu profe?`); };
  $('#tyGo').onclick = () => { $('#tyT').style.display = 'none'; $('#tyJ').style.display = ''; E.extra.tuyyo = v; carga(); };
  $('#tyV').onclick = () => { $('#tyF').innerHTML = pinta(sol()); };
  $('#tyOk').onclick = () => { if (i >= 6) return; const f = sol(); $('#tyF').innerHTML = pinta(f); habla(f); i++; prog(i, 6); sOk(); cocoAccion('c8','salta');
    if (i < 6) TIMERS.push(setTimeout(carga, 2200)); else TIMERS.push(setTimeout(() => estrella('tuyyo','¡Qué bien os conocéis!'), 2000)); };
 }},

/* ───────────── 9 · EL DUELO CONTRA EL PROFE ───────────── */
{id:'duelo', emo:'⚔️', tit:'¿Estás de acuerdo?', desc:'El profe opina… ¿y tú?', en:'Your teacher gives an opinion… and you?', min:8, c:'#FACC15', n:6,
 nota:`<b>Objetivo: conversar</b> con el <b>marcador contra el profe</b> (sistema extra, como en la clase 2).<br>
  Tú lees la opinión de la tarjeta. Ella responde: <q>Sí, estoy de acuerdo: los gatos son tan inteligentes como los perros.</q> o <q>No: para mí, los gatos son menos inteligentes que los perros porque…</q><br>
  <b>Tu trampa:</b> una vez de cada tres, léela con error (<i>tan inteligentes que</i>, <i>más listos como</i>). Si te pilla, punto para ella.<br>
  <b>Punto para ella:</b> frase entera bien + porque. <b>Punto para ti:</b> si lo dice con error y tú lo dices bien después.`,
 init(el, a){
  const T = [['🐱🐶','Los gatos son tan inteligentes como los perros.'],['🍫🍎','El chocolate es tan sano como la fruta.'],['📱📚','Los móviles son menos interesantes que los libros.'],
    ['🏖️❄️','El verano es menos divertido que el invierno.'],['🎮⚽','Los videojuegos son tan buenos como el deporte.'],['🧑‍🏫👦','Los profes son más divertidos que los alumnos.'],
    ['🌧️☀️','Un día de lluvia es tan bonito como un día de sol.'],['🍕🥦','La pizza es menos rica que el brócoli.']];
  const temas = mezcla(T).slice(0,6); let i = 0;
  el.innerHTML = marco(a, `${bocadillo('c9','El profe dice su opinión… ¿Estás de acuerdo?','Your teacher gives an opinion… Do you agree?')}
    <div class="marcador-pro" id="dM"></div>
    <div class="panel-oscuro" style="--c:#FACC15"><div class="vs"><span class="e" id="dE"></span></div><div class="frase-grande" id="dQ"></div>
      <div class="molde">Sí, estoy de acuerdo: … / No: para mí, … porque…</div>
      <div class="fila-btn"><button class="btn peq" style="--c:#CA8A04" id="dA">⭐ ¡Bien dicho! +1</button><button class="btn peq" style="--c:#0284C7" id="dP">🍎 Punto profe +1</button><button class="btn peq no" id="dT">🚨 ¡Pilló al profe! +1</button></div>
      <div class="fila-btn"><button class="btn ok" id="dS">Siguiente opinión ▶</button></div></div>`);
  const M = marcador('#dM');
  const tema = () => { $('#dE').textContent = temas[i][0]; $('#dQ').innerHTML = '🍎 «' + pinta(temas[i][1]) + '»'; };
  $('#dA').onclick = () => { M.punto('a'); sOk(); cocoAccion('c9','salta'); }; $('#dP').onclick = () => { M.punto('p'); sPop(); };
  $('#dT').onclick = () => { M.punto('a'); sOk(); confeti(30); dice('c9','¡Te pillé, profe! 🚨','Caught you!'); };
  $('#dS').onclick = () => { i++; prog(i, 6); if (i < 6) tema(); else { E.extra.duelo = [M.a, M.p]; estrella('duelo', M.a >= M.p ? '¡Has ganado!' : '¡Qué duelo!'); } };
  tema();
 }},

/* ───────────── 10 · MEMORIA DE SIGNOS ───────────── */
{id:'memoria', emo:'🃏', tit:'Parejas de signos', desc:'Une el signo con su frase', en:'Match the sign with its phrase', min:4, c:'#C084FC', n:6,
 nota:`<b>Objetivo:</b> fijar las tres parejas: <b>&gt; más… que · &lt; menos… que · = tan… como</b>. Repaso tranquilo.<br>
  Juega contra ella por turnos. Cada pareja, que la diga con un ejemplo suyo: <q>Tan alto como… mi padre.</q>`,
 init(el, a){
  const PA = [['>','rápido','más rápido que'],['<','alto','menos alto que'],['=','grande','tan grande como'],['=','divertido','tan divertido como'],['<','caro','menos caro que'],['>','fuerte','más fuerte que']];
  const cartas = mezcla(PA.flatMap((p,i) => [{i,t:0},{i,t:1}])); let ab = [], hechas = 0, bloq = false, intentos = 0;
  el.innerHTML = marco(a, `${bocadillo('c10','Une el signo con su frase.','Match the sign with its phrase.')}
    <div class="memoria">${cartas.map((c,n) => { const p = PA[c.i]; return `<button class="mcarta" data-n="${n}" style="--c:${SIM[p[0]].c}"><span class="cara dorso">🏅</span><span class="cara frente">${c.t ? `<span class="tx">${pinta(p[2])}</span>` : `<span class="em" style="font-family:Space Mono;color:${SIM[p[0]].c}">${p[0]}</span><span class="tx">${p[1]}</span>`}</span></button>`; }).join('')}</div>
    <div class="marcador" id="mM">intentos: 0</div>`);
  $$('.mcarta').forEach(b => b.onclick = () => {
    if (bloq || b.classList.contains('vuelta') || b.classList.contains('hecha')) return; b.classList.add('vuelta'); sPop(); ab.push(+b.dataset.n); if (ab.length < 2) return;
    intentos++; $('#mM').textContent = 'intentos: ' + intentos; const [x, y] = ab; ab = [];
    if (cartas[x].i === cartas[y].i){ [x,y].forEach(n => { const c = $(`.mcarta[data-n="${n}"]`); c.classList.remove('vuelta'); c.classList.add('hecha'); }); hechas++; prog(hechas, 6); sOk(); habla(PA[cartas[x].i][2]);
      if (hechas === 6) TIMERS.push(setTimeout(() => estrella('memoria', `¡En ${intentos} intentos!`), 1600)); }
    else { bloq = true; TIMERS.push(setTimeout(() => { [x,y].forEach(n => $(`.mcarta[data-n="${n}"]`).classList.remove('vuelta')); bloq = false; }, 1100)); }
  });
 }},

/* ───────────── 11 · LA ENTREVISTA ───────────── */
{id:'entrevista', emo:'🎤', tit:'La entrevista olímpica', desc:'Coco te entrevista tras la carrera', en:'Coco interviews you after the race', min:5, c:'#FB923C', n:6,
 nota:`<b>Objetivo:</b> conversar con las tres estructuras sobre su vida. <b>Haz siempre una repregunta tuya.</b><br>
  <b>Cuenta como ✓:</b> respuesta con más / menos / tan bien emparejado. Si dice «tan… que», solo repite la pregunta marcando <q>tan… ¿como?</q>`,
 init(el, a){
  const P = [['📏','¿Eres tan ' + g('alta','alto') + ' como tu madre o tu padre?','Soy tan … como… / Soy menos … que…'],['🏙️','¿Tu ciudad es más grande o menos grande que la capital de tu país?','Mi ciudad es menos grande que…'],
    ['📚','¿Qué asignatura es menos aburrida para ti?','Para mí, … es menos aburrida que…'],['🐶','¿Tu mascota (o la de un amigo) es tan inteligente como un perro?','Mi gato es tan inteligente como…'],
    ['🍔','¿La comida del colegio es tan rica como la de casa?','No, es menos rica que…'],['🎮','¿Los videojuegos son más o menos divertidos que los deportes?','Para mí, son tan divertidos como…'],
    ['👫','¿Eres tan ' + g('rápida','rápido') + ' como tu mejor amigo o amiga?','Soy más / menos / tan rápida…']];
  const Q = mezcla(P).slice(0,6); let i = 0, bloq = false;
  el.innerHTML = marco(a, `${bocadillo('c11','¡Estamos en directo desde la pista! ¿Puedo hacerte unas preguntas? 🎤','Live from the track! Can I ask you some questions?')}
    <div class="entrevista"><div class="vs"><span class="e" id="eE"></span></div><div class="q" id="eQ"></div>
      <div class="fila-btn"><button class="btn sec peq" id="eP">💡 Pista</button><button class="btn sec peq" id="eO">🔊</button></div>
      <div class="pista molde" id="ePi"></div><div class="fila-btn"><button class="btn ok" id="eOk">✓ ¡Lo dijo!</button></div></div>`);
  const carga = () => { bloq = false; const q = Q[i]; $('#eE').textContent = q[0]; $('#eQ').innerHTML = pinta(q[1]); $('#ePi').innerHTML = pinta(q[2]); $('#ePi').classList.remove('ver'); habla(q[1]); };
  $('#eP').onclick = () => $('#ePi').classList.add('ver'); $('#eO').onclick = () => { if (Q[i]) habla(Q[i][1]); };
  $('#eOk').onclick = () => { if (bloq || i >= 6) return; bloq = true; i++; prog(i, 6); sOk(); cocoAccion('c11','salta');
    if (i < 6){ dice('c11', azar(['¡Qué interesante!','¡No me digas!','¡Genial!','¡Ja, ja!']) + ' Siguiente pregunta…','Next question…'); TIMERS.push(setTimeout(carga, 1500)); }
    else TIMERS.push(setTimeout(() => estrella('entrevista','¡Gran entrevista!'), 1200)); };
  carga();
 }},

/* ───────────── 12 · TU CEREMONIA DE MEDALLAS ───────────── */
{id:'medallas', emo:'🏅', tit:'Tu ceremonia de medallas', desc:'Inventa unas olimpiadas y cuéntalas', en:'Invent your own olympics and narrate them', min:8, c:'#FACC15', n:4,
 nota:`<b>Objetivo: la salida de la clase.</b> Ella inventa unas olimpiadas entre dos personas, animales o personajes y las narra con <b>cuatro frases distintas</b>: una con más, una con menos, una con tan… como y una con mejor o peor.<br>
  1. Escribe los dos competidores. 2. Para cada prueba elige quién gana (o empate). 3. «¡A narrar!»: ella cuenta cada resultado y tú pulsas ✓.<br>
  <b>Cuenta como ✓:</b> la frase de la tarjeta que brilla con la pareja buena (tan → como). Los resultados van al certificado.`,
 init(el, a){
  const PR = [['🏃','la carrera','veloz'],['🏋️','las pesas','fuerte'],['🤸','la gimnasia','ágil'],['🎤','el concurso de canto','bueno']];   // adjetivos que no cambian: sirven para cualquier competidor
  el.innerHTML = marco(a, `${bocadillo('c12','¡Ahora inventas tú las olimpiadas! ¿Quién compite?','Now you invent the olympics! Who competes?')}
    <div id="mdIn"><div class="duo-in"><input id="mdA" placeholder="Competidor 1 (ej.: mi perro)"><input id="mdB" placeholder="Competidor 2 (ej.: mi gato)"></div>
      <div class="medallero">${PR.map((p,j) => `<div class="medalla-c" id="md${j}"><div style="font-family:Fredoka;font-size:22px">${p[0]} ${may(p[1])}</div>
        <select data-j="${j}"><option value=">">🥇 Gana el 1</option><option value="<">🥇 Gana el 2</option><option value="=">🤝 Empate</option></select></div>`).join('')}</div>
      <div class="fila-btn"><button class="btn" style="--c:#CA8A04" id="mdGo">🎤 ¡A narrar!</button></div></div>
    <div id="mdN" style="display:none"><div class="medallero" id="mdL"></div><div class="fila-btn"><button class="btn sec peq" id="mdV">👀 Ver la frase</button><button class="btn ok" id="mdOk">✓ ¡Lo dijo!</button></div></div>`);
  let res = [], j = 0;
  $('#mdGo').onclick = () => {
    const A = $('#mdA').value.trim() || 'mi perro', B = $('#mdB').value.trim() || 'mi gato';
    res = PR.map((p,k) => { const s = $(`select[data-j="${k}"]`).value; let f;
      if (p[2] === 'bueno') f = s === '=' ? `${may(A)} canta tan bien como ${B}.` : `${may(A)} canta ${s === '>' ? 'mejor' : 'peor'} que ${B}.`;
      else f = compara(A, s, p[2], B); return {p, s, f}; });
    if (!res.some(r => r.s === '=')) res[3].f = res[3].f; // sin empates también vale
    E.extra.medallas = {A, B, res: res.map(r => r.f)};
    $('#mdIn').style.display = 'none'; $('#mdN').style.display = '';
    $('#mdL').innerHTML = res.map((r,k) => `<div class="medalla-c" id="ml${k}"><div style="font-family:Fredoka;font-size:22px">${r.p[0]} ${may(r.p[1])} ${r.s === '=' ? '🤝' : '🥇'}</div><div class="dicho-ok" id="mf${k}">…</div></div>`).join('');
    $('#ml0').style.outline = '6px solid #fff'; sFanfarria(); dice('c12','¡Empieza la retransmisión! Cuenta la primera prueba.','The broadcast begins!');
  };
  $('#mdV').onclick = () => { if (j < 4) $('#mf'+j).innerHTML = pinta(res[j].f); };
  $('#mdOk').onclick = () => { if (j >= 4) return; $('#mf'+j).innerHTML = pinta(res[j].f); habla(res[j].f); $('#ml'+j).classList.add('ok'); $('#ml'+j).style.outline = ''; sFanfarria(); confeti(50); j++; prog(j, 4);
    if (j < 4) $('#ml'+j).style.outline = '6px solid #fff'; else TIMERS.push(setTimeout(() => estrella('medallas','¡Qué olimpiadas!'), 1500)); };
 }}
];

/* la balanza (se usa en varias actividades): dir = 0 empate, -1 pesa más la izquierda, 1 la derecha */
function balanza(sel, A, B, dir, animar){
  $(sel).innerHTML = `<svg viewBox="0 0 560 290"><polygon points="280,140 240,280 320,280" fill="#94A3B8"/><circle cx="280" cy="140" r="12" fill="#E2E8F0"/>
    <g class="brazo" id="${sel.slice(1)}-b"><rect x="70" y="134" width="420" height="12" rx="6" fill="#2DD4BF"/>
      <line x1="90" y1="140" x2="90" y2="70" stroke="#E2E8F0" stroke-width="4"/><line x1="470" y1="140" x2="470" y2="70" stroke="#E2E8F0" stroke-width="4"/>
      <text x="90" y="64" font-size="66" text-anchor="middle">${A}</text><text x="470" y="64" font-size="66" text-anchor="middle">${B}</text></g></svg>`;
  if (!animar) return;
  requestAnimationFrame(() => requestAnimationFrame(() => { const b = document.getElementById(sel.slice(1) + '-b'); if (!b) return;
    if (dir === 0){ b.style.transform = 'rotate(-6deg)'; setTimeout(() => { b.style.transform = 'rotate(5deg)'; }, 350); setTimeout(() => { b.style.transform = 'rotate(0deg)'; }, 800); }
    else b.style.transform = `rotate(${dir < 0 ? -12 : 12}deg)`; }));
}

/* ───────────── PLAN Y CERTIFICADO ───────────── */
function planHTML(){ return `
  <h3>🎯 Objetivo (can-do)</h3>
  <p>Al terminar, ${g('la alumna','el alumno')} <b>compara en los tres sentidos</b>: ${pinta('más … que')} (&gt;), ${pinta('menos … que')} (&lt;) y ${pinta('tan … como')} (=), sin decir «tan… que» ni «más… como», y narra unas olimpiadas inventadas con las tres estructuras y un rebelde (mejor / peor).</p>
  <h3>🧩 Un solo punto de lengua</h3>
  <p>La igualdad y la inferioridad: <span class="tan">tan</span> + adjetivo + <span class="como">como</span> · <span class="menos">menos</span> + adjetivo + <span class="que">que</span>. La regla para no liarse: <b>tan → como; más / menos → que</b>.<br>
  Repaso: más… que y el más… del mundo (clase 1), mejor / peor / mayor / menor (clase 2). <b>Fuera de esta clase:</b> tanto / tanta / tantos como (con nombres) y «tan bien como» con verbos (sale una vez en el 12, como fórmula).</p>
  <h3>⏱️ Reparto de 75 minutos</h3>
  <table><tr><th>Min</th><th>Actividad</th><th>Para qué</th></tr>
    <tr><td>0-3</td><td>Inicio + reto de voz de la clase 2</td><td>Repasar los rebeldes</td></tr>
    <tr><td>3-9</td><td>1 · ¡Empiezan las Olimpiadas!</td><td>Los tres signos con algo que se mide</td></tr>
    <tr><td>9-15</td><td>2 · La balanza mágica</td><td>Elegir la estructura por los números</td></tr>
    <tr><td>15-19</td><td>3 · ¿Que o como?</td><td>El error típico de hoy</td></tr>
    <tr><td>19-26</td><td>5 · Laboratorio 3.0</td><td>Construir la frase con la pareja buena</td></tr>
    <tr><td>26-32</td><td>4 · La carrera de los primos</td><td><b>Hablar:</b> narrar una carrera</td></tr>
    <tr><td>32-37</td><td>6 · ¿En qué se parecen?</td><td>Encontrar la igualdad</td></tr>
    <tr><td>37-44</td><td>7 · Ciudades en las alturas</td><td>Datos reales de Latinoamérica</td></tr>
    <tr><td>44-51</td><td>8 · Tú y yo</td><td>Personas de verdad: ella y su profe</td></tr>
    <tr><td>51-59</td><td>9 · ¿Estás de acuerdo?</td><td><b>Conversar</b> contra el profe</td></tr>
    <tr><td>59-63</td><td>10 · Parejas de signos</td><td>Repaso (se puede saltar)</td></tr>
    <tr><td>63-68</td><td>11 · La entrevista olímpica</td><td><b>Conversar</b> sobre su vida</td></tr>
    <tr><td>68-75</td><td>12 · Tu ceremonia de medallas + certificado</td><td>Salida</td></tr></table>
  <p>Si la clase es de 60 minutos, salta la 6 y la 10 y acorta la 11 a tres preguntas.</p>
  <h3>✅ Criterio de salida</h3><p>Narra sus olimpiadas con cuatro frases distintas: una con más, una con menos, una con tan… como y una con mejor / peor, sin cruzar las parejas.</p>
  <h3>🧠 Los tres fallos que vas a oír</h3>
  <ul><li><b>«tan alto que»</b> → <q>Con tan… como.</q> (Ojo: «tan alto que no cabe» existe, pero significa otra cosa.)</li>
    <li><b>«más alto como»</b> → <q>Con más… que.</q></li>
    <li><b>«menos bueno»</b> donde va <b>peor</b> → acéptalo si lo dice (es correcto), pero pregunta <q>¿Cómo se dice en una palabra?</q></li></ul>
  <h3>Sistemas</h3><p>Estrellas (${N}) y certificado. Sistema extra: <b>el marcador contra el profe</b> (actividad 9), como en la clase 2. Todo lo jugable sale al azar: carreras, balanzas, parejas de ciudades, duelos y entrevistas.</p>
  <h3>📝 Tarea</h3><p>La tarea en PDF y el reto de voz: 45 segundos comparándose con alguien de su familia con las tres estructuras.</p>
  <h3>➡️ Lo que viene</h3><p>Las clases 4 (integración: «El gran informe de la expedición») y 5 (evaluación) están en la ruta como huecos.</p>`; }
function certHTML(){
  const hoy = new Date().toLocaleDateString('es', {day:'numeric', month:'long', year:'numeric'}); const md = E.extra.medallas;
  return `<div class="slot">${cocoSVG()}</div><div class="top">★ LAS OLIMPIADAS DE LA SELVA ★</div>
    <h2>Certificado de ${g('Campeona','Campeón')} Olímpic${g('a','o')}</h2><div>Este certificado es para</div>
    <div class="nombre">${esc(E.nombre || '__________')}</div>
    <div class="cando">porque ya compara en los tres sentidos: ${pinta('más … que')} · ${pinta('menos … que')} · ${pinta('tan … como')}</div>
    <div class="adjs"><span style="--c:#FACC15">&gt; más … que</span><span style="--c:#8B5CF6">&lt; menos … que</span><span style="--c:#2DD4BF">= tan … como</span></div>
    ${md ? `<div style="font-weight:900;margin-top:10px">🏅 Sus olimpiadas: ${esc(md.A)} contra ${esc(md.B)}</div><div class="medallas-c">${md.res.map(f => `<div>${pinta(f)}</div>`).join('')}</div>` : ''}
    <div class="repaso"><b>Repaso:</b> el más … del mundo (clase 1) · mejor · peor · mayor · menor (clase 2)</div>
    <div class="deber">📝 <b>Deberes:</b><br>1. La tarea en PDF «¡Empate en la selva!».<br>
      2. 🎤 <b>Reto de voz:</b> 45 segundos comparándote con alguien de tu familia: una frase con más, una con menos y una con tan… como. Sin leer.</div>
    <div class="firma"><span>Coco 🦫 y Chiqui 🐹 · jueces</span><span>${hoy}</span><span>Profe: __________</span></div>`;
}
