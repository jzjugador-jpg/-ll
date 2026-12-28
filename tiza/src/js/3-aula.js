/* ---------- textos que ve el estudiante, en los dos idiomas: el que aprende y, como ayuda, el suyo ---------- */
const TX={es:{elige:'Tu camino de hoy',paradas:['Calienta','Aprende','Practica','Habla'],empezar:'Empezar',seguir:'Seguir',volver:'Mi camino',min:'min',listo:'¡Camino completo!',
  rueda:'La ruleta',repaso:'¿Te acuerdas?',palabras:'Palabras nuevas',historia:'En este pueblo…',regla:'Así funciona',memoria:'Memoria',cual:'¿Cuál es?',escucha:'Escucha',falta:'Falta una palabra',ordena:'Ordena la frase',caza:'Caza el error',traduce:'Traduce',mision:'La misión',charla:'Hablamos',pueblo:'Tu pueblo',escribe:'Escribe',diploma:'Diploma',
  que:'¿Qué es?',toca:'Toca la carta',sig:'Siguiente',atras:'Atrás',saltar:'Saltar',dijo:'Lo dijo',otra:'Otra vez',casi:'¡Casi! Una vez más.',imprimir:'Imprimir',
  gira:'¡Gira!',i_rueda:'Gira la ruleta tres veces y responde en voz alta.',i_repaso:'¿Qué palabra es?',i_cual:'Lee la palabra y toca el dibujo.',i_escucha:'Escucha y toca el dibujo.',i_falta:'Toca la palabra que falta.',i_ordena:'Toca las palabras en orden.',i_caza:'¿Esta frase está bien o tiene un error?',bien:'Está bien',mal:'Tiene un error',
  i_memoria:'Encuentra las parejas. Di cada palabra en voz alta.',i_traduce:'Dilo en voz alta. Después mira la respuesta.',ver:'Ver la respuesta',i_vf:'¿Verdadero o falso?',verdad:'Verdadero',falso:'Falso',oir:'Escuchar',i_historia:'Mira la historia y lee en voz alta.',i_palabras:'Mira el dibujo. ¿Cómo se dice? Después toca la carta.',
  i_mision:'Habla con tu profe como si estuvieras ahí.',i_charla:'Responde en voz alta.',asi:'Empieza así:',ejemplo:'Por ejemplo:',i_pueblo:'Arma una escena y cuéntala en voz alta.',i_escribe:'Escribe cinco frases sobre ti. Usa lo de hoy.',revisa:'Antes de terminar, revisa:',rev:['Usé lo que aprendimos hoy.','Leí mis frases en voz alta.','Corregí algo.'],propio:'Este error es tuyo. ¿Cómo se dice bien?',
  donde:'¿Dónde?',quien:'¿Quién?',pasa:'¿Qué pasa?',cosa:'¿Con qué?',enpueblo:'En este pueblo, todos…',
  m_t:'Ahora habla',m_frase:'Cambia una o dos palabras y di tu propia frase:',m_preg:'Pregúntale a tu profe:',m_preg2:'Después responde tú: «¡Yo también!» o «¡Yo no!»',m_cuento:'Inventa tu pueblo. Empieza así:',m_cuentox:'En mi pueblo, todos…',m_lee:'Lee en voz alta lo que escribiste.',
  d_t:'¡Lo lograste!',d_puede:'Nuevo logro:',d_pal:'Palabras de hoy'},
 en:{elige:'Your path today',paradas:['Warm up','Learn','Practice','Speak'],empezar:'Start',seguir:'Continue',volver:'My path',min:'min',listo:'Path complete!',
  rueda:'The wheel',repaso:'Do you remember?',palabras:'New words',historia:'In this town…',regla:'How it works',memoria:'Memory',cual:'Which one?',escucha:'Listen',falta:'Missing word',ordena:'Order the sentence',caza:'Spot the mistake',traduce:'Translate',mision:'The mission',charla:"Let's talk",pueblo:'Your town',escribe:'Write',diploma:'Diploma',
  que:'What is it?',toca:'Tap the card',sig:'Next',atras:'Back',saltar:'Skip',dijo:'Said it',otra:'Again',casi:'Almost! One more time.',imprimir:'Print',
  gira:'Spin!',i_rueda:'Spin the wheel three times and answer out loud.',i_repaso:'Which word is it?',i_cual:'Read the word and tap the picture.',i_escucha:'Listen and tap the picture.',i_falta:'Tap the missing word.',i_ordena:'Tap the words in order.',i_caza:'Is this sentence right, or is there a mistake?',bien:"It's right",mal:'There is a mistake',
  i_memoria:'Find the pairs. Say every word out loud.',i_traduce:'Say it out loud. Then check the answer.',ver:'See the answer',i_vf:'True or false?',verdad:'True',falso:'False',oir:'Listen',i_historia:'Watch the story and read it out loud.',i_palabras:'Look at the picture. How do you say it? Then tap the card.',
  i_mision:'Talk to your teacher as if you were there.',i_charla:'Answer out loud.',asi:'Start like this:',ejemplo:'For example:',i_pueblo:'Build a scene and tell it out loud.',i_escribe:'Write five sentences about you. Use what you learned today.',revisa:'Before you finish, check:',rev:['I used what we learned today.','I read my sentences out loud.','I corrected something.'],propio:'This mistake is yours. How do you say it right?',
  donde:'Where?',quien:'Who?',pasa:'What happens?',cosa:'With what?',enpueblo:'In this town, everyone…',
  m_t:'Now speak',m_frase:'Change one or two words and say your own sentence:',m_preg:'Ask your teacher:',m_preg2:'Then give your own answer: "Me too!" or "Not me!"',m_cuento:'Invent your town. Start like this:',m_cuentox:'In my town, everyone…',m_lee:'Read out loud what you wrote.',
  d_t:'You did it!',d_puede:'New achievement:',d_pal:"Today's words"}};
const nomAct=k=>TX[LUI][k];
const DESC={rueda:ui('Gira y responde en voz alta. Rompe el hielo.'),repaso:ui('Lo que falló o vio antes.'),palabras:ui('Cartas con dibujo, voz y traducción.'),historia:ui('Un video corto y absurdo con la gramática de hoy.'),regla:ui('La explicación con una imagen, la receta y un truco.'),memoria:ui('Parejas de palabra y dibujo.'),cual:ui('Lee la palabra y toca el dibujo.'),escucha:ui('Oye la palabra y toca el dibujo.'),falta:ui('Elige la palabra que falta.'),ordena:ui('Arma la frase tocando las palabras.'),caza:ui('¿Está bien o tiene un error?'),traduce:ui('De un idioma al otro, en voz alta.'),mision:ui('Una situación real con un vecino del pueblo.'),charla:ui('Preguntas con ayuda para empezar.'),pueblo:ui('Inventa su propia escena y la cuenta.'),escribe:ui('Cinco frases suyas y se corrige.'),diploma:ui('Lo que logró hoy.')};
/* Qué hace el profe en cada actividad: una acción y qué hacer si se traba. */
const NOTAS={menu:[ui('Sigan el orden: calienta, aprende, practica y habla. Toca el botón grande y listo.'),ui('Si van tarde, salta un juego. Nunca saltes «Habla».')],
  rueda:[ui('Que gire tres veces y responda. Responde tú también, así es una conversación.'),ui('Dale la primera palabra y espera.')],repaso:[ui('No expliques nada: son palabras que ya vio.'),ui('Dile solo la primera sílaba.')],
  palabras:[ui('Señala el dibujo, cuenta tres segundos y deja que lo diga. Después voltea la carta y repiten.'),ui('Voltea la carta, repitan dos veces y vuelve a esa carta al final.')],historia:[ui('Miren la historia una vez. La segunda vez, que lea él o ella en voz alta.'),ui('Pausa en cada escena y pregunta: «¿quién?, ¿dónde?, ¿qué pasa?».')],
  regla:[ui('Lee la imagen en voz alta y pregunta: «¿lo entendiste?». Después hagan juntos una frase con la receta.'),ui('Vuelve a la receta y armen la frase pieza por pieza.')],memoria:[ui('Cada carta que voltea, la dice en voz alta.'),ui('Dila tú y que repita.')],cual:[ui('Que lea la palabra en voz alta antes de tocar.'),ui('Vuelve a «Palabras nuevas» un minuto.')],
  escucha:[ui('Que repita lo que oyó antes de tocar.'),ui('Toca otra vez el botón de escuchar.')],falta:[ui('Que lea la frase completa con la palabra que eligió.'),ui('Pregúntale quién hace la acción.')],ordena:[ui('Que lea todas las palabras antes de tocar.'),ui('Dile cuál va primero.')],caza:[ui('Que te diga dónde está el error y cómo se arregla.'),ui('Lean juntos el porqué que aparece debajo.')],
  traduce:[ui('Primero lo dice, después miran la respuesta. Con los botones de arriba eliges de qué idioma a cuál.'),ui('Enséñale solo la primera palabra.')],mision:[ui('Haz tú el papel del vecino. Marca cada paso cuando lo diga.'),ui('Dale dos opciones: «¿dices A o B?».')],charla:[ui('Haz la pregunta y espera. Pide una frase completa. Pregunta siempre «¿y por qué?».'),ui('Lean juntos el principio de la respuesta y que termine la frase.')],
  pueblo:[ui('Que elija todo y cuente la escena en voz alta. Mientras más absurda, mejor.'),ui('Empieza tú: «En este pueblo, todos…».')],escribe:[ui('Silencio mientras escribe. Al final, que lea y se corrija.'),ui('Que copie una frase de hoy y cambie una palabra.')],diploma:[ui('Léanlo juntos en voz alta. Después toca «Terminar».'),'']};
/* Preguntas de la ruleta para romper el hielo: [dibujo, español, inglés]. Las primeras son para principiantes. */
const HIELO=[[['😀','¿Cómo estás hoy?','How are you today?'],['🎨','Di tres colores que ves ahora.','Say three colors you can see now.'],['🍕','Di tres comidas que te gustan.','Say three foods you like.'],['🐘','Di tres animales muy grandes.','Say three very big animals.'],['🔢','Cuenta de diez a uno.','Count down from ten to one.'],['🤖','Saluda a tu profe con voz de robot.','Greet your teacher in a robot voice.']],
  [['☀️','¿Qué fue lo mejor de tu semana?','What was the best part of your week?'],['🍕','¿Qué comiste ayer?','What did you eat yesterday?'],['🎬','Cuenta una película en tres frases.','Tell a movie in three sentences.'],['🐘','Si fueras un animal, ¿cuál serías? ¿Por qué?','If you were an animal, which one would you be? Why?'],['🎁','¿Cuál es el mejor regalo que te han dado?','What is the best present you have ever got?'],['🤖','Cuenta tu día con voz de robot.','Tell me about your day in a robot voice.']]];
const COL_R=['#ff5a5f','#ffc62e','#1e7be0','#2fb86e','#ff9f43','#a55eea'];

/* ---------- voz del navegador ---------- */
const VOZ={voces:l=>window.speechSynthesis?speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith(l)):[],
  di(t,l){if(!window.speechSynthesis)return;speechSynthesis.cancel();const vs=VOZ.voces(l);if(!vs.length)return;const u=new SpeechSynthesisUtterance(limpia(t).replace(/[—«»"]/g,' '));u.voice=vs.find(v=>/natural|google|premium/i.test(v.name))||vs[0];u.lang=u.voice.lang;u.rate=.9;speechSynthesis.speak(u)},
  calla(){if(window.speechSynthesis)speechSynthesis.cancel()},habla:()=>!!(window.speechSynthesis&&speechSynthesis.speaking)};
VOZ.voces('es');
const botVoz=(t,l,L)=>VOZ.voces(l).length?`<button class="oir" data-a="oir" data-t="${esc(limpia(t))}" data-l="${l}" aria-label="${L.oir}">🔊</button>`:'';

/* ---------- Aula: la clase en pantalla ---------- */
let M=null, T=null; // M: clase en curso (tutor). T: tarea en línea (estudiante).
const dib=(k,cls='')=>`<img class="dib ${cls}" src="${ARTE[k]}" alt="">`;
/* Qué actividades se pueden armar con lo que tiene la clase, y por qué no las demás. */
function posibles(c,l){const cp=c.palabras.filter(pista),r=(c.repaso||[]).filter(pista),fs=frasesDe(c,l),e=expDe(c,l),tres=ui('Necesita 3 palabras con dibujo o traducción.');
  return{rueda:'',repaso:r.length>=2&&r.length+cp.length>=3?'':ui('Sale sola desde la segunda clase.'),palabras:c.palabras.length?'':ui('Necesita al menos una palabra.'),historia:historiaDe(c,l).length?'':ui('Elige un tema o crea una historia.'),regla:hayRegla(c)?'':ui('Necesita una explicación.'),
    memoria:cp.length>=3?'':tres,cual:cp.length>=3?'':tres,escucha:cp.length>=3?'':tres,ordena:fs.length?'':ui('Necesita al menos una frase.'),falta:fs.length>=2?'':ui('Necesita 2 frases.'),caza:e.o.some(o=>o[1])?'':ui('Necesita errores típicos en la explicación.'),traduce:fs.some(f=>f.t)?'':ui('Necesita frases con traducción.'),
    mision:c.unidad||c.objetivo?'':ui('Escribe qué va a poder hacer.'),charla:c.preguntas.length?'':ui('Necesita al menos una pregunta.'),pueblo:'',escribe:'',diploma:''}}
function actividades(c,l){const p=posibles(c,l),sin=c.sin||[];return ACTS.filter(k=>!p[k]&&!sin.includes(k))}
/* Reparte la duración de la clase entre las actividades encendidas. Siempre suma justo lo que dura la clase. */
function plan(c){const a=A(c.alumnoId),l=a?a.idioma:'es',ks=actividades(c,l),dur=+c.dur||50,tot=ks.reduce((s,k)=>s+ACT[k].m,0)||1,v=ks.map(k=>{const x=ACT[k].m*dur/tot;return{k,p:ACT[k].p,x,m:Math.max(1,Math.floor(x))}});
  let r=dur-v.reduce((s,o)=>s+o.m,0);for(const o of[...v].sort((p,q)=>q.x%1-p.x%1))if(r>0){o.m++;r--}while(r<0&&v.length){const o=v.reduce((p,q)=>q.m>p.m?q:p);if(o.m<2)break;o.m--;r++}
  let t=0;for(const o of v){o.ini=t;t+=o.m;o.fin=t}return v}
const porParada=c=>{const v=plan(c);return PARADAS.map((p,i)=>{const xs=v.filter(o=>o.p===i);return{...p,i,xs,m:xs.reduce((s,o)=>s+o.m,0),ini:xs.length?xs[0].ini:0,fin:xs.length?xs[xs.length-1].fin:0}})};
/* La barra de la clase: cuatro tramos de color con sus minutos. */
const barraPlan=c=>`<div class="bplan" role="img" aria-label="${porParada(c).filter(p=>p.m).map(p=>`${p.n} ${p.m} ${ui('minutos')}`).join(', ')}">${porParada(c).filter(p=>p.m).map(p=>`<span style="--pc:${p.c};flex:${p.m}"><i></i><b>${p.n}</b><small>${p.m} min</small></span>`).join('')}</div>`;
const mmss=s=>`${pad(Math.floor(s/60))}:${pad(s%60)}`;
const relojTxt=c=>`${mmss(Math.floor((Date.now()-M.ini)/1000))} / ${c.dur}`;
function reloj(){const e=$('#reloj'),c=M&&C(M.id);if(!e||!c)return;e.textContent=relojTxt(c);e.classList.toggle('tarde',(Date.now()-M.ini)/6e4>c.dur);const t=$('#tact');if(t&&M.t0){const s=Math.floor((Date.now()-M.t0)/1000);t.textContent=`${mmss(s)} ${ui('de {0} min',M.tm)}`;t.classList.toggle('tarde',s>M.tm*60)}}
const barra=(c,a,izq='')=>{const l=a.idioma,o=otra(l);return`<header class="barra">${izq||`<button data-a="salirAula" aria-label="${ui('Salir de la clase')}">✕</button>`}<span class="tt">${esc(c.titulo)}</span><span id="reloj">${relojTxt(c)}</span><button data-a="ayuda" data-g="ayudaIdi" aria-pressed="${conAyuda(a)}" title="${ui('Mostrar u ocultar la ayuda en')} ${IDIOMA[o]}">${SIGLA[l]}→${SIGLA[o]}</button><button data-a="profe" data-g="profe" aria-pressed="${M.profe}">${ui('Profe')}</button><button class="p" data-a="terminar" data-g="terminar">${ui('Terminar')}</button></header>`};
const HAB0=()=>({pal:[0,0],gra:[0,0],com:[0,0]});
V.dar=id=>{const c=C(id),a=c&&A(c.alumnoId);if(!a||c.estado==='vacia')return V.inicio();
  if(!M||M.id!==id){if(M)clearInterval(M.tic);M={id,ini:Date.now(),t0:0,tm:0,profe:false,est:{},dijo:0,otra:0,act:null,d:null,cierre:false,errHoy:[],texto:'',chk:{},pal:{},fr:[0,0],hab:HAB0(),dir:{a:true,b:true},nm:0};M.tic=setInterval(reloj,1000)}
  return aula(c,a)};
/* El juego activo: el de la tarea en línea o el de la clase. */
const jd=()=>T?T.d:M?M.d:null;
/* Apunta solo cómo le fue a la primera: palabra, frase y habilidad. De aquí sale el perfil. */
function anota(q,ok){const R=T||M;if(!R)return;if(q.w){if(!ok)R.pal[q.w]=0;else if(R.pal[q.w]==null)R.pal[q.w]=1}if(q.fr){R.fr[1]++;if(ok)R.fr[0]++}if(q.h){R.hab[q.h][1]++;if(ok)R.hab[q.h][0]++}}
function finJuego(d){if(T)tareaSig();else d.habla=1}
/* modo: p = ve el dibujo y elige la palabra; e = lee la palabra y elige el dibujo; o = la oye y elige el dibujo. */
function quizDe(ws,modo,todo,n=8){return baraja(ws).slice(0,n).map(w=>({w:w.p,h:modo==='o'?'com':'pal',oye:modo==='o',q:modo==='p'?pista(w):w.p,em:modo==='p'&&!!w.e,ops:baraja([w,...baraja(todo.filter(o=>o.p!==w.p&&pista(o)!==pista(w))).slice(0,3)]).map(o=>({t:modo==='p'?o.p:pista(o),em:modo!=='p'&&!!o.e,ok:o.p===w.p}))}))}
function quizHuecos(c,l,max){const fs=frasesDe(c,l),hs=fs.map(x=>({...hueco(x.f,c),tr:x.t})),banco=[...new Set([...hs.map(x=>x.k),...c.palabras.map(w=>w.p)])];
  return baraja(hs).slice(0,max).map(h=>{const ini=!norm(h.a),min=h.k[0]===h.k[0].toLowerCase(),f=o=>/^I(['’]|$)/.test(o)?o:ini?o[0].toUpperCase()+o.slice(1):min?o[0].toLowerCase()+o.slice(1):o,pw=c.palabras.find(w=>norm(w.p)===norm(h.k)),ya=new Set([norm(h.k)]);
    const ot=baraja(banco).filter(o=>!ya.has(norm(o))&&ya.add(norm(o))).sort((p,q)=>(hs.some(x=>x.k===q)?1:0)-(hs.some(x=>x.k===p)?1:0)).slice(0,2);
    return{fr:1,h:'gra',w:pw?pw.p:'',frase:h,tr:limpia(h.tr||''),ops:baraja([h.k,...ot]).map(o=>({t:f(o),ok:o===h.k}))}})}
const frasesOrd=(xs,n)=>baraja(xs).slice(0,n).map(x=>{const ok=limpia(x.f).split(/\s+/).filter(Boolean);let b=baraja(ok.map((t,i)=>({t,i})));if(ok.length>1&&b.every((y,i)=>y.i===i))b.reverse();return{ok,pool:b,puesto:[],tr:limpia(x.t||'')}});
/* Caza el error: frases buenas mezcladas con los errores típicos (y los suyos). */
function rondasCaza(c,l,a){const e=expDe(c,l),mal=e.o.filter(o=>o[1]).map(o=>({f:o[0],mal:1,bien:o[1],por:o[2]||''})),suyos=a?(a.errores||[]).filter(x=>!x.ok).slice(-1).map(x=>({f:x.t,mal:1,bien:'',por:'',propio:1})):[],bien=baraja(frasesDe(c,l)).slice(0,Math.max(1,mal.length)).map(x=>({f:limpia(x.f),mal:0,bien:'',por:limpia(x.t)}));
  return[...baraja([...mal,...bien]),...suyos].slice(0,6)}
const vfDe=(c,l,nom)=>{const u=!c.hist.length&&c.unidad&&uni(l,c.unidad);return u?u.v.map(v=>({vf:1,h:'com',q:v[0].replace(/\{N\}/g,nom),tr:v[1].replace(/\{N\}/g,nom),ops:[{k:'verdad',ok:!!v[2]},{k:'falso',ok:!v[2]}]})):[]};
function iniciar(k,c,a){const l=a.idioma,cp=c.palabras.filter(pista),rep=(c.repaso||[]).filter(pista),todo=[...cp,...rep],fs=frasesDe(c,l),n=Math.max(0,NIV.indexOf(c.nivel)),i0=LENG.indexOf(l),b={i:0};
  if(k==='rueda'){const hechas=clasesDe(a.id).filter(x=>x.estado==='dada'&&x.id!==c.id).flatMap(x=>x.preguntas),g0=(a.intereses||'').split(',')[0].trim(),g1=gustoEn(g0,'en'),g2=gustoEn(g0,'es'),xs=baraja(HIELO[n<2?0:1]).map(h=>({e:h[0],q:h[1+i0],t:h[2-i0]}));
    if(g0)xs.unshift({e:'⭐',q:i0?`Tell me about this: ${g1}.`:`Háblame de esto: ${g2}.`,t:i0?`Háblame de esto: ${g2}.`:`Tell me about this: ${g1}.`});baraja([...new Set(hechas)]).slice(0,2).forEach(q=>{const o=parte(l,q);xs.unshift({e:'🔁',q:o.f,t:o.t})});return{...b,xs:baraja(xs.slice(0,6)),usados:[],rot:0,sel:-1,hechos:0}}
  if(k==='palabras')return{...b,ver:false};
  if(k==='repaso')return{...b,quiz:quizDe(rep,'p',todo)};
  if(k==='cual')return{...b,quiz:quizDe(cp,'e',todo)};
  if(k==='escucha')return{...b,quiz:quizDe(cp,'o',todo,6)};
  if(k==='falta')return{...b,quiz:quizHuecos(c,l,6)};
  if(k==='caza')return{...b,xs:rondasCaza(c,l,a),r:null};
  if(k==='traduce')return{...b,xs:baraja(fs.filter(f=>f.t)).slice(0,6),ver:false};
  if(k==='memoria'){const ws=baraja(cp).slice(0,6);return{...b,cartas:baraja(ws.flatMap((w,j)=>[{j,t:pista(w),em:!!w.e},{j,t:w.p}])),arriba:[],hechas:0,n:ws.length}}
  if(k==='ordena')return{...b,fr:frasesOrd(fs,4)};
  if(k==='historia')return{...b,v:visorDe(historiaDe(c,l,primer(a)),l,conAyuda(a)),quiz:null};
  if(k==='pueblo')return{...b,h:{esc:[{l:'plaza',q:['he','pe'],c:'',a:'salta',s:'',t:'',u:''}],i:0}};
  return b}

/* ---------- piezas de la clase ---------- */
/* X: todo lo que una actividad necesita para pintarse. ay = con ayuda en la lengua del estudiante. */
const ctx=(c,a)=>{const l=a.idioma,ay=conAyuda(a);return{c,a,l,o:otra(l),ay,L:TX[l],L2:TX[otra(l)]}};
/* En la tarea todo va ya en la lengua del estudiante (L y L2 son lo mismo): ahí no se repite. */
const sub2=(X,k)=>X.ay&&X.L2!==X.L?`<small class="ay">${esc(X.L2[k])}</small>`:'';
const dos=(X,t,t2,tag='p',cls='')=>`<${tag} class="${cls}">${esc(t)}${X.ay&&t2&&t2!==t?`<small class="ay">${esc(t2)}</small>`:''}</${tag}>`;
const orden=(X,k)=>dos(X,X.L[k],X.L2[k],'p','orden');
const cabAct=(X,k,n='')=>`<div class="cabact"><span class="ca-i">${dib(ACT[k].i)}</span><div><h3>${esc(X.L[k])}${n?` <i>${n}</i>`:''}</h3>${sub2(X,k)}</div>${M?`<span id="tact" class="tact">${mmss(Math.floor((Date.now()-M.t0)/1000))} ${ui('de {0} min',M.tm)}</span>`:''}</div>`;
const tarj=(X,k,n,x,cls='')=>`<div class="tabla ${cls}" style="--pc:${PARADAS[ACT[k].p].c}">${cabAct(X,k,n)}${x}</div>`;
const botDijo=(L,g='')=>`<div class="f cen"><button class="gordo otra" data-a="otra">${L.otra}</button><button class="gordo dijo" data-a="dijo"${g}>${L.dijo} ✓</button></div>`;
const seguirB=(L,a='actSig',x='',atras=0)=>`<div class="f cen">${atras?`<button class="gordo gris" data-a="${a}" data-n="-1" aria-label="${L.atras}">←</button>`:''}<button class="gordo" data-a="${a}" data-n="1" ${x}>${L.sig} →</button></div>`;
function quizHTML(q,X){const L=X.L;if(q.vf)return`${orden(X,'i_vf')}${dos(X,q.q,q.tr,'p','preg med')}<div class="ops">${q.ops.map((o,i)=>`<button class="opc" data-a="op" data-i="${i}">${o.k==='verdad'?'👍':'👎'} ${L[o.k]}${sub2(X,o.k)}</button>`).join('')}</div>`;
  const oye=q.oye&&VOZ.voces(X.l).length;
  const preg=q.frase?`${esc(q.frase.a)}<u>&nbsp;</u>${esc(q.frase.d)}`:oye?`<button class="oir grande" data-a="oir" data-t="${esc(q.q)}" data-l="${X.l}" aria-label="${L.oir}">🔊</button>`:q.em?`<span class="e">${esc(q.q)}</span>`:esc(q.q);
  return`<p class="preg">${preg}</p>${q.frase&&X.ay&&q.tr?`<p class="ay sub1">${esc(q.tr)}</p>`:''}<div class="ops">${q.ops.map((o,i)=>`<button class="opc${o.em?' em':''}" data-a="op" data-i="${i}">${esc(o.t)}</button>`).join('')}</div>`}
const ordenaHTML=(f,X)=>`${X&&X.ay&&f.tr?`<p class="ay sub1">${esc(f.tr)}</p>`:''}<div class="linea${f.bien?' ok':''}" id="linea">${f.puesto.map((x,i)=>`<button class="ficha" data-a="quita" data-i="${i}">${esc(x.t)}</button>`).join('')}</div><div class="fichas">${f.pool.map((x,i)=>`<button class="ficha" data-a="pon" data-i="${i}">${esc(x.t)}</button>`).join('')}</div>`;
function cazaHTML(d,X){const x=d.xs[d.i],L=X.L;if(!d.r)return`${orden(X,'i_caza')}<p class="preg med">${esc(x.f)}</p><div class="ops"><button class="opc" data-a="caza" data-v="0">👍 ${L.bien}${sub2(X,'bien')}</button><button class="opc" data-a="caza" data-v="1">🔍 ${L.mal}${sub2(X,'mal')}</button></div>`;
  return`<div class="cz ${d.r}"><span class="cz-e">${d.r==='si'?'🎉':'👀'}</span>${x.mal?`<p class="preg med"><s>${esc(x.f)}</s></p>${x.bien?`<p class="preg med"><b class="ok">${esc(x.bien)}</b></p>`:`<p class="reto">${esc(X.ay?X.L2.propio:X.L.propio)}</p>`}${x.por?`<p class="porque">${rico(x.por)}</p>`:''}`:`<p class="preg med"><b class="ok">${esc(x.f)}</b></p>${X.ay&&x.por?`<p class="ay sub1">${esc(x.por)}</p>`:''}`}</div>${seguirB(L,'cazaSig')}`}
/* La explicación en pasos: imagina, receta, ojo y truco. En la lengua del estudiante, o en la que aprende si se apaga la ayuda. */
function pasosRegla(c,l,ay){return[['f','idea'],['brt','lapiz'],['o','duda'],['kc','fiesta']].map(([q,i])=>[i,explHTML(c,l,q,ay)]).filter(p=>p[1])}
/* Momento para hablar al final de cada juego: una sola cosa, concreta, con el principio ya dado. */
function momento(X,k,d){const{c,l,L,L2}=X,fs=frasesDe(c,l),qs=pregsDe(c,l);if(!d.mo){const n=M.nm++,preg=['memoria','escucha','ordena','traduce'].includes(k);d.mo=k==='historia'?{t:'cuento'}:k==='escribe'?{t:'lee'}:(preg&&qs.length)||!fs.length?qs.length?{t:'preg',x:qs[n%qs.length]}:{t:'cuento'}:{t:'frase',x:fs[n%fs.length]}}
  const m=d.mo;if(m.t==='frase')return[L.m_frase,L2.m_frase,`<p class="dicho">${rico(m.x.f)}${X.ay&&m.x.t?`<small class="ay">${esc(limpia(m.x.t))}</small>`:''}</p>`];
  if(m.t==='preg')return[L.m_preg,L2.m_preg,`<p class="dicho">${esc(m.x.f)}${X.ay&&m.x.t?`<small class="ay">${esc(m.x.t)}</small>`:''}</p>${dos(X,L.m_preg2,L2.m_preg2)}`];
  if(m.t==='lee')return[L.m_lee,L2.m_lee,M.texto.trim()?`<p class="dicho" style="white-space:pre-wrap;text-align:left">${esc(M.texto)}</p>`:''];
  return[L.m_cuento,L2.m_cuento,`<p class="dicho">${esc(L.m_cuentox)}${X.ay?`<small class="ay">${esc(L2.m_cuentox)}</small>`:''}</p>`]}
function momentoHTML(X,k,d){const[t,t2,x]=momento(X,k,d);return`<div class="tabla conv" style="--pc:${PARADAS[3].c}"><div class="saludo">${dib('habla','masc')}<h3>${X.L.m_t}</h3></div>${dos(X,t,t2,'p','reto')}${x}<p class="casi">${d.casi?X.L.casi:''}</p>${botDijo(X.L,' data-g="dijo"')}<button class="t saltar" data-a="menu">${X.L.saltar}</button></div>`}
const ruedaHTML=(d,X)=>{const n=d.xs.length,g=360/n;return`<div class="rueda"><i class="flecha"></i><div class="disco" id="disco" style="transform:rotate(${d.rot}deg);background:conic-gradient(${d.xs.map((_,i)=>`${COL_R[i%6]} ${i*g}deg ${(i+1)*g}deg`).join(',')})">${d.xs.map((x,i)=>`<span style="transform:rotate(${(i+.5)*g}deg)"><b class="${d.usados.includes(i)?'ya':''}">${x.e}</b></span>`).join('')}</div></div>`};
function escenaVecino(m,X){return`<div class="vineta" style="background-image:url(${ARTE['l_'+m.l]})"><img src="${ARTE['v_'+VEC[m.q][0]+'_n']}" alt="${VEC[m.q][1]}"></div>`}
function actividadHTML(X){const{c,a,l,L,L2,ay}=X,k=M.act,d=M.d;
  if(d.habla)return momentoHTML(X,k,d);
  if(k==='rueda'){const x=d.xs[d.sel];return tarj(X,k,`${Math.min(3,d.hechos+1)}/3`,x&&!d.gira?`<div class="conrueda">${ruedaHTML(d,X)}<div class="v" style="gap:14px"><p class="grande-e">${x.e}</p>${dos(X,x.q,x.t,'p','preg med')}<p class="casi">${d.casi?L.casi:''}</p>${botDijo(L)}</div></div>`:`${orden(X,'i_rueda')}${ruedaHTML(d,X)}<button class="gordo" data-a="gira">${L.gira}</button>`)}
  if(k==='palabras'){const w=c.palabras[d.i],abierta=d.ver||!pista(w);return tarj(X,k,`${d.i+1}/${c.palabras.length}`,`${orden(X,'i_palabras')}<button class="flash${abierta?' ab':''}" data-a="voltear" aria-label="${L.toca}">${w.e?`<span class="e">${esc(w.e)}</span>`:''}${abierta?`<span class="w">${esc(w.p)}</span>${w.t&&(ay||!w.e)?`<span class="tr">${esc(w.t)}</span>`:''}`:`${w.e?'':`<span class="w">${esc(w.t)}</span>`}<span class="q">${L.que}</span>`}</button><div class="f cen">${botVoz(w.p,l,L)}${d.i?`<button class="gordo gris" data-a="pal" data-n="-1" aria-label="${L.atras}">←</button>`:''}<button class="gordo" data-a="pal" data-n="1">${L.sig} →</button></div>`)}
  if(k==='historia')return d.quiz?tarj(X,k,`${d.i+1}/${d.quiz.length}`,quizHTML(d.quiz[d.i],X)):tarj(X,k,'',`${visorHTML(d.v,X)}<div class="f cen"><button class="gordo" data-a="histSig">${L.sig} →</button></div>`,'ancha');
  if(k==='regla'){const P=pasosRegla(c,l,ay),p=P[Math.min(d.i,P.length-1)];return tarj(X,k,`${d.i+1}/${P.length}`,`<div class="rg">${dib(p[0],'masc')}<div class="rgx">${p[1]}</div></div>${seguirB(L,'rg','data-g="avanza"',d.i)}`,'ancha')}
  if(d.quiz)return tarj(X,k,`${d.i+1}/${d.quiz.length}`,orden(X,'i_'+k)+quizHTML(d.quiz[d.i],X));
  if(k==='memoria')return tarj(X,k,`${d.hechas}/${d.n}`,`${orden(X,'i_memoria')}<div class="mem">${d.cartas.map((x,i)=>`<button class="mc${x.em?' em':''}${x.h?' hecha':''}" data-a="carta" data-i="${i}" aria-label="${ui('Carta')} ${i+1}"><span>${esc(x.t)}</span></button>`).join('')}</div>`);
  if(k==='ordena')return tarj(X,k,`${d.i+1}/${d.fr.length}`,orden(X,'i_ordena')+ordenaHTML(d.fr[d.i],X));
  if(k==='caza')return tarj(X,k,`${d.i+1}/${d.xs.length}`,cazaHTML(d,X));
  if(k==='traduce'){const x=d.xs[d.i],dir=M.dir.a&&M.dir.b?d.i%2?'b':'a':M.dir.b?'b':'a',de=dir==='a'?x.t:x.f,al=dir==='a'?x.f:x.t,ld=dir==='a'?l:X.o,bt=(z,p,q)=>`<button class="dirb" data-a="dir" data-z="${z}" aria-pressed="${M.dir[z]}">${SIGLA[p]} → ${SIGLA[q]}</button>`;
    return tarj(X,k,`${d.i+1}/${d.xs.length}`,`<div class="f cen">${bt('a',X.o,l)}${bt('b',l,X.o)}</div>${orden(X,'i_traduce')}<p class="en-que">${SIGLA[otra(ld)]} → ${SIGLA[ld]}</p><p class="preg med">${esc(limpia(de))}</p>${d.ver?`<p class="dicho">${rico(al)} ${botVoz(al,ld,L)}</p><p class="casi">${d.casi?L.casi:''}</p>${botDijo(L)}`:`<button class="gordo" data-a="verTrad">${L.ver}</button>`}`)}
  if(k==='mision'){const u=c.unidad&&uni(l,c.unidad),m=u?u.m:{l:'plaza',q:'al',x:[c.objetivo,''],p:pregsDe(c,l).slice(0,3).map(q=>[q.f,q.t])},n=m.p.length;
    return tarj(X,k,'',`<div class="mision">${escenaVecino(m,X)}<div class="v" style="gap:14px"><p class="globo">${esc(m.x[0])}${ay&&m.x[1]?`<small class="ay">${esc(m.x[1])}</small>`:''}</p>${orden(X,'i_mision')}<ol class="pasos">${m.p.map((p,i)=>`<li class="${i<d.i?'ya':i===d.i?'ahora':''}"><i>${i<d.i?'✓':i+1}</i>${dos(X,p[0],p[1],'span')}</li>`).join('')}</ol></div></div><p class="casi">${d.casi?L.casi:''}</p>${botDijo(L)}`,'ancha')}
  if(k==='charla'){const qs=pregsDe(c,l),q=qs[d.i],[ini,ej]=partirAyuda(q.a),[ini2,ej2]=partirAyuda(q.b);return tarj(X,k,`${d.i+1}/${qs.length}`,`${orden(X,'i_charla')}<p class="preg med">${esc(q.f)} ${botVoz(q.f,l,L)}${ay&&q.t?`<small class="ay">${esc(q.t)}</small>`:''}</p>${ini?`<div class="ayudita"><p><small>${ay?L2.asi:L.asi}</small><b>${esc(ini)}</b>${ay?`<small class="ay">${esc(ini2)}</small>`:''}</p>${ej?`<p><small>${ay?L2.ejemplo:L.ejemplo}</small><span>${esc(ini.replace(/…$/,''))} <mark>${esc(ej)}</mark></span></p>`:''}</div>`:''}<p class="casi">${d.casi?L.casi:''}</p>${botDijo(L)}`)}
  if(k==='pueblo')return tarj(X,k,'',`${orden(X,'i_pueblo')}${creaHTML(d.h,X,1)}<p class="dicho">${esc(L.enpueblo)}${ay?`<small class="ay">${esc(L2.enpueblo)}</small>`:''}</p><p class="casi">${d.casi?L.casi:''}</p>${botDijo(L)}`,'ancha');
  if(k==='escribe'){const fs=frasesDe(c,l).slice(0,3);return tarj(X,k,'',`${orden(X,'i_escribe')}${fs.length?`<div class="f cen" style="gap:8px">${fs.map(f=>`<span class="chip">${rico(f.f)}</span>`).join('')}</div>`:''}<textarea data-i="texto" rows="6" aria-label="${L.escribe}">${esc(M.texto)}</textarea><div class="v revi"><b>${esc(ay?L2.revisa:L.revisa)}</b>${(ay?L2:L).rev.map((t,i)=>`<label class="c"><input type="checkbox" data-c="chk" data-k="r${i}"${M.chk['r'+i]?' checked':''}>${esc(t)}</label>`).join('')}</div>${seguirB(L,'finAct')}`)}
  return`<div class="diploma">${dib('fiesta','masc g')}<h3>${L.d_t}</h3><p class="quien">${esc(primer(a))}</p>${c.objetivo?`<p>${L.d_puede}</p><p class="puede">${esc(c.objetivo)}</p>${ay&&objDe(c,l,X.o)!==c.objetivo?`<p class="ay">${esc(objDe(c,l,X.o))}</p>`:''}`:''}<p class="est">${'⭐'.repeat(Math.max(1,Object.keys(M.est).length))}</p>${c.palabras.length?`<p><small>${L.d_pal}</small><br>${c.palabras.map(w=>esc((w.e?w.e+' ':'')+w.p)).join(' · ')}</p>`:''}<p><small>${fechaTxt(c.fecha,l,1)}${S.profe?' · '+esc(S.profe):''}</small></p><div class="f cen np"><button class="gordo gris" data-a="imprimir">${L.imprimir}</button><button class="gordo" data-a="finDip">${L.sig} →</button></div></div>`}
/* «Mi color favorito es… el azul.» → principio y ejemplo */
const partirAyuda=s=>{const i=(s||'').indexOf('…');return i<0?[s||'','']:[s.slice(0,i+1).trim(),s.slice(i+1).trim()]};
/* El objetivo en cada idioma: el programa trae los dos. */
function objDe(c,l,lx){const u=c.unidad&&uni(l,c.unidad);return u&&lx!==l&&c.objetivo===u.puede?gemela(l,u).puede:c.objetivo}
function tituloDe(c,l,lx){const u=c.unidad&&uni(l,c.unidad);return u&&lx!==l&&c.titulo.includes(u.titulo)?c.titulo.replace(u.titulo,gemela(l,u).titulo).replace(/^(Misión|Mission)/,lx==='es'?'Misión':'Mission'):c.titulo}
function notaProfe(c,k){const[a,b]=NOTAS[k]||NOTAS.menu;return`<aside class="notap"><b>${ui('Nota para el profe')}</b><p>${a}</p>${b?`<p><strong>${k==='menu'?ui('Ojo:'):ui('Si se traba:')}</strong> ${b}</p>`:''}<form class="f" data-f="errHoy"><input class="crece" name="e" maxlength="120" aria-label="${ui('Error de hoy')}" placeholder="${ui('Anota un error que dijo')}"><button>${ui('Anotar')}</button></form>${M.errHoy.length?`<p><small>${ui('Anotados:')} ${M.errHoy.map(esc).join(' · ')}</small></p>`:''}</aside>`}
function mapaHTML(X){const ps=porParada(X.c).filter(p=>p.xs.length),v=ps.flatMap(p=>p.xs),prox=v.find(o=>!M.est[o.k]),n=v.filter(o=>M.est[o.k]).length;
  return`<div class="saludo">${dib(prox?'hola':'fiesta','masc')}<div><h2>${prox?X.L.elige:X.L.listo}</h2><span class="cuenta">⭐ ${n} / ${v.length}</span></div></div>
${prox?`<button class="gordo seguir" data-a="abrir" data-k="${prox.k}" data-g="seguir" style="--pc:${PARADAS[prox.p].c}">▶ ${n?X.L.seguir:X.L.empezar}: ${esc(X.L[prox.k])}</button>`:`<button class="gordo seguir" data-a="terminar">${ui('Terminar la clase')}</button>`}
<div class="camino" data-g="menu">${ps.map(p=>`<section class="parada" style="--pc:${p.c}"><h3><i>${p.i+1}</i><span>${X.L.paradas[p.i]}${X.ay?`<small class="ay">${X.L2.paradas[p.i]}</small>`:''}</span><small class="pm">${p.m} ${X.L.min}</small></h3><div class="juegos">${p.xs.map(o=>`<button class="juego${M.est[o.k]?' ya':''}${o===prox?' toca':''}" data-a="abrir" data-k="${o.k}">${dib(ACT[o.k].i,'ico')}<span>${esc(X.L[o.k])}</span><small>${o.m} ${X.L.min}</small>${M.est[o.k]?'<i>⭐</i>':''}</button>`).join('')}</div></section>`).join('')}</div>`}
function aula(c,a){const X=ctx(c,a),peq=c.formato==='peque';
  return`<div class="aula ${peq?'peque':'sesion'}" style="--nv:${NIVC[Math.max(0,NIV.indexOf(c.nivel))]}">${barra(c,a,M.act?`<button data-a="menu">← <span>${X.L.volver}</span></button>`:'')}<div class="escena"><div class="panel">${M.act?actividadHTML(X):mapaHTML(X)}</div></div>${M.profe?notaProfe(c,M.act&&!M.d.habla?M.act:M.act?'charla':'menu'):''}${M.cierre?cierreHTML(c,a):''}</div>`}
/* Lo que el sistema ya sabe de la clase sin que el profe escriba nada. */
function cuentaClase(){const ks=Object.keys(M.pal),ok=ks.filter(w=>M.pal[w]),v=Object.values(M.hab),tot=v.reduce((s,x)=>s+x[1],0),bien=v.reduce((s,x)=>s+x[0],0);return{ok,mal:ks.filter(w=>!M.pal[w]),tot,bien,sug:tot<4?'si':bien/tot>=.8?'si':bien/tot>=.5?'casi':'no'}}
function cierreHTML(c,a){const err=(a.errores||[]).filter(e=>!e.ok),prox=masDias(c.fecha<hoy()?hoy():c.fecha,7),ya=S.clases.some(x=>x.alumnoId===a.id&&x.id!==c.id&&x.estado!=='dada'&&x.fecha>=hoy()),hayT=S.tareas.some(t=>t.claseId===c.id),q=cuentaClase();
  return`<div class="velo2"><form data-f="cierre" data-id="${c.id}"><h2>${ui('¿Cómo le fue a {0}?',esc(primer(a)))}</h2>
${q.tot?`<p class="auto"><b>${ui('Ya lo anotamos por ti:')}</b> ${ui('acertó a la primera {0} de {1}{2}. Va directo a su perfil.',q.bien,q.tot,q.mal.length?` ${ui('y falló')} ${q.mal.map(esc).join(', ')}`:'')}</p>`:''}
<fieldset class="chips"><legend>${esc(objDe(c,a.idioma,LUI)||ui('El objetivo de hoy'))}</legend>${[['si',ui('👍 Lo logró')],['casi',ui('👌 Casi')],['no',ui('🔁 Todavía no')]].map(([v,t])=>`<label class="${v===q.sug?'on':''}"><input type="radio" name="logro" value="${v}"${v===q.sug?' checked':''}>${t}</label>`).join('')}</fieldset>
${hayT?'':`<label class="c"><input type="checkbox" name="conTarea" checked>${ui('Dejar tarea para el')} <input type="date" name="para" value="${prox}" style="width:auto"></label>`}
${ya?'':`<label class="c"><input type="checkbox" name="prox" value="${prox}" checked>${ui('Agendar la próxima: {0} a las',fechaTxt(prox))} ${c.hora}</label>`}
<details><summary>${ui('Agregar más (opcional)')}</summary><div class="v"><label>${ui('Errores que repitió')}<input name="errores" value="${esc(M.errHoy.join(', '))}" maxlength="200" placeholder="${a.idioma==='en'?'I have 8 years':'yo sabo, la problema'}"><span class="pista">${ui('Sepáralos con comas. Vuelven a salir en «Caza el error».')}</span></label>
${err.length?`<fieldset class="chips"><legend>${ui('¿Volvió a caer en estos?')}</legend>${err.map(e=>`<label><input type="checkbox" name="rep" value="${esc(e.t)}">${esc(e.t)}</label>`).join('')}</fieldset>`:''}
<label>${ui('Nota para ti')}<textarea name="nota" rows="2" style="min-height:70px" maxlength="600"></textarea></label></div></details>
<div class="f"><button class="p crece" data-g="cierre">${ui('Guardar y cerrar la clase')}</button><button type="button" data-a="seguir">${ui('Seguir en clase')}</button></div></form></div>`}
function confeti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<26;i++){const e=document.createElement('span');e.className='confeti';e.textContent=['⭐','🎉','✨','🌟','🎈'][i%5];e.style.left=Math.random()*100+'vw';e.style.setProperty('--x',(Math.random()*30-15)+'vw');e.style.setProperty('--g',(Math.random()*720-360)+'deg');e.style.setProperty('--t',(1.2+Math.random()*1.2)+'s');document.body.append(e);setTimeout(()=>e.remove(),2600)}}
function estrella(k){M.est[k]=1;M.act=null;M.d=null;VOZ.calla();pintar();confeti()}
/* Acciones de la clase. */
const AULA={
  abrir(ds){const c=C(M.id),a=A(c.alumnoId);M.act=ds.k;M.d=iniciar(ds.k,c,a);M.t0=Date.now();M.tm=(plan(c).find(o=>o.k===ds.k)||{m:ACT[ds.k].m}).m;pintar();AULA.suena();const u=$('.aula');u&&(u.scrollTop=0)},
  suena(){const d=jd(),q=d&&!d.habla&&d.quiz&&d.quiz[d.i];if(q&&q.oye)VOZ.di(q.q,M?A(C(M.id).alumnoId).idioma:T.p.l)},
  menu(){M.act=null;M.d=null;VOZ.calla();pintar()},
  profe(){M.profe=!M.profe;pintar();if(M.profe){const n=$('.notap');n&&n.scrollIntoView({block:'nearest'})}},
  ayuda(){const a=A(C(M.id).alumnoId);a.tr=!conAyuda(a);guardar();if(M.d&&M.d.v)M.d.v.ay=a.tr;pintar();aviso(a.tr?`${ui('Ayuda en {0} encendida.',IDIOMA[otra(a.idioma)])}`:`${ui('Todo en {0}.',IDIOMA[a.idioma])}`)},
  terminar(){M.cierre=true;VOZ.calla();pintar()},seguir(){M.cierre=false;pintar()},
  salirAula(){if((M.dijo||Object.keys(M.est).length)&&!confirm(ui('¿Salir sin guardar cómo fue la clase?')))return;ir('clase/'+M.id)},
  oir(ds){VOZ.di(ds.t,ds.l)},
  gira(){const d=M.d,n=d.xs.length;if(d.gira)return;const quedan=d.xs.map((_,i)=>i).filter(i=>!d.usados.includes(i)),k=quedan[Math.floor(Math.random()*quedan.length)],g=360/n,meta=360-(k+.5)*g;d.rot+=1440+((meta-d.rot%360)+360)%360;d.gira=1;const e=$('#disco');if(e){e.style.transition='transform 1.9s cubic-bezier(.12,.75,.18,1)';e.style.transform=`rotate(${d.rot}deg)`}
    setTimeout(()=>{if(!M||M.d!==d)return;d.gira=0;d.sel=k;d.usados.push(k);pintar()},matchMedia('(prefers-reduced-motion:reduce)').matches?50:2000)},
  voltear(){const c=C(M.id);M.d.ver=!M.d.ver;pintar();if(M.d.ver)VOZ.di(c.palabras[M.d.i].p,A(c.alumnoId).idioma)},
  pal(ds){const d=M.d,c=C(M.id);d.i+=+ds.n;d.ver=false;if(d.i>=c.palabras.length){d.i=c.palabras.length-1;d.habla=1}pintar()},
  rg(ds){const d=M.d,c=C(M.id),a=A(c.alumnoId),n=pasosRegla(c,a.idioma,conAyuda(a)).length;d.i+=+ds.n;if(d.i>=n){d.i=n-1;d.habla=1}pintar()},
  histSig(){const d=M.d,c=C(M.id),a=A(c.alumnoId),q=vfDe(c,a.idioma,primer(a));VOZ.calla();if(q.length){d.quiz=q;d.i=0}else d.habla=1;pintar()},
  op(ds,el){const d=jd(),q=d.quiz[d.i],o=q.ops[+ds.i];if(d.espera)return;
    if(!o.ok){el.classList.add('mal');el.disabled=true;q.fallo=true;return}
    el.classList.add('ok');d.espera=true;anota(q,!q.fallo);const u=$('.preg u');if(u)u.textContent=o.t;
    setTimeout(()=>{if(jd()!==d)return;d.espera=false;d.i++;if(d.i>=d.quiz.length){d.i=d.quiz.length-1;finJuego(d)}if(jd()===d)pintar();AULA.suena()},750)},
  caza(ds){const d=jd(),x=d.xs[d.i],ok=+ds.v===x.mal;d.r=ok?'si':'no';anota({h:'gra',fr:1},ok);pintar()},
  cazaSig(){const d=jd();d.r=null;if(++d.i>=d.xs.length){d.i=d.xs.length-1;finJuego(d)}if(jd()===d)pintar()},
  dir(ds){const o=ds.z==='a'?'b':'a';M.dir[ds.z]=!M.dir[ds.z];if(!M.dir[ds.z]&&!M.dir[o])M.dir[o]=true;M.d.ver=false;pintar()},
  verTrad(){M.d.ver=true;pintar()},
  carta(ds,el){const d=M.d,i=+ds.i,x=d.cartas[i];if(x.h||d.bloq||d.arriba.includes(i))return;el.classList.add('arriba');d.arriba.push(i);if(!x.em)VOZ.di(x.t,A(C(M.id).alumnoId).idioma);if(d.arriba.length<2)return;
    const[p,q]=d.arriba,par=d.cartas[p].j===d.cartas[q].j;d.bloq=true;
    setTimeout(()=>{if(!M||M.d!==d)return;d.arriba=[];d.bloq=false;if(par){d.cartas[p].h=d.cartas[q].h=true;if(++d.hechas===d.n)d.habla=1;pintar()}else $$('.mc.arriba').forEach(b=>b.classList.remove('arriba'))},par?450:950)},
  pon(ds){const d=jd(),f=d.fr[d.i];if(f.bien||d.bloq)return;f.puesto.push(...f.pool.splice(+ds.i,1));if(f.pool.length){pintar();return}
    if(f.puesto.map(x=>x.t).join(' ')===f.ok.join(' ')){f.bien=true;anota({fr:1,h:'gra'},!f.fallo);pintar();d.bloq=true;setTimeout(()=>{if(jd()!==d)return;d.bloq=false;if(++d.i>=d.fr.length){d.i=d.fr.length-1;finJuego(d)}if(jd()===d)pintar()},1000)}
    else{f.fallo=true;pintar();$('#linea').classList.add('mal');d.bloq=true;setTimeout(()=>{if(jd()!==d)return;d.bloq=false;f.pool=baraja(f.puesto);f.puesto=[];pintar()},700)}},
  quita(ds){const d=jd(),f=d.fr[d.i];if(f.bien||d.bloq)return;f.pool.push(...f.puesto.splice(+ds.i,1));pintar()},
  /* «Lo dijo»: suma una vez que habló y pasa a lo siguiente */
  dijo(){M.dijo++;const c=C(M.id),d=M.d,k=M.act,a=A(c.alumnoId),l=a.idioma;d.casi=false;if(d.habla)return estrella(k);
    if(k==='rueda'){d.sel=-1;if(++d.hechos>=3)return estrella(k);return pintar()}
    if(k==='traduce'){d.ver=false;if(++d.i>=d.xs.length){d.i=d.xs.length-1;d.habla=1}return pintar()}
    const n=k==='mision'?(c.unidad?3:Math.max(1,Math.min(3,c.preguntas.length))):k==='charla'?c.preguntas.length:1;if(++d.i>=n)return estrella(k);pintar()},
  otra(){M.otra++;M.d.casi=true;if(M.act==='traduce'&&!M.d.habla)M.d.casi=true;pintar()},
  finAct(){M.d.habla=1;pintar()},finDip(){estrella('diploma')}};
