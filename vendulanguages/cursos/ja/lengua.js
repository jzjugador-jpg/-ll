/* ── EL JAPONÉS: las cartas, las frases que se pueden formar y lo que contesta la gente ──
   Orden de los temas: el de los cursos para empezar (Irodori, de la Fundación Japón): saludar → quién eres → de dónde vienes → pedir → qué hay y dónde.
   Todo va en kana y con espacios entre palabras; debajo siempre se lee en nuestras letras (LEE). Nada de kanji todavía. */
const CURSO = {
  id: 'ja', ui: 'es', lengua: 'japonés', voz: 'ja-JP', llave: 'vendulanguages-ja-1', hola: 'こんにちは', punto: '。', coma: ' ', saludo: 'こんにちは。', pregunta: 'なに が いい です か？', profes: ['haruko', 'haruko'], guia: 'haruko', base: 'eki', modales: 'haruko', poster: 'cartel_ja', prensa: 'press', rueda: 'dango',
  lema: 'Japonés desde cero, en una estación donde nunca anochece.', camino: 'La vía sigue', primeros: ['haruko', 'rana'], caja: 'Haruko abre su bandeja de devoluciones. Algo adentro cambia de forma.',
  cuenta: ['きっぷ', 'ASIENTO', 'HORA', 'なまえ'], mesa: 5, antes: '5:54 PM', hora: '5:55 PM', etiqueta: ['こんにちは', '', 'です'], liga: 'から', garra: ['', 'を ください'], hay: '', preps: [],
  /* el teléfono escribe con kanji lo que oye: se pasa a hiragana y se compara letra por letra */
  oido: t => { const K = { '私': 'わたし', '来': 'き', '駅長': 'えきちょう', '京都': 'きょうと', '東京': 'とうきょう', '北海道': 'ほっかいどう', '沖縄': 'おきなわ', '名前': 'なまえ', '猫': 'ねこ', '鍵': 'かぎ', '蛙': 'かえる', '帰る': 'かえる', '水': 'みず', '茶': 'ちゃ', '太陽': 'たいよう', '帽子': 'ぼうし', '結構': 'けっこう', '下さい': 'ください', '何処': 'どこ', '何': 'なに', '誰': 'だれ', '魚': 'さかな', '傘': 'かさ', '団子': 'だんご', '切符': 'きっぷ', '電話': 'でんわ', '林檎': 'りんご', '有': 'あ', '居': 'い', '違': 'ちが', '良': 'い' }; for (const k of Object.keys(K).sort((a, b) => b.length - a.length)) t = t.replaceAll(k, K[k]); return [...t.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)).toLowerCase().replace(/[^\p{L}\p{N}ー]/gu, '')].join(' '); },
  sube: t => t + ' か？', norma: t => t.replace(/\s/g, '')
};
/* ── kana → nuestras letras. «は», «へ» y «を» sueltas son partículas y suenan wa, e, o ── */
const LEE = (() => {
  const B = {}; 'あaいiうuえeおoかkaきkiくkuけkeこkoがgaぎgiぐguげgeごgoさsaしshiすsuせseそsoざzaじjiずzuぜzeぞzoたtaちchiつtsuてteとtoだdaぢjiづzuでdeどdoなnaにniぬnuねneのnoはhaひhiふfuへheほhoばbaびbiぶbuべbeぼboぱpaぴpiぷpuぺpeぽpoまmaみmiむmuめmeもmoやyaゆyuよyoらraりriるruれreろroわwaをoんn'.replace(/([ぁ-ん])([a-z]+)/g, (_, k, r) => { B[k] = r; });
  const P = { 'は': 'wa', 'へ': 'e', 'を': 'o', 'こんにちは': 'konnichiwa', 'こんばんは': 'konbanwa', 'では': 'dewa', 'には': 'niwa' }, Y = { 'ゃ': 'a', 'ゅ': 'u', 'ょ': 'o' };
  const pal = w => {
    const kat = /[ァ-ヶ]/.test(w), h = w.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)); if (!/[ぁ-ん]/.test(h)) return w; const lim = h.replace(/[^ぁ-んー]/g, ''); let o = '';
    if (P[lim]) o = P[lim]; else for (let i = 0; i < lim.length; i++) { const c = lim[i], n = lim[i + 1]; if (Y[n] && B[c]) { const b = B[c].slice(0, -1); o += (/^(sh|ch|j)$/.test(b) ? b : b + 'y') + Y[n]; i++; } else if (c === 'っ') o += '·'; else if (c === 'ー') o += o.at(-1); else o += B[c] || ''; }
    o = o.replace(/·(.)/g, (m, c) => (c === 'c' ? 't' : c) + c).replace('·', '').replace(/ou|oo/g, 'ō').replace(/uu/g, 'ū').replace(/aa/g, 'ā'); if (kat) o = o[0].toUpperCase() + o.slice(1);
    return w.replace(/[ぁ-んァ-ヶー]+/, o).replace(/[ぁ-んァ-ヶー]/g, '').replace('。', '.').replace('、', ', ').replace('？', '?').replace('！', '!').replace('「', '«').replace('」', '»');
  };
  return t => /[ぁ-んァ-ヶ]/.test(t) ? String(t).split(' ').map(pal).join(' ').replace(/ +/g, ' ').trim() : '';
})();
const NUMS = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう', 'じゅう', 'じゅういち', 'じゅうに'], NUMES = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
const VAR = {
  neko:    { t: 'ねこ', es: 'un gato', la: 'el gato', nom: 'タマ', nomE: 'Tama', de: 'きょうと', deEs: 'Kioto', pide: 'ねこ が いい です。', pideEs: 'Prefiero un gato.', come: 'sakana', lio: 'Pediste un gato. Salió de la máquina, a temperatura ambiente, saludando sin parar.' },
  onigiri: { t: 'おにぎり', es: 'una bola de arroz', la: 'el onigiri', nom: 'オム', nomE: 'Omu', de: 'とうきょう', deEs: 'Tokio', pide: 'おにぎり が いい です。', pideEs: 'Prefiero un onigiri.', come: 'ocha', lio: 'Pediste una bola de arroz. Salió una bola de arroz con miedo a que te la comas.' },
  daruma:  { t: 'だるま', es: 'un daruma', la: 'el daruma', nom: 'ダル', nomE: 'Daru', de: 'おきなわ', deEs: 'Okinawa', pide: 'だるま が いい です。', pideEs: 'Prefiero un daruma.', come: 'ringo', lio: 'Pediste un daruma: un muñeco que siempre se levanta. No para. No sabe parar.' }
};
/* color: p = persona (mostaza) · v = verbo o final de frase (rojo) · q = pregunta (azul) · n = cosa o lugar (verde) · x = partículas y cortesía (morado) */
const CARTA = {
  hello: { t: 'こんにちは', k: 'HOLA', c: 'x', es: 'hola' }, watashi: { t: 'わたし は', k: 'WATASHI', c: 'p', es: 'yo (hablando de mí)' }, desu: { t: 'です', k: 'DESU', c: 'v', es: 'soy, es' }, ka: { t: 'か', k: 'KA', c: 'x', es: '¿…? (hace la pregunta)' }, name: { t: '{N}', k: 'NAME', c: 'n', es: 'tu nombre' },
  dare: { t: 'だれ', k: 'DARE', c: 'q', es: '¿quién?', img: 'stool' }, nani: { t: 'なに', k: 'NANI', c: 'q', es: '¿qué?', img: 'plate' }, doko: { t: 'どこ', k: 'DOKO', c: 'q', es: '¿dónde?', img: 'pin' }, namae: { t: 'おなまえ は', k: 'NAMAE', c: 'p', es: 'tu nombre (hablando de él)' }, nan: { t: 'なん', k: 'NAN', c: 'q', es: '¿cuál, qué?', img: 'plate' },
  kara: { t: 'から', k: 'KARA', c: 'x', es: 'desde' }, kimashita: { t: 'きました', k: 'KIMASHITA', c: 'v', es: 'vine, viniste' },
  wo: { t: 'を', k: 'WO', c: 'x', es: 'gancho: lo que pides' }, kudasai: { t: 'ください', k: 'KUDASAI', c: 'v', es: 'deme (por favor)', img: 'coin' }, gaii: { t: 'が いい', k: 'GAII', c: 'v', es: 'prefiero, está bien', img: 'claw' },
  ga: { t: 'が', k: 'GA', c: 'x', es: 'señala lo que hay' }, imasu: { t: 'います', k: 'IMASU', c: 'v', es: 'hay (vivo)' }, arimasu: { t: 'あります', k: 'ARIMASU', c: 'v', es: 'hay (cosa)' }, wa: { t: 'は', k: 'WA', c: 'x', es: 'el foco (de qué hablas)' },
  coffee: { t: 'コーヒー', k: 'N', c: 'n', es: 'café', img: 'coffee' }, key: { t: 'かぎ', k: 'N', c: 'n', es: 'una llave', img: 'key' }, sun: { t: 'たいよう', k: 'N', c: 'n', es: 'el sol', img: 'sun' }, hat: { t: 'ぼうし', k: 'N', c: 'n', es: 'un sombrero', img: 'hat' }, icecream: { t: 'アイス', k: 'N', c: 'n', es: 'un helado', img: 'icecream' }, ringo: { t: 'りんご', k: 'N', c: 'n', es: 'una manzana', img: 'apple', yo: 'apple' }, water: { t: 'みず', k: 'N', c: 'n', es: 'agua', img: 'water' },
  ocha: { t: 'おちゃ', k: 'N', c: 'n', es: 'té', img: 'ocha' }, dango: { t: 'だんご', k: 'N', c: 'n', es: 'dango (dulce de arroz)', img: 'dango' }, sakana: { t: 'さかな', k: 'N', c: 'n', es: 'pescado, pez', img: 'fish', vivo: 1 }, kasa_: { t: 'かさ', k: 'N', c: 'n', es: 'un paraguas', img: 'kasa' }, denwa: { t: 'でんわ', k: 'N', c: 'n', es: 'un teléfono', img: 'phone' },
  nekoc: { t: 'ねこ', k: 'N', c: 'n', es: 'un gato', img: 'neko', vivo: 1 }, kaeru: { t: 'かえる', k: 'N', c: 'n', es: 'la rana', img: 'rana', vivo: 1 }, ekicho: { t: 'えきちょう', k: 'N', c: 'n', es: 'el jefe de estación', img: 'gorra', vivo: 1 }, kippu: { t: 'きっぷ', k: 'N', c: 'n', es: 'un boleto', img: 'kippu' },
  tokyo: { t: 'とうきょう', k: 'P', c: 'n', es: 'Tokio', img: 'p_tokyo' }, kyoto: { t: 'きょうと', k: 'P', c: 'n', es: 'Kioto (templos)', img: 'p_kyoto' }, hokkaido: { t: 'ほっかいどう', k: 'P', c: 'n', es: 'Hokkaido (nieve)', img: 'p_hokkaido', frio: 1 }, okinawa: { t: 'おきなわ', k: 'P', c: 'n', es: 'Okinawa (playa)', img: 'p_okinawa' }
};
const vive_ = (f, v) => r => !!CARTA[r[0]].vivo === v ? f : null;                         // います para lo que se mueve solo; あります para lo demás
const FORMAS = [
  ['soy', /^WATASHI (N|NAME) DESU$/, 1], ['soy', /^(N|NAME) DESU$/, 0], ['eres', /^(N|NAME) DESU KA$/, 0], [r => r[0] === 'kaeru' ? 'esel' : 'esotro', /^N WA N DESU$/, 2], ['soyde', /^WATASHI P KARA KIMASHITA$/, 1], ['soyde', /^P KARA KIMASHITA$/, 0], ['eresde', /^P KARA KIMASHITA KA$/, 0],
  ['quien', /^DARE DESU KA$/], ['nombre', /^NAMAE NAN DESU KA$/], ['donde', /^DOKO KARA KIMASHITA KA$/], ['quequieres', /^NANI GAII DESU KA$/], ['tuquieres', /^N GAII DESU KA$/, 0], ['prefiero', /^N GAII DESU$/, 0], ['quieroP', /^N WO KUDASAI$/, 0], ['dondeesta', /^N WA DOKO DESU KA$/, 0],
  [vive_('hay', true), /^N GA IMASU$/, 0], [vive_('hay', false), /^N GA ARIMASU$/, 0]
];
const PREG = ['eres', 'eresde', 'quien', 'nombre', 'donde', 'quequieres', 'tuquieres', 'dondeesta'];
const ESCRIBE = (t, q) => t + (q ? '？' : '。');
/* un aviso a medida para los tropiezos más comunes (o nada) */
const AVISO = ids => {
  const C = ids.map(i => CARTA[i]), k = C.map(c => c.k).join(' ');
  if (/^N GA (IMASU|ARIMASU)$/.test(k)) return C[0].vivo ? `${C[0].es} se mueve solo: います (imasu).` : `${C[0].es} no se mueve solo: あります (arimasu).`; if (/^DESU|^KA|^KUDASAI|^KIMASHITA|^WO/.test(k)) return 'En japonés el verbo va al final. Empieza por la cosa o la persona.';
  if (/N KUDASAI$/.test(k)) return 'Entre la cosa y ください va を: es el gancho que la agarra.'; if (/P KIMASHITA/.test(k)) return 'Falta から, «desde»: va pegado detrás del lugar.'; if (/(WATASHI (N|NAME)|NAMAE NAN|DARE|DOKO)$/.test(k)) return 'Falta cerrar la frase con です (desu).'; if (/^(DARE|DOKO KARA|NAMAE NAN|NANI GAII).*(DESU|KIMASHITA)$/.test(k)) return 'Falta か al final: es lo que la vuelve pregunta.'; return '';
};
const PAISES = [['ベネズエラ', 'Venezuela'], ['コロンビア', 'Colombia'], ['メキシコ', 'México'], ['アルゼンチン', 'Argentina'], ['チリ', 'Chile'], ['ペルー', 'Perú'], ['エクアドル', 'Ecuador'], ['ボリビア', 'Bolivia'], ['ウルグアイ', 'Uruguay'], ['パラグアイ', 'Paraguay'], ['パナマ', 'Panamá'], ['コスタリカ', 'Costa Rica'], ['グアテマラ', 'Guatemala'], ['ホンジュラス', 'Honduras'], ['エルサルバドル', 'El Salvador'], ['ニカラグア', 'Nicaragua'], ['キューバ', 'Cuba'], ['ドミニカ', 'Rep. Dominicana'], ['プエルトリコ', 'Puerto Rico'], ['スペイン', 'España'], ['アメリカ', 'Estados Unidos'], ['ブラジル', 'Brasil']];
const GENTE = {
  haruko: { quien: ['ハルコ です。', 'Soy Haruko.'], donde: ['おおさか から きました。', 'Vengo de Osaka.'], quequieres: ['コイン が いい です。', 'Prefiero monedas.'] }, tanuki: { quien: ['ポンタ です。', 'Soy Ponta.'], donde: ['やま から きました。', 'Vengo del monte.'], quequieres: ['だんご が いい です。', 'Prefiero dango.'] },
  kiku: { quien: ['キク です。', 'Soy Kiku.'], donde: ['ここ です。', 'De aquí.'], quequieres: ['おちゃ が いい です。', 'Prefiero té.'] }, rana: { quien: ['ケロ！', '¡Croac!'], donde: ['ケロケロ。', 'Croac, croac.'], quequieres: ['ケロ？', '¿Croac?'] }
};
const NOMB = { tanuki: 'Ponta', haruko: 'Haruko', kiku: 'La señora Kiku', rana: 'La rana', kasa: 'El paraguas', tako: 'El pulpo', cactus: 'El cactus', neko: 'Tama', onigiri: 'Omu', daruma: 'Daru' };
const COMUN = { hola: 'こんにちは。', no: 'いいえ。', si: 'はい。', gracias: 'いいえ、 けっこう です。', que: 'なに？', eh: 'え？', ahora: 'いま は ちょっと…', ay: 'ええっ！', nose: 'わかりません。', aja: 'そう です か。' };
/* frases hechas con una pieza: siempre [japonés, español] */
const T_ = k => CARTA[k].t, E_ = k => CARTA[k].es, Y_ = t => t[0].toUpperCase() + t.slice(1), sinPar = t => t.replace(/ \(.*/, '');
const FR = {
  soy: k => [`${T_(k)} です。`, `Soy ${sinPar(E_(k))}.`], soyde: l => [`${T_(l)} から きました。`, `Vine de ${sinPar(E_(l))}.`], nosoyde: l => [`${T_(l)} じゃ ない です。`, `No es ${sinPar(E_(l))}.`], eresde: l => [`${T_(l)} から です ね。`, `Entonces, de ${sinPar(E_(l))}.`], eresdeq: l => [`${T_(l)} から です か？`, `¿De ${sinPar(E_(l))}?`],
  no: [COMUN.no, 'No.'], adios: ['さようなら！', '¡Adiós!'], gracias: ['ありがとう！', '¡Gracias!'], sip: ['はい、 ください。', 'Sí, por favor.'], nog: [COMUN.gracias, 'No, gracias.'], quiero: k => [`${T_(k)} が いい です。`, `Prefiero ${sinPar(E_(k))}.`], quieroP: k => [`${T_(k)} を ください。`, `Deme ${sinPar(E_(k))}, por favor.`], quieresq: k => [`${T_(k)} が いい です か？`, `¿Prefieres ${sinPar(E_(k))}?`], o: (a, b) => [`${T_(a)} か ${T_(b)} が いい です。`, `${Y_(sinPar(E_(a)))} o ${sinPar(E_(b))}, cualquiera.`], sinp: () => ['「ください」 は？', '¿Y el «por favor»?'],
  un: k => [T_(k), E_(k)], num: n => [NUMS[n] + '。', NUMES[n]], hay: k => [`${T_(k)} が ${CARTA[k].vivo ? 'います' : 'あります'}。`, `Hay ${sinPar(E_(k))}.`]
};
/* los huecos: QUIÉN, QUÉ, DÓNDE */
const VAC = { who: ['stool', 'だれ？', 'falta una persona', 'Toca a quien puede sentarse ahí.'], what: ['plate', 'なに？', 'falta una cosa', 'Toca lo que podría ir en el plato.'], where: ['pin', 'どこ？', 'falta un lugar', 'Toca el lugar.'] };
const YO = ['coffee', 'key', 'sun', 'hat', 'icecream', 'apple', 'water'];
/* toda frase correcta se cumple. Devuelve [quién contesta, qué dice, traducción, {lo que se ve}] */
function responde(l, p) {
  const q = p.q, c = l.o && CARTA[l.o], v = VAR[S.x], g = GENTE[q] || { quien: [`${v.nom} です。`, `Soy ${v.nomE}.`], donde: [`${v.de} から きました。`, `Vengo de ${v.deEs}.`], quequieres: [COMUN.gracias, 'No, gracias.'] }, o = l.o && (c.img || l.o), que = [q, COMUN.que, '¿Qué?'], yo = c && (YO.includes(c.yo || l.o) ? 'yo_' + (c.yo || l.o) : o);
  switch (l.f) {
    case 'hola': return [q, COMUN.hola, 'Hola.']; case 'soy': return l.o === 'name' ? [q, COMUN.aja, 'Ah, ya.'] : [...que, { fx: 'magia', y: [yo], luz: l.o === 'sun' }]; case 'eres': return [q, COMUN.no, 'No.'];
    case 'esel': case 'esotro': return [q, COMUN.ay, '¡¿Eh?!', { fx: 'magia', y: [o] }]; case 'soyde': case 'eresde': return [...que, { fx: 'puerta', f: 'p_' + l.o, c: c.frio ? 'nieve' : '' }];
    case 'prefiero': return ['haruko', ...FR.sinp(l.o)]; case 'quieroP': return [...que, { fx: 'ding', y: [o], luz: l.o === 'sun' }]; case 'tuquieres': return [q, COMUN.gracias, 'No, gracias.', { y: [o] }];
    case 'hay': return [q, COMUN.ay, '¡¿Eh?!', { fx: 'magia', y: [o] }]; case 'dondeesta': return [q, COMUN.nose, 'No sé.'];
  }
  const k = l.f === 'nombre' ? 'quien' : l.f; return [q, ...(g[k] || [COMUN.que, '¿Qué?'])];
}
/* lo que acaba de decir el alumno, en español */
const TRAD = l => { const e = l.o === 'name' ? S.n : l.o ? sinPar(CARTA[l.o].es) : ''; return { hola: 'Hola.', soy: `Soy ${e}.`, eres: `¿Eres ${e}?`, esel: `La rana es ${e}.`, esotro: `Es ${e}.`, soyde: `Vine de ${e}.`, eresde: `¿Viniste de ${e}?`, quien: '¿Quién es?', nombre: '¿Cuál es tu nombre?', donde: '¿De dónde viniste?', quequieres: '¿Qué prefieres?', tuquieres: `¿Prefieres ${e}?`, prefiero: `Prefiero ${e}.`, quieroP: `Deme ${e}, por favor.`, dondeesta: `¿Dónde está ${e}?`, hay: `Hay ${e}.` }[l.f] || ''; };
/* las respuestas de las charlas, con su traducción debajo */
const DICE = {
  'わたし は {N} です。': 'Soy {N}.', 'おなまえ は なん です か？': '¿Cuál es tu nombre?', 'だれ です か？': '¿Quién es?', 'いいえ！': '¡No!', 'はい。': 'Sí.', '{C} から きました。': 'Vine de {P}.', 'いいえ、 ちがいます。': 'No, se equivoca.', 'はい、 そう です。': 'Sí, así es.', 'どこ です か？': '¿Dónde es?',
  'いいえ、 けっこう です。': 'No, gracias.', 'はい、 ください。': 'Sí, por favor.', 'コーヒー を ください。': 'Un café, por favor.', 'おちゃ を ください。': 'Un té, por favor.', 'でんしゃ が いい です。': 'Prefiero el tren.', 'だんご が いい です。': 'Prefiero dango.', 'わかりません。': 'No sé.'
};
if (typeof module !== 'undefined') module.exports = { sinPar, CURSO, LEE, NUMS, VAR, CARTA, FORMAS, PREG, ESCRIBE, AVISO, PAISES, GENTE, NOMB, COMUN, FR, VAC, TRAD, DICE, responde };
