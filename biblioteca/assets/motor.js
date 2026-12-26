/* Motor de clases. Cada clase es solo contenido: CLASE({...}). Un arreglo aquí mejora todas.
   Marcas en los textos: {rojo} y [azul]. Nada se guarda en el navegador. */
'use strict';
const IMG = '../assets/img/', $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const S = { modo: new URLSearchParams(location.search).get('modo') === 'teen' ? 'teen' : 'peque', nombre: '', hechas: new Set(), act: null, voz: true };
let C, TIM = [], RAF = 0, TOT = 0;
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const md = t => esc(t).replace(/\{([^}]+)\}/g, '<span class="va">$1</span>').replace(/\[([^\]]+)\]/g, '<span class="vb">$1</span>');
const pl = t => String(t).replace(/[{}\[\]]/g, '');
const baraja = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const T = (f, ms) => { const t = setTimeout(f, ms); TIM.push(t); return t; };
const limpiaT = () => { TIM.forEach(clearTimeout); TIM = []; cancelAnimationFrame(RAF); if (window.speechSynthesis) speechSynthesis.cancel(); };
/* 'leo:mal' → leo-peque-mal.webp o leo-teen-mal.webp según el modo */
const src = n => IMG + (n.includes(':') ? n.replace(':', '-' + S.modo + '-') : n) + '.webp';
const im = (n, c) => `<img src="${src(n)}" alt="" class="${c || ''}">`;
const quien = () => S.nombre || (S.modo === 'teen' ? 'alumno' : 'campeón');
let AC; function tono(f, d, t = 0, ty = 'sine', v = .12) { if (!S.voz) return; try { AC = AC || new (window.AudioContext || webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime + t; o.type = ty; o.frequency.value = f; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(AC.destination); o.start(n); o.stop(n + d); } catch (e) { } }
const sOk = () => { tono(660, .14); tono(990, .22, .1); }, sMal = () => tono(190, .22, 0, 'triangle', .16), sFin = () => [523, 659, 784, 1047].forEach((f, i) => tono(f, .3, i * .12));
function habla(t, r) { if (!S.voz || !window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(pl(t)); u.lang = 'es-ES'; const v = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); if (v.length) u.voice = v.find(x => /natural|google|premium|mónica|paulina/i.test(x.name)) || v[0]; u.rate = r || (S.modo === 'teen' ? .95 : .82); speechSynthesis.speak(u); }
const prog = n => { $('#pn').textContent = n + ' / ' + TOT; $('#pb').style.width = n / TOT * 100 + '%'; };
const msg = t => { const m = $('#msg'); if (m) m.innerHTML = t ? md(t) : ''; };
const BIEN = ['¡Muy bien!', '¡Genial!', '¡Eso es!', '¡Perfecto!'], bien = () => BIEN[Math.random() * BIEN.length | 0];

function CLASE(c) {
  C = c; document.title = c.titulo; document.documentElement.style.setProperty('--ac', c.color);
  
  document.body.innerHTML = `<header class="barra"><a class="bt barro" href="../index.html#/u/${c.unidad}" title="Volver a la biblioteca">← Biblioteca</a><div class="n">${c.titulo}<small>${c.ruta} · ${c.n} de 4</small></div>
  <div class="estr barro" id="est"></div><div class="modos" role="group" aria-label="Edad"><button data-m="peque">Peque</button><button data-m="teen">Teen</button></div>
  <button class="bt barro" id="bv" aria-pressed="true" title="Sonido">Sonido</button><button class="bt barro" id="be" aria-pressed="false">English</button><button class="bt barro" id="bp" aria-pressed="false">Modo profe</button></header><main id="m"></main>`;
  $$('.modos button').forEach(b => b.onclick = () => { S.modo = b.dataset.m; pinta(); S.act === null ? portada() : S.act < 0 ? menu() : juega(S.act); });
  const tg = (id, f) => $(id).onclick = e => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); f(on); };
  tg('#bv', on => { S.voz = on; if (!on && window.speechSynthesis) speechSynthesis.cancel(); }); tg('#be', on => document.body.classList.toggle('ver-en', on)); tg('#bp', on => document.body.classList.toggle('ver-profe', on));
  addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || !/^[1-6]$/.test(e.key)) return; const b = $$('.op:not(:disabled)')[e.key - 1]; if (b) b.click(); });
  pinta(); portada();
}
function pinta() { document.body.classList.toggle('teen', S.modo === 'teen'); $$('.modos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === S.modo)); $('#est').textContent = '★ ' + S.hechas.size + ' / ' + C.acts.length; }
const curi = (t, en, p, nota) => `<div class="curi"><img src="${IMG}curi-${p || 'hola'}.webp" alt="Curi, la tirita"><div class="globo"><div id="cu">${md(t)}</div>${en ? `<div class="en">${esc(en)}</div>` : ''}</div></div>` + (nota ? `<div class="nota">${nota}</div>` : '');
const di = t => { const c = $('#cu'); if (c) c.innerHTML = md(t); };

function portada() {
  limpiaT(); S.act = null; const i = C.intro[S.modo];
  $('#m').innerHTML = `<div class="portada"><img src="${IMG}curi-hola.webp" alt="Curi, la tirita"><div><h1>${C.titulo}</h1><p class="sub">${i}</p><form id="f"><label for="nom">¿Cómo te llamas?</label><div class="fila"><input id="nom" maxlength="18" autocomplete="off" value="${esc(S.nombre).replace(/"/g, '&quot;')}" placeholder="Tu nombre"><button class="gr barro">¡Empezamos!</button></div></form></div></div>`;
  $('#f').onsubmit = e => { e.preventDefault(); S.nombre = $('#nom').value.trim(); habla('¡Hola, ' + quien() + '! ' + C.saludo); menu(); };
}
const COL = ['#FFD45E', '#FFA9BE', '#A6DDFB', '#B6EBC6', '#D3C1FF', '#FFC29A', '#9FE8DE', '#F6E3A1'];
function menu() {
  limpiaT(); S.act = -1; pinta(); const todo = S.hechas.size >= C.acts.length;
  $('#m').innerHTML = curi(todo ? '¡Lo has conseguido, ' + quien() + '! Tu certificado está abierto.' : C.saludo, C.saludoEn, todo ? 'feliz' : 'senala') +
    `<div class="menu">${C.acts.map((a, k) => `<button class="barro ${S.hechas.has(k) ? 'hecha' : ''}" style="--c:${COL[k % 8]}" data-k="${k}">${im(a.ico)}<b>${k + 1}. ${a.t}</b><span>${a.d}</span><i>${S.hechas.has(k) ? '★' : a.min + ' min'}</i></button>`).join('')}</div>
    <div class="fila" style="justify-content:center;margin-top:20px"><button class="gr barro" id="ce" ${todo ? '' : 'disabled'}>${todo ? 'Ver mi certificado' : 'Certificado: ' + S.hechas.size + ' de ' + C.acts.length + ' estrellas'}</button><button class="gr bl barro" id="pl">Plan de clase</button></div>`;
  $$('.menu button').forEach(b => b.onclick = () => juega(+b.dataset.k)); $('#ce').onclick = cert; $('#pl').onclick = plan;
}
function juega(k) {
  limpiaT(); S.act = k; const a = C.acts[k], d = Object.assign({}, a.datos || {}, a[S.modo] || {}); TOT = d.n || (d.items || []).length;
  $('#m').innerHTML = `<div class="cab"><button class="bt barro" id="vm">← Menú</button><h2>${k + 1}. ${a.t}</h2><span class="p" id="pn"></span><div class="pb"><div id="pb"></div></div></div>` + curi(d.bo || a.bo, a.en, a.pose || 'senala', a.nota) + `<div class="orden">${a.orden}</div><div class="z" id="z"></div>`;
  $('#vm').onclick = menu; prog(0); JUEGOS[a.tipo]($('#z'), d); scrollTo(0, 0);
}
function cerrar(t) {
  T(() => {
    limpiaT(); S.hechas.add(S.act); pinta(); sFin(); const v = document.createElement('div'); v.className = 'velo'; const u = S.hechas.size >= C.acts.length;
    v.innerHTML = `<div class="pan" role="dialog" aria-modal="true"><img src="${IMG}curi-feliz.webp" alt=""><h2>${t || '¡Una estrella más!'}</h2><div class="fila" style="justify-content:center"><button class="gr barro" id="fin">${u ? 'Ver mi certificado' : 'Seguir'}</button></div></div>`;
    document.body.append(v); confeti(); $('#fin').focus(); $('#fin').onclick = () => { v.remove(); u ? cert() : menu(); };
  }, 1300);
}
function confeti() { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; for (let i = 0; i < 44; i++) { const c = document.createElement('i'); c.className = 'conf'; c.style.cssText = `left:${Math.random() * 100}vw;background:${COL[i % 8]};--x:${Math.random() * 160 - 80}px;animation-duration:${1.6 + Math.random() * 1.6}s;animation-delay:${Math.random() * .4}s`; document.body.append(c); setTimeout(() => c.remove(), 4000); } }
function cert() {
  limpiaT(); S.act = -1; confeti(); const h = new Date().toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' });
  $('#m').innerHTML = `<div class="cert"><img class="sello" src="${src(C.sello)}" alt=""><p class="titulo" style="font-size:24px">Certificado · ${C.titulo}</p><h2>${esc(S.nombre || 'Mi nombre')}</h2><p class="pu">${C.puede}</p><ul>${C.palabras.map(p => `<li>${im(p[1])}${p[0]}</li>`).join('')}</ul><p><b>Para casa:</b> ${C.deber[S.modo]}</p><p style="margin-top:8px;color:var(--suave)">${h}</p></div><div class="fila no-print" style="justify-content:center;margin-top:18px"><button class="gr barro" id="im">Imprimir</button><button class="gr bl barro" id="vm">Volver al menú</button></div>`;
  $('#im').onclick = () => print(); $('#vm').onclick = menu;
}
function plan() {
  limpiaT(); S.act = -1; const m = C.acts.reduce((s, a) => s + a.min, 0);
  $('#m').innerHTML = `<div class="pan plan" style="max-width:none"><h2>Plan de clase · ${m} minutos</h2><h3>Objetivo</h3><p>${C.puede}</p><h3>Antes de empezar</h3><p>${C.antes}</p><h3>Recorrido</h3><table>${C.acts.map((a, k) => `<tr><td>${k + 1}. ${a.t}<br>${a.min} min</td><td>${a.nota}</td></tr>`).join('')}</table><h3>Peque o Teen</h3><p>${C.edad}</p><h3>Si falta tiempo</h3><p>${C.corto}</p><div class="fila" style="margin-top:18px"><button class="gr barro" id="vm">Volver al menú</button><button class="gr bl barro" id="ab">Abrir el certificado ya</button></div></div>`;
  $('#vm').onclick = menu; $('#ab').onclick = cert;
}

/* ─────────── JUEGOS ─────────── */
const btn = (t, x, c) => `<button class="op barro ${c || ''}" data-x="${x}">${t}</button>`;
/* pregunta genérica: opciones hasta acertar. ops: [texto…], la primera es la buena */
function elige(box, ops, buena, ayuda, luego, html) {
  let ya = false; box.innerHTML = baraja(ops.map((o, i) => [o, i])).map(([o, i]) => btn(html ? html(o) : md(o), i)).join('');
  [...box.children].forEach(b => b.onclick = () => { if (ya || b.disabled) return; if (+b.dataset.x === buena) { ya = true; b.classList.add('si'); sOk(); luego(ops[buena]); } else { b.classList.add('no', 'fuera'); b.disabled = true; sMal(); msg(typeof ayuda === 'function' ? ayuda(+b.dataset.x) : ayuda || 'Casi. Prueba otra.'); } });
}
const JUEGOS = {
  /* explicación animada: escenas [{img:[], t, b, op?:[…]}] */
  cuento(z, d) {
    let i = 0; TOT = d.items.length; const ver = () => {
      const s = d.items[i]; z.innerHTML = `<div class="pan"><div class="imgs ${s.fx || ''}">${s.img.map((g, k) => im(g, k && !g.includes(':') ? 'ch' : '')).join('')}</div><p class="fr" style="margin-top:12px">${md(s.t)}</p>${s.x ? `<p class="fr" style="font-size:clamp(19px,2.2vw,27px);margin-top:8px;font-weight:500">${md(s.x)}</p>` : ''}<div class="msg" id="msg"></div><div class="ops" id="o"></div></div><div class="fila"><button class="gr bl barro" id="at" ${i ? '' : 'disabled'}>Atrás</button><button class="gr bl barro" id="oy">Escuchar</button><button class="gr barro" id="sg">${i === TOT - 1 ? '¡Entendido!' : 'Siguiente'}</button></div>`;
      di(s.b); habla(s.t); prog(i + (s.op ? 0 : 1));
      if (s.op) { $('#sg').disabled = true; elige($('#o'), s.op, 0, s.ay, () => { msg(bien() + ' ' + (s.ok || '')); $('#sg').disabled = false; prog(i + 1); }); }
      $('#at').onclick = () => { i--; ver(); }; $('#oy').onclick = () => habla(s.t); $('#sg').onclick = () => { if (++i >= TOT) { $('#sg').disabled = true; i = TOT - 1; cerrar(d.fin); } else ver(); };
    }; ver();
  },
  /* tocar partes del cuerpo. oye:true → escucha y busca */
  cuerpo(z, d) {
    const P = PUNTOS[d.quien + '-' + S.modo]; let n = 0, orden = baraja(d.items), ya = new Set();
    z.innerHTML = `<div class="dos-col grande"><div class="per">${im(d.quien + ':mal')}${d.items.map(it => `<button class="pt" data-p="${it[0]}" aria-label="${d.oye ? 'punto' : it[1]}" style="left:${P[it[0]][0]}%;top:${P[it[0]][1]}%"></button>`).join('')}</div><div class="pan"><div class="fr" id="fr">${d.oye ? '' : 'Toca un punto rojo'}</div><div class="msg" id="msg"></div>${d.oye ? '<div class="ops"><button class="op barro" id="ot">Escuchar otra vez</button><button class="op barro" id="lee">Leer la frase</button></div>' : ''}<div class="lista" id="l"></div></div></div>`;
    const ap = it => { ya.add(it[0]); $(`.pt[data-p=${it[0]}]`).classList.add('hecho'); $('#l').insertAdjacentHTML('beforeend', `<span>${pl(it[1])}</span>`); prog(++n); if (n === TOT) cerrar(d.fin); };
    const pide = () => { if (n < TOT) { $('#fr').innerHTML = '¿Dónde le duele?'; habla(orden[n][2]); } };
    if (d.oye) { pide(); $('#ot').onclick = () => habla((orden[n] || orden[TOT - 1])[2], .7); $('#lee').onclick = () => { if (n < TOT) $('#fr').innerHTML = md(orden[n][2]); }; }
    $$('.pt').forEach(b => b.onclick = () => {
      const it = d.items.find(x => x[0] === b.dataset.p);
      if (!d.oye) { $('#fr').innerHTML = md(it[2]); habla(it[2]); tono(420, .1); if (!ya.has(it[0])) ap(it); return; }
      if (n >= TOT || ya.has(it[0])) return;
      if (it[0] === orden[n][0]) { sOk(); $('#fr').innerHTML = md(it[2]); msg(bien()); ap(it); T(pide, 1500); } else { sMal(); msg('Eso es ' + it[1] + '. Escucha otra vez.'); habla(orden[n][2], .7); }
    });
  },
  /* semáforo de dos botones con reloj */
  dos(z, d) {
    const L = baraja(d.items); z.classList.add('gig'); let n = 0, racha = 0, lim = d.seg * 1000, t0, ok;
    z.innerHTML = `<div class="cosa" id="co"></div><div class="reloj"><div id="rj"></div></div><div class="ops" style="gap:24px">${d.bot.map((b, i) => `<button class="op barro bb" data-i="${i}" style="min-width:min(260px,40vw);--c:${['#FF9AA2', '#9CC4FF'][i]}">${esc(b)}</button>`).join('')}</div><div class="msg" id="msg"></div>`;
    const sig = () => { ok = false; const it = L[n]; $('#co').innerHTML = (it[2] ? im(it[2]) : '') + `<div class="pan fr" style="width:auto">${md(it[0])}</div>`; t0 = performance.now(); const f = t => { const r = Math.max(0, 1 - (t - t0) / lim); $('#rj').style.transform = `scaleX(${r})`; if (!r && !ok) { racha = 0; } if (r && !ok) RAF = requestAnimationFrame(f); }; cancelAnimationFrame(RAF); RAF = requestAnimationFrame(f); };
    $$('.bb').forEach(b => b.onclick = () => { if (ok) return; const it = L[n]; if (+b.dataset.i === it[1]) { ok = true; racha = performance.now() - t0 < lim ? racha + 1 : 1; sOk(); b.classList.add('si'); $('#co .pan').innerHTML = md(it[3] || it[0]); habla(it[3] || it[0]); msg(racha > 2 ? '¡Racha de ' + racha + '!' : bien()); prog(++n); T(() => { b.classList.remove('si'); if (n < TOT) { msg(''); sig(); } else cerrar(d.fin); }, 1500); } else { racha = 0; sMal(); b.classList.add('no'); T(() => b.classList.remove('no'), 450); msg(d.ay); } });
    sig();
  },
  /* ordenar palabras: items ['frase con | separadores', imagen] */
  fabrica(z, d) {
    let n = 0; const sig = () => { const [f, g] = d.items[n], W = f.split('|'); let puesto = [];
      z.innerHTML = `<div class="pan">${g ? `<div class="imgs"><img src="${src(g)}" alt="" style="height:min(24vh,190px)"></div>` : ''}<div class="via" id="v"></div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div>`;
      const mez = (() => { let m; do m = baraja(W.map((w, i) => i)); while (m.every((v, i) => v === i)); return m; })();
      const pin = () => { $('#v').innerHTML = puesto.map(i => btn(md(W[i]), i)).join(''); $('#o').innerHTML = mez.filter(i => !puesto.includes(i)).map(i => btn(md(W[i]), i)).join('');
        $$('#o .op').forEach(b => b.onclick = () => { puesto.push(+b.dataset.x); tono(380 + puesto.length * 60, .08); pin(); if (puesto.length === W.length) { const s = puesto.map(i => W[i]).join(' '); if (s === W.join(' ')) { sOk(); $$('#v .op').forEach(b => { b.classList.add('si'); b.disabled = true; }); habla(s); msg(bien()); prog(++n); T(() => n < TOT ? sig() : cerrar(d.fin), 2000); } else { sMal(); msg('Mira el orden. Toca una palabra para quitarla.'); } } });
        $$('#v .op').forEach(b => b.onclick = () => { puesto = puesto.filter(i => i !== +b.dataset.x); pin(); }); }; pin(); }; sig();
  },
  /* atrapar los buenos: rondas [{busca, si:[], no:[], n}] */
  atrapa(z, d) {
    TOT = d.items.reduce((s, r) => s + r.n, 0); prog(0); let n = 0, r = 0, c = 0, G = [], ult = 0, ant = 0, bolsa = [];
    z.innerHTML = `<div class="fr" id="bu" style="color:var(--fuerte)"></div><div class="campo" id="ca"></div><div class="msg" id="msg"></div>`; const ca = $('#ca'), ron = () => { $('#bu').innerHTML = md(d.items[r].busca); habla(d.items[r].busca); };
    const crea = () => { const R = d.items[r], hay = G.some(g => g.ok && !g.f), ok = !hay || Math.random() < .5; if (!bolsa.length) bolsa = [baraja(R.si), baraja(R.no)]; const l = bolsa[ok ? 0 : 1]; if (!l.length) { bolsa[ok ? 0 : 1] = baraja(ok ? R.si : R.no); return crea(); } const w = l.pop(), b = document.createElement('button'); b.className = 'gota barro'; b.innerHTML = md(w); ca.append(b); const g = { b, ok, w, y: -70, x: Math.random() * Math.max(10, ca.clientWidth - b.offsetWidth - 10) + 5, v: ca.clientHeight / d.seg * (.85 + Math.random() * .3), a: Math.random() * 6 };
      b.style.transform = `translate(${g.x}px,-70px)`; b.onpointerdown = b.onclick = () => { if (g.f) return; if (g.ok) { g.f = 1; b.classList.add('si'); sOk(); habla(w); prog(++n); c++; T(() => b.remove(), 420); if (n === TOT) { cancelAnimationFrame(RAF); return cerrar(d.fin); } if (c >= R.n) { c = 0; r++; bolsa = []; G.forEach(g => { g.f = 1; g.b.remove(); }); G = []; ron(); } } else { g.f = 1; b.classList.add('no'); sMal(); msg(d.ay); T(() => b.remove(), 500); } }; G.push(g); };
    const f = t => { const dt = Math.min(.05, (t - (ant || t)) / 1000); ant = t; if (t - ult > d.cada) { ult = t; if (G.length < 6) crea(); } G = G.filter(g => { if (g.f) return false; g.y += g.v * dt; if (g.y > ca.clientHeight) { g.b.remove(); return false; } g.b.style.transform = `translate(${g.x + Math.sin(t / 700 + g.a) * 14}px,${g.y}px)`; return true; }); RAF = requestAnimationFrame(f); }; ron(); RAF = requestAnimationFrame(f);
  },
  /* tocar la palabra equivocada: ['El|error*|aquí', 'frase buena', 'por qué'] */
  trampa(z, d) {
    let n = 0; const sig = () => { const [f, buena, pq] = d.items[n]; let ya = false; z.innerHTML = `<div class="pan gran"><div class="ops" id="o">${f.split('|').map(w => btn(esc(w.replace('*', '')), w.endsWith('*') ? 1 : 0)).join('')}</div><div class="fr" id="fr" style="min-height:1.3em;margin-top:18px"></div><div class="msg" id="msg">Hay una palabra mal. ¿Cuál es?</div></div>`;
      $$('#o .op').forEach(b => b.onclick = () => { if (ya) return; if (+b.dataset.x) { ya = true; sOk(); b.classList.add('no'); $('#fr').innerHTML = md(buena); habla(buena); msg(pq); prog(++n); z.insertAdjacentHTML('beforeend', '<button class="gr barro" id="sg">Siguiente</button>'); $('#sg').onclick = () => { $('#sg').remove(); n < TOT ? sig() : cerrar(d.fin); }; if (n === TOT) { $('#sg').remove(); T(() => cerrar(d.fin), 1600); } } else { sMal(); b.classList.add('fuera'); msg('Esa está bien. Busca otra.'); } }); }; sig();
  },
  /* frase con hueco: ['Me ___ la cabeza', ['duele','duelen'], imagen, ayuda] · la primera opción es la buena */
  hueco(z, d) {
    let n = 0; z.innerHTML = `<div class="pan">${`<div class="ruta-j"><img src="${src(d.movil || 'curi-senala')}" id="mv" alt="" style="left:1%"><img class="meta" src="${src(d.meta)}" alt=""></div>`}<div class="imgs" id="g"></div><div class="fr" id="fr" style="margin:10px 0 16px"></div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div>`;
    const sig = () => { const [f, ops, g, ay] = d.items[n]; msg(''); $('#g').innerHTML = g ? `<img src="${src(g)}" alt="" style="height:min(19vh,150px)">` : ''; $('#fr').innerHTML = md(f).replace('___', '<span class="hueco">?</span>'); elige($('#o'), ops, 0, ay || d.ay, o => { const s = f.replace('___', '{' + o + '}'); $('#fr').innerHTML = md(s); habla(s); msg(bien()); prog(++n); $('#mv').style.left = 1 + n / TOT * 82 + '%'; T(() => n < TOT ? sig() : cerrar(d.fin), 1900); }); }; sig();
  },
  /* parejas imagen + palabra */
  memo(z, d) {
    const L = baraja(d.items.flatMap((p, i) => [{ i, h: im(p[1]) }, { i, h: esc(p[0]), t: p[0] }])); let ab = [], n = 0, inten = 0;
    z.innerHTML = `<div class="memo" style="--cols:${d.items.length > 6 ? 7 : 6}">${L.map((c, k) => `<button class="barro tapa" data-k="${k}" aria-label="Carta ${k + 1}"></button>`).join('')}</div><div class="msg" id="msg"></div>`;
    $$('.memo button').forEach(b => b.onclick = () => { if (ab.length > 1 || !b.classList.contains('tapa')) return; const c = L[b.dataset.k]; b.className = 'barro ab'; b.innerHTML = c.h; if (c.t) habla(c.t); else tono(440, .08); ab.push(b); if (ab.length < 2) return; inten++; const [x, y] = ab, ok = L[x.dataset.k].i === L[y.dataset.k].i; T(() => { if (ok) { sOk(); x.className = y.className = 'barro par'; msg('{' + d.items[c.i][0] + '} · ahora dilo tú'); habla(d.items[c.i][0]); prog(++n); if (n === TOT) cerrar('¡En ' + inten + ' intentos!'); } else [x, y].forEach(e => { e.className = 'barro tapa'; e.innerHTML = ''; }); ab = []; }, ok ? 450 : 1100); });
  },
  /* clasificar en cestas: items [texto, cesta, imagen, frase] */
  cestas(z, d) {
    const L = baraja(d.items); let n = 0, ya; z.innerHTML = `<div class="cosa" id="co"></div><div class="cestas">${d.cestas.map((c, i) => `<button class="cesta barro" data-i="${i}" style="--c:${['#D93A45', '#2F6FE4', '#1F9D63'][i]}">${c}<small></small></button>`).join('')}</div><div class="msg" id="msg"></div>`;
    const sig = () => { ya = false; $('#co').remove(); z.insertAdjacentHTML('afterbegin', `<div class="cosa" id="co">${L[n][2] ? im(L[n][2]) : ''}<div class="pan fr" style="width:auto;padding:10px 34px 16px">${esc(L[n][0])}</div></div>`); };
    $$('.cesta').forEach(b => b.onclick = () => { if (ya) return; const it = L[n]; if (+b.dataset.i === it[1]) { ya = true; sOk(); $('#co .pan').innerHTML = md(it[3]); habla(it[3]); if (it[2]) b.querySelector('small').insertAdjacentHTML('beforeend', im(it[2])); msg(bien()); prog(++n); T(() => { if (n < TOT) { msg(''); sig(); } else cerrar(d.fin); }, 1700); } else { sMal(); b.animate([{ transform: 'translateX(-9px)' }, { transform: 'translateX(9px)' }, { transform: 'none' }], 280); msg(d.ay); } }); sig();
  },
  /* escuchar y elegir imagen: items [frase, imagen] */
  oye(z, d) {
    const L = baraja(d.items); let n = 0; z.innerHTML = `<div class="fila"><button class="gr barro" id="ot">Escuchar</button><button class="gr bl barro" id="lee">Leer</button></div><div class="fr" id="fr" style="color:var(--fuerte);min-height:1.3em"></div><div class="ops" id="o"></div><div class="msg" id="msg"></div>`;
    $('#ot').onclick = () => habla(L[Math.min(n, TOT - 1)][0], .75); $('#lee').onclick = () => $('#fr').innerHTML = md(L[Math.min(n, TOT - 1)][0]);
    const sig = () => { const it = L[n]; $('#fr').innerHTML = ''; msg(''); habla(it[0]); const ot = baraja(d.items.filter(x => x[1] !== it[1])).slice(0, S.modo === 'teen' ? 3 : 2); elige($('#o'), [it].concat(ot), 0, 'Escucha otra vez.', () => { $('#fr').innerHTML = md(it[0]); msg(bien()); prog(++n); T(() => n < TOT ? sig() : cerrar(d.fin), 1700); }, o => im(o[1])); }; sig();
  },
  /* unir columnas: [imagen, texto izq, texto der] */
  une(z, d) {
    let a = null, n = 0; const A = baraja(d.items), B = baraja(d.items); z.innerHTML = `<div class="une">${A.map((x, i) => `<button class="barro l" data-i="${d.items.indexOf(x)}">${im(x[0])}<span>${x[1]}</span></button><button class="barro r" data-i="${d.items.indexOf(B[i])}">${im(B[i][3])}<span>${B[i][2]}</span></button>`).join('')}</div><div class="msg" id="msg">Toca un problema y su remedio.</div>`;
    $$('.une button').forEach(b => b.onclick = () => { if (b.disabled) return; if (!a || a.classList.contains('l') === b.classList.contains('l')) { if (a) a.classList.remove('sel'); a = b; b.classList.add('sel'); tono(420, .08); return; } const o = a; a = null; o.classList.remove('sel'); if (o.dataset.i === b.dataset.i) { sOk(); [o, b].forEach(e => { e.style.setProperty('--c', COL[n]); e.disabled = true; }); const it = d.items[b.dataset.i]; msg(it[4]); habla(it[4]); prog(++n); if (n === TOT) cerrar(d.fin); } else { sMal(); msg('¡Uy, ese remedio no sirve!'); } });
  },
  /* ruleta: hablar y el profe decide. items [imagen, pista, modelo] */
  ruleta(z, d) {
    const N = d.items.length, g = 360 / N; TOT = d.n; prog(0); let rot = 0, n = 0, gira = false, pend = [];
    z.innerHTML = `<div class="dos-col"><div class="rul"><div class="d" id="d" style="background:conic-gradient(${d.items.map((_, i) => `${COL[i % 8]} ${i * g}deg ${(i + 1) * g}deg`).join(',')})">${d.items.map((it, i) => { const a = (i + .5) * g * Math.PI / 180; return `<img src="${src(it[0])}" alt="" style="left:${50 + 33 * Math.sin(a)}%;top:${50 - 33 * Math.cos(a)}%">`; }).join('')}</div></div><div class="pan"><div class="fr" id="fr">Gira la ruleta</div><div class="msg" id="msg"></div><div class="ops" id="o"></div></div></div>`;
    const gb = () => { $('#o').innerHTML = '<button class="gr barro" id="gi">¡Girar!</button>'; $('#gi').onclick = () => { if (gira) return; gira = true; $('#gi').disabled = true; if (!pend.length) pend = baraja(d.items.map((_, i) => i)); const k = pend.pop(); rot += 1440 + ((360 - (k + .5) * g) - rot % 360 + 360) % 360; $('#d').style.transform = `rotate(${rot}deg)`; for (let i = 0; i < 12; i++) tono(500, .03, i * i * .017, 'square', .04); T(() => { gira = false; const it = d.items[k]; $('#fr').innerHTML = md(it[1]); msg(''); $('#o').innerHTML = '<button class="gr ver barro" id="si">¡Lo dijo!</button><button class="gr bl barro" id="ot">Otra vez</button><button class="gr bl barro" id="ay">Ayuda</button>'; $('#ay').onclick = $('#ot').onclick = () => { msg(it[2]); habla(it[2]); }; $('#si').onclick = () => { sOk(); prog(++n); if (n >= TOT) { $('#o').innerHTML = ''; msg('¡Qué bien hablas!'); cerrar(d.fin); } else { $('#fr').textContent = '¡Muy bien! Gira otra vez'; msg(''); gb(); } }; }, 2500); }; }; gb();
  },
  /* contra el profe: [imagen, solución] */
  duelo(z, d) {
    const L = baraja(d.items); let n = 0, a = 0, p = 0; const sig = () => { z.innerHTML = `<div class="pan"><div class="marca"><div>${esc(quien())}<b>${a}</b></div><div>Profe<b>${p}</b></div></div><div class="imgs">${im(L[n][0])}</div><div class="fr oculta" id="fr">${md(L[n][1])}</div><div class="ops" style="margin-top:16px"><button class="op barro" id="v">Ver la frase</button><button class="op barro" id="pa" style="--c:#BFF0D4">Punto para ${esc(quien())}</button><button class="op barro" id="pp">Punto para el profe</button></div></div>`; const v = () => { $('#fr').classList.remove('oculta'); }; $('#v').onclick = () => { v(); habla(L[n][1]); }; const pt = q => { q ? a++ : p++; sOk(); v(); $$('#pa,#pp').forEach(b => b.disabled = true); prog(++n); T(() => n < TOT ? sig() : cerrar(a > p ? `¡${esc(quien())} gana ${a} a ${p}!` : a === p ? '¡Empate! Qué partido.' : `Gana el profe ${p} a ${a}. ¡Revancha!`), 900); }; $('#pa').onclick = () => pt(1); $('#pp').onclick = () => pt(0); }; sig();
  },
  /* conversación: [lo que dice el otro, [buena, mala, mala], ayuda] */
  chat(z, d) {
    let n = 0; z.innerHTML = `<div class="dos-col"><div class="per" style="height:min(46vh,400px)">${im(d.quien)}</div><div class="pan"><div class="chat" id="ch"></div><div class="msg" id="msg"></div><div class="ops" id="o" style="flex-direction:column"></div></div></div>`;
    const pon = (t, c) => { $('#ch').insertAdjacentHTML('beforeend', `<p class="${c || ''}">${md(t)}</p>`); $('#ch').scrollTop = 1e5; }; const sig = () => { const it = d.items[n]; pon(it[0]); habla(it[0]); msg(''); elige($('#o'), it[1], 0, it[2], o => { msg(''); $('#o').innerHTML = ''; pon(o, 'yo'); habla(o); prog(++n); T(() => n < TOT ? sig() : cerrar(d.fin), 2300); }); }; sig();
  },
  /* historia con decisiones: [img[], texto, [buena, mala…], reacción si falla] */
  decide(z, d) {
    let n = 0; const sig = () => { const [g, t, ops, mal] = d.items[n]; z.innerHTML = `<div class="pan"><div class="imgs">${g.map((x, k) => im(x, k ? 'ch' : '')).join('')}</div><div class="fr" style="margin:10px 0 16px;font-size:clamp(22px,2.8vw,34px)">${md(t)}</div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div>`; habla(t); elige($('#o'), ops, 0, mal, () => { msg(bien()); prog(++n); T(() => n < TOT ? sig() : cerrar(d.fin), 1500); }); }; sig();
  },
  /* pacientes: {q, dice, pasa:[…], consejo:[…]} */
  consulta(z, d) {
    let n = 0; TOT = d.items.length; const sig = () => { const p = d.items[n]; z.innerHTML = `<div class="dos-col"><div class="per" style="height:min(56vh,480px)"><img id="pi" src="${src(p.q + ':mal')}" alt=""></div><div class="pan"><div class="fr" id="fr">Paciente ${n + 1}</div><div class="ops" style="margin:14px 0"><button class="op barro" id="ot">Escuchar</button><button class="op barro" id="lee">Leer</button></div><div class="fr" id="q" style="font-size:26px"></div><div class="ops" id="o" style="margin-top:12px"></div><div class="msg" id="msg"></div></div></div>`; habla(p.dice); $('#ot').onclick = () => habla(p.dice, .75); $('#lee').onclick = () => { $('#fr').style.fontSize = 'clamp(20px,2.3vw,28px)'; $('#fr').innerHTML = md(p.dice); };
      $('#q').textContent = '¿Qué le pasa?'; elige($('#o'), p.pasa, 0, 'Escucha otra vez al paciente.', () => T(() => { msg(''); $('#q').textContent = '¿Qué tiene que hacer?'; elige($('#o'), p.consejo, 0, '¡Eso no le ayuda!', o => { habla(o); $('#pi').src = src(p.q + ':feliz'); msg('¡Paciente curado! Ahora dale el consejo tú, en voz alta.'); prog(++n); T(() => n < TOT ? sig() : cerrar(d.fin), 3200); }); }, 1200)); }; sig();
  },
  /* hablar seguido: lista de cosas que el profe marca, con cronómetro */
  habla(z, d) {
    let n = 0, s = 0, iv = null; z.innerHTML = `<div class="dos-col"><div class="per" style="height:min(48vh,420px)">${im(d.quien)}</div><div class="pan"><div class="fila" style="justify-content:space-between"><div class="crono" id="cr">0:00</div><button class="gr barro" id="go">Empezar</button></div><div class="check" style="margin-top:16px">${d.items.map(t => `<button class="barro">${md(t)}</button>`).join('')}</div><div class="msg" id="msg">El profe marca lo que oye.</div></div></div>`;
    const tic = () => { s++; $('#cr').textContent = (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); iv = T(tic, 1000); }; $('#go').onclick = e => { if (iv) { clearTimeout(iv); iv = null; e.target.textContent = 'Seguir'; } else { iv = T(tic, 1000); e.target.textContent = 'Parar'; } };
    $$('.check button').forEach(b => b.onclick = () => { if (b.classList.contains('ok')) return; b.classList.add('ok'); sOk(); prog(++n); if (n === TOT) { clearTimeout(iv); cerrar(s ? `¡${s} segundos hablando!` : '¡Lo has contado todo!'); } });
  }
};
