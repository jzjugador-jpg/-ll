
/* ════════ NAVEGACIÓN COMÚN (serie Lalo) ════════ */
let SALIR = null, TIMERS = [], ACT = null;
const N = () => ACTS.length;
function paraTodo() { TIMERS.forEach(t => { clearTimeout(t); clearInterval(t); }); TIMERS = []; if (SALIR) { try { SALIR(); } catch (e) {} SALIR = null; } }
function ir(id) {
  paraTodo(); try { speechSynthesis.cancel(); } catch (e) {}
  $$('.pant').forEach(s => s.classList.remove('on')); $('#p-' + id).classList.add('on'); scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' });
  if (id === 'menu') pintaMenu(); if (id === 'cert') pintaCert(); if (id === 'plan') $('#plan-caja').innerHTML = planHTML();
}
function abrir(id) {
  const a = ACTS.find(x => x.id === id); if (!a) return; ir('act'); const s = $('#p-act'), i = ACTS.indexOf(a);
  s.innerHTML = '<div class="actbar"><button class="volver" onclick="ir(\'menu\')">← Menú</button><h2>' + (i + 1) + ' · ' + a.t + '</h2><div class="prog"><span class="cuenta">0 / ' + a.n + '</span><span class="pista"><i></i></span></div></div>' +
    '<div class="charla"><div class="cara-lalo">' + laloSVG(COL[COLS[i % COLS.length]].h) + '</div><div class="bocadillo" id="bo">' + a.bo + '<span class="en">' + a.boEn + '</span></div></div>' +
    (a.orden ? '<div class="orden">' + a.orden + '</div>' : '') + '<div id="zona"></div><div class="profe">' + a.nota + '</div>';
  ACT = a; a.init($('#zona'));
}
window.ir = ir; window.abrir = abrir;
function prog(n) { const s = $('#p-act'); s.querySelector('.cuenta').textContent = n + ' / ' + ACT.n; s.querySelector('.pista i').style.width = Math.min(100, n / ACT.n * 100) + '%'; }
function cerrar(msg) {
  const id = ACT.id; sEstrella(); confeti(28, typeof CONFE !== 'undefined' ? CONFE : undefined); elogio('¡Estrella!');
  if (!S.hechas[id]) { S.hechas[id] = true; S.est++; $('#est').textContent = S.est; const ch = $('#chip'); ch.classList.remove('salta'); void ch.offsetWidth; ch.classList.add('salta'); }
  if (msg) { const d = document.createElement('div'); d.className = 'msg'; d.textContent = '⭐ ' + msg; $('#zona').appendChild(d); }
  TIMERS.push(setTimeout(() => { if ($('#p-act').classList.contains('on')) ir('menu'); }, 2300));
}
function bo(es, en, voz) { const b = $('#bo'); if (!b) return; b.innerHTML = es + '<span class="en">' + (en || '') + '</span>'; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); if (voz !== false) habla(es); }
function pintaMenu() {
  const m = $('#menu'); m.innerHTML = '';
  ACTS.forEach((a, i) => {
    const b = document.createElement('button'); b.className = 'tarjeta' + (S.hechas[a.id] ? ' hecha' : ''); b.style.background = a.c; b.style.animationDelay = (i * .05) + 's';
    b.innerHTML = '<span class="min">' + a.min + ' min</span><span class="e" style="animation-delay:' + (i * .2) + 's">' + a.e + '</span><b>' + (i + 1) + '. ' + a.t + '</b><span class="d">' + a.d + '</span>';
    b.onclick = () => { sPop(); abrir(a.id); }; m.appendChild(b);
  });
  const ab = S.est >= N() || S.forzado;
  const c = document.createElement('button'); c.className = 'tarjeta especial' + (ab ? '' : ' candado');
  c.innerHTML = '<span class="e">' + (ab ? '🏆' : '🔒') + '</span><b>Certificado</b><span class="d">' + (ab ? '¡Ya puedes abrirlo!' : 'Se abre con ' + N() + ' ⭐') + '</span>';
  c.onclick = () => { if (S.est >= N() || S.forzado) ir('cert'); else { sMal(); habla('Te faltan ' + (N() - S.est) + ' estrellas'); } }; m.appendChild(c);
  const p = document.createElement('button'); p.className = 'tarjeta especial'; p.innerHTML = '<span class="e">📋</span><b>Plan de clase</b><span class="d">Para el profe</span>'; p.onclick = () => ir('plan'); m.appendChild(p);
  const n = S.est;
  $('#bm').innerHTML = (n === 0 ? MENU_HOLA : n < N() ? '¡Llevas ' + n + ' estrella' + (n > 1 ? 's' : '') + '! ¿Seguimos?' : '¡Todas! ¡Abre tu certificado! 🏆') + '<span class="en">' + (n === 0 ? 'Pick a game!' : n < N() ? 'Shall we go on?' : 'Open your certificate!') + '</span>';
}
$('#est-tot').textContent = N();
$('#lalo-mini').innerHTML = laloSVG('#22C55E'); $('#lalo-menu').innerHTML = laloSVG('#2F7BFF');
$('#b-profe').onclick = function () { const on = document.body.classList.toggle('profe-on'); this.setAttribute('aria-pressed', on); };
$('#b-en').onclick = function () { const on = document.body.classList.toggle('en-on'); this.setAttribute('aria-pressed', on); };
$('#b-son').onclick = function () { S.sonido = !S.sonido; this.setAttribute('aria-pressed', S.sonido); this.textContent = S.sonido ? '🔊' : '🔇'; };
$('#nombre').addEventListener('input', e => S.nombre = e.target.value.trim());
$('#c-forzar').onclick = () => { S.forzado = true; ir('cert'); };
$('#b-probar').onclick = () => { ac(); habla('¡Hola! Soy Lalo.'); };
$('#b-vamos').onclick = () => { ac(); habla(S.nombre ? '¡Hola, ' + S.nombre + '!' : '¡Vamos!'); ir('menu'); };
(function () { const t = $('#titulo'), txt = t.textContent; t.innerHTML = ''; let i = 0;
  txt.split(' ').forEach(w => { const pw = document.createElement('span'); pw.style.cssText = 'display:inline-block;white-space:nowrap;margin-right:.25em;animation:none';
    Array.from(w).forEach(l => { const s = document.createElement('span'); s.textContent = l; s.style.color = ARCO[i % ARCO.length]; s.style.animationDelay = (i++ * .08) + 's'; pw.appendChild(s); }); t.appendChild(pw); }); })();
pintaMenu();
