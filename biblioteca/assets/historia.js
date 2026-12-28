/* ─────────── HISTORIA, CHARLA Y METÁFORAS ───────────
   Cada juego es un capítulo: primero una escena (h), a mitad del juego un personaje se para a hablar (ch),
   y la gramática se cuenta con una metáfora que se puede tocar (juego «metafora»).
   Nada se guarda: lo que cuenta el alumno vive en S.cuenta mientras la clase está abierta. */
S.cuenta = {}; const VISTO = new Set(), HABLADO = new Set();
const qv = n => n.split(/[-:]/)[0].replace(/^lal\d/, 'lal'), dat = (a, k) => a && a[k] && (a[k][S.modo] || null);
/* las palabras van saliendo una a una, como si las dijera */
const palabras = t => pl(t).split(' ').map((w, i) => `<span style="animation-delay:${i * 75}ms">${esc(w)}</span>`).join(' ');

/* ── escena que abre cada capítulo ── */
function escena(k, luego) {
  limpiaT(); S.act = k; const a = C.acts[k], [i, t] = dat(a, 'h'); VISTO.add(k + S.modo);
  $('#m').innerHTML = `<div class="escena"><div class="actor">${im(i)}</div><div class="dicho"><small>Capítulo ${k + 1} de ${C.acts.length} · ${a.t}</small><p>${palabras(t)}</p><button class="gr barro" id="va">${a.va || '¡Vamos!'}</button></div></div>`;
  mueve($('.actor'), [{ transform: 'translateX(-70vw) rotate(-14deg)' }, { transform: 'none' }], { duration: 900, easing: MUELLE }); mueve($('.dicho'), [{ transform: 'translateY(40px) scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, delay: 180, fill: 'backwards', easing: MUELLE });
  $('.actor').onclick = () => { FX.boing(); habla(t, qv(i)); }; $('#va').onclick = () => { FX.pop(); calla(); luego(); }; habla(t, qv(i)); scrollTo(0, 0);
}
const juega0 = juega; juega = k => dat(C.acts[k], 'h') && !VISTO.has(k + S.modo) ? escena(k, () => juega0(k)) : juega0(k);

/* ── charla: [quién, pregunta, [[dibujo, respuesta, reacción]×3], para seguir, para tu profe] ── */
async function charla() {
  const k = S.act, c = dat(C.acts[k], 'ch'); if (!c || HABLADO.has(k + S.modo)) return; HABLADO.add(k + S.modo); BLOQ = true;
  await espera(420); let i = 0; while (HAB && i++ < 60) await espera(80); if (S.act !== k || !$('#z')) { BLOQ = false; return; } limpiaChis();
  const [q, preg, ops, mas, dev] = c, e = capa(`<div class="corro"><div class="actor">${im(q)}</div><div class="habla-c"></div></div>`, 'charla'), H = e.querySelector('.habla-c'), A = e.querySelector('.actor'); let fin; const P = new Promise(r => fin = r);
  const paso = (n, tag, t, voz, resto) => { H.innerHTML = `<div class="pasos-c">${[1, 2, 3].map(x => `<i class="${x <= n ? 's' : ''}"></i>`).join('')}<b>${tag}</b></div><p class="gorda">${palabras(t)}</p>${resto}`; mueve(H, [{ transform: 'translateX(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.9,.3,1)' }); if (voz) habla(voz, qv(q)); };
  A.onclick = () => { FX.boing(); habla(preg, qv(q)); mueve(A, [{ transform: 'none' }, { transform: 'scale(1.12,.86)' }, { transform: 'none' }], { duration: 400, easing: MUELLE }); };
  const tres = () => { paso(3, 'Ahora preguntas tú', dev, 0, `<p class="suave">Haz la pregunta en voz alta. Tu profe contesta de verdad.</p><div class="ops"><button class="gr barro" id="ya">Ya me ha contestado</button></div>`); $('#ya').onclick = () => { FX.ok(); fin(); }; };
  const dos = (img, resp, reac) => { S.cuenta[k] = [img, resp]; chispas(A); FX.ok(); paso(2, 'Cuéntame más', reac ? reac + ' ' + mas : mas, reac ? [reac, mas] : mas, `<div class="ops">${resp ? `<span class="dijo">${im(img)}${esc(resp)}</span>` : ''}<button class="gr barro" id="ya">Ya lo ha contado</button></div>`); mueve(A, [{ transform: 'none' }, { transform: 'translateY(-34px) rotate(6deg)' }, { transform: 'none' }], { duration: 520, easing: MUELLE }); $('#ya').onclick = tres; };
  paso(1, 'Hablamos', preg, preg, `<div class="resp">${ops.map((o, j) => `<button class="barro" data-r="${j}">${im(o[0])}<b>${esc(o[1])}</b></button>`).join('')}</div><form class="otra"><label for="ot">Otra respuesta:</label><input id="ot" maxlength="40" autocomplete="off"><button class="bt barro">Vale</button></form><p class="nota">Deja diez segundos de silencio antes de ayudar. Si contesta con una palabra, repítela tú dentro de una frase entera y sigue la conversación. Aquí no se corrige: se habla.</p>`);
  entra($$('.resp button', e), 80); $$('.resp button', e).forEach(b => b.onclick = () => dos(...ops[b.dataset.r])); e.querySelector('form').onsubmit = v => { v.preventDefault(); const t = $('#ot').value.trim(); if (t) dos(q, t, ''); };
  mueve(A, [{ transform: 'translateY(90vh)' }, { transform: 'none' }], { duration: 850, easing: MUELLE }); FX.sube();
  const id = setInterval(() => { if (S.act !== k || !e.isConnected) fin(); }, 400); await P; clearInterval(id); calla(); await mueve(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 220 }).finished; e.remove(); BLOQ = false; OCIO = performance.now();
}
const limpiaChis = () => $$('.meme,.ev.libre,.asoma').forEach(x => x.remove());
/* a mitad del juego; en los juegos con reloj, al acabar */
const ALFINAL = ['atrapa', 'fusion', 'maquina', 'duelo', 'habla', 'ruleta'];
const avanza0 = avanza; avanza = n => { const a = C && C.acts[S.act]; if (a && n >= Math.ceil(TOT / 2) && n < TOT && dat(a, 'ch') && !HABLADO.has(S.act + S.modo) && !ALFINAL.includes(a.tipo)) { quitaRaros(); charla(); } else avanza0(n); };
const cerrar0 = cerrar; cerrar = t => { if (CERR) return; CERR = true; const k = S.act; if (dat(C.acts[k], 'ch') && !HABLADO.has(k + S.modo)) sigue(async () => { await charla(); if (S.act === k && $('#z')) cerrar0(t); }, 700); else cerrar0(t); };
/* ─────────── METÁFORAS ─────────── */
const TOC = n => { if (n) { for (const t of [0, .2, .4]) { nota(170, 70, .1, t, 'triangle', .5); ruido(.04, 900, 300, .3, t); } } else for (let i = 0; i < 11; i++) { const t = i * .085 + Math.random() * .05; nota(140 + Math.random() * 90, 70, .09, t, 'triangle', .45); ruido(.04, 1000, 300, .25, t); } };
const MET = {
  /* una palabra que ya conoce, disfrazada de español: el disfraz cambia el sonido, no la cosa. v: dibujo · e: en inglés · s: sílabas (la fuerte, en mayúsculas) */
  disfraz: {
    monta: i => `<div class="disf"><div class="ropa-v">${i.e}</div><div class="quien-d">${im(i.v)}</div><div class="ropa-n">?</div></div>`,
    listo: z => mueve(z.querySelector('.quien-d'), [{ transform: 'translateY(-90vh) rotate(-60deg)' }, { transform: 'none' }], { duration: 850, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || 'Es la misma cosa con otra ropa. Mira el principio de la palabra.',
    bien: async (z, i) => { const q = z.querySelector('.quien-d'), n = z.querySelector('.ropa-n'); FX.sube(); mueve(z.querySelector('.ropa-v'), [{ transform: 'none' }, { transform: 'translate(-20vw,60vh) rotate(-200deg)', opacity: 0 }], { duration: 700, easing: 'ease-in', fill: 'forwards' }); await mueve(q, [{ transform: 'none' }, { transform: 'rotateY(1080deg) scale(.5)' }, { transform: 'rotateY(1440deg)' }], { duration: 900 }).finished; n.innerHTML = i.s.split('-').map(x => x === x.toUpperCase() ? `<b>${x}</b>` : x).join('·'); n.classList.add('ya'); FX.tachan(); chispas(n); mueve(n, [{ transform: 'scale(.2)' }, { transform: 'none' }], { duration: 600, easing: MUELLE }); }
  },
  /* el nombre es una etiqueta: yo me la pego (me), a ti te la pego (te), él se la pone (se). g: [dibujo, nombre, quién] */
  etiqueta: {
    monta: i => `<div class="etis n${i.g.length}">${i.g.map((x, k) => `<div class="et"><small>${x[2]}</small>${im(x[0])}<b class="${k === i.k ? 'falta' : ''}">${k === i.k ? '¿?' : x[1]}</b></div>`).join('')}</div>`,
    listo: (z, i) => mueve($$('.et', z)[i.k], [0, 7, -7, 7, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 900, delay: 700 }), ops: i => i.op, ay: i => i.ay || 'Mira quién lleva la etiqueta vacía.',
    bien: async (z, i) => { const b = $$('.et', z)[i.k].querySelector('b'), t = b.getBoundingClientRect(), f = $('#fr').getBoundingClientRect(); b.textContent = i.g[i.k][1]; b.classList.remove('falta'); FX.aire(); await mueve(b, [{ transform: `translate(${f.left + f.width / 2 - t.left - t.width / 2}px,${f.top - t.top}px) scale(.3) rotate(-400deg)` }, { transform: 'none' }], { duration: 700, easing: 'ease-in' }).finished; FX.plof(); FX.boing(); mueve(b.parentNode, [{ transform: 'none' }, { transform: 'scale(1.18,.8)' }, { transform: 'none' }], { duration: 600, easing: MUELLE }); }
  },
  /* un nombre es un tren: cada letra es un vagón */
  tren: {
    monta: i => `<div class="trenn"><div class="loco">${im('h_tuki')}</div>${[...i.n].map((l, k) => `<div class="vag ${k === i.k ? 'falta' : ''}" style="--c:${COL[k % 8]}">${k === i.k ? '?' : l}</div>`).join('')}<div class="pasa">${im(i.v)}</div></div>`,
    listo: z => { FX.motor(.6); mueve(z.querySelector('.trenn'), [{ transform: 'translateX(110vw)' }, { transform: 'none' }], { duration: 1100, easing: 'cubic-bezier(.1,.8,.3,1)' }); }, ops: i => i.op, ay: i => i.ay || 'Escucha otra vez. Mira los otros vagones.',
    bien: async (z, i) => { const v = z.querySelector('.vag.falta'); v.textContent = i.n[i.k]; v.classList.remove('falta'); await mueve(v, [{ transform: 'translateY(-60vh) rotate(-30deg)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.5,0,1,.7)' }).finished; FX.plof(); [0, .22].forEach(t => { nota(620, 600, .16, t, 'square', .06); nota(780, 760, .16, t, 'square', .05); }); const L = [...z.querySelectorAll('.vag')].reverse(); $$('.vag', z).forEach((e, k) => mueve(e, [{ transform: 'none' }, { transform: 'translateY(-22px)' }, { transform: 'none' }], { duration: 380, delay: k * 200 })); await espera(L.length * 200); }
  },
  /* el dolor es una visita: la puerta dice de quién es la casa; el número de visitas decide el verbo */
  puerta: {
    monta: i => `<div class="portal"><b class="placa">${i.casa}</b><div class="hoja-p">${im('v_marco')}<div class="visitas n${i.v.length}">${i.v.map(v => im(v)).join('')}</div><button class="hoja" aria-label="Escuchar otra vez">${im('v_puerta')}<span class="pm">${i.q === 'p' ? '?' : i.p}</span></button></div></div>`,
    listo: (z, i) => { const f = () => { TOC(i.v.length === 1); mueve(z.querySelector('.hoja'), Array.from({ length: 9 }, (_, k) => ({ transform: `translateX(${k % 2 ? 5 : -5}px)` })), { duration: i.v.length === 1 ? 420 : 950 }); }; z.querySelector('.hoja').onclick = f; T(f, 500); },
    ops: i => i.op || ({ n: i.v.length > 1 ? ['Muchos', 'Uno'] : ['Uno', 'Muchos'], v: i.v.length > 1 ? ['[duelen]', '{duele}'] : ['{duele}', '[duelen]'], p: [i.p, ...['Me', 'Te', 'Le'].filter(x => x !== i.p)] })[i.q],
    ay: i => i.ay || ({ n: 'Toca la puerta y escucha otra vez.', v: 'Un golpe: duele. Muchos golpes: duelen.', p: 'Lee el cartel: ¿de quién es la casa?' })[i.q],
    bien: async (z, i) => { z.querySelector('.pm').textContent = i.p; FX.sube(); for (let k = 0; k < 4; k++) nota(180 + k * 25, 230 + k * 25, .12, k * .1, 'sawtooth', .03); z.querySelector('.portal').classList.add('abierta'); $$('.visitas .fig', z).forEach((f, k) => mueve(f, [{ transform: 'translateY(60px) scale(.3)' }, { transform: 'none' }], { duration: 800, delay: 260 + k * 130, easing: MUELLE, fill: 'backwards' })); await espera(420); }
  },
  /* la mochila lleva cosas (tengo); la nube dice el tiempo que hace dentro de ti (estoy) */
  mochila: {
    monta: i => `<div class="equipaje"><div class="mo">${im('v_mochila')}<b class="t">Tengo</b></div><div class="cosa-m">${im(i.v)}<b>${i.w}</b></div><div class="nu">${im('v_nube')}<b class="e">Estoy</b></div></div>`,
    listo: () => { }, ops: i => i.op || (i.s === 't' ? ['{Tengo}', '[Estoy]'] : ['[Estoy]', '{Tengo}']), ay: i => i.ay || (i.s === 't' ? 'Es una cosa que llevas encima. ¿Dónde se guardan las cosas?' : 'No es una cosa. Es cómo estás hoy, como el tiempo.'),
    bien: async (z, i) => { const c = z.querySelector('.cosa-m'), d = z.querySelector(i.s === 't' ? '.mo' : '.nu'), a = c.getBoundingClientRect(), b = d.getBoundingClientRect(), x = b.left + b.width / 2 - a.left - a.width / 2; z.querySelector(i.s === 't' ? '.nu' : '.mo').style.opacity = .35; FX.sube();
      if (i.s === 't') { d.querySelector('.fig').classList.add('b'); await mueve(c, [{ transform: 'none' }, { transform: `translate(${x * .6}px,-150px) scale(.8) rotate(-160deg)`, offset: .5 }, { transform: `translate(${x}px,-30px) scale(.12) rotate(-340deg)` }], { duration: 800, easing: 'ease-in', fill: 'forwards' }).finished; FX.plof(); FX.prrt(); mueve(d, [{ transform: 'none' }, { transform: 'scale(1.2,.8)' }, { transform: 'none' }], { duration: 600, easing: MUELLE }); }
      else { await mueve(d, [{ transform: 'none' }, { transform: `translate(${-x}px,-70px) scale(.8)` }], { duration: 800, easing: 'ease-in-out', fill: 'forwards' }).finished; if (!i.sol) { ruido(1.4, 3000, 1800, .1); for (let k = 0; k < 16; k++) { const g = document.createElement('i'); g.className = 'lluv'; g.style.cssText = `left:${10 + k * 5}%;animation-delay:${k * 47 % 500}ms`; c.append(g); } } else FX.tachan(); } }
  },
  /* de una orilla a la otra solo se pasa por el puente QUE */
  puente: {
    monta: i => `<div class="rio"><div class="or iz">${im('v_orilla')}<div class="cruza">${im(i.v)}</div><b class="t">${i.h === 's' ? '?' : i.s}</b></div><div class="ag"><div class="tab ${i.h === 'q' ? 'no' : ''}">${im(i.tb || 'v_tabla')}</div></div><div class="or de">${im('v_orilla')}<div class="me">${im(i.g)}</div><b class="v">${i.h === 'i' ? '?' : i.i}</b></div></div>`,
    listo: () => { }, ops: i => i.op, ay: i => i.ay || ({ q: 'El puente se llama QUE.', s: '¿Quién cruza? Mira la orilla de la izquierda.', i: 'El verbo de la otra orilla no cambia: termina en -ar, -er o -ir.' })[i.h],
    mal: z => { const v = z.querySelector('.cruza'); if (!z.querySelector('.tab.no')) return; FX.baja(); mueve(v, [{ transform: 'none' }, { transform: 'translate(60%,-40%) rotate(20deg)', offset: .3 }, { transform: 'translate(120%,120%) rotate(150deg)', offset: .6 }, { transform: 'translate(120%,120%) rotate(150deg)', opacity: 0, offset: .75 }, { transform: 'translateY(-160%)', opacity: 1, offset: .76 }, { transform: 'none' }], { duration: 1700 }); T(FX.plof, 1000); },
    bien: async (z, i) => { z.querySelector('.iz b').textContent = i.s; z.querySelector('.de b').textContent = i.i; const b = z.querySelector('.tab'), v = z.querySelector('.cruza'); if (b.classList.contains('no')) { b.classList.remove('no'); FX.baja(); await mueve(b, [{ transform: 'translateY(-90vh) rotate(-12deg)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.5,0,1,.7)' }).finished; FX.bum(); mueve(z.querySelector('.rio'), [0, 10, -6, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 320 }); await espera(200); }
      const d = z.querySelector('.de').getBoundingClientRect().left - z.querySelector('.iz').getBoundingClientRect().left - v.offsetWidth * .3; for (let k = 0; k < 5; k++) nota(420 + k * 60, 620 + k * 60, .08, k * .22, 'triangle', .1); await mueve(v, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => ({ transform: `translate(${d * k / 10}px,${k % 2 ? -26 : 0}px) rotate(${k % 2 ? 6 : -4}deg)` })), { duration: 1300, easing: 'linear', fill: 'forwards' }).finished; }
  }
};
JUEGOS.metafora = (z, d) => {
  let n = 0;
  const sig = () => {
    const i = d.items[n], M = (MET[i.m] || MET[d.m]); z.innerHTML = `<div class="met ${d.m === 'puerta' ? '' : 'ancha'}">${M.monta(i)}<div class="pan pmet"><div class="fr" id="fr">${md(i.pr || d.pr)}</div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div></div>`; M.listo(z, i); /* tras: la frase del guía llega después de acertar, para no soplar la respuesta */ const B0 = d.bo || (C.acts.find(a => a.tipo === 'metafora') || {}).bo; if (!d.tras) { di(i.b); if (n) habla(i.b, 'curi'); } else if (n) di(B0); const O = M.ops(i);
    elige($('#o'), O, 0, j => { if (M.mal) M.mal(z); return M.ay(i); }, async () => { $('#fr').innerHTML = md(i.t); msg(''); if (d.tras) { di(i.b); habla(i.b, 'curi'); } await M.bien(z, i); for (let k = 0; d.tras && HAB && k < 40; k++) await espera(100); if (!z.isConnected || !$('#o')) return; const q = i.dq || i.v; habla(i.d, qv(Array.isArray(q) ? q[0] : q)); $('#o').innerHTML = `<button class="gr barro" id="sg">¡Lo he dicho! Siguiente</button>`; let y = 0; $('#sg').onclick = () => { if (y++) return; prog(++n); sigue(n < TOT ? sig : cierre, 150); }; T(function f() { if (HAB) return T(f, 200); if ($('#sg')) habla(i.t); }, 700); });
  };
  /* se da la vuelta: el alumno se lo explica al profe */
  const cierre = () => { z.innerHTML = `<div class="pan chuleta"><h3>${d.te || 'Ahora me lo explicas tú'}</h3>${d.regla.map(r => `<div>${im(r[0])}<p>${md(r[1])}</p></div>`).join('')}<button class="gr barro" id="sg">¡Explicado!</button></div>`; entra($$('.chuleta>*', z), 130); di(d.ex); habla(d.ex, 'curi'); let y = 0; $('#sg').onclick = () => { if (!y++) cerrar(d.fin); }; };
  TOT = d.items.length; sig();
};
VOCES.metafora = d => [...d.items.flatMap(i => [[i.b, 'curi'], [i.d, qv([].concat(i.dq || i.v)[0])], [i.t, 'voz']]), [d.ex, 'curi']];
const vocesDe0 = vocesDe; vocesDe = (c, m) => [...vocesDe0(c, m), ...c.acts.flatMap(a => { const h = a.h && a.h[m], x = a.ch && a.ch[m]; return [...(h ? [[h[1], qv(h[0])]] : []), ...(x ? [[x[1], qv(x[0])], ...x[2].map(o => [o[2], qv(x[0])]), [x[3], qv(x[0])]] : [])]; })];
