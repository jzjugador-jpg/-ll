/* ---------- idioma de la interfaz ----------
   Los textos se escriben en español dentro de ui('…'); su inglés está en src/interfaz_en.txt. Al cambiarlo, la página se abre de nuevo.
   Quien ya tenía datos sigue en español; quien entra por primera vez, en el idioma de su navegador. */
const LUI=(()=>{try{const x=JSON.parse(localStorage.getItem('tiza_v1'));if(x&&x.cfg&&['es','en'].includes(x.cfg.ui))return x.cfg.ui;if(x&&x.alumnos&&x.alumnos.length)return'es'}catch(e){}return/^(es|ca|gl|eu)\b/i.test(navigator.language||'es')?'es':'en'})();
/* ui(texto, …huecos): {0}, {1}… */
const ui=(k,...a)=>(LUI==='en'&&tieneUi(k)?UI_EN[k]:k).replace(/\{(\d)\}/g,(m,i)=>a[i]??m), tieneUi=k=>Object.prototype.hasOwnProperty.call(UI_EN,k);
document.documentElement.lang=LUI;
/* ---------- utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id8=()=>Math.random().toString(36).slice(2,10), pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`, hoy=()=>iso(new Date());
const masDias=(f,n)=>{const d=new Date(f+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const lunesDe=f=>masDias(f,-((new Date(f+'T12:00').getDay()+6)%7));
const fechaTxt=(f,l=LUI,largo)=>new Date(f+'T12:00').toLocaleDateString(l==='en'?'en-US':'es',largo?{weekday:'long',day:'numeric',month:'long'}:{weekday:'short',day:'numeric',month:'short'});
const diaCorto=f=>{const d=new Date(f+'T12:00');return may(d.toLocaleDateString(LUI==='en'?'en-US':'es',{weekday:'short'}).replace('.',''))+' '+d.getDate()};
const cuando=f=>f===hoy()?ui('Hoy'):f===masDias(hoy(),1)?ui('Mañana'):f===masDias(hoy(),-1)?ui('Ayer'):fechaTxt(f);
/* La misma fecha en medio de una frase: «para mañana», «due Tue, Dec 30». */
const cuandoM=f=>LUI==='es'||Math.abs(new Date(f+'T12:00')-new Date(hoy()+'T12:00'))<1.5*864e5?cuando(f).toLowerCase():cuando(f);
const baraja=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const semilla=s=>{let h=1779033703;for(const c of s)h=Math.imul(h^c.charCodeAt(0),3432918353);return()=>{h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu,'').trim();
const may=s=>s.charAt(0).toUpperCase()+s.slice(1), plural=(n,u,v)=>n===1?u:v;
const lineas=t=>String(t||'').split('\n').map(x=>x.trim()).filter(Boolean);
const porFecha=(a,b)=>(a.fecha+a.hora).localeCompare(b.fecha+b.hora);
function aviso(t){const e=$('#aviso');e.textContent=t;e.hidden=false;clearTimeout(aviso.t);aviso.t=setTimeout(()=>e.hidden=true,3200)}
function copiar(t){const ok=()=>aviso(ui('Copiado. Pégalo donde quieras.'));if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,()=>copiaVieja(t,ok));else copiaVieja(t,ok)}
function copiaVieja(t,ok){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.append(a);a.select();try{document.execCommand('copy');ok()}catch(e){aviso(ui('No se pudo copiar.'))}a.remove()}
const ICO={inicio:'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',agenda:'M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4 11h16M8 3v5M16 3v5',gente:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 4.500a3.500 3.500 0 0 1 0 6.200M18 14.500c1.900.9 3 2.900 3 5.500',ayuda:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 16.800v.1',mas:'M12 5v14M5 12h14',atras:'M15 5l-7 7 7 7',ajustes:'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM9 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',lapiz:'M5 19l1-4L16 5l3 3L9 18z',listo:'M5 12.500l4.500 4.500L19 7.500',dar:'M8 5l11 7-11 7z',copia:'M12 4v11M7.500 10.500L12 15l4.500-4.500M5 19h14'};
const ico=(n,t=22)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[n]}"/></svg>`;

/* ---------- programa: niveles y unidades, con el orden de Biblioteca ELE ---------- */
const NIV=['A1.1','A1.2','A2.1','A2.2','B1.1','B1.2'], NIVC=['#FFC933','#FF9A4D','#FF7FA8','#A98BFF','#63B3FF','#3FCBB4'];
const NIVN=[ui('Empieza de cero'),ui('Habla de su mundo'),ui('Cuenta su vida'),ui('Se defiende solo'),ui('Se explica bien'),ui('Dice lo que piensa')];
const LENG=['es','en'], IDIOMA_ES={es:'español',en:'inglés'}, IDIOMA={es:ui('español'),en:ui('inglés')}, SIGLA={es:'ES',en:'EN'}, otra=l=>l==='es'?'en':'es';
/* El curso de español y el de inglés tienen los mismos 36 temas en el mismo orden: cada texto es la traducción del otro. */
const EMO={}, PROG={}, TRAD={es:new Map(),en:new Map()}, AYUDA={es:new Map(),en:new Map()};
{const filas={},pals={};for(const l of LENG){filas[l]=CRUDO[l].split('\n').map(x=>x.split('|'));pals[l]=filas[l].map(f=>f[5].split(',').map(w=>{const k=w.indexOf(' ');return[w.slice(0,k),w.slice(k+1)]}))}
  LENG.forEach((l,k)=>{const o=otra(l);PROG[l]=filas[l].map(([id,titulo,gram,vocab,puede,,tab,comp],i)=>{const T=TEMAS[i];
    const palabras=pals[l][i].map(([e,p],j)=>{EMO[p.toLowerCase()]=e;return{e,p,t:T.w[l][p]||pals[o][i][j][1]}});
    T.f.forEach(f=>TRAD[l].set(f[k],f[1-k]));T.q.forEach(q=>{TRAD[l].set(q[k],q[1-k]);AYUDA[l].set(q[k],[q[2+k],q[3-k]])});
    return{id,titulo,gram,vocab,puede,palabras,frases:T.f.map(f=>f[k]),preguntas:T.q.map(q=>q[k]),tabla:tab.split(';').map(r=>r.split(/=(.*)/s).slice(0,2)),comp:comp.split('='),n:Math.floor(i/6),i,
      g:GRAM[l][id],h:T.h.map(h=>({l:h[0],q:h[1].split(' '),c:h[2],a:h[3],s:h[4+k],t:h[6+k],u:h[7-k]})),v:T.v.map(v=>[v[k],v[1-k],v[2]]),m:{l:T.m[0],q:T.m[1],x:[T.m[2+k],T.m[3-k]],p:T.m[4].map(p=>[p[k],p[1-k]])}}})})}
/* Si cambian el idioma de un estudiante, sus clases viejas conservan su tema. */
const uni=(l,id)=>PROG[l].find(u=>u.id===id)||PROG[otra(l)].find(u=>u.id===id), gemela=(l,u)=>PROG[otra(l)][u.i];
/* La clase tiene cuatro paradas, siempre en este orden. Cada una tiene su color en toda la aplicación. */
const PARADAS=[{k:'calienta',n:ui('Calienta'),c:'#e8710a',d:ui('Rompe el hielo y repasa.')},{k:'aprende',n:ui('Aprende'),c:'#257de0',d:ui('Palabras, historia y explicación.')},{k:'juega',n:ui('Practica'),c:'#e0457f',d:ui('Juegos para usarlo.')},{k:'habla',n:ui('Habla'),c:'#008a17',d:ui('Lo usa de verdad.')}];
/* Actividades: parada, minutos y dibujo. El tutor apaga o enciende las que quiera. */
const ACT={rueda:{p:0,m:4,i:'i_rueda'},repaso:{p:0,m:4,i:'i_repaso'},palabras:{p:1,m:6,i:'i_palabras'},historia:{p:1,m:6,i:'i_historia'},regla:{p:1,m:7,i:'i_regla'},
  memoria:{p:2,m:4,i:'i_memoria'},cual:{p:2,m:4,i:'i_cual'},escucha:{p:2,m:4,i:'i_escucha'},falta:{p:2,m:5,i:'i_falta'},ordena:{p:2,m:5,i:'i_ordena'},caza:{p:2,m:4,i:'i_caza'},traduce:{p:2,m:5,i:'i_traduce'},
  mision:{p:3,m:7,i:'i_mision'},charla:{p:3,m:6,i:'i_charla'},pueblo:{p:3,m:5,i:'i_pueblo'},escribe:{p:3,m:6,i:'i_escribe'},diploma:{p:3,m:2,i:'i_diploma'}}, ACTS=Object.keys(ACT);
/* Qué viene encendido: siempre lo esencial, y los juegos cambian en cada clase de la unidad para que no se repitan. */
const RUEDA_J=[['memoria','escucha','falta'],['cual','ordena','caza'],['escucha','traduce','caza'],['memoria','traduce','pueblo']], RUEDA_S=[['falta','caza','traduce'],['ordena','caza','traduce'],['falta','ordena','traduce'],['caza','traduce','pueblo']];
function apagadas(formato,n,dur){const peq=formato==='peque',v=(peq?RUEDA_J:RUEDA_S)[n%4];let on=['rueda','repaso','palabras','historia','regla',...v,'mision','charla',peq?'diploma':'escribe'];
  if(dur<=30)on=['repaso','palabras','regla',v[0],'mision','charla'];else if(dur<45)on=on.filter(k=>k!==v[2]&&k!=='rueda');return ACTS.filter(k=>!on.includes(k))}

/* Las piezas de «En este pueblo…»: lugares, vecinos y lo que pasa en cada escena. */
const LUG={plaza:ui('Plaza'),noche:ui('De noche'),casa:ui('Casa'),colegio:ui('Colegio'),mercado:ui('Mercado'),campo:ui('Campo'),playa:ui('Playa'),espacio:ui('Espacio')};
const VEC={pa:['panadero',ui('Panadero')],ab:['abuela',ui('Abuela')],na:['nina',ui('Niña')],no:['nino',ui('Niño')],al:['alcaldesa',ui('Alcaldesa')],ca:['cartero',ui('Cartero')],he:['heroe',ui('Estudiante')],pe:['perro',ui('Perro')]};
const ACCI={quieto:['💬',ui('Hablan')],salta:['⬆️',ui('Saltan')],corre:['🏃',ui('Corren')],entra:['🚪',ui('Llegan')],baila:['🕺',ui('Bailan')],tiembla:['😱',ui('Tiemblan')],crece:['🎈',ui('Crecen')],gira:['🌀',ui('Giran')],cae:['🪂',ui('Caen')],llueve:['🌧️',ui('Llueven cosas')]};
function limpiaHist(v){const tx=(x,n)=>typeof x==='string'?x.slice(0,n):'',tiene=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  return(Array.isArray(v)?v:[]).filter(e=>e&&typeof e==='object').slice(0,8).map(e=>({l:tiene(LUG,e.l)?e.l:'plaza',q:(Array.isArray(e.q)?e.q:[]).filter(k=>typeof k==='string'&&tiene(VEC,k.replace('+',''))).slice(0,5),c:tx(e.c,24),a:tiene(ACCI,e.a)?e.a:'quieto',s:tx(e.s,24),t:tx(e.t,240),u:tx(e.u,240)}))}

/* ---------- datos: se guardan en este navegador ---------- */
const CLAVE='tiza_v1';
const COLORES=['#c2410c','#4338ca','#0f766e','#b3123f','#0b5c94','#8b3a8f','#1d6b3a','#7a3b1d'];
const NUEVO=()=>({v:1,profe:'',cfg:{},alumnos:[],clases:[],tareas:[],copia:0});
/* Todo lo que entra (lo guardado en el navegador o una copia de otro dispositivo) pasa por aquí: solo quedan campos conocidos y con la forma esperada. */
function sanear(x){if(!x||x.v!==1||!Array.isArray(x.alumnos)||!Array.isArray(x.clases)||!Array.isArray(x.tareas))return null;
  const txt=(v,n=600)=>typeof v==='string'?v.slice(0,n):'',idOk=v=>String(v??'').replace(/[^\w-]/g,'').slice(0,40),num=(v,d=0)=>Number.isFinite(+v)&&+v>=0?+v:d,fecha=v=>/^\d{4}-\d\d-\d\d$/.test(v)?v:hoy();
  const tema=v=>{const i=idOk(v);return i&&uni('es',i)?i:''};
  const cortas=v=>(Array.isArray(v)?v:[]).map(y=>txt(y,80)).filter(Boolean).slice(0,40),par=v=>Array.isArray(v)?[num(v[0]),num(v[1])]:[0,0];
  const pal=v=>(Array.isArray(v)?v:[]).filter(w=>w&&txt(w.p).trim()).slice(0,16).map(w=>({e:txt(w.e,16),p:txt(w.p,80),t:txt(w.t,80)})),lst=v=>(Array.isArray(v)?v:[]).map(y=>txt(y,300)).filter(Boolean).slice(0,12);
  const hab=v=>{const o={};if(v&&typeof v==='object')for(const k of['pal','gra','com'])if(Array.isArray(v[k]))o[k]=par(v[k]);return o};
  const alumnos=x.alumnos.filter(a=>a&&idOk(a.id)&&txt(a.nombre).trim()).map(a=>({id:idOk(a.id),nombre:txt(a.nombre,60),idioma:a.idioma==='en'?'en':'es',edad:num(a.edad)||'',nivel:NIV.includes(a.nivel)?a.nivel:'A1.1',dur:num(a.dur,50)||50,intereses:txt(a.intereses,120),materna:txt(a.materna,40),contacto:txt(a.contacto,80),notas:txt(a.notas),
    color:/^#[0-9a-f]{6}$/i.test(a.color)?a.color:COLORES[0],errores:(Array.isArray(a.errores)?a.errores:[]).filter(e=>e&&txt(e.t).trim()).slice(0,60).map(e=>({t:txt(e.t,200),n:num(e.n,1)||1,ok:!!e.ok})),...(a.ej?{ej:true}:{}),...(typeof a.tr==='boolean'?{tr:a.tr}:{}),...(txt(a.msj)?{msj:txt(a.msj)}:{})}));
  const ids=new Set(alumnos.map(a=>a.id));
  const clases=x.clases.filter(c=>c&&idOk(c.id)&&ids.has(idOk(c.alumnoId))).map(c=>{const o={id:idOk(c.id),alumnoId:idOk(c.alumnoId),estado:['vacia','plan','dada'].includes(c.estado)?c.estado:'plan',fecha:fecha(c.fecha),hora:/^\d\d:\d\d$/.test(c.hora)?c.hora:'16:00',dur:num(c.dur,50)||50,formato:c.formato==='peque'?'peque':'sesion',nivel:NIV.includes(c.nivel)?c.nivel:'A1.1',
      unidad:tema(c.unidad),titulo:txt(c.titulo,100),objetivo:txt(c.objetivo,200),regla:txt(c.regla,400),palabras:pal(c.palabras),frases:lst(c.frases),preguntas:lst(c.preguntas),trampas:txt(c.trampas),repaso:pal(c.repaso),nota:txt(c.nota),idea:txt(c.idea),tabla:txt(c.tabla),comp:txt(c.comp,300),ex:tema(c.ex),hist:limpiaHist(c.hist),...(txt(c.gid)?{gid:txt(c.gid,200)}:{})},q=c.res&&typeof c.res==='object'?c.res:o.estado==='dada'?{}:null;
    o.sin=typeof c.ex==='string'&&Array.isArray(c.sin)?ACTS.filter(k=>c.sin.includes(k)):apagadas(o.formato,0,o.dur); // las clases de versiones anteriores reciben las actividades nuevas
    if(q)o.res={logro:['si','casi','no'].includes(q.logro)?q.logro:'si',estrellas:num(q.estrellas),dijo:num(q.dijo),otra:num(q.otra),min:num(q.min),texto:txt(q.texto,4000),nota:txt(q.nota),palOk:cortas(q.palOk),palMal:cortas(q.palMal),fr:par(q.fr),hab:hab(q.hab)};return o});
  const cids=new Set(clases.map(c=>c.id));
  const g=x.cfg&&typeof x.cfg==='object'?x.cfg:{},cfg={...(['es','en','ambos'].includes(g.idi)?{idi:g.idi}:{}),...(['es','en'].includes(g.ui)?{ui:g.ui}:{}),...(num(g.dur)?{dur:num(g.dur)}:{}),...(txt(g.gid)?{gid:txt(g.gid,200).trim()}:{}),cal:{}};
  if(g.cal&&typeof g.cal==='object')for(const k of Object.keys(g.cal).slice(0,200))if(g.cal[k]==='no'||ids.has(idOk(g.cal[k])))cfg.cal[k.slice(0,120)]=idOk(g.cal[k]);
  return{v:1,profe:txt(x.profe,60),cfg,alumnos,clases,copia:num(x.copia),tareas:x.tareas.filter(t=>t&&idOk(t.id)&&ids.has(idOk(t.alumnoId))).map(t=>({id:idOk(t.id),alumnoId:idOk(t.alumnoId),claseId:cids.has(idOk(t.claseId))?idOk(t.claseId):'',titulo:txt(t.titulo,120),para:fecha(t.para),hecha:!!t.hecha,...(t.res&&typeof t.res==='object'?{res:{f:fecha(t.res.f),ok:cortas(t.res.ok),mal:cortas(t.res.mal),fr:par(t.res.fr),textos:lst(t.res.textos),sem:[0,1,2].includes(t.res.sem)?t.res.sem:-1,nota:['bien','regular','mal'].includes(t.res.nota)?t.res.nota:'',modo:t.res.modo==='manual'?'manual':'enlace',arch:txt(t.res.arch,120),hab:hab(t.res.hab),dias:Math.min(3,num(t.res.dias))}}:{})}))}}
let S=(()=>{try{const x=sanear(JSON.parse(localStorage.getItem(CLAVE)));if(x)return x}catch(e){}return NUEVO()})();
S.cfg.ui=LUI; // queda guardado con el primer cambio, así no salta de idioma en la próxima visita
function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(S))}catch(e){aviso(ui('Este navegador no deja guardar. Descarga una copia antes de salir.'))}}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
const A=id=>S.alumnos.find(a=>a.id===id), C0=id=>S.clases.find(c=>c.id===id);
let BORR=null; // clase recién creada: vive en memoria hasta que el profe toca «Guardar»
const C=id=>C0(id)||(BORR&&BORR.id===id?BORR:undefined);
const clasesDe=id=>S.clases.filter(c=>c.alumnoId===id).sort(porFecha);
const esPeque=a=>+a.edad>0&&+a.edad<=13, primer=a=>a.nombre.replace(/\(.*?\)/g,'').trim().split(/\s+/)[0]||a.nombre;
/* Botón ES→EN / EN→ES: la ayuda en la lengua del estudiante. Viene encendida y se recuerda para cada uno. */
const conAyuda=a=>a.tr!==false;
const ava=(a,t=40)=>`<span class="ava" style="--c:${a.color};font-size:${t}px" aria-hidden="true"><span>${esc(a.nombre.replace(/\(.*?\)/g,'').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase())}</span></span>`;

/* ---------- palabras y frases ---------- */
const RE_EMO=/^((?:[^\p{L}\p{N}\s¿¡(]|\d\uFE0F?\u20E3)+)\s+(.+)$/u;
function leerPalabras(txt){return lineas(txt).map(l=>{let e='',t='';const m=l.match(RE_EMO);if(m&&/[\u2190-\u{1FAFF}]/u.test(m[1])){e=m[1];l=m[2]}
  const i=l.indexOf('=');if(i>0){t=l.slice(i+1).trim();l=l.slice(0,i).trim()}return{e:e||EMO[l.toLowerCase()]||'',p:l,t}}).filter(w=>w.p).slice(0,16)}
const escribirPalabras=ws=>ws.map(w=>`${w.e?w.e+' ':''}${w.p}${w.t?' = '+w.t:''}`).join('\n');
/* Una frase o pregunta puede traer su traducción: «Tengo un perro = I have a dog». Las del programa la buscan solas. */
const parte=(l,s)=>{const i=s.indexOf(' = ');return i>0?{f:s.slice(0,i).trim(),t:s.slice(i+3).trim()}:{f:s,t:TRAD[l].get(s)||''}};
const frasesDe=(c,l)=>c.frases.map(s=>parte(l,s)), pregsDe=(c,l)=>c.preguntas.map(s=>{const o=parte(l,s),a=AYUDA[l].get(o.f)||[];return{...o,a:a[0]||'',b:a[1]||''}});
const rico=s=>esc(s).replace(/\*(.+?)\*/g,'<mark>$1</mark>');
const limpia=f=>f.replace(/\*/g,'');
/* Si solo está marcado un trozo («I'*m*», «run*s*»), el hueco es la palabra completa. */
function hueco(f,c){const m=f.match(/^(.*?)\*(.+?)\*(.*)$/);if(m){const i=limpia(m[1]).match(/^(.*?)([\p{L}'’]*)$/u),z=limpia(m[3]).match(/^([\p{L}'’]*)(.*)$/u);return{a:i[1],k:i[2]+m[2]+z[1],d:z[2]}}
  const ws=f.split(/\s+/);let i=ws.findIndex(w=>c.palabras.some(p=>norm(p.p)===norm(w)));if(i<0){i=0;ws.forEach((w,j)=>{if(norm(w).length>norm(ws[i]).length)i=j})}
  const p=ws[i].match(/^([¿¡"«(]*)(.*?)([.,;:!?"»)]*)$/);return{a:ws.slice(0,i).join(' ')+(i?' ':'')+p[1],k:p[2]||ws[i],d:p[3]+(i<ws.length-1?' ':'')+ws.slice(i+1).join(' ')}}
const pista=w=>w.e||w.t;
const chipsPal=ws=>ws.map(w=>`<span class="chip">${w.e?`<span class="e">${esc(w.e)}</span>`:''}${esc(w.p)}${w.t?` <small>${esc(w.t)}</small>`:''}</span>`).join('');

/* ---------- crear una clase a partir de una unidad ---------- */
const enUnidad=(a,u,c)=>S.clases.filter(x=>x.alumnoId===a.id&&x.unidad===u.id&&x.estado!=='vacia'&&x!==c&&x.id!==(c&&c.id)).length;
function vacia(a,fecha,hora){return{id:id8(),alumnoId:a.id,estado:'vacia',fecha,hora:hora||'16:00',dur:+a.dur||50,formato:esPeque(a)?'peque':'sesion',nivel:a.nivel,unidad:'',titulo:'',objetivo:'',regla:'',palabras:[],frases:[],preguntas:[],trampas:'',repaso:[],nota:'',idea:'',tabla:'',comp:'',sin:[],ex:'',hist:[]}}
function llenar(c,a,u){const dadas=clasesDe(a.id).filter(x=>x.estado==='dada'&&x.id!==c.id),prev=dadas[dadas.length-1],en=a.idioma==='en',n=u?enUnidad(a,u,c):0;
  c.estado='plan';c.formato=esPeque(a)?'peque':'sesion';c.sin=apagadas(c.formato,n,+c.dur||50);
  if(u){c.unidad=u.id;c.nivel=NIV[u.n];c.titulo=n>=3?`${en?'Mission':'Misión'}: ${u.titulo}`:n?`${u.titulo} · ${n+1}`:u.titulo;c.objetivo=u.puede;c.ex=u.id;
    const giro=xs=>[...xs.slice(n*2%xs.length),...xs.slice(0,n*2%xs.length)]; // cada clase empieza por otras palabras y frases
    c.palabras=giro(u.palabras).slice(0,8).map(w=>({...w}));c.frases=giro(u.frases).slice(0,6);c.preguntas=[...u.preguntas]}
  c.repaso=paraRepasar(a,c,prev);
  return c}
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
/* ---------- la explicación ----------
   Las unidades traen la suya (c.ex). Si el tutor la escribe a su manera, c.ex queda vacío y se leen sus textos. */
const pares=(t,re)=>lineas(t).map(l=>{const m=l.split(re);return[m[0].trim(),m.slice(1).join(' ').trim()]});
const tablaDe=c=>pares(c.tabla,/\s*=\s*/).filter(r=>r[0]&&r[1]), compDe=c=>{const r=pares(c.comp,/\s*=\s*/)[0];return r&&r[0]&&r[1]?r:null};
const ojoDe=c=>lineas(c.trampas).map(l=>{const[x,por='']=l.split(/\s*\|\s*/),m=x.split(/\s*(?:→|->|>)\s*/);return[m[0].trim(),m.slice(1).join(' ').trim(),por]}).filter(r=>r[0]);
/* En los pares [a, b], «a» está en el idioma que aprende y «b» en la lengua del estudiante. */
function expDe(c,l){const u=c.ex&&uni(l,c.ex);if(u)return{u,gram:u.gram,f:u.g.f,r:u.g.r,b:u.g.b,o:u.g.o,k:u.g.k,tabla:u.tabla,comp:u.comp};
  return{gram:c.regla,f:c.idea?['','💡',c.idea,c.idea]:null,r:c.regla?[c.regla,c.regla]:null,b:[],o:ojoDe(c),k:null,tabla:tablaDe(c),comp:compDe(c)}}
const hayRegla=c=>!!(c.ex||c.regla||c.idea||tablaDe(c).length);
const gramDe=(c,l)=>{const e=expDe(c,l);return e.gram||''};
const PAPEL={es:{q:'quién',v:'acción',c:'qué cosa',d:'dónde o cuándo',n:'palabra clave',u:'unión'},en:{q:'who',v:'action',c:'thing',d:'where or when',n:'key word',u:'link'}};
const EXT={es:{imagina:'Imagina esto',formula:'La receta',regla:'La regla',tabla:'Más ejemplos',comp:'Compara',ojo:'¡Ojo con esto!',truco:'Truco para no olvidarlo'},en:{imagina:'Imagine this',formula:'The recipe',regla:'The rule',tabla:'More examples',comp:'Compare',ojo:'Watch out!',truco:'Trick to remember it'}};
const FIG={metafora:'Metáfora',hiperbole:'Hipérbole (exagerar)',simil:'Símil (es como…)',personificacion:'Personificación',onomatopeya:'Onomatopeya (sonido)'};
const recetaHTML=(e,L)=>e.b.length?`<div class="receta">${e.b.map(f=>`<div class="rec-f">${f.map(([k,t])=>`<span class="pz pz-${k}"><b>${esc(t)}</b><small>${PAPEL[L][k]}</small></span>`).join('<i>+</i>')}</div>`).join('')}</div>`:'';
/* ay: true = en la lengua del estudiante; false = todo en el idioma que aprende. que: figura, receta, regla, tabla, comparación, ojo, truco. */
function explHTML(c,l,que='fbrtcok',ay=true){const e=expDe(c,l),L=ay?otra(l):l,z=ay?1:0,X=EXT[L],x=[],hay=k=>que.includes(k),caja=(k,t,h)=>x.push(`<div class="ex ex-${k}"><b class="ex-n">${t}</b>${h}</div>`);
  if(hay('f')&&e.f)caja('f',X.imagina,`<div class="ex-fig"><span class="ex-e">${esc(e.f[1])}</span><p>${rico(e.f[2+z])}</p></div>`);
  if(hay('b')&&e.b.length)caja('b',X.formula,recetaHTML(e,L));
  if(hay('r')&&e.r&&e.r[z])caja('r',X.regla,`<p>${rico(e.r[z])}</p>`);
  if(hay('t')&&e.tabla.length)caja('t',X.tabla,`<table class="ex-t">${e.tabla.map(([a,b])=>`<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</table>`);
  if(hay('c')&&e.comp)caja('c',X.comp,`<div class="ex-c"><span class="cmp"><small>${l==='es'?'English':'Español'}</small>${esc(e.comp[0])}</span><i>→</i><span class="cmp"><small>${l==='es'?'Spanish':'Inglés'}</small><b>${esc(e.comp[1])}</b></span></div>`);
  if(hay('o')&&e.o.length)caja('o',X.ojo,`<ul class="ex-o">${e.o.map(([m,b,p])=>`<li><s>${esc(m)}</s>${b?`<b>${esc(b)}</b>`:''}${p?`<small>${rico(p)}</small>`:''}</li>`).join('')}</ul>`);
  if(hay('k')&&e.k)caja('k',X.truco,`<div class="ex-fig"><span class="ex-e">${esc(e.k[1])}</span><p>${rico(e.k[2+z])}</p></div>`);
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
  if(k!=='dar'&&M){clearInterval(M.tic);M=null}if(k!=='editar')E=null;PUEBLO.para();if(k!=='nueva')BUSCA='';if(k!=='t')T=null;
  const ae=document.activeElement,foco=ae&&ae.dataset&&ae.dataset.a?`[data-a="${ae.dataset.a}"]`+['p','k','v','u','i','n'].filter(x=>ae.dataset[x]!=null).map(x=>`[data-${x}="${CSS.escape(ae.dataset[x])}"]`).join(''):'';
  const html=V[k](...r.slice(1));if(html==null)return;
  const kk=rutaTxt()+(M?`|${M.act}|${M.d?M.d.i+'|'+M.d.habla:''}`:'')+(T?`|${T.dia}|${T.paso}|${T.d?T.d.i:''}`:'');
  app.className=(sinMarco?'':'marco')+(kk===clave?' quieto':'');clave=kk;app.innerHTML=sinMarco?html:marco(html);previaInforme();PUEBLO.monta();if(foco){const n=$(foco);n&&n.focus({preventScroll:true})}
  if(antes!==rutaTxt()){scrollTo(0,0);antes=rutaTxt();$$('.confeti').forEach(e=>e.remove())}
  document.title=(($('h1')&&$('h1').textContent)||ui('Inicio'))+' · Tiza'}
addEventListener('hashchange',pintar);
/* Botón para ver Tiza en el otro idioma. Se nombra en ese idioma, para que lo encuentre quien no entiende este. */
const botUi=`<button class="op lui" data-a="idiUi" data-v="${otra(LUI)}" lang="${otra(LUI)}"><i>${SIGLA[otra(LUI)]}</i><span>${LUI==='es'?'English':'Español'}</span></button>`;
function marco(html){const r=ruta(),al=alumnoActual(),k=r[0]||'inicio',cur=(...xs)=>xs.includes(k)?' aria-current="page"':'',gente=al||['alumnos','nuevo-alumno','para-quien'].includes(k);
  return`<header id="movil"><a class="logo" href="#inicio"><i>T</i>Tiza</a><button class="t" data-a="guia">${ico('ayuda',20)}${ui('Cómo se usa')}</button>${botUi}</header>
<aside id="lado"><a class="logo" href="#inicio"><i>T</i>Tiza</a>
<nav aria-label="${ui('Principal')}"><a class="op" href="#inicio"${cur('inicio')}>${ico('inicio')}<span>${ui('Inicio')}</span></a><a class="op" href="#agenda"${cur('agenda','calendario')}>${ico('agenda')}<span>${ui('Agenda')}</span></a></nav>
<nav aria-label="${ui('Estudiantes')}"><div class="tit"><a href="#alumnos" style="width:auto;padding:0 6px;margin-left:-6px;border-radius:8px">${ui('Estudiantes')}</a><a href="#nuevo-alumno" aria-label="${ui('Nuevo estudiante')}" title="${ui('Nuevo estudiante')}">${ico('mas',20)}</a></div>${S.alumnos.map(a=>`<a class="op" href="#alumno/${a.id}"${al===a.id?' aria-current="page"':''}>${ava(a,26)}<span>${esc(a.nombre)}</span></a>`).join('')}</nav>
<div class="fin"><button class="op" data-a="guia">${ico('ayuda')}<span>${ui('Cómo se usa')}</span></button><a class="op" href="#ajustes" data-g="ajustes"${cur('ajustes','copia')}>${ico('ajustes')}<span>${ui('Ajustes')}</span></a>${botUi}</div></aside>
<main>${html}</main>
<nav id="abajo" aria-label="${ui('Principal')}"><a href="#inicio"${cur('inicio')}>${ico('inicio',24)}${ui('Inicio')}</a><a href="#alumnos"${gente?' aria-current="page"':''}>${ico('gente',24)}${ui('Estudiantes')}</a><a href="#agenda"${cur('agenda','calendario')}>${ico('agenda',24)}${ui('Agenda')}</a><a href="#ajustes" data-g="ajustes"${cur('ajustes','copia')}>${ico('ajustes',24)}${ui('Ajustes')}</a></nav>`}

/* ---------- piezas ---------- */
/* Tres estados, cada uno con su color, su ícono y su nombre: se ven iguales en toda la aplicación. */
const ESTADO={vacia:[ui('Sin preparar'),'lapiz'],plan:[ui('Lista para dar'),'dar'],dada:[ui('Ya dada'),'listo']};
const etEstado=e=>`<span class="est est-${e}">${ico(ESTADO[e][1],15)}${ESTADO[e][0]}</span>`;
const leyenda=`<div class="leyenda" data-g="leyenda" aria-label="${ui('Qué significa cada color')}">${Object.keys(ESTADO).map(etEstado).join('')}</div>`;
const LOGRO={si:ui('Lo logró'),casi:ui('Casi'),no:ui('Todavía no')};
function filaClase(c){const a=A(c.alumnoId);if(!a)return'';const vac=c.estado==='vacia',h=c.fecha<=hoy(),dada=c.estado==='dada',g=!vac&&gramDe(c,a.idioma);
  return`<div class="fila fc fe-${c.estado}"><a class="cu" href="${vac?`#nueva/${a.id}/${c.id}`:`#clase/${c.id}`}"><span class="hora">${c.hora}</span>${ava(a,44)}<span class="v" style="gap:2px"><b>${esc(vac?ui('Elige qué van a ver'):c.titulo)}</b><small>${esc(a.nombre)} · ${cuando(c.fecha)} · ${c.dur} min</small>${g?`<small class="lin-g">${ui('Gramática:')} ${esc(g)}</small>`:''}${etEstado(c.estado)}</span></a>${vac?`<a class="btn am" href="#nueva/${a.id}/${c.id}">${ui('Preparar')}</a>`:dada?`<span class="et ${c.res&&c.res.logro==='si'?'bien':''}">${LOGRO[(c.res&&c.res.logro)||'si']}</span>`:h?`<a class="btn p" href="#dar/${c.id}">${ui('Dar clase')}</a>`:''}</div>`}
function filaTarea(t,conNombre){const a=A(t.alumnoId),tarde=!t.hecha&&t.para<hoy(),pt=puntos(t);
  return`<div class="fila ft${t.hecha?' ya':tarde?' tarde':''}"><a class="cu" href="#tarea/${t.id}">${conNombre?ava(a,44):dib('i_tarea')}<span class="v" style="gap:1px"><b>${esc(t.titulo)}</b><small>${conNombre?esc(a.nombre)+' · ':''}${t.hecha?ui('Entregada'):`${ui('Para')} ${cuandoM(t.para)}`}${tarde?` · <span style="color:var(--bad);font-weight:600">${ui('Atrasada')}</span>`:''}</small></span></a>${t.hecha?`<span class="et bien">${pt||ui('Entregada')}</span>`:`<a class="btn" href="#tarea/${t.id}">${ui('Enviar')}</a>`}</div>`}
function avisoCopia(){const dias=S.copia?Math.floor((Date.now()-S.copia)/864e5):-1;if(!S.clases.some(c=>{const a=A(c.alumnoId);return a&&!a.ej})||(dias>=0&&dias<7))return'';
  return`<div class="caja f sep" style="margin-bottom:22px;background:var(--am);color:var(--amt)"><span style="flex:1 1 220px"><b>${dias<0?ui('Todavía no tienes una copia.'):`${ui('Tu última copia es de hace {0} días.',dias)}`}</b> ${ui('Tus datos viven solo en este dispositivo.')}</span><button data-a="bajar">${ui('Descargar copia')}</button></div>`}
const idiTxt=a=>may(IDIOMA[a.idioma]);
const tarjetaAl=(a,g)=>`<a class="tarjeta" href="#alumno/${a.id}"${g?' data-g="alumno"':''}>${ava(a,46)}<span class="v" style="gap:3px"><b>${esc(a.nombre)}</b><span class="f" style="gap:6px"><span class="et idi-${a.idioma}">${idiTxt(a)}</span><span class="et nv" style="--nv:${NIVC[Math.max(0,NIV.indexOf(a.nivel))]}">${a.nivel}</span></span></span></a>`;
const tarjetaMas=`<a class="tarjeta mas" href="#nuevo-alumno" data-g="nuevo"><i>+</i>${ui('Nuevo estudiante')}</a>`;
