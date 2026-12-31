/* DIBUJOS: escenas hechas con figuras en 3D. «qué,x,y,alto,extras» separadas por espacios. */
const CARAS = { n: 0, h: 1, s: 2, d: 3, o: 4 };
const codigo = e => [...e].map(c => c.codePointAt(0).toString(16)).filter(c => c !== 'fe0f').join('-');
const urlEmoji = e => e[0] === '#' ? `img/${e.slice(1)}.webp` : `img/e/${codigo(e)}.webp`;
const urlGato = i => `img/g/${i ? 'b' : 'a'}_${E.gatos[i].pelo}.webp`;
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* muebles donde se sientan: altura en la foto y la «y» con la que se escribió. Así el gato no flota aunque cambie la pantalla. */
const APOYO = { sala: [.365, x => x[2] >= 28 && x[2] <= 36], museo: [.235, x => x[2] === 17 && x[1] === 50], juzgado: [.49, x => x[2] >= 34 && x[2] <= 40] };
function figura(spec, i, ap) {
  const [q, x = 50, y = 4, a = 90, ...ex] = spec.split(','), gato = q === 'a' ? 0 : q === 'b' ? 1 : -1; let e, cl = ['fig'], giro = 0, esp = 1;
  if (gato >= 0) { const c = CARAS[ex.shift() || 'n'] ?? 0; e = h('div', { role: 'img', 'aria-label': E.gatos[gato].nombre }); e.style.backgroundImage = `url(${urlGato(gato)})`; e.style.backgroundPosition = c * 25 + '% 0'; cl.push('gato'); }
  else e = h('img', { src: urlEmoji(q), alt: '', draggable: 'false' });
  ex.forEach(k => { if (k === 'x') esp = -1; else if (/^r\d+$/.test(k)) giro = +k.slice(1); else cl.push('x-' + k); });
  const hay = ap && ap.find(z => Math.abs(z[1] - x) <= 12 && y >= z[2]), base = hay ? `calc(${hay[0]} * var(--H) - .22 * (var(--H) - 100cqh) - var(--sube) + ${(y - hay[2]) * hay[3]}%)` : y + '%', alto = hay ? a * hay[3] : a;
  const caja = h('div', { class: cl.join(' '), style: `left:${x}%;bottom:${base};height:${alto}%;--i:${i};` }, h('div', { class: 'gira-fijo', style: `transform:rotate(${giro}deg) scaleX(${esp})` }, e));
  return caja;
}
function dib(spec, cls = '', ap) {
  const c = h('div', { class: 'dib ' + cls }); let i = 0;
  if (spec[0] === '@') { c.classList.add('foto'); c.style.backgroundImage = `url(img/${spec.slice(1)}.webp)`; c.style.backgroundPosition = spec === '@pasillo' ? '92% 50%' : '6% 50%'; return c; }
  nom(spec).split(/\s+/).forEach(p => { if (!p) return; if (p[0] === '!') c.classList.add(p.slice(1)); else c.append(figura(p, i++, ap)); });
  return c;
}
/* decorado completo con efectos */
function escena(f, spec, fx = '', cls = '') {
  const c = h('div', { class: 'escena ' + cls, style: `background-image:url(img/${f}.webp)` }), L = (fx || '').split(/\s+/).filter(Boolean);
  const cap = h('div', { class: 'capa' }); c.append(cap);
  L.forEach(x => { const [k, v] = x.split(':'); if (k === 'terremoto') c.classList.add('fx-terremoto'); else if (k !== 'lluvia') cap.append(h('div', { class: 'fx-' + k })); });
  const A = APOYO[f], ap = A && spec.split(/\s+/).map(z => z.split(',')).map(z => [A[0], +z[1], +z[2], z[0]]).filter(z => A[1]([0, z[1], z[2]]) && 'ab✏️🛋️'.includes(z[3])).map(z => [z[0], z[1], z[2], f === 'juzgado' ? .8 : 1]);
  c.append(dib(spec, 'llena', ap && ap.length ? ap : null));
  L.filter(x => x.startsWith('lluvia:')).forEach(x => {
    const e = x.slice(7), g = h('div', { class: 'lluvia', 'aria-hidden': 'true' }), r = azar(e.codePointAt(0));
    for (let i = 0; i < 26; i++) g.append(h('img', { src: urlEmoji(e), alt: '', style: `left:${(r() * 100).toFixed(1)}%;width:${(3.5 + r() * 5).toFixed(1)}%;animation-delay:${(-r() * 3).toFixed(2)}s;animation-duration:${(1.8 + r() * 1.8).toFixed(2)}s;--g:${Math.round(r() * 720 - 360)}deg;--q:${(r() * 80).toFixed(0)}%` }));
    c.append(g);
  });
  return c;
}
/* la portada del periódico: vale para todos los tamaños */
function portada(n, { titulo, propio, spec, f, fx, nota } = {}) {
  const S = SES[n - 1], t = titulo ? [titulo] : S.t, l = nom(t[0]).length;
  return h('article', { class: 'portada' + (propio ? ' propia' : '') },
    h('div', { class: 'p-cab' }, h('span', { class: 'p-logo' }, 'El Maullido'), h('span', { class: 'p-ed' }, 'Edición ' + n)),
    h('h3', { class: 'p-tit', style: `font-size:${l < 26 ? 14.5 : l < 42 ? 11.6 : l < 64 ? 9.4 : l < 100 ? 7.4 : l < 150 ? 6 : 4.8}cqw` }, tx(t, 'span')),
    escena(f || S.f, spec || S.port, fx, 'p-foto'),
    nota ? h('p', { class: 'p-nota' }, nota) : null);
}
