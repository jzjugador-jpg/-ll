/* ─────────── LA AVENTURA ───────────
   Cada clase es un episodio: empieza con viñetas (prol), termina con viñetas (epil) y deja algo sin resolver.
   En la clase 4 se cierra la historia del protagonista, se gana una pieza de la palabra perdida,
   llega el certificado y, al final, una escena secreta (post). La historia grande está en saga.js. */
const LV = () => UNIDADES[C.unidad], KU = () => Object.keys(UNIDADES).filter(k => UNIDADES[k].n === LV().n).indexOf(C.unidad);
/* viñetas a pantalla completa: [dibujos, texto, quién habla] */
function vinetas(L, fin, tag = '', prim = !S.fin) {
  const e = capa('', 'vin'); let k = 0; BLOQ = true; const act0 = S.act;
  const sale = () => { clearInterval(id); calla(); mueve(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 }).finished.then(() => e.remove()); BLOQ = false; fin(); };
  const id = setInterval(() => { if (S.act !== act0) { clearInterval(id); e.remove(); BLOQ = false; } }, 400);
  const ver = () => {
    const [g, t, q = 'voz', bo] = L[k]; e.innerHTML = `<div class="vt"><b>${tag}</b><div class="puntos">${L.map((_, i) => `<i class="${i <= k ? 's' : ''}"></i>`).join('')}</div><button class="bt barro" id="sal">Saltar</button></div><div class="vi n${g.length}">${g.map(x => `<div>${im(x)}</div>`).join('')}</div><div class="vc"><p class="gorda">${palabras(t)}</p><button class="gr barro" id="ya">${bo || (k < L.length - 1 ? 'Siguiente' : prim ? '¡Vamos!' : 'Fin')}</button></div>`;
    const D = [...e.querySelectorAll('.vi>div')]; D.forEach((d, i) => { const z = k % 3; mueve(d, [{ transform: z === 0 ? 'translateY(70vh) rotate(-12deg)' : z === 1 ? `translateX(${i % 2 ? 80 : -80}vw)` : 'scale(.1) rotate(160deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 900, delay: i * 160, easing: MUELLE, fill: 'backwards' }); });
    if (g.includes('mundo-roto')) { FX.bum(); mueve(e, [0, 12, -9, 6, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 420 }); } else if (g[0].startsWith('eco')) { ruido(.9, 5200, 6800, .1); } else if (g[0] === 'pieza') FX.tachan(); else FX.sube();
    habla(t, q); D.forEach(d => d.onclick = () => { FX.boing(); habla(t, q); }); $('#sal').onclick = () => { FX.pop(); sale(); }; $('#ya').onclick = () => { FX.pop(); if (++k < L.length) ver(); else sale(); };
  }; ver();
}
/* al empezar: en la clase 1, la historia grande; en las demás, «En el episodio anterior» */
const prologo = ir => { const P = (C.prol || {})[S.modo] || []; if (!P.length || S.contado) return ir(); S.contado = true; vinetas(C.n === 1 ? [...SAGA.mundo, ...P] : P, ir, C.n === 1 ? 'Las Seis Islas' : 'En el episodio anterior…'); };
const arranque1 = arranque; arranque = ir => S.contado ? ir() : S.sorpresas ? arranque1(() => prologo(ir)) : prologo(ir);
/* al acabar los ocho capítulos */
function final() { calla(); limpiaT(); S.fin = true; const E = (C.epil || {})[S.modo] || [], luego = C.n === 4 ? () => C.casa ? gala() : premio(gala) : resumen; S.act = -1; E.length ? vinetas(E, luego, C.n === 4 ? 'El final' : `Final del episodio ${C.n}`) : luego(); }
const hablado = () => { const L = Object.values(S.cuenta).filter(x => x[1]); return L.length ? `<div class="contado"><b>Lo que hemos hablado</b> ${L.map(x => `<span>${im(x[0])}<em>${esc(x[1])}</em></span>`).join('')}</div>` : ''; };
/* clases 1 a 3: página del diario, no un certificado */
function resumen() {
  limpiaT(); S.act = -1; confeti(); FX.tachan();
  $('#m').innerHTML = `<div class="cert diario"><div class="huellas">${[1, 2, 3, 4].map(i => `<i class="${i <= C.n ? 's' : ''}">${i}</i>`).join('')}</div><h2>${esc(S.nombre || 'Mi diario')}</h2><p class="pu">${C.puede}</p><ul>${C.palabras.map(p => `<li>${im(p[1])}<span>${p[0]}</span></li>`).join('')}</ul>${hablado()}<div class="trofeos">${Object.values(S.bichos).map(b => im('a_' + b)).join('')}</div><p class="casa"><b>Para casa</b> <span>${C.deber[S.modo]}</span></p><p class="conti">Continuará…</p></div><div class="fila no-print" style="justify-content:center;margin-top:18px"><button class="gr barro" id="im">Imprimir</button><button class="gr bl barro" id="vm">Volver al menú</button></div>`;
  mueve($('.cert'), [{ transform: 'translateY(-90vh) rotate(8deg)' }, { transform: 'none' }], { duration: 1000, easing: MUELLE }); entra($$('.cert li'), 70); $('#im').onclick = () => print(); $('#vm').onclick = menu;
}
/* clase 4: una de las seis piezas de la palabra del nivel */
async function premio(luego) {
  if (KU() === 5) return palabra(luego);
  const k = KU(), e = capa(`<p class="rot arriba">¡Una pieza de la palabra perdida!</p><div class="losa">${[0, 1, 2, 3, 4, 5].map(i => `<div class="${i === k ? 'mia' : ''}">${i === k ? im('pieza') : '<b>?</b>'}</div>`).join('')}</div><p class="rot abajo">Hacen falta seis para leerla.</p>`, 'negro'); BLOQ = true;
  FX.redoble(1); mueve(e.querySelector('.mia img'), [{ transform: 'translateY(-90vh) rotate(-300deg) scale(2)' }, { transform: 'none' }], { duration: 1200, easing: 'cubic-bezier(.4,0,.9,.7)' }); await espera(1180); FX.bum(); FX.tachan(); chispas(e.querySelector('.mia'), 26); mueve(e.querySelector('.losa'), [{ transform: 'none' }, { transform: 'translateY(16px) scale(1.03)' }, { transform: 'none' }], { duration: 420 }); await espera(2600); e.remove(); BLOQ = false; luego();
}
/* última unidad del nivel: caen las seis piezas y se convierten en las letras de la palabra */
async function palabra(luego) {
  const w = [...SAGA.niveles[LV().n].w], pro = Object.keys(SAGA.unidades), k = pro.indexOf(C.unidad), q = pro.slice(k - 5, k + 1).map(u => SAGA.unidades[u].q);
  const e = capa(`<p class="rot arriba">¡Las seis piezas están juntas!</p><div class="losa">${q.map(x => `<div><i class="quien"><img src="${IMG + x}.webp" alt=""></i>${im('pieza')}</div>`).join('')}</div><p class="rot abajo">¿Qué palabra es?</p>`, 'negro'), L = e.querySelector('.losa'), D = [...L.children]; BLOQ = true; FX.redoble(2.2);
  D.forEach((d, i) => { const p = d.querySelector('img[src*="pieza"]'), g = p.closest('.fig') || p; mueve(d.firstElementChild, [{ transform: 'translateY(60vh)' }, { transform: 'none' }], { duration: 700, delay: i * 330, easing: MUELLE, fill: 'backwards' }); mueve(g, [{ transform: 'translateY(-90vh) rotate(-300deg) scale(2)' }, { transform: 'none' }], { duration: 700, delay: i * 330, easing: 'cubic-bezier(.4,0,.9,.7)', fill: 'backwards' }); T(() => { d.classList.add('mia'); FX.plof(); nota(330 + i * 70, 340 + i * 70, .2, 0, 'triangle', .14); chispas(d, 10); }, i * 330 + 690); });
  await espera(3100); FX.sube(); await mueve(L, [{ transform: 'none' }, { transform: 'scale(.1) rotate(400deg)' }], { duration: 620, easing: 'ease-in' }).finished;
  L.classList.add('letras'); L.innerHTML = w.map(x => `<div class="mia"><b>${esc(x)}</b></div>`).join(''); FX.bum(); FX.tachan(); confeti(160); entra(L.children, 170); chispas(L, 30); e.querySelector('.abajo').textContent = '¡La isla despierta!'; await espera(3600); e.remove(); BLOQ = false; luego();
}
/* ── gala: certificado de la unidad, dentro de la última clase ── */
const TINTAS = ['#D93A45', '#2F6FE4', '#1F9D63', '#8B3FD1'];
const tampon = (c, t, g, n) => `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="c${c.slice(1)}" d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1-140 0"/></defs><g fill="none" stroke="${c}" transform="rotate(${g} 100 100)"><circle cx="100" cy="100" r="93" stroke-width="7"/><circle cx="100" cy="100" r="58" stroke-width="3.5"/><text fill="${c}" stroke="none" font-family="Fredoka" font-weight="600" font-size="19"><textPath href="#c${c.slice(1)}" textLength="432">★ LO DIJO EN ESPAÑOL ★ NIVEL ${n} </textPath></text><text x="100" y="113" text-anchor="middle" fill="${c}" stroke="none" font-family="Fredoka" font-weight="700" font-size="${t.length > 6 ? 27 : 34}">${t}</text></g></svg>`;
function gala() {
  const U = LV(), R = U.r || U.l; limpiaT(); S.act = -1; let ya = 0; const H = Object.values(S.cuenta).filter(x => x[1]).slice(0, 4).map(x => x[1]);
  $('#m').innerHTML = `<div class="sala"><div class="dip" style="--n:${U.c}"><div class="in"><img class="esq" src="${src(U.i)}" alt=""><img class="esq" src="${src('medalla')}" alt=""><h1><small>Las Seis Islas · Nivel ${U.n}</small><span>Certificado de español</span></h1><p class="otor">Este certificado es para</p><input class="nom" id="nom" maxlength="22" aria-label="Nombre del alumno" placeholder="Nombre"><p class="por"><span>Ha terminado la aventura «${U.t}».</span> <span>${U.p}</span>${H.length ? `<small>Hoy ha hablado de: ${H.map(esc).join(', ')}.</small>` : ''}</p>
<div class="sellos">${R.map((r, k) => `<button class="hue" data-k="${k}"><span class="aro">${k + 1}</span>${tampon(TINTAS[k], ['¡BIEN!', '¡OLÉ!', '¡BRAVO!', '¡TOP!'][k], [-14, 9, -7, 12][k], U.n)}<b>${U.l[k]}</b><span>${r === U.l[k] ? '' : r}</span></button>`).join('')}</div>
<div class="pie"><div><input aria-label="Fecha" value="${new Date().toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })}"><span>Fecha</span></div><div><input aria-label="Firma del alumno"><span>Firma del alumno</span></div><div><input aria-label="Nombre del profe"><span>Tu profe</span></div></div></div></div>
<aside class="pres"><div class="globo"><div id="cu"></div></div><button id="act" aria-label="Tocar al personaje">${im('curi-hola')}</button><div class="fila no-print"><button class="bt barro" id="im" style="--c:#FFC933">Imprimir</button><button class="bt barro" id="sec" disabled>Escena secreta</button><button class="bt barro" id="vm">Menú</button></div></aside></div>`;
  POSE = 'hola'; OCUP = false; $('#nom').value = S.nombre; $('#nom').oninput = e => S.nombre = e.target.value.trim(); act().onclick = () => gag('toca'); $('#im').onclick = () => print(); $('#vm').onclick = menu;
  const P = (C.post || {})[S.modo] || []; $('#sec').onclick = () => vinetas(P, () => { }, 'Escena secreta'); if (!P.length) $('#sec').remove();
  const reto = () => { const b = $$('.hue').find(b => !b.classList.contains('ya')); di(b ? `Prueba ${+b.dataset.k + 1}: «${U.l[b.dataset.k]}». ¡Demuéstralo hablando!` : 'Cuatro de cuatro. ¡Este certificado es tuyo!'); };
  const cierra = async () => {
    di('Cuatro de cuatro. ¡Este certificado es tuyo!'); FX.redoble(1.1); await espera(1150); FX.tachan(); confeti(190); const f = new Image(); f.src = src('fiesta'); f.className = 'foto'; f.alt = ''; document.body.append(f); if (f.decode) await f.decode().catch(() => { });
    mueve(f, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 900, easing: MUELLE }); for (const [t, q] of [['¡Bravo, bravo!', 'sara'], ['¡Eres genial!', 'ana'], ['¡Enhorabuena!', 'leo'], ['¡Lo has conseguido!', 'nico']]) { habla(t, q); mueve(f, [0, -26, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 500 }); await espera(500); let i = 0; while (HAB && i++ < 40) await espera(80); }
    await mueve(f, [{ transform: 'none' }, { transform: 'translateY(110%)' }], { duration: 600, easing: 'ease-in', fill: 'forwards' }).finished; f.remove(); const s = $('#sec'); if (!s) return; actua('gafas'); di('Espera… ¿has oído eso?'); s.disabled = false; s.classList.add('late');
  };
  $$('.hue').forEach(b => b.onclick = async () => {
    if (b.classList.contains('ya')) { b.classList.remove('ya'); ya--; reto(); return; }
    const r = b.getBoundingClientRect(), t = new Image(); t.src = src('tampon'); t.className = 'cae'; const w = r.width * .8; t.style.cssText = `width:${w}px;left:${r.left + r.width / 2 - w / 2}px;top:${r.top - w * .25}px`; document.body.append(t); FX.sube();
    await mueve(t, [{ transform: 'translate(160px,-420px) rotate(30deg)' }, { transform: 'translate(0,-150px) rotate(-8deg)', offset: .7 }, { transform: 'none' }], { duration: 620, easing: 'ease-in' }).finished; FX.plof(); b.classList.add('ya'); ya++;
    mueve($('.dip'), [{ transform: 'none' }, { transform: 'translateY(9px) rotate(.7deg)' }, { transform: 'translateY(-5px) rotate(-.5deg)' }, { transform: 'none' }], { duration: 340 }); chispas(b, 16); mueve(t, [{ transform: 'none' }, { transform: 'translate(-200px,-520px) rotate(-60deg)' }], { duration: 420, delay: 140, easing: 'ease-in', fill: 'forwards' }).finished.then(() => t.remove()); setTimeout(() => t.remove(), 700);
    T(() => { if (ya === R.length) cierra(); else { gag('bien'); T(reto, 900); } }, 500);
  });
  document.body.insertAdjacentHTML('beforeend', '<div class="telon"><i></i><i></i></div>'); FX.redoble(1.1); setTimeout(() => { const t = $('.telon'); t.classList.add('abre'); FX.tachan(); confeti(120); mueve($('.dip'), [{ transform: 'translateY(-105vh) rotate(-9deg)' }, { transform: 'none' }], { duration: 1500, delay: 400, easing: MUELLE, fill: 'backwards' }); setTimeout(() => { t.remove(); if (!$('.dip')) return; di('Señoras y señores… ¡un aplauso enorme!'); habla('Señoras y señores… ¡un aplauso enorme!', 'curi'); sigue(reto, 1500); }, 2100); }, 1150);
}
/* lo que se dice en voz alta en las viñetas y lo que dice el guía de la unidad en las sorpresas */
const vocesDe1 = vocesDe; vocesDe = (c, m) => [...vocesDe1(c, m), ...['prol', 'epil', 'post'].flatMap(k => ((c[k] || {})[m] || []).map(v => [v[1], v[2] || 'voz'])), ...(c.guia ? [...LINEAS.clon, ...LINEAS.fiesta, ...LINEAS.caja] : []).concat(c.n === 4 ? ['Señoras y señores… ¡un aplauso enorme!'] : []).map(t => [t, 'curi'])].map(([t, q]) => [t, q === 'curi' && c.guia ? c.guia : q]);
