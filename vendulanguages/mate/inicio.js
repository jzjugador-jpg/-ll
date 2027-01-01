/* ── LA ENTRADA ── tres temas, cada uno con sus números. Solo está hecha la clase 1 de sumar; lo demás dice «pronto» */
const TEMAS = [
  ['+', 'Sumar y restar', '#FFCE1F', '#17151F', 'buche', ['Sumar llevando', 'Restar pidiendo una caja', 'Sumas grandes', 'Problemas del puesto']],
  ['×', 'Multiplicar y dividir', '#2F5BFF', '#FFFFFF', 'cangreja', ['Cajas iguales', 'Las tablas', 'Repartir', 'Lo que sobra']],
  ['½', 'Fracciones', '#FF6FAE', '#17151F', 'tortuga', ['Partes iguales', 'Medios y cuartos', 'Cuál es más', 'Juntar partes']]
];
const PROFE = [['Qué aprenden', 'Por qué se «lleva una»: diez sueltos se vuelven una caja.'], ['Para quién', 'Niños que ya cuentan hasta veinte. También sirve de repaso a los más grandes.'], ['Cuánto dura', 'Menos de diez minutos.'], ['En pantalla grande', 'Un niño mueve los mangos y el salón cuenta en voz alta.'], ['En grupo', 'Uno toca y otro dice qué va a pasar. Cambian en cada parte.'], ['Pregunta para después', '¿Qué pasa si hay 9 sueltos y llega uno más?']];
function inicio() {
  VIDA++; calla(); quitaMano(); VUELO.replaceChildren(); window.RESP = null; $('meta[name=theme-color]').content = '#17151F';
  APP.replaceChildren(nodo(`<header class="tit"><h1>Matemáticas</h1><button id="pro">Para la maestra</button></header><div class="tms">${TEMAS.map(([s, t, a, b, q, L], i) => `<section class="tm_" style="--pc:${a};--pf:${b}"><i class="sg">${s}</i><h2>${t}</h2>${im(q, 'pj')}<ol>${L.map((x, k) => { const hay = !i && !k, ok = hay && S.h.includes(1); return `<li class="${hay ? 'hay' : ''}">${hay ? `<button id="c1"><b>${k + 1}</b><span>${x}</span>${ok ? '<em>Hecha</em>' : ICO.play}</button>` : `<b>${k + 1}</b><span>${x}</span><em>Pronto</em>`}</li>`; }).join('')}</ol></section>`).join('')}</div>`, 'ini'));
  $('#c1').onclick = () => { ac(); fx('toque'); try { history.pushState({ c: 1 }, ''); } catch { } clase(false); }; $('#pro').onclick = () => { fx('toque'); const d = nodo(`<div class="hoja" role="dialog" aria-modal="true" aria-label="Para la maestra"><h2>Para la maestra</h2><dl>${PROFE.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><button class="sig"><span><b>Cerrar</b></span></button></div>`, 'velo'); APP.append(d); const c = () => { d.remove(); $('#pro').focus(); }; d.onclick = w => { if (w.target === d || w.target.closest('.sig')) c(); }; d.onkeydown = w => w.key === 'Escape' && c(); $('.sig', d).focus(); }; window.RESP = $('#c1');
}
/* salir de la clase: con el botón de la pantalla o con el de atrás del teléfono */
const sal = () => { try { history.back(); } catch { } setTimeout(() => $('.ini') || inicio(), 350); };
addEventListener('popstate', inicio); inicio();
