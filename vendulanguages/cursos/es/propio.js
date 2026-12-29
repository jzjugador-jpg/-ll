/* ── LO QUE SOLO PASA EN EL JUEGO DE ESPAÑOL: la página dos del librito y los papeles de cada caso ── */
/* LA REVELACIÓN: la única frase que sabías al llegar fue la que se llevó la montaña */
JUEGO.revela = async () => {
  globo(''); verTicket(); narra(''); const E = document.createElement('div'); E.className = 'recuerdo hoja2'; E.innerHTML = '<p class="rt">Page two of your phrasebook was stuck to the bottom of the backpack.</p><button class="librito" id="dob"><small>USEFUL PHRASES · page 1</small><b>¡Qué linda! Es mía.</b></button><p class="haz">' + ic('mano') + '<span>Tap the phrasebook to turn the page.</span></p>'; $('#app').append(E); fx('uh'); habla('yo', '¡Qué linda! Es mía.');
  guia('hoja2', () => $('#dob')); await clic('#dob', E); fx('carta'); const L = $('#dob', E); L.disabled = true; if (!CALMA) await L.animate([{ transform: 'none' }, { transform: 'perspective(700px) rotateY(-90deg)' }], { duration: 260 }).finished; L.innerHTML = '<small>USEFUL PHRASES · page 2</small><b>How pretty! It’s mine.</b>'; if (!CALMA) L.animate([{ transform: 'perspective(700px) rotateY(90deg)' }, { transform: 'none' }], { duration: 260 }); fx('retumba'); $('.haz', E)?.remove(); $('.rt', E).hidden = true; await espera(900);
  const D = document.createElement('div'); D.className = 'dev'; D.innerHTML = `<p>You weren’t paying the mountain a compliment.<br><b>You were taking it.</b></p><p class="nota">You pointed at El Ávila and said it was yours. In Spanish. And here, what you say comes true. It’s been in your backpack ever since, ${esc(S.n)}.</p><button class="gr" id="en">Oh.</button>`; E.append(D); await clic('#en', E); E.remove();
  escenario({ f: 'arepera', q: 'avila' }); globo('Es mía.', 'It’s mine.', 'avila'); await habla('avila', 'Es mía.'); panel('<p class="sub">It does a very good impression of you.</p>', 'franja'); await respira('It does a very good impression of you.'); globo('');
};
/* ── los papeles de cada caso ── */
const TICKET = {
  pagado: () => cuenta({ l: [`NOMBRE <q>${esc(S.n)}</q>`, `<q>${VAR[S.x].pide}</q>`, '<q class="tacha">1 montaña</q>'], sello: 'PAGADO', hora: '1:07 PM' }),
  vuelvo: () => nota_(['VUELVO A', 'LAS CINCO.'], 'El mar'),
  conchas: () => cuenta({ mesa: 4, hora: '5:00 PM', l: ['NOMBRE <q>El mar</q>', '<q>1 noche, con baño</q>', 'TOTAL <b>7 conchas</b>'], sello: 'PAGADO' }).replace('MESA', 'HABITACIÓN')
};
