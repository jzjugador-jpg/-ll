/* ── LA ENTRADA DE HISTORIA ── una línea del tiempo: se entra por el momento que toca */
const LINEA = [['Hace 600 años', 'Antes de los barcos', 'antes'], ['1498', 'El primer encuentro'], ['Siglo XVI', 'Los que defendieron la costa'], ['Siglo XVIII', 'La hacienda de cacao'], ['Siglo XVIII', 'El puerto de La Guaira'], ['1797', 'Un plan secreto en La Guaira'], ['1811', 'La independencia'], ['1821', 'Carabobo']];
const ORDEN = LINEA.map(x => x[2]).filter(Boolean);
function inicio() {
  VIDA++; calla(); quitaMano(); VUELO.replaceChildren(); window.RESP = null; window.FIN = 0; $('meta[name=theme-color]').content = '#17151F'; APP.style.removeProperty('--pc');
  APP.replaceChildren(nodo(`<header class="tit"><span></span><button id="pro">Para la maestra</button></header><h1>Historia de Venezuela</h1><ol class="linea">${LINEA.map(([t, n, c]) => `<li class="${c ? 'abierta' : ''}"><time>${t}</time>${c ? `<button class="tarj" data-c="${c}">${im('pueblo')}<b>${n}</b>${ICO.play}</button>` : `<span>${n}</span>`}</li>`).join('')}</ol><p class="pronto_">Las demás están por hacerse.</p>`, 'ini his_'));
  $$('[data-c]').forEach(b => b.onclick = () => { ac(); fx('toque'); try { history.pushState({ c: 1 }, ''); } catch { } clase(b.dataset.c, S.h.includes(b.dataset.c)); }); $('#pro').onclick = maestra; window.RESP = $('.tarj');
}
function maestra() {
  fx('toque'); const d = nodo(`<div class="hoja" role="dialog" aria-modal="true" aria-label="Para la maestra"><h2>Para la maestra</h2><dl>${[['Para quién', 'Cuarto, quinto y sexto grado.'], ['En pantalla grande', 'Un niño mueve las cosas y el salón dice qué cree que va a pasar.'], ['Cuánto dura', 'Unos siete minutos. La voz lo explica todo; con «Aa» también sale escrito.']].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${ORDEN.map(x => { const C = CLASES[x], [q, p, r] = C.profe; return `<h3>${C.nombre}</h3><p><b>Qué enseña:</b> ${q}</p><p><b>Antes:</b> ${p}</p><p><b>Para conversar:</b> ${r}</p>`; }).join('')}<button class="sig"><span><b>Cerrar</b></span></button></div>`, 'velo'); APP.append(d);
  const c = () => { d.remove(); $('#pro').focus(); }; d.onclick = w => { if (w.target === d || w.target.closest('.sig')) c(); }; d.onkeydown = w => w.key === 'Escape' && c(); $('.sig', d).focus({ preventScroll: true });
}
const sal = () => { try { history.back(); } catch { } setTimeout(() => $('.ini') || inicio(), 350); };
addEventListener('popstate', inicio); inicio();
