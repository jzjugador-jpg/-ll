/* ── LA PELÍCULA DEL COMIENZO ── quién eres y por qué mentiste. La cuenta una voz; escrito no sale nada, salvo con subtítulos. */
const PELI = (() => {
  const { e, d, pon, va, sale, anima, f, fx, ms, a, clima, cara, cl } = PASOS;
  const cine = T => [
    ['f', 's_postal'], ['mus', 'dia'], pon('yo', 34, 48, { de: 'izq' }), pon('suitcase', 60, 24, { y: 0, de: 'cae' }), e(T[0]),
    pon('pin', 74, 26, { y: 44, de: 'cae' }), anima('yo', 'j'), ms(500),
    a([sale('yo', 'der')], [sale('suitcase', 'der')], [sale('pin', 'sube')]), f('rue'), ['mus', 'noche'], pon('yo', 50, 44, { de: 'izq' }), pon('marcel', 16, 44, { de: 'izq' }), d('marcel', 'Bonjour !', ''), pon('haruko', 85, 46, { de: 'der' }), d('haruko', 'こんにちは！', ''), pon('dot', 50, 40, { y: 34, de: 'cae', z: -1 }), d('dot', 'Hello?', ''), anima('yo', 's', 'queda'), e(T[1]),
    a([sale('marcel', 'izq')], [sale('haruko', 'der')], [sale('dot', 'sube')]), clima('noche'), anima('yo', 'n'), e(T[2])
  ];
  return {
    es: cine(['Un día decidiste conocer el mundo.', 'El problema: no entendías ni el saludo.', 'Se te acabó la plata. Necesitabas un trabajo.']),
    en: cine(['One day you decided to see the world.', 'One problem: you couldn’t even understand hello.', 'Then the money ran out. You needed a job.'])
  };
})();
const TXI = {
  es: { cv: 'Así que escribiste tu currículum. Y mentiste un poquito.', cual: '¿Qué idioma dices que hablas?', nadie: 'Perfecto. Total, eso nadie lo revisa.' },
  en: { cv: 'So you wrote your résumé. And you lied a little.', cual: 'Which language do you say you speak?', nadie: 'Perfect. Nobody ever checks that.' }
};
if (typeof module !== 'undefined') module.exports = { PELI, TXI };
