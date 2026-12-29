/* ── UNA SOLA APP, VARIOS IDIOMAS ── este archivo va primero: decide qué curso toca y carga solo ese.
   El curso se elige una vez (pantalla de idiomas), se cambia desde el menú y también se puede pedir en el enlace: ?c=en, ?c=es, ?c=fr, ?c=ja.
   Cada curso vive en cursos/<id>/ con sus frases, su historia y sus voces, y guarda su avance aparte. */
const CURSOS = [
  { id: 'en', n: 'Inglés', propio: 'English', lugar: 'Un diner de carretera, Estados Unidos', gancho: 'Pediste algo y se cumplió.', img: 'dot', f: 'f_mesa', col: '#B8372A' },
  { id: 'fr', n: 'Francés', propio: 'Français', lugar: 'Una panadería de París', gancho: 'Alguien se comió la luna.', img: 'colette', f: 'f_boulangerie', col: '#2F6FB0' },
  { id: 'ja', n: 'Japonés', propio: '日本語', lugar: 'Una estación donde siempre atardece', gancho: 'El jefe de estación desapareció.', img: 'haruko', f: 'f_eki', col: '#C2413A' },
  { id: 'es', n: 'Spanish', propio: 'Español', lugar: 'Caracas, Venezuela · in English', gancho: 'Someone walked off with the mountain.', img: 'chela', f: 'f_arepera', col: '#1F6F9A' }
];
const LLAVEC = 'vendu-curso', guardado = k => { try { return localStorage.getItem(k); } catch { return null; } };
const pideCurso = () => {
  const c = new URLSearchParams(location.search).get('c') || guardado(LLAVEC) || (guardado('vendulanguages-1') ? 'en' : guardado('vendulanguages-es-1') ? 'es' : ''); return CURSOS.find(x => x.id === c)?.id || '';
};
const eligeCurso = id => { try { localStorage.setItem(LLAVEC, id); location.assign(location.pathname); } catch { location.assign(location.pathname + '?c=' + id); } };
/* la pantalla de idiomas. Con «ahora», se abre encima del juego y se puede cerrar */
function idiomas(ahora) {
  document.querySelector('.idi')?.remove(); const E = document.createElement('main'); E.className = 'pant idi'; E.setAttribute('role', ahora ? 'dialog' : 'main');
  E.innerHTML = `<div class="icab"><h1 class="logo"><span>Vendu</span>Languages</h1>${ahora ? '<button class="ix" aria-label="Cerrar">×</button>' : ''}</div><p class="lema">¿Qué quieres hablar?<small>What do you want to speak?</small></p>
    <div class="ilis">${CURSOS.map(c => `<button data-id="${c.id}" style="--ci:${c.col}" ${c.id === ahora ? 'aria-current="true"' : ''}><span class="ifo"><img src="img/${c.f}.webp" alt=""><img class="iq" src="img/${c.img}.webp" alt=""></span><span class="itx"><b>${c.n}</b>${c.propio === c.n ? '' : `<em lang="${c.id}">${c.propio}</em>`}<i>${c.gancho}</i><small>${c.lugar}</small></span></button>`).join('')}</div>
    <p class="nota cen">${ahora ? 'Tu avance en cada idioma se guarda por separado.' : 'Puedes cambiar cuando quieras. Cada idioma guarda su avance.'}</p>`;
  document.getElementById('app').append(E); E.querySelector('.ix')?.addEventListener('click', () => E.remove());
  E.querySelector('.ilis').onclick = v => { const b = v.target.closest('[data-id]'); if (!b) return; if (b.dataset.id === ahora) return E.remove(); b.classList.add('s'); eligeCurso(b.dataset.id); };
}
const IDC = pideCurso(), VOZDIR = `cursos/${IDC}/voz/`;
if (IDC) {
  if (new URLSearchParams(location.search).get('c')) try { localStorage.setItem(LLAVEC, IDC); } catch { }
  document.documentElement.lang = IDC === 'es' ? 'en' : 'es'; document.documentElement.dataset.curso = IDC;
  const p = f => `cursos/${IDC}/${f}.js`, m = f => `js/${f}.js`;
  /* async = false: se bajan a la vez, pero se ejecutan en este orden */
  for (const f of [p('lengua'), ...(IDC === 'es' ? [p('textos')] : []), m('gramatica'), p('historia'), p('guion'), ...['motor', 'cine', 'musica', 'ritmo', 'juegos', 'leccion', 'metaforas', 'juegos2'].map(m), p('propio'), m('app')]) { const s = document.createElement('script'); s.src = f; s.async = false; document.body.append(s); }
} else idiomas();
/* para jugar sin internet: se guarda lo común y el curso elegido, no los cuatro */
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => { if (IDC) r.active.postMessage({ curso: IDC }); }).catch(() => { });
