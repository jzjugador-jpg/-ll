'use strict';
// Ilustraciones, usuarios, permisos y pantalla de entrada. Se carga antes que app.js: solo definiciones.
// Es una demo: los usuarios viven en este navegador. La versión real debe validar claves y permisos en un servidor.

// ---------- Dibujos propios ----------
const palma = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0c3-22-2-46 1-70" stroke="#a9713f" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(1 -70)"><g class="mece">${[25, 0, -30, -60, -90, -120, -150, 180, 155].map((a, i) => `<path d="M0 0Q14-15 40-9Q18-1 0 0" fill="${i % 2 ? '#2f9e5b' : '#45b873'}" transform="rotate(${a})"/>`).join('')}</g></g></g>`;
const CHISPAS = ['#e6487a', '#f7d24a', '#12907a', '#a7cc46', '#6a4ce2'];
// Mascota propia: un ponquecito chef. No usa ni imita al personaje de la película.
const PONQUE = `<path d="M-30 14h60l-9 40q-1 5-6 5h-30q-5 0-6-5z" fill="#2f9f86"/><path d="M-17 16l4 42M0 16v43M17 16l-4 42" stroke="#fff" stroke-width="4" opacity=".55"/><path d="M-36 14q-7-14 7-20-2-15 13-18 4-9 16-9t16 9q15 3 13 18 14 6 7 20-6 9-15 4-9 8-21 1-12 7-21-1-9 5-15-4z" fill="#fff1dc" stroke="#e9cfa8" stroke-width="1.500"/><g class="ojos" fill="#3a2618"><circle cx="-10" cy="-6" r="4"/><circle cx="10" cy="-6" r="4"/><circle cx="-8.700" cy="-7.500" r="1.300" fill="#fff"/><circle cx="11.300" cy="-7.500" r="1.300" fill="#fff"/></g><path d="M-6 2q6 7 12 0" fill="none" stroke="#3a2618" stroke-width="2.600" stroke-linecap="round"/><circle cx="-18" cy="1" r="4" fill="#ff9dbb"/><circle cx="18" cy="1" r="4" fill="#ff9dbb"/><path d="M-17-26l-3-13a11 11 0 013-21 17 14 0 0134 0 11 11 0 013 21l-3 13q-17-6-34 0z" fill="#fff" stroke="#c5d3d1" stroke-width="2" stroke-linejoin="round"/><path d="M-18-34q18-6 36 0" fill="none" stroke="#c5d3d1" stroke-width="2"/>`;
const mascota = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="brinca"><path class="saluda" d="M33 22q17-3 19-20" fill="none" stroke="#e9cfa8" stroke-width="7" stroke-linecap="round"/><path d="M-33 22q-12 6-8 18" fill="none" stroke="#e9cfa8" stroke-width="7" stroke-linecap="round"/>${PONQUE}</g></g>`;
// Sello inspirado en el logo del negocio: anillo lima, ondas naranja y verde, cinta blanca.
let nLogo = 0;
function logo(c) {
  const k = 'lg' + nLogo++, on = (y0, n, col) => Array.from({ length: n }, (_, i) => `<path d="M20 ${y0 + i * 13}q12.500-8 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0" fill="none" stroke="${col}" stroke-width="3"/>`).join('');
  return `<svg class="logo ${c || ''}" viewBox="0 0 240 240" role="img" aria-label="Tortas y Pasapalos Minions, Maturín"><defs><clipPath id="${k}c"><circle cx="120" cy="136" r="84"/></clipPath><path id="${k}t" d="M26 183Q120 143 214 183"/><path id="${k}s" d="M34 131Q120 95 206 131"/></defs>
  <circle cx="120" cy="136" r="100" fill="#d9ec6f"/><circle cx="120" cy="136" r="96" fill="#a7cc46"/><g clip-path="url(#${k}c)"><path d="M0 40h240v200H0z" fill="#e8843c"/>${on(66, 9, '#f09a58')}<path d="M0 164h240v80H0z" fill="#2f9f86"/>${on(192, 4, '#46b299')}</g>
  <g transform="translate(120 82) scale(1.050)">${PONQUE}</g>
  <path d="M8 160l22-6v36l-22 14 6-20z" fill="#d8d3c8"/><path d="M232 160l-22-6v36l22 14-6-20z" fill="#d8d3c8"/><path d="M18 146Q120 104 222 146l-8 46Q120 152 26 192z" fill="#fff"/>
  <text font-family="Fredoka,ui-rounded,sans-serif" font-weight="600" font-size="43" fill="#d96a1c" text-anchor="middle"><textPath href="#${k}t" startOffset="50%" textLength="150" lengthAdjust="spacingAndGlyphs">Minions</textPath></text>
  <text font-family="Pacifico,'Snell Roundhand',cursive" font-size="21" fill="#1c806b" stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke" text-anchor="middle"><textPath href="#${k}s" startOffset="50%" textLength="172" lengthAdjust="spacingAndGlyphs">Tortas y Pasapalos</textPath></text>
  <g fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="M76 200h16l-3 12H79zM75 200q0-9 9-9t9 9M84 190v-3M70 215h28"/><path d="M109 202h20q0 14-10 14t-10-14zM129 204q7 0 6 5t-8 3M105 220h28M116 197q-3-3 0-6M122 197q-3-3 0-6"/><path d="M147 213v-11l20-7v18zM147 206h20M142 216h30"/></g></svg>`;
}
const torta = `<g class="brinca"><ellipse cx="0" cy="62" rx="74" ry="9" fill="#fff"/><path d="M-56 14h112v40q0 8-8 8h-96q-8 0-8-8z" fill="#fff1dc"/><path d="M-56 34h112v8h-112z" fill="#e6487a"/><path d="M-60 12q0-12 12-12h96q12 0 12 12v6q0 9-7 9t-7-9q0-6-7-6t-7 6v8q0 9-8 9t-8-9v-6q0-7-8-7t-8 7v2q0 8-7 8t-7-8v-3q0-6-7-6t-7 6v10q0 8-7 8t-7-8z" fill="#f07f2e"/><path d="M-34 0v-22q0-9 9-9h50q9 0 9 9V0z" fill="#fff1dc"/><path d="M-37-20q0-14 13-14h48q13 0 13 14v3q0 7-6 7t-6-7-6-5-6 5v4q0 7-7 7t-7-7-6-5-6 5v1q0 7-6 7t-6-7-5-5z" fill="#f7d24a"/>${[[-42, 7], [-20, 5], [2, 8], [24, 5], [44, 8], [-20, -27], [4, -26], [22, -28]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="8" height="3" rx="1.500" fill="${['#fff', '#12907a', '#f7d24a', '#e6487a'][i % 4]}" transform="rotate(${i * 47} ${x + 4} ${y + 1.5})"/>`).join('')}<rect x="-3" y="-56" width="6" height="23" rx="2" fill="#12907a"/><path class="llama" d="M0-74q9 10 0 18q-9-8 0-18" fill="#e6487a"/></g>`;
const moto = `<g class="rueda"><path d="M-70 34h-24M-74 46h-32M-72 58h-20" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><g class="brinca"><rect x="-62" y="-6" width="40" height="34" rx="6" fill="#e6487a"/><path d="M-54 11h24M-42-6v34" stroke="#fff" stroke-width="4"/><path d="M-56 30h62q8 0 12-8l12-24h12l-8 34q-3 12-14 12h-66q-12 0-10-14z" fill="#f07f2e"/><path d="M32-4l-6-22h-14" fill="none" stroke="#3a2618" stroke-width="6" stroke-linecap="round"/><g transform="translate(-6 -30) scale(.86)">${PONQUE}</g><path d="M10-14q8 2 10-10" fill="none" stroke="#e9cfa8" stroke-width="7" stroke-linecap="round"/><circle cx="-42" cy="52" r="14" fill="#3a2618"/><circle cx="-42" cy="52" r="6" fill="#f7d24a"/><circle cx="34" cy="52" r="14" fill="#3a2618"/><circle cx="34" cy="52" r="6" fill="#f7d24a"/></g>`;
const escena = (c, m) => `<svg class="escena ${c || ''}" viewBox="0 0 360 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="sol" cx="312" cy="38" r="20" fill="#f7b32b"/><path d="M0 160q60-26 130-10t230-14v64H0z" fill="#a7cc46"/><path class="rio" d="M-40 178q22-9 45 0t45 0 45 0 45 0 45 0 45 0 45 0 45 0 45 0v30h-405z" fill="#2f9f86"/>${palma(38, 164, 1)}${palma(338, 156, .75)}${m ? `<g transform="translate(196 136) scale(.8)">${moto}</g>` : `${mascota(112, 128, .92)}<g transform="translate(232 122)">${torta}</g>`}</svg>`;
const CARA = {
  dueno: '<path d="M15 27h18l-3 13H18z" fill="#e6487a"/><path d="M20 28l1 11M24 28v11M28 28l-1 11" stroke="#fff" stroke-width="1.500"/><path d="M12 27q-1-7 5-8 1-7 7-7t7 7q6 1 5 8z" fill="#fff"/><circle cx="24" cy="10" r="3.500" fill="#dc3c3d"/>',
  produccion: '<path d="M15 34V25a7 7 0 01-1-13 10 10 0 0120 0 7 7 0 01-1 13v9z" fill="#fff"/><path d="M15 35h18v5H15z" fill="#fff" opacity=".75"/><path d="M20 27v5M28 27v5" stroke="#f2a9bf" stroke-width="2" stroke-linecap="round"/>',
  delivery: '<rect x="9" y="15" width="13" height="11" rx="2" fill="#fff"/><path d="M10 28h17l6-13h4M31 14l5 18" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="35" r="4.500" fill="#fff"/><circle cx="36" cy="35" r="4.500" fill="#fff"/>',
  caja: '<rect x="11" y="24" width="26" height="15" rx="3" fill="#fff"/><path d="M15 24l3-11h12l3 11z" fill="#fff" opacity=".75"/><rect x="20" y="15" width="8" height="4" rx="1" fill="#b0561a"/><path d="M11 33h26M22 36h4" stroke="#b0561a" stroke-width="1.500"/>'
};
const cara = (u, g) => `<span class="cara ${u.rol}${g ? ' g' : ''}"><svg viewBox="0 0 48 48" aria-hidden="true">${CARA[u.rol]}</svg></span>`;
const quieto = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function fiesta() { // confeti al cuadrar la caja o entregar un encargo
  if (quieto()) return; const c = document.createElement('div'); c.className = 'fiesta'; c.setAttribute('aria-hidden', 'true');
  c.innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${CHISPAS[i % 5]};animation-delay:${Math.random() * .5}s;--g:${Math.random() * 720 - 360}deg"></i>`).join(''); document.body.append(c); setTimeout(() => c.remove(), 2900);
}

// ---------- Permisos ----------
const ROL = { dueno: 'Dueño', produccion: 'Producción', caja: 'Caja', delivery: 'Delivery' };
const PERM = [
  ['Trabajo del día', [['caja', 'Cerrar la caja', 'Ver lo que debe haber y escribir lo contado.', 'plata', 'c3'], ['encargos', 'Ver encargos', 'Qué pidieron, para cuándo y en qué va.', 'dia', 'c2'], ['cobrar', 'Tomar y cobrar encargos', 'Agregar pedidos, ver precios y marcar pagos.', 'plata', 'c4'], ['preparar', 'Qué preparar', 'Cuántas unidades hacer mañana.', 'reloj', 'c1'], ['mermas', 'Contar mermas', 'Comparar lo que hay con lo que debería haber.', 'caja', 'c5']]],
  ['Delivery', [['reparto', 'Hacer entregas', 'Solo sus pedidos: dirección, mapa y cuánto cobrar.', 'pin', 'c2'], ['despacho', 'Organizar el delivery', 'Asignar quién lleva cada pedido y recibir el dinero.', 'moto', 'c4']]],
  ['Negocio y dinero', [['ventas', 'Ventas del negocio', 'Cuánto se vende, gráficos y producto estrella.', 'prod', 'c1'], ['productos', 'Menú y ganancias', 'Cuánto deja cada producto.', 'prod', 'c2'], ['recetas', 'Recetas y costos', 'Ingredientes, precios y aprobaciones.', 'caja', 'c4'], ['clientes', 'Clientes', 'Quién compra, cuánto y mensajes de WhatsApp.', 'cli', 'c5'], ['cuentas', 'Cuentas y gastos', 'Lo que deben, lo que debes y gastos fijos.', 'arch', 'c3'], ['finanzas', 'Resultados del mes y del año', 'Utilidad, presupuesto y descargas.', 'mes', 'c5']]],
  ['Acceso amplio', [['cargar', 'Cargar archivos', 'Subir reportes. También muestra su análisis.', 'sube', 'c1'], ['copiloto', 'Copiloto', 'Responde preguntas sobre todo el negocio.', 'msj', 'c2']]]
];
const PLISTA = PERM.flatMap(g => g[1]), BASICO = { produccion: ['preparar', 'encargos', 'mermas'], caja: ['caja', 'encargos', 'cobrar', 'despacho'], delivery: ['reparto'] };
const permisosDe = rol => Object.fromEntries((BASICO[rol] || []).map(k => [k, 1]));
const VP = { cierre: ['caja', 'mermas'], encargos: ['encargos'], reparto: ['reparto'], despacho: ['despacho'], preparar: ['preparar'], cuentas: ['cuentas'], productos: ['productos'], recetas: ['recetas'], clientes: ['clientes'], copiloto: ['copiloto'], mensual: ['finanzas'], anual: ['finanzas'], cargar: ['cargar'], sistema: ['dueno'], usuarios: ['dueno'] };

// ---------- Usuarios ----------
const EJU = [['u1', 'Andrés', 'dueno', 'dueno', 'torta2026'], ['u2', 'Yuli', 'cocina', 'produccion', 'horno2026'], ['u3', 'Samuel', 'caja', 'caja', 'caja2026'], ['u4', 'Luis', 'delivery', 'delivery', 'moto2026']]; // inventados
const conClave = (u, c) => { u.sal = uid(); u.hash = L.huella(c, u.sal); return u; };
const usuariosEj = () => EJU.map(([id, nombre, usuario, rol, c]) => conClave({ id, nombre, usuario, rol, activo: 1, permisos: permisosDe(rol), ej: 1 }, c));
const guardaUs = () => pon('minion2.usuarios', US), leeSes = () => { try { return sessionStorage.getItem('minion2.sesion'); } catch { return leeSes.v || null; } };
const ponSes = id => { leeSes.v = id; try { id ? sessionStorage.setItem('minion2.sesion', id) : sessionStorage.removeItem('minion2.sesion'); } catch {} };
let US = null; // se llena en iniciaUs(), cuando app.js ya tiene su almacenamiento
function iniciaUs() { US = lee('minion2.usuarios'); if (!Array.isArray(US) || !US.some(u => u?.rol === 'dueno' && u.hash) || !US.every(u => u && ROL[u.rol] && u.permisos && u.nombre && u.usuario)) { US = usuariosEj(); guardaUs(); }
  // Equipos que ya tenían la versión sin delivery: se agrega el usuario de ejemplo una sola vez.
  else if (!lee('minion2.delivery') && US.some(u => u.ej)) { if (!US.some(u => u.usuario === 'delivery')) US.push(usuariosEj()[3]); const c = US.find(u => u.id === 'u3' && u.ej); if (c) c.permisos.despacho = 1; guardaUs(); } pon('minion2.delivery', 1); }
const yo = () => US.find(u => u.id === leeSes() && u.activo), como = () => yo()?.rol === 'dueno' && U.como ? US.find(u => u.id === U.como) : null, quien = () => como() || yo();
const puede = k => { const u = quien(); return !!u && (u.rol === 'dueno' || (k !== 'dueno' && !!u.permisos[k])); };
const casa = () => quien()?.rol === 'delivery' && puede('reparto') ? 'reparto' : 'inicio'; // quien reparte entra directo a sus entregas
const abre = v => v === 'inicio' ? casa() === 'inicio' : v === 'reparto' && quien()?.rol === 'dueno' ? false : !VP[v] || VP[v].some(puede);
const saludo = () => { const h = new Date().getHours(); return h < 12 ? '¡Buenos días' : h < 19 ? '¡Buenas tardes' : '¡Buenas noches'; };

// ---------- Entrada ----------
let E = { u: '', mal: '', fallos: 0, hasta: 0 };
function entrada() {
  const l = US.filter(u => u.activo), ej = l.filter(u => u.ej);
  return `<div class="ent"><div class="ent-a"><svg class="ondas" aria-hidden="true"><defs><pattern id="ond" width="80" height="34" patternUnits="userSpaceOnUse"><path d="M0 17q20-14 40 0t40 0" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="7"/></pattern></defs><rect width="100%" height="100%" fill="url(#ond)"/></svg>${logo('g')}<p>Maturín, la ciudad distinta</p></div><div class="ent-b"><h1>¿Quién entra hoy?</h1><p>Toca tu nombre y escribe tu clave.</p>
  <div class="quienes">${l.map(u => `<button data-entra="${esc(u.usuario)}" aria-pressed="${E.u === u.usuario}">${cara(u, 1)}<b>${esc(u.nombre)}</b><span class="sub">${ROL[u.rol]}</span></button>`).join('')}</div>
  <form id="fentrar"><label>Usuario<input id="e_usuario" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(E.u)}" required></label><label>Clave<span class="ojo"><input id="e_clave" type="password" autocomplete="current-password" required><button type="button" data-a="verclave" aria-label="Mostrar u ocultar la clave">Ver</button></span></label>${E.mal ? `<div class="mal" role="alert">${ic('ojo')}${E.mal}</div>` : ''}<button class="pri">Entrar</button></form>
  ${ej.length ? `<div class="claves"><b>Usuarios de ejemplo</b><table><tr><th>Quién</th><th>Usuario</th><th>Clave</th></tr>${ej.map(u => `<tr><td>${ROL[u.rol]}</td><td><code>${esc(u.usuario)}</code></td><td><code>${EJU.find(x => x[0] === u.id)[4]}</code></td></tr>`).join('')}</table></div>` : ''}</div></div>`;
}
function entrar(us, cl) {
  E.u = us.trim(); const f = Math.ceil((E.hasta - Date.now()) / 1000); if (f > 0) { E.mal = `Demasiados intentos. Espera ${f} segundos.`; return ver(); }
  const u = US.find(x => x.usuario === E.u.toLowerCase());
  if (!u || L.huella(cl, u.sal) !== u.hash) { if (++E.fallos >= 5) { E.hasta = Date.now() + 30000; E.fallos = 0; } E.mal = 'El usuario o la clave no coinciden.'; ver(); $('#e_clave').focus(); return; }
  if (!u.activo) { E.mal = 'Este usuario está pausado. Habla con el dueño.'; return ver(); }
  E = { u: '', mal: '', fallos: 0, hasta: 0 }; ponSes(u.id); U.como = null; U.preg = null; C = null; ver.v = null; history.replaceState(null, '', '#' + casa()); ver(); scrollTo(0, 0);
}
const salir = () => { ponSes(null); U.como = null; U.usr = null; U.preg = null; C = null; E.mal = ''; ver.v = null; $('#vista').innerHTML = ''; document.body.classList.remove('menu'); ver(); scrollTo(0, 0); };

// ---------- Inicio según la persona ----------
const TAREAS = () => {
  const hoy = pedidos().filter(p => p.est < 4 && p.para <= hoyT).length, sd = pedidos().filter(p => abiertoD(p) && !repDe(p)).length, pr = puede('recetas') ? propuestas(base()).length : 0;
  return [['cierre', puede('caja') ? 'Cerrar la caja' : 'Contar mermas', puede('caja') ? 'plata' : 'caja', 'c3'], ['encargos', 'Ver encargos', 'dia', 'c2', hoy ? `${hoy} para hoy` : ''], ['reparto', 'Mis entregas', 'pin', 'c2'], ['despacho', 'Organizar delivery', 'moto', 'c4', sd ? `${sd} sin repartidor` : ''], ['preparar', 'Qué preparar', 'reloj', 'c1'], ['mensual', 'Cuánto gané', 'mes', 'c5'], ['recetas', 'Revisar costos', 'caja', 'c4', pr ? `${pr} por aprobar` : ''], ['productos', 'Ver mi menú', 'prod', 'c1'], ['clientes', 'Mis clientes', 'cli', 'c5'], ['cuentas', 'Cuentas y gastos', 'arch', 'c3'], ['copiloto', 'Hacer una pregunta', 'msj', 'c2'], ['cargar', 'Cargar un archivo', 'sube', 'c4'], ['usuarios', 'Usuarios y permisos', 'cli', 'c1']].filter(t => abre(t[0]));
};
const fichas = () => `<div class="tareas">${TAREAS().slice(0, 8).map(([v, t, i, c, n]) => `<a href="#${v}"><span class="tic ${c}">${ic(i)}</span><b>${t}</b>${n ? `<span class="nota">${n}</span>` : ''}</a>`).join('')}</div>`;
function inicioRol() {
  const b = base(), u = quien(), ab = pedidos().filter(p => p.est < 4), l = puede('preparar') ? plan(b).filter(p => p.hacer).sort((x, y) => y.hacer - x.hacer) : [], co = puede('cobrar') ? ab.filter(p => p.total > p.abono && p.para <= hoyT) : [], pro = puede('encargos') ? ab.filter(p => p.est < 2).sort((x, y) => x.para < y.para ? -1 : 1) : [];
  const fr = l.length ? `Mañana toca preparar ${nf(l.reduce((s, p) => s + p.hacer, 0), 0)} unidades.` : co.length ? `Hoy hay ${plural(co.length, 'encargo', 'encargos')} por cobrar.` : pro.length ? `Hay ${plural(pro.length, 'encargo', 'encargos')} por hacer.` : 'Aquí está lo tuyo de hoy.';
  return `<section class="hero"><div><h1>${saludo()}, ${esc(u.nombre)}!</h1><p>${fr}</p></div>${escena()}</section><h2 class="tt">¿Qué quieres hacer?</h2>${TAREAS().length ? fichas() : '<section class="card"><p>Todavía no tienes permisos. Pídele al dueño que active lo que necesitas.</p></section>'}
  <div class="g2">${l.length ? `<section class="card"><h2>Lo que más hay que preparar</h2>${barras(l.slice(0, 5).map(p => ({ n: p.nombre, v: p.hacer, x: nf(p.hacer, 0) })))}</section>` : ''}${co.length ? `<section class="card"><h2>Por cobrar hoy</h2><ul class="li">${co.map(p => `<li><div><b>${esc(p.quien)}</b><div class="sub">${esc(p.que)}</div></div><b>${usd(p.total - p.abono)}</b></li>`).join('')}</ul></section>` : ''}${pro.length ? `<section class="card"><h2>Encargos por hacer</h2><ul class="li">${pro.slice(0, 5).map(p => `<li><div><b>${esc(p.que)}</b><div class="sub">${esc(p.quien)}, ${p.para <= hoyT ? 'para hoy' : fl(p.para)}</div></div>${et(p.est ? 'azul' : 'ambar', EST[p.est], 'reloj')}</li>`).join('')}</ul></section>` : ''}</div>`;
}

// ---------- Usuarios y permisos ----------
const cuenta = u => u.rol === 'dueno' ? 'Ve todo' : (n => n ? plural(n, 'permiso', 'permisos') : 'Sin permisos')(PLISTA.filter(p => u.permisos[p[0]]).length);
const inter = (at, on, t, d, ico, c) => `<button class="fila" role="switch" aria-checked="${!!on}" ${at}><span class="tic ${c}">${ic(ico)}</span><span class="tx"><b>${t}</b><small>${d}</small></span><i class="sw"></i></button>`;
const VU = {
  usuarios() {
    const s = US.find(u => u.id === U.usr), nuevo = U.usr === 'nuevo'; let d;
    if (nuevo) d = `<section class="card"><h2>Nueva persona</h2><p>Elige qué hace y listo. Los permisos se pueden cambiar después.</p><div class="roles">${['produccion', 'caja', 'delivery'].map(r => `<button data-rol="${r}" aria-pressed="${U.rol === r}">${cara({ rol: r }, 1)}<b>${ROL[r]}</b><span class="sub">${{ caja: 'Cierra la caja y cobra encargos', produccion: 'Prepara, ve encargos y cuenta mermas', delivery: 'Lleva pedidos y cobra al entregar' }[r]}</span></button>`).join('')}</div><div class="g2"><label>Nombre<input id="n_unombre" autocomplete="off" placeholder="Ej.: María"></label><label>Usuario<input id="n_uusuario" autocomplete="off" autocapitalize="none" placeholder="Ej.: maria"></label><label>Clave<input id="n_uclave" autocomplete="new-password" placeholder="Al menos 6 letras o números"></label></div><button class="pri" data-a="crear" style="margin-top:16px">Crear usuario</button></section>`;
    else if (s) { const du = s.rol === 'dueno'; d = `<section class="card perfil">${cara(s, 1)}<div><h2>${esc(s.nombre)}</h2><span class="sub">${ROL[s.rol]}, usuario ${esc(s.usuario)}</span></div>${du ? '' : `<button data-como="${s.id}">Ver como ${esc(corto(s.nombre))}</button>`}</section>
      ${du ? `<section class="card todo">${ic('si')}<div><b>El dueño siempre ve todo</b><div class="sub">Este acceso no se puede quitar ni limitar.</div></div></section>` : PERM.map(([g, l]) => `<h3>${g}</h3><section class="grupo">${l.map(([k, t, x, i, c]) => inter(`data-perm="${k}"`, s.permisos[k], t, x, i, c)).join('')}</section>`).join('') + `<button data-a="basico" style="margin-top:14px">Volver a lo recomendado para ${ROL[s.rol]}</button>`}
      <h3>Datos para entrar</h3><section class="card" style="margin-top:0"><div class="g2" style="margin-top:0"><label>Nombre<input id="un_${s.id}" data-unombre value="${esc(s.nombre)}"></label><label>Clave nueva<input id="n_c_${s.id}" autocomplete="new-password" placeholder="Al menos 6 letras o números"></label></div><button data-a="clave" style="margin-top:12px">Cambiar clave</button></section>
      ${du ? '' : `<section class="grupo" style="margin-top:16px">${inter('data-activo', s.activo, 'Puede entrar', 'Apágalo si ya no trabaja aquí. No se borra nada.', 'sis', 'c3')}</section><button data-a="borrar" class="peligro" style="margin-top:14px">${U.seguro === s.id ? 'Toca otra vez para eliminar' : `Eliminar a ${esc(corto(s.nombre))}`}</button>`}`; }
    else d = '<section class="card" style="text-align:center"><p style="margin:20px auto">Elige a una persona para ver qué puede hacer.</p></section>';
    return `<h1>Usuarios y permisos</h1><p>Tú decides qué ve cada persona. Los cambios se guardan solos.</p><div class="gente${U.usr ? ' det' : ''}"><div class="lista"><section class="grupo">${US.map(u => `<button class="fila" data-us="${u.id}" aria-pressed="${U.usr === u.id}">${cara(u)}<span class="tx"><b>${esc(u.nombre)}</b><small>${ROL[u.rol]}. ${u.activo ? cuenta(u) : 'Pausado'}</small></span>${ic('der')}</button>`).join('')}</section><button class="pri" data-us="nuevo" style="margin-top:14px;width:100%">Agregar persona</button></div><div class="deta"><button class="atras" data-us="">${ic('izq')}Todas las personas</button>${d}</div></div>`;
  }
};
const AU = {
  salir, finver: () => { U.como = null; ver.v = null; location.hash = 'usuarios'; ver(); },
  verclave: () => { const i = $('#e_clave'); i.type = i.type === 'password' ? 'text' : 'password'; i.focus(); },
  crear: () => {
    const g = i => $('#n_u' + i).value.trim(), us = g('usuario').toLowerCase(), c = $('#n_uclave').value; if (!g('nombre')) return aviso('Escribe el nombre.');
    if (!/^[a-z0-9._-]{3,20}$/.test(us)) return aviso('El usuario lleva de 3 a 20 letras o números, sin espacios ni acentos.'); if (US.some(u => u.usuario === us)) return aviso('Ese usuario ya existe.'); if (c.length < 6) return aviso('La clave necesita al menos 6 letras o números.');
    const u = conClave({ id: uid(), nombre: g('nombre'), usuario: us, rol: U.rol, activo: 1, permisos: permisosDe(U.rol) }, c); US.push(u); guardaUs(); ['nombre', 'usuario', 'clave'].forEach(i => $('#n_u' + i).value = ''); U.usr = u.id; ver(); aviso(`${u.nombre} ya puede entrar.`); fiesta();
  },
  clave: () => { const u = US.find(x => x.id === U.usr), i = $('#n_c_' + u.id); if (i.value.length < 6) return aviso('La clave necesita al menos 6 letras o números.'); conClave(u, i.value); delete u.ej; i.value = ''; guardaUs(); ver(); aviso('Clave cambiada.'); },
  basico: () => { const u = US.find(x => x.id === U.usr); u.permisos = permisosDe(u.rol); guardaUs(); ver(); aviso('Permisos recomendados activados.'); },
  borrar: () => { const u = US.find(x => x.id === U.usr); if (!u || u.rol === 'dueno') return; if (U.seguro !== u.id) { U.seguro = u.id; return ver(); } US = US.filter(x => x !== u); guardaUs(); U.usr = U.seguro = null; ver(); aviso(`${u.nombre} fue eliminado.`); }
};
const SOLO = ['crear', 'clave', 'basico', 'borrar', 'correr', 'cero', 'tasasi', 'tasano'], PA = { aplicar: 'cargar', elegir: 'cargar', volver: 'cargar', cerrar: 'caja', conteo: 'mermas', pedido: 'cobrar', salirtodo: 'reparto', autoasigna: 'despacho' };
const dejaA = a => SOLO.includes(a) ? puede('dueno') : !PA[a] || puede(PA[a]);
function clicUsr(d) {
  if (d.entra !== undefined) { E.u = d.entra; E.mal = ''; ver(); $('#e_clave').focus(); return true; }
  if (d.us === undefined && !d.perm && d.activo === undefined && !d.rol && !d.como) return false; if (!puede('dueno')) return true; const u = US.find(x => x.id === U.usr);
  if (d.us !== undefined) { U.usr = d.us || null; U.seguro = null; U.rol ??= 'produccion'; ver(); if (innerWidth < 861) scrollTo(0, 0); return true; }
  if (d.rol) U.rol = d.rol; else if (d.como) { U.como = d.como; ver.v = null; location.hash = casa(); ver(); scrollTo(0, 0); return true; } else if (u && u.rol !== 'dueno') { if (d.perm) { u.permisos[d.perm] ? delete u.permisos[d.perm] : u.permisos[d.perm] = 1; if (d.perm === 'cobrar' && u.permisos.cobrar) u.permisos.encargos = 1; if (d.perm === 'encargos' && !u.permisos.encargos) delete u.permisos.cobrar; } else u.activo = u.activo ? 0 : 1; guardaUs(); }
  ver(); return true;
}
document.addEventListener('submit', e => { if (e.target.id === 'fentrar') { e.preventDefault(); entrar($('#e_usuario').value, $('#e_clave').value); } });
document.addEventListener('change', e => { if (e.target.dataset.unombre === undefined || !puede('dueno')) return; const u = US.find(x => x.id === U.usr), n = e.target.value.trim(); if (!n) aviso('El nombre no puede quedar vacío.'); else { u.nombre = n; guardaUs(); aviso('Nombre guardado.'); } ver(); });
