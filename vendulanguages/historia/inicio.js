/* ── LA ENTRADA DE HISTORIA ── una línea del tiempo: se entra por el momento que toca */
/* cuándo, clase, dibujo, color */
const LINEA = [['Hace 600 años', 'antes', 'pueblo', '#FFC32B'], ['1498', 'encuentro', 'barco', '#8FD8FF'], ['Siglo XVI', 'costa', 'guaica', '#3FD08F'], ['Siglo XVIII', 'cacao', 'mazorca', '#FFA557'], ['Siglo XVIII', 'puerto', 'mula', '#5CC4EA'], ['1797', 'plan', 'vela', '#B79CFF'], ['1810 y 1811', 'independencia', 'bandera', '#FF9DC4'], ['1821', 'carabobo', 'llanero', '#F4C94E']];
const ORDEN = LINEA.map(x => x[1]);
function inicio() {
  VIDA++; calla(); quitaMano(); VUELO.replaceChildren(); window.RESP = null; window.FIN = 0; $('meta[name=theme-color]').content = '#17151F'; APP.style.removeProperty('--pc'); const toca = ORDEN.find(c => !S.h.includes(c)) || ORDEN[0];
  APP.replaceChildren(nodo(`<header class="tit"><span></span><button id="pro">Para la maestra</button></header><h1>Historia de Venezuela</h1><ol class="linea">${LINEA.map(([t, c, d, k]) => `<li class="${c === toca ? 'abierta' : S.h.includes(c) ? 'hecha' : ''}" style="--k:${k}"><time>${t}</time><button class="tarj" data-c="${c}">${im(d)}<b>${CLASES[c].nombre}</b>${c === toca ? ICO.play : S.h.includes(c) ? '<svg viewBox="0 0 24 24" aria-label="Hecha"><path d="M5 12.5l4.6 4.6L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</button></li>`).join('')}</ol>`, 'ini his_'));
  $$('[data-c]').forEach(b => b.onclick = () => { ac(); fx('toque'); try { history.pushState({ c: 1 }, ''); } catch { } clase(b.dataset.c, S.h.includes(b.dataset.c)); }); $('#pro').onclick = maestra; window.RESP = $('.abierta .tarj');
  const A = $('.abierta'), L = $('.linea'); if (L.scrollWidth > L.clientWidth) L.scrollLeft = A.offsetLeft - 26; else if (toca !== ORDEN[0]) A.scrollIntoView({ block: 'center' });
}
function maestra() {
  fx('toque'); const d = nodo(`<div class="hoja" role="dialog" aria-modal="true" aria-label="Para la maestra"><h2>Para la maestra</h2><dl>${[['Para quién', 'Cuarto, quinto y sexto grado.'], ['En pantalla grande', 'Un niño mueve las cosas y el salón dice qué cree que va a pasar.'], ['Cuánto dura', 'Entre cuatro y siete minutos por clase. La voz lo explica todo; con «Aa» también sale escrito.']].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${ORDEN.map(x => { const C = CLASES[x], [q, p, r] = C.profe; return `<h3>${C.nombre}</h3><p><b>Qué enseña:</b> ${q}</p><p><b>Antes:</b> ${p}</p><p><b>Para conversar:</b> ${r}</p>`; }).join('')}<button class="sig"><span><b>Cerrar</b></span></button></div>`, 'velo'); APP.append(d);
  const c = () => { d.remove(); $('#pro').focus(); }; d.onclick = w => { if (w.target === d || w.target.closest('.sig')) c(); }; d.onkeydown = w => w.key === 'Escape' && c(); $('.sig', d).focus({ preventScroll: true });
}
const sal = () => { try { history.back(); } catch { } setTimeout(() => $('.ini') || inicio(), 350); };
addEventListener('popstate', inicio); inicio();
