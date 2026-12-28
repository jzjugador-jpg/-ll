/* ---------- acciones ---------- */
const bajaTexto=(t,nom,tipo)=>bajarArchivo(new File([t],nom,{type:tipo}));
const ACC={...AULA,...HIST,...TAREA,...CALEND,
  guia:()=>guiaEmpezar(),ejemplo:()=>guiaEmpezar(),imprimir:()=>print(),
  idi(ds){const eraNuevo=!S.cfg.idi;S.cfg.idi=ds.v;guardar();pintar();if(!eraNuevo)aviso(`Listo: enseñas ${ds.v==='ambos'?'los dos idiomas':IDIOMA[ds.v]}.`)},
  gusto(ds,el){const i=$('input[name=intereses]',el.closest('form')),xs=i.value.split(',').map(x=>x.trim()).filter(Boolean);if(!xs.includes(ds.v))xs.push(ds.v);i.value=xs.join(', ')},
  entrego(ds){const t=S.tareas.find(t=>t.id===ds.id);t.hecha=!t.hecha;guardar();pintar();if(t.hecha)aviso('Tarea entregada.')},
  superado(ds){A(ds.id).errores[+ds.i].ok=true;guardar();pintar()},
  borrarAlumno(ds){const a=A(ds.id);if(!confirm(`¿Eliminar a ${a.nombre} con todas sus clases y tareas? No se puede deshacer.`))return;S.tareas.filter(t=>t.alumnoId===ds.id).forEach(t=>BD.quita(t.id).catch(()=>{}));S.alumnos=S.alumnos.filter(x=>x.id!==ds.id);S.clases=S.clases.filter(x=>x.alumnoId!==ds.id);S.tareas=S.tareas.filter(x=>x.alumnoId!==ds.id);guardar();ir('inicio')},
  unidad(ds){const a=A(ds.al),u=ds.u?uni(a.idioma,ds.u):null,ph=C0(ds.x),ult=clasesDe(a.id).pop();
    BORR=ph&&ph.estado==='vacia'?Object.assign(llenar({...vacia(a,ph.fecha,ph.hora),dur:ph.dur,...(ph.gid?{gid:ph.gid}:{})},a,u),{reemplaza:ph.id}):llenar(vacia(a,/^\d{4}-\d\d-\d\d$/.test(ds.x)?ds.x:hoy(),ult&&ult.hora),a,u);ir('editar/'+BORR.id)},
  borrarClase(ds){if(!confirm('¿Eliminar esta clase? No se puede deshacer.'))return;const c=C0(ds.id);S.clases=S.clases.filter(x=>x.id!==ds.id);S.tareas.filter(t=>t.claseId===ds.id).forEach(t=>BD.quita(t.id).catch(()=>{}));S.tareas=S.tareas.filter(t=>t.claseId!==ds.id);guardar();ir('alumno/'+c.alumnoId)},
  usaNueva(ds){const c=C0(ds.id);c.ex=c.unidad;guardar();pintar();aviso('Listo. Ahora usa la explicación nueva.')},
  idiomaInf(ds){idiomaInf=ds.v;pintar()},copiaInf(ds){const c=C0(ds.id),a=A(c.alumnoId);copiar(informe(c,a,idiInf(a)))},copiaHoja(ds){const c=C0(ds.id);copiar(textoHoja(c,A(c.alumnoId)))},
  bajar(){S.copia=Date.now();bajaTexto(JSON.stringify(S),`tiza-copia-${hoy()}.json`,'application/json');guardar();pintar();aviso('Copia descargada. Guárdala en un lugar seguro.')},
  quitarEj(){const ids=S.alumnos.filter(a=>a.ej).map(a=>a.id);S.alumnos=S.alumnos.filter(a=>!a.ej);S.clases=S.clases.filter(c=>!ids.includes(c.alumnoId));S.tareas=S.tareas.filter(t=>!ids.includes(t.alumnoId));guardar();pintar();aviso('Quitamos los estudiantes de ejemplo.')},
  borrarTodo(){if(!confirm('¿Borrar todos tus estudiantes, clases y tareas de este dispositivo? No se puede deshacer.'))return;S=NUEVO();guardar();ir('inicio')},
  pdfInf(ds){const c=C0(ds.id);bajarArchivo(archivoInforme(c,A(c.alumnoId)));aviso('PDF descargado. Búscalo en tus descargas.')},pdfEnviar(ds){const c=C0(ds.id);enviaPdf(archivoInforme(c,A(c.alumnoId)))},
  pdfProg(ds){bajarArchivo(archivoProgreso(A(ds.id)));aviso('PDF descargado. Búscalo en tus descargas.')},pdfProgEnv(ds){enviaPdf(archivoProgreso(A(ds.id)))},
  verArch(ds){const w=window.open('','_blank');BD.dame(ds.id).then(x=>{if(!x){w&&w.close();return aviso('Ese archivo no está en este dispositivo.')}const u=URL.createObjectURL(x.blob);if(w)w.location=u;else{const a=document.createElement('a');a.href=u;a.download=x.nombre||'tarea';document.body.append(a);a.click();a.remove()}},()=>{w&&w.close();aviso('No se pudo abrir el archivo.')})},
  quitaArch(ds){const t=S.tareas.find(t=>t.id===ds.id);BD.quita(ds.id).catch(()=>{});if(t.res)t.res.arch='';guardar();pintar()},
  borrarTarea(ds){const t=S.tareas.find(t=>t.id===ds.id);if(!t||!confirm('¿Eliminar esta tarea? No se puede deshacer.'))return;S.tareas=S.tareas.filter(x=>x!==t);BD.quita(t.id).catch(()=>{});guardar();ir(`alumno/${t.alumnoId}/tareas`)},
  /* editor */
  ePal(ds){const c=E.c,i=c.palabras.findIndex(w=>w.p===ds.p);if(i>=0)c.palabras.splice(i,1);else{if(c.palabras.length>=16)return aviso('Máximo 16 palabras por clase.');const w=buscaPal(A(c.alumnoId).idioma,ds.p);if(w)c.palabras.push(w)}pintar()},
  eLinea(ds){const xs=E.c[ds.k==='frases'?'frases':'preguntas'],i=xs.indexOf(ds.v);if(i>=0)xs.splice(i,1);else{if(xs.length>=8)return aviso('Máximo 8 por clase.');xs.push(ds.v)}pintar()},
  eRep(ds){const c=E.c,i=c.repaso.findIndex(w=>w.p===ds.p);if(i>=0)c.repaso.splice(i,1);else{const w=E.rep0.find(w=>w.p===ds.p);if(w)c.repaso.push({...w})}pintar()},
  eAct(ds){const s=E.c.sin,i=s.indexOf(ds.k);if(i>=0)s.splice(i,1);else s.push(ds.k);pintar()},
  eAbre(ds){E.ab[ds.k]=!E.ab[ds.k];pintar()},
  eRegla(ds){const c=E.c,u=uni(A(c.alumnoId).idioma,ds.u);if(!u)return;c.ex=u.id;E.ab.reglas=E.ab.exp=false;pintar();aviso('Gramática cambiada.')},
  /* «A mi manera»: parte de la explicación que había, para no empezar en blanco. */
  eEscribe(){const c=E.c,l=A(c.alumnoId).idioma;if(E.ab.exp){E.ab.exp=false;return pintar()}
    if(c.ex){const e=expDe(c,l);Object.assign(c,{regla:limpia(e.r?`${e.gram}. ${e.r[1]}`:e.gram).slice(0,400),idea:e.f?e.f[3].slice(0,600):'',tabla:e.tabla.map(r=>r.join(' = ')).join('\n').slice(0,600),trampas:e.o.map(o=>`${o[0]} → ${o[1]}${o[2]?' | '+limpia(o[2]):''}`).join('\n').slice(0,600),comp:e.comp?e.comp.join(' = '):'',ex:''})}
    E.ab.exp=true;E.ab.reglas=false;pintar()},
  eEsc(ds){E.h.i=+ds.n;pintar()},eEscMas(){const h=E.h,u=h.esc[h.esc.length-1];h.esc.push({...u,q:[...u.q],s:'',t:'',u:''});h.i=h.esc.length-1;E.c.hist=h.esc;pintar();const t=$('[data-h=t]');t&&t.focus()},
  eEscQuita(){const h=E.h;h.esc.splice(h.i,1);h.i=Math.max(0,h.i-1);E.c.hist=h.esc;pintar()},eHist0(){E.c.hist=[];E.h=null;pintar()},
  eGuardar(){const c=E.c;c.titulo=c.titulo.trim();if(!c.titulo){E.ab.dat=1;pintar();aviso('Ponle un título a la clase.');const i=$('[data-e=titulo]');i&&i.focus();return}
    const d=C(E.id);Object.assign(d,c,{objetivo:c.objetivo.trim(),regla:c.regla.trim(),dur:+c.dur||50,nota:c.nota.trim(),hist:limpiaHist(c.hist).filter(e=>e.t.trim())});if(d.estado==='vacia')d.estado='plan';
    if(BORR&&BORR.id===d.id){if(d.reemplaza)S.clases=S.clases.filter(x=>x.id!==d.reemplaza);delete d.reemplaza;S.clases.push(d);BORR=null}E=null;guardar();ir('clase/'+d.id);aviso('Clase guardada.')},
  guiaSig(){const p=PASOS[G.i];if(p.va){G.i++;G.visto=null;return ir(p.va())}guiaIr(G.i+1)},guiaFin:()=>guiaFin(),guiaVolver(){ir(G.ruta||'inicio')},guiaNuevo(){guiaFin();ir('nuevo-alumno')}};
const FORMS={
  alumno(d,fm){let a=A(fm.dataset.id);const nuevo=!a;if(nuevo){a={id:id8(),color:COLORES[S.alumnos.length%COLORES.length],errores:[]};S.alumnos.push(a)}
    const idi=['es','en'].includes(d.idioma)?d.idioma:a.idioma||(S.cfg.idi==='en'?'en':'es'),cambia=!nuevo&&a.idioma!==idi&&clasesDe(a.id).some(c=>c.estado!=='vacia');Object.assign(a,{nombre:d.nombre.trim(),idioma:idi,edad:+d.edad||'',nivel:NIV.includes(d.nivel)?d.nivel:'A1.1',dur:+d.dur||50,intereses:d.intereses.trim(),materna:d.materna.trim(),contacto:d.contacto.trim(),notas:d.notas.trim()});guardar();ir('alumno/'+a.id+(nuevo?'':'/datos'));aviso(nuevo?`${primer(a)} ya está en tu lista.`:cambia?`Guardado. Sus clases nuevas saldrán en ${IDIOMA[idi]}; las que ya tenía no cambian.`:'Cambios guardados.')},
  eMas(d,fm){const c=E.c,v=d.v.trim(),k=fm.dataset.k;if(!v)return;
    if(k==='pal'){for(const w of leerPalabras(v)){if(c.palabras.length>=16){aviso('Máximo 16 palabras por clase.');break}if(!c.palabras.some(x=>x.p===w.p))c.palabras.push(w)}}
    else{const xs=k==='fra'?c.frases:c.preguntas;if(xs.length>=8)return aviso('Máximo 8 por clase.');if(!xs.includes(v))xs.push(v.slice(0,300))}
    pintar();const i=$(`form[data-k="${k}"] input`);i&&i.focus({preventScroll:true})},
  tarea(d,fm){S.tareas.push({id:id8(),alumnoId:fm.dataset.id,claseId:'',titulo:d.titulo.trim(),para:d.para,hecha:false});guardar();pintar();aviso('Tarea agregada.')},
  pegar(d){const t=recibir(d.cod);if(t==='mal')return aviso('Ese texto no es una respuesta de Tiza.');if(t==='otra')return aviso('Esa respuesta es de una tarea que no está en este dispositivo.');ir('tarea/'+t.id);scrollTo(0,0);aviso('Respuestas recibidas. Su progreso ya se actualizó.')},
  marcar(d,fm,fd){const t=S.tareas.find(t=>t.id===fm.dataset.id),c=t.claseId&&C0(t.claseId),ws=c?c.palabras.map(w=>w.p):[],mal=fd.getAll('mal').filter(w=>ws.includes(w)),n=['bien','regular','mal'].includes(d.nota)?d.nota:'regular';
    t.res={...resVacio(),arch:(t.res&&t.res.arch)||'',nota:n,mal:n==='mal'&&!mal.length?ws:mal,ok:n==='bien'||(n==='regular'&&mal.length)?ws.filter(w=>!mal.includes(w)):[]};t.hecha=true;guardar();pintar();scrollTo(0,0);aviso('Guardado. Su progreso ya se actualizó.')},
  profe(d){S.profe=d.profe.trim();S.cfg.dur=+d.dur||50;guardar();pintar();aviso('Guardado.')},gid(d){S.cfg.gid=d.gid.trim();guardar();pintar();aviso(S.cfg.gid?'Guardado. Ya puedes tocar «Conectar con Google».':'Guardado.')},
  msj(d,fm){A(fm.dataset.id).msj=d.msj.trim();guardar();pintar();aviso('Tu mensaje ya está en el informe.')},
  duplicar(d,fm){const o=C0(fm.dataset.id),a=A(d.al),n=JSON.parse(JSON.stringify(o));Object.assign(n,{id:id8(),alumnoId:a.id,estado:'plan',fecha:hoy(),formato:esPeque(a)?'peque':'sesion',repaso:[]});delete n.res;delete n.gid;BORR=n;ir('editar/'+n.id);aviso(`Copia para ${primer(a)}. Revísala y guarda.`)},
  errHoy(d){const e=d.e.trim();if(e)M.errHoy.push(e);pintar()},
  tTrad(d){const t=T.d,ok=limpia(t.xs[t.i].f),pl=s=>llano(s).replace(/\s+/g,' ').trim();t.txt=d.v.trim();t.r=pl(t.txt)===pl(ok)?'si':'no';anota({h:'gra',fr:1},t.r==='si'&&!t.ay);pintar()},
  cierre(d,fm,fd){const c=C0(fm.dataset.id),a=A(c.alumnoId);a.errores=a.errores||[];
    for(const t of[...d.errores.split(',').map(x=>x.trim()).filter(Boolean),...fd.getAll('rep')]){const e=a.errores.find(e=>norm(e.t)===norm(t));if(e){e.n++;e.ok=false}else a.errores.push({t,n:1,ok:false})}
    const q=cuentaClase();c.estado='dada';c.res={logro:d.logro,estrellas:Object.keys(M.est).length,dijo:M.dijo,otra:M.otra,min:Math.max(1,Math.round((Date.now()-M.ini)/6e4)),texto:M.texto.trim(),nota:d.nota.trim(),palOk:q.ok,palMal:q.mal,fr:[...M.fr],hab:JSON.parse(JSON.stringify(M.hab))};
    if(d.conTarea)S.tareas.push({id:id8(),alumnoId:a.id,claseId:c.id,titulo:'Tarea: '+c.titulo,para:d.para||masDias(hoy(),7),hecha:false});
    if(d.prox)S.clases.push(vacia(a,d.prox,c.hora));
    clearInterval(M.tic);M=null;guardar();ir('clase/'+c.id);aviso('Clase guardada. Mira el resumen para la familia.')}};
const CAMBIO={chk(el){M.chk[el.dataset.k]=el.checked},tVoz(el){T.voz[+el.dataset.n]=el.checked?1:0},calSube(el){const f=el.files[0];if(f)calSube(f)},calAl(el){CAL.gr[+el.dataset.n].al=el.value;pintar()},
  subeTarea(el){const f=el.files[0],t=S.tareas.find(t=>t.id===el.dataset.id);if(!f||!t)return;if(f.size>20*1048576)return aviso('El archivo pesa más de 20 MB. Prueba con una foto más liviana.');
    BD.pon(t.id,{blob:f,nombre:f.name,tipo:f.type}).then(()=>{t.res={...resVacio(),...(t.res||{}),arch:f.name.slice(0,120)};t.hecha=true;guardar();pintar();aviso('Archivo guardado. Marca cómo le fue y listo.')},()=>aviso('Este navegador no dejó guardar el archivo.'))},
  eFormato(el){E.c.formato=el.value==='sesion'?'sesion':'peque';E.c.sin=apagadas(E.c.formato,0,+E.c.dur);pintar()},
  subir(el){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const x=sanear(JSON.parse(r.result));if(!x)throw 0;
    if(S.alumnos.length&&!confirm(`La copia tiene ${x.alumnos.length} estudiantes y ${x.clases.length} clases. ¿Reemplazar lo que hay ahora en este dispositivo?`))return;S=x;S.copia=Date.now();guardar();ir('inicio');aviso('Copia recuperada.')}catch(e){aviso('Ese archivo no es una copia de Tiza.')}};r.readAsText(f)}};
const tiene=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const k=el.dataset.a;if(tiene(ACC,k)){if(el.tagName==='A')e.preventDefault();ACC[k](el.dataset,el,e)}});
document.addEventListener('submit',e=>{const fm=e.target.closest('form[data-f]');if(!fm)return;e.preventDefault();const fd=new FormData(fm);FORMS[fm.dataset.f](Object.fromEntries(fd),fm,fd)});
document.addEventListener('change',e=>{const el=e.target;if(el.matches('.gran input,.chips input'))$$('input',el.closest('fieldset')).forEach(i=>i.closest('label').classList.toggle('on',i.checked));const k=el.dataset.c;if(k&&tiene(CAMBIO,k))CAMBIO[k](el);
  if(el.dataset.e==='dur'&&E){const c=E.c,u=c.unidad&&uni(A(c.alumnoId).idioma,c.unidad);c.sin=apagadas(c.formato,u?enUnidad(A(c.alumnoId),u,c):0,+c.dur);pintar();aviso(`Acomodamos las actividades a ${c.dur} minutos.`)}});
document.addEventListener('input',e=>{const el=e.target,d=el.dataset;if(d.i==='texto'&&M)M.texto=el.value;if(T&&d.i==='tx'){T.tx[+d.n]=el.value;guardaT()}if(T&&d.i==='txl'){T.lib=el.value;guardaT()}
  if(d.i==='profe'){S.profe=el.value.trim().slice(0,60);guardar()}
  if(d.i==='busca'){BUSCA=el.value;$('#unis').innerHTML=listaUnis(A(d.al),d.x,+d.nv);$('#porNivel').hidden=!!consulta().length}
  if(d.h&&E&&E.h){E.h.esc[E.h.i][d.h]=el.value;E.c.hist=E.h.esc}
  if(d.e&&E){if((d.e==='fecha'||d.e==='hora')&&!el.value)return;E.c[d.e]=d.e==='dur'?+el.value:el.value;if(['regla','idea','tabla','comp','trampas'].includes(d.e)){const c=E.c;$('#exprev').innerHTML=explHTML(c,A(c.alumnoId).idioma)||'<p class="sub">Escribe abajo y aquí ves cómo queda.</p>'}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&G.i>=0)guiaFin()});

/* ---------- tutorial: señala, la persona lo hace y avanza solo ----------
   Nunca se corta: si la persona toca otra cosa, busca el paso que corresponde a esa pantalla; si no hay, espera en pausa. */
const G={i:-1,visto:null,html:'',ruta:''};
const enDar=r=>r.startsWith('dar/'), claseEs=(r,e)=>{const c=r.startsWith('clase/')&&C0(r.split('/')[1]);return!!c&&c.estado===e}, ejem=()=>S.alumnos.find(a=>a.ej), enProg=r=>/^alumno\/[^/]+\/progreso$/.test(r), enAl=r=>r.startsWith('alumno/')&&!enProg(r);
const PASOS=[
  {t:'Te enseñamos en tres minutos',x:'Vas a preparar una clase, darla y ver qué pasa después. Usamos un estudiante de ejemplo, así que toca sin miedo.',en:r=>r==='inicio'},
  {t:'Tres colores, siempre los mismos',x:'<b>Amarillo:</b> hay que prepararla. <b>Azul:</b> lista para dar. <b>Verde:</b> ya la diste.',ver:'leyenda',en:r=>r==='inicio'},
  {t:'Entra a tu estudiante',x:'Aquí están sus clases, sus tareas y su progreso.',ver:'alumno',toca:()=>`Toca a ${ejem()?esc(primer(ejem())):'tu estudiante'}`,en:r=>r==='inicio',hasta:enAl},
  {t:'Crea su clase',x:'Un botón y eliges qué toca.',ver:'crear',toca:'Toca «Nueva clase»',en:enAl,hasta:r=>r.startsWith('nueva/')},
  {t:'Elige el tema',x:'Cada tarjeta dice qué <b>gramática</b> y qué <b>vocabulario</b> trae. Te marcamos el que sigue en su nivel.',ver:'sigue',toca:'Toca el tema marcado',en:r=>r.startsWith('nueva/'),hasta:r=>r.startsWith('editar/')},
  {t:'Qué van a practicar',x:'Arriba ves siempre la gramática de hoy, las palabras y lo que va a poder hacer al terminar.',ver:'gramatica',en:r=>r.startsWith('editar/')},
  {t:'Los 50 minutos',x:'Toda clase tiene cuatro paradas: Calienta, Aprende, Practica y Habla. Quita o pon actividades y los minutos se acomodan solos.',ver:'plan',en:r=>r.startsWith('editar/')},
  {t:'Guárdala',x:'La clase ya viene completa. Si algún día quieres cambiar palabras, gramática o la historia, está aquí mismo.',ver:'guardar',toca:'Toca «Guardar clase»',en:r=>r.startsWith('editar/'),hasta:r=>r.startsWith('clase/')},
  {t:'Dar la clase',x:'Se abre en pantalla completa. Comparte tu pantalla o úsala desde el teléfono.',ver:'dar',toca:'Toca «Dar la clase»',en:r=>claseEs(r,'plan'),hasta:enDar},
  {t:'El camino de hoy',x:'Cuatro paradas, cuatro colores. Tu estudiante gana una estrella en cada actividad.',ver:'menu',en:r=>enDar(r)&&!!M&&!M.act&&!M.cierre},
  {t:'Ayuda en su idioma',x:'Con este botón muestras u ocultas la traducción. Apágalo cuando ya no la necesite.',ver:'ayudaIdi',en:r=>enDar(r)&&!!M&&!M.act&&!M.cierre},
  {t:'Un solo botón',x:'El botón grande te lleva siempre a lo que sigue. No tienes que pensar en el orden.',ver:'seguir',toca:'Toca el botón grande',en:r=>enDar(r)&&!!M&&!M.act&&!M.cierre,hasta:()=>!!(M&&M.act)},
  {t:'Juega y habla',x:'Prueba la actividad. Cuando tu estudiante diga algo en voz alta, toca «Lo dijo ✓». Después de cada juego hay un momento para hablar.',abajo:1,en:r=>enDar(r)&&!!M&&!!M.act&&!M.cierre},
  {t:'Si no sabes qué decir',x:'Toca «Profe» y aparece una nota con qué hacer y qué decir si se traba.',ver:'profe',en:r=>enDar(r)&&!!M&&!M.cierre},
  {t:'Al terminar',x:'Puedes cerrar la clase en cualquier momento.',ver:'terminar',toca:'Toca «Terminar»',en:r=>enDar(r)&&!!M&&!M.cierre,hasta:()=>!!(M&&M.cierre)},
  {t:'¿Cómo le fue?',x:'Tiza ya anotó qué acertó y qué falló. Tú solo confirmas. La tarea y la próxima clase se crean solas.',ver:'cierre',toca:'Toca «Guardar y cerrar la clase»',en:r=>enDar(r)&&!!M&&!!M.cierre,hasta:r=>claseEs(r,'dada')},
  {t:'Resumen para la familia',x:'Un PDF con dibujos que se arma solo, en español o en inglés.',ver:'informe',en:r=>claseEs(r,'dada')},
  {t:'Su tarea ya está hecha',x:'Son tres días cortos de ejercicios y sale explicada en su idioma.',ver:'tarea',toca:'Toca «Enviar tarea»',en:r=>claseEs(r,'dada'),hasta:r=>r.startsWith('tarea/')},
  {t:'Envíala',x:'Se la mandas por WhatsApp y la hace en su teléfono. Al terminar te devuelve sus respuestas, ya corregidas.',ver:'enlinea',en:r=>r.startsWith('tarea/'),va:()=>`alumno/${(ejem()||S.alumnos[0]||{}).id}/progreso`},
  {t:'Su progreso se llena solo',x:'Lo que hace en clase y en la tarea se suma aquí. Lo que falla vuelve en el repaso de su próxima clase.',ver:'perfil',en:enProg},
  {t:'El informe para los padres',x:'Una hoja bonita con su camino, sus habilidades y lo que sigue. La descargas o la envías cuando quieras.',ver:'pdfprog',en:enProg,va:()=>'agenda'},
  {t:'Google Calendar',x:'Desde aquí traes tus clases de Preply y las demás.',ver:'gcal',en:r=>r.startsWith('agenda'),va:()=>'ajustes'},
  {t:'Ajustes y copia',x:'Aquí cambias qué enseñas y descargas tu copia de seguridad. Todo vive en este dispositivo, así que hazla de vez en cuando.',ver:'copia',en:r=>r==='ajustes'},
  {t:'Eso es todo',x:'Agrega a tu primer estudiante. Los de ejemplo se quitan en Ajustes.',en:()=>true,libre:1,fin:1}];
/* Dos estudiantes de ejemplo, según lo que enseña: un niño o niña y un adolescente. Se ven los tres estados. */
function ponerEjemplo(){if(S.alumnos.some(a=>a.ej))return;const al=(nombre,idioma,edad,nivel,intereses,color,errores=[])=>({id:'ej'+id8(),ej:true,nombre:nombre+' (ejemplo)',idioma,edad,nivel,dur:50,intereses,materna:IDIOMA[otra(idioma)],contacto:'',notas:'',color,errores});
  const i=S.cfg.idi,a=i==='en'?al('Sofía','en',9,'A1.1','animales, dibujar','#0f766e',[{t:'I have 9 years',n:2,ok:false}]):al('Mateo','es',8,'A1.1','dinosaurios, fútbol','#0f766e',[{t:'yo llamo Mateo',n:2,ok:false}]),b=i==='es'?al('Emma','es',16,'A2.1','música, viajes','#8b3a8f'):al('Sara','en',16,'A1.2','música, viajes','#8b3a8f');
  S.alumnos.unshift(a,b);const u=PROG[a.idioma][0],dada=(d,res)=>{const c=llenar(vacia(a,masDias(hoy(),d),'16:00'),a,u);c.estado='dada';c.res={estrellas:9,otra:3,texto:'',nota:'',...res,palOk:c.palabras.slice(0,res.n).map(w=>w.p),palMal:c.palabras.slice(res.n).map(w=>w.p)};delete c.res.n;S.clases.push(c);return c};
  const c1=dada(-14,{logro:'casi',dijo:14,min:49,fr:[4,8],n:5,hab:{pal:[9,14],gra:[4,8],com:[3,5]}}),c2=dada(-7,{logro:'si',dijo:19,min:50,fr:[7,9],n:6,hab:{pal:[12,15],gra:[7,9],com:[5,6]}});
  S.tareas.push({id:id8(),alumnoId:a.id,claseId:c1.id,titulo:'Tarea: '+c1.titulo,para:masDias(hoy(),-7),hecha:true,res:{...resVacio(),modo:'enlace',f:masDias(hoy(),-8),ok:c1.palabras.slice(0,7).map(w=>w.p),mal:c1.palabras.slice(7).map(w=>w.p),fr:[9,13],hab:{pal:[7,8],gra:[9,13],com:[7,9]},textos:[],sem:0,dias:3}},{id:id8(),alumnoId:a.id,claseId:c2.id,titulo:'Tarea: '+c2.titulo,para:hoy(),hecha:false});
  S.clases.push(vacia(a,masDias(hoy(),7),'16:00'),llenar(vacia(b,hoy(),'18:00'),b,sigue(b)));guardar()}
function guiaEmpezar(){if(!S.cfg.idi)S.cfg.idi='ambos';ponerEjemplo();if(M){clearInterval(M.tic);M=null}G.i=0;G.visto=null;G.html='';G.ruta='inicio';guardar();ir('inicio')}
function guiaIr(n){G.i=n;G.visto=G.aj=null;guiaTick()}
function guiaFin(){G.i=-1;$('#foco').hidden=$('#velo').hidden=$('#tuto').hidden=true;$('#tuto').className=''}
/* El paso que corresponde a esta pantalla: primero hacia adelante, cerca; si no, hacia atrás. */
function guiaBusca(r){for(let j=G.i+1;j<PASOS.length&&j<=G.i+6;j++)if(!PASOS[j].libre&&PASOS[j].en(r))return j;for(let j=G.i-1;j>=0;j--)if(PASOS[j].en(r)&&!(PASOS[j].hasta&&PASOS[j].hasta(r))){while(j>0&&PASOS[j-1].en(r)&&PASOS[j].ver!=='sigue'&&!PASOS[j].toca)j--;return j}return-1}
function guiaTick(){if(G.i<0)return;let p=PASOS[G.i];const r=rutaTxt();if(p.hasta&&p.hasta(r))return guiaIr(G.i+1);
  const tu=$('#tuto'),foco=$('#foco');if(!p.en(r)){const j=guiaBusca(r);if(j>=0)return guiaIr(j);
    /* pausa: no estorba y se retoma con un toque */
    foco.hidden=$('#velo').hidden=true;const h='<span>Tutorial en pausa</span><button class="p" data-a="guiaVolver">Seguir</button><button class="t" data-a="guiaFin">Salir</button>';if(G.html!==h){tu.innerHTML=h;G.html=h}tu.className='pausa';tu.hidden=false;tu.style.left='';tu.style.top='';return}
  G.ruta=r;tu.className='';
  const e=p.ver?$$(`[data-g="${p.ver}"]`).find(x=>x.getClientRects().length)||null:null,toca=typeof p.toca==='function'?p.toca():p.toca;
  if(e&&e!==G.visto){G.visto=e;const b=e.getBoundingClientRect();if(b.top<70||b.bottom>innerHeight-90)e.scrollIntoView({block:b.height>innerHeight*.5?'start':'center'})}
  const q=e&&e.getBoundingClientRect();foco.hidden=!q;$('#velo').hidden=!!q||!!toca||!!p.abajo;if(q)Object.assign(foco.style,{left:q.left-6+'px',top:q.top-6+'px',width:q.width+12+'px',height:q.height+12+'px'});
  const html=`<div class="av"><i style="width:${(G.i+1)/PASOS.length*100}%"></i></div><h3>${p.t}</h3><p>${p.x}</p>${toca?`<p class="toca">👉 ${toca}</p>`:''}<div class="f sep">${p.fin?'<button class="p" data-a="guiaNuevo">Agregar estudiante</button>':`<small>${G.i+1} de ${PASOS.length}</small>`}<span class="f"><button class="t" data-a="guiaFin">${p.fin?'Seguir mirando':'Salir'}</button>${!toca&&!p.fin?'<button class="p" data-a="guiaSig">Siguiente</button>':''}</span></div>`;
  if(html!==G.html){tu.innerHTML=html;G.html=html}tu.hidden=false;
  const W=tu.offsetWidth,H=tu.offsetHeight,m=14,lim=(n,a,b)=>Math.max(a,Math.min(b,n)),iw=innerWidth,ih=innerHeight;
  const s=!q?{l:p.abajo&&iw>900?iw-W-m:(iw-W)/2,t:toca||p.abajo?ih-H-m:(ih-H)/2}:q.right+W+2*m<iw?{l:q.right+m,t:lim(q.top,m,ih-H-m)}:q.bottom+H+2*m<ih?{l:lim(q.left,12,iw-W-12),t:q.bottom+m}:q.top-H-m>0?{l:lim(q.left,12,iw-W-12),t:q.top-H-m}:q.left-W-m>0?{l:q.left-W-m,t:lim(q.top,m,ih-H-m)}:(G.aj!==e&&(G.aj=e,scrollBy(0,q.top-64)),{l:(iw-W)/2,t:ih-H-m}); // no cabe a ningún lado: sube lo señalado y deja el aviso abajo
  tu.style.left=s.l+'px';tu.style.top=s.t+'px'}
setInterval(guiaTick,150);
pintar();
