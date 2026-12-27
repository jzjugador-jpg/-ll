// Reglas de negocio puras: sin DOM, sin estado global. Las prueba pruebas.test.js
const Logica = (() => {
  const cent = n => Math.round(n + Number.EPSILON);

  // ---------- Facturación. Todo en céntimos enteros de bolívar ----------
  // usdCent: precio en centavos de USD. tasa: Bs. por USD, bloqueada en el documento.
  function calcularDocumento({ usdCent, tasa, exento, pctDivisas, esSPE, retIva, islr }) {
    if (!(usdCent > 0)) throw new Error('El monto debe ser mayor que cero.');
    if (!(tasa > 0)) throw new Error('Falta la tasa BCV del día.');
    if (pctDivisas < 0 || pctDivisas > 100) throw new Error('El porcentaje en divisas va de 0 a 100.');
    const base = cent(usdCent * tasa);
    const iva = exento ? 0 : cent(base * 0.16);
    const total = base + iva;
    const enDivisas = cent(total * pctDivisas / 100);
    const igtf = esSPE ? cent(enDivisas * 0.03) : 0;       // solo sobre lo pagado en divisas
    const retenIva = cent(iva * retIva / 100);
    const retenIslr = cent(base * islr / 100);
    return { base, iva, total, enDivisas, igtf, retenIva, retenIslr,
      aPagar: total + igtf, neto: total + igtf - retenIva - retenIslr };
  }
  function notaCredito(doc) {
    const c = {};
    for (const k in doc.calc) c[k] = doc.calc[k] ? -doc.calc[k] : 0;
    return c;
  }

  // ---------- Contenido ----------
  const plano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function prohibidasEn(texto, lista) {
    const t = ' ' + plano(texto).replace(/[^a-z0-9%]+/g, ' ') + ' ';
    return lista.filter(p => { const q = plano(p).replace(/[^a-z0-9%]+/g, ' ').trim(); return q && t.includes(' ' + q + ' '); });
  }
  const slug = s => plano(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function utm(url, red, campana, contenido) {
    const u = new URL(/^https?:\/\//.test(url) ? url : 'https://' + url);
    u.searchParams.set('utm_source', slug(red));
    u.searchParams.set('utm_medium', 'social');
    u.searchParams.set('utm_campaign', slug(campana));
    u.searchParams.set('utm_content', slug(contenido));
    return u.href;
  }
  const LIMITE = { Instagram: 2200, Facebook: 5000, TikTok: 2200, LinkedIn: 3000, YouTube: 5000 };
  const recorta = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
  function adaptar(red, { titulo, copy, tags, enlace }) {
    const primera = (copy.match(/^[^.!?]+[.!?]*/) || [copy])[0].trim();
    const h = n => tags.slice(0, n).map(t => '#' + t).join(' ');
    const r = {
      Instagram: `${copy}\n\nEnlace en la bio.\n\n${h(5)}`,
      Facebook: `${copy}\n\n${enlace}`,
      TikTok: `${primera} ${h(3)}`,
      LinkedIn: `${titulo}\n\n${copy.replace(/([.!?]) /g, '$1\n\n')}\n\n¿Cómo lo ves tú?\n\n${enlace}`,
      YouTube: `${recorta(titulo, 100)}\n\n${copy}\n\n${enlace}\n\n${h(3)}`
    }[red];
    return recorta(r, LIMITE[red]);
  }

  // ---------- Relación con el cliente ----------
  // Cada factor llega de 0 a 1. Pesos: metas 35, pagos 25, aprobaciones 20, contacto 20.
  function salud({ metas, vencidas, diasAprobacion, diasSinContacto }) {
    const lim = x => Math.max(0, Math.min(1, x));
    const f = [
      ['Cumplimiento de metas', 35, lim(metas)],
      ['Pagos al día', 25, lim(1 - vencidas * 0.6)],
      ['Rapidez al aprobar', 20, lim(1 - (diasAprobacion - 1) / 6)],
      ['Contacto reciente', 20, lim(1 - (diasSinContacto - 7) / 28)]
    ].map(([nombre, peso, v]) => ({ nombre, peso, puntos: Math.round(peso * v) }));
    const total = f.reduce((a, x) => a + x.puntos, 0);
    return { total, factores: f, nivel: total >= 75 ? 'Sana' : total >= 55 ? 'Atención' : 'Riesgo de fuga' };
  }

  // ---------- Analítica ----------
  function promedioPor(posts, clave, metrica) {
    const g = {};
    posts.forEach(p => (g[p[clave]] ||= []).push(p.m[metrica]));
    return Object.entries(g).map(([k, v]) => ({ k, n: v.length, v: Math.round(v.reduce((a, b) => a + b, 0) / v.length) }))
      .sort((a, b) => b.v - a.v);
  }

  // ---------- Audio ----------
  function azar(semilla) { let a = semilla >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const HZ = 100;
  // Envolvente de voz según las frases; la cámara oye lo mismo, desplazado y con ruido.
  function tomas(frases, dur, desfaseMs, ruido, semilla) {
    const r = azar(semilla), n = Math.round(dur * HZ), voz = new Float32Array(n);
    frases.forEach(([a, b]) => { let v = .6; for (let i = Math.round(a * HZ); i < Math.min(n, b * HZ); i++) { if (i % 9 === 0) v = .3 + r() * .7; voz[i] = v * (.75 + r() * .25); } });
    const d = Math.round(desfaseMs / 1000 * HZ), cam = new Float32Array(n), mic = new Float32Array(n);
    for (let i = 0; i < n; i++) { mic[i] = voz[i] + r() * .03; const j = i - d; cam[i] = (j >= 0 && j < n ? voz[j] * .55 : 0) + r() * ruido; }
    return { cam, mic };
  }
  // Correlación cruzada normalizada: devuelve cuánto se retrasa cam respecto a mic.
  function correlar(cam, mic, maxMs = 5000) {
    const n = cam.length, L = Math.round(maxMs / 1000 * HZ), med = a => a.reduce((x, y) => x + y, 0) / a.length;
    const mc = med(cam), mm = med(mic), curva = [];
    let mejor = { lag: 0, r: -2 };
    for (let lag = -L; lag <= L; lag++) {
      let xy = 0, xx = 0, yy = 0;
      for (let i = Math.max(0, lag); i < Math.min(n, n + lag); i++) { const x = cam[i] - mc, y = mic[i - lag] - mm; xy += x * y; xx += x * x; yy += y * y; }
      const r = xy / Math.sqrt(xx * yy || 1);
      curva.push(r); if (r > mejor.r) mejor = { lag, r };
    }
    return { ms: mejor.lag * 1000 / HZ, confianza: mejor.r, curva };
  }
  function silencios(mic, umbral = .12, minimo = .5) {
    const out = []; let ini = null;
    for (let i = 0; i <= mic.length; i++) {
      if (i < mic.length && mic[i] < umbral) { if (ini === null) ini = i; }
      else if (ini !== null) { if ((i - ini) / HZ >= minimo) out.push([ini / HZ, i / HZ]); ini = null; }
    }
    return out;
  }
  return { calcularDocumento, notaCredito, prohibidasEn, slug, utm, adaptar, LIMITE, salud, promedioPor, azar, tomas, correlar, silencios };
})();
if (typeof module !== 'undefined') module.exports = Logica;
