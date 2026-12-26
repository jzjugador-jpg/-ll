/* ════════════════════════════════════════════════════════════════
   CLASE 2 · LOS PREMIOS DE LA SELVA · mejor, peor, mayor, menor
   ════════════════════════════════════════════════════════════════ */
const N = 12;
const R = {   // los cuatro rebeldes y su color fijo (se mantiene en la tarea)
  mejor: {c:'#FACC15', no:'más bueno', e:'🥇', en:'better'},
  peor:  {c:'#F43F5E', no:'más malo',  e:'🙈', en:'worse'},
  mayor: {c:'#38BDF8', no:'más viejo', e:'🎂', en:'older'},
  menor: {c:'#4ADE80', no:'más joven', e:'🍼', en:'younger'}
};
const PALABRAS = {más:'mas'};
for (const k in R){ PALABRAS[k] = {cls:'rebelde', c:R[k].c}; PALABRAS[k + (k.endsWith('r') ? 'es' : 's')] = {cls:'rebelde', c:R[k].c}; }
const DISPARA = ['más','mejor','peor','mayor','menor','mejores','peores','mayores','menores'];
const reb = k => `<span class="rebelde" style="--c:${R[k].c}">${k}</span>`;
const SALUDO = () => `¡Bienvenid${g('a','o')}, ${E.nombre}! ¡Empiezan los Premios de la Selva!`;
const MENU_HOLA = () => `¡Bienvenid${g('a','o')} a la gala, ${esc(E.nombre || '')}! Elige un premio. 🎩`;

/* la familia de Coco: edades para «mayor / menor» */
const FAM = [
  {e:'👴', n:'el abuelo Tito', a:81}, {e:'👵', n:'la abuela Rosa', a:78}, {e:'👨', n:'el papá', a:45}, {e:'👩', n:'la mamá', a:42},
  {e:'🧑', n:'la tía Marta', a:36}, {e:'👦', n:'Pablo', a:13}, {e:'👧', n:'Sofía', a:10}, {e:'👶', n:'la bebé Lulú', a:1}, {e:'🐢', n:'la tortuga Manuela', a:102}
];
const may = s => s.charAt(0).toUpperCase() + s.slice(1);

const ACTS = [
/* ───────────── 1 · LA GALA ───────────── */
{id:'gala', emo:'🎩', tit:'¡Empieza la gala!', desc:'Abre los sobres de los cuatro premios', en:'Open the four award envelopes', min:6, c:'#FACC15', n:4,
 nota:`<b>Objetivo:</b> descubrir los cuatro rebeldes. Cada sobre enseña el premio, la frase y el cambio: <b>más bueno → mejor</b>.<br>
  Guion: <q>¡Bienvenidos a los Premios de la Selva! Coco es el presentador. Abre el primer sobre… ¡Y el premio al MEJOR cocinero es para…!</q> Que lo lea con voz de presentador.<br>
  Al terminar, la regla sale sola: <b>nunca «más mejor»</b>. Di: <q>Mejor ya lleva el «más» dentro.</q><br>
  <b>Matiz para ti:</b> «más viejo» y «más joven» no son incorrectos, pero con personas lo normal es <b>mayor / menor</b>. «Más grande / más pequeño» siguen siendo para el tamaño.<br>
  <b>Si</b> en el sobre 3 no entiende «mayor», señala tu pelo blanco imaginario y di <q>mayor = más años</q>.`,
 init(el, a){
  const S = [
    {k:'mejor', cat:'al MEJOR cocinero', e:'👵🫓', quien:'la abuela de Coco', f:'Sus arepas son mejores que las de un restaurante.', en:'Her arepas are better than a restaurant’s.'},
    {k:'peor', cat:'al PEOR cantante', e:'🦫🎤', quien:'el tío Chucho', f:'¡Canta peor que una rana!', en:'He sings worse than a frog!'},
    {k:'mayor', cat:'al animal MAYOR', e:'🐢', quien:'la tortuga Manuela', f:'Tiene 102 años: es mayor que todos los animales de la selva.', en:'She’s 102: older than every animal in the jungle.'},
    {k:'menor', cat:'a la MENOR del público', e:'👶', quien:'la bebé Lulú', f:'Tiene un año: es la menor de la familia.', en:'She’s one: the youngest in the family.'}
  ];
  const vistos = new Set();
  el.innerHTML = marco(a, `${bocadillo('c1','¡Damas y caballeros! ¡Empiezan los Premios de la Selva! 🎩','Ladies and gentlemen! The Jungle Awards begin!','copa')}
    <div class="escenario-gala" id="gala"><div class="telon izq"></div><div class="telon der"></div><div class="foco"></div>
      <div class="sobres">${S.map((s,i) => `<button class="sobre" data-i="${i}"><span class="sello">✉️</span>Premio ${i+1}</button>`).join('')}</div>
      <div id="revelado"></div>
      <div id="regla"></div></div>`);
  TIMERS.push(setTimeout(() => { $('#gala').classList.add('abierto'); sFanfarria(); }, 500));
  $$('.sobre').forEach(b => b.onclick = () => {
    const s = S[+b.dataset.i]; b.classList.add('abierto'); b.innerHTML = `<span class="sello">${s.e}</span>${reb(s.k)}`;
    sFanfarria(); cocoAccion('c1','salta'); confeti(40);
    $('#revelado').innerHTML = `<div class="revelado" style="--c:${R[s.k].c}"><div class="grande">${s.e}</div><div>
      <h3>Y el premio ${s.cat} es para… ¡${s.quien}!</h3>
      <div class="frase">${pinta(s.f)}</div><div class="en">${s.en}</div>
      <div class="cambio"><span class="tachado">${R[s.k].no}</span> ➜ ${reb(s.k)}</div></div></div>`;
    habla(`Y el premio ${s.cat.toLowerCase()} es para ${s.quien}. ${s.f}`);
    vistos.add(s.k); prog(vistos.size, 4);
    if (vistos.size === 4 && !$('#regla').innerHTML){
      TIMERS.push(setTimeout(() => {
        $('#regla').innerHTML = `<div class="revelado" style="--c:#fff;margin-top:14px"><div class="grande">🚫</div><div><h3>La regla de oro de la gala</h3>
          <div class="frase"><span class="tachado">más mejor</span> · <span class="tachado">más peor</span><br>${reb('mejor')} y ${reb('peor')} ya llevan el «más» dentro.</div>
          <div class="en">Never say «más mejor»: mejor already means «more good».</div></div></div>`;
        habla('¡Atención! Nunca decimos más mejor. Mejor ya lleva el más dentro.');
        $('#regla').scrollIntoView({behavior: REDUCE ? 'auto' : 'smooth', block:'center'});
        TIMERS.push(setTimeout(() => estrella('gala','¡Cuatro premios entregados!'), 6500));
      }, 4200));
    }
  });
 }},

/* ───────────── 2 · LA ALARMA DEL JURADO ───────────── */
{id:'alarma', emo:'🚨', tit:'La alarma del jurado', desc:'¿Está bien dicho o suena la alarma?', en:'Correct, or sound the alarm?', min:5, c:'#F43F5E', n:10,
 nota:`<b>Objetivo:</b> reconocer los errores típicos: <i>más bueno, más malo, más mejor, el más mejor</i>.<br>
  Guion: <q>Tú eres el jurado. Si la frase está bien, ✅. Si tiene un error, ¡alarma! 🚨</q> Después de cada una, que lea en voz alta la frase buena.<br>
  <b>Criterio:</b> no hay reloj: el reto es la racha. <b>Si</b> falla tres «más bueno» seguidos, vuelve al sobre 1 de la gala. Las frases salen al azar de un banco de diecisiete.`,
 init(el, a){
  const B = [
    ['Las arepas de mi abuela son mejores que las de la tienda.', null], ['Mi hermano es mayor que yo.', null], ['Este examen es peor que el de ayer.', null],
    ['Mi prima es menor que mi hermana.', null], ['Para mí, el fútbol es mejor que el tenis.', null], ['La tortuga es mayor que el perro.', null], ['Hoy hace peor tiempo que ayer.', null], ['Mi casa es más grande que la tuya.', null], ['El jaguar es más rápido que el perezoso.', null], ['Mi hermana es más alta que yo.', null],
    ['El helado de chocolate es más bueno que el de fresa.', 'El helado de chocolate es mejor que el de fresa.'], ['Esta película es más mejor que la otra.', 'Esta película es mejor que la otra.'],
    ['La pizza fría es más mala que la caliente.', 'La pizza fría es peor que la caliente.'], ['Mi equipo juega más peor que el tuyo.', 'Mi equipo juega peor que el tuyo.'],
    ['Messi es el más mejor del mundo.', 'Messi es el mejor del mundo.'], ['La sopa de hoy es más buena que la de ayer.', 'La sopa de hoy es mejor que la de ayer.'],
    ['Este es el videojuego más malo de todos.', 'Este es el peor videojuego de todos.']
  ];
  const bien = mezcla(B.filter(x => !x[1])).slice(0,5), malas = mezcla(B.filter(x => x[1])).slice(0,5), IT = mezcla(bien.concat(malas));
  let i = 0, ok = 0, racha = 0, mejorRacha = 0, bloq = false;
  el.innerHTML = marco(a, `${bocadillo('c2','Eres el jurado. ¿Está bien dicho… o suena la alarma?','You are the judge. Is it right… or does the alarm go off?','copa')}
    <div class="orden">¿Bien o alarma?<div class="en">Correct or alarm?</div></div>
    <div class="frase-grande" id="aF"></div>
    <div class="fila-btn"><button class="btn ok" id="aB">✅ ¡Bien dicho!</button><button class="btn no" id="aA">🚨 ¡Alarma!</button></div>
    <div class="fb" id="aFb"></div><div class="marcador" id="aM">racha: 0</div>`);
  const muestra = () => { bloq = false; $('#aF').innerHTML = pinta(IT[i][0]); $('#aFb').textContent = ''; habla(IT[i][0]); };
  const resp = alarma => {
    if (bloq) return; bloq = true; const it = IT[i], esMala = !!it[1];
    if (alarma === esMala){ ok++; racha++; mejorRacha = Math.max(racha, mejorRacha); sOk(); cocoAccion('c2','salta');
      $('#aFb').className = 'fb bien'; $('#aFb').innerHTML = esMala ? '🚨 ¡Bien visto! → ' + pinta(it[1]) : '✅ ¡Perfecto!'; if (esMala){ habla(it[1]); tono(880,660,.15,'square',.1); tono(880,660,.15,'square',.1,.2); } }
    else { racha = 0; sMal(); cocoAccion('c2','triste'); $('#aFb').className = 'fb mal'; $('#aFb').innerHTML = esMala ? '🙈 ¡Había error! → ' + pinta(it[1]) : '🙈 Estaba bien dicha.'; }
    i++; prog(i, 10); $('#aM').textContent = `aciertos: ${ok} / ${i} · racha: ${racha} · mejor racha: ${mejorRacha}`;
    if (i < 10) TIMERS.push(setTimeout(muestra, 2600)); else TIMERS.push(setTimeout(() => estrella('alarma', `${ok} de 10.`), 2200));
  };
  $('#aB').onclick = () => resp(false); $('#aA').onclick = () => resp(true);
  muestra();
 }},

/* ───────────── 3 · ¿QUIÉN ES MAYOR? ───────────── */
{id:'mayor', emo:'🎂', tit:'¿Quién es mayor?', desc:'Cuenta las velas de la familia de Coco', en:'Count the candles in Coco’s family', min:6, c:'#38BDF8', n:8,
 nota:`<b>Objetivo:</b> <b>mayor / menor</b> con edades de verdad (números visibles).<br>
  Guion: <q>Mira las velas. ¿Quién es mayor?</q> Al acertar, que diga la frase entera: <q>El abuelo Tito es mayor que la mamá.</q><br>
  <b>Criterio:</b> la pregunta alterna mayor / menor. <b>Si</b> confunde las dos palabras, gesto fijo: mano arriba = mayor, mano abajo = menor. Las parejas salen al azar.`,
 init(el, a){
  let i = 0, bloq = false, par;
  el.innerHTML = marco(a, `${bocadillo('c3','¡Mi familia es muy grande! ¿Quién es mayor?','My family is huge! Who is older?','copa')}
    <div class="orden" id="mQ"></div><div class="duelo" id="mD"></div><div class="fb" id="mFb"></div>`);
  const tarta = n => `<div class="tarta"><div class="velas">${Array.from({length: Math.min(n, 30)}, (_,j) => `<i class="vela" style="animation-delay:${j*.02}s"></i>`).join('')}${n > 30 ? '<b style="font-size:14px">+' + (n-30) + '</b>' : ''}</div><div class="base"></div><div class="edad">${n} ${n === 1 ? 'año' : 'años'}</div></div>`;
  const ronda = () => {
    bloq = false; do { par = mezcla(FAM).slice(0,2); } while (Math.abs(par[0].a - par[1].a) < 2);
    const q = i % 2 === 0 ? 'mayor' : 'menor'; par.q = q;
    $('#mQ').innerHTML = `${R[q].e} ¿Quién es ${reb(q)}?<div class="en">Who is ${R[q].en}?</div>`;
    $('#mD').innerHTML = `<button class="persona-card" data-j="0" style="--c:#38BDF8"><span class="em">${par[0].e}</span><span class="nom">${may(par[0].n)}</span>${tarta(par[0].a)}</button>
      <div class="vs-grande">vs</div><button class="persona-card" data-j="1" style="--c:#4ADE80"><span class="em">${par[1].e}</span><span class="nom">${may(par[1].n)}</span>${tarta(par[1].a)}</button>`;
    $('#mFb').textContent = ''; habla('¿Quién es ' + q + '?');
    $$('#mD .persona-card').forEach(b => b.onclick = () => toca(+b.dataset.j, b));
  };
  const toca = (j, b) => {
    if (bloq) return; const q = par.q, ganador = (q === 'mayor') === (par[0].a > par[1].a) ? 0 : 1;
    if (j !== ganador){ sMal(); b.classList.remove('mal'); void b.offsetWidth; b.classList.add('mal'); $('#mFb').className = 'fb mal'; $('#mFb').textContent = '¡Cuenta las velas! 🕯️'; return; }
    bloq = true; b.classList.add('bien'); sOk(); cocoAccion('c3','salta');
    const f = `${may(par[j].n)} es ${q} que ${par[1-j].n}.`;
    $('#mFb').className = 'fb bien'; $('#mFb').innerHTML = pinta(f) + '<div class="en">Now you say it!</div>'; habla(f + ' ¡Dilo tú!');
    i++; prog(i, 8); if (i < 8) TIMERS.push(setTimeout(ronda, 3200)); else TIMERS.push(setTimeout(() => estrella('mayor','¡Toda la familia ordenada!'), 2600));
  };
  ronda();
 }},

/* ───────────── 4 · LA GRAN CATA ───────────── */
{id:'cata', emo:'🍽️', tit:'La gran cata', desc:'Comida de Latinoamérica: ¿cuál es mejor?', en:'Latin American food: which is better?', min:7, c:'#FB923C', n:6,
 nota:`<b>Objetivo: ganar hablando</b> con <b>mejor / peor</b> + porque (repaso). Comidas de verdad de Latinoamérica.<br>
  Guion: <q>Coco prueba los dos platos. ¿Y tú? ¿Cuál es mejor para ti? ¿Por qué?</q> Que conteste con frase entera: <q>Para mí, las empanadas son mejores que los tacos porque…</q><br>
  Si no conoce un plato, cuéntaselo en una frase (<q>La arepa es un pan de maíz de Venezuela y Colombia</q>) y que opine igual: <q>Creo que…</q><br>
  <b>Cuenta como ✓:</b> mejor/peor + que + porque. <b>No corrijas</b> «son mejor» (concordancia en plural); sí «más bueno».`,
 init(el, a){
  const P = [['🫓','las arepas','Venezuela · Colombia'],['🌮','los tacos','México'],['🥟','las empanadas','Argentina · Chile'],['🐟','el ceviche','Perú'],
    ['🍩','los churros','España · México'],['🧀','los tequeños','Venezuela'],['🍮','el flan','toda Latinoamérica'],['🌽','las pupusas','El Salvador'],
    ['🍫','el dulce de leche','Argentina · Uruguay'],['🍕','la pizza','Italia (¡y todo el mundo!)'],['🥗','la ensalada','todo el mundo'],['🍔','la hamburguesa','EE. UU.']];
  const pares = []; const lista = mezcla(P); for (let k=0;k<12;k+=2) pares.push([lista[k], lista[k+1]]);
  let i = 0;
  el.innerHTML = marco(a, `${bocadillo('c4','¡Hora de la cata! Yo pruebo… ¡y tú opinas!','Tasting time! I taste… and you give your opinion!','copa')}
    <div class="platos" id="cP"></div><div class="reaccion" id="cR"></div>
    <div class="molde">Para mí, ______ ${g('es','es')} <span class="rebelde" style="--c:#FACC15">mejor</span> / <span class="rebelde" style="--c:#F43F5E">peor</span> <span class="que">que</span> ______ porque…</div>
    <div class="fila-btn"><button class="btn ok" id="cOk">✓ ¡Lo dijo!</button><button class="btn sec" id="cOtra">↻ Otra vez</button></div>`);
  const ronda = () => {
    const [x, y] = pares[i];
    $('#cP').innerHTML = [x,y].map((p,j) => `<div class="plato" style="--c:${j?'#4ADE80':'#FB923C'}"><span class="em" id="pl${j}">${p[0]}</span><div class="nom">${may(p[1])}</div><div class="pais">📍 ${p[2]}</div></div>`).join('');
    $('#cR').textContent = ''; habla(`${may(x[1])} o ${y[1]}. ¿Qué es mejor?`);
    TIMERS.push(setTimeout(() => { $('#pl0').classList.add('come'); tono(300,200,.1,'square',.06); }, 900));
    TIMERS.push(setTimeout(() => { $('#pl1').classList.add('come'); tono(300,200,.1,'square',.06); }, 2600));
    TIMERS.push(setTimeout(() => { const r = azar(['😋 ¡Mmm! ¡Los dos son buenísimos!','🤔 Uf… ¡qué difícil!','😍 ¡Me encantan!']); $('#cR').textContent = r; cocoAccion('c4','salta'); dice('c4','¿Y para ti? ¿Cuál es mejor? ¿Por qué?','And for you? Which is better? Why?'); }, 4200));
  };
  $('#cOk').onclick = () => { if (i >= 6) return; i++; prog(i, 6); sOk(); confeti(30); if (i < 6) ronda(); else estrella('cata','¡Qué buen crítico de comida!'); };
  $('#cOtra').onclick = () => { sMal(); dice('c4','¡Otra vez! «Para mí, … es mejor que…»','Again!'); };
  ronda();
 }},

/* ───────────── 5 · EL LABORATORIO DE CÓDIGO 2.0 ───────────── */
{id:'lab', emo:'💻', tit:'Laboratorio de código 2.0', desc:'Programa la frase. ¡Cuidado con el «más»!', en:'Code the sentence. Watch out for «más»!', min:7, c:'#A855F7', n:6,
 nota:`<b>Objetivo:</b> montar la frase entera sin el bloque trampa <b>más</b> (ni «bueno / malo»). Es la mecánica de la clase 1 con bloques nuevos.<br>
  Guion: <q>Coco necesita otro programa. ¡Ojo! Ahora hay un bloque trampa.</q> El programa 5 es el récord: «la mayor <b>de</b> la selva» (aquí sí va «de»).<br>
  <b>Criterio:</b> que lea el bug sola antes de ayudar. <b>Si</b> falla dos veces, pulsa tú el primer bloque. Al acertar, que diga la frase en voz alta.`,
 init(el, a){
  const P = [
    {s:'El abuelo Tito', ok:['es','mayor','que','la abuela Rosa'], x:['más','viejo'], tipo:'edad', A:['👴',81], B:['👵',78], m:'👴 🎂 > 👵'},
    {s:'La bebé Lulú', ok:['es','menor','que','Sofía'], x:['más','de'], tipo:'edad', A:['👶',1], B:['👧',10], m:'👶 🍼 < 👧'},
    {s:'El Real Chigüire', ok:['juega','mejor','que','el Atlético Ratón'], x:['más','bueno'], tipo:'partido', A:['🦫',3], B:['🐭',0], m:'🦫 3 - 0 🐭'},
    {s:'La pizza quemada', ok:['es','peor','que','la pizza normal'], x:['más','mala'], tipo:'cata', A:['🍕🔥','🤢'], B:['🍕','😋'], m:'🍕🔥 🤢 < 🍕 😋'},
    {s:'La tortuga Manuela', ok:['es','la','mayor','de','la selva'], x:['más','que'], tipo:'record', A:['🐢',102], m:'🐢 🏆 102'},
    {s:'Mi examen de hoy', ok:['es','peor','que','el de ayer'], x:['más','malo'], tipo:'notas', A:['📝',4], B:['📄',8], m:'📝 4 < 📄 8'}
  ];
  let k = 0, linea = [], pal = [], fallos = 0;
  el.innerHTML = marco(a, `${bocadillo('c5','¡Hola de nuevo, programador' + g('a','') + '! Hoy hay un bloque trampa…','Hello again, coder! Today there is a trap block…','copa')}
    <div class="lab"><div class="escenario" id="esc"><span class="etq">▶ simulador</span></div>
      <div class="editor"><div class="barra-ed"><i style="background:#F43F5E"></i><i style="background:#FACC15"></i><i style="background:#22C55E"></i>&nbsp; coco2.exe</div>
        <div class="coment">// misión: <span class="mis" id="mis"></span></div>
        <div class="linea"><span class="num">1</span><div class="codigo" id="cod"></div></div>
        <div class="paleta" id="pal"></div>
        <div class="fila-btn" style="margin:4px 0"><button class="btn ok peq" id="run">▶ EJECUTAR</button><button class="btn sec peq" id="bor">⌫ Borrar</button></div>
        <div class="consola" id="con">&gt; esperando programa…</div></div></div>`);
  const clase = b => b === 'más' ? 'b-mas' : b === 'que' ? 'b-que' : (b === 'de' ? 'b-de' : (b === 'es' || b === 'juega') ? 'b-es' : R[b] ? 'b-adj' : '');
  const blq = (b, i, donde) => `<button class="bloque ${clase(b)}" style="${R[b] ? `--c:${R[b].c}` : ''}" data-i="${i}" data-d="${donde}">${esc(b)}</button>`;
  const pintaLab = () => {
    const p = P[k];
    $('#cod').innerHTML = `<span class="fn">coco.di(</span><span class="bloque fijo">${esc(p.s)}</span>` + linea.map((b,i) => blq(b,i,'q')).join('') + `<span class="fn">)</span>`;
    $('#pal').innerHTML = pal.map((b,i) => b === null ? '' : blq(b,i,'p')).join('') || '<span class="coment">// ¡todo puesto! pulsa ▶</span>';
    $$('#cod .bloque[data-d], #pal .bloque[data-d]').forEach(x => x.onclick = () => {
      const i = +x.dataset.i;
      if (x.dataset.d === 'p'){ linea.push(pal[i]); pal[i] = null; } else { const b = linea.splice(i,1)[0]; const h = pal.indexOf(null); if (h >= 0) pal[h] = b; else pal.push(b); }
      sPop(); pintaLab();
    });
  };
  const escena = animar => {
    const p = P[k], e = $('#esc'); let h = '<span class="etq">▶ simulador</span>';
    if (p.tipo === 'edad') h += `<div class="columnas"><div class="columna"><span class="em">${p.A[0]}</span><span class="val">${p.A[1]} años</span><div class="tubo" id="tA" style="--c:#38BDF8"></div></div><div class="columna"><span class="em">${p.B[0]}</span><span class="val">${p.B[1]} años</span><div class="tubo" id="tB" style="--c:#4ADE80"></div></div></div>`;
    else if (p.tipo === 'partido' || p.tipo === 'notas') h += `<div class="tam"><span class="em" id="sA">${p.A[0]}</span><span class="em" style="font-size:60px;font-family:Space Mono">${p.A[1]}-${p.B[1]}</span><span class="em" id="sB">${p.B[0]}</span></div>`;
    else if (p.tipo === 'cata') h += `<div class="tam"><span class="em" id="sA">${p.A[0]}</span><span class="em" id="sB">${p.B[0]}</span></div>`;
    else h += `<div class="tam"><span class="em" id="sA">${p.A[0]}</span></div>`;
    e.innerHTML = h;
    if (!animar) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (p.tipo === 'edad'){ const mx = Math.max(p.A[1], p.B[1]); $('#tA').style.height = Math.round(200*p.A[1]/mx) + 'px'; $('#tB').style.height = Math.max(8, Math.round(200*p.B[1]/mx)) + 'px'; }
      else if (p.tipo === 'cata'){ $('#sA').textContent = p.A[0] + ' ' + p.A[1]; $('#sB').textContent = p.B[0] + ' ' + p.B[1]; $('#sB').style.fontSize = '110px'; }
      else if (p.tipo === 'record'){ $('#sA').textContent = '🏆' + p.A[0]; $('#sA').style.fontSize = '140px'; }
      else { const ganaA = p.tipo === 'partido'; $(ganaA ? '#sA' : '#sB').style.fontSize = '130px'; $(ganaA ? '#sA' : '#sB').textContent += '🏆'; }
    }));
  };
  const cargar = () => { const p = P[k]; linea = []; pal = mezcla(p.ok.concat(p.x)); fallos = 0; $('#mis').textContent = p.m; $('#con').innerHTML = '&gt; esperando programa…'; escena(false); pintaLab(); };
  $('#bor').onclick = () => { const p = P[k]; linea = []; pal = mezcla(p.ok.concat(p.x)); pintaLab(); };
  $('#run').onclick = async () => {
    const p = P[k], con = $('#con'); con.innerHTML = '&gt; compilando…'; await espera(450);
    let bug = null;
    if (linea.includes('más') && linea.some(b => R[b])) bug = '🐞 Bug: «más ' + linea.find(b => R[b]) + '» no existe. ¡Ya lleva el «más» dentro!';
    else if (linea.some(b => ['bueno','malo','mala','viejo'].includes(b))) bug = '🐞 Bug: «más ' + linea.find(b => ['bueno','malo','mala','viejo'].includes(b)) + '» → usa el rebelde: ' + p.ok.find(b => R[b]) + '.';
    else if (p.tipo !== 'record' && linea.includes('de')) bug = '🐞 Bug: para comparar dos cosas va <b>QUE</b>, no «de».';
    else if (p.tipo === 'record' && linea.includes('que')) bug = '🐞 Bug: el récord va con <b>DE</b> la selva, no «que».';
    else if (linea.length < p.ok.length) bug = '🐞 Bug: faltan bloques.';
    else if (linea.join('|') !== p.ok.join('|')) bug = '🐞 Bug: revisa el orden.';
    if (bug){ fallos++; con.innerHTML = `&gt; compilando…<br><span class="err">${bug}</span>`; cocoAccion('c5','triste'); sMal(); return; }
    const frase = p.s + ' ' + p.ok.join(' ') + '.';
    con.innerHTML = `&gt; compilando…<br><span class="ok">✓ 0 errores</span><br>&gt; ${pinta(frase)}`; habla(frase); escena(true); sOk(); cocoAccion('c5','salta');
    k++; prog(k, 6);
    if (k < P.length){ dice('c5','¡Funciona! 🎉 Dilo tú en voz alta.','It works! Say it out loud.', false); TIMERS.push(setTimeout(() => { con.insertAdjacentHTML('beforeend', `<br><button class="btn peq" style="--c:#A855F7;margin-top:8px" id="sig">Siguiente programa ▶</button>`); $('#sig').onclick = cargar; }, 1300)); }
    else TIMERS.push(setTimeout(() => estrella('lab','¡Seis programas sin bugs!'), 3200));
  };
  cargar();
 }},

/* ───────────── 6 · LA RULETA DE LOS PREMIOS ───────────── */
{id:'ruleta', emo:'🎡', tit:'La ruleta de los premios', desc:'¿El mejor, el peor, el mayor…? ¡Tu vida!', en:'The best, the worst, the oldest…? Your life!', min:7, c:'#2DD4BF', n:6,
 nota:`<b>Objetivo: ganar hablando</b> con el superlativo sobre su vida: <b>el mejor… del mundo / la mayor de mi familia</b>.<br>
  Guion: <q>Gira… ¡La mejor comida del mundo! Para ti, ¿cuál es? ¿Por qué?</q> Después, contesta tú también: es una conversación, no un examen.<br>
  <b>Cuenta como ✓:</b> el/la + rebelde + (del mundo / de mi familia) + es… Si dice «la más buena comida», di solo <q>la… mejor</q> y que repita.`,
 init(el, a){
  const Q = [['🍽️','la mejor comida del mundo','the best food in the world'],['📅','el peor día de la semana','the worst day of the week'],['👴','la persona mayor de tu familia','the oldest person in your family'],
    ['👶','la persona menor de tu familia','the youngest person in your family'],['🎬','la mejor película del mundo','the best film in the world'],['🏃','el peor deporte','the worst sport'],
    ['🏙️','el mejor lugar de tu ciudad','the best place in your town'],['🧹','la peor tarea de casa','the worst chore']];
  const COL = ['#FACC15','#F43F5E','#38BDF8','#4ADE80','#FB923C','#C084FC','#2DD4BF','#F472B6'];
  let ronda = 0, giro = 0, usadas = {}, actual = -1, girando = false;
  const seg = Q.map((q,i) => { const a0 = (i*45-90)*Math.PI/180, a1 = ((i+1)*45-90)*Math.PI/180, am = ((i+.5)*45-90)*Math.PI/180;
    const tx = 200+128*Math.cos(am), ty = 200+128*Math.sin(am);
    return `<path d="M200 200 L${200+190*Math.cos(a0)} ${200+190*Math.sin(a0)} A190 190 0 0 1 ${200+190*Math.cos(a1)} ${200+190*Math.sin(a1)} Z" fill="${COL[i]}" stroke="#fff" stroke-width="4"/>
      <text x="${tx}" y="${ty}" font-size="40" text-anchor="middle" dominant-baseline="middle" transform="rotate(${(i+.5)*45} ${tx} ${ty})">${q[0]}</text>`; }).join('');
  el.innerHTML = marco(a, `${bocadillo('c6','¡Gira la ruleta y entrega un premio de tu vida!','Spin the wheel and give an award from your life!','copa')}
    <div class="ruleta-zona"><div><div class="ruleta"><span class="flecha">🔻</span><svg viewBox="0 0 400 400"><g class="rueda" id="rueda">${seg}</g><circle cx="200" cy="200" r="34" fill="#0B1F1A" stroke="#fff" stroke-width="6"/><text x="200" y="202" font-size="34" text-anchor="middle" dominant-baseline="middle">🏆</text></svg></div>
      <div class="fila-btn"><button class="btn" style="--c:#0D9488" id="gira">🎡 ¡Gira!</button></div></div>
      <div class="pregunta" id="rQ"><div class="q" style="color:var(--suave)">👈 Gira la ruleta<div class="en">Spin the wheel</div></div></div></div>`);
  $('#gira').onclick = () => {
    if (girando || ronda >= 6) return; const libres = Q.map((_,i) => i).filter(i => !usadas[i]); actual = azar(libres); usadas[actual] = true; girando = true;
    giro = giro - (giro % 360) + 1800 + (360 - (actual*45 + 22.5)); $('#rueda').style.transform = `rotate(${giro}deg)`; tono(400,900,1.5,'triangle',.05);
    TIMERS.push(setTimeout(() => { girando = false; const q = Q[actual];
      $('#rQ').innerHTML = `<span class="turno">🏆 Premio a…</span><div class="dos">${q[0]}</div><div class="q">${pinta(may(q[1]))}</div><div class="en">${q[2]}</div>
        <div class="molde">Para mí, ${pinta(q[1].replace(' de tu ', ' de mi '))} es… porque…</div>
        <div class="fila-btn"><button class="btn ok peq" id="rOk">✓ ¡Lo dijo!</button><button class="btn sec peq" id="rOt">↻ Otra vez</button></div>`;
      habla('El premio a ' + q[1] + '. ¿Para ti cuál es?');
      $('#rOk').onclick = () => { ronda++; prog(ronda, 6); sOk(); confeti(30); cocoAccion('c6','salta'); $('#rQ').innerHTML = '<div class="q">🎉 ¡Premio entregado!</div>'; if (ronda >= 6) TIMERS.push(setTimeout(() => estrella('ruleta','¡Seis premios!'), 900)); };
      $('#rOt').onclick = () => { sMal(); habla('¡Otra vez! Para mí…'); };
    }, REDUCE ? 50 : 3500));
  };
 }},

/* ───────────── 7 · MEMORIA ───────────── */
{id:'memoria', emo:'🃏', tit:'Parejas rebeldes', desc:'Une la forma larga con el rebelde', en:'Match the long form with the rebel', min:4, c:'#C084FC', n:6,
 nota:`<b>Objetivo:</b> fijar la equivalencia <i>más bueno = mejor</i> en las seis formas. Repaso tranquilo entre dos actividades de hablar.<br>
  Guion: <q>Encuentra la pareja: la forma larga y el rebelde.</q> Juega contra ella por turnos y contad parejas.<br>
  <b>Recuerda:</b> «más viejo» y «más joven» existen; la pareja dice qué se usa normalmente con personas.`,
 init(el, a){
  const PA = [['más bueno','mejor'],['más malo','peor'],['más viejo (persona)','mayor'],['más joven','menor'],['el más bueno','el mejor'],['la más mala','la peor']];
  const cartas = mezcla(PA.flatMap((p,i) => [{i,t:0},{i,t:1}])); let abiertas = [], hechas = 0, bloq = false, intentos = 0;
  el.innerHTML = marco(a, `${bocadillo('c7','¿Te acuerdas? Cada forma larga tiene su rebelde.','Do you remember? Every long form has its rebel.','copa')}
    <div class="orden">Encuentra las parejas<div class="en">Find the pairs</div></div>
    <div class="memoria">${cartas.map((c,n) => { const p = PA[c.i], k = p[1].replace(/^(el|la) /,''); return `<button class="mcarta" data-n="${n}" style="--c:${R[k].c}"><span class="cara dorso">🎩</span><span class="cara frente">${c.t ? `<span class="em">${R[k].e}</span><span class="tx">${pinta(p[1])}</span>` : `<span class="tx"><span class="tachado">${p[0]}</span></span>`}</span></button>`; }).join('')}</div>
    <div class="marcador" id="mM">intentos: 0</div>`);
  $$('.mcarta').forEach(b => b.onclick = () => {
    if (bloq || b.classList.contains('vuelta') || b.classList.contains('hecha')) return;
    b.classList.add('vuelta'); sPop(); abiertas.push(+b.dataset.n); if (abiertas.length < 2) return;
    intentos++; $('#mM').textContent = 'intentos: ' + intentos; const [x, y] = abiertas; abiertas = [];
    if (cartas[x].i === cartas[y].i){ [x,y].forEach(n => { const c = $(`.mcarta[data-n="${n}"]`); c.classList.remove('vuelta'); c.classList.add('hecha'); });
      hechas++; prog(hechas, 6); sOk(); cocoAccion('c7','salta'); const p = PA[cartas[x].i]; habla(p[0].replace(' (persona)','') + '… ' + p[1]);
      if (hechas === 6) TIMERS.push(setTimeout(() => estrella('memoria', `¡En ${intentos} intentos!`), 1800)); }
    else { bloq = true; TIMERS.push(setTimeout(() => { [x,y].forEach(n => $(`.mcarta[data-n="${n}"]`).classList.remove('vuelta')); bloq = false; }, 1100)); }
  });
 }},

/* ───────────── 8 · EL ÁLBUM DE TU FAMILIA ───────────── */
{id:'album', emo:'📸', tit:'El álbum de tu familia', desc:'Tu familia de verdad: ¿quién es mayor?', en:'Your real family: who is older?', min:7, c:'#38BDF8', n:6,
 nota:`<b>Objetivo:</b> pasar a <b>personas de verdad</b>: su familia. Es el referente real de la clase.<br>
  Primero escribe tú lo que ella te dicte: quién es y cuántos años tiene (si no sabe la edad, que la invente; no pasa nada). Si lo deja vacío, sale una familia de ejemplo.<br>
  Guion: <q>¿Quién es mayor, tu padre o tu madre?</q> → <q>Mi padre es mayor que mi madre.</q> La última pregunta es el récord: <q>¿Quién es el mayor de tu familia?</q><br>
  <b>Cuenta como ✓:</b> la frase entera con mi + persona + mayor/menor + que. La pantalla enseña la frase buena después.`,
 init(el, a){
  const EMO = ['👴','👵','👨','👩','🧑','👦','👧','👶','🐶','🐱'];
  const EJ = [['👨','mi padre',44],['👩','mi madre',41],['👵','mi abuela',70],['👦','mi hermano',14],['👧','yo',10],['🐶','mi perro',5]];
  el.innerHTML = marco(a, `${bocadillo('c8','¡Ahora tu familia de verdad! ¿Quién es quién?','Now your real family! Who is who?','copa')}
    <div id="alIn"><div class="album-in">${EJ.map((x,i) => `<div class="miembro"><select data-i="${i}">${EMO.map(e => `<option ${e===x[0]?'selected':''}>${e}</option>`).join('')}</select><input data-n="${i}" placeholder="${x[1]}"><input data-a="${i}" type="number" min="0" max="120" placeholder="${x[2]}"></div>`).join('')}</div>
      <div class="fila-btn"><button class="btn" style="--c:#0284C7" id="alGo">📸 ¡Listo! Empezamos</button></div></div>
    <div id="alJ" style="display:none"><div class="orden" id="alQ"></div><div class="duelo" id="alD"></div>
      <div class="fila-btn"><button class="btn sec peq" id="alV">👀 Ver la frase</button><button class="btn ok" id="alOk">✓ ¡Lo dijo!</button></div><div class="fb bien" id="alF"></div></div>`);
  let fam = [], i = 0, actual = null;
  $('#alGo').onclick = () => {
    fam = EJ.map((x,j) => ({e: $(`select[data-i="${j}"]`).value, n: ($(`input[data-n="${j}"]`).value.trim() || x[1]), a: +($(`input[data-a="${j}"]`).value || x[2])}));
    $('#alIn').style.display = 'none'; $('#alJ').style.display = ''; ronda();
  };
  const tarta = n => `<div class="tarta"><div class="base"></div><div class="edad">${n} ${n === 1 ? 'año' : 'años'}</div></div>`;
  const frase = (q, A, B) => { const s = A.n.toLowerCase() === 'yo' ? 'Yo soy' : may(A.n) + ' es'; return `${s} ${q} que ${B.n.toLowerCase() === 'yo' ? 'yo' : B.n}.`; };
  const ronda = () => {
    $('#alF').innerHTML = '';
    if (i === 5){ const viejo = fam.filter(x => !/perro|gato/i.test(x.n)).sort((x,y) => y.a - x.a)[0];
      actual = {f: `${may(viejo.n)} es ${viejo.n.startsWith('mi ') ? (/(abuela|madre|hermana|tía|prima)/.test(viejo.n) ? 'la' : 'el') : 'el'} mayor de mi familia.`};
      $('#alQ').innerHTML = `🏆 ¿Quién es ${reb('mayor')} de tu familia?`; $('#alD').innerHTML = `<div></div><div class="persona-card" style="--c:#FACC15"><span class="em">${viejo.e}</span><span class="nom">❓</span></div><div></div>`;
      habla('¿Quién es el mayor de tu familia?'); return; }
    let A, B; do { [A, B] = mezcla(fam).slice(0,2); } while (A.a === B.a);
    const q = i % 2 === 0 ? 'mayor' : 'menor';
    const gana = (q === 'mayor') === (A.a > B.a) ? A : B, pierde = gana === A ? B : A; actual = {f: frase(q, gana, pierde)};
    $('#alQ').innerHTML = `¿Quién es ${reb(q)}?<div class="en">Who is ${R[q].en}?</div>`;
    $('#alD').innerHTML = `<div class="persona-card" style="--c:#38BDF8"><span class="em">${A.e}</span><span class="nom">${esc(may(A.n))}</span>${tarta(A.a)}</div><div class="vs-grande">vs</div><div class="persona-card" style="--c:#4ADE80"><span class="em">${B.e}</span><span class="nom">${esc(may(B.n))}</span>${tarta(B.a)}</div>`;
    habla(`¿Quién es ${q}, ${A.n} o ${B.n}?`);
  };
  $('#alV').onclick = () => { if (actual) $('#alF').innerHTML = pinta(actual.f); };
  $('#alOk').onclick = () => { if (!actual) return; $('#alF').innerHTML = pinta(actual.f); habla(actual.f); actual = null; i++; prog(i, 6); sOk(); cocoAccion('c8','salta');
    if (i < 6) TIMERS.push(setTimeout(ronda, 2000)); else { E.extra.familia = fam; TIMERS.push(setTimeout(() => estrella('album','¡Qué familia!'), 1800)); } };
 }},

/* ───────────── 9 · EL DUELO CONTRA EL PROFE ───────────── */
{id:'duelo', emo:'⚔️', tit:'El duelo de opiniones', desc:'Tú contra el profe: ¿qué es mejor?', en:'You vs your teacher: what is better?', min:8, c:'#F472B6', n:6,
 nota:`<b>Objetivo: conversar y escuchar.</b> Es el sistema extra de esta clase: el <b>marcador contra el profe</b>.<br>
  Cada tema: ella defiende uno («Los perros son mejores que los gatos porque…») y tú el otro. Punto para quien lo diga bien.<br>
  <b>Tu trampa:</b> una de cada tres veces di «más bueno» o «más mejor» a propósito. Si ella te pilla (🚨), punto para ella.<br>
  <span class="guion">"Pues yo creo que los gatos son… más mejores. ¿Qué? ¿Me has pillado?"</span>
  <b>Criterio:</b> seis temas. Si va perdiendo de mucho, equivócate más.`,
 init(el, a){
  const T = [['🐶','🐱','los perros','los gatos'],['🎬','📖','las películas','los libros'],['☀️','❄️','el verano','el invierno'],['🏖️','⛰️','la playa','la montaña'],
    ['🎮','🎲','los videojuegos','los juegos de mesa'],['🍕','🍔','la pizza','la hamburguesa'],['⚽','🏀','el fútbol','el baloncesto'],['🌅','🌙','la mañana','la noche']];
  const temas = mezcla(T).slice(0,6); let i = 0;
  el.innerHTML = marco(a, `${bocadillo('c9','¡Duelo de opiniones! ¿Qué es mejor?','Opinion duel! Which is better?','copa')}
    <div class="marcador-pro" id="dM"></div>
    <div class="panel-oscuro" style="--c:#F472B6"><div class="vs" id="dV"></div><div class="frase-grande" id="dQ"></div>
      <div class="molde">… es / son <span class="rebelde" style="--c:#FACC15">mejor(es)</span> <span class="que">que</span> … porque…</div>
      <div class="fila-btn"><button class="btn peq" style="--c:#CA8A04" id="dA">⭐ ¡Bien dicho! +1</button><button class="btn peq" style="--c:#0284C7" id="dP">🍎 El profe lo dijo bien +1</button><button class="btn peq no" id="dT">🚨 ¡Pilló al profe! +1</button></div>
      <div class="fila-btn"><button class="btn ok" id="dS">Siguiente tema ▶</button></div></div>`);
  const M = marcador('#dM');
  const tema = () => { const t = temas[i]; $('#dV').innerHTML = `<span class="e">${t[0]}</span><span class="x">vs</span><span class="e">${t[1]}</span>`;
    $('#dQ').innerHTML = `¿Qué es ${reb('mejor')}: ${t[2]} o ${t[3]}?`; habla(`¿Qué es mejor: ${t[2]} o ${t[3]}?`); };
  $('#dA').onclick = () => { M.punto('a'); sOk(); cocoAccion('c9','salta'); };
  $('#dP').onclick = () => { M.punto('p'); sPop(); };
  $('#dT').onclick = () => { M.punto('a'); sOk(); confeti(30); dice('c9','¡Te pillé, profe! 🚨','Caught you!'); };
  $('#dS').onclick = () => { i++; prog(i, 6); if (i < 6) tema(); else { E.extra.duelo = [M.a, M.p]; estrella('duelo', M.a >= M.p ? '¡Has ganado el duelo!' : '¡Qué duelo tan reñido!'); } };
  tema();
 }},

/* ───────────── 10 · EL TERMÓMETRO ───────────── */
{id:'termo', emo:'🌡️', tit:'El termómetro', desc:'Ordena de lo mejor a lo peor', en:'Rank from best to worst', min:5, c:'#4ADE80', n:4,
 nota:`<b>Objetivo:</b> ordenar por opinión y decir <b>lo mejor es… / lo peor es…</b> (lo = la cosa en general).<br>
  Guion: <q>¿Qué es lo mejor de la lista? Tócalo primero.</q> No hay orden correcto: es su opinión. Al final, que lo diga: <q>Lo mejor es mi cumpleaños y lo peor es perder el autobús.</q><br>
  <b>Criterio:</b> ✓ cuando diga las dos frases. Pregúntale una: <q>¿Por qué es peor que…?</q>`,
 init(el, a){
  const SETS = [[['🎂','tu cumpleaños'],['📝','un examen sorpresa'],['🏖️','el primer día de vacaciones'],['🚌','perder el autobús']],
    [['🍕','pizza para cenar'],['🥦','brócoli para cenar'],['🍦','helado de postre'],['🐟','pescado con espinas']],
    [['☀️','un día de sol'],['🌧️','un día de lluvia'],['❄️','un día de nieve'],['🌪️','un huracán']],
    [['🎮','jugar a la consola'],['🧹','limpiar tu cuarto'],['📚','hacer los deberes'],['⚽','jugar al fútbol']],
    [['🐶','un perro en casa'],['🕷️','una araña en tu cama'],['🐠','un pez en el salón'],['🦜','un loro que habla']],
    [['🎢','una montaña rusa'],['🦷','ir al dentista'],['🎁','abrir regalos'],['⏰','despertarte a las 6']]];
  const sets = mezcla(SETS).slice(0,4); let r = 0, orden = [];
  el.innerHTML = marco(a, `${bocadillo('c10','¿Qué es lo mejor? ¿Y lo peor? ¡Tú decides!','What’s the best? And the worst? You decide!','copa')}
    <div class="termo-zona"><div><div class="ranking" id="tR"></div><div class="situaciones" id="tS"></div></div>
      <div class="termometro"><span>😍 lo mejor</span><span>🙂</span><span>😕</span><span>😱 lo peor</span></div></div>
    <div class="fb bien" id="tF"></div><div class="fila-btn" id="tB" style="display:none"><button class="btn ok" id="tOk">✓ ¡Lo dijo!</button></div>`);
  const carga = () => { orden = []; $('#tF').innerHTML = ''; $('#tB').style.display = 'none';
    $('#tR').innerHTML = [1,2,3,4].map(n => `<div class="rango" data-n="${n-1}"><span class="num">${['🥇','🥈','🥉','💩'][n-1]}</span><span class="item"></span></div>`).join('');
    $('#tS').innerHTML = mezcla(sets[r].map((s,j) => [s,j])).map(([s,j]) => `<button class="situ" data-j="${j}"><span class="em">${s[0]}</span>${s[1]}</button>`).join('');
    $$('#tS .situ').forEach(b => b.onclick = () => { const s = sets[r][+b.dataset.j]; b.classList.add('usada'); const ra = $(`.rango[data-n="${orden.length}"]`); ra.classList.add('lleno'); ra.querySelector('.item').innerHTML = `<span class="em">${s[0]}</span>${s[1]}`; orden.push(s); sPop();
      if (orden.length === 4){ const f = `Lo mejor es ${orden[0][1]} y lo peor es ${orden[3][1]}.`; $('#tF').innerHTML = pinta(f) + '<div class="en">Now say it!</div>'; habla(f); $('#tB').style.display = ''; } }); };
  $('#tOk').onclick = () => { r++; prog(r, 4); sOk(); confeti(30); if (r < 4) carga(); else estrella('termo','¡Qué buen termómetro!'); };
  carga();
 }},

/* ───────────── 11 · LA ENTREVISTA ───────────── */
{id:'entrevista', emo:'🎤', tit:'La entrevista de la gala', desc:'Coco te entrevista en la alfombra roja', en:'Coco interviews you on the red carpet', min:6, c:'#FB923C', n:6,
 nota:`<b>Objetivo:</b> conversar sobre su vida con los cuatro rebeldes. <b>Haz siempre una repregunta tuya</b> después de cada respuesta.<br>
  <b>Cuenta como ✓:</b> respuesta con mejor/peor/mayor/menor bien usado. <b>Si</b> contesta con una palabra, pide la frase: <q>Dilo entero: mi mejor amiga es…</q>`,
 init(el, a){
  const P = [['👨‍👩‍👧','¿Quién es el mayor de tu familia? ¿Y el menor?','El mayor es… y la menor es…'],['🤝','¿Quién es tu mejor amigo o amiga? ¿Por qué?','Mi mejor amiga es… porque…'],
    ['🥦','¿Cuál es la peor comida para ti?','Para mí, la peor comida es…'],['🏫','¿Qué es mejor: el colegio o las vacaciones? ¿Por qué?','Las vacaciones son mejores que… porque…'],
    ['📚','¿Qué asignatura es mejor para ti? ¿Y cuál es peor?','La mejor es… y la peor es…'],['🧒','¿Eres mayor o menor que tu mejor amigo o amiga?','Soy mayor / menor que…'],
    ['🌎','¿Cuál es el mejor país del mundo para unas vacaciones?','El mejor país es… porque…']];
  const Q = mezcla(P).slice(0,6); let i = 0, bloq = false;
  el.innerHTML = marco(a, `${bocadillo('c11','¡Estamos en la alfombra roja! ¿Puedo hacerte unas preguntas? 🎤','We are on the red carpet! Can I ask you some questions?','copa')}
    <div class="entrevista"><div class="vs"><span class="e" id="eE"></span></div><div class="q" id="eQ"></div>
      <div class="fila-btn"><button class="btn sec peq" id="eP">💡 Pista</button><button class="btn sec peq" id="eO">🔊</button></div>
      <div class="pista molde" id="ePi"></div><div class="fila-btn"><button class="btn ok" id="eOk">✓ ¡Lo dijo!</button></div></div>`);
  const carga = () => { bloq = false; const q = Q[i]; $('#eE').textContent = q[0]; $('#eQ').innerHTML = pinta(q[1]); $('#ePi').innerHTML = pinta(q[2]); $('#ePi').classList.remove('ver'); habla(q[1]); };
  $('#eP').onclick = () => $('#ePi').classList.add('ver'); $('#eO').onclick = () => { if (Q[i]) habla(Q[i][1]); };
  $('#eOk').onclick = () => { if (bloq || i >= 6) return; bloq = true; i++; prog(i, 6); sOk(); cocoAccion('c11','salta');
    if (i < 6){ dice('c11', azar(['¡Qué interesante!','¡Me encanta!','¡No me digas!','¡Genial!']) + ' Siguiente pregunta…','Next question…'); TIMERS.push(setTimeout(carga, 1500)); }
    else TIMERS.push(setTimeout(() => estrella('entrevista','¡Gran entrevista!'), 1200)); };
  carga();
 }},

/* ───────────── 12 · TUS PROPIOS PREMIOS ───────────── */
{id:'tuspremios', emo:'🏆', tit:'Tus propios premios', desc:'Presenta tu gala: cuatro premios tuyos', en:'Host your own gala: four awards', min:8, c:'#FACC15', n:4,
 nota:`<b>Objetivo: la salida de la clase.</b> Ella presenta su propia gala: <b>cuatro premios</b> con mejor / peor / mayor / menor, uno de cada si puede.<br>
  1. Elige cuatro categorías (o inventa) y escribe tú los ganadores que diga. 2. Pulsa «¡A presentar!». 3. Presenta cada uno con voz de gala:
  <q>Y el premio a la mejor comida es para… ¡las arepas! Porque son mejores que la pizza.</q><br>
  <b>Cuenta como ✓:</b> el premio + ganador + una comparación con que. Los premios salen en el certificado.`,
 init(el, a){
  const CAT = ['la mejor comida','la peor comida','el mejor deporte','el peor deporte','la mejor película','la persona mayor de mi familia','la persona menor de mi familia','el mejor amigo','el mejor lugar','la peor tarea de casa','el mejor animal','el peor día'];
  let elegidas = [], j = 0;
  el.innerHTML = marco(a, `${bocadillo('c12', g('¡Ahora la presentadora eres tú!','¡Ahora el presentador eres tú!') + ' Elige cuatro premios.','Now you are the host! Choose four awards.','copa')}
    <div id="tpElige"><div class="chips-cat" id="tpC">${CAT.map(c => `<button class="chip-cat" data-c="${c}">${pinta(c)}</button>`).join('')}</div>
      <div class="trofeos" id="tpT"></div><div class="fila-btn"><button class="btn" style="--c:#CA8A04" id="tpGo">🎤 ¡A presentar!</button></div></div>
    <div id="tpPres" style="display:none"><div class="escenario-gala abierto" style="min-height:0"><div class="foco"></div><div class="trofeos" id="tpL"></div></div>
      <div class="fila-btn"><button class="btn ok" id="tpOk">✓ ¡Premio entregado!</button><button class="btn sec" id="tpOt">↻ Otra vez</button></div></div>`);
  const pintaT = () => { $('#tpT').innerHTML = elegidas.map((c,i) => `<div class="trofeo"><span class="copa">🏆</span><div class="cat">${pinta(may(c))}</div><input data-i="${i}" placeholder="¿Para quién es?"></div>`).join(''); };
  $$('#tpC .chip-cat').forEach(b => b.onclick = () => { const c = b.dataset.c;
    if (elegidas.includes(c)){ elegidas = elegidas.filter(x => x !== c); b.classList.remove('on'); } else if (elegidas.length < 4){ elegidas.push(c); b.classList.add('on'); sPop(); } else sMal();
    const vals = $$('#tpT input').map(x => x.value); pintaT(); $$('#tpT input').forEach((x,i) => x.value = vals[i] || ''); });
  $('#tpGo').onclick = () => {
    if (elegidas.length < 4){ sMal(); dice('c12','¡Elige cuatro premios!','Choose four awards!'); return; }
    E.extra.premios = elegidas.map((c,i) => [c, ($(`#tpT input[data-i="${i}"]`).value.trim() || '…')]);
    $('#tpElige').style.display = 'none'; $('#tpPres').style.display = '';
    $('#tpL').innerHTML = E.extra.premios.map((p,i) => `<div class="trofeo" id="tr${i}"><span class="copa">🏆</span><div class="cat">${pinta(may(p[0]))}</div><div class="dicho-ok">${esc(p[1])}</div></div>`).join('');
    $('#tr0').style.outline = '6px solid #fff'; sFanfarria(); dice('c12','¡Empieza tu gala! «Y el premio a… es para…»','Your gala begins!');
  };
  $('#tpOk').onclick = () => { if (j >= 4) return; $('#tr'+j).classList.add('ok'); $('#tr'+j).style.outline = ''; sFanfarria(); confeti(60); j++; prog(j, 4);
    if (j < 4) $('#tr'+j).style.outline = '6px solid #fff'; else TIMERS.push(setTimeout(() => estrella('tuspremios','¡Qué gala tan increíble!'), 1200)); };
  $('#tpOt').onclick = () => { sMal(); habla('¡Otra vez! Y el premio a…'); };
 }}
];

/* ───────────── PLAN Y CERTIFICADO ───────────── */
function planHTML(){ return `
  <h3>🎯 Objetivo (can-do)</h3>
  <p>Al terminar, ${g('la alumna','el alumno')} <b>compara con mejor, peor, mayor y menor sin decir «más bueno» ni «más mejor»</b>, dice el récord (<i>el mejor del mundo, la mayor de mi familia</i>) y defiende su opinión en un duelo.</p>
  <h3>🧩 Un solo punto de lengua</h3>
  <p>Los cuatro rebeldes de la comparación: ${reb('mejor')} (no «más bueno»), ${reb('peor')} (no «más malo»), ${reb('mayor')} y ${reb('menor')} (edad de personas). <b>Nunca «más mejor».</b> No cambian con chico / chica: <i>la arepa es mejor</i>; en plural, <i>mejores</i>.<br>
  Repaso de la clase 1: <span class="mas">más</span> … <span class="que">que</span>, el más … <span class="del">del</span> mundo, porque.<br>
  <b>Matiz:</b> «más viejo» y «más joven» son correctos, pero con personas lo normal es mayor / menor. Para el tamaño se sigue diciendo más grande / más pequeño.</p>
  <h3>⏱️ Reparto de 75 minutos</h3>
  <table><tr><th>Min</th><th>Actividad</th><th>Para qué</th></tr>
    <tr><td>0-3</td><td>Inicio + reto de voz de la clase 1</td><td>Escuchar si dijo «más bueno»: es el gancho</td></tr>
    <tr><td>3-9</td><td>1 · ¡Empieza la gala!</td><td>Descubrir los cuatro rebeldes</td></tr>
    <tr><td>9-14</td><td>2 · La alarma del jurado</td><td>Reconocer los errores típicos</td></tr>
    <tr><td>14-20</td><td>3 · ¿Quién es mayor?</td><td>mayor / menor con edades</td></tr>
    <tr><td>20-27</td><td>5 · Laboratorio 2.0</td><td>Construir la frase sin el «más» trampa</td></tr>
    <tr><td>27-34</td><td>4 · La gran cata</td><td><b>Hablar:</b> opinar sobre comida latinoamericana</td></tr>
    <tr><td>34-38</td><td>7 · Parejas rebeldes</td><td>Repaso tranquilo (se puede saltar)</td></tr>
    <tr><td>38-45</td><td>8 · El álbum de tu familia</td><td>Personas de verdad</td></tr>
    <tr><td>45-50</td><td>10 · El termómetro</td><td>Lo mejor / lo peor (se puede saltar)</td></tr>
    <tr><td>50-57</td><td>6 · La ruleta de los premios</td><td>El récord de su vida</td></tr>
    <tr><td>57-65</td><td>9 · El duelo de opiniones</td><td><b>Conversar</b> contra el profe</td></tr>
    <tr><td>65-71</td><td>11 · La entrevista</td><td><b>Conversar</b> con repreguntas</td></tr>
    <tr><td>71-75</td><td>12 · Tus propios premios + certificado</td><td>Salida: su propia gala</td></tr></table>
  <p>Si la clase es de 60 minutos, salta la 7 y la 10 y acorta la 11 a tres preguntas.</p>
  <h3>✅ Criterio de salida</h3>
  <p>Presenta cuatro premios propios con mejor / peor / mayor / menor y una comparación con <i>que</i> en cada uno, sin «más bueno» ni «más mejor».</p>
  <h3>🧠 Los tres fallos que vas a oír</h3>
  <ul><li><b>«más bueno / más malo»</b> con cosas → corrige siempre: <q>más bueno… ¡mejor!</q></li>
    <li><b>«más mejor»</b> → <q>Mejor ya lleva el más dentro.</q></li>
    <li><b>«mayor» para el tamaño</b> («el elefante es mayor que el ratón») → <q>Mayor = años. Tamaño = más grande.</q></li></ul>
  <h3>Sistemas</h3><p>Estrellas (${N}) y certificado. Sistema extra: <b>el marcador contra el profe</b> (actividad 9). La clase cambia cada vez: alarma, edades, cata, ruleta, duelo, termómetro y entrevista salen al azar.</p>
  <h3>📝 Tarea</h3><p>La tarea en PDF y el reto de voz: 45 segundos presentando «Los premios de mi casa».</p>
  <h3>➡️ Gancho para la clase 3</h3><p>En el duelo seguro que algo quedó «igual de bueno»: ese es el tema de la siguiente expedición, <b>¡Empate en la selva!</b> (tan… como, menos… que).</p>`; }
function certHTML(){
  const hoy = new Date().toLocaleDateString('es', {day:'numeric', month:'long', year:'numeric'});
  const pr = E.extra.premios;
  return `<div class="slot">${cocoSVG(null,'copa')}</div><div class="top">★ LOS PREMIOS DE LA SELVA ★</div>
    <h2>Certificado de ${g('Presentadora','Presentador')} de Gala</h2><div>Este certificado es para</div>
    <div class="nombre">${esc(E.nombre || '__________')}</div>
    <div class="cando">porque ya compara con los cuatro rebeldes, sin decir «más bueno» ni «más mejor»:</div>
    <div class="adjs">${Object.keys(R).map(k => `<span style="--c:${R[k].c}">${R[k].e} ${k} <s style="opacity:.55;font-weight:700">${R[k].no}</s></span>`).join('')}</div>
    ${pr ? `<div style="font-weight:900;margin-top:10px">🏆 Sus premios</div><div class="premios-c">${pr.map(p => `<div>${pinta(may(p[0]))}: ${esc(p[1])}</div>`).join('')}</div>` : ''}
    <div class="repaso"><b>Repaso de la clase 1:</b> más … que · el más … del mundo · porque</div>
    <div class="deber">📝 <b>Deberes:</b><br>1. La tarea en PDF «Los Premios de la Selva».<br>
      2. 🎤 <b>Reto de voz:</b> 45 segundos presentando «Los premios de mi casa»: el mejor, el peor, el mayor y el menor de algo de tu casa. Sin leer.</div>
    <div class="firma"><span>Coco 🎩 · presentador</span><span>${hoy}</span><span>Profe: __________</span></div>`;
}
