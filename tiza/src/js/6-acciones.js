/* ---------- acciones ---------- */
const ACC={
  guia:()=>guiaEmpezar(),ejemplo:()=>guiaEmpezar(),imprimir:()=>print(),
  gusto(ds,el){const i=$('input[name=intereses]',el.closest('form')),xs=i.value.split(',').map(x=>x.trim()).filter(Boolean);if(!xs.includes(ds.v))xs.push(ds.v);i.value=xs.join(', ')},
  entrego(ds){const t=S.tareas.find(t=>t.id===ds.id);t.hecha=!t.hecha;guardar();pintar();if(t.hecha)aviso('Tarea entregada.')},
  superado(ds){A(ds.id).errores[+ds.i].ok=true;guardar();pintar()},
  borrarAlumno(ds){const a=A(ds.id);if(!confirm(`¿Eliminar a ${a.nombre} con todas sus clases y tareas? No se puede deshacer.`))return;S.alumnos=S.alumnos.filter(x=>x.id!==ds.id);S.clases=S.clases.filter(x=>x.alumnoId!==ds.id);S.tareas=S.tareas.filter(x=>x.alumnoId!==ds.id);guardar();ir('inicio')},
  unidad(ds){const a=A(ds.al),u=ds.u?uni(a.idioma,ds.u):null,ph=C0(ds.x),ult=clasesDe(a.id).pop();
    BORR=ph&&ph.estado==='vacia'?Object.assign(llenar({...vacia(a,ph.fecha,ph.hora),dur:ph.dur},a,u),{reemplaza:ph.id}):llenar(vacia(a,/^\d{4}-\d\d-\d\d$/.test(ds.x)?ds.x:hoy(),ult&&ult.hora),a,u);ir('editar/'+BORR.id)},
  borrarClase(ds){if(!confirm('¿Eliminar esta clase? No se puede deshacer.'))return;const c=C0(ds.id);S.clases=S.clases.filter(x=>x.id!==ds.id);S.tareas.filter(t=>t.claseId===ds.id).forEach(t=>BD.quita(t.id).catch(()=>{}));S.tareas=S.tareas.filter(t=>t.claseId!==ds.id);guardar();ir('alumno/'+c.alumnoId)},
  idiomaInf(ds){idiomaInf=ds.v;pintar()},copiaInf(ds){const c=C0(ds.id);copiar(informe(c,A(c.alumnoId),idiomaInf))},copiaHoja(ds){const c=C0(ds.id);copiar(textoHoja(c,A(c.alumnoId)))},
  bajar(){const b=new Blob([JSON.stringify(S)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=`tiza-copia-${hoy()}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);S.copia=Date.now();guardar();pintar();aviso('Copia descargada. Guárdala en un lugar seguro.')},
  quitarEj(){const ids=S.alumnos.filter(a=>a.ej).map(a=>a.id);S.alumnos=S.alumnos.filter(a=>!a.ej);S.clases=S.clases.filter(c=>!ids.includes(c.alumnoId));S.tareas=S.tareas.filter(t=>!ids.includes(t.alumnoId));guardar();pintar();aviso('Quitamos el estudiante de ejemplo.')},
  borrarTodo(){if(!confirm('¿Borrar todos tus estudiantes, clases y tareas de este dispositivo? No se puede deshacer.'))return;S=NUEVO();guardar();ir('inicio')},
  pdfInf(ds){const c=C0(ds.id);bajarArchivo(archivoInforme(c,A(c.alumnoId)));aviso('PDF descargado. Búscalo en tus descargas.')},
  pdfEnviar(ds){const c=C0(ds.id),f=archivoInforme(c,A(c.alumnoId));navigator.share({files:[f],title:f.name}).catch(e=>{if(e&&e.name!=='AbortError')bajarArchivo(f)})},
  /* tareas */
  tSig(){tareaSig()},tSem(ds){T.sem=+ds.v;tareaSig()},tCopiaRes(){copiar(msgRes())},
  tEnviar(){const m=msgRes();navigator.share({text:m}).catch(()=>copiar(m))},
  tCopia(ds){const t=S.tareas.find(t=>t.id===ds.id),c=C0(t.claseId),a=A(t.alumnoId);copiar(`${TXT[a.idioma].inv(c.titulo,fechaTxt(t.para,a.idioma,1))} ${aqui()}#t/${cargaTarea(t,c,a)}`)},
  verArch(ds){const w=window.open('','_blank');BD.dame(ds.id).then(x=>{if(!x){w&&w.close();return aviso('Ese archivo no está en este dispositivo.')}const u=URL.createObjectURL(x.blob);if(w)w.location=u;else{const a=document.createElement('a');a.href=u;a.download=x.nombre||'tarea';document.body.append(a);a.click();a.remove()}},()=>{w&&w.close();aviso('No se pudo abrir el archivo.')})},
  quitaArch(ds){const t=S.tareas.find(t=>t.id===ds.id);BD.quita(ds.id).catch(()=>{});if(t.res)t.res.arch='';guardar();pintar()},
  borrarTarea(ds){const t=S.tareas.find(t=>t.id===ds.id);if(!t||!confirm('¿Eliminar esta tarea? No se puede deshacer.'))return;S.tareas=S.tareas.filter(x=>x!==t);BD.quita(t.id).catch(()=>{});guardar();ir(`alumno/${t.alumnoId}/tareas`)},
  /* editor */
  ePal(ds){const c=E.c,i=c.palabras.findIndex(w=>w.p===ds.p);if(i>=0)c.palabras.splice(i,1);else{if(c.palabras.length>=16)return aviso('Máximo 16 palabras por clase.');const w=buscaPal(A(c.alumnoId).idioma,ds.p);if(w)c.palabras.push(w)}pintar()},
  eLinea(ds){const xs=E.c[ds.k==='frases'?'frases':'preguntas'],i=xs.indexOf(ds.v);if(i>=0)xs.splice(i,1);else{if(xs.length>=8)return aviso('Máximo 8 por clase.');xs.push(ds.v)}pintar()},
  eRep(ds){const c=E.c,i=c.repaso.findIndex(w=>w.p===ds.p);if(i>=0)c.repaso.splice(i,1);else{const w=E.rep0.find(w=>w.p===ds.p);if(w)c.repaso.push({...w})}pintar()},
  eAct(ds){const s=E.c.sin,i=s.indexOf(ds.k);if(i>=0)s.splice(i,1);else s.push(ds.k);pintar()},
  eAbre(ds){E.ab[ds.k]=!E.ab[ds.k];pintar()},
  eRegla(ds){const c=E.c,a=A(c.alumnoId),u=uni(a.idioma,ds.u);if(!u)return;c.regla=u.gram;ponRegla(c,a,u);E.ab.reglas=false;pintar();aviso('Explicación cambiada.')},
  eGuardar(){const c=E.c;c.titulo=c.titulo.trim();if(!c.titulo){aviso('Ponle un título a la clase.');const i=$('[data-e=titulo]');i&&i.focus();return}
    const d=C(E.id);Object.assign(d,c,{objetivo:c.objetivo.trim(),regla:c.regla.trim(),dur:+c.dur||50,nota:c.nota.trim()});if(d.estado==='vacia')d.estado='plan';
    if(BORR&&BORR.id===d.id){if(d.reemplaza)S.clases=S.clases.filter(x=>x.id!==d.reemplaza);delete d.reemplaza;S.clases.push(d);BORR=null}E=null;guardar();ir('clase/'+d.id);aviso('Clase guardada.')},
  /* aula */
  abrir(ds){M.act=ds.k;M.d=iniciar(ds.k,C(M.id));if(ds.k==='charla'&&!C(M.id).preguntas.length)M.d.habla=2;pintar()},menu(){M.act=null;M.d=null;pintar()},
  profe(){M.profe=!M.profe;pintar();if(M.profe){const n=$('.notap');n&&n.scrollIntoView({block:'nearest'})}},
  terminar(){M.cierre=true;pintar()},seguir(){M.cierre=false;pintar()},
  salirAula(){if((M.dijo||Object.keys(M.est).length||M.i)&&!confirm('¿Salir sin guardar cómo fue la clase?'))return;ir('clase/'+M.id)},
  voltear(){M.d.ver=!M.d.ver;pintar()},
  pal(ds){const d=M.d,c=C(M.id);d.i+=+ds.n;d.ver=false;if(d.i>=c.palabras.length){d.i=c.palabras.length-1;d.habla=1}pintar()},
  rg(ds){const d=M.d,c=C(M.id),n=pasosRegla(c,A(c.alumnoId).idioma,TX.es).length;d.i+=+ds.n;if(d.i>=n){d.i=n-1;d.habla=1}pintar()},
  op(ds,el){const d=jd('drill'),q=d.quiz[d.i],o=q.ops[+ds.i];if(d.espera)return;
    if(!o.ok){el.classList.add('mal');el.disabled=true;q.fallo=true;return}
    el.classList.add('ok');d.espera=true;if(!q.fallo)d.ok=(d.ok||0)+1;anota(q,!q.fallo);const u=$('.preg u');if(u)u.textContent=o.t;
    setTimeout(()=>{if(jd('drill')!==d)return;d.espera=false;d.i++;if(d.i>=d.quiz.length){d.i=d.quiz.length-1;finJuego(d)}pintar()},750)},
  carta(ds,el){const d=M.d,i=+ds.i,x=d.cartas[i];if(x.h||d.bloq||d.arriba.includes(i))return;el.classList.add('arriba');d.arriba.push(i);if(d.arriba.length<2)return;
    const[p,q]=d.arriba,par=d.cartas[p].j===d.cartas[q].j;d.bloq=true;
    setTimeout(()=>{if(!M||M.d!==d)return;d.arriba=[];d.bloq=false;if(par){d.cartas[p].h=d.cartas[q].h=true;if(++d.hechas===d.n)d.habla=1;pintar()}else $$('.mc.arriba').forEach(b=>b.classList.remove('arriba'))},par?450:950)},
  pon(ds){const d=jd('ordena'),f=d.fr[d.i];if(f.bien||d.bloq)return;f.puesto.push(...f.pool.splice(+ds.i,1));if(f.pool.length){pintar();return}
    if(f.puesto.map(x=>x.t).join(' ')===f.ok.join(' ')){f.bien=true;anota({fr:1},!f.fallo);pintar();d.bloq=true;setTimeout(()=>{if(jd('ordena')!==d)return;d.bloq=false;if(++d.i>=d.fr.length){d.i=d.fr.length-1;finJuego(d)}pintar()},1000)}
    else{f.fallo=true;pintar();$('#linea').classList.add('mal');d.bloq=true;setTimeout(()=>{if(jd('ordena')!==d)return;d.bloq=false;f.pool=baraja(f.puesto);f.puesto=[];pintar()},700)}},
  quita(ds){const d=jd('ordena'),f=d.fr[d.i];if(f.bien||d.bloq)return;f.pool.push(...f.puesto.splice(+ds.i,1));pintar()},
  dijo(){M.dijo++;const c=C(M.id);if(M.ses){M.pg++;M.casi=false;pintar();return}
    const d=M.d;d.casi=false;if(M.act==='charla'&&!d.habla){if(++d.i>=c.preguntas.length){d.i=c.preguntas.length-1;d.habla=2}pintar()}else if(d.habla===1&&M.act!=='charla'){d.habla=2;pintar()}else estrella(M.act)},
  otra(){M.otra++;if(M.ses)M.casi=true;else M.d.casi=true;pintar()},
  conv(){M.conv[M.fk]=1;M.dijo++;pintar()},
  lam(ds){const n=M.i+ +ds.n;if(n<0||n>=fases(C(M.id)).length)return;M.i=n;M.casi=false;pintar();scrollTo(0,0);const au=$('.aula');au&&(au.scrollTop=0)},
  guiaSig:()=>guiaIr(G.i+1),guiaFin:()=>guiaFin(),guiaVolver(){guiaIr(0);ir('inicio')},guiaNuevo(){guiaFin();ir('nuevo-alumno')}};
const FORMS={
  alumno(d,fm){let a=A(fm.dataset.id);const nuevo=!a;if(nuevo){a={id:id8(),color:COLORES[S.alumnos.length%COLORES.length],errores:[]};S.alumnos.push(a)}
    Object.assign(a,{nombre:d.nombre.trim(),idioma:d.idioma==='en'?'en':'es',edad:+d.edad||'',nivel:NIV.includes(d.nivel)?d.nivel:'A1.1',dur:+d.dur||50,intereses:d.intereses.trim(),materna:d.materna.trim(),contacto:d.contacto.trim(),notas:d.notas.trim()});guardar();ir('alumno/'+a.id+(nuevo?'':'/datos'));aviso(nuevo?`${a.nombre.split(' ')[0]} ya está en tu lista.`:'Cambios guardados.')},
  eMas(d,fm){const c=E.c,v=d.v.trim(),k=fm.dataset.k;if(!v)return;
    if(k==='pal'){for(const w of leerPalabras(v)){if(c.palabras.length>=16){aviso('Máximo 16 palabras por clase.');break}if(!c.palabras.some(x=>x.p===w.p))c.palabras.push(w)}}
    else{const xs=k==='fra'?c.frases:c.preguntas;if(xs.length>=8)return aviso('Máximo 8 por clase.');if(!xs.includes(v))xs.push(v.slice(0,300))}
    pintar();const i=$(`form[data-k="${k}"] input`);i&&i.focus({preventScroll:true})},
  tarea(d,fm){S.tareas.push({id:id8(),alumnoId:fm.dataset.id,claseId:'',titulo:d.titulo.trim(),para:d.para,hecha:false});guardar();pintar();aviso('Tarea agregada.')},
  pegar(d){const t=recibir(d.cod);if(t==='mal')return aviso('Ese texto no es una respuesta de Tiza.');if(t==='otra')return aviso('Esa respuesta es de una tarea que no está en este dispositivo.');ir('tarea/'+t.id);aviso('Respuestas recibidas. Su perfil ya se actualizó.')},
  marcar(d,fm,fd){const t=S.tareas.find(t=>t.id===fm.dataset.id),c=t.claseId&&C0(t.claseId),ws=c?c.palabras.map(w=>w.p):[],mal=fd.getAll('mal').filter(w=>ws.includes(w)),n=['bien','regular','mal'].includes(d.nota)?d.nota:'regular';
    t.res={...resVacio(),arch:(t.res&&t.res.arch)||'',nota:n,mal:n==='mal'&&!mal.length?ws:mal,ok:n==='bien'||(n==='regular'&&mal.length)?ws.filter(w=>!mal.includes(w)):[]};t.hecha=true;guardar();pintar();scrollTo(0,0);aviso('Guardado. Su perfil ya se actualizó.')},
  profe(d){S.profe=d.profe.trim();guardar();pintar();aviso('Guardado.')},
  duplicar(d,fm){const o=C0(fm.dataset.id),a=A(d.al),n=JSON.parse(JSON.stringify(o));Object.assign(n,{id:id8(),alumnoId:a.id,estado:'plan',fecha:hoy(),formato:esPeque(a)?'peque':'sesion',repaso:[]});delete n.res;BORR=n;ir('editar/'+n.id);aviso(`Copia para ${a.nombre.split(' ')[0]}. Revísala y guarda.`)},
  errHoy(d){const e=d.e.trim();if(e)M.errHoy.push(e);pintar()},
  cierre(d,fm,fd){const c=C0(fm.dataset.id),a=A(c.alumnoId);a.errores=a.errores||[];
    for(const t of[...d.errores.split(',').map(x=>x.trim()).filter(Boolean),...fd.getAll('rep')]){const e=a.errores.find(e=>norm(e.t)===norm(t));if(e){e.n++;e.ok=false}else a.errores.push({t,n:1,ok:false})}
    const q=cuentaClase();c.estado='dada';c.res={logro:d.logro,estrellas:M.ses?M.max:Object.keys(M.est).length,dijo:M.dijo,otra:M.otra,min:Math.max(1,Math.round((Date.now()-M.ini)/6e4)),texto:M.texto.trim(),nota:d.nota.trim(),palOk:q.ok,palMal:q.mal,fr:[...M.fr]};
    if(d.conTarea&&d.tarea.trim())S.tareas.push({id:id8(),alumnoId:a.id,claseId:c.id,titulo:d.tarea.trim(),para:d.para||masDias(hoy(),7),hecha:false});
    if(d.prox)S.clases.push(vacia(a,d.prox,c.hora));
    clearInterval(M.tic);M=null;guardar();ir('clase/'+c.id);aviso('Clase cerrada. Ya puedes copiar el resumen.')}};
const CAMBIO={chk(el){M.chk[el.dataset.k]=el.checked},subeTarea(el){const f=el.files[0],t=S.tareas.find(t=>t.id===el.dataset.id);if(!f||!t)return;if(f.size>20*1048576)return aviso('El archivo pesa más de 20 MB. Prueba con una foto más liviana.');
    BD.pon(t.id,{blob:f,nombre:f.name,tipo:f.type}).then(()=>{t.res={...resVacio(),...(t.res||{}),arch:f.name.slice(0,120)};t.hecha=true;guardar();pintar();aviso('Archivo guardado. Marca cómo le fue y listo.')},()=>aviso('Este navegador no dejó guardar el archivo.'))},
  eFormato(el){E.c.formato=el.value==='sesion'?'sesion':'peque';E.c.sin=[];pintar()},
  subir(el){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const x=sanear(JSON.parse(r.result));if(!x)throw 0;
    if(S.alumnos.length&&!confirm(`La copia tiene ${x.alumnos.length} estudiantes y ${x.clases.length} clases. ¿Reemplazar lo que hay ahora en este dispositivo?`))return;S=x;S.copia=Date.now();guardar();ir('inicio');aviso('Copia recuperada.')}catch(e){aviso('Ese archivo no es una copia de Tiza.')}};r.readAsText(f)}};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=ACC[el.dataset.a];if(f){if(el.tagName==='A')e.preventDefault();f(el.dataset,el,e)}});
document.addEventListener('submit',e=>{const fm=e.target.closest('form[data-f]');if(!fm)return;e.preventDefault();const fd=new FormData(fm);FORMS[fm.dataset.f](Object.fromEntries(fd),fm,fd)});
document.addEventListener('change',e=>{const el=e.target;if(el.matches('.gran input,.chips input'))$$('input',el.closest('fieldset')).forEach(i=>i.closest('label').classList.toggle('on',i.checked));const k=el.dataset.c;if(k&&CAMBIO[k])CAMBIO[k](el)});
document.addEventListener('input',e=>{const el=e.target,d=el.dataset;if(d.i==='texto'&&M)M.texto=el.value;if(T&&d.i==='tx')T.tx[+d.n]=el.value;if(T&&d.i==='txl')T.libre=el.value;
  if(d.i==='busca'){BUSCA=el.value;$('#unis').innerHTML=listaUnis(A(d.al),d.x,+d.nv);$('#porNivel').hidden=!!consulta().length}
  if(d.e&&E){if((d.e==='fecha'||d.e==='hora')&&!el.value)return;E.c[d.e]=d.e==='dur'?+el.value:el.value;if(['regla','idea','tabla','comp','trampas'].includes(d.e)){const c=E.c;$('#exprev').innerHTML=explHTML(c,A(c.alumnoId).idioma)||'<p class="sub">Escribe arriba y aquí ves cómo queda.</p>'}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&G.i>=0)guiaFin();if(M&&M.ses&&!M.cierre&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){if(e.key==='ArrowRight')ACC.lam({n:1});if(e.key==='ArrowLeft')ACC.lam({n:-1})}});

/* ---------- tutorial: señala, la persona lo hace, y avanza solo ---------- */
const G={i:-1,visto:null,html:''};
const enDar=r=>r.startsWith('dar/');
const PASOS=[
  {t:'Te enseñamos en tres minutos',x:'Aquí ves tus clases de hoy, tus estudiantes y las tareas pendientes. Vamos a preparar una clase con un estudiante de ejemplo.',en:r=>r==='inicio'},
  {t:'Entra al estudiante',x:'Todo lo suyo vive en su espacio: clases, tareas y progreso.',ver:'alumno',toca:'Toca a Mateo',en:r=>r==='inicio',hasta:r=>r.startsWith('alumno/')},
  {t:'Crea su clase',x:'Un botón y eliges qué toca.',ver:'crear',toca:'Toca «Nueva clase»',en:r=>r.startsWith('alumno/'),hasta:r=>r.startsWith('nueva/')},
  {t:'Elige la unidad',x:'Siguen el orden normal de un curso y te marcamos la que le toca. Arriba puedes buscar cualquier tema, regla o palabra.',ver:'sigue',toca:'Toca la unidad marcada',en:r=>r.startsWith('nueva/'),hasta:r=>r.startsWith('editar/')},
  {t:'Hay dos formatos',x:'<b>Juegos:</b> un menú de juegos con estrellas, ideal hasta 13 años. <b>Sesión:</b> paso a paso con reloj y escritura, desde 14. Tiza elige por la edad y tú lo cambias aquí. Los dos traen explicación, práctica y conversación.',ver:'formato',en:r=>r.startsWith('editar/')},
  {t:'Todo con botones',x:'Las palabras, la explicación, las frases y las preguntas ya vienen elegidas para su nivel. Toca para quitar o poner. Si quieres algo tuyo, lo escribes.',ver:'contenido',en:r=>r.startsWith('editar/')},
  {t:'Guárdala',x:'Así queda lista para el día de la clase.',ver:'guardar',toca:'Toca «Guardar clase»',en:r=>r.startsWith('editar/'),hasta:r=>r.startsWith('clase/')},
  {t:'Dar la clase',x:'Se abre en pantalla completa, lista para compartir pantalla o usar desde el teléfono.',ver:'dar',toca:'Toca «Dar la clase»',en:r=>r.startsWith('clase/'),hasta:enDar},
  {t:'Tu estudiante elige',x:'Los juegos salen de tus palabras y frases. Hay explicación, práctica y conversación, y al final un diploma.',ver:'menu',en:enDar},
  {t:'Primero, la explicación',x:'«La regla» explica el tema con dibujos, una tabla y la comparación con su idioma.',ver:'jregla',toca:'Toca «La regla»',en:enDar,hasta:()=>!!(M&&M.act==='regla')},
  {t:'Paso a paso',x:'Mira los ejemplos, lee la regla y compara. Avanza hasta el final.',ver:'avanza',toca:'Toca «Siguiente» hasta terminar',en:enDar,hasta:()=>!!(M&&(M.est.regla||(M.d&&M.d.habla)))},
  {t:'Ahora se conversa',x:'Después de cada actividad hay un momento para hablar: primero habla de sí mismo y después te pregunta a ti. La estrella se gana aquí.',ver:'dijo',toca:'Toca «Lo dijo ✓» dos veces',en:enDar,hasta:()=>!!(M&&M.est.regla)},
  {t:'Modo profe',x:'Actívalo y aparecen notas amarillas con qué decir y qué hacer si se traba.',ver:'profe',en:enDar},
  {t:'Al terminar',x:'Aquí cierras la clase.',ver:'terminar',toca:'Toca «Terminar»',en:enDar,hasta:()=>!!(M&&M.cierre)},
  {t:'¿Cómo le fue?',x:'Tiza anota sola qué acertó y qué falló en los juegos. Tú solo confirmas si lo logró. La tarea y la próxima clase se crean solas.',ver:'cierre',toca:'Toca «Guardar y cerrar la clase»',en:enDar,hasta:r=>r.startsWith('clase/')},
  {t:'Resumen para la familia',x:'Un PDF con dibujos, listo para descargar y enviar, en español o en inglés. Se arma solo.',ver:'informe',en:r=>r.startsWith('clase/')},
  {t:'La tarea se corrige sola',x:'Se la envías por enlace, la hace en su teléfono y te devuelve las respuestas. Si la hizo en papel, subes el PDF o la foto y marcas cómo le fue con dos toques.',ver:'tarea',en:r=>r.startsWith('clase/')},
  {t:'Su perfil se llena solo',x:'En «Progreso» ves qué palabras domina y cuáles necesita repasar. Sale de las clases y las tareas, y lo que falla vuelve solo en el repaso de su próxima clase.',en:()=>true},
  {t:'Guarda una copia',x:'Todo vive en este dispositivo, sin cuentas. Descarga una copia de vez en cuando por si cambias de teléfono.',ver:'copia',en:()=>true},
  {t:'Eso es todo',x:'Agrega a tu primer estudiante. Para ver el formato Sesión, abre la clase de Sara (ejemplo). Los de ejemplo se quitan en «Copia de seguridad».',en:()=>true,fin:1}];
function ponerEjemplo(){if(S.alumnos.some(a=>a.ej))return;const a={id:'ej'+id8(),ej:true,nombre:'Mateo (ejemplo)',idioma:'es',edad:8,nivel:'A1.1',dur:50,intereses:'dinosaurios, fútbol',materna:'inglés',contacto:'',notas:'',color:'#0f766e',errores:[{t:'yo llamo Mateo',n:2,ok:false}]},
    b={id:'ej'+id8(),ej:true,nombre:'Sara (ejemplo)',idioma:'en',edad:16,nivel:'A1.2',dur:50,intereses:'música, viajes',materna:'español',contacto:'',notas:'',color:'#8b3a8f',errores:[]};
  S.alumnos.unshift(a,b);const c=llenar(vacia(a,masDias(hoy(),-7),'16:00'),a,uni('es','hola'));c.estado='dada';c.res={logro:'si',estrellas:5,dijo:8,otra:2,min:48,texto:'',nota:'',palOk:c.palabras.slice(0,4).map(w=>w.p),palMal:c.palabras.slice(4).map(w=>w.p),fr:[3,4]};S.clases.push(c);
  S.tareas.push({id:id8(),alumnoId:a.id,claseId:c.id,titulo:'Tarea: '+c.titulo,para:hoy(),hecha:false});S.clases.push(llenar(vacia(b,hoy(),'18:00'),b,sigue(b)));guardar()}
function guiaEmpezar(){ponerEjemplo();if(M){clearInterval(M.tic);M=null}G.i=0;G.visto=null;G.html='';ir('inicio')}
function guiaIr(n){G.i=n;G.visto=G.aj=null;guiaTick()}
function guiaFin(){G.i=-1;$('#foco').hidden=$('#velo').hidden=$('#tuto').hidden=true}
function guiaTick(){if(G.i<0)return;const p=PASOS[G.i],r=rutaTxt();if(p.hasta&&p.hasta(r))return guiaIr(G.i+1);
  const fuera=!p.en(r),e=!fuera&&p.ver?$$(`[data-g="${p.ver}"]`).find(x=>x.getClientRects().length)||null:null,foco=$('#foco'),tu=$('#tuto');
  if(e&&e!==G.visto){G.visto=e;const b=e.getBoundingClientRect();if(b.top<70||b.bottom>innerHeight-90)e.scrollIntoView({block:b.height>innerHeight*.5?'start':'center'})}
  const q=e&&e.getBoundingClientRect();foco.hidden=!q;$('#velo').hidden=!!q||!!p.toca;if(q)Object.assign(foco.style,{left:q.left-6+'px',top:q.top-6+'px',width:q.width+12+'px',height:q.height+12+'px'});
  const html=fuera?`<h3>Saliste del camino</h3><p>Mira con calma. Cuando quieras, empezamos de nuevo.</p><div class="f sep"><button class="t" data-a="guiaFin">Terminar</button><button class="p" data-a="guiaVolver">Empezar de nuevo</button></div>`
    :`<div class="av"><i style="width:${(G.i+1)/PASOS.length*100}%"></i></div><h3>${p.t}</h3><p>${p.x}</p>${p.toca?`<p class="toca">${p.toca}</p>`:''}<div class="f sep">${p.fin?'<button class="p" data-a="guiaNuevo">Agregar estudiante</button>':`<small>${G.i+1} de ${PASOS.length}</small>`}<span class="f"><button class="t" data-a="guiaFin">${p.fin?'Seguir mirando':'Salir'}</button>${!p.toca&&!p.fin?'<button class="p" data-a="guiaSig">Siguiente</button>':''}</span></div>`;
  if(html!==G.html){tu.innerHTML=html;G.html=html}tu.hidden=false;
  const W=tu.offsetWidth,H=tu.offsetHeight,m=14,lim=(n,a,b)=>Math.max(a,Math.min(b,n)),iw=innerWidth,ih=innerHeight;
  const s=!q?{l:(iw-W)/2,t:p.toca?ih-H-m:(ih-H)/2}:q.right+W+2*m<iw?{l:q.right+m,t:lim(q.top,m,ih-H-m)}:q.bottom+H+2*m<ih?{l:lim(q.left,12,iw-W-12),t:q.bottom+m}:q.top-H-m>0?{l:lim(q.left,12,iw-W-12),t:q.top-H-m}:q.left-W-m>0?{l:q.left-W-m,t:lim(q.top,m,ih-H-m)}:(G.aj!==e&&(G.aj=e,scrollBy(0,q.top-64)),{l:(iw-W)/2,t:ih-H-m}); // no cabe a ningún lado: sube lo señalado y deja el aviso abajo
  tu.style.left=s.l+'px';tu.style.top=s.t+'px'}
setInterval(guiaTick,150);
pintar();
