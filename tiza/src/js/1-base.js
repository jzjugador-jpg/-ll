/* ---------- utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id8=()=>Math.random().toString(36).slice(2,10), pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`, hoy=()=>iso(new Date());
const masDias=(f,n)=>{const d=new Date(f+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const lunesDe=f=>masDias(f,-((new Date(f+'T12:00').getDay()+6)%7));
const fechaTxt=(f,l='es',largo)=>new Date(f+'T12:00').toLocaleDateString(l==='en'?'en-US':'es',largo?{weekday:'long',day:'numeric',month:'long'}:{weekday:'short',day:'numeric',month:'short'});
const diaCorto=f=>{const d=new Date(f+'T12:00');return may(d.toLocaleDateString('es',{weekday:'short'}).replace('.',''))+' '+d.getDate()};
const cuando=f=>f===hoy()?'Hoy':f===masDias(hoy(),1)?'Mañana':f===masDias(hoy(),-1)?'Ayer':fechaTxt(f);
const baraja=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const semilla=s=>{let h=1779033703;for(const c of s)h=Math.imul(h^c.charCodeAt(0),3432918353);return()=>{h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu,'').trim();
const may=s=>s.charAt(0).toUpperCase()+s.slice(1), plural=(n,u,v)=>n===1?u:v;
const lineas=t=>String(t||'').split('\n').map(x=>x.trim()).filter(Boolean);
const porFecha=(a,b)=>(a.fecha+a.hora).localeCompare(b.fecha+b.hora);
function aviso(t){const e=$('#aviso');e.textContent=t;e.hidden=false;clearTimeout(aviso.t);aviso.t=setTimeout(()=>e.hidden=true,3200)}
function copiar(t){const ok=()=>aviso('Copiado. Pégalo donde quieras.');if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,()=>copiaVieja(t,ok));else copiaVieja(t,ok)}
function copiaVieja(t,ok){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.append(a);a.select();try{document.execCommand('copy');ok()}catch(e){aviso('No se pudo copiar.')}a.remove()}
const ICO={inicio:'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',agenda:'M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4 11h16M8 3v5M16 3v5',gente:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 4.500a3.500 3.500 0 0 1 0 6.200M18 14.500c1.900.9 3 2.900 3 5.500',ayuda:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 16.800v.1',mas:'M12 5v14M5 12h14',atras:'M15 5l-7 7 7 7',copia:'M12 4v11M7.500 10.500L12 15l4.500-4.500M5 19h14'};
const ico=(n,t=22)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[n]}"/></svg>`;

/* ---------- programa: niveles y unidades, con el orden de Biblioteca ELE ---------- */
const NIV=['A1.1','A1.2','A2.1','A2.2','B1.1','B1.2'], NIVC=['#FFC933','#FF9A4D','#FF7FA8','#A98BFF','#63B3FF','#3FCBB4'];
const NIVN=['Empieza de cero','Habla de su mundo','Cuenta su vida','Se defiende solo','Se explica bien','Dice lo que piensa'];
const EMO={}, PROG={};
for(const l of['es','en'])PROG[l]=CRUDO[l].trim().split('\n').map((x,i)=>{const[id,titulo,gram,vocab,puede,pal,fra,pre,idea,tab,ojo,comp]=x.split('|');
  const palabras=pal.split(',').map(w=>{const k=w.indexOf(' '),o={e:w.slice(0,k),p:w.slice(k+1),t:''};EMO[o.p.toLowerCase()]=o.e;return o});
  return{id,titulo,gram,vocab,puede,palabras,frases:fra.split(';'),preguntas:pre.split(';'),idea,tabla:tab.split(';').map(r=>r.split(/=(.*)/s).slice(0,2)),ojo:ojo.split(';').map(r=>r.split('>')),comp:comp.split('='),n:Math.floor(i/6)}});
const uni=(l,id)=>PROG[l].find(u=>u.id===id);
const IDIOMA={es:'español',en:'inglés'};
/* Actividades de cada formato. El tutor puede apagar las que no quiera en una clase. */
const ACTS={peque:['palabras','regla','repaso','memoria','cual','ordena','falta','charla','diploma'],sesion:['recupera','descubre','regla','drill','ordena','error','charla','escribe','corrige','puente']};

/* ---------- datos: se guardan en este navegador ---------- */
const CLAVE='tiza_v1';
const COLORES=['#c2410c','#4338ca','#0f766e','#b3123f','#0b5c94','#8b3a8f','#1d6b3a','#7a3b1d'];
const NUEVO=()=>({v:1,profe:'',alumnos:[],clases:[],tareas:[],copia:0});
/* Todo lo que entra (lo guardado en el navegador o una copia de otro dispositivo) pasa por aquí: solo quedan campos conocidos y con la forma esperada. */
function sanear(x){if(!x||x.v!==1||!Array.isArray(x.alumnos)||!Array.isArray(x.clases)||!Array.isArray(x.tareas))return null;
  const txt=(v,n=600)=>typeof v==='string'?v.slice(0,n):'',idOk=v=>String(v??'').replace(/[^\w-]/g,'').slice(0,40),num=(v,d=0)=>Number.isFinite(+v)&&+v>=0?+v:d,fecha=v=>/^\d{4}-\d\d-\d\d$/.test(v)?v:hoy();
  const cortas=v=>(Array.isArray(v)?v:[]).map(y=>txt(y,80)).filter(Boolean).slice(0,40),par=v=>Array.isArray(v)?[num(v[0]),num(v[1])]:[0,0];
  const pal=v=>(Array.isArray(v)?v:[]).filter(w=>w&&txt(w.p).trim()).slice(0,16).map(w=>({e:txt(w.e,16),p:txt(w.p,80),t:txt(w.t,80)})),lst=v=>(Array.isArray(v)?v:[]).map(y=>txt(y,300)).filter(Boolean).slice(0,12);
  const alumnos=x.alumnos.filter(a=>a&&idOk(a.id)&&txt(a.nombre).trim()).map(a=>({id:idOk(a.id),nombre:txt(a.nombre,60),idioma:a.idioma==='en'?'en':'es',edad:num(a.edad)||'',nivel:NIV.includes(a.nivel)?a.nivel:'A1.1',dur:num(a.dur,50)||50,intereses:txt(a.intereses,120),materna:txt(a.materna,40),contacto:txt(a.contacto,80),notas:txt(a.notas),
    color:/^#[0-9a-f]{6}$/i.test(a.color)?a.color:COLORES[0],errores:(Array.isArray(a.errores)?a.errores:[]).filter(e=>e&&txt(e.t).trim()).slice(0,60).map(e=>({t:txt(e.t,200),n:num(e.n,1)||1,ok:!!e.ok})),...(a.ej?{ej:true}:{})}));
  const ids=new Set(alumnos.map(a=>a.id));
  const clases=x.clases.filter(c=>c&&idOk(c.id)&&ids.has(idOk(c.alumnoId))).map(c=>{const o={id:idOk(c.id),alumnoId:idOk(c.alumnoId),estado:['vacia','plan','dada'].includes(c.estado)?c.estado:'plan',fecha:fecha(c.fecha),hora:/^\d\d:\d\d$/.test(c.hora)?c.hora:'16:00',dur:num(c.dur,50)||50,formato:c.formato==='peque'?'peque':'sesion',nivel:NIV.includes(c.nivel)?c.nivel:'A1.1',
      unidad:idOk(c.unidad),titulo:txt(c.titulo,100),objetivo:txt(c.objetivo,200),regla:txt(c.regla,400),palabras:pal(c.palabras),frases:lst(c.frases),preguntas:lst(c.preguntas),trampas:txt(c.trampas),repaso:pal(c.repaso),nota:txt(c.nota),idea:txt(c.idea),tabla:txt(c.tabla),comp:txt(c.comp,300),sin:(Array.isArray(c.sin)?c.sin:[]).filter(k=>ACTS.peque.includes(k)||ACTS.sesion.includes(k))},q=c.res&&typeof c.res==='object'?c.res:o.estado==='dada'?{}:null;
    if(q)o.res={logro:['si','casi','no'].includes(q.logro)?q.logro:'si',estrellas:num(q.estrellas),dijo:num(q.dijo),otra:num(q.otra),min:num(q.min),texto:txt(q.texto,4000),nota:txt(q.nota),palOk:cortas(q.palOk),palMal:cortas(q.palMal),fr:par(q.fr)};return o});
  const cids=new Set(clases.map(c=>c.id));
  return{v:1,profe:txt(x.profe,60),alumnos,clases,copia:num(x.copia),tareas:x.tareas.filter(t=>t&&idOk(t.id)&&ids.has(idOk(t.alumnoId))).map(t=>({id:idOk(t.id),alumnoId:idOk(t.alumnoId),claseId:cids.has(idOk(t.claseId))?idOk(t.claseId):'',titulo:txt(t.titulo,120),para:fecha(t.para),hecha:!!t.hecha,...(t.res&&typeof t.res==='object'?{res:{f:fecha(t.res.f),ok:cortas(t.res.ok),mal:cortas(t.res.mal),fr:par(t.res.fr),textos:lst(t.res.textos),sem:[0,1,2].includes(t.res.sem)?t.res.sem:-1,nota:['bien','regular','mal'].includes(t.res.nota)?t.res.nota:'',modo:t.res.modo==='manual'?'manual':'enlace',arch:txt(t.res.arch,120)}}:{})}))}}
let S=(()=>{try{const x=sanear(JSON.parse(localStorage.getItem(CLAVE)));if(x)return x}catch(e){}return NUEVO()})();
function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(S))}catch(e){aviso('Este navegador no deja guardar. Descarga una copia antes de salir.')}}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
const A=id=>S.alumnos.find(a=>a.id===id), C0=id=>S.clases.find(c=>c.id===id);
let BORR=null; // clase recién creada: vive en memoria hasta que el profe toca «Guardar»
const C=id=>C0(id)||(BORR&&BORR.id===id?BORR:undefined);
const clasesDe=id=>S.clases.filter(c=>c.alumnoId===id).sort(porFecha);
const esPeque=a=>+a.edad>0&&+a.edad<=13;
const ava=(a,t=40)=>`<span class="ava" style="--c:${a.color};font-size:${t}px" aria-hidden="true"><span>${esc(a.nombre.replace(/\(.*?\)/g,'').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase())}</span></span>`;

/* ---------- palabras y frases ---------- */
const RE_EMO=/^((?:[^\p{L}\p{N}\s¿¡(]|\d\uFE0F?\u20E3)+)\s+(.+)$/u;
function leerPalabras(txt){return lineas(txt).map(l=>{let e='',t='';const m=l.match(RE_EMO);if(m&&/[\u2190-\u{1FAFF}]/u.test(m[1])){e=m[1];l=m[2]}
  const i=l.indexOf('=');if(i>0){t=l.slice(i+1).trim();l=l.slice(0,i).trim()}return{e:e||EMO[l.toLowerCase()]||'',p:l,t}}).filter(w=>w.p).slice(0,16)}
const escribirPalabras=ws=>ws.map(w=>`${w.e?w.e+' ':''}${w.p}${w.t?' = '+w.t:''}`).join('\n');
const limpia=f=>f.replace(/\*/g,'');
function hueco(f,c){const m=f.match(/^(.*?)\*(.+?)\*(.*)$/);if(m)return{a:m[1],k:m[2],d:m[3]};
  const ws=f.split(/\s+/);let i=ws.findIndex(w=>c.palabras.some(p=>norm(p.p)===norm(w)));if(i<0){i=0;ws.forEach((w,j)=>{if(norm(w).length>norm(ws[i]).length)i=j})}
  const p=ws[i].match(/^([¿¡"«(]*)(.*?)([.,;:!?"»)]*)$/);return{a:ws.slice(0,i).join(' ')+(i?' ':'')+p[1],k:p[2]||ws[i],d:p[3]+(i<ws.length-1?' ':'')+ws.slice(i+1).join(' ')}}
const pista=w=>w.e||w.t;
const chipsPal=ws=>ws.map(w=>`<span class="chip">${w.e?`<span class="e">${esc(w.e)}</span>`:''}${esc(w.p)}${w.t?` <small>${esc(w.t)}</small>`:''}</span>`).join('');

/* ---------- crear una clase a partir de una unidad ---------- */
function vacia(a,fecha,hora){return{id:id8(),alumnoId:a.id,estado:'vacia',fecha,hora:hora||'16:00',dur:+a.dur||50,formato:esPeque(a)?'peque':'sesion',nivel:a.nivel,unidad:'',titulo:'',objetivo:'',regla:'',palabras:[],frases:[],preguntas:[],trampas:'',repaso:[],nota:'',idea:'',tabla:'',comp:'',sin:[]}}
function llenar(c,a,u){const dadas=clasesDe(a.id).filter(x=>x.estado==='dada'&&x.id!==c.id),prev=dadas[dadas.length-1],en=a.idioma==='en';
  c.estado='plan';c.formato=esPeque(a)?'peque':'sesion';
  if(u){const n=S.clases.filter(x=>x.alumnoId===a.id&&x.unidad===u.id&&x.estado!=='vacia'&&x.id!==c.id).length,mision=n>=3;
    c.unidad=u.id;c.nivel=NIV[u.n];c.titulo=mision?`${en?'Mission':'Misión'}: ${u.titulo}`:n?`${u.titulo} · ${n+1}`:u.titulo;c.objetivo=u.puede;
    c.regla=mision?(en?'No new grammar today: use everything from this unit.':'Hoy no hay gramática nueva: usa todo lo de la unidad.'):u.gram;
    c.palabras=(n===0?u.palabras.slice(0,5):n===1?u.palabras.slice(5):u.palabras).map(w=>({...w}));c.frases=[...u.frases];c.preguntas=[...u.preguntas];ponRegla(c,a,u)}
  const g0=(a.intereses||'').split(',')[0].trim(),gusto=en?GUSTOS_EN[g0.toLowerCase()]||g0:g0;if(gusto)c.preguntas.push(en?`Tell me about this: ${gusto}.`:`Háblame de esto: ${gusto}.`);
  c.repaso=paraRepasar(a,c,prev);
  return c}
/* La explicación de una unidad: idea, tabla, errores típicos y comparación con el otro idioma (solo si es la lengua del estudiante). */
function ponRegla(c,a,u){c.idea=u.idea;c.tabla=u.tabla.map(r=>r.join(' = ')).join('\n');c.trampas=u.ojo.map(r=>r.join(' → ')).join('\n');
  const m=norm(a.materna||''),otra=a.idioma==='es'?/ingl|engl/:/espa|span|castell/;c.comp=!m||otra.test(m)?u.comp.join(' = '):''}
/* Lo que el estudiante ya domina y lo que todavía falla. Sale solo de las clases dadas y de las tareas recibidas. */
function dominio(a){const m=new Map(),pon=(p,ok,f)=>{const k=p.toLowerCase(),o=m.get(k)||{p,ok:0,mal:0,f:'',ult:true};ok?o.ok++:o.mal++;if(f>=o.f){o.f=f;o.ult=!!ok}m.set(k,o)};
  for(const c of clasesDe(a.id))if(c.res){for(const p of c.res.palOk||[])pon(p,1,c.fecha);for(const p of c.res.palMal||[])pon(p,0,c.fecha)}
  for(const t of S.tareas)if(t.alumnoId===a.id&&t.res){for(const p of t.res.ok)pon(p,1,t.res.f);for(const p of t.res.mal)pon(p,0,t.res.f)}
  const v=[...m.values()];return{bien:v.filter(o=>o.ult&&o.ok>o.mal),flojo:v.filter(o=>!o.ult||o.mal>=o.ok)}}
/* Repaso de la clase siguiente: primero lo que falló, después lo de la clase anterior. */
function paraRepasar(a,c,prev){const todas=new Map();for(const x of clasesDe(a.id))for(const w of[...x.palabras,...(x.repaso||[])])todas.set(w.p.toLowerCase(),w);
  const ya=new Set(c.palabras.map(w=>w.p.toLowerCase())),out=[],mete=w=>{const k=w.p.toLowerCase();if(w&&!ya.has(k)&&out.length<4){ya.add(k);out.push({...w})}};
  for(const o of dominio(a).flojo){const w=todas.get(o.p.toLowerCase());if(w)mete(w)}
  if(prev)prev.palabras.forEach(mete);return out}
/* Piezas de la explicación, leídas del texto que el tutor puede editar. */
const pares=(t,re)=>lineas(t).map(l=>{const m=l.split(re);return[m[0].trim(),m.slice(1).join(' ').trim()]});
const tablaDe=c=>pares(c.tabla,/\s*=\s*/).filter(r=>r[0]&&r[1]), ojoDe=c=>pares(c.trampas,/\s*(?:→|->|>)\s*/).filter(r=>r[0]), compDe=c=>{const r=pares(c.comp,/\s*=\s*/)[0];return r&&r[0]&&r[1]?r:null};
const LENGUA={es:['English','Español'],en:['Español','English']};
function explHTML(c,l,q='ritco'){const t=tablaDe(c),o=ojoDe(c),k=compDe(c),x=[],hay=z=>q.includes(z);
  if(hay('r')&&c.regla)x.push(`<div class="ex-r">${esc(c.regla)}</div>`);if(hay('i')&&c.idea)x.push(`<p class="ex-i">${esc(c.idea)}</p>`);
  if(hay('t')&&t.length)x.push(`<table class="ex-t">${t.map(([a,b])=>`<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</table>`);
  if(hay('c')&&k)x.push(`<div class="ex-c"><span><small>${LENGUA[l][0]}</small>${esc(k[0])}</span><i>→</i><span><small>${LENGUA[l][1]}</small><b>${esc(k[1])}</b></span></div>`);
  if(hay('o')&&o.length)x.push(`<ul class="ex-o">${o.map(([m,b])=>`<li><s>${esc(m)}</s>${b?`<b>${esc(b)}</b>`:''}</li>`).join('')}</ul>`);
  return x.length?`<div class="expl">${x.join('')}</div>`:''}
function sigue(a){const l=PROG[a.idioma],cuenta=u=>S.clases.filter(c=>c.alumnoId===a.id&&c.unidad===u.id&&c.estado!=='vacia').length;
  const ult=clasesDe(a.id).filter(c=>c.unidad&&c.estado!=='vacia').pop(),enCurso=ult&&uni(a.idioma,ult.unidad);if(enCurso&&cuenta(enCurso)<4)return enCurso; // primero termina la unidad que ya empezó
  const i=Math.max(0,NIV.indexOf(a.nivel));return l.find(u=>u.n>=i&&cuenta(u)<4)||l[l.length-1]}

/* ---------- rutas ---------- */
const ruta=()=>{const h=location.hash.replace(/^#\/?/,'');let d=h;try{d=decodeURIComponent(h)}catch(e){}return d.split('/').filter(Boolean)};
const rutaTxt=()=>ruta().join('/')||'inicio';
function ir(h){if(rutaTxt()===h)pintar();else location.hash=h}
function alumnoActual(){const r=ruta();if(r[0]==='alumno'||r[0]==='nueva')return r[1];if(['clase','editar','dar','hoja'].includes(r[0])){const c=C(r[1]);return c&&c.alumnoId}if(r[0]==='tarea'){const t=S.tareas.find(t=>t.id===r[1]);return t&&t.alumnoId}return''}
const V={};let antes='',clave='';
function pintar(){const r=ruta(),k=Object.prototype.hasOwnProperty.call(V,r[0])?r[0]:'inicio',app=$('#app'),sinMarco=k==='dar'||k==='hoja'||k==='t';
  if(k!=='dar'&&M){clearInterval(M.tic);M=null}if(k!=='editar')E=null;if(k!=='nueva')BUSCA='';if(k!=='t')T=null;
  const ae=document.activeElement,foco=ae&&ae.dataset&&ae.dataset.a?`[data-a="${ae.dataset.a}"]`+['p','k','v','u','i','n'].filter(x=>ae.dataset[x]!=null).map(x=>`[data-${x}="${CSS.escape(ae.dataset[x])}"]`).join(''):'';
  const html=V[k](...r.slice(1));if(html==null)return;
  const kk=rutaTxt()+(M?`|${M.act}|${M.i}|${M.d?M.d.i+'|'+M.d.habla:''}`:'')+(T?`|${T.paso}|${T.d?T.d.i:''}`:'');
  app.className=(sinMarco?'':'marco')+(kk===clave?' quieto':'');clave=kk;app.innerHTML=sinMarco?html:marco(html);previaInforme();if(foco){const n=$(foco);n&&n.focus({preventScroll:true})}
  if(antes!==rutaTxt()){scrollTo(0,0);antes=rutaTxt();$$('.confeti').forEach(e=>e.remove())}
  document.title=(($('h1')&&$('h1').textContent)||'Inicio')+' · Tiza'}
addEventListener('hashchange',pintar);
function marco(html){const r=ruta(),al=alumnoActual(),cur=k=>r[0]===k?' aria-current="page"':'',gente=al||['alumnos','nuevo-alumno','para-quien'].includes(r[0]);
  return`<header id="movil"><a class="logo" href="#inicio"><i>T</i>Tiza</a><button class="t" data-a="guia">${ico('ayuda',20)}Cómo se usa</button></header>
<aside id="lado"><a class="logo" href="#inicio"><i>T</i>Tiza</a>
<nav aria-label="Principal"><a class="op" href="#inicio"${!r[0]||r[0]==='inicio'?' aria-current="page"':''}>${ico('inicio')}<span>Inicio</span></a><a class="op" href="#agenda"${cur('agenda')}>${ico('agenda')}<span>Agenda</span></a></nav>
<nav aria-label="Estudiantes"><div class="tit"><a href="#alumnos" style="width:auto;padding:0 6px;margin-left:-6px;border-radius:8px">Estudiantes</a><a href="#nuevo-alumno" aria-label="Nuevo estudiante" title="Nuevo estudiante">${ico('mas',20)}</a></div>${S.alumnos.map(a=>`<a class="op" href="#alumno/${a.id}"${al===a.id?' aria-current="page"':''}>${ava(a,26)}<span>${esc(a.nombre)}</span></a>`).join('')}</nav>
<div class="fin"><button class="op" data-a="guia">${ico('ayuda')}<span>Cómo se usa</span></button><a class="op" href="#copia" data-g="copia"${cur('copia')}>${ico('copia')}<span>Copia de seguridad</span></a></div></aside>
<main>${html}</main>
<nav id="abajo" aria-label="Principal"><a href="#inicio"${!r[0]||r[0]==='inicio'?' aria-current="page"':''}>${ico('inicio',24)}Inicio</a><a href="#alumnos"${gente?' aria-current="page"':''}>${ico('gente',24)}Estudiantes</a><a href="#agenda"${cur('agenda')}>${ico('agenda',24)}Agenda</a><a href="#copia" data-g="copia"${cur('copia')}>${ico('copia',24)}Copia</a></nav>`}

/* ---------- piezas ---------- */
function filaClase(c){const a=A(c.alumnoId);if(!a)return'';const vac=c.estado==='vacia',h=c.fecha<=hoy(),dada=c.estado==='dada';
  return`<div class="fila fc"><a class="cu" href="${vac?`#nueva/${a.id}/${c.id}`:`#clase/${c.id}`}"><span class="hora">${c.hora}</span>${ava(a,44)}<span class="v" style="gap:1px"><b>${esc(vac?'Clase sin preparar':c.titulo)}</b><small>${esc(a.nombre)} · ${cuando(c.fecha)} · ${c.dur} min</small></span></a>${vac?`<a class="btn" href="#nueva/${a.id}/${c.id}">Preparar</a>`:dada?`<span class="et ${c.res&&c.res.logro==='si'?'bien':''}">${LOGRO[(c.res&&c.res.logro)||'si']}</span>`:h?`<a class="btn p" href="#dar/${c.id}">Dar clase</a>`:''}</div>`}
const LOGRO={si:'Lo logró',casi:'Casi',no:'Todavía no'};
function filaTarea(t,conNombre){const a=A(t.alumnoId),tarde=!t.hecha&&t.para<hoy(),pt=puntos(t);
  return`<div class="fila"><a class="cu" href="#tarea/${t.id}">${conNombre?ava(a,44):''}<span class="v" style="gap:1px"><b>${esc(t.titulo)}</b><small>${conNombre?esc(a.nombre)+' · ':''}${t.hecha?'Entregada':`Para ${cuando(t.para).toLowerCase()}`}${tarde?' · <span style="color:var(--bad);font-weight:600">Atrasada</span>':''}</small></span></a>${t.hecha?`<span class="et bien">${pt||'Entregada'}</span>`:`<a class="btn" href="#tarea/${t.id}">Abrir</a>`}</div>`}
function avisoCopia(){const dias=S.copia?Math.floor((Date.now()-S.copia)/864e5):-1;if(!S.clases.some(c=>{const a=A(c.alumnoId);return a&&!a.ej})||(dias>=0&&dias<7))return'';
  return`<div class="caja f sep" style="margin-bottom:22px;background:var(--am);color:var(--amt)"><span style="flex:1 1 220px"><b>${dias<0?'Todavía no tienes una copia.':`Tu última copia es de hace ${dias} días.`}</b> Tus datos viven solo en este dispositivo.</span><button data-a="bajar">Descargar copia</button></div>`}
const tarjetaAl=(a,g)=>`<a class="tarjeta" href="#alumno/${a.id}"${g?' data-g="alumno"':''}>${ava(a,46)}<span class="v" style="gap:0"><b>${esc(a.nombre)}</b><small>${IDIOMA[a.idioma][0].toUpperCase()+IDIOMA[a.idioma].slice(1)} · ${a.nivel}</small></span></a>`;
const tarjetaMas=`<a class="tarjeta mas" href="#nuevo-alumno" data-g="nuevo"><i>+</i>Nuevo estudiante</a>`;

