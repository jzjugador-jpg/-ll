
/* ════════ NAVEGACIÓN COMÚN (clases 3 y 4 de la ruta) ════════
   Una sola pantalla de actividad (#p-act) que cada actividad rellena;
   el número de estrellas sale de ACTS.length. */
$$('.charla .cara').forEach(c => { c.innerHTML = plimSVG(); });
let SALIR = null, TIMERS = [];
const N = () => ACTS.length;
function paraTodo() { TIMERS.forEach(t => { clearTimeout(t); clearInterval(t); cancelAnimationFrame(t); }); TIMERS = []; if (SALIR) { SALIR(); SALIR = null; } }
function ir(id) {
  paraTodo(); try { speechSynthesis.cancel(); } catch (e) {}
  $$('.pant').forEach(s => s.classList.remove('on')); $('#p-' + id).classList.add('on');
  scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' });
  if (id === 'menu') pintaMenu(); if (id === 'cert') pintaCert(); if (id === 'plan') $('#plan-caja').innerHTML = planHTML();
}
function abrir(id) {
  const a = ACTS.find(x => x.id === id); if (!a) return; ir('act'); const s = $('#p-act');
  s.innerHTML = '<div class="actbar"><button class="volver" onclick="ir(\'menu\')">← Menú</button><h2>' + (ACTS.indexOf(a) + 1) + ' · ' + a.t + '</h2><div class="prog"><span class="cuenta">0 / ' + a.n + '</span><span class="pista"><i></i></span></div></div>' +
    '<div class="charla"><div class="cara">' + plimSVG() + '</div><div class="bocadillo" id="bo">' + a.bo + '<span class="en">' + a.boEn + '</span></div></div>' +
    (a.orden ? '<div class="orden">' + a.orden + '</div>' : '') + '<div id="zona"></div>' +
    '<div class="nota-en">' + (a.en || '') + '</div><div class="profe">' + a.nota + '</div>';
  ACT = a; a.init($('#zona'));
}
let ACT = null;
window.ir = ir; window.abrir = abrir;
function prog(n) { const s = $('#p-act'), tot = ACT.n; s.querySelector('.cuenta').textContent = n + ' / ' + tot; s.querySelector('.pista i').style.width = (n / tot * 100) + '%'; }
function cerrar(msg) {
  const id = ACT.id; sEstrella(); confeti(28, typeof CONFE !== 'undefined' ? CONFE : ['⭐', '👓', '🧔', '💇', '✨']); elogio('¡Estrella!');
  if (!S.hechas[id]) { S.hechas[id] = true; S.est++; $('#est').textContent = S.est; const ch = $('#chip'); ch.classList.remove('salta'); void ch.offsetWidth; ch.classList.add('salta'); }
  if (msg) { const d = document.createElement('div'); d.className = 'msg'; d.style.cssText = 'text-align:center;font-size:clamp(26px,4vw,40px)'; d.textContent = '⭐ ' + msg; $('#zona').appendChild(d); }
  TIMERS.push(setTimeout(() => { if ($('#p-act').classList.contains('on')) ir('menu'); }, 2400));
}
function bo(es, en, voz) { const b = $('#bo'); if (!b) return; b.innerHTML = es + '<span class="en">' + (en || '') + '</span>'; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); if (voz !== false) habla(es); }
function pintaMenu() {
  const m = $('#menu'); m.innerHTML = '';
  ACTS.forEach((a, i) => {
    const b = document.createElement('button'); b.className = 'tarjeta' + (S.hechas[a.id] ? ' hecha' : ''); b.style.background = a.c; b.style.animationDelay = (i * .04) + 's';
    b.innerHTML = '<span class="min">' + a.min + ' min</span><span class="e" style="animation-delay:' + (i * .2) + 's">' + a.e + '</span><b>' + (i + 1) + '. ' + a.t + '</b><span class="d">' + a.d + '</span>';
    b.onclick = () => { sPop(); abrir(a.id); }; m.appendChild(b);
  });
  const ab = S.est >= N() || S.forzado;
  const c = document.createElement('button'); c.className = 'tarjeta especial' + (ab ? '' : ' candado');
  c.innerHTML = '<span class="e">' + (ab ? '🏆' : '🔒') + '</span><b>Certificado</b><span class="d">' + (ab ? '¡Ya puedes abrirlo!' : 'Se abre con ' + N() + ' ⭐') + '</span>';
  c.onclick = () => { if (ab) ir('cert'); else { sMal(); habla('Te faltan ' + (N() - S.est) + ' estrellas'); } }; m.appendChild(c);
  const p = document.createElement('button'); p.className = 'tarjeta especial'; p.innerHTML = '<span class="e">📋</span><b>Plan de clase</b><span class="d">Para el profe</span>'; p.onclick = () => ir('plan'); m.appendChild(p);
  const n = S.est;
  $('#bm').innerHTML = (n === 0 ? MENU_HOLA : n < N() ? '¡Llevas ' + n + ' estrella' + (n > 1 ? 's' : '') + '! ¿Seguimos?' : '¡Todas! Abre tu certificado 🏆') + '<span class="en">' + (n === 0 ? 'Pick a game!' : n < N() ? 'Shall we go on?' : 'Open your certificate!') + '</span>';
}
$('#est-tot').textContent = N();
$('#b-profe').onclick = function () { const on = document.body.classList.toggle('profe-on'); this.setAttribute('aria-pressed', on); };
$('#b-en').onclick = function () { const on = document.body.classList.toggle('en-on'); this.setAttribute('aria-pressed', on); };
$('#b-son').onclick = function () { S.sonido = !S.sonido; this.setAttribute('aria-pressed', S.sonido); this.textContent = S.sonido ? '🔊' : '🔇'; };
$('#nombre').addEventListener('input', e => S.nombre = e.target.value.trim());
$('#c-forzar').onclick = () => { S.forzado = true; ir('cert'); };
$('#b-vamos').onclick = () => { ac(); habla(S.nombre ? '¡Hola, ' + S.nombre + '!' : '¡Vamos!'); ir('menu'); };
(function () {
  const t = $('#titulo'), txt = t.textContent; t.innerHTML = '';
  let i = 0;   /* las letras van agrupadas por palabras para que no se corten a mitad */
  txt.split(' ').forEach((w, j) => { const pw = document.createElement('span'); pw.style.cssText = 'display:inline-block;white-space:nowrap;margin-right:.28em';
    Array.from(w).forEach(l => { const s = document.createElement('span'); s.textContent = l; s.style.color = PAL[i % PAL.length]; s.style.animationDelay = (i++ * .08) + 's'; pw.appendChild(s); }); t.appendChild(pw); });
  $('#cara-menu').innerHTML = plimSVG();
})();

/* Plim con gafas, barba o pelo rizado (lo que prometía la guía de la ruta para la clase 3) */
function plimExtras(pl, ex) {
  const cab = pl.svg.querySelector('.part[data-part="cabeza"] > .sc'); if (!cab) return;
  cab.querySelectorAll('.extra').forEach(e => e.remove());
  const O2 = 'stroke="#1D2A35" stroke-width="7" fill="none"';
  let h = '';
  if (ex.rizado) h += [-150, -125, -100, -80, -55, -30].map(a => { const r = a * Math.PI / 180; return '<circle class="extra" cx="' + (200 + 84 * Math.cos(r)) + '" cy="' + (150 + 84 * Math.sin(r)) + '" r="24" fill="' + (ex.peloC || '#FFD23F') + '" stroke="#1D2A35" stroke-width="6"/>'; }).join('');
  if (ex.barba) h += '<path class="extra" d="M128 190 Q140 262 200 268 Q260 262 272 190 Q236 230 200 226 Q164 230 128 190 Z" fill="' + (ex.barbaC || '#7A4A26') + '" stroke="#1D2A35" stroke-width="6"/>';
  if (ex.gafas) h += '<g class="extra"><circle cx="160" cy="140" r="34" ' + O2 + '/><circle cx="240" cy="140" r="34" ' + O2 + '/><path d="M194 136 h12 M126 132 l-22 -8 M274 132 l22 -8" ' + O2 + '/></g>';
  cab.insertAdjacentHTML('beforeend', h);
}
