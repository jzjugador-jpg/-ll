/* ── LA ENTRADA ── tres temas de cuatro clases. En cada tema, la grande es la que toca; las hechas llevan su marca y todas se pueden abrir */
const TEMAS = [
  ['+', 'Sumar y restar', '#FFCE1F', '#17151F', 'buche', ['sumar', 'resta', 'grandes', 'problemas']],
  ['×', 'Multiplicar y dividir', '#2F5BFF', '#FFFFFF', 'cangreja', ['veces', 'tablas', 'repartir', 'sobra']],
  ['½', 'Fracciones', '#FF6FAE', '#17151F', 'tortuga', ['partes', 'medios', 'compara', 'juntar']]
];
const ORDEN = TEMAS.flatMap(t => t[5]); if (S.h.includes(1)) { S.h = S.h.map(x => x === 1 ? 'sumar' : x); }
const OK_ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5 9.5-11" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function inicio() {
  VIDA++; calla(); quitaMano(); VUELO.replaceChildren(); window.RESP = null; window.FIN = 0; $('meta[name=theme-color]').content = '#17151F'; APP.style.removeProperty('--pc'); const y = history.state?.y || 0;
  APP.replaceChildren(nodo(`<header class="tit"><nav class="dosp" aria-label="Qué quieres aprender"><a href="../#idiomas">Idiomas</a><span aria-current="page">Matemáticas</span></nav><button id="pro">Para la maestra</button></header><div class="tms">${TEMAS.map(([s, t, a, b, q, L]) => {
    const H = L.filter(x => S.h.includes(x)).length, aq = L.find(x => !S.h.includes(x)); return `<section class="tm_" style="--pc:${a};--pf:${b}"><i class="sg">${s}</i><h2>${t}</h2><p class="van">${H === 4 ? 'Completo' : `${H} de 4`}</p>${im(q, 'pj')}<ol>${L.map((x, k) => { const ok = S.h.includes(x); return `<li class="${x === aq ? 'hay' : ok ? 'ok' : ''}"><button data-c="${x}"><b>${k + 1}</b><span>${CLASES[x].nombre}</span>${x === aq ? ICO.play : ok ? `<em aria-label="Hecha">${OK_}</em>` : ''}</button></li>`; }).join('')}</ol></section>`; }).join('')}</div>`, 'ini'));
  const falta = ORDEN.find(x => !S.h.includes(x)); if (S.h.length) { S.sig = falta ? CLASES[falta].nombre : ''; guarda(); } /* la puerta de la app lo enseña */
  $('.tms').parentNode.scrollTop = y; $$('[data-c]').forEach(b => b.onclick = () => { ac(); fx('toque'); const t = $('.ini').scrollTop; try { history.replaceState({ y: t }, ''); history.pushState({ c: 1 }, ''); } catch { } clase(b.dataset.c, S.h.includes(b.dataset.c)); }); $('#pro').onclick = maestra; window.RESP = $('.hay button');
}
/* la hoja para quien enseña: cómo usarlo en el salón y qué trae cada clase */
function maestra() {
  fx('toque'); const d = nodo(`<div class="hoja" role="dialog" aria-modal="true" aria-label="Para la maestra"><h2>Para la maestra</h2><dl>${[['En pantalla grande', 'Un niño mueve las cosas y el salón cuenta en voz alta.'], ['Un teléfono para varios', 'Uno toca y otro dice antes qué va a pasar. Cambian en cada parte.'], ['Cada uno con el suyo', 'La voz lo explica todo. Con «Aa» también sale escrito.'], ['Cuánto dura', 'Cada clase, menos de diez minutos. Al repetirla cambian los números.']].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${TEMAS.map(([, t, , , , L]) => `<h3>${t}</h3>${L.map((x, k) => { const C = CLASES[x], [q, p, r] = C.profe; return `<details><summary><b>${k + 1}</b>${C.nombre}</summary><p>${q}</p><p><b>Antes:</b> ${p}</p><p><b>Para conversar:</b> ${r}</p></details>`; }).join('')}`).join('')}<button class="sig"><span><b>Cerrar</b></span></button></div>`, 'velo'); APP.append(d);
  const c = () => { d.remove(); $('#pro').focus(); }; d.onclick = w => { if (w.target === d || w.target.closest('.sig')) c(); }; d.onkeydown = w => w.key === 'Escape' && c(); $('summary', d).focus({ preventScroll: true });
}
/* salir de la clase: con el botón de la pantalla o con el de atrás del teléfono */
const sal = () => { try { history.back(); } catch { } setTimeout(() => $('.ini') || inicio(), 350); };
addEventListener('popstate', inicio); inicio();
/* para jugar sin internet: guarda Matemáticas entera la primera vez que se abre */
if ('serviceWorker' in navigator && location.protocol === 'https:') { const SW = navigator.serviceWorker, guardaYa = () => SW.controller?.postMessage({ curso: ['mate'] }); SW.register('../sw.js', { updateViaCache: 'none' }).catch(() => { }); SW.addEventListener('controllerchange', guardaYa); addEventListener('load', guardaYa); }
