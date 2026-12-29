/* ── UNA SOLA APP, VARIOS IDIOMAS ── este archivo va primero: decide qué curso toca y carga solo ese.
   El curso se elige una vez (pantalla de idiomas), se cambia desde el menú y también se puede pedir en el enlace: ?c=en, ?c=es, ?c=fr, ?c=ja.
   Cada curso vive en cursos/<id>/ con sus frases, su historia y sus voces, y guarda su avance aparte. */
const CURSOS = [
  { id: 'en', n: 'Inglés', propio: 'English', lugar: 'Un diner de carretera, Estados Unidos', gancho: 'Pediste algo y se cumplió.', img: 'dot', f: 'f_mesa', col: '#B8372A' },
  { id: 'fr', n: 'Francés', propio: 'Français', lugar: 'Una panadería de París', gancho: 'Alguien se comió la luna.', img: 'colette', f: 'f_boulangerie', col: '#2F6FB0' },
  { id: 'ja', n: 'Japonés', propio: '日本語', lugar: 'Una estación donde siempre atardece', gancho: 'El jefe de estación desapareció.', img: 'haruko', f: 'f_eki', col: '#C2413A' },
  { id: 'es', n: 'Spanish', propio: 'Español', lugar: 'Caracas, Venezuela · in English', gancho: 'Someone walked off with the mountain.', img: 'chela', f: 'f_arepera', col: '#1F6F9A' }
];
/* los que ya tienen su lugar para recorrer (cursos/<id>/lugar.js); los demás siguen con el menú de siempre */
const CONLUGAR = ['en'];
const LLAVEC = 'vendu-curso', guardado = k => { try { return localStorage.getItem(k); } catch { return null; } };
const pideCurso = () => {
  const c = new URLSearchParams(location.search).get('c') || guardado(LLAVEC) || (guardado('vendulanguages-1') ? 'en' : guardado('vendulanguages-es-1') ? 'es' : ''); return CURSOS.find(x => x.id === c)?.id || '';
};
const eligeCurso = id => { try { localStorage.setItem(LLAVEC, id); location.assign(location.pathname); } catch { location.assign(location.pathname + '?c=' + id); } };
/* al elegir: si no hay ningún curso abierto se carga aquí mismo (así el sonido sigue desbloqueado); si hay otro, se vuelve a abrir la página con el nuevo */
let IDC = '', VOZDIR = '', ENTRADO = '';
try { ENTRADO = sessionStorage.getItem('vendu-entra') || ''; sessionStorage.removeItem('vendu-entra'); } catch { }
function carga_(id) {
  IDC = id; VOZDIR = `cursos/${IDC}/voz/`; try { localStorage.setItem(LLAVEC, IDC); } catch { }
  document.documentElement.lang = IDC === 'es' ? 'en' : 'es'; document.documentElement.dataset.curso = IDC;
  const p = f => `cursos/${IDC}/${f}.js`, m = f => `js/${f}.js`;
  /* async = false: se bajan a la vez, pero se ejecutan en este orden */
  for (const f of [p('lengua'), ...(IDC === 'es' ? [p('textos')] : []), m('gramatica'), p('escenas'), p('historia'), p('guion'), ...(CONLUGAR.includes(IDC) ? [p('lugar')] : []), ...['motor', 'cine', 'musica', 'ritmo', 'juegos', 'leccion', 'teatro', 'mimica', 'metaforas', 'juegos2', 'vivo'].map(m), p('propio'), m('menu'), m('lugar'), m('app')]) { const s = document.createElement('script'); s.src = f; s.async = false; document.body.append(s); }
}
/* «cod»: viene a pegar su código, no a empezar */
const eligeEntrada = (id, cod) => { const que = cod || 'si'; if (!IDC) { ENTRADO = que; carga_(id); baja_(); } else if (id === IDC) arranca(que); else { try { sessionStorage.setItem('vendu-entra', que); } catch { } eligeCurso(id); } };
const idiomas = ahora => entrada({ ahora, elige: eligeEntrada });
/* para jugar sin internet: se guarda lo común y el curso elegido, no los cuatro */
const baja_ = () => { if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => { if (IDC) r.active.postMessage({ curso: IDC }); }).catch(() => { }); };
pideCurso() ? carga_(pideCurso()) : idiomas(); baja_();
