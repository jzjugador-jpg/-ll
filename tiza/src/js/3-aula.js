/* ---------- textos que ve el estudiante, en el idioma que aprende ---------- */
const TX={es:{elige:'¿A qué jugamos?',volver:'Juegos',regla:'La regla',palabras:'Palabras nuevas',repaso:'¿Te acuerdas?',memoria:'Memoria',cual:'¿Cuál es?',ordena:'Ordena la frase',falta:'Falta una palabra',charla:'Hablamos',diploma:'Diploma',
  que:'¿Qué es?',toca:'Toca la carta',sig:'Siguiente',hablamos:'Hablamos',turno:'Ahora preguntas tú',mira:'Mira',comp:'Compara',ojo:'¡Ojo!',r_mira:'Lee las frases. ¿Qué tienen en común las partes de color?',dijo:'Lo dijo ✓',otra:'Otra vez',casi:'¡Casi! Una vez más.',saltar:'Saltar',imprimir:'Imprimir diploma',
  c_regla:'Explícale la regla a tu profe con tus palabras. Después di una frase tuya.',c_palabras:'Elige una palabra y cuenta algo de ti con ella.',c_repaso:'¿Cuál de estas palabras usas más? Cuenta cuándo.',c_memoria:'Elige dos palabras y cuenta una mini historia.',c_cual:'¿Cuál es tu favorita? ¿Por qué?',
  c_ordena:'Cambia esta frase para que hable de ti:',c_falta:'Di algo verdadero y algo falso con esta frase. Tu profe adivina cuál es cuál.',c_tu:'Hazle una pregunta a tu profe con esta palabra:',c_tu0:'Hazle una pregunta a tu profe sobre el tema de hoy.',
  dip_hoy:'Hoy,',dip_puede:'ya puede:',dip_pal:'Palabras que aprendió',
  s:{recupera:'Recuperación',descubre:'Descubre',regla:'La regla',drill:'Práctica rápida',ordena:'Ordena la frase',error:'Tu propio error',charla:'Conversación',escribe:'Escribes tú',corrige:'Te corriges tú',puente:'Puente'},
  cs:{recupera:'Elige una de estas palabras y cuéntame algo real de tu semana.',recupera0:'¿Qué hiciste desde la última clase? Cuéntamelo en tres frases.',descubre:'¿En tu idioma se dice igual o diferente? Dame un ejemplo.',regla:'Explícame la regla con tus palabras y dame un ejemplo tuyo.',drill:'Elige una frase y cámbiala para que sea verdad para ti.',ordena:'Hazme una pregunta a mí con una de estas frases.',
    error:'¿Por qué crees que te pasa? ¿Cómo lo vas a recordar?',charla:'Ahora pregúntame tú a mí. Hazme dos preguntas sobre el tema.',escribe:'Antes de escribir, cuéntame en voz alta qué vas a poner.',corrige:'¿Qué fue lo más difícil de hoy? ¿Qué te salió mejor?',puente:'¿Dónde vas a usar esto esta semana? Dime una situación real.'},
  s_ord:'Toca las palabras en orden.',s_ordf:'frases ordenadas a la primera',s_ordv:'Hoy no hay frases para ordenar.',s7t:'Hoy…',
  s1x:'Sin mirar tus notas.',s1a:'Haz una frase con cada palabra:',s1b:'¿Qué recuerdas de la última clase? Dime tres cosas.',s2x:'Lee estas frases en voz alta. ¿Qué tienen en común las partes marcadas?',s2v:'Mira estas palabras. ¿Cuáles conoces ya?',
  s4x:'Elige la opción correcta. Rápido, sin pensar demasiado.',s4v:'Hoy no hay frases para practicar. Di tú seis frases con la regla.',s4f:'aciertos a la primera',
  s5x:'Estas frases tienen un error tuyo. Corrígelas en voz alta.',s5v:'Todavía no hay errores anotados.',s6v:'Cuéntame algo usando la regla de hoy.',s6f:'Hecho. Lo usaste en un contexto nuevo.',
  s7:['Usé la regla sin mirar.','Me corregí al menos una vez.','Puedo explicar la regla con mis palabras.'],s8x:'Escribe cinco líneas. Usa la regla de hoy.',s9x:'Lee tu texto en voz alta y revisa:',s9:['¿Usé la regla de hoy?','¿Concuerdan los verbos y las palabras?','¿Suena natural al leerlo?'],
  s10x:'Para la próxima clase:',s10a:'Haz la hoja de tarea.',s10b:'Graba un audio de 30 segundos con la regla de hoy.',
  hoja:{tarea:'Tarea',fecha:'Para el',chuleta:'La chuleta',trampas:'Las trampas',e1:'Une cada palabra con su pareja',e2:'Completa con la palabra correcta',e3:'Ordena las palabras y escribe la frase',e4:'Responde con una frase completa',e5:'Escribe',e5x:n=>`Escribe ${n} frases. Usa al menos tres palabras de la chuleta.`,voz:'Reto de voz',vozx:'Graba un audio de 30 segundos y envíaselo a tu profe:',sem:'¿Cómo te fue?',sems:['Fácil','Más o menos','Difícil'],fam:'Para la familia',fam1:'Hoy trabajamos esto:',fam2:'Juego de 5 minutos: pídele que te enseñe tres palabras nuevas y que haga una frase con cada una.'}},
 en:{elige:'What shall we play?',volver:'Games',regla:'The rule',palabras:'New words',repaso:'Do you remember?',memoria:'Memory',cual:'Which one?',ordena:'Order the sentence',falta:'Missing word',charla:"Let's talk",diploma:'Diploma',
  que:'What is it?',toca:'Tap the card',sig:'Next',hablamos:"Let's talk",turno:'Now you ask',mira:'Look',comp:'Compare',ojo:'Watch out!',r_mira:'Read the sentences. What do the colored parts have in common?',dijo:'Said it ✓',otra:'Again',casi:'Almost! One more time.',saltar:'Skip',imprimir:'Print diploma',
  c_regla:'Explain the rule to your teacher in your own words. Then say your own sentence.',c_palabras:'Pick one word and tell something about yourself with it.',c_repaso:'Which of these words do you use the most? Tell when.',c_memoria:'Pick two words and tell a mini story.',c_cual:'Which is your favorite? Why?',
  c_ordena:'Change this sentence so it is about you:',c_falta:'Say something true and something false with this sentence. Your teacher guesses which is which.',c_tu:'Ask your teacher a question with this word:',c_tu0:"Ask your teacher a question about today's topic.",
  dip_hoy:'Today,',dip_puede:'can now:',dip_pal:'Words learned',
  s:{recupera:'Warm-up',descubre:'Notice',regla:'The rule',drill:'Quick drill',ordena:'Order the sentence',error:'Your own mistake',charla:'Conversation',escribe:'You write',corrige:'You correct',puente:'Bridge'},
  cs:{recupera:'Pick one of these words and tell me something real about your week.',recupera0:'What have you done since last class? Tell me in three sentences.',descubre:'Is it the same or different in your language? Give me an example.',regla:'Explain the rule in your own words and give me your own example.',drill:'Pick one sentence and change it so it is true for you.',ordena:'Ask me a question using one of these sentences.',
    error:'Why do you think this happens? How will you remember it?',charla:'Now you ask me. Ask me two questions about the topic.',escribe:'Before you write, tell me out loud what you are going to say.',corrige:'What was the hardest part today? What went best?',puente:'Where will you use this this week? Tell me a real situation.'},
  s_ord:'Tap the words in order.',s_ordf:'sentences ordered first time',s_ordv:'No sentences to order today.',s7t:'Today…',
  s1x:'Without looking at your notes.',s1a:'Make a sentence with each word:',s1b:'What do you remember from last class? Tell me three things.',s2x:'Read these sentences aloud. What do the marked parts have in common?',s2v:'Look at these words. Which ones do you already know?',
  s4x:'Choose the right option. Quick, don\'t overthink it.',s4v:'No sentences to drill today. Say six sentences with the rule.',s4f:'right first time',
  s5x:'These sentences have a mistake of yours. Correct them aloud.',s5v:'No mistakes noted yet.',s6v:'Tell me something using today\'s rule.',s6f:'Done. You used it in a new context.',
  s7:['I used the rule without looking.','I corrected myself at least once.','I can explain the rule in my own words.'],s8x:'Write five lines. Use today\'s rule.',s9x:'Read your text aloud and check:',s9:['Did I use today\'s rule?','Do the verbs and words agree?','Does it sound natural?'],
  s10x:'For next class:',s10a:'Do the homework sheet.',s10b:'Record a 30-second audio using today\'s rule.',
  hoja:{tarea:'Homework',fecha:'Due',chuleta:'Cheat sheet',trampas:'Watch out!',e1:'Match each word with its pair',e2:'Fill in the right word',e3:'Put the words in order and write the sentence',e4:'Answer with a full sentence',e5:'Write',e5x:n=>`Write ${n} sentences. Use at least three words from the cheat sheet.`,voz:'Voice challenge',vozx:'Record a 30-second audio and send it to your teacher:',sem:'How did it go?',sems:['Easy','So-so','Hard'],fam:'For the family',fam1:'Today we worked on this:',fam2:'5-minute game: ask them to teach you three new words and make a sentence with each one.'}}};

/* ---------- Aula: la clase en pantalla ---------- */
let M=null, T=null; // M: clase en curso (tutor). T: tarea en línea (estudiante).
const JUEGOS={regla:['💡','#F2A900'],palabras:['✨','#FF5D5D'],repaso:['⏰','#FF9F1C'],memoria:['🃏','#1FB5A6'],cual:['🎯','#3D8BFF'],ordena:['🧩','#8E5BE8'],falta:['❓','#EE4FA8'],charla:['💬','#0096C7'],diploma:['🏆','#6BA600']};
const dib=(k,cls='')=>`<img class="dib ${cls}" src="${ARTE[k]}" alt="">`;
const hayRegla=c=>!!(c.regla||c.idea||tablaDe(c).length);
/* Qué juegos se pueden armar con lo que tiene la clase, y por qué no los demás. */
function posibles(c){const cp=c.palabras.filter(pista),r=(c.repaso||[]).filter(pista);
  return{palabras:c.palabras.length?'':'Necesita al menos una palabra.',regla:hayRegla(c)?'':'Necesita una explicación.',repaso:r.length>=2&&r.length+cp.length>=3?'':'Sale cuando hay palabras de clases anteriores.',
    memoria:cp.length>=3?'':'Necesita 3 palabras con dibujo o traducción.',cual:cp.length>=3?'':'Necesita 3 palabras con dibujo o traducción.',ordena:c.frases.length?'':'Necesita al menos una frase.',falta:c.frases.length>=2?'':'Necesita 2 frases.',charla:c.preguntas.length?'':'Necesita al menos una pregunta.',diploma:''}}
function actividades(c){const p=posibles(c),sin=c.sin||[];return ACTS.peque.filter(k=>!p[k]&&(k==='diploma'||!sin.includes(k)))}
function relojTxt(c){const s=Math.floor((Date.now()-M.ini)/1000);return`${pad(Math.floor(s/60))}:${pad(s%60)} / ${c.dur}`}
function reloj(){const e=$('#reloj'),c=M&&C(M.id);if(!e||!c)return;e.textContent=relojTxt(c);e.classList.toggle('tarde',(Date.now()-M.ini)/6e4>(M.fin||c.dur))}
const barra=(c,extra='')=>`<header class="barra">${extra||'<button data-a="salirAula" aria-label="Salir de la clase">✕</button>'}<span class="tt">${esc(c.titulo)}</span><span id="reloj">${relojTxt(c)}</span><button data-a="profe" data-g="profe" aria-pressed="${M.profe}">Profe</button><button class="p" data-a="terminar" data-g="terminar">Terminar</button></header>`;
V.dar=id=>{const c=C(id),a=c&&A(c.alumnoId);if(!a||c.estado==='vacia')return V.inicio();
  if(!M||M.id!==id){if(M)clearInterval(M.tic);M={id,ini:Date.now(),profe:false,est:{},dijo:0,otra:0,act:null,d:null,i:0,max:0,pg:0,cierre:false,errHoy:[],texto:'',chk:{},fs:{},conv:{},fk:'',pal:{},fr:[0,0],ses:c.formato!=='peque'};M.tic=setInterval(reloj,1000)}
  return M.ses?aulaSesion(c,a,TX[a.idioma]):aulaPeque(c,a,TX[a.idioma])};
/* El juego activo: el de la tarea en línea, el de la fase de la sesión o el del menú de juegos. */
const jd=k=>T?T.d:M?(M.ses?M.fs[k]:M.d):null;
/* Apunta solo cómo le fue: palabra acertada o fallada a la primera, y frases. De aquí sale el perfil. */
function anota(q,ok){const R=T||M;if(!R)return;if(q.w){if(!ok)R.pal[q.w]=0;else if(R.pal[q.w]==null)R.pal[q.w]=1}if(q.fr){R.fr[1]++;if(ok)R.fr[0]++}}
function finJuego(d){if(T)tareaSig();else if(M.ses)d.fin=true;else d.habla=1}
function quizDe(ws,modo,todo){return baraja(ws).slice(0,8).map(w=>({w:w.p,q:modo==='e'?w.p:pista(w),em:modo!=='e'&&!!w.e,ops:baraja([w,...baraja(todo.filter(o=>o.p!==w.p&&pista(o)!==pista(w))).slice(0,3)]).map(o=>({t:modo==='e'?pista(o):o.p,em:modo==='e'&&!!o.e,ok:o.p===w.p}))}))}
function quizHuecos(c,max){const hs=c.frases.map(f=>hueco(f,c)),banco=[...new Set([...hs.map(x=>x.k),...c.palabras.map(w=>w.p)])];
  return baraja(hs).slice(0,max).map(h=>{const ini=!norm(h.a),min=h.k[0]===h.k[0].toLowerCase(),f=o=>ini?o[0].toUpperCase()+o.slice(1):min?o[0].toLowerCase()+o.slice(1):o,pw=c.palabras.find(w=>norm(w.p)===norm(h.k));
    return{fr:1,w:pw?pw.p:'',frase:h,ops:baraja([h.k,...baraja(banco.filter(o=>norm(o)!==norm(h.k))).slice(0,2)]).map(o=>({t:f(o),ok:o===h.k}))}})}
const frasesOrd=(fs,n)=>baraja(fs).slice(0,n).map(f=>{const ok=limpia(f).split(/\s+/).filter(Boolean);let b=baraja(ok.map((t,i)=>({t,i})));if(ok.length>1&&b.every((x,i)=>x.i===i))b.reverse();return{ok,pool:b,puesto:[]}});
function iniciar(k,c){const cp=c.palabras.filter(pista),rep=(c.repaso||[]).filter(pista),todo=[...cp,...rep],b={i:0,fz:baraja(c.frases)[0]||'',wz:baraja(c.palabras)[0]||null};
  if(k==='palabras')return{...b,ver:false};
  if(k==='repaso')return{...b,quiz:quizDe(rep,'p',todo)};
  if(k==='cual')return{...b,quiz:quizDe(cp,'e',todo)};
  if(k==='falta')return{...b,quiz:quizHuecos(c,6)};
  if(k==='memoria'){const ws=baraja(cp).slice(0,6);return{...b,cartas:baraja(ws.flatMap((w,j)=>[{j,t:pista(w),em:!!w.e},{j,t:w.p}])),arriba:[],hechas:0,n:ws.length}}
  if(k==='ordena')return{...b,fr:frasesOrd(c.frases,4)};
  return b}
function quizHTML(q,titulo){const preg=q.frase?`${esc(q.frase.a)}<u>&nbsp;</u>${esc(q.frase.d)}`:q.em?`<span class="e">${esc(q.q)}</span>`:esc(q.q);
  return`${titulo}<p class="preg">${preg}</p><div class="ops">${q.ops.map((o,i)=>`<button class="opc${o.em?' em':''}" data-a="op" data-i="${i}">${esc(o.t)}</button>`).join('')}</div>`}
const ordenaHTML=f=>`<div class="linea${f.bien?' ok':''}" id="linea">${f.puesto.map((x,i)=>`<button class="ficha" data-a="quita" data-i="${i}">${esc(x.t)}</button>`).join('')}</div><div class="fichas">${f.pool.map((x,i)=>`<button class="ficha" data-a="pon" data-i="${i}">${esc(x.t)}</button>`).join('')}</div>`;
/* La explicación en tres pasos: mira los ejemplos, lee la regla, compara y evita la trampa. */
function pasosRegla(c,l,L){const hs=c.frases.slice(0,3).map(f=>hueco(f,c)),P=[],regla=explHTML(c,l,'rit'),comp=explHTML(c,l,'c'),ojo=explHTML(c,l,'o');
  if(hs.length)P.push([L.mira,'idea',`<p class="rgq">${L.r_mira}</p><ul class="ej">${hs.map(h=>`<li>${esc(h.a)}<mark>${esc(h.k)}</mark>${esc(h.d)}</li>`).join('')}</ul>`]);
  if(regla)P.push([L.regla,'lapiz',regla]);if(comp||ojo)P.push([comp?L.comp:L.ojo,'duda',comp+ojo]);return P.length?P:[[L.regla,'lapiz',`<p class="rgq">${esc(c.objetivo||c.titulo)}</p>`]]}
/* Momento de conversación al final de cada juego: primero habla de sí mismo, después le pregunta al profe. */
function momentoHTML(c,L,k,d){const dos=d.habla===2||k==='charla',w=d.wz;let txt=L['c_'+k],mat='';
  if(dos){txt=w?L.c_tu:L.c_tu0;if(w)mat=`<p class="dicho">${w.e?`<span>${esc(w.e)}</span> `:''}${esc(w.p)}</p>`}
  else if(k==='ordena'||k==='falta')mat=d.fz?`<p class="dicho">${esc(limpia(d.fz))}</p>`:'';
  else if(k==='regla')mat=c.regla?`<p class="dicho">${esc(c.regla)}</p>`:'';
  else mat=`<div class="f" style="justify-content:center;gap:6px">${chipsPal((k==='repaso'?c.repaso:c.palabras).slice(0,8))}</div>`;
  return`<div class="tabla conv">${dib('habla','masc')}<h3>💬 ${dos?L.turno:L.hablamos}</h3><p class="reto">${esc(txt)}</p>${mat}<p class="casi">${d.casi?L.casi:''}</p><div class="f" style="justify-content:center"><button class="gordo otra" data-a="otra">${L.otra}</button><button class="gordo dijo" data-a="dijo" data-g="dijo">${L.dijo}</button></div><button class="t" data-a="menu" style="color:#62626a">${L.saltar}</button></div>`}
function juegoHTML(c,a,L){const k=M.act,d=M.d;
  if(d.habla)return momentoHTML(c,L,k,d);
  if(k==='regla'){const P=pasosRegla(c,a.idioma,L),p=P[Math.min(d.i,P.length-1)];return`<div class="tabla"><h3>${L.regla} · ${d.i+1}/${P.length}</h3><div class="rg">${dib(p[1],'masc')}<div class="rgx"><b class="rgt">${p[0]}</b>${p[2]}</div></div><div class="f" style="justify-content:center">${d.i?'<button class="gordo gris" data-a="rg" data-n="-1" aria-label="Anterior">←</button>':''}<button class="gordo" data-a="rg" data-n="1" data-g="avanza">${L.sig} →</button></div></div>`}
  if(k==='palabras'){const w=c.palabras[d.i],abierta=d.ver||!pista(w);return`<div class="tabla"><h3>${L.palabras} · ${d.i+1}/${c.palabras.length}</h3><button class="flash" data-a="voltear" aria-label="${L.toca}">${w.e?`<span class="e">${esc(w.e)}</span>`:''}${abierta?`<span class="w">${esc(w.p)}</span>${w.t&&w.e?`<span class="tr">${esc(w.t)}</span>`:''}`:`${w.e?'':`<span class="w">${esc(w.t)}</span>`}<span class="q">${L.que}</span>`}</button><div class="f" style="justify-content:center">${d.i?'<button class="gordo gris" data-a="pal" data-n="-1" aria-label="Anterior">←</button>':''}<button class="gordo" data-a="pal" data-n="1">${L.sig} →</button></div></div>`}
  if(d.quiz)return`<div class="tabla">${quizHTML(d.quiz[d.i],`<h3>${L[k]} · ${d.i+1}/${d.quiz.length}</h3>`)}</div>`;
  if(k==='memoria')return`<div class="tabla"><h3>${L.memoria}</h3><div class="mem">${d.cartas.map((x,i)=>`<button class="mc${x.em?' em':''}${x.h?' hecha':''}" data-a="carta" data-i="${i}" aria-label="Carta ${i+1}"><span>${esc(x.t)}</span></button>`).join('')}</div></div>`;
  if(k==='ordena')return`<div class="tabla"><h3>${L.ordena} · ${d.i+1}/${d.fr.length}</h3>${ordenaHTML(d.fr[d.i])}</div>`;
  if(k==='charla')return`<div class="tabla conv">${dib('habla','masc')}<h3>💬 ${L.charla} · ${d.i+1}/${c.preguntas.length}</h3><p class="reto">${esc(c.preguntas[d.i])}</p><p class="casi">${d.casi?L.casi:''}</p><div class="f" style="justify-content:center"><button class="gordo otra" data-a="otra">${L.otra}</button><button class="gordo dijo" data-a="dijo">${L.dijo}</button></div></div>`;
  return`<div class="diploma">${dib('fiesta','masc g')}<h3>${L.diploma}</h3><p>${L.dip_hoy}</p><p class="quien">${esc(a.nombre.replace(' (ejemplo)',''))}</p>${c.objetivo?`<p>${L.dip_puede}</p><p class="puede">${esc(c.objetivo)}</p>`:''}<p class="est">${'⭐'.repeat(Math.max(1,Object.keys(M.est).length))}</p>${c.palabras.length?`<p><small>${L.dip_pal}</small><br>${c.palabras.map(w=>esc((w.e?w.e+' ':'')+w.p)).join(' · ')}</p>`:''}<p><small>${fechaTxt(c.fecha,a.idioma,1)}${S.profe?' · '+esc(S.profe):''}</small></p><button class="gordo np" data-a="imprimir">${L.imprimir}</button></div>`}
function notaPeque(c,L,acts){const k=!M.act?'menu':M.d&&M.d.habla?'habla':M.act,N={
  menu:`Plan para ${c.dur} minutos: deja que elija el orden y calcula unos ${Math.max(3,Math.round(c.dur/acts.length))} minutos por juego. Cada juego termina con un momento para conversar; la estrella se gana ahí. Deja el diploma para el final.`,
  regla:'No leas la regla tú: primero que mire los ejemplos y te diga qué ve. Después lean la regla juntos y pídele un ejemplo suyo. Una sola regla por clase.',
  palabras:`Señala la carta y pregunta: «${L.que}». Cuenta tres segundos antes de ayudar. Que repita cada palabra dos veces. Si falla la misma dos veces, vuelve a ella al final.`,
  repaso:'Son palabras que ya vio o que falló antes. No las expliques otra vez: si no se acuerda, dale solo la primera sílaba.',
  memoria:'Cada vez que voltee una carta, que diga la palabra en voz alta. Si se queda callado, dila tú y que la repita.',
  cual:`Lee la palabra en voz alta antes de que toque. Si falla dos veces seguidas, vuelve a «${L.palabras}» y regresa después.`,
  ordena:'Primero que lea todas las palabras. Si se atasca, dile solo cuál va primero. Al terminar, que lea la frase completa.',
  falta:'Que lea la frase entera con la opción que eligió. Pregúntale por qué eligió esa. Aquí corrige solo la palabra, no la pronunciación.',
  charla:`Aquí se gana hablando. Acepta respuestas cortas, pero pide una frase completa antes de tocar «${L.dijo}». Si se equivoca, di tú la frase bien y toca «${L.otra}».`,
  habla:`Es una conversación, no un examen: responde tú también y pregunta «¿y por qué?». Toca «${L.dijo}» cuando lo diga en voz alta. Son dos turnos: primero habla de sí mismo y después te pregunta a ti.`,
  diploma:'Lee el diploma en voz alta con el estudiante. Dice lo que ya sabe hacer, no una nota. Después toca «Terminar».'};return`<aside class="notap"><b>Nota para el profe</b>${N[k]}</aside>`}
function aulaPeque(c,a,L){const acts=actividades(c);
  const esc_=M.act?juegoHTML(c,a,L):`<div class="saludo">${dib('hola','masc')}<h2>${L.elige}</h2></div><span class="cuenta">⭐ ${Object.keys(M.est).length} / ${acts.length-1}</span><div class="juegos" data-g="menu">${acts.map((k,i)=>`<button class="juego${M.est[k]?' ya':''}" style="--k:${JUEGOS[k][1]};--i:${i}" data-a="abrir" data-k="${k}"${k==='regla'?' data-g="jregla"':''}>${dib('i_'+k,'ico')}${L[k]}${M.est[k]?'<i>⭐</i>':''}</button>`).join('')}</div>`;
  return`<div class="aula peque" style="--nv:${NIVC[Math.max(0,NIV.indexOf(c.nivel))]}">${barra(c,M.act?`<button data-a="menu">← ${L.volver}</button>`:'')}<div class="escena"><div class="panel">${esc_}</div></div>${M.profe?notaPeque(c,L,acts):''}${M.cierre?cierreHTML(c,a):''}</div>`}

/* Sesión para 14+: fases con reloj, una sola regla y conversación al cerrar cada fase */
const PESOS={recupera:.08,descubre:.06,regla:.14,drill:.1,ordena:.08,error:.08,charla:.2,escribe:.12,corrige:.09,puente:.05};
function fases(c){const sin=c.sin||[],ks=ACTS.sesion.filter(k=>k==='puente'||!sin.includes(k)),tot=ks.reduce((s,k)=>s+PESOS[k],0);let ac=0;
  return ks.map(k=>{const ini=Math.round(ac*c.dur);ac+=PESOS[k]/tot;return{k,ini,fin:Math.round(ac*c.dur)}})}
function plan(c){if(c.formato==='peque'){const k=actividades(c),m=Math.max(2,Math.round(c.dur/k.length));return k.map(x=>[`${JUEGOS[x][0]} ${TX.es[x]}`,x==='diploma'?'al final':`${m} min`])}
  return fases(c).map((f,i)=>[`${i+1}. ${TX.es.s[f.k]}`,`min ${f.ini}–${f.fin}`])}
const NOTAS_S={recupera:'No expliques nada todavía: solo escucha qué recuerda. Anota un error para la fase «Tu propio error».',descubre:'Pregunta qué tienen en común y guarda silencio. Que lo descubra antes de ver la regla.',
  regla:'Una sola regla. Lean la tabla, da dos ejemplos tuyos y pídele uno suyo. Si pregunta por una excepción, dile que eso se ve otro día.',drill:'Rápido y sin explicar. Si falla más de dos, vuelve un minuto a la regla.',ordena:'Que lea la frase en voz alta cuando la termine. Si se atasca, dile solo cuál va primero.',
  error:'Escribe aquí un error que dijo hoy, tal cual lo dijo. Que lo corrija solo. No corrijas otros errores ahora.',charla:'Es la parte más importante. Habla lo menos posible. Toca «Lo dijo ✓» cuando use la regla en una frase completa.',
  escribe:'Silencio mientras escribe. No corrijas todavía. Si compartes pantalla, escribe tú lo que te dicte.',corrige:'Que lea en voz alta y se corrija solo. Tú solo señalas la línea donde hay un error, no el error. Lo que no marque en la lista es el repaso de la próxima clase.',puente:'Explica la tarea en una frase y confirma el día de la próxima clase. Después toca «Terminar».'};
function lamina(k,c,a,L){const hs=c.frases.map(f=>hueco(f,c)),err=[...(a.errores||[]).filter(e=>!e.ok).map(e=>e.t),...M.errHoy],rep=c.repaso||[];
  const chk=(xs,g)=>`<div class="v" style="gap:4px">${xs.map((t,i)=>`<label class="c"><input type="checkbox" data-c="chk" data-k="${g}${i}"${M.chk[g+i]?' checked':''}>${t}</label>`).join('')}</div>`;
  const texto=`<textarea data-i="texto" aria-label="${L.s.escribe}">${esc(M.texto)}</textarea>`;
  if(k==='recupera')return`<p>${L.s1x} ${rep.length?L.s1a:L.s1b}</p>${rep.length?`<div class="f">${chipsPal(rep)}</div>`:''}`;
  if(k==='descubre')return hs.length?`<p>${L.s2x}</p><ul>${hs.slice(0,4).map(h=>`<li>${esc(h.a)}<mark>${esc(h.k)}</mark>${esc(h.d)}</li>`).join('')}</ul>`:`<p>${L.s2v}</p><div class="f">${chipsPal(c.palabras)}</div>`;
  if(k==='regla')return`${explHTML(c,a.idioma)||`<div class="regla">${esc(c.objetivo||c.titulo)}</div>`}${c.palabras.length?`<div class="f">${chipsPal(c.palabras)}</div>`:''}`;
  if(k==='drill'){if(!hs.length)return`<p>${L.s4v}</p>`;const d=M.fs.drill||(M.fs.drill={quiz:quizHuecos(c,6),i:0,ok:0});return d.fin?`<p class="preg">${d.ok} / ${d.quiz.length}</p><p>${L.s4f}</p>`:`<p>${L.s4x}</p>${quizHTML(d.quiz[d.i],`<span class="ceros">${d.i+1} / ${d.quiz.length}</span>`)}`}
  if(k==='ordena'){if(!hs.length)return`<p>${L.s_ordv}</p>`;const d=M.fs.ordena||(M.fs.ordena={fr:frasesOrd(c.frases,3),i:0});return d.fin?`<p class="preg">${d.fr.filter(f=>!f.fallo).length} / ${d.fr.length}</p><p>${L.s_ordf}</p>`:`<p>${L.s_ord}</p><span class="ceros">${d.i+1} / ${d.fr.length}</span>${ordenaHTML(d.fr[d.i])}`}
  if(k==='error')return`<p>${err.length?L.s5x:L.s5v}</p>${err.length?`<ul>${err.map(e=>`<li class="tacha">✗ ${esc(e)}</li>`).join('')}</ul>`:''}<form class="f np" data-f="errHoy"><input class="crece" name="e" maxlength="120" aria-label="Error de hoy" placeholder="Profe: escribe un error que dijo hoy"><button>Anotar</button></form>`;
  if(k==='charla'){const ps=c.preguntas;if(!ps.length)return`<p>${L.s6v}</p>`;return M.pg>=ps.length?`<p>${L.s6f}</p>`:`<span class="ceros">${M.pg+1} / ${ps.length}</span><p class="preg">${esc(ps[M.pg])}</p><p class="casi">${M.casi?L.casi:''}</p><div class="f"><button class="gordo otra" data-a="otra">${L.otra}</button><button class="gordo dijo" data-a="dijo">${L.dijo}</button></div>`}
  if(k==='escribe')return`<p>${L.s8x}</p>${texto}`;
  if(k==='corrige')return`<p>${L.s9x}</p>${chk(L.s9,'b')}${texto}<p><b>${L.s7t}</b></p>${chk(L.s7,'a')}`;
  return`<p>${L.s10x}</p><ol><li>${L.s10a}</li><li>${L.s10b}</li></ol><div><button class="gordo" data-a="terminar">Terminar</button></div>`}
function aulaSesion(c,a,L){const fs=fases(c),i=Math.min(M.i,fs.length-1),f=fs[i],k=f.k;M.i=i;M.fin=f.fin;M.max=Math.max(M.max,i+1);M.fk=k;
  const conv=`<div class="charlita${M.conv[k]?' ya':''}">${dib('habla')}<div><b>💬 ${L.hablamos}</b><span>${k==='recupera'&&!(c.repaso||[]).length?L.cs.recupera0:L.cs[k]}</span></div>${M.conv[k]?'<span class="hecho" aria-label="Hecho">✓</span>':`<button class="gordo dijo" data-a="conv">${L.dijo}</button>`}</div>`;
  return`<div class="aula sesion">${barra(c)}<div class="escena"><div class="panel"><div class="hoja" data-g="menu"><span class="fase">${i+1} de ${fs.length} · minutos ${f.ini} a ${f.fin}</span><h2>${L.s[k]}</h2>${lamina(k,c,a,L)}${conv}</div><div class="pie"><button class="gordo gris" data-a="lam" data-n="-1"${i?'':' disabled'} aria-label="Fase anterior">←</button><span class="pts">${fs.map((_,j)=>`<i class="${j<=i?'s':''}"></i>`).join('')}</span><button class="gordo" data-a="lam" data-n="1"${i<fs.length-1?'':' disabled'} aria-label="Fase siguiente">→</button></div></div></div>${M.profe?`<aside class="notap"><b>Nota para el profe</b>${NOTAS_S[k]} Antes de pasar de fase, haz el momento «${L.hablamos}» de abajo.</aside>`:''}${M.cierre?cierreHTML(c,a):''}</div>`}
/* Lo que el sistema ya sabe de la clase sin que el profe escriba nada. */
function cuentaClase(){const ks=Object.keys(M.pal),ok=ks.filter(w=>M.pal[w]),tot=ks.length+M.fr[1],bien=ok.length+M.fr[0];return{ok,mal:ks.filter(w=>!M.pal[w]),tot,bien,sug:tot<4?'si':bien/tot>=.8?'si':bien/tot>=.5?'casi':'no'}}
function cierreHTML(c,a){const err=(a.errores||[]).filter(e=>!e.ok),prox=masDias(c.fecha<hoy()?hoy():c.fecha,7),ya=S.clases.some(x=>x.alumnoId===a.id&&x.fecha===prox),hayT=S.tareas.some(t=>t.claseId===c.id),q=cuentaClase();
  return`<div class="velo2"><form data-f="cierre" data-id="${c.id}"><h2>¿Cómo le fue a ${esc(a.nombre.split(' ')[0])}?</h2>
${q.tot?`<p class="auto"><b>Ya lo anotamos por ti:</b> acertó a la primera ${q.bien} de ${q.tot}${q.mal.length?` y falló ${q.mal.map(esc).join(', ')}`:''}. Su perfil se actualiza solo.</p>`:''}
<fieldset class="chips"><legend>${esc(c.objetivo||'El objetivo de hoy')}</legend>${[['si','Lo logró'],['casi','Casi'],['no','Todavía no']].map(([v,t])=>`<label class="${v===q.sug?'on':''}"><input type="radio" name="logro" value="${v}"${v===q.sug?' checked':''}>${t}</label>`).join('')}</fieldset>
<label>Errores que repitió<input name="errores" value="${esc(M.errHoy.join(', '))}" maxlength="200" placeholder="${a.idioma==='en'?'I have 8 years':'yo sabo, la problema'}"><span class="pista">Opcional. Sepáralos con comas. Vuelven a salir en su próxima clase.</span></label>
${err.length?`<fieldset class="chips"><legend>¿Volvió a caer en estos?</legend>${err.map(e=>`<label><input type="checkbox" name="rep" value="${esc(e.t)}">${esc(e.t)}</label>`).join('')}</fieldset>`:''}
${hayT?'':`<label class="c"><input type="checkbox" name="conTarea" checked>Dejar tarea</label><div class="g2"><label>Tarea<input name="tarea" maxlength="120" value="${esc('Tarea: '+c.titulo)}"></label><label>Para el<input type="date" name="para" value="${prox}"></label></div>`}
${ya?'':`<label class="c"><input type="checkbox" name="prox" value="${prox}" checked>Agendar la próxima: ${fechaTxt(prox)} a las ${c.hora}</label>`}
<label>Nota para ti<textarea name="nota" rows="2" style="min-height:70px" maxlength="600"></textarea></label>
<div class="f"><button class="p crece" data-g="cierre">Guardar y cerrar la clase</button><button type="button" data-a="seguir">Seguir en clase</button></div></form></div>`}
function confeti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<26;i++){const e=document.createElement('span');e.className='confeti';e.textContent=['⭐','🎉','✨','🌟','🎈'][i%5];e.style.left=Math.random()*100+'vw';e.style.setProperty('--x',(Math.random()*30-15)+'vw');e.style.setProperty('--g',(Math.random()*720-360)+'deg');e.style.setProperty('--t',(1.2+Math.random()*1.2)+'s');document.body.append(e);setTimeout(()=>e.remove(),2600)}}
function estrella(k){M.est[k]=1;M.act=null;M.d=null;pintar();confeti()}
