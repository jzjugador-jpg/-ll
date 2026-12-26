
/* ════════════════════════════════════════════════════════════════
   MOTOR DE PERSONAS (clases 3 y 4 de «Te lo describo»)
   Personas de verdad dibujadas en SVG a partir de sus rasgos, y sus
   descripciones con ES (la persona entera) y TIENE (una parte o una cosa).
   ════════════════════════════════════════════════════════════════ */
const PELO_C = ['negro', 'marrón', 'rubio', 'rojo', 'blanco'];
const OJOS_C = ['marrón', 'azul', 'verde', 'negro'];
const PIEL = ['#F8D7B8', '#E8B48A', '#C68B5E', '#8D5A3B'];
const ROPA = ['#3EA0FF', '#FF6FB5', '#7ED957', '#FF9F1C', '#9B6BFF', '#2EC4B6', '#FF5A5F', '#FFD23F'];
const NOMBRES = { m: ['Luis', 'Pablo', 'Mateo', 'Hugo', 'Leo', 'Tomás', 'Diego', 'Sergio', 'Álex', 'Nico'], f: ['Ana', 'Eva', 'Lucía', 'Marta', 'Sara', 'Julia', 'Carla', 'Noa', 'Elena', 'Irene'] };
const ES_C = '#7C3AED', TIENE_C = '#EA580C';
const esChip = t => '<span class="es-chip">' + t + '</span>';
const tieneChip = t => '<span class="tiene-chip">' + t + '</span>';
const fa = (P, m, f) => P.g === 'f' ? f : m;   // alto / alta

function personaAzar(g, usados) {
  g = g || azar(['m', 'f']);
  const nom = azar(NOMBRES[g].filter(n => !(usados || []).includes(n)));
  const edad = Math.random() < .3 ? 'mayor' : 'joven';
  const P = { nom, g, alt: azar(['alto', 'bajo']), fuerte: Math.random() < .35, edad,
    largo: azar(['largo', 'corto']), tipo: azar(['liso', 'rizado']),
    pc: edad === 'mayor' ? azar(['blanco', 'blanco', 'negro', 'marrón']) : azar(['negro', 'marrón', 'rubio', 'rojo']),
    oc: azar(OJOS_C), gafas: Math.random() < .4, barba: g === 'm' && edad !== 'joven' ? Math.random() < .6 : g === 'm' && Math.random() < .2,
    piel: azar(PIEL), ropa: azar(ROPA) };
  return P;
}
/* las frases: [{k:'es'|'tiene', html, txt, rasgo}] */
function describe(P, cuantas) {
  const F = [];
  F.push({ k: 'es', rasgo: 'alt', txt: 'Es ' + fa(P, P.alt, P.alt.slice(0, -1) + 'a') + (P.fuerte ? ' y fuerte' : '') + '.',
    html: esChip('Es') + ' ' + marcaLista(ADJX[P.alt], P.g === 'f' ? 1 : 0) + (P.fuerte ? ' y <span class="fijo">fuerte</span>' : '') + '.' });
  F.push({ k: 'es', rasgo: 'edad', txt: 'Es ' + P.edad + '.', html: esChip('Es') + ' <span class="fijo">' + P.edad + '</span>.' });
  F.push({ k: 'tiene', rasgo: 'pelo', txt: 'Tiene el pelo ' + P.largo + ', ' + P.tipo + ' y ' + colDe(P.pc).f[0] + '.',
    html: tieneChip('Tiene') + ' ' + pPelo() + ' ' + marcaLista(ADJX[P.largo], 0) + ', ' + marcaLista(ADJX[P.tipo], 0) + ' y ' + mCol('pelo', P.pc) + '.' });
  F.push({ k: 'tiene', rasgo: 'ojos', txt: 'Tiene los ojos ' + colDe(P.oc).f[2] + '.', html: tieneChip('Tiene') + ' ' + pOjos() + ' ' + mCol('ojos', P.oc) + '.' });
  const cosas = [P.gafas ? 'gafas' : null, P.barba ? 'barba' : null].filter(Boolean);
  if (cosas.length) F.push({ k: 'tiene', rasgo: 'cosas', txt: 'Tiene ' + cosas.join(' y ') + '.', html: tieneChip('Tiene') + ' ' + cosas.map(c => '<b>' + c + '</b>').join(' y ') + '.' });
  return cuantas ? F.slice(0, cuantas) : F;
}
const ADJX = { alto: ['alto', 'alta', 'altos', 'altas'], bajo: ['bajo', 'baja', 'bajos', 'bajas'], largo: ['largo', 'larga', 'largos', 'largas'], corto: ['corto', 'corta', 'cortos', 'cortas'],
  liso: ['liso', 'lisa', 'lisos', 'lisas'], rizado: ['rizado', 'rizada', 'rizados', 'rizadas'] };
const pPelo = () => '<span class="w" style="background:' + P.pelo.c + '">el pelo</span>';
const pOjos = () => '<span class="w" style="background:' + P.ojos.c + '">los ojos</span>';
const mCol = (k, c) => '<span class="adjc" style="--h:' + colDe(c).h + '">' + marcaLista(colDe(c).f, ix(k)) + '</span>';
const textoP = P => describe(P).map(f => f.txt).join(' ');
const htmlP = P => describe(P).map(f => f.html).join(' ');

/* rasgos comparables (para «¿Quién es?» y el Adivina quién) */
const RASGOS = {
  alto:    { q: '¿Es alto?',            qf: '¿Es alta?',            si: P => P.alt === 'alto', t: (P, s) => s ? 'Es ' + fa(P, 'alto', 'alta') : 'Es ' + fa(P, 'bajo', 'baja') },
  fuerte:  { q: '¿Es fuerte?',          si: P => P.fuerte, t: (P, s) => s ? 'Es fuerte' : 'No es fuerte' },
  mayor:   { q: '¿Es mayor?',           si: P => P.edad === 'mayor', t: (P, s) => s ? 'Es mayor' : 'Es joven' },
  largo:   { q: '¿Tiene el pelo largo?', si: P => P.largo === 'largo', t: (P, s) => 'Tiene el pelo ' + (s ? 'largo' : 'corto') },
  rizado:  { q: '¿Tiene el pelo rizado?', si: P => P.tipo === 'rizado', t: (P, s) => 'Tiene el pelo ' + (s ? 'rizado' : 'liso') },
  gafas:   { q: '¿Tiene gafas?',        si: P => P.gafas, t: (P, s) => s ? 'Tiene gafas' : 'No tiene gafas' },
  barba:   { q: '¿Tiene barba?',        si: P => P.barba, t: (P, s) => s ? 'Tiene barba' : 'No tiene barba' },
  rubio:   { q: '¿Tiene el pelo rubio?', si: P => P.pc === 'rubio', t: (P, s) => s ? 'Tiene el pelo rubio' : 'No tiene el pelo rubio' },
  ojosAz:  { q: '¿Tiene los ojos azules?', si: P => P.oc === 'azul', t: (P, s) => s ? 'Tiene los ojos azules' : 'No tiene los ojos azules' }
};
/* el menor conjunto de rasgos (positivos de verdad) que distingue a P entre todos */
function pistasUnicas(P, todos, max) {
  const ks = Object.keys(RASGOS);
  const firma = (Q, sel) => sel.map(k => RASGOS[k].si(Q)).join('|');
  for (let n = 1; n <= (max || 4); n++) {
    const combos = [];
    (function rec(i, acc) { if (acc.length === n) { combos.push(acc.slice()); return; } for (let j = i; j < ks.length; j++) { acc.push(ks[j]); rec(j + 1, acc); acc.pop(); } })(0, []);
    for (const sel of mezcla(combos)) {
      const f = firma(P, sel);
      if (todos.filter(Q => Q !== P && firma(Q, sel) === f).length === 0) return sel;
    }
  }
  return null;
}
const mezcla = a => baraja(a);

/* el dibujo */
const PCOL = c => colDe(c).h;
function personaSVG(P, opts) {
  opts = opts || {};
  const T = 'stroke="#1D2A35" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const H = P.alt === 'alto' ? 290 : 215, top = 312 - H, hx = 100, hy = top + 38, r = 31;
  const hombro = P.fuerte ? 50 : 36, cintura = P.fuerte ? 40 : 30, tTop = hy + r + 6, tBot = tTop + H * .36, pie = 312;
  const pc = PCOL(P.pc), oc = PCOL(P.oc);
  let s = '<svg class="persona-svg" viewBox="0 0 200 330" role="img" aria-label="' + esc(P.nom) + '">';
  s += '<ellipse cx="100" cy="318" rx="60" ry="7" fill="rgba(0,0,0,.18)"/>';
  if (opts.regla) s += '<g opacity=".55"><line x1="12" y1="312" x2="12" y2="22" stroke="#1D2A35" stroke-width="3"/>' + [0, 1, 2, 3, 4, 5].map(i => '<line x1="12" y1="' + (312 - i * 58) + '" x2="24" y2="' + (312 - i * 58) + '" stroke="#1D2A35" stroke-width="3"/>').join('') + '</g>';
  /* pelo largo por detrás */
  if (P.largo === 'largo') s += P.tipo === 'liso' ? '<path d="M' + (hx - r - 4) + ' ' + hy + ' Q' + (hx - r - 8) + ' ' + (hy + 60) + ' ' + (hx - r + 2) + ' ' + (hy + 64) + ' L' + (hx + r - 2) + ' ' + (hy + 64) + ' Q' + (hx + r + 8) + ' ' + (hy + 60) + ' ' + (hx + r + 4) + ' ' + hy + ' Z" fill="' + pc + '" ' + T + '/>'
    : [0, 1, 2, 3, 4].map(i => '<circle cx="' + (hx - r - 2) + '" cy="' + (hy + i * 13) + '" r="11" fill="' + pc + '" ' + T + '/><circle cx="' + (hx + r + 2) + '" cy="' + (hy + i * 13) + '" r="11" fill="' + pc + '" ' + T + '/>').join('');
  /* piernas, cuerpo, brazos */
  s += '<rect x="' + (hx - cintura + 4) + '" y="' + tBot + '" width="' + (cintura - 6) + '" height="' + (pie - tBot) + '" rx="9" fill="#3B3F6B" ' + T + '/>';
  s += '<rect x="' + (hx + 2) + '" y="' + tBot + '" width="' + (cintura - 6) + '" height="' + (pie - tBot) + '" rx="9" fill="#3B3F6B" ' + T + '/>';
  s += '<path d="M' + (hx - hombro) + ' ' + (tTop + 12) + ' Q' + hx + ' ' + (tTop - 6) + ' ' + (hx + hombro) + ' ' + (tTop + 12) + ' L' + (hx + cintura) + ' ' + tBot + ' L' + (hx - cintura) + ' ' + tBot + ' Z" fill="' + P.ropa + '" ' + T + '/>';
  const brazoL = tBot - tTop + 4;
  s += '<rect x="' + (hx - hombro - 12) + '" y="' + (tTop + 8) + '" width="' + (P.fuerte ? 20 : 14) + '" height="' + brazoL + '" rx="8" fill="' + P.ropa + '" ' + T + '/>';
  s += '<rect x="' + (hx + hombro - (P.fuerte ? 8 : 2)) + '" y="' + (tTop + 8) + '" width="' + (P.fuerte ? 20 : 14) + '" height="' + brazoL + '" rx="8" fill="' + P.ropa + '" ' + T + '/>';
  s += '<circle cx="' + (hx - hombro - (P.fuerte ? 2 : 5)) + '" cy="' + (tTop + 12 + brazoL) + '" r="8" fill="' + P.piel + '" ' + T + '/><circle cx="' + (hx + hombro + (P.fuerte ? 2 : 5)) + '" cy="' + (tTop + 12 + brazoL) + '" r="8" fill="' + P.piel + '" ' + T + '/>';
  if (P.edad === 'mayor') s += '<path d="M' + (hx + hombro + 6) + ' ' + (tTop + 18 + brazoL) + ' L' + (hx + hombro + 6) + ' ' + pie + '" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/><path d="M' + (hx + hombro + 6) + ' ' + (tTop + 18 + brazoL) + ' q-10 -12 -18 0" fill="none" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/>';
  /* cabeza */
  s += '<rect x="' + (hx - 9) + '" y="' + (hy + r - 4) + '" width="18" height="14" fill="' + P.piel + '" ' + T + '/>';
  s += '<ellipse cx="' + (hx - r) + '" cy="' + (hy + 4) + '" rx="7" ry="10" fill="' + P.piel + '" ' + T + '/><ellipse cx="' + (hx + r) + '" cy="' + (hy + 4) + '" rx="7" ry="10" fill="' + P.piel + '" ' + T + '/>';
  s += '<circle cx="' + hx + '" cy="' + hy + '" r="' + r + '" fill="' + P.piel + '" ' + T + '/>';
  if (P.edad === 'mayor') s += '<path d="M' + (hx - 14) + ' ' + (hy - 17) + ' q14 -5 28 0 M' + (hx - 12) + ' ' + (hy - 11) + ' q12 -4 24 0" fill="none" stroke="#1D2A35" stroke-width="2" opacity=".5"/>';
  /* ojos */
  s += '<g class="blink" style="transform-origin:' + hx + 'px ' + (hy + 2) + 'px"><circle cx="' + (hx - 11) + '" cy="' + (hy + 2) + '" r="6.5" fill="#fff" stroke="#1D2A35" stroke-width="2.5"/><circle cx="' + (hx - 11) + '" cy="' + (hy + 3) + '" r="3.6" fill="' + oc + '"/><circle cx="' + (hx - 11) + '" cy="' + (hy + 3) + '" r="1.6" fill="#111"/>' +
    '<circle cx="' + (hx + 11) + '" cy="' + (hy + 2) + '" r="6.5" fill="#fff" stroke="#1D2A35" stroke-width="2.5"/><circle cx="' + (hx + 11) + '" cy="' + (hy + 3) + '" r="3.6" fill="' + oc + '"/><circle cx="' + (hx + 11) + '" cy="' + (hy + 3) + '" r="1.6" fill="#111"/></g>';
  if (P.gafas) s += '<g fill="none" stroke="#1D2A35" stroke-width="3"><circle cx="' + (hx - 11) + '" cy="' + (hy + 2) + '" r="10"/><circle cx="' + (hx + 11) + '" cy="' + (hy + 2) + '" r="10"/><path d="M' + (hx - 1) + ' ' + (hy + 1) + ' h2 M' + (hx - 21) + ' ' + hy + ' l-9 -2 M' + (hx + 21) + ' ' + hy + ' l9 -2"/></g>';
  /* barba y boca */
  if (P.barba) s += '<path d="M' + (hx - r + 4) + ' ' + (hy + 6) + ' Q' + (hx - r + 4) + ' ' + (hy + r + 12) + ' ' + hx + ' ' + (hy + r + 14) + ' Q' + (hx + r - 4) + ' ' + (hy + r + 12) + ' ' + (hx + r - 4) + ' ' + (hy + 6) + ' Q' + hx + ' ' + (hy + 26) + ' ' + (hx - r + 4) + ' ' + (hy + 6) + ' Z" fill="' + pc + '" ' + T + '/>';
  s += '<path d="M' + (hx - 9) + ' ' + (hy + 15) + ' Q' + hx + ' ' + (hy + 22) + ' ' + (hx + 9) + ' ' + (hy + 15) + '" fill="none" stroke="#1D2A35" stroke-width="3" stroke-linecap="round"/>';
  /* pelo por delante */
  if (P.tipo === 'liso') s += '<path d="M' + (hx - r - 2) + ' ' + (hy + 4) + ' Q' + (hx - r - 4) + ' ' + (hy - r - 8) + ' ' + hx + ' ' + (hy - r - 6) + ' Q' + (hx + r + 4) + ' ' + (hy - r - 8) + ' ' + (hx + r + 2) + ' ' + (hy + 4) + ' Q' + (hx + 18) + ' ' + (hy - 16) + ' ' + hx + ' ' + (hy - 18) + ' Q' + (hx - 18) + ' ' + (hy - 16) + ' ' + (hx - r - 2) + ' ' + (hy + 4) + ' Z" fill="' + pc + '" ' + T + '/>';
  else s += [-160, -135, -110, -90, -70, -45, -20].map(a => { const rad = a * Math.PI / 180; return '<circle cx="' + (hx + (r - 2) * Math.cos(rad)) + '" cy="' + (hy + (r - 2) * Math.sin(rad)) + '" r="11" fill="' + pc + '" ' + T + '/>'; }).join('');
  if (opts.nombre) s += '<text x="100" y="328" text-anchor="middle" font-family="Fredoka" font-size="18" font-weight="700" fill="#1D2A35">' + esc(P.nom) + '</text>';
  return s + '</svg>';
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* la máquina de personas: controles para construir a alguien (lo usa el profe al dictado) */
function maquinaPersona(cont, P, alCambiar) {
  const fila = (lbl, opciones, clave) => '<div class="mq-fila"><span class="mq-lbl">' + lbl + '</span>' + opciones.map(o => '<button class="mq-op" data-k="' + clave + '" data-v="' + o[0] + '">' + o[1] + '</button>').join('') + '</div>';
  cont.innerHTML =
    '<div class="mq-grupo es-g"><div class="mq-tit">' + esChip('ES') + '</div>' +
      fila('📏', [['alto', 'alto/a'], ['bajo', 'bajo/a']], 'alt') + fila('💪', [['1', 'fuerte'], ['0', 'no fuerte']], 'fuerte') + fila('🎂', [['joven', 'joven'], ['mayor', 'mayor']], 'edad') + '</div>' +
    '<div class="mq-grupo tiene-g"><div class="mq-tit">' + tieneChip('TIENE') + '</div>' +
      fila('💇', [['largo', 'largo'], ['corto', 'corto']], 'largo') + fila('〰️', [['liso', 'liso'], ['rizado', 'rizado']], 'tipo') +
      fila('🎨', PELO_C.map(c => [c, '<i class="bolita" style="--h:' + colDe(c).h + '"></i>' + c]), 'pc') + fila('👀', OJOS_C.map(c => [c, '<i class="bolita" style="--h:' + colDe(c).h + '"></i>' + colDe(c).f[2]]), 'oc') +
      fila('👓', [['1', 'gafas'], ['0', 'sin gafas']], 'gafas') + fila('🧔', [['1', 'barba'], ['0', 'sin barba']], 'barba') + '</div>';
  const marca = () => $$('.mq-op[data-k]', cont).forEach(b => { let v = P[b.dataset.k]; if (typeof v === 'boolean') v = v ? '1' : '0'; b.classList.toggle('on', String(v) === b.dataset.v); });
  $$('.mq-op', cont).forEach(b => b.onclick = () => {
    const k = b.dataset.k; let v = b.dataset.v; if (['fuerte', 'gafas', 'barba'].includes(k)) v = v === '1'; P[k] = v; sPop(); marca(); alCambiar(P, k);
  });
  marca();
}
const mismaPersona = (A, B) => ['alt', 'fuerte', 'edad', 'largo', 'tipo', 'pc', 'oc', 'gafas', 'barba'].every(k => A[k] === B[k]);
