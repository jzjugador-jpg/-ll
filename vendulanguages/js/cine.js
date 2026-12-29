/* ── CINE: lo que hace que esto se vea como una película y no como un formulario ──
   anima()    un personaje actúa (hojas de dibujos hechas en Blender: herramientas/anima.py)
   peli()     la escena que se cumple cuando dices algo (vídeos cortos: herramientas/cine.py)
   golpe()    tu frase, enorme, palabra por palabra
   estreno()  al final de la clase, la película hecha con las frases que dijiste */
const VEL = () => window.VEL || 1, GN = { h: 8, j: 10, s: 8, n: 6 };                       // h hablar · j alegría · s susto · n decir que no
const GEST = { colette: 'hjs', marcel: 'hjsn', escargot: 'hjn', gargola: 'hjn', lune: 'hjn', fromage: 'hj', caniche: 'hj', baguette: 'hj', haruko: 'hjs', tanuki: 'hjsn', kiku: 'hjn', rana: 'hjn', neko: 'hj', onigiri: 'hj', daruma: 'hj', jefe: 'hjs', dot: 'hjs', walt: 'hjsn', june: 'hjsn', earl: 'hj', yo: 'hjs', moon: 'hj', horse: 'hj', sandwich: 'hj', cactus: 'hjn', pigeon: 'hjn', breakfast: 'hjn', vera: 'hjsn', otis: 'hjs', kevin: 'hjs', chela: 'hjs', wilmer: 'hjsn', aurora: 'hjn', nelson: 'hjs', chiguire: 'hj', arepa: 'hj', guacamaya: 'hj', avila: 'hjn', marisol: 'hjs', tito: 'hjs', pancho: 'hj', mar: 'hjn', mango: 'hjn', greca: 'hjn' }, HOJAS = {};
const hoja = (q, g) => { const k = q + '_' + g; if (!HOJAS[k]) { const I = HOJAS[k] = new Image(); I.src = src('a_' + k); } return HOJAS[k]; };
const reparto = L => L.forEach(q => [...(GEST[q] || '')].forEach(g => hoja(q, g)));
const quieta = e => { if (!e) return; clearInterval(e._a); e._a = 0; e.classList.remove('vivo'); $('.an', e)?.remove(); };
/* modo: 'una' (y vuelve a su sitio), 'bucle' o 'queda' (se congela en la última pose). Devuelve false si no tiene ese gesto */
function anima(e, g, modo = 'una') {
  const q = e?.dataset.q, I = e && $('img', e); if (CALMA || !I || !GEST[q]?.includes(g) || $('.gorro', e)) return false; const H = hoja(q, g); if (!H.complete || !H.naturalWidth || !I.naturalWidth) return false;
  quieta(e); const n = GN[g], filas = Math.ceil(n / 5), r = Math.min(e.clientWidth / I.naturalWidth, e.clientHeight / I.naturalHeight), w = I.naturalWidth * r * 1.24, h = I.naturalHeight * r * 1.3, d = document.createElement('i'); d.className = 'an';
  d.style.cssText = `width:${w}px;height:${h}px;left:${(e.clientWidth - w) / 2}px;background:url(${H.src}) 0 0/500% ${filas * 100}%`; e.append(d); e.classList.add('vivo'); let i = 0;
  e._a = setInterval(() => { i++; if (i >= n) { if (modo === 'bucle') i = 0; else if (modo === 'queda') i = n - 3; else return quieta(e); } d.style.backgroundPosition = `${(i % 5) * 25}% ${filas > 1 ? Math.floor(i / 5) * 100 / (filas - 1) : 0}%`; }, 83); return true;
}
const actua = (g, modo) => anima($('#esc .act'), g, modo);
/* tócalos: también están vivos cuando no les toca hablar */
$('#acts').addEventListener('click', v => { const e = v.target.closest('.act'); if (!e || $('#juego').classList.contains('peli') || e._a) return; v.stopPropagation(); const g = azar(['j', 's', 'n'].filter(g => GEST[e.dataset.q]?.includes(g)).concat('j')); fx(g === 'j' ? 'ding' : 'uh'); anima(e, g); });

/* ── las escenas que se cumplen: [título, sonidos [segundo, cuál]] ── */
const quitaPeli = () => { $$('#esc .clip').forEach(e => e.remove()); $('#esc').classList.remove('conpeli'); };
function peli(n) { n = archivoDe(n);
  quitaPeli(); const k = n.split('_')[0], E = $('#esc'), D = document.createElement('div'); D.className = 'clip'; D.innerHTML = `${im('c_' + n, 'bor')}${CALMA ? im('c_' + n) : `<video src="${ruta(`img/c_${n}.mp4`)}" muted playsinline preload="auto"></video>`}`; E.append(D); E.classList.add('conpeli'); if (!S.p.includes(k)) { S.p.push(k); guarda(); }
  PELIS[k][1].forEach(([t, s]) => setTimeout(() => { if (D.isConnected) fx(s); }, t * 1000)); if (CALMA) return espera(900);
  const V = $('video', D); return new Promise(r => { let ya = 0; const fin = ok => { if (ya) return; ya = 1; if (!ok && D.isConnected) { V.outerHTML = im('c_' + n, 'fij'); $('.fij', D).onerror = quitaPeli; } r(); }; V.onended = () => fin(1); V.onerror = () => fin(0); setTimeout(() => fin(V.currentTime > 0), 4200); V.play().catch(() => fin(0)); });
}
const precarga = L => L.forEach(n => { fetch(ruta(`img/c_${n}.mp4`)).catch(() => { }); new Image().src = src('c_' + n); });

/* ── tu frase, a lo grande ── */
function confeti() { if (CALMA) return; const D = document.createElement('div'); D.className = 'confeti'; D.innerHTML = Array.from({ length: 34 }, (_, i) => `<i style="--x:${(Math.random() * 2 - 1) * 52}vw;--y:${-14 - Math.random() * 46}vh;--g:${Math.random() * 1400 - 700}deg;background:var(--${['cp', 'cv', 'cq', 'cn', 'crema'][i % 5]});animation-delay:${Math.random() * .12}s"></i>`).join(''); $('#app').append(D); setTimeout(() => D.remove(), 2100); }
const zumba = p => { try { navigator.vibrate?.(p); } catch { } };
async function golpe(t, { falsa, suave } = {}) {
  const id = VIAJE;
  const tx = llena(t), W = tx.split(' '), D = document.createElement('div'), ANCHO = /[぀-ヿ]/.test(tx) ? 1.75 : 1, L = Math.max(...W.map(w => w.length)) * ANCHO; D.className = 'golpe' + (suave ? ' suave' : '') + (falsa ? ' falsa' : ''); D.style.setProperty('--l', Math.max(L, Math.sqrt(tx.length * ANCHO) * 1.75).toFixed(2));
  D.innerHTML = `${suave ? '' : '<div class="rayos"></div>'}<p>${W.map(w => `<b>${esc(w)}</b>`).join(' ')}</p>${leeH(tx)}${falsa ? `<em>${_('Toma falsa {0}. Aquí también se cumple.', falsa)}</em>` : ''}`; $('#app').append(D);
  const B = $$('b', D), v = suave ? null : habla('yo', t), paso = Math.min(260, 1100 / B.length) * (suave ? .45 : 1);
  for (const b of B) { b.classList.add('ya'); if (!suave) { fx('sello'); zumba(18); if (!CALMA) $('#juego').animate([{ transform: 'translate(3px,-5px)' }, { transform: 'translate(-3px,3px)' }, { transform: 'none' }], { duration: 130 }); } await espera(paso); }
  await v; if (!suave && !falsa) { confeti(); fx('bien'); zumba([30, 40, 60]); } await espera(suave ? 620 : 520); D.classList.add('sale'); setTimeout(() => D.remove(), 260); await espera(suave ? 60 : 200);
  if (id !== VIAJE) await new Promise(() => { });                                          // salió al menú: esta clase ya no sigue
}

/* ── LA PELÍCULA QUE DIJISTE ── */
let ROLLO = [], TOMAS = 0; const apunta = o => ROLLO.push({ f: $('#esc').dataset.f, q: $('#esc').dataset.q, ...o });
function montaje() { const v = new Set(), L = ROLLO.filter(o => !v.has(o.t) && v.add(o.t)); while (L.length > 8) { const i = L.findIndex((o, i) => i > 0 && !o.peli); L.splice(i < 0 ? 1 : i, 1); } return L; }
async function estreno(i) {
  const L = montaje(), id = VIAJE; if (L.length < 2) return; const J = $('#juego'), H = $('#hora'); globo(''); narra(''); verTicket(); quitaPeli(); J.classList.add('peli'); escenario({ f: CLASES(S.x, S)[i].f, oscuro: 1 }); $('#tramos').innerHTML = '';
  H.innerHTML = `<small>${_('Clase {0} · El estreno', i + 1)}</small>${_('La película que dijiste')}<span>${_('Escrita en inglés por {0}', esc(S.n))}</span>`; H.hidden = false; panel(`<p class="sub">${_('Cada escena salió de una frase tuya.')}</p><button class="gr" id="ve">${_('Verla')}</button><button class="tx" id="nv">${_('Saltar')}</button>`, 'franja'); fx('ding');
  const salta = await Promise.race([clic('#ve').then(() => 0), clic('#nv').then(() => 1)]); H.hidden = true; if (salta || id !== VIAJE) { J.classList.remove('peli'); return; }
  let fuera = 0; panel(`<p class="sub">${_('Todo esto lo dijiste tú.')}</p><button class="tx" id="nv">${_('Saltar')}</button>`, 'franja'); $('#nv').onclick = () => { fuera = 1; calla(); }; tramos(0, L.length);
  for (const [k, o] of L.entries()) {
    if (fuera || id !== VIAJE) break; tramos(k, L.length, 1); escenario({ f: o.f, q: o.q, y: o.y || [], cara: '' }); const D = document.createElement('p'); D.className = 'rotulo'; D.innerHTML = llena(o.t).split(' ').map((w, j) => `<b style="animation-delay:${j * 90}ms">${esc(w)}</b>`).join(' '); $('#esc').append(D); fx('estatica');
    const c = o.peli ? peli(o.peli) : (actua('j'), espera(900)); await Promise.all([c, habla('yo', o.v || o.t)]); await espera(420); D.remove(); quitaPeli();
  }
  J.classList.remove('peli'); $$('.rotulo').forEach(e => e.remove());
}
const tramos = (i, n, v = 0) => { const T = $('#tramos'); if (T.childElementCount !== n) T.innerHTML = '<i><b></b></i>'.repeat(n); $$('b', T).forEach((b, j) => { b.style.transform = `scaleX(${j < i ? 1 : j === i ? v : 0})`; }); };

/* ── el cartel para compartir: se dibuja aquí mismo con las frases de la clase ── */
async function cartel(L, i, titulo = _('{0} ya dice esto en inglés', S.n)) {
  const W = 1080, H = 1350, c = document.createElement('canvas'), g = c.getContext('2d'), I = new Image(); c.width = W; c.height = H; I.src = src(CURSO.poster); await I.decode().catch(() => { }); await Promise.all([document.fonts.load('80px Shrikhand'), document.fonts.load('700 34px Cou'), document.fonts.load('600 34px Atk')]).catch(() => { });
  g.fillStyle = '#0B2B33'; g.fillRect(0, 0, W, H); if (I.naturalWidth) { const r = W / I.naturalWidth; g.drawImage(I, 0, H - I.naturalHeight * r + 245, W, I.naturalHeight * r); }
  let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#0B2B33'); q.addColorStop(.5, '#0B2B33f8'); q.addColorStop(.63, '#0B2B3300'); q.addColorStop(1, '#0B2B3300'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  const parte = (t, an) => { const o = []; let l = ''; for (const w of t.split(' ')) { if (g.measureText(l + w).width > an && l) { o.push(l.trim()); l = ''; } l += w + ' '; } return [...o, l.trim()]; };
  g.textBaseline = 'alphabetic'; const v = 'Vendu', l = 'Languages'; g.font = '46px Shrikhand'; g.fillStyle = '#FF8468'; g.fillText(v, 70, 104); g.fillStyle = '#FFF4DF'; g.fillText(l, 70 + g.measureText(v).width, 104); g.fillStyle = '#FFC245'; g.font = '700 32px Cou'; g.textAlign = 'right'; g.fillText(_('{0} · clase {1}', uniDe(i + 1).n, i + 1), W - 70, 100); g.textAlign = 'left'; g.fillStyle = '#FFF4DF'; g.font = '82px Shrikhand'; let y = 214; for (const l of parte(titulo, W - 260)) { g.fillText(l, 70, y); y += 88; } y -= 26;
  for (const [k, o] of L.slice(-5).entries()) { g.font = '700 44px Atk'; const t = llena(o.t), w = Math.min(W - 140, g.measureText(t).width + 60), x = k % 2 ? W - 70 - w : 70; g.fillStyle = k % 2 ? '#FFC245' : '#FFF4DF'; g.beginPath(); g.roundRect(x, y, w, 78, 26); g.fill(); g.fillStyle = '#16262B'; g.fillText(t, x + 30, y + 54, w - 60); y += 92; }
  return c;
}
async function comparte(L, i) {
  const c = await cartel(L, i), b = await new Promise(r => c.toBlob(r, 'image/jpeg', .9)), F = new File([b], 'lo-que-ya-digo.jpg', { type: 'image/jpeg' }), u = URL.createObjectURL(b), puede = navigator.canShare?.({ files: [F] });
  const D = hojaModal(`<h2>${_('Lo que ya dices')}</h2><img class="car" src="${u}" alt="${_('Cartel con tus frases en inglés')}">${puede ? `<button class="gr" id="en">${_('Compartir la imagen')}</button>` : `<a class="gr" href="${u}" download="lo-que-ya-digo.jpg">${_('Descargar la imagen')}</a>`}<p class="nota">${_('Si no se descarga, mantén el dedo sobre la imagen y guárdala.')}</p>`); $('#en', D) && ($('#en', D).onclick = () => navigator.share({ files: [F] }).catch(() => { }));
}
