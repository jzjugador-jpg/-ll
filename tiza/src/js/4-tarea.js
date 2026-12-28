/* ---------- Hoja de tarea ---------- */
function partesHoja(c,a){const r=semilla(c.id),cp=c.palabras.filter(pista).slice(0,6),hs=c.frases.map(f=>hueco(f,c)).slice(0,5);
  return{cp,der:baraja(cp,r),hs,banco:baraja(hs.map(h=>h.k),r),ord:c.frases.slice(0,3).map(f=>{const ok=limpia(f).split(/\s+/).filter(Boolean);let b=baraja(ok,r);if(ok.length>1&&b.join(' ')===ok.join(' '))b.reverse();return b}),pre:c.preguntas.slice(0,3),n:c.formato==='peque'?3:5,voz:c.preguntas[0]||c.objetivo||c.titulo}}
V.hoja=id=>{const c=C(id),a=c&&A(c.alumnoId);if(!a)return V.inicio();const L=TX[a.idioma].hoja,P=partesHoja(c,a),t=S.tareas.find(t=>t.claseId===id);let n=0;
  const ej=(t,x)=>`<section class="v" style="margin:0"><h2><i>${++n}</i>${t}</h2>${x}</section>`,ray='<span class="ray"></span>';
  return`<div class="barrah np"><a class="btn" href="#clase/${id}">${ico('atras',18)}Volver</a><button class="p" data-a="imprimir">Imprimir o guardar PDF</button><button data-a="copiaHoja" data-id="${id}">Copiar como texto</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(textoHoja(c,a))}">Enviar por WhatsApp</a></div>
<div class="papelt"><div><small>${L.tarea} · ${esc(a.nombre.replace(' (ejemplo)',''))}</small><h1>${esc(c.titulo)}</h1><small>${L.fecha}: ${t?fechaTxt(t.para,a.idioma,1):'____________'}</small></div>
${c.regla||c.palabras.length?`<div class="rec am"><b>📌 ${L.chuleta}</b>${c.regla?`<span style="white-space:pre-wrap">${esc(c.regla)}</span>`:''}${c.palabras.length?`<span>${c.palabras.map(w=>esc(`${w.e?w.e+' ':''}${w.p}${w.t?' ('+w.t+')':''}`)).join(' · ')}</span>`:''}</div>`:''}
${lineas(c.trampas).length?`<div class="rec"><b>⚠️ ${L.trampas}</b>${lineas(c.trampas).map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}
${P.cp.length>=3?ej(L.e1,`<div class="col">${P.cp.map((w,i)=>`<div>${i+1}. ${esc(w.p)}</div><div>${'abcdef'[i]}) ${esc(pista(P.der[i]))}</div>`).join('')}</div>`):''}
${P.hs.length?ej(L.e2,`<div class="banco">${P.banco.map(k=>`<span>${esc(k.toLowerCase())}</span>`).join('')}</div><ol>${P.hs.map(h=>`<li>${esc(h.a)}__________${esc(h.d)}</li>`).join('')}</ol>`):''}
${P.ord.length?ej(L.e3,`<ol>${P.ord.map(b=>`<li>${esc(b.join('  /  '))}${ray}</li>`).join('')}</ol>`):''}
${P.pre.length?ej(L.e4,`<ol>${P.pre.map(q=>`<li>${esc(q)}${ray}</li>`).join('')}</ol>`):''}
${ej(L.e5,`<p>${L.e5x(P.n)}</p>${ray.repeat(P.n)}`)}
<div class="rec"><b>🎤 ${L.voz}</b><span>${L.vozx}</span><span><b>${esc(P.voz)}</b></span></div>
<div class="sem"><b>${L.sem}</b>${['🟢','🟡','🔴'].map((e,i)=>`<span>${e} ${L.sems[i]}</span>`).join('')}</div>
${c.formato==='peque'?`<div class="rec" style="border-style:dashed"><b>${L.fam}</b>${c.objetivo?`<span>${L.fam1} ${esc(c.objetivo)}</span>`:''}<span>${L.fam2}</span></div>`:''}</div>`};
function textoHoja(c,a){const L=TX[a.idioma].hoja,P=partesHoja(c,a),x=[`📝 ${L.tarea}: ${c.titulo}`];let n=0;
  if(c.regla)x.push('',`📌 ${L.chuleta}: ${c.regla}`);if(c.palabras.length)x.push(c.palabras.map(w=>(w.e?w.e+' ':'')+w.p).join(' · '));
  if(P.hs.length)x.push('',`${++n}. ${L.e2} (${P.banco.map(k=>k.toLowerCase()).join(', ')})`,...P.hs.map(h=>`   • ${h.a}______${h.d}`));
  if(P.ord.length)x.push('',`${++n}. ${L.e3}`,...P.ord.map(b=>`   • ${b.join(' / ')}`));
  if(P.pre.length)x.push('',`${++n}. ${L.e4}`,...P.pre.map(q=>`   • ${q}`));
  x.push('',`${++n}. ${L.e5x(P.n)}`,'',`🎤 ${L.voz}: ${L.vozx} ${P.voz}`);return x.join('\n')}


/* ---------- Tarea en línea: el estudiante la hace en su teléfono y vuelve corregida ---------- */
const b64u={en(o){let s='';for(const x of new TextEncoder().encode(JSON.stringify(o)))s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
  de(s){try{const b=atob(String(s).replace(/-/g,'+').replace(/_/g,'/')),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return JSON.parse(new TextDecoder().decode(u))}catch(e){return null}}};
const aqui=()=>location.href.split('#')[0], enLinea=()=>/^https?:$/.test(location.protocol);
const cargaTarea=(t,c,a)=>b64u.en({v:1,i:t.id,l:a.idioma,n:a.nombre.replace(/\(.*?\)/g,'').trim().split(' ')[0],p:S.profe.split(' ')[0]||'',t:c.titulo,r:c.regla,d:c.idea,k:c.comp,w:c.palabras.slice(0,8).map(w=>[w.e,w.p,w.t]),f:c.frases.slice(0,4),q:c.preguntas.slice(0,2),x:t.para});
/* Lo que llega por un enlace es de fuera: solo se aceptan textos cortos con la forma esperada. */
function leeTarea(s){const x=b64u.de(s||''),tx=(v,n)=>typeof v==='string'?v.slice(0,n):'',ar=v=>Array.isArray(v)?v:[];if(!x||x.v!==1||typeof x.i!=='string')return null;
  return{i:x.i.replace(/[^\w-]/g,'').slice(0,40),l:x.l==='en'?'en':'es',n:tx(x.n,40),p:tx(x.p,40),t:tx(x.t,100),r:tx(x.r,400),d:tx(x.d,600),k:tx(x.k,300),
    w:ar(x.w).filter(Array.isArray).slice(0,8).map(w=>({e:tx(w[0],16),p:tx(w[1],80),t:tx(w[2],80)})).filter(w=>w.p),f:ar(x.f).map(f=>tx(f,300)).filter(Boolean).slice(0,4),q:ar(x.q).map(f=>tx(f,300)).filter(Boolean).slice(0,2),x:/^\d{4}-\d\d-\d\d$/.test(x.x)?x.x:''}}
function leeRes(s){const x=b64u.de(s||''),ar=(v,n)=>(Array.isArray(v)?v:[]).filter(y=>typeof y==='string'&&y.trim()).map(y=>y.slice(0,n)),num=v=>Number.isFinite(+v)&&+v>=0?Math.min(99,+v):0;if(!x||x.v!==1||typeof x.i!=='string')return null;
  return{i:x.i.replace(/[^\w-]/g,'').slice(0,40),ok:ar(x.ok,80).slice(0,40),mal:ar(x.mal,80).slice(0,40),fr:[num(x.fr&&x.fr[0]),num(x.fr&&x.fr[1])],textos:ar(x.tx,300).slice(0,6),sem:[0,1,2].includes(x.s)?x.s:-1,f:/^\d{4}-\d\d-\d\d$/.test(x.f)?x.f:hoy()}}
const resVacio=()=>({f:hoy(),ok:[],mal:[],fr:[0,0],textos:[],sem:-1,nota:'',modo:'manual',arch:''});
/* Recibe la respuesta del estudiante (enlace completo o solo el código) y la guarda en su tarea. */
function recibir(cod){const m=String(cod||'').match(/#r\/([\w-]+)/),r=leeRes(m?m[1]:String(cod||'').trim());if(!r)return'mal';const t=S.tareas.find(t=>t.id===r.i);if(!t)return'otra';
  t.res={...resVacio(),arch:(t.res&&t.res.arch)||'',f:r.f,ok:r.ok,mal:r.mal,fr:r.fr,textos:r.textos,sem:r.sem,modo:'enlace'};t.hecha=true;guardar();return t}
V.r=s=>{const t=recibir(s);if(typeof t!=='string'){location.replace('#tarea/'+t.id);setTimeout(()=>aviso(`Llegó la tarea de ${A(t.alumnoId).nombre.split(' ')[0]}. Su perfil ya se actualizó.`),300);return null}
  return`<div class="vacio">${dib('duda','masc')}<h2>${t==='mal'?'Este enlace no está completo':'Esta respuesta no es de este dispositivo'}</h2><p>${t==='mal'?'Pídele a tu estudiante que te lo envíe otra vez.':'Ábrela en el teléfono o computadora donde tienes a tus estudiantes. También puedes copiar el enlace y pegarlo en la tarea del estudiante, en «Recibe las respuestas».'}</p><a class="btn p" href="#inicio">Ir al inicio</a></div>`};
const TXT={es:{hola:n=>`¡Hola${n?', '+n:''}!`,tarea:'Tu tarea',para:'Para el',mira:'Antes de empezar, mira esto',empezar:'Empezar',cual:'Toca la respuesta correcta',falta:'¿Qué palabra falta?',ordena:'Ordena la frase',escribe:'Ahora escribe tú',escribex:'Responde con frases completas.',libre:'¿Quieres escribir algo más? (opcional)',sig:'Siguiente',sem:'¿Cómo te fue?',sems:['Fácil','Más o menos','Difícil'],
    fin:'¡Terminaste!',res:(a,b)=>`Acertaste ${a} de ${b} a la primera.`,rep:'Para repasar:',enviar:'Enviar a mi profe',enviarx:'Toca el botón y envíale el mensaje a tu profe. Sin eso no le llega.',copiar:'Copiar mensaje',msg:(n,t)=>`Hola, soy ${n||'tu estudiante'}. Terminé la tarea «${t}». Aquí están mis respuestas:`,
    inv:(t,f)=>`Hola. Aquí está la tarea «${t}»${f?' para el '+f:''}. Ábrela, haz los ejercicios y al final envíame tus respuestas:`},
  en:{hola:n=>`Hi${n?', '+n:''}!`,tarea:'Your homework',para:'Due',mira:'Before you start, look at this',empezar:'Start',cual:'Tap the right answer',falta:'Which word is missing?',ordena:'Order the sentence',escribe:'Now you write',escribex:'Answer with full sentences.',libre:'Want to write something else? (optional)',sig:'Next',sem:'How did it go?',sems:['Easy','So-so','Hard'],
    fin:'All done!',res:(a,b)=>`You got ${a} of ${b} right first time.`,rep:'To review:',enviar:'Send to my teacher',enviarx:'Tap the button and send the message to your teacher. Without it, they will not get it.',copiar:'Copy message',msg:(n,t)=>`Hi, this is ${n||'your student'}. I finished the homework "${t}". Here are my answers:`,
    inv:(t,f)=>`Hi. Here is the homework "${t}"${f?' for '+f:''}. Open it, do the exercises and send me your answers at the end:`}};
function tareaIni(k){const c=T.c,cp=c.palabras.filter(pista);T.d=k==='cual'?{quiz:quizDe(cp,'e',cp),i:0}:k==='falta'?{quiz:quizHuecos(c,4),i:0}:k==='ordena'?{fr:frasesOrd(c.frases,3),i:0}:null}
function tareaSig(){T.paso=Math.min(T.paso+1,T.pasos.length-1);const k=T.pasos[T.paso];tareaIni(k);pintar();scrollTo(0,0);const au=$('.aula');au&&(au.scrollTop=0);if(k==='fin')confeti()}
function codigoRes(){const ks=Object.keys(T.pal);return b64u.en({v:1,i:T.p.i,ok:ks.filter(w=>T.pal[w]),mal:ks.filter(w=>!T.pal[w]),fr:T.fr,tx:[...T.tx,T.libre].map(x=>x.trim()).filter(Boolean),s:T.sem,f:hoy()})}
const msgRes=()=>`${TXT[T.p.l].msg(T.p.n,T.p.t)} ${aqui()}#r/${codigoRes()}`;
V.t=s=>{const p=leeTarea(s);if(!p)return`<div class="aula peque" style="--nv:#FFC933"><div class="escena"><div class="tabla">${dib('duda','masc')}<h3>Este enlace no está completo</h3><p>Pídele a tu profe que te lo envíe otra vez.</p></div></div></div>`;
  if(!T||T.s!==s){const c={palabras:p.w,repaso:[],frases:p.f,preguntas:p.q,regla:p.r,idea:p.d,tabla:'',trampas:'',comp:p.k},cp=p.w.filter(pista);
    T={s,p,c,paso:0,d:null,pal:{},fr:[0,0],tx:p.q.map(()=>''),libre:'',sem:-1,pasos:['inicio',...(cp.length>=3?['cual']:[]),...(p.f.length>=2?['falta']:[]),...(p.f.length?['ordena']:[]),'escribe','sem','fin']}}
  const L=TXT[p.l],k=T.pasos[T.paso],d=T.d,n=T.pasos.length-2,num=`<span class="cuenta">${T.paso} / ${n}</span>`;let x;
  if(k==='inicio')x=`<div class="tabla">${dib('hola','masc')}<h3>${esc(L.hola(p.n))}</h3><p class="reto">${L.tarea}: ${esc(p.t)}</p>${p.x?`<p>${L.para} ${fechaTxt(p.x,p.l,1)}</p>`:''}${explHTML(T.c,p.l,'ric')?`<div class="rgx"><b class="rgt">${L.mira}</b>${explHTML(T.c,p.l,'ric')}</div>`:''}${p.w.length?`<div class="f" style="justify-content:center;gap:6px">${chipsPal(p.w)}</div>`:''}<button class="gordo" data-a="tSig">${L.empezar} →</button></div>`;
  else if(k==='cual'||k==='falta')x=`<div class="tabla">${quizHTML(d.quiz[d.i],`<h3>${L[k]} · ${d.i+1}/${d.quiz.length}</h3>`)}</div>`;
  else if(k==='ordena')x=`<div class="tabla"><h3>${L.ordena} · ${d.i+1}/${d.fr.length}</h3>${ordenaHTML(d.fr[d.i])}</div>`;
  else if(k==='escribe')x=`<div class="tabla">${dib('lapiz','masc')}<h3>${L.escribe}</h3>${p.q.length?`<p>${L.escribex}</p>`:''}<div class="v" style="width:100%;text-align:left">${p.q.map((q,i)=>`<label>${esc(q)}<textarea data-i="tx" data-n="${i}" rows="2" maxlength="300">${esc(T.tx[i])}</textarea></label>`).join('')}<label>${L.libre}<textarea data-i="txl" rows="3" maxlength="300">${esc(T.libre)}</textarea></label></div><button class="gordo" data-a="tSig">${L.sig} →</button></div>`;
  else if(k==='sem')x=`<div class="tabla">${dib('duda','masc')}<h3>${L.sem}</h3><div class="ops">${['🟢','🟡','🔴'].map((e,i)=>`<button class="opc" data-a="tSem" data-v="${i}">${e} ${L.sems[i]}</button>`).join('')}</div></div>`;
  else{const ks=Object.keys(T.pal),ok=ks.filter(w=>T.pal[w]).length+T.fr[0],tot=ks.length+T.fr[1],mal=ks.filter(w=>!T.pal[w]),msg=msgRes();
    x=`<div class="tabla">${dib('fiesta','masc')}<h3>${L.fin}</h3>${tot?`<p class="reto">${L.res(ok,tot)}</p>`:''}${mal.length?`<p>${L.rep} <b>${mal.map(esc).join(', ')}</b></p>`:''}<p>${L.enviarx}</p><div class="f" style="justify-content:center">${navigator.share?`<button class="gordo dijo" data-a="tEnviar">${L.enviar}</button>`:`<a class="btn gordo dijo" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">${L.enviar}</a>`}<button class="gordo gris" data-a="tCopiaRes">${L.copiar}</button></div></div>`}
  return`<div class="aula peque" style="--nv:#FFC933"><header class="barra"><span class="tt">📝 ${esc(p.t)}</span>${T.paso&&k!=='fin'?num:''}</header><div class="escena"><div class="panel">${x}</div></div></div>`};

/* ---------- Página de una tarea: enviarla, recibirla y ver cómo le fue ---------- */
const BD={abrir:()=>new Promise((ok,no)=>{const r=indexedDB.open('tiza_archivos',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}),
  hacer:(modo,f)=>BD.abrir().then(d=>new Promise((ok,no)=>{const t=d.transaction('f',modo),q=f(t.objectStore('f'));t.oncomplete=()=>{d.close();ok(q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})),
  pon:(k,v)=>BD.hacer('readwrite',s=>s.put(v,k)),dame:k=>BD.hacer('readonly',s=>s.get(k)),quita:k=>BD.hacer('readwrite',s=>s.delete(k))};
const notaTxt={bien:'Bien',regular:'Regular',mal:'Le costó'};
function puntos(t){const r=t.res;if(!r)return'';const tot=r.ok.length+r.mal.length+r.fr[1];return r.modo==='enlace'&&tot?`${r.ok.length+r.fr[0]}/${tot}`:r.nota?notaTxt[r.nota]:''}
V.tarea=id=>{const t=S.tareas.find(t=>t.id===id),a=t&&A(t.alumnoId);if(!a)return V.inicio();const c=t.claseId&&C0(t.claseId),r=t.res,nom=esc(a.nombre.split(' ')[0]),L=TXT[a.idioma],enl=r&&r.modo==='enlace';
  const cod=c?cargaTarea(t,c,a):'',url=`${aqui()}#t/${cod}`,msg=c?`${L.inv(c.titulo,fechaTxt(t.para,a.idioma,1))} ${url}`:'';
  const res=r&&(enl||r.nota)?`<div class="caja v"><div class="f sep"><h2 style="margin:0">Cómo le fue</h2><span class="et bien">Su perfil ya se actualizó</span></div>
${enl?`<div class="stats">${[[`${r.ok.length+r.fr[0]} de ${r.ok.length+r.mal.length+r.fr[1]}`,'aciertos a la primera'],[r.mal.length,plural(r.mal.length,'palabra para repasar','palabras para repasar')],[r.sem<0?'—':['🟢','🟡','🔴'][r.sem],r.sem<0?'no dijo cómo le fue':`le pareció ${['fácil','más o menos','difícil'][r.sem]}`]].map(([n,x])=>`<div class="caja"><div class="num">${n}</div><div class="sub">${x}</div></div>`).join('')}</div>`:`<p><b>${notaTxt[r.nota]}.</b> Lo marcaste tú el ${fechaTxt(r.f)}.</p>`}
${r.mal.length?`<div><small>Falló</small><div class="f" style="gap:6px;margin-top:6px">${r.mal.map(w=>`<span class="chip">${EMO[w.toLowerCase()]?`<span class="e">${EMO[w.toLowerCase()]}</span>`:''}${esc(w)}</span>`).join('')}</div><p class="pista" style="margin-top:8px">Salen solas en el repaso de su próxima clase.</p></div>`:''}
${r.textos.length?`<div><small>Lo que escribió</small><ul class="lista" style="margin-top:6px">${r.textos.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ul></div>`:''}
<div><a class="btn" href="#alumno/${a.id}/progreso">Ver su perfil</a></div></div>`:'';
  return`<div class="cab"><div><a class="volver" href="#alumno/${a.id}/tareas">${ico('atras',18)}Tareas de ${nom}</a><h1>${esc(t.titulo)}</h1><p>Para ${cuando(t.para).toLowerCase()}${c?' · de la clase «'+esc(c.titulo)+'»':''}</p></div><span class="et ${t.hecha?'bien':''}">${t.hecha?'Entregada':'Pendiente'}</span></div>
<div class="v papel" style="gap:18px">${res}
${c?`<div class="caja v" data-g="enlinea"><div class="conpic">${dib('lapiz')}<div class="v" style="gap:6px"><h2 style="margin:0">1. Envíala</h2><p><b>Tarea en línea: se corrige sola.</b> ${nom} la abre en su teléfono, juega los ejercicios y al final te devuelve un mensaje. Cuando lo abres, su perfil se actualiza solo.</p></div></div>
${enLinea()?`<div class="f"><button class="p" data-a="tCopia" data-id="${id}">Copiar enlace</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">Enviar por WhatsApp</a><a class="btn t" href="#t/${cod}">Verla como estudiante</a></div>`
:`<p class="aviso2">Estás abriendo Tiza desde un archivo. Para enviar tareas en línea, Tiza tiene que estar en una dirección de internet (es gratis). Mientras tanto puedes verla tú o usar la hoja.</p><div class="f"><a class="btn" href="#t/${cod}">Verla como estudiante</a></div>`}
<p class="sub">¿Prefiere papel? <a href="#hoja/${c.id}">Abrir la hoja para imprimir o guardar en PDF</a></p></div>`:`<div class="caja v"><h2>1. Envíala</h2><p>Esta tarea la escribiste tú, así que no tiene ejercicios automáticos. Díselo como siempre y aquí anotas cómo le fue.</p></div>`}
<div class="caja v"><h2>2. Recibe las respuestas</h2>
${c?`<form class="v" data-f="pegar" style="gap:8px"><label>¿Te envió el mensaje con sus respuestas?<span class="pista">Si abres el enlace en este mismo dispositivo, entra solo. Si no, cópialo y pégalo aquí.</span><span class="f"><input class="crece" name="cod" required placeholder="Pega aquí el enlace" autocomplete="off"><button>Recibir</button></span></label></form>`:''}
<div class="v" style="gap:8px"><b style="font-size:15px">¿La hizo en papel o en PDF?</b><span class="pista">Sube el PDF o la foto para tenerla guardada con la tarea. Se guarda solo en este dispositivo.</span>
<div class="f">${r&&r.arch?`<span class="chip">📎 ${esc(r.arch)}</span><button data-a="verArch" data-id="${id}">Ver</button><button class="t peligro" data-a="quitaArch" data-id="${id}">Quitar</button>`:''}<label class="btn">${r&&r.arch?'Cambiar archivo':'Subir PDF o foto'}<input type="file" accept="application/pdf,image/*" data-c="subeTarea" data-id="${id}" style="position:absolute;opacity:0;width:1px;height:1px"></label></div></div>
${enl?'':`<form class="v" data-f="marcar" data-id="${id}" style="gap:12px"><fieldset class="chips"><legend>¿Cómo le fue?</legend>${Object.entries(notaTxt).map(([v,n])=>`<label class="${r&&r.nota===v?'on':''}"><input type="radio" name="nota" value="${v}" required${r&&r.nota===v?' checked':''}>${n}</label>`).join('')}</fieldset>
${c&&c.palabras.length?`<fieldset class="chips"><legend>Toca las palabras que falló</legend>${c.palabras.map(w=>{const on=r&&r.mal.includes(w.p);return`<label class="${on?'on':''}"><input type="checkbox" name="mal" value="${esc(w.p)}"${on?' checked':''}>${w.e?esc(w.e)+' ':''}${esc(w.p)}</label>`}).join('')}</fieldset>`:''}
<div class="f"><button class="p">Guardar cómo le fue</button><span class="sub">Con dos toques su perfil queda al día.</span></div></form>`}</div>
<div class="f"><button data-a="entrego" data-id="${id}">${t.hecha?'Marcar como pendiente':'Marcar como entregada'}</button><button class="t peligro" data-a="borrarTarea" data-id="${id}">Eliminar tarea</button></div></div>`};
