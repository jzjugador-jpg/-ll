/* ── LO QUE SOLO PASA EN EL JUEGO DE INGLÉS: el kétchup, la revelación y los papeles de cada caso ── */
/* ── KÉTCHUP ── */
JUEGO.rasca = async p => {
  $('#globo').hidden = true; escenario({ f: 'mesa' }); narra(''); panel(`<p class="orden">${p.tx}</p><button class="tx" id="todo">Limpiar todo de una vez</button>`); const T = $('#tic'); T.hidden = false; T.innerHTML = `<div class="rasca">${cuenta({ hora: '3:06 AM', l: [`NAME <q class="gq">${esc(S.n)}</q>`, `<q>${VAR[S.x].pide}</q>`, '&nbsp;'], sello: 'OPEN' })}<canvas aria-label="Mancha de kétchup"></canvas></div>`;
  const c = $('canvas', T), w = c.width = c.offsetWidth, h = c.height = c.offsetHeight, g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#B5281C'; for (let i = 0; i < 42; i++) { g.beginPath(); g.ellipse(w * (.08 + ((i * 37) % 84) / 100), h * (.34 + ((i * 53) % 20) / 100), 22 + (i * 7) % 16, 14 + (i * 5) % 10, i, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,.28)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(w * (.12 + i * .095), h * (.38 + (i % 3) * .06), 9, 3, -.4, 0, 7); g.fill(); }
  const cuentaR = () => { const d = g.getImageData(0, 0, w, h).data; let n = 0; for (let i = 3; i < d.length; i += 40) if (d[i] > 60) n++; return n; }, N0 = cuentaR(); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 40; g.lineCap = 'round'; let ant = null, tk = 0;
  await new Promise(r => { const fin = () => { c.style.transition = 'opacity .5s'; c.style.opacity = 0; c.onpointermove = null; fx('uh'); setTimeout(r, 700); }; $('#todo').onclick = fin; c.onpointerdown = v => { ant = null; c.setPointerCapture(v.pointerId); }; c.onpointermove = v => { if (!v.buttons && v.pointerType === 'mouse') return; const b = c.getBoundingClientRect(), x = (v.clientX - b.left) * w / b.width, y = (v.clientY - b.top) * h / b.height; g.beginPath(); g.moveTo(...(ant || [x, y])); g.lineTo(x + .1, y); g.stroke(); ant = [x, y]; if (++tk % 8 === 0) { ruido(.05, 1800, 0, .08); if (cuentaR() < N0 * .3) fin(); } }; });
  panel(`<p class="orden">${esc(S.n)}.</p><p class="nota">Una persona nueva. Que no sabía inglés. Que no dijo «please».<br>Eres tú. Siempre fuiste tú.</p><button class="gr" id="sg">Pero ¿cuándo pedí ${VAR[S.x].es}?</button>`); await clic('#sg'); verTicket();
};
/* ── LA REVELACIÓN: la pantalla de registro era el pedido ── */
const FORMULA = [['What', 'plate', 'Un plato vacío: falta una cosa.'], ['do', 'portero', 'El portero: abre la pregunta.'], ['you', 'yo', 'Tú.'], ['want?', 'claw', 'La garra: agarrar lo que quieres.']];
JUEGO.revela = async () => {
  const E = document.createElement('div'); E.className = 'recuerdo'; E.innerHTML = pedidoHTML(S.x); $('#app').append(E); $('.reloj', E).textContent = '3:06'; await espera(900); habla('dot', 'What do you want?'); await espera(1300); $(`[data-x="${S.x}"]`, E).classList.add('s'); fx('sello'); await espera(600); $('.reloj', E).textContent = '3:07'; fx('chispa'); await espera(500);
  const D = document.createElement('div'); D.className = 'dev'; D.innerHTML = '<p>No te estabas registrando en una aplicación.<br><b>Estabas pidiendo.</b></p><p class="nota">Dot te preguntó qué querías. No la entendiste y tocaste cualquier cosa. Y aquí, lo que dices se cumple.</p><button class="gr" id="en">Ahora sí la entiendo</button>'; E.append(D); await clic('#en', E); E.remove();
  escenario({ f: 'mesa', q: 'dot' }); globo('What do you want?', '', 'dot'); await formula();
};
async function formula() {
  const P = panel(`<p class="orden">La misma pregunta, pieza por pieza.</p>${haz('Toca las cuatro para recordar qué hace cada una.')}<div class="formula">${FORMULA.map((f, i) => `<button data-i="${i}">${im(f[1])}<b>${f[0]}</b></button>`).join('')}</div><p class="pista v" aria-live="polite">&nbsp;</p><button class="gr" id="sg" disabled>Ya puedo contestar</button>`), V = new Set();
  guia('formula', () => $('.formula button:not(.s)') || $('#sg')); $('.formula').onclick = v => { const b = v.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; fx(['toque', 'ding', 'magia', 'garra'][i]); b.classList.add('s'); $('.pista', P).textContent = FORMULA[i][2]; V.add(i); if (V.size === 4) { $('#sg').disabled = false; habla('dot', 'What do you want?'); } }; await clic('#sg');
}
/* ── los papeles de cada caso ── */
const registro_ = (n, cl = '', sello = '') => cuenta({ mesa: 12, hora: 'YESTERDAY', cl: 'libro_ ' + cl, l: [`NAME <q class="${cl}">${esc(n)}</q>`, 'ROOM <q>12</q>'], sello }).replace('GUEST CHECK', 'GUEST BOOK').replace('TABLE', 'ROOM').replace('TIME', 'DATE');
const TICKET = {
  sinnombre: () => cuenta({ hora: '3:06 AM', l: ['NAME <s class="mancha"></s>', `<q>${VAR[S.x].pide}</q>`], sello: 'OPEN' }), walt: () => cuenta({ mesa: 2, hora: '2:15 AM', l: ['NAME <q>Walt</q>', '<q>I want pancakes, please.</q>'], sello: 'PAID' }), pagado: () => cuenta({ l: [`NAME <q>${esc(S.n)}</q>`, `<q class="tacha">${VAR[S.x].pide}</q>`, 'TOTAL <b>$3.07</b>'], sello: 'PAID', hora: '3:08 AM' }),
  june: () => cuenta({ mesa: 4, l: ['NAME <q>June</q>', '<q>I want more time.</q>', '1987'], sello: 'OPEN' }),
  registro: () => registro_(S.n), registro2: () => registro_(S.n, 'borra'), registro3: () => registro_(S.n, '', 'PAID'), nota1: () => nota_(['Hello.', "It's me."], 'Room 12'), nota2: () => nota_(['Look under', 'the bed.']), nota3: () => nota_(['See you', 'yesterday.'])
};
