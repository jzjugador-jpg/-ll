/* Las explicaciones del japonés, para mover con el dedo. Mecánicas en js/teatro.js; la llave es el título en guion.js */
const ESCENAS = {
  'El verbo va al final': { m: 'tren', q: 'tanuki', c: 'El verbo japonés es <em>el que apaga la luz</em>: sale siempre de último.', r: [
    { w: [['わたし は', 'p'], ['ポンタ', 'n']], s: ['です', 'v'], de: 1, hz: 'Así va en español: yo soy Ponta. Lleva el verbo al final.', mal: 'Todavía queda alguien dentro. El verbo sale de último.', si: { 2: { d: oral('わたし は ポンタ です。', 'Yo soy Ponta.', 'tanuki'), n: '«Yo, Ponta soy». Y se apagó la luz.' } } }] },
  'Sin «un» ni «una»': { m: 'toca', c: 'En japonés las cosas <em>no llevan etiqueta</em>.', hz: 'Tócalas y arráncales el «un» y el «una».', fin: 'Dices la cosa y «desu». Ya está.', it: [
    { i: 'key', e0: 'una', ef: 'despega', d: oral('かぎ です。', 'Es una llave.') }, { i: 'coffee', e0: 'un', ef: 'despega', d: oral('コーヒー です。', 'Es un café.') }] },
  'Preguntar es añadir «ka»': { m: 'tren', q: 'tanuki', c: '«Ka» es <em>un signo de pregunta que se oye</em>.', r: [
    { w: [['ポンタ', 'n'], ['です', 'v']], s: ['か', 'x'], antes: oral('ポンタ です。', 'Eres Ponta.'), mal: 'El signo de cierre va al final.', si: { 2: { d: oral('ポンタ です か？', '¿Eres Ponta?'), n: 'No se movió nada más.' } } }] },
  'La pregunta es un hueco': { m: 'hueco', c: 'Preguntar es <em>sacarle una muela a la respuesta</em>.', w: [['ポンタ', 'n'], ['です', 'v']], i: 0, p: ['だれ', 'q'], w2: [['だれ', 'q'], ['です', 'v'], ['か', 'x']], antes: oral('ポンタ です。', 'Es Ponta.'), preg: oral('だれ です か？', '¿Quién es?'), resp: oral('ポンタ です。', 'Soy Ponta.', 'tanuki'), n: 'Para la gente, «dare». «Nani» es para cosas: no se lo digas a Ponta.' },
  'El lugar primero, «kara» detrás': { m: 'tren', c: '«Kara» es <em>la cola del lugar</em>: va pegada por detrás.', ver: { i: 'mochila' }, r: [
    { w: [['きょうと', 'n'], ['きました', 'v']], s: ['から', 'x'], mal: 'Las colas van detrás. Pégala después de «Kioto».', si: { 1: { d: oral('きょうと から きました。', 'Vine de Kioto.'), n: 'Literal: «Kioto desde vine».' } } }] },
  'Decir que no: «ja nai»': { m: 'palanca', i: 'p_okinawa', ef: 'tacha', c: '«Ja nai» es <em>un tachón</em>: no borra la frase, la raya casi al final.', a: { d: oral('おきなわ です。', 'Es Okinawa.') }, b: { d: oral('おきなわ じゃ ない です。', 'No es Okinawa.'), n_: 'Tachado: «ja nai» entra justo antes de «desu».' } },
  '¿De dónde? = «doko kara»': { m: 'hueco', c: 'La misma <em>muela</em>: sacas el lugar y entra «doko».', w: [['きょうと', 'n'], ['から', 'x'], ['きました', 'v']], i: 0, p: ['どこ', 'q'], w2: [['どこ', 'q'], ['から', 'x'], ['きました', 'v'], ['か', 'x']], antes: oral('きょうと から きました。', 'Vine de Kioto.'), preg: oral('どこ から きました か？', '¿De dónde vino?'), resp: oral('きょうと から きました。', 'Vine de Kioto.', 'neko'), n: 'Sale «doko», entra el lugar, y «ka» se va a su casa.' },
  'El final «-mashita» es pasado': { m: 'rueda', lado: 'ant', a: 'ました', c: '«-Mashita» es <em>el sello de «ya pasó»</em>. Cambia lo de delante y sigue sellado.', fin: 'Oyes «mashita» y ya sabes cuándo fue.', r: [
    ['き', 'yo', oral('きました。', 'Vine.'), 'Venir + sello.'], ['み', 'rana', oral('みました。', 'Vi.'), 'Ver + sello. La rana lo vio todo.']] },
  'Pedir: cosa + «o» + «kudasai»': { m: 'tren', ver: { i: 'ocha' }, c: '«O» es <em>la bandeja</em>: va justo detrás de lo que pides.', r: [
    { w: [['おちゃ', 'n'], ['ください', 'v']], s: ['を', 'x'], mal: 'La bandeja sin té no sirve. Va detrás de «ocha».', si: { 1: { d: oral('おちゃ を ください。', 'Un té, por favor.'), n: 'Cambias el té por otra cosa y la bandeja es la misma.' } } }] },
  'Pedir y preferir': { m: 'toca', q: 'haruko', c: '«Ga ii» es <em>el dedo contra la vitrina</em>: ese, ese quiero.', antes: [oral('なに が いい です か？', '¿Qué prefiere?', 'haruko')], hz: 'Haruko te da a elegir. Señala los dos.', fin: 'Pides: «o kudasai». Escoges: «ga ii desu».', it: [
    { i: 'dango', et: 'dango', d: oral('だんご が いい です。', 'Prefiero dango.') }, { i: 'ocha', et: 'té', d: oral('おちゃ が いい です。', 'Prefiero té.') }] },
  'Las dos vidas de «ka»': { m: 'tren', q: 'haruko', c: '«Ka» tiene <em>doble vida</em>, y la descubres por dónde se sienta.', fin: 'En medio, «o». Al final, pregunta.', r: [
    { w: [['おちゃ', 'n'], ['だんご', 'n'], ['が いい です', 'v']], s: ['か', 'x'], hz: 'Primera vida: siéntala entre las dos cosas.', mal: 'Ahora va entre el té y el dango.', si: { 1: { d: oral('おちゃ か だんご が いい です。', 'Prefiero té o dango.'), n: 'En medio de dos cosas, «ka» es «o».' } } },
    { w: [['おちゃ', 'n'], ['が いい です', 'v']], s: ['か', 'x'], hz: 'Segunda vida: siéntala al final.', mal: 'Esta vez va al final de todo.', si: { 2: { d: oral('おちゃ が いい です か？', '¿Prefiere té?'), n: 'Al final, «ka» pregunta.' } } }] },
  'Dos maneras de decir «hay»': { m: 'toca', c: 'Dale <em>un toquecito</em>. ¿Brinca solo o se queda ahí?', fin: 'Brinca: «imasu». No brinca: «arimasu».', it: [
    { i: 'neko', ef: 'salta', et: 'います', d: oral('ねこ が います。', 'Hay un gato.'), n: 'Brincó: «imasu».' }, { i: 'ocha', ef: 'quieto', et: 'あります', d: oral('おちゃ が あります。', 'Hay té.'), n: 'Ni se inmutó: «arimasu».' }, { i: 'key', ef: 'quieto', et: 'あります', d: oral('かぎ が あります。', 'Hay una llave.'), n: 'Tampoco: «arimasu».' }] },
  'Tus tres herramientas': { m: 'mando', c: 'Ya tienes <em>un control remoto con tres botones</em>. Úsalo.', fin: 'La cosa va delante. El botón, siempre detrás.', h: [
    { t: 'です', co: 'v', cosas: [{ i: 'sun', ve: 'yo_sun', d: oral('たいよう です。', 'Soy el sol.') }, { i: 'key', ve: 'yo_key', d: oral('かぎ です。', 'Soy una llave.') }] },
    { t: 'から きました', co: 'x', cosas: [{ i: 'p_hokkaido', lu: 'p_hokkaido', d: oral('ほっかいどう から きました。', 'Vine de Hokkaido.') }, { i: 'p_okinawa', lu: 'p_okinawa', d: oral('おきなわ から きました。', 'Vine de Okinawa.') }] },
    { t: 'を ください', co: 'n', cosas: [{ i: 'water', tr: 'water', d: oral('みず を ください。', 'Agua, por favor.') }, { i: 'ocha', tr: 'ocha', d: oral('おちゃ を ください。', 'Té, por favor.') }] }] },
  'A es B: «A wa B desu»': { m: 'linterna', c: '«Wa» es <em>el foco del teatro</em>: primero alumbras a alguien, luego dices qué es.', fin: '«A wa»: hablo de A. «B desu»: es B.', it: [
    { i: 'tanuki', x: 26, y: 40, d: oral('ポンタ は たぬき です。', 'Ponta es un tanuki.') }, { i: 'yo', x: 72, y: 62, d: oral('わたし は {N} です。', 'Yo soy {N}.') }] }
};
if (typeof module !== 'undefined') module.exports = { ESCENAS };
