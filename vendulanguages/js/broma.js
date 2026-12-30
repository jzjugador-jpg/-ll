/* ── LA BROMA ── solo para grabar videos: se abre con #broma (inglés) o #broma-es (español) y no sale en ningún menú. Te preguntan si algo te gusta y, digas lo que digas, el juego te remata */
const BROMA = {
  en: { sitio: 'barra', mus: 'cocina', pide: 'dot', guia: 'earl', ella: ['june', 'No.', 'No.'], bot: ['I like it', "I don't like it"],
    cosas: [['coffee', ['Do you like coffee?', '¿Te gusta el café?'], ['I like coffee.', 'Me gusta el café.'], ["I don't like coffee.", 'No me gusta el café.']], ['icecream', ['Do you like ice cream?', '¿Te gusta el helado?'], ['I like ice cream.', 'Me gusta el helado.'], ["I don't like ice cream.", 'No me gusta el helado.']], ['pancakes', ['Do you like pancakes?', '¿Te gustan las panquecas?'], ['I like pancakes.', 'Me gustan las panquecas.'], ["I don't like pancakes.", 'No me gustan las panquecas.']]],
    si: ["But she doesn't like you.", 'Pero a ella no le gustas tú.'], no: ["Just like she doesn't like you.", 'Así como a ella no le gustas tú.'] },
  es: { sitio: 'playa', mus: 'playa', pide: 'greca', guia: 'mango', ella: ['marisol', '¡No!', ''], bot: ['Me gusta', 'No me gusta'],
    cosas: [['coffee', ['¿Te gusta el café?', ''], ['Me gusta el café.', ''], ['No me gusta el café.', '']], ['icecream', ['¿Te gusta el helado?', ''], ['Me gusta el helado.', ''], ['No me gusta el helado.', '']], ['fish', ['¿Te gusta el pescado?', ''], ['Me gusta el pescado.', ''], ['No me gusta el pescado.', '']]],
    si: ['Pero a ella no le gustas tú.', ''], no: ['Así como a ella no le gustas tú.', ''] }
};
async function broma(c = 'en', i = 0) {
  S.ui = UIA = 'es'; idioma(); await abreCurso(c); pantalla('clase', '#idiomas', 'Idiomas'); const v = VIDA, F = CX.fre, B = BROMA[c], [q, pre, si, no] = B.cosas[i % B.cosas.length], [ella, di, dis] = B.ella, bien = async p => { await p; await sigo(v); }; APP.classList.add('conguia'); Musica.pon(B.mus); fondo(B.sitio); [ella, 'basura', q, AMA[q]].forEach(x => new Image().src = `img/${x}.webp`); ['j', 's', 'h'].forEach(g => hoja(ella, g));
  await bien(Promise.all([pon('yo', 21, 45, { de: 'izq' }), pon(B.pide, 78, 46, { de: 'der' }), pon('co', 50, 25, { q, y: 34, de: 'cae', cl: 'flota' })])); await dice(B.pide, ...pre);
  CX.b.innerHTML = `<div class="brom"><button class="gu si">${B.bot[0]}</button><button class="gu no">${B.bot[1]}</button></div>`; const [A_, B_] = $$('.gu', CX.b), b = await toca(CX.b, '.gu', B_, A_), s = b === A_; b.classList.add('ya'); Musica.empieza(); fx('sello'); await espera(260); limpia(); quitaG();
  const e = CX.O.co, yo = CX.O.yo; yo.style.transformOrigin = e.style.transformOrigin = '0 50%'; await bien(saca(B.pide, 'der')); await bien(pon('basura', 80, 36, { q: 'basura', y: 0, de: 'der' })); const bin = CX.O.basura;
  /* tu respuesta, a lo grande */
  if (s) await ama(e, 'yo', 4, () => grita(...si, 'si', 'yo', yo)); else await lanza(e, bin, 1, () => grita(...no, 'no', 'yo', yo)); await sigo(v); e.style.visibility = 'hidden';
  /* silencio… y el remate */
  Musica.calla(); fx('raya'); E.dataset.clima = 'noche'; await bien(espera(520)); await bien(saca('basura', 'der')); fx('drama'); await bien(pon(ella, 78, 60, { de: 'der' })); const M_ = CX.O[ella], r = M_.getBoundingClientRect(), z = E.getBoundingClientRect(); E.style.setProperty('--fx', r.x + r.width / 2 - z.x + 'px'); E.style.setProperty('--fy', r.y + r.height * .42 - z.y + 'px'); E.style.setProperty('--fr', r.width * .62 + 'px'); fx('sello'); E.dataset.clima = 'foco'; M_.style.transformOrigin = '0 100%';
  await Promise.all([grita(...(s ? B.si : B.no), 'no', B.guia, CX.N), (async () => { await espera(900); anima(yo, 's', 'queda'); })()]); await sigo(v); quieta(yo);
  mueve(M_, [0, -9, 9, -9, 9, 0].map(r => ({ rotate: r + 'deg' })), { duration: 760, easing: 'ease-in-out' }); await dice(ella, di, dis); quitaG();
  /* y ella te lanza a ti */
  E.dataset.clima = ''; await bien(pon('basura', 50, 34, { q: 'basura', y: 0, de: 'cae', z: 3 })); fx('viento'); mueve(M_, [{ translate: '0px 0px' }, { translate: `${-F.clientWidth * .22}px 0px`, rotate: '-16deg' }, { translate: '0px 0px', rotate: '0deg' }], { duration: 460 }); await bien(espera(180)); await bien(lanza(yo, CX.O.basura, 1, () => espera(10)));
  /* asomas la cabeza */
  cara(CX.O.basura, 'b'); await bien(pon('yo2', 50, 30, { q: 'yo', y: 15, de: 'aba', z: 2 })); cara(CX.O.yo2, 'p'); anima(EA, 'j'); anima(M_, 'j'); Musica.sube(); await bien(espera(900));
  await bien(sigue(CX, _('Otra vez'))); broma(c, i + 1);
}
