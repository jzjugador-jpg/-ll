
/* ════════════════════════════════════════════════════════════════
   CLASE 2 · LOS COLORES Y LA CONCORDANCIA
   (todo lo de arriba es de la clase 1, copiado tal cual)
   ════════════════════════════════════════════════════════════════ */
const COL = {
  rojo:     { f: ['rojo', 'roja', 'rojos', 'rojas'], h: '#FF3B3B', e: '🍓', en: 'red' },
  amarillo: { f: ['amarillo', 'amarilla', 'amarillos', 'amarillas'], h: '#FFE03B', e: '🍌', en: 'yellow' },
  negro:    { f: ['negro', 'negra', 'negros', 'negras'], h: '#2A2A3E', e: '🎩', en: 'black' },
  blanco:   { f: ['blanco', 'blanca', 'blancos', 'blancas'], h: '#FFFFFF', e: '☁️', en: 'white' },
  azul:     { f: ['azul', 'azul', 'azules', 'azules'], h: '#2F7BFF', e: '💧', en: 'blue' },
  verde:    { f: ['verde', 'verde', 'verdes', 'verdes'], h: '#22C55E', e: '🐸', en: 'green' },
  rosa:     { f: ['rosa', 'rosa', 'rosas', 'rosas'], h: '#FF8FC8', e: '🌸', en: 'pink' },
  naranja:  { f: ['naranja', 'naranja', 'naranjas', 'naranjas'], h: '#FF8A1C', e: '🍊', en: 'orange' }
};
const COLS = Object.keys(COL);
/* dos palabras de regalo, solo para el espejo (personas de verdad) */
const BONUS = {
  marrón: { f: ['marrón', 'marrón', 'marrones', 'marrones'], h: '#8B5A2B', e: '🍫', en: 'brown' },
  rubio:  { f: ['rubio', 'rubia', 'rubios', 'rubias'], h: '#F2C94C', e: '🌾', en: 'blond' }
};
const GRIS = '#E4E1EE';
const colDe = c => COL[c] || BONUS[c];
const cambia = c => colDe(c).f[0] !== colDe(c).f[1];
const ix = k => (P[k].n === 'p' ? 2 : 0) + (P[k].g === 'f' ? 1 : 0);
const cForma = (k, c) => colDe(c).f[ix(k)];

/* pinta la terminación: -o azul, -a rosa, -s con borde, las que no cambian con puntos */
function marcaLista(lista, i) {
  const w = lista[i], base = lista[0], varia = lista[0] !== lista[1];
  if (varia) {
    const raiz = base.slice(0, -1), v = w.charAt(raiz.length), resto = w.slice(raiz.length + 1);
    return raiz + '<span class="tv tv-' + v + '">' + v + '</span>' + (resto ? '<span class="ts">' + resto + '</span>' : '');
  }
  if (i < 2) return '<span class="fijo">' + w + '</span>';
  if (w.indexOf(base) === 0) return '<span class="fijo">' + base + '</span><span class="ts">' + w.slice(base.length) + '</span>';
  return '<span class="fijo">' + w.slice(0, -2) + '</span><span class="ts">es</span>';   // marrón → marrones
}
const marcaCol = (k, c) => '<span class="adjc" style="--h:' + colDe(c).h + '">' + marcaLista(colDe(c).f, ix(k)) + '</span>';
const marcaTam = (k, a) => '<span class="adj">' + marcaLista(ADJ[a], ix(k)) + '</span>';
const fraseCol = (k, c, a) => palabra(k) + ' ' + marcaCol(k, c) + (a ? ' y ' + marcaTam(k, a) : '');
const textoCol = (k, c, a) => P[k].t + ' ' + cForma(k, c) + (a ? ' y ' + forma(k, a) : '');
const bola = c => '<i style="--h:' + colDe(c).h + '"></i>';
const yLista = arr => arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];

/* Plim se puede pintar: cada pieza de color de la clase 1 recibe data-f */
function pintable(pl) {
  ORDEN.forEach(k => $$('.part[data-part="' + k + '"] [fill="' + P[k].c + '"]', pl.svg).forEach(el => { el.dataset.f = k; }));
  pl.col = {};
  pl.pinta = (k, c, mudo) => {
    if (c) pl.col[k] = c; else delete pl.col[k];
    $$('[data-f="' + k + '"]', pl.svg).forEach(el => el.setAttribute('fill', c ? colDe(c).h : GRIS));
    if (!mudo) { tono(500, 900, .14, 'triangle', .16); pl.efecto(k, 'brillo'); }
  };
  pl.sinColor = () => ORDEN.forEach(k => pl.pinta(k, null, true));
  pl.colores = obj => { pl.sinColor(); Object.keys(obj).forEach(k => pl.pinta(k, obj[k], true)); };
  pl.original = () => ORDEN.forEach(k => $$('[data-f="' + k + '"]', pl.svg).forEach(el => el.setAttribute('fill', P[k].c)));
  return pl;
}
const nuevoPlim = (cont, opts) => { const pl = pintable(crearPlim(cont, opts)); pl.sinColor(); return pl; };
function cfgColor(n) { const c = {}; baraja(ORDEN).slice(0, n).forEach(k => c[k] = azar(COLS)); return c; }
const igualCol = (a, b) => iguales(a, b);

/* cara de Plim en los bocadillos (con sus colores de siempre) */
$$('.charla .cara').forEach(c => { c.innerHTML = plimSVG(); });

/* ════════ NAVEGACIÓN ════════ */
const ACTS = [
  { id: 'b1', e: '🪣', t: 'Los botes de pintura', d: 'Toca y pinta', min: 6, c: '#FFD23F' },
  { id: 'b2', e: '🔄', t: 'Unos cambian, otros no', d: 'El gran truco', min: 5, c: '#3EA0FF' },
  { id: 'b3', e: '🌧️', t: 'La lluvia de colores', d: '¡Atrapa la buena!', min: 4, c: '#2EC4B6' },
  { id: 'b4', e: '🖌️', t: 'Pinta a Plim', d: 'Tú dices, el profe pinta', min: 7, c: '#FF6FB5' },
  { id: 'b5', e: '🎰', t: 'La tragaperras', d: 'Gira y dilo', min: 6, c: '#FF5A5F' },
  { id: 'b6', e: '⭕', t: 'Tres en raya', d: 'Contra el profe', min: 7, c: '#7ED957' },
  { id: 'b7', e: '🃏', t: 'Memoria de colores', d: 'Encuentra las parejas', min: 4, c: '#FF9F1C' },
  { id: 'b8', e: '🪞', t: 'El espejo mágico', d: 'Personas de verdad', min: 5, c: '#C8B6FF' },
  { id: 'b9', e: '👾', t: 'Tu monstruo de colores', d: 'Créalo y preséntalo', min: 7, c: '#9B6BFF' }
];
const INIT = {};
let salir = null;
function ir(id) {
  if (salir) { salir(); salir = null; }
  try { speechSynthesis.cancel(); } catch (e) {}
  $$('.pant').forEach(s => s.classList.remove('on'));
  $('#p-' + id).classList.add('on');
  scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' });
  if (id === 'menu') pintaMenu();
  if (id === 'cert') pintaCert();
  if (INIT[id]) INIT[id]();
}
$$('.pant[data-t]').forEach(s => {
  const b = document.createElement('div'); b.className = 'actbar';
  b.innerHTML = '<button class="volver">← Menú</button><h2>' + s.dataset.t + '</h2><div class="prog"><span class="cuenta">0 / ' + s.dataset.n + '</span><span class="pista"><i></i></span></div>';
  s.prepend(b);
});
$$('.volver').forEach(b => b.onclick = () => ir('menu'));
function prog(id, n) {
  const s = $('#p-' + id), tot = +s.dataset.n;
  s.querySelector('.cuenta').textContent = n + ' / ' + tot;
  s.querySelector('.pista i').style.width = (n / tot * 100) + '%';
}
function cerrar(id) {
  sEstrella(); confeti(28, ['⭐', '🎨', '🖌️', '🌈', '✨']); elogio('¡Estrella!');
  if (!S.hechas[id]) { S.hechas[id] = true; S.est++; $('#est').textContent = S.est; const ch = $('#chip'); ch.classList.remove('salta'); void ch.offsetWidth; ch.classList.add('salta'); }
  const t = setTimeout(() => { if ($('#p-' + id).classList.contains('on')) ir('menu'); }, 2200);
  const prev = salir; salir = () => { clearTimeout(t); if (prev) prev(); };
}
function pintaMenu() {
  const m = $('#menu'); m.innerHTML = '';
  ACTS.forEach((a, i) => {
    const b = document.createElement('button');
    b.className = 'tarjeta' + (S.hechas[a.id] ? ' hecha' : ''); b.style.background = a.c; b.style.animationDelay = (i * .05) + 's';
    b.innerHTML = '<span class="min">' + a.min + ' min</span><span class="e" style="animation-delay:' + (i * .2) + 's">' + a.e + '</span><b>' + (i + 1) + '. ' + a.t + '</b><span class="d">' + a.d + '</span>';
    b.onclick = () => { sPop(); ir(a.id); };
    m.appendChild(b);
  });
  const abierto = S.est >= 9 || S.forzado;
  const c = document.createElement('button'); c.className = 'tarjeta especial' + (abierto ? '' : ' candado');
  c.innerHTML = '<span class="e">' + (abierto ? '🏆' : '🔒') + '</span><b>Certificado</b><span class="d">' + (abierto ? '¡Ya puedes abrirlo!' : 'Se abre con 9 ⭐') + '</span>';
  c.onclick = () => { if (abierto) ir('cert'); else { sMal(); habla('Te faltan ' + (9 - S.est) + ' estrellas'); } };
  m.appendChild(c);
  const p = document.createElement('button'); p.className = 'tarjeta especial';
  p.innerHTML = '<span class="e">📋</span><b>Plan de clase</b><span class="d">Para el profe</span>';
  p.onclick = () => ir('plan'); m.appendChild(p);
  const n = S.est;
  $('#bm').innerHTML = (n === 0 ? '¡Elige un juego! Cada juego me devuelve una estrella ⭐' : n < 9 ? '¡Ya tengo ' + n + ' estrella' + (n > 1 ? 's' : '') + '! ¿Seguimos?' : '¡Tengo todos mis colores! Abre tu certificado 🏆') +
    '<span class="en">' + (n === 0 ? 'Pick a game! Each game gives me back a star.' : n < 9 ? 'Shall we go on?' : 'Open your certificate!') + '</span>';
  $('#bm').classList.remove('pop'); void $('#bm').offsetWidth; $('#bm').classList.add('pop');
}
function bocadillo(id, es, en, voz) {
  const b = $(id); b.innerHTML = es + '<span class="en">' + (en || '') + '</span>';
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  if (voz !== false) habla(es);
}

/* cabecera */
$('#b-profe').onclick = function () { const on = document.body.classList.toggle('profe-on'); this.setAttribute('aria-pressed', on); };
$('#b-en').onclick = function () { const on = document.body.classList.toggle('en-on'); this.setAttribute('aria-pressed', on); };
$('#b-son').onclick = function () { S.sonido = !S.sonido; this.setAttribute('aria-pressed', S.sonido); this.textContent = S.sonido ? '🔊' : '🔇'; };
$('#nombre').addEventListener('input', e => S.nombre = e.target.value.trim());
$('#c-forzar').onclick = () => { S.forzado = true; ir('cert'); };

/* ════════ INICIO: Plim pierde y recupera colores ════════ */
(function () {
  const t = $('#titulo'), txt = t.textContent; t.innerHTML = '';
  Array.from(txt).forEach((l, i) => { const s = document.createElement('span'); s.textContent = l === ' ' ? ' ' : l; s.style.color = PAL[i % PAL.length]; s.style.animationDelay = (i * .08) + 's'; if (l === ' ') s.style.width = '.3em'; t.appendChild(s); });
  const pl = nuevoPlim($('#plim-inicio'));
  let k = 0;
  setInterval(() => {
    if (!$('#p-inicio').classList.contains('on')) return;
    k++;
    if (k % 9 === 0) { pl.sinColor(); tono(900, 120, .4, 'sawtooth', .08); return; }
    const p = azar(ORDEN); pl.pinta(p, azar(COLS), true); pl.efecto(p, 'wig');
  }, 1100);
  pl.onTap(p => { const c = azar(COLS); pl.pinta(p, c); habla(textoCol(p, c)); });
  $('#b-probar').onclick = () => { sOk(); habla('¡Socorro! Un rayo me ha quitado los colores. ¿Me ayudas?'); };
  $('#b-vamos').onclick = () => { ac(); habla(S.nombre ? '¡Hola, ' + S.nombre + '! ¡Devuélveme mis colores!' : '¡Devuélveme mis colores!'); ir('menu'); };
  $('#cara-menu').innerHTML = plimSVG();
})();

/* ════════ 1 · LOS BOTES DE PINTURA ════════ */
INIT.b1 = function () {
  const pl = nuevoPlim($('#plim-b1')), vistos = new Set();
  let libres = baraja(ORDEN);
  prog('b1', 0); $('#b1-info').innerHTML = '<div class="msg" style="color:#7B76A8">👆 Toca un bote</div>';
  const cont = $('#b1-botes'); cont.innerHTML = '';
  COLS.forEach(c => {
    const b = document.createElement('button'); b.className = 'bote'; b.style.setProperty('--h', COL[c].h);
    b.innerHTML = '<span class="lata"><i></i></span><b>' + c + '</b>';
    b.onclick = () => {
      if (!libres.length) libres = baraja(ORDEN);
      const k = libres.pop();
      b.classList.remove('vuelca'); void b.offsetWidth; b.classList.add('vuelca');
      pl.pinta(k, c); pl.efecto(k, 'wig'); confeti(6, [COL[c].e, '🎨']);
      bocadillo('#b1-bo', '¡Tengo ' + fraseCol(k, c) + '!', 'I have a ' + COL[c].en + ' ' + sinArt(k) + '!', false);
      habla('¡Tengo ' + textoCol(k, c) + '!');
      const f = COL[c].f;
      $('#b1-info').innerHTML =
        '<div class="formas">' + ['el pelo', 'la nariz', 'los ojos', 'las orejas'].map((ej, i) => '<div class="forma">' + marcaLista(f, i) + '<small>' + ej + '</small></div>').join('') + '</div>' +
        (cambia(c) ? '<span class="sello" style="background:#E3F2FF">🔄 ¡Cambia!</span>' : '<span class="sello" style="background:#FFF0F7">🔒 No cambia</span>');
      if (!vistos.has(c)) { vistos.add(c); b.classList.add('visto'); prog('b1', vistos.size); if (vistos.size === 8) setTimeout(() => cerrar('b1'), 1800); }
    };
    cont.appendChild(b);
  });
};

/* ════════ 2 · UNOS CAMBIAN, OTROS NO ════════ */
INIT.b2 = function () {
  const orden = baraja(COLS); let i = 0, bloq = false;
  $('#b2-dsi').innerHTML = ''; $('#b2-dno').innerHTML = ''; $('#b2-msg').textContent = ''; prog('b2', 0);
  function muestra() {
    const c = orden[i]; bloq = false;
    const k = $('#b2-carta'); k.className = 'carta-color'; k.style.setProperty('--h', COL[c].h);
    k.innerHTML = '<i></i>' + c; $('#b2-ej').innerHTML = ''; habla(c);
  }
  function resp(dice) {
    if (bloq) return; const c = orden[i];
    if (dice === cambia(c)) {
      bloq = true; sOk(); elogio();
      $('#b2-carta').classList.add('vuela');
      $('#b2-ej').innerHTML = palabra('pelo') + ' ' + marcaCol('pelo', c) + ' · ' + palabra('nariz') + ' ' + marcaCol('nariz', c);
      habla('el pelo ' + COL[c].f[0] + ', la nariz ' + COL[c].f[1]);
      const s = document.createElement('span'); s.style.background = c === 'negro' ? '#fff' : COL[c].h; s.style.borderBottom = '8px solid ' + COL[c].h;
      s.textContent = cambia(c) ? COL[c].f[0] + ' → ' + COL[c].f[1] : COL[c].f[0] + ' = ' + COL[c].f[1];
      $(cambia(c) ? '#b2-dsi' : '#b2-dno').appendChild(s);
      i++; prog('b2', i);
      $('#b2-msg').textContent = cambia(c) ? '¡Sí! Termina en -o: cambia.' : '¡Eso es! No termina en -o: no cambia.';
      if (i < orden.length) setTimeout(muestra, 2300); else setTimeout(() => cerrar('b2'), 2000);
    } else {
      sMal(); const b = $(dice ? '#b2-si' : '#b2-no'); b.style.animation = 'fallo .4s'; setTimeout(() => b.style.animation = '', 450);
      $('#b2-msg').textContent = '¡Mira cómo termina! ¿Termina en -o?';
    }
  }
  $('#b2-si').onclick = () => resp(true); $('#b2-no').onclick = () => resp(false);
  muestra();
};

/* ════════ 3 · LA LLUVIA ════════ */
INIT.b3 = function () {
  const cielo = $('#b3-cielo'); $$('.gota', cielo).forEach(g => g.remove());
  $('#b3-start').style.display = 'grid'; $('#b3-msg').textContent = ''; prog('b3', 0);
  const pl = nuevoPlim($('#b3-plim'), { estatico: true });
  let ronda = 0, gotas = [], raf = 0, vivo = true, k, c, buena, bloq = false;
  function prepara() {
    k = azar(ORDEN); c = azar(COLS); buena = cForma(k, c); bloq = false;
    pl.colores({ [k]: c }); pl.efecto(k, 'wig');
    $('#b3-frase').innerHTML = palabra(k) + ' <span class="adjc" style="--h:' + COL[c].h + '">❓</span>';
    habla(P[k].t + '…');
    let ops = Array.from(new Set(COL[c].f));
    while (ops.length < 4) { const o = cForma(k, azar(COLS.filter(x => x !== c))); if (!ops.includes(o)) ops.push(o); }
    ops = baraja(ops);
    gotas.forEach(g => g.el.remove()); gotas = [];
    const W = cielo.clientWidth;
    ops.forEach((o, n) => {
      const el = document.createElement('button'); el.className = 'gota'; el.textContent = o;
      cielo.appendChild(el);
      const x = 12 + n * ((W - 24) / ops.length);
      el.style.left = Math.min(x, W - el.offsetWidth - 10) + 'px';
      const g = { el, y: -60 - n * 55 - Math.random() * 50, v: 1.1 + Math.random() * .9 + ronda * .12, o };
      el.onclick = () => toca(g); gotas.push(g);
    });
  }
  function toca(g) {
    if (bloq) return;
    if (g.o === buena) {
      bloq = true; sPop(); sOk(); g.el.classList.add('boom'); elogio();
      $('#b3-frase').innerHTML = fraseCol(k, c); habla(textoCol(k, c));
      ronda++; prog('b3', ronda);
      if (ronda >= 8) { vivo = false; setTimeout(() => cerrar('b3'), 1400); }
      else setTimeout(prepara, 1500);
    } else { sMal(); g.el.classList.add('mal'); g.v = 9; setTimeout(() => g.el.classList.remove('mal'), 600); $('#b3-msg').textContent = 'Mira: ' + P[k].t.split(' ')[0].toUpperCase() + '…'; }
  }
  function bucle() {
    if (!vivo) return;
    const H = cielo.clientHeight;
    gotas.forEach(g => { g.y += REDUCE ? g.v * .5 : g.v; if (g.y > H - 70) { g.y = -70; g.v = Math.min(g.v, 2.4); } g.el.style.transform = 'translateY(' + g.y + 'px)'; });
    raf = requestAnimationFrame(bucle);
  }
  $('#b3-go').onclick = () => { $('#b3-start').style.display = 'none'; ac(); prepara(); bucle(); };
  salir = () => { vivo = false; cancelAnimationFrame(raf); };
};

/* ════════ mandos: parte + (tamaño) + color ════════ */
function montaPintor(cont, pl, opts, alCambiar) {
  let sel = null;
  cont.innerHTML = '<div class="partes"></div>' + (opts.tam ? '<div class="abtns"></div>' : '') + '<div class="cbtns"></div>' +
    '<div style="margin-top:12px"><button class="hbtn rs" style="color:var(--tinta);background:#F0ECFF;border-color:#CFC8EE">🔄 Borrar todo</button></div>';
  const partes = cont.querySelector('.partes'), abtns = cont.querySelector('.abtns'), cbtns = cont.querySelector('.cbtns');
  ORDEN.forEach(p => {
    const b = document.createElement('button'); b.className = 'pbtn'; b.style.background = P[p].c; b.textContent = P[p].e + ' ' + sinArt(p);
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => { sel = p; $$('.pbtn', partes).forEach(x => x.setAttribute('aria-pressed', x === b)); pl.efecto(p, 'wig'); sPop(); pinta(); };
    partes.appendChild(b);
  });
  function pinta() {
    cbtns.innerHTML = '';
    COLS.forEach(c => {
      const b = document.createElement('button'); b.className = 'cbtn'; b.style.setProperty('--h', COL[c].h);
      b.innerHTML = bola(c) + (sel ? cForma(sel, c) : c); b.disabled = !sel;
      b.onclick = () => { pl.pinta(sel, c); alCambiar(sel); };
      cbtns.appendChild(b);
    });
    if (abtns) {
      abtns.innerHTML = '';
      ['grande', 'pequeño', 'largo', 'corto'].forEach(a => {
        const b = document.createElement('button'); b.className = 'abtn';
        b.textContent = sel ? forma(sel, a) : a; b.disabled = !sel || !ADJ_DE[P[sel].tipo].includes(a);
        b.onclick = () => { pl.set(sel, pl.st[sel] === a ? null : a); pl.efecto(sel, 'brillo'); alCambiar(sel); };
        abtns.appendChild(b);
      });
    }
  }
  pinta();
  cont.querySelector('.rs').onclick = () => { pl.sinColor(); pl.reset(); sBoing(false); alCambiar(null); };
}

/* ════════ 4 · PINTA A PLIM (el alumno dicta) ════════ */
INIT.b4 = function () {
  const pl = nuevoPlim($('#plim-b4')); const TAMS = [2, 3, 3, 4];
  let r = 0, meta = null, metaPl = null, hecho = false;
  prog('b4', 0); $('#b4-msg').textContent = '';
  function nueva() {
    hecho = false; meta = cfgColor(TAMS[r]); pl.sinColor();
    $('#b4-meta').innerHTML = '<div class="mini-plim" id="b4-mini" style="margin:0 auto"></div>';
    metaPl = nuevoPlim($('#b4-mini'), { estatico: true }); metaPl.colores(meta);
    $('#b4-dicho').innerHTML = ''; $('#b4-orden').textContent = 'Ronda ' + (r + 1) + ': ' + TAMS[r] + ' colores';
  }
  function revisa() {
    $('#b4-dicho').innerHTML = ORDEN.filter(k => pl.col[k]).map(k => '<div>' + (meta[k] === pl.col[k] ? '✅ ' : '🤔 ') + fraseCol(k, pl.col[k]) + '</div>').join('');
    if (!hecho && igualCol(pl.col, meta)) {
      hecho = true; r++; prog('b4', r); sOk(); elogio(); confeti(14, ['🎨', '🖌️', '⭐']);
      bocadillo('#b4-bo', '¡Soy igual que el modelo!', "I'm just like the model!");
      if (r >= 4) setTimeout(() => cerrar('b4'), 1500); else setTimeout(nueva, 2200);
    }
  }
  montaPintor($('#b4-mandos'), pl, { tam: false }, revisa);
  bocadillo('#b4-bo', 'Mira el modelo. Díselo al profe: él pinta, tú mandas.', 'Look at the model. Tell your teacher what to paint.', false);
  nueva();
};

/* ════════ 5 · LA TRAGAPERRAS ════════ */
INIT.b5 = function () {
  const pl = nuevoPlim($('#plim-b5')); let r = 0, girando = false, actual = null;
  prog('b5', 0); $('#b5-botones').style.display = 'none'; $('#b5-sol').innerHTML = ''; $('#b5-msg').textContent = '';
  $('#b5-molde').innerHTML = 'Plim tiene… ❓';
  const ADJS = ['grande', 'pequeño', 'largo', 'corto'], REP = 6;
  function llena(id, items) { $(id).innerHTML = items.map(x => '<div>' + x + '</div>').join(''); $(id).style.transition = 'none'; $(id).style.transform = 'translateY(0)'; }
  const htmlParte = k => '<span class="ic">' + P[k].e + '</span>' + P[k].t;
  const htmlCol = c => '<span class="bola" style="--h:' + COL[c].h + '"></span>' + c;
  const htmlTam = a => '<span class="ic">' + ({ grande: '🐘', pequeño: '🐭', largo: '🦒', corto: '✂️' })[a] + '</span>' + a;
  function rueda(id, items, fin, dur) {
    const lista = []; for (let n = 0; n < REP; n++) lista.push(...baraja(items)); lista.push(fin);
    llena(id, lista);
    const el = $(id), h = el.parentNode.clientHeight;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.transition = 'transform ' + (REDUCE ? .01 : dur) + 's cubic-bezier(.15,.85,.25,1.05)';
      el.style.transform = 'translateY(' + (-(lista.length - 1) * h) + 'px)';
    }));
  }
  llena('#r0', ['<span class="ic">❓</span>']); llena('#r1', ['<span class="ic">❓</span>']); llena('#r2', ['<span class="ic">❓</span>']);
  $('#b5-gira').onclick = () => {
    if (girando || r >= 6) return; girando = true; $('#b5-botones').style.display = 'none'; $('#b5-sol').innerHTML = ''; $('#b5-msg').textContent = '';
    const k = azar(ORDEN), c = azar(COLS), a = azar(ADJ_DE[P[k].tipo]); actual = { k, c, a };
    pl.sinColor(); pl.reset();
    rueda('#r0', ORDEN.map(htmlParte), htmlParte(k), 1.3);
    rueda('#r1', COLS.map(htmlCol), htmlCol(c), 1.8);
    rueda('#r2', ADJS.map(htmlTam), htmlTam(a), 2.3);
    let t = 0; const tic = setInterval(() => { sTic(); if (++t > 20) clearInterval(tic); }, 100);
    setTimeout(() => {
      girando = false; sBoing(true);
      pl.pinta(k, c, true); pl.set(k, a); pl.efecto(k, 'wig');
      $('#b5-molde').innerHTML = 'Plim tiene ' + palabra(k) + ' <span class="adjc" style="--h:' + COL[c].h + '">…</span> y <span class="adj">…</span>';
      $('#b5-botones').style.display = '';
      habla('¡Dilo tú!');
    }, REDUCE ? 200 : 2500);
  };
  $('#b5-ok').onclick = () => {
    if (!actual) return; const { k, c, a } = actual; actual = null;
    $('#b5-sol').innerHTML = 'Plim tiene ' + fraseCol(k, c, a) + '.'; habla('Plim tiene ' + textoCol(k, c, a));
    sOk(); elogio(); r++; prog('b5', r); $('#b5-botones').style.display = 'none';
    if (r >= 6) setTimeout(() => cerrar('b5'), 1800); else $('#b5-msg').textContent = '¡Otra vez a la palanca! 🎰';
  };
  $('#b5-otra').onclick = () => { sMal(); $('#b5-msg').textContent = 'Mira las letras de colores: ¿el, la, los o las?'; };
  $('#b5-ver').onclick = () => { if (actual) $('#b5-sol').innerHTML = '👀 ' + fraseCol(actual.k, actual.c, actual.a); };
};

/* ════════ 6 · TRES EN RAYA CONTRA EL PROFE ════════ */
INIT.b6 = function () {
  let partidas = 0, tab, celdas, turno, sel = null, fin = false;
  const sc = { a: 0, p: 0 };
  $('#b6-na').textContent = S.nombre || 'Alumno'; $('#b6-sa').textContent = 0; $('#b6-sp').textContent = 0; prog('b6', 0);
  const LINEAS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function nueva() {
    tab = Array(9).fill(null); fin = false; sel = null; turno = partidas % 2 === 0 ? 'a' : 'p';
    const usadas = new Set(); celdas = [];
    while (celdas.length < 9) { const k = azar(ORDEN), c = azar(COLS); if (!usadas.has(k + c)) { usadas.add(k + c); celdas.push({ k, c }); } }
    $('#b6-tab').innerHTML = celdas.map((x, i) => '<button class="celda" data-i="' + i + '" style="--h:' + COL[x.c].h + '"><span class="blob"></span><span class="ic">' + P[x.k].e + '</span></button>').join('');
    $$('.celda').forEach(b => b.onclick = () => elige(+b.dataset.i));
    pintaTurno(); $('#b6-frase').innerHTML = ''; $('#b6-btns').innerHTML = ''; $('#b6-msg').textContent = '';
  }
  function pintaTurno() {
    $('#b6-turno').innerHTML = turno === 'a' ? '⭐ Te toca: elige una casilla y dilo' : '🔵 Turno del profe: ¡escucha bien!';
  }
  function elige(i) {
    if (fin || tab[i]) return; sel = i; sPop();
    $$('.celda').forEach(b => b.classList.toggle('sel', +b.dataset.i === i));
    const x = celdas[i];
    $('#b6-frase').innerHTML = palabra(x.k) + ' <span class="adjc" style="--h:' + COL[x.c].h + '">…?</span>';
    $('#b6-btns').innerHTML = turno === 'a'
      ? '<button class="op" id="b6-ok" style="background:var(--ok);color:#fff">✓ ¡Lo dijo!</button><button class="op" id="b6-no">✗ Uy…</button>'
      : '<button class="op" id="b6-ok" style="background:#3EA0FF;color:#fff">✓ El profe lo dijo bien</button><button class="op" id="b6-no">🕵️ ¡Me ha pillado!</button>';
    $('#b6-ok').onclick = () => resuelve(true); $('#b6-no').onclick = () => resuelve(false);
  }
  function resuelve(bien) {
    const x = celdas[sel]; let quien = null;
    if (turno === 'a') quien = bien ? 'a' : null; else quien = bien ? 'p' : 'a';
    $('#b6-frase').innerHTML = fraseCol(x.k, x.c); habla(textoCol(x.k, x.c));
    if (quien) {
      tab[sel] = quien; const b = $('.celda[data-i="' + sel + '"]');
      b.insertAdjacentHTML('beforeend', '<span class="marca-' + (quien === 'a' ? 'x' : 'o') + '">' + (quien === 'a' ? '★' : '●') + '</span>');
      quien === 'a' ? (sOk(), (turno === 'p' ? elogio('¡Pillado!') : 0)) : sBoing(false);
    } else sMal();
    $$('.celda').forEach(c => c.classList.remove('sel')); $('#b6-btns').innerHTML = ''; sel = null;
    const g = LINEAS.find(l => tab[l[0]] && tab[l[0]] === tab[l[1]] && tab[l[1]] === tab[l[2]]);
    if (g || tab.every(Boolean)) {
      fin = true; partidas++;
      if (g) { sc[tab[g[0]]]++; g.forEach(i => $('.celda[data-i="' + i + '"]').style.background = '#FFF3B0'); }
      $('#b6-sa').textContent = sc.a; $('#b6-sp').textContent = sc.p; prog('b6', partidas);
      const txt = !g ? '¡Empate!' : tab[g[0]] === 'a' ? '¡Has ganado tú! 🏆' : '¡Gana el profe! 😎';
      $('#b6-turno').innerHTML = txt; elogio(!g ? '¡Empate!' : tab[g[0]] === 'a' ? '¡Ganas!' : '¡Uy!'); confeti(16);
      if (partidas >= 2) setTimeout(() => cerrar('b6'), 2000);
      else $('#b6-btns').innerHTML = '<button class="big" id="b6-otra">Otra partida ▶</button>', $('#b6-otra').onclick = nueva;
      return;
    }
    turno = turno === 'a' ? 'p' : 'a'; pintaTurno();
  }
  nueva();
};

/* ════════ 7 · MEMORIA ════════ */
INIT.b7 = function () {
  const partes = baraja(ORDEN).slice(0, 6), pares = partes.map(k => ({ k, c: azar(COLS) }));
  const cartas = baraja(pares.flatMap((p, i) => [{ i, t: 'img' }, { i, t: 'txt' }]));
  let abiertas = [], hechas = 0, bloq = false, intentos = 0;
  prog('b7', 0); $('#b7-msg').textContent = '';
  $('#b7-mem').innerHTML = cartas.map((x, n) => {
    const p = pares[x.i];
    return '<button class="mcarta" data-n="' + n + '"><span class="cara2 dorso">🎨</span><span class="cara2 frente">' +
      (x.t === 'img' ? '<span class="blobm" style="--h:' + COL[p.c].h + '">' + P[p.k].e + '</span>' : '<span class="tx">' + fraseCol(p.k, p.c) + '</span>') + '</span></button>';
  }).join('');
  $$('.mcarta').forEach(b => b.onclick = () => {
    if (bloq || b.classList.contains('vuelta') || b.classList.contains('hecha')) return;
    b.classList.add('vuelta'); sPop(); abiertas.push(+b.dataset.n);
    const x = cartas[+b.dataset.n]; if (x.t === 'txt') habla(textoCol(pares[x.i].k, pares[x.i].c));
    if (abiertas.length < 2) return;
    intentos++; const [a, c] = abiertas; abiertas = [];
    if (cartas[a].i === cartas[c].i) {
      [a, c].forEach(n => { const e = $('.mcarta[data-n="' + n + '"]'); e.classList.remove('vuelta'); e.classList.add('hecha'); });
      hechas++; prog('b7', hechas); sOk(); elogio();
      const p = pares[cartas[a].i]; habla(textoCol(p.k, p.c));
      $('#b7-msg').textContent = hechas + ' parejas · ' + intentos + ' intentos';
      if (hechas === 6) setTimeout(() => cerrar('b7'), 1600);
    } else { bloq = true; setTimeout(() => { [a, c].forEach(n => $('.mcarta[data-n="' + n + '"]').classList.remove('vuelta')); bloq = false; }, 1100); }
  });
};

/* ════════ 8 · EL ESPEJO (personas de verdad) ════════ */
const PERSONA_PIEL = ['#F8D7B8', '#E0AC7E', '#B47A4E', '#7A4B2A'];
function personaSVG() {
  const T = 'stroke="#1D2A35" stroke-width="5" stroke-linejoin="round"';
  return '<svg viewBox="0 0 240 260" role="img" aria-label="una persona">' +
    '<path d="M40 260 Q44 196 120 192 Q196 196 200 260 Z" fill="#7ED957" ' + T + '/>' +
    '<path data-p="pelo" d="M58 120 Q48 40 120 34 Q192 40 182 120 L176 160 L64 160 Z" fill="#2A2A3E" ' + T + '/>' +
    '<ellipse data-p="piel" cx="58" cy="122" rx="12" ry="18" fill="#F8D7B8" ' + T + '/><ellipse data-p="piel" cx="182" cy="122" rx="12" ry="18" fill="#F8D7B8" ' + T + '/>' +
    '<ellipse data-p="piel" cx="120" cy="118" rx="62" ry="72" fill="#F8D7B8" ' + T + '/>' +
    '<path data-p="pelo" d="M60 100 Q70 44 120 46 Q172 44 180 100 Q150 70 118 78 Q90 70 60 100 Z" fill="#2A2A3E" ' + T + '/>' +
    '<g class="blink" style="transform-origin:120px 118px"><ellipse cx="96" cy="118" rx="15" ry="11" fill="#fff" ' + T + '/><circle data-p="ojos" cx="96" cy="118" r="7" fill="#8B5A2B"/><circle cx="96" cy="118" r="3" fill="#111"/>' +
    '<ellipse cx="144" cy="118" rx="15" ry="11" fill="#fff" ' + T + '/><circle data-p="ojos" cx="144" cy="118" r="7" fill="#8B5A2B"/><circle cx="144" cy="118" r="3" fill="#111"/></g>' +
    '<path d="M120 126 Q114 146 124 148" fill="none" stroke="#1D2A35" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M100 162 Q120 178 140 162" fill="none" stroke="#1D2A35" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="84" cy="146" r="9" fill="#FF8FB1" opacity=".5"/><circle cx="156" cy="146" r="9" fill="#FF8FB1" opacity=".5"/></svg>';
}
INIT.b8 = function () {
  const QUIEN = [['yo', '🙋 Yo'], ['mi madre', '👩 Mi madre'], ['mi padre', '👨 Mi padre'], ['mi hermano', '👦 Mi hermano'], ['mi hermana', '👧 Mi hermana'], ['mi mejor amigo', '🧒 Mi mejor amigo'], ['mi mejor amiga', '🧒 Mi mejor amiga']];
  const PELO = ['negro', 'marrón', 'rubio', 'rojo', 'blanco'], OJOS = ['marrón', 'azul', 'verde', 'negro'];
  let quien = 'yo', pelo = 'negro', ojos = 'marrón', hechos = new Set();
  prog('b8', 0); $('#b8-msg').textContent = '';
  $('#b8-persona').innerHTML = personaSVG();
  const svg = $('#b8-persona svg');
  const pon = () => {
    $$('[data-p="pelo"]', svg).forEach(e => e.setAttribute('fill', colDe(pelo).h));
    $$('[data-p="ojos"]', svg).forEach(e => e.setAttribute('fill', colDe(ojos).h));
    const verbo = quien === 'yo' ? 'Tengo' : (quien.charAt(0).toUpperCase() + quien.slice(1)) + ' tiene';
    $('#b8-frase').innerHTML = verbo + ' ' + palabra('pelo') + ' ' + marcaCol('pelo', pelo) + ' y ' + palabra('ojos') + ' ' + marcaCol('ojos', ojos) + '.';
  };
  $('#b8-quien').innerHTML = QUIEN.map(q => '<button data-q="' + q[0] + '" class="' + (q[0] === quien ? 'on' : '') + '">' + q[1] + '</button>').join('');
  $$('#b8-quien button').forEach(b => b.onclick = () => { quien = b.dataset.q; $$('#b8-quien button').forEach(x => x.classList.toggle('on', x === b)); sPop(); pon(); });
  const fila = (lbl, lista, tipo) => '<div class="fila-sw"><span class="lbl">' + lbl + '</span>' + lista.map(c => '<button class="sw" data-t="' + tipo + '" data-c="' + c + '" style="--h:' + colDe(c).h + '"><i></i>' + c + '</button>').join('') + '</div>';
  $('#b8-sw').innerHTML = fila('👱 el pelo', PELO, 'pelo') + fila('👀 los ojos', OJOS, 'ojos') +
    '<div class="fila-sw"><span class="lbl">🙂</span>' + PERSONA_PIEL.map(p => '<button class="piel" data-piel="' + p + '" style="--h:' + p + '" aria-label="piel"></button>').join('') + '</div>';
  $$('#b8-sw .sw').forEach(b => b.onclick = () => {
    if (b.dataset.t === 'pelo') pelo = b.dataset.c; else ojos = b.dataset.c;
    $$('#b8-sw .sw[data-t="' + b.dataset.t + '"]').forEach(x => x.classList.toggle('on', x === b)); sPop(); pon();
  });
  $$('#b8-sw .piel').forEach(b => b.onclick = () => { $$('[data-p="piel"]', svg).forEach(e => e.setAttribute('fill', b.dataset.piel)); $$('#b8-sw .piel').forEach(x => x.classList.toggle('on', x === b)); });
  $('#b8-ok').onclick = () => {
    if (hechos.has(quien)) { $('#b8-msg').textContent = '¡Ya está! Elige a otra persona 👆'; sMal(); return; }
    hechos.add(quien); prog('b8', hechos.size); sOk(); elogio(); habla($('#b8-frase').textContent);
    $$('#b8-quien button').forEach(b => { if (hechos.has(b.dataset.q)) b.style.opacity = .45; });
    if (hechos.size >= 3) setTimeout(() => cerrar('b8'), 1800);
    else { $('#b8-msg').textContent = hechos.size === 1 ? '¡Muy bien! Ahora alguien de tu familia 👆' : '¡Genial! Ahora tu mejor amigo o amiga 👆'; bocadillo('#b8-bo', hechos.size === 1 ? '¿Y alguien de tu familia?' : '¿Y tu mejor amigo?', hechos.size === 1 ? 'And someone in your family?' : 'And your best friend?'); }
  };
  pon();
};

/* ════════ 9 · TU MONSTRUO DE COLORES ════════ */
INIT.b9 = function () {
  const pl = nuevoPlim($('#plim-b9'));
  $('#b9-crear').style.display = ''; $('#b9-presenta').style.display = 'none'; $('#b9-orden').textContent = 'Crea tu monstruo';
  prog('b9', 0); $('#b9-msg').textContent = 'Pinta al menos 4 partes';
  montaPintor($('#b9-mandos'), pl, { tam: true }, () => { const n = Object.keys(pl.col).length; $('#b9-msg').textContent = n + ' ' + (n === 1 ? 'parte pintada' : 'partes pintadas') + (n < 4 ? ' · faltan ' + (4 - n) : ' ✓'); });
  let cards = [], j = 0;
  $('#b9-listo').onclick = () => {
    const ks = ORDEN.filter(k => pl.col[k]);
    if (ks.length < 4) { sMal(); $('#b9-msg').textContent = '¡Pinta ' + (4 - ks.length) + ' más!'; return; }
    S.monsCol = Object.assign({}, pl.col); S.monstruo = Object.assign({}, pl.st); S.monsNombre = $('#b9-nombre').value.trim();
    $('#b9-crear').style.display = 'none'; $('#b9-presenta').style.display = ''; $('#b9-orden').textContent = '¡Preséntalo!';
    bocadillo('#b9-bo', (S.monsNombre ? '¡Hola, ' + S.monsNombre + '! ' : '¡Qué monstruo! ') + 'Dilo: «Mi monstruo tiene…»', 'Say it: "My monster has…"');
    cards = ks.slice(0, 4); j = 0;
    $('#b9-cards').innerHTML = cards.map(k => '<div class="prescard" style="background:' + P[k].c + '"><div style="font-size:2.2rem">' + P[k].e + '</div>' + P[k].t + ' <b>…?</b></div>').join('');
    marca();
  };
  function marca() { $$('#b9-cards .prescard').forEach((d, n) => { d.classList.toggle('ahora', n === j); d.classList.toggle('ok', n < j); }); $('#b9-pmsg').textContent = ''; }
  $('#b9-ok').onclick = () => {
    if (j >= cards.length) return;
    const k = cards[j], d = $$('#b9-cards .prescard')[j];
    d.innerHTML = '<div style="font-size:2.2rem">' + P[k].e + '</div>' + fraseCol(k, S.monsCol[k], S.monstruo[k]) + ' ✓';
    sOk(); confeti(8, ['🎨', '⭐']); pl.efecto(k, 'wig'); j++; prog('b9', j); marca();
    if (j >= cards.length) { $('#b9-pmsg').textContent = '¡Qué monstruo tan bonito!'; cerrar('b9'); }
  };
  $('#b9-otra').onclick = () => { sMal(); $('#b9-pmsg').textContent = 'Otra vez: mira la letra de color.'; };
};

/* ════════ CERTIFICADO ════════ */
function pintaCert() {
  $('#c-nom').textContent = S.nombre || '________';
  $('#c-est').textContent = S.est;
  $('#c-cols').innerHTML = COLS.map(c => '<span style="background:#fff;border-bottom:8px solid ' + COL[c].h + '">' + COL[c].e + ' ' + (cambia(c) ? COL[c].f[0] + ' / ' + COL[c].f[1] : COL[c].f[0]) + '</span>').join('');
  $('#c-partes').innerHTML = ORDEN.map(p => '<span style="background:' + P[p].c + '">' + P[p].e + ' ' + P[p].t + '</span>').join('');
  const m = $('#c-mons');
  if (S.monsCol) {
    const ks = ORDEN.filter(k => S.monsCol[k]);
    m.innerHTML = '<div id="c-svg"></div><div><b style="font-family:Fredoka;font-size:1.4rem">' + (S.monsNombre || 'Mi monstruo') + '</b><br>Tiene ' +
      yLista(ks.map(k => fraseCol(k, S.monsCol[k], S.monstruo[k]))) + '.</div>';
    const pl = nuevoPlim($('#c-svg'), { estatico: true }); pl.cfg(S.monstruo || {}); pl.colores(S.monsCol);
    m.style.display = '';
  } else m.style.display = 'none';
}

pintaMenu();
})();
</script>
</body>
</html>
