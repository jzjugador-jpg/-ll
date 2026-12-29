/* ─────────── INGLÉS EN TODA LA PANTALLA ───────────
   El botón «English» escribe la traducción debajo de cada texto. Las frases están en assets/en/comun.js
   y en assets/en/<clase>.js: español → inglés. No cambia el texto español ni los juegos.
   Las notas del profe y el plan de clase no se traducen. */
window.EN = window.EN || {}; const SINEN = new Set();
const nk = t => t.replace(/[{}\[\]]/g, '').replace(/\s+/g, ' ').trim(), NADA = /^[\d\s/:★·.,%€°?¿!¡+−–-]*( min)?$/;
const LETRAS = /^(LL|[A-ZÑÍÓ_]+)([ ,?]+(LL|[A-ZÑÍÓ_]))*[.!]?$/;
const REGLAS = [
  [/^(\d+)\. (.+)$/, m => { const x = eng(m[2]); return x === null ? null : `${m[1]}. ${x}`; }], [/^(.+) · (\d) de 4$/, m => { const x = eng(m[1]); return x === null ? null : `${x} · ${m[2]} of 4`; }],
  [/^¡Lo has conseguido, (.+)! Abre el final\.$/, m => `You did it, ${m[1]}! Open the ending.`], [/^Capítulo (\d) de (\d) · (.+)$/, m => { const x = eng(m[3]); return x === null ? null : `Chapter ${m[1]} of ${m[2]} · ${x}`; }],
  [/^(\d) de (\d) estrellas$/, m => `${m[1]} of ${m[2]} stars`], [/^(.+) · ahora dilo tú$/, m => { const x = eng(m[1]); return x === null ? null : x + ' · now you say it'; }], [/^¡Racha de (\d+)!$/, m => `${m[1]} in a row!`],
  [/^Eso es (.+)\. Escucha otra vez\.$/, m => { const x = eng(m[1]); return x === null ? null : `That is ${x}. Listen again.`; }], [/^Punto para (.+)$/, m => m[1] === 'el profe' ? 'Point for the teacher' : `Point for ${m[1]}`], [/^¡(.+) gana (\d+) a (\d+)!$/, m => `${m[1]} wins ${m[2]} to ${m[3]}!`], [/^Gana el profe (\d+) a (\d+)\. ¡Revancha!$/, m => `The teacher wins ${m[1]} to ${m[2]}. Rematch!`],
  [/^¡Bum! Dilo (.+)$/, m => { const x = eng(m[1]); return x === null ? null : `Boom! Say it ${x}`; }], [/^Paciente (\d)$/, m => `Patient ${m[1]}`], [/^Final del episodio (\d)$/, m => `End of episode ${m[1]}`], [/^Prueba (\d): «(.+)»\. ¡Demuéstralo hablando!$/, m => { const x = eng(m[2]); return x === null ? null : `Test ${m[1]}: “${x}”. Prove it by speaking!`; }], [/^Las Seis Islas · Nivel (.+)$/, m => `The Six Islands · Level ${m[1]}`],
  [/^Ha terminado la aventura «(.+)»\.$/, m => { const x = eng(m[1]); return x === null ? null : `Has completed the adventure “${x}”.`; }], [/^Hoy ha hablado de: (.+)\.$/, m => 'Today they talked about: ' + m[1].split(', ').map(x => { const y = eng(x) || x; return y; }).join(', ') + '.'], [/^¡(.+) te da tres vidas más! Repite la frase con tu profe\.$/, m => `${m[1]} gives you three more lives! Repeat the sentence with your teacher.`],
  [/^Dilo (.+)$/, m => { const x = eng(m[1]); return x === null ? null : `Say it ${x}`; }], [/^Cargando pollo… (.+)$/, m => `Loading chicken… ${m[1]}`]
];
/* '' = no hay nada que traducir · null = falta la traducción */
function eng(t) {
  t = nk(t); if (NADA.test(t) || LETRAS.test(t) || t === S.nombre) return ''; if (t in EN) return EN[t]; const a = t[0].toUpperCase() + t.slice(1), b = t[0].toLowerCase() + t.slice(1); for (const x of [a, b, t + '.', a + '.', t.replace(/[.…]$/, ''), b.replace(/[.…]$/, '')]) if (x in EN) return EN[x];
  for (const [r, f] of REGLAS) { const m = t.match(r); if (m) { const x = f(m); if (x !== null) return x; } }
  const P = t.match(/[^.!?…]+(?:[.!?…]+(?:[»”]\.?)?|$)/g); if (P && P.length > 1) for (let i = P.length - 1; i > 0; i--) { const x = P.slice(0, i).join('').trim(), y = P.slice(i).join('').trim(), A = x in EN ? EN[x] : null; if (A !== null) { const B = eng(y); if (B !== null) return A + ' ' + B; } }
  return null;
}
const FUERA = '.dllav .k-l,.nota,.plan,.modos,.nom,svg,script,style,.dano,#be,.co-n,.co-a', CAJAS = 'button,input,p,h1,h2,h3,li,div,label,small,section,ul,form,aside,em';
const lee = e => [...e.childNodes].map(n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.matches('i,svg') ? '' : n.classList.contains('hueco') && n.textContent === '?' ? '___' : lee(n)).join('');
function traduce(e) {
  if (e.matches(FUERA)) return; const pon = t => { if (t) e.dataset.en = t; }; if (e.tagName === 'INPUT') { if (e.placeholder && !e.dataset.es) { const x = eng(e.placeholder); if (x) { e.dataset.es = e.placeholder; e.placeholder += ' · ' + x; } } return; }
  if (!e.textContent.trim()) { [...e.children].forEach(traduce); return; }
  if (e.matches('.hue,.fichas')) { e.querySelectorAll('b,span:not(.aro)').forEach(traduce); return; }
  if (e.closest('[data-noen]')) return;   // palabras a medio montar
  if (!e.querySelector(CAJAS)) { const t = nk(lee(e)); if (!t) return; const r = eng(t); if (r !== null) return pon(r); const H = [...e.childNodes].filter(n => n.textContent.trim() && n.nodeType !== 8), L = H.length > 1 ? H.map(n => eng(n.textContent)) : [null]; if (!L.includes(null)) return pon(L.join(' ')); SINEN.add(t); return; }
  const s = [...e.childNodes].filter(n => n.nodeType === 3 || (n.nodeType === 1 && n.matches('.va,.vb,.jt,.hueco') )), t = nk(s.map(n => n.nodeType === 1 && n.matches('.hueco') ? '___' : n.textContent).join('')); if (t) { const r = eng(t); r === null ? SINEN.add(t) : pon(r); }
  [...e.children].forEach(c => { if (!s.includes(c)) traduce(c); });
}
let PEND = 0; const VE = () => document.body.classList.contains('ver-en');
let LISTO = 0; function repasa() { PEND = 0; if (!VE() || LISTO < 2) return; $$('[data-en]').forEach(e => delete e.dataset.en); [...document.body.children].forEach(e => { if (!e.matches('script,.fondo')) traduce(e); }); ajusta(); }
/* con dos idiomas hay más texto: si el juego no cabe en la pantalla, se encoge un poco */
function ajusta() { const m = $('#m'); if (!m) return; m.style.zoom = ''; if (!VE() || innerWidth < 900 || $('.cert,.sala')) return; const s = document.documentElement.scrollHeight - innerHeight; if (s > 4) m.style.zoom = Math.max(.74, (m.offsetHeight - s) / m.offsetHeight - .01); }
addEventListener('resize', ajusta);
new MutationObserver(M => { if (VE() && !PEND && M.some(m => m.type !== 'attributes' || m.target === document.body)) PEND = requestAnimationFrame(repasa); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
document.body.addEventListener('click', e => { if (e.target.closest('#be') && !VE()) ajusta(), $$('[data-es]').forEach(i => { i.placeholder = i.dataset.es; delete i.dataset.es; }); });
/* frases con hueco: se enseña qué significa la frase entera */
function prepara() { for (const a of C.acts) for (const m of ['peque', 'teen']) for (const i of ((a[m] || {}).items || [])) if (a.datos && a.datos.m === 'disfraz') EN[i.e] = ''; else if (i.pr && i.t && i.pr.includes('___')) { const x = eng(i.t); if (x) EN[nk(i.pr)] = x; } else if (typeof i.a === 'string' && i.a.includes('___') && i.t) { const x = eng(i.t); if (x) EN[nk(i.a)] = x; } else if (Array.isArray(i) && typeof i[0] === 'string' && i[0].includes('___') && Array.isArray(i[1])) { const x = eng(i[0].replace('___', i[1][0])); if (x) EN[nk(i[0])] = x; } }
/* las palabras partidas en sílabas y las que ya están en inglés no llevan traducción */
REGLAS.push([/^[^\s·]+(·[^\s·]+)+$/, () => '']);
/* las traducciones pesan: solo se descargan la primera vez que alguien pulsa «English» */
(function carga() { if (!C) return void setTimeout(carga, 40); if (!VE()) return void document.body.addEventListener('click', e => { setTimeout(carga, 0); }, { once: true }); for (const f of ['comun', C.voz]) { const s = document.createElement('script'); s.src = BASE + 'assets/en/' + f + '.js'; s.onload = s.onerror = () => { if (++LISTO === 2) { prepara(); repasa(); } }; document.head.append(s); } })();
