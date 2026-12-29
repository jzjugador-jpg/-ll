/* Reúne todas las frases que se pueden oír en un juego → JSON. Uso: node lineas.js en|es|fr|ja > lineas.json */
const ID = process.argv[2] || 'en', es = ID === 'es', D = `../cursos/${ID}/`, G = require('../js/gramatica.js'); Object.assign(global, G, { S: {} }); const piezas = p => p.mano.forEach(i => i !== 'name' && yo(CARTA[i].t));
const L = require(D + 'lengua.js'); Object.assign(global, L); const H = require(D + 'historia.js'); Object.assign(global, H); Object.assign(global, require(D + 'escenas.js')); Object.assign(global, require(D + 'guion.js'));
const PT = CURSO.punto || '.'; const o = new Map(), voz = t => String(t).replace(/\s*\{N\}\s*\.?/g, '').trim(), add = (q, t) => { t = String(t); if (t.includes('{C}')) { for (const [p] of PAISES) add(q, t.replaceAll('{C}', p)); return; } t = voz(t); if (!t || t === '…' || !/[\p{L}]/u.test(t)) return; o.set(clave(q, t), [q, t]); };
const X = Object.keys(VAR), yo = f => add('yo', Array.isArray(f) ? f[0] : f), vin = L => (L || []).forEach(v => { const q = v[5]?.voz || v[1]; if (q) add(q, v[3]); });
const barajas = a => a.length < 2 ? [a] : a.flatMap((x, i) => barajas([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r]));
/* las piezas de gramática que se tocan */
const META = {
  prensa: p => p.items.forEach(i => { yo(i.r); add(i.q, i.t); }), etiqueta: p => p.cosas.forEach(c => yo(FR.soy(c))),
  vacio: p => p.items.forEach(([w, ok, , r]) => { yo(VAC[w][1]); add(GENTE[ok] ? ok : CURSO.guia, r); }), hilo: p => p.items.forEach(([q, , t]) => add(q, t)),
  sillas: p => p.items.forEach(([, , r, q]) => { yo(`You're ${r}.`); yo(`Are you ${r}?`); add(q, COMUN.si); }), garra: p => p.cosas.forEach(c => { yo(FR.quieroP(c)); add(CURSO.modales, FR.sinp(c)[0]); }),
  portero: p => p.items.forEach(([id, q]) => { const c = CARTA[id] ? CARTA[id].t : id; yo(`You want ${c}.`); yo(`Do you want ${c}?`); add(q, 'Yes, please.'); }),
  reloj: () => { for (let h = 1; h < 13; h++) yo(FR.hora(h)); }, telon: p => p.cosas.forEach(c => yo(FR.hay(c))), iman: p => p.items.forEach(([c, , ks]) => ks.forEach(k => yo(FR.dequien(k, c)))),
  caja: p => ['in', 'on', 'under'].forEach(k => yo(FR.donde(k, p.cosa, p.mueble))), genero: p => p.cosas.forEach(c => yo(c.r || FR.un(c))),
  mudas: p => p.items.forEach(([w]) => yo(w + '.')), kana: p => p.items.forEach(([w]) => { yo(w + '。'); (w.match(/[^ゃゅょっ][ゃゅょ]?|っ/g) || []).forEach(k => yo(k)); }), foco: p => p.items.forEach(([, t, , q]) => add(q || 'yo', t)),
  subida: p => p.items.forEach(([q, a, , r]) => { yo(a + PT); yo((CURSO.sube || (t => `¿${t}?`))(a)); add(q, r); }), tatuaje: p => p.items.forEach(([, , t]) => add(p.q, t))
};
const PASO = {
  parte: () => { }, repaso: () => { }, calienta: () => { }, mensaje: () => { }, cv: () => { }, chat: () => { }, fotos: () => { },
  /* en las clases vivas (js/vivo.js) también habla quien enseña, y lo que provocas */
  aprende: p => { p.w.forEach(([a, , , e, , v]) => { const t = CARTA[a] ? CARTA[a].t : a; yo(t); if (e) yo(e[0]); if (p.q && !p.m) { add(v?.q || p.q, v?.dice ? v.dice[0] : t); if (v?.r?.di) add(v.r.di[2] || v.q || p.q, v.r.di[0]); } }); (p.dos || []).forEach(d => { add(d.q, d.t); d.p.forEach(x => yo(x[0])); }); },
  dime: p => p.t.forEach(t => { add(t.voz || t.q, t.di[0]); t.ops.forEach(([tx, , r]) => { yo(tx); if (r?.di) add(r.di[2] || t.q, r.di[0]); }); }),
  explica: p => { if (p.pila) { add(p.pila.voz, p.pila.mal[0]); add(p.pila.voz, p.pila.bien[0]); } (p.e || []).forEach(e => yo(e[0])); dichos(p.v).forEach(d => add(d.q, d.t)); },
  practica: p => p.r.forEach(e => { if (e[0] === 'h') yo(conHueco(e[1], e[3])); if (e[0] === 'o' || e[0] === 'e') yo(e[1]); }),
  escena: p => vin(p.b), revela: () => { }, rasca: () => { }, antes: () => { },
  cartas: p => {
    piezas(p); add(p.q, p.di[0]); if (p.mano.includes('hello')) yo(CURSO.hola + PT); const M = p.mano.filter(i => i !== 'hello');
    for (const r of posibles(p.mano)) { yo(r.t); if (p.mano.includes('hello')) yo(CURSO.hola + PT + ' ' + r.t); if (cumple(r, p.ok)) vin(typeof p.bien === 'function' ? p.bien(r) : p.bien); const [q, t] = responde(r, p); add(q, t); } if (p.mano.includes('hello')) { const [q, t] = responde({ f: 'hola' }, p); add(q, t); }
  },
  mano: p => { piezas(p); posibles(p.mano).forEach(r => { yo(r.t); p.retos.forEach(R => { const [q, t] = responde(r, R); add(q, t); }); }); p.retos.forEach(r => { add(r.q, r.di[0]); add(r.q, FR.gracias[0]); }); },
  charla: p => p.turnos.forEach(t => { const q = t.q || p.q; add(q, t.t); (t.r || []).forEach(r => yo(r[2] || r[0])); if (t.luego) add(q, t.luego[0]); if (t.oye) add(t.oye[0], t.oye[1]); }),
  meta: p => { if (!META[p.m]) throw Error('meta sin voz: ' + p.m); META[p.m](p); },
  maletas: () => MAL.l.forEach(l => { yo(FR.eresdeq(l)); yo(FR.eresde(l)); MAL.q.forEach(q => { add(q, FR.soyde(l)[0]); add(q, FR.nosoyde(l)[0]); add(q, COMUN.si); add(q, COMUN.no); add(q, FR.adios[0]); }); }),
  reparto: p => { const R = REP[p.de || 1]; for (const n of barajas(R.n)) Object.entries(R.pide(n)).forEach(([q, f]) => add(q, f[0])); R.n.forEach(n => yo(FR.quieresq(n))); R.q.forEach(q => { add(q, FR.sip[0]); add(q, COMUN.gracias); }); },
  random: p => RAROS[p.de].forEach(r => add(r[0], r[1])),
  llaves: p => { const N = [...Array(12)].map((_, i) => i + 1); N.forEach(n => { yo(FR.num(n)); p.q.slice(0, 3).forEach(q => add(q, FR.cuarto(n)[0])); }); /* el que cambia de idea es siempre el 1.º o el 2.º */ p.q.slice(0, 2).forEach(q => N.forEach(a => add(q, FR.cambia(a, (a + 4) % 12 + 1)[0]))); },
  busca: p => { const B = BUSCA[p.de], s = Object.keys(B.sitios); [...B.cosas, B.ultima].forEach(c => s.forEach(k => add(B.q, FR.hayen(c, k)[0]))); s.forEach(k => { add(B.q, FR.nohayen(B.ultima, k)[0]); yo(FR.hayen(B.ultima, k)); }); },
  duenos: p => DUENOS[p.de].r.forEach(r => add(r[0], r[1])), notas: p => p.items.forEach(i => yo(i[2])), librito: p => { add(p.q, p.di[0]); yo(p.t); }
};
const paso = p => { if (!PASO[p.k]) throw Error('paso sin voz: ' + p.k); PASO[p.k](p); };
for (const x of X) { global.S = { x, n: '{N}', d: 0, h: [], o: [] }; for (const fin of ['si', 'no']) for (const c of CLASES(x, { ...S, fin })) if (!+process.argv[3] || c.id === +process.argv[3]) c.pasos.forEach(paso); yo(VAR[x].pide || ''); add(x, COMUN.hola); }
const lista = v => (Array.isArray(v[0]) || !v.length) ? vin(v) : 0; H.PROLOGO.forEach(v => v.k ? paso(v) : vin([v])); H.SECRETO.forEach(v => v.k ? paso(v) : vin([v]));
UNIDADES.forEach(u => vin(u.secreto));
/* lo que se oye en el mapa y al terminar */
add(CURSO.guia, CURSO.saludo); add(CURSO.guia, CURSO.pregunta); Object.values(VOCAB).flat().forEach(k => yo(CARTA[k].t)); Object.entries(PERDIDOS).forEach(([k, v]) => { add(k, v[0]); yo(v[0]); });
({ en: () => add('dot', 'What do you want?'), es: () => { yo('¡Qué linda! Es mía.'); add('avila', 'Es mía.'); }, fr: () => { add('escargot', "Oh ! C'est un croissant !"); add('escargot', "C'est moi…"); }, ja: () => { add('jefe', 'みなさん、 わたし は かえる！'); add('rana', 'ケロ。'); } })[ID]();
/* lo que dice cada personaje cuando lo tocas o le contestas con otra cosa */
for (const [q, g] of Object.entries(GENTE)) { Object.values(g).forEach(t => add(q, Array.isArray(t) ? t[0] : t)); ['hola', 'no', 'gracias', 'que'].forEach(k => add(q, COMUN[k])); }
console.log(JSON.stringify([...o].map(([k, [q, t]]) => ({ k, q, t })))); console.error(o.size, 'frases');
