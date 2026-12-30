/* ── LA PELÍCULA DEL COMIENZO ── sale después de elegir el boleto: llegas, no entiendes nada y dices que sí hablas. La cuenta una voz; escrito solo sale con subtítulos. */
const PELI = (() => {
  const { e, d, pon, sale, anima, ms, a, clima } = PASOS;
  const LU = { es: { en: ['Nueva York', 'inglés'], fr: ['París', 'francés'], ja: ['Tokio', 'japonés'], es: ['Caracas', 'español'] }, en: { en: ['New York', 'English'], fr: ['Paris', 'French'], ja: ['Tokyo', 'Japanese'], es: ['Caracas', 'Spanish'] } };
  const T = { es: ([l, i]) => [`Te fuiste a vivir a ${l}.`, 'Pero no entendías nada.', 'Se te acabó la plata. Necesitabas un trabajo.', `En tu currículum pusiste: hablo ${i}.`, 'Era mentira. Pero te contrataron.'], en: ([l, i]) => [`You moved to ${l}.`, 'But you couldn’t understand a thing.', 'The money ran out. You needed a job.', `So your résumé said: I speak ${i}.`, 'It was a lie. But they hired you.'] };
  const G = { en: ['p_newyork', 'walt', 'dot', "I'm Walt!", "What's your name?"], fr: ['f_rue', 'marcel', 'colette', 'Je suis Marcel !', 'Tu t’appelles comment ?'], ja: ['p_tokyo', 'kiku', 'tanuki', 'きく です！', 'おなまえ は？'], es: ['s_postal', 'chela', 'wilmer', '¡Soy Chela!', '¿Cómo te llamas?'] };
  return Object.fromEntries(['es', 'en'].map(ui => [ui, Object.fromEntries(Object.keys(G).map(c => { const [f, x, z, u, v] = G[c], t = T[ui](LU[ui][c]); return [c, { fin: t.slice(3), pasos: [
    ['f', f], ['mus', 'dia'], pon('yo', 38, 46, { de: 'izq' }), pon('suitcase', 64, 24, { y: 0, de: 'cae' }), anima('yo', 'j'), e(t[0]), sale('suitcase', 'cae'), a([['va', 'yo', { x: 50, h: 42 }, 400]], [pon(x, 16, 44, { de: 'izq' })], [pon(z, 85, 44, { de: 'der' })]),
    d(x, u, ''), d(z, v, ''), anima('yo', 's', 'queda'), e(t[1]), a([sale(x, 'izq')], [sale(z, 'der')]), clima('noche'), anima('yo', 'n'), e(t[2])] }]; }))]));
})();
if (typeof module !== 'undefined') module.exports = { PELI };
