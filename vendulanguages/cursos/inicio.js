/* ── LA PELÍCULA DEL COMIENZO ── sale después de elegir el boleto: llegas, no entiendes nada y dices que sí hablas. La cuenta una voz; escrito solo sale con subtítulos. */
const PELI = (() => {
  const { e, d, pon, sale, anima, ms, a, clima } = PASOS;
  const T = {
    en: ['Te fuiste a vivir a Nueva York.', 'Pero no entendías nada.', 'Se te acabó la plata. Necesitabas un trabajo.', 'En tu currículum pusiste: hablo inglés.', 'Era mentira. Pero te contrataron.'],
    fr: ['Te fuiste a vivir a París.', 'Pero no entendías nada.', 'Se te acabó la plata. Necesitabas un trabajo.', 'En tu currículum pusiste: hablo francés.', 'Era mentira. Pero te contrataron.'],
    ja: ['Te fuiste a vivir a Tokio.', 'Pero no entendías nada.', 'Se te acabó la plata. Necesitabas un trabajo.', 'En tu currículum pusiste: hablo japonés.', 'Era mentira. Pero te contrataron.'],
    es: ['You moved to Caracas.', 'But you couldn’t understand a thing.', 'The money ran out. You needed a job.', 'So your résumé said: I speak Spanish.', 'It was a lie. But they hired you.']
  };
  const G = { en: ['p_newyork', 'walt', 'dot', "I'm Walt!", "What's your name?"], fr: ['f_rue', 'marcel', 'colette', 'Je suis Marcel !', 'Tu t’appelles comment ?'], ja: ['p_tokyo', 'kiku', 'tanuki', 'きく です！', 'おなまえ は？'], es: ['s_postal', 'chela', 'wilmer', '¡Soy Chela!', '¿Cómo te llamas?'] };
  return Object.fromEntries(Object.keys(T).map(c => { const [f, x, z, u, v] = G[c], t = T[c]; return [c, { fin: t.slice(3), pasos: [
    ['f', f], ['mus', 'dia'], pon('yo', 38, 46, { de: 'izq' }), pon('suitcase', 64, 24, { y: 0, de: 'cae' }), anima('yo', 'j'), e(t[0]), sale('suitcase', 'cae'), a([['va', 'yo', { x: 50, h: 42 }, 400]], [pon(x, 16, 44, { de: 'izq' })], [pon(z, 85, 44, { de: 'der' })]),
    d(x, u, ''), d(z, v, ''), anima('yo', 's', 'queda'), e(t[1]), a([sale(x, 'izq')], [sale(z, 'der')]), clima('noche'), anima('yo', 'n'), e(t[2])] }]; }));
})();
if (typeof module !== 'undefined') module.exports = { PELI };
