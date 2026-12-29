/* ── EL FRANCÉS: las cartas, las frases que se pueden formar y lo que contesta la gente ──
   Orden de los temas: el de los cursos A1 (Édito, Lingoda): presentarse → de dónde vienes → pedir → señalar y nombrar.
   Se enseña la pregunta tal como se oye en la calle: la palabra que pregunta se queda al final («Tu es qui ?»). */
const CURSO = {
  id: 'fr', ui: 'es', lengua: 'francés', voz: 'fr-FR', llave: 'vendulanguages-fr-1', hola: 'Bonjour', saludo: 'Bonjour !', pregunta: 'Vous désirez ?', profes: ['colette', 'colette'], guia: 'colette', base: 'boulangerie', modales: 'colette', poster: 'affiche', prensa: 'press', rueda: 'croissant',
  lema: 'Francés desde cero, dentro de un crimen de panadería.', camino: 'La noche sigue', primeros: ['colette', 'marcel'], caja: 'Colette saca la caja de objetos perdidos. Algo adentro pide un abogado.',
  cuenta: ['LE TICKET', 'TABLE', 'HEURE', 'NOM'], mesa: 5, antes: '5:06', hora: '5:07', etiqueta: ['BONJOUR', 'Je suis'], liga: 'de', garra: ['Je voudrais', "s'il vous plaît"], hay: "C'est", preps: [],
  perchas: [['un', 'UN'], ['une', 'UNE']], avisa: 'No hay truco: cada cosa ya vino con su percha. Prueba con la otra.', sube: t => t + ' ?',
  norma: t => t.replace(/\bj'suis\b/g, 'je suis').replace(/\bbonsoir\b/g, 'bonjour').replace(/\bcroissants\b/g, 'croissant')
};
const NUMS = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'], NUMES = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
const VAR = {
  caniche:  { t: 'un caniche', es: 'un caniche', la: 'le caniche', nom: 'Fifi', de: 'Nice', deEs: 'Niza', pide: 'Je voudrais un caniche.', pideEs: 'Quisiera un caniche.', come: 'icecream', lio: 'Pediste un caniche. Vino un caniche, y con peluquería.' },
  fromage:  { t: 'un fromage', es: 'un queso', la: 'le fromage', nom: 'Camembert', de: 'Normandie', deEs: 'Normandía', pide: 'Je voudrais un fromage.', pideEs: 'Quisiera un queso.', come: 'apple', lio: 'Pediste un queso. No dijiste que viniera callado. Ni que oliera poco.' },
  baguette: { t: 'une baguette', es: 'una baguette', la: 'la baguette', nom: 'Brigitte', de: 'Paris', deEs: 'París', pide: 'Je voudrais une baguette.', pideEs: 'Quisiera una baguette.', come: 'coffee', lio: 'Pediste una baguette. Mide lo que tú y opina de todo.' }
};
/* color: p = persona (mostaza) · v = verbo (rojo) · q = pregunta (azul) · n = cosa o lugar (verde) · x = cortesía y perchas */
const CARTA = {
  hello: { t: 'Bonjour', k: 'HOLA', c: 'x', es: 'hola, buenos días' }, porfavor: { t: "s'il vous plaît", k: 'PF', c: 'x', es: 'por favor', img: 'coin' },
  suis: { t: 'je suis', k: 'JESUIS', c: 'p', es: 'yo soy' }, tues: { t: 'tu es', k: 'TUES', c: 'p', es: 'tú eres' }, un: { t: 'un', k: 'ART', c: 'x', g: 'un', es: 'un (percha 1)' }, une: { t: 'une', k: 'ART', c: 'x', g: 'une', es: 'una (percha 2)' },
  mappelle: { t: "je m'appelle", k: 'JAPP', c: 'p', es: 'me llamo' }, tappelles: { t: "tu t'appelles", k: 'TAPP', c: 'p', es: 'te llamas' },
  qui: { t: 'qui', k: 'QUI', c: 'q', es: '¿quién?', img: 'stool' }, quoi: { t: 'quoi', k: 'QUOI', c: 'q', es: '¿qué?', img: 'plate' }, comment: { t: 'comment', k: 'COMMENT', c: 'q', es: '¿cómo?' }, dou: { t: "d'où", k: 'DOU', c: 'q', es: '¿de dónde?', img: 'pin' },
  viens: { t: 'je viens', k: 'JEVIENS', c: 'p', es: 'yo vengo' }, tuviens: { t: 'tu viens', k: 'TUVIENS', c: 'p', es: 'tú vienes' }, de: { t: 'de', k: 'DE', c: 'v', es: 'de' }, name: { t: '{N}', k: 'NAME', c: 'n', es: 'tu nombre' },
  voudrais: { t: 'je voudrais', k: 'JV', c: 'v', es: 'yo quisiera', img: 'claw' }, tuveux: { t: 'tu veux', k: 'TUVEUX', c: 'v', es: 'tú quieres', img: 'claw' }, cest: { t: "c'est", k: 'CEST', c: 'v', es: 'es, esto es' },
  coffee: { t: 'un café', k: 'N', c: 'n', g: 'un', la: 'le café', es: 'un café', img: 'coffee' }, key: { t: 'une clé', k: 'N', c: 'n', g: 'une', la: 'la clé', es: 'una llave', img: 'key' }, sun: { t: 'le soleil', k: 'N', c: 'n', g: 'un', la: 'le soleil', es: 'el sol', img: 'sun' },
  hat: { t: 'un chapeau', k: 'N', c: 'n', g: 'un', la: 'le chapeau', es: 'un sombrero', img: 'hat' }, icecream: { t: 'une glace', k: 'N', c: 'n', g: 'une', la: 'la glace', es: 'un helado', img: 'icecream', avisa: 'En francés el helado es femenino: UNE glace. Reclamos, en la puerta.' }, apple: { t: 'une pomme', k: 'N', c: 'n', g: 'une', la: 'la pomme', es: 'una manzana', img: 'apple' },
  croissant: { t: 'un croissant', k: 'N', c: 'n', g: 'un', la: 'le croissant', es: 'un croissant', img: 'croissant' }, water: { t: "de l'eau", k: 'N', c: 'n', la: "l'eau", es: 'agua', img: 'water' }, book: { t: 'un livre', k: 'N', c: 'n', g: 'un', la: 'le livre', es: 'un libro', img: 'book' },
  lalune: { t: 'la lune', k: 'N', c: 'n', la: 'la lune', es: 'la luna', img: 'lune' },
  paris: { t: 'Paris', k: 'P', c: 'n', es: 'París', img: 'p_paris' }, lyon: { t: 'Lyon', k: 'P', c: 'n', es: 'Lyon', img: 'p_lyon' }, nice: { t: 'Nice', k: 'P', c: 'n', es: 'Niza (playa)', img: 'p_nice' }, chamonix: { t: 'Chamonix', k: 'P', c: 'n', es: 'Chamonix (nieve)', img: 'p_chamonix', frio: 1 },
  /* los nombres sin artículo: hay que ponerles la percha */
  cleb: { t: 'clé', k: 'NB', c: 'n', g: 'une', es: 'llave', img: 'key', yo: 'key' }, cafeb: { t: 'café', k: 'NB', c: 'n', g: 'un', es: 'café', img: 'coffee', yo: 'coffee' }, chapeaub: { t: 'chapeau', k: 'NB', c: 'n', g: 'un', es: 'sombrero', img: 'hat', yo: 'hat' }, croissantb: { t: 'croissant', k: 'NB', c: 'n', g: 'un', es: 'croissant', img: 'croissant' }
};
const casa_ = f => r => CARTA[r[1]].g === CARTA[r[2]].g ? f : null;                       // UN con UN y UNE con UNE; si no, no es una frase
const FORMAS = [
  ['soy', /^JESUIS (N|NAME)$/, 1], ['soy', /^JAPP NAME$/, 1], [casa_('soy'), /^JESUIS ART NB$/, 2], ['soyde', /^JEVIENS DE P$/, 2], ['eres', /^TUES (N|NAME)$/, 1], [casa_('eres'), /^TUES ART NB$/, 2], ['eresde', /^TUVIENS DE P$/, 2],
  ['quien', /^TUES QUI$/], ['nombre', /^TAPP COMMENT$/], ['donde', /^TUVIENS DOU$/], ['quequieres', /^TUVEUX QUOI$/], ['quiero', /^JV N$/, 1], [casa_('quiero'), /^JV ART NB$/, 2], ['quieroP', /^JV N PF$/, 1], [casa_('quieroP'), /^JV ART NB PF$/, 2], ['tuquieres', /^TUVEUX N$/, 1],
  ['esuno', /^CEST N$/, 1], [casa_('esuno'), /^CEST ART NB$/, 2], ['esuno', /^CEST NAME$/, 1]
];
const PREG = ['quien', 'nombre', 'donde', 'quequieres', 'tuquieres'];
const ESCRIBE = (t, q) => { t = t.replace(" s'il vous plaît", ", s'il vous plaît"); t = t[0].toUpperCase() + t.slice(1); return t + (q ? ' ?' : '.'); };
/* un aviso a medida para los tropiezos más comunes (o nada) */
const AVISO = ids => {
  const C = ids.map(i => CARTA[i]), k = C.map(c => c.k).join(' '), i = C.findIndex((c, j) => c.k === 'ART' && C[j + 1]?.k === 'NB');
  if (i >= 0 && C[i].g !== C[i + 1].g) return `«${C[i + 1].t}» cuelga de ${C[i + 1].g.toUpperCase()}, no de ${C[i].g.toUpperCase()}.`; if (/(JESUIS|TUES|JV|CEST) NB/.test(k)) return 'Falta algo en el medio: UN o UNE.';
  if (/^(QUI|QUOI|COMMENT|DOU)/.test(k)) return 'En francés de la calle, la pregunta se queda al final. Empieza por la persona.'; if (/^JV PF|^PF/.test(k)) return 'La cortesía va al final, como la propina.'; if (/JESUIS DE|TUES DE/.test(k)) return 'Para el lugar se usa VENIR: je viens de…'; if (/JAPP N\b/.test(k)) return 'Je m’appelle solo sirve para nombres. Para lo demás, je suis.'; if (/TUES COMMENT/.test(k)) return 'Casi. Para el nombre: tu t’appelles…'; return '';
};
/* cada país trae su «de» puesto: du, de la, de l’, des… */
const PAISES = [['du Venezuela', 'Venezuela'], ['de Colombie', 'Colombia'], ['du Mexique', 'México'], ["d'Argentine", 'Argentina'], ['du Chili', 'Chile'], ['du Pérou', 'Perú'], ["d'Équateur", 'Ecuador'], ['de Bolivie', 'Bolivia'], ["d'Uruguay", 'Uruguay'], ['du Paraguay', 'Paraguay'], ['du Panama', 'Panamá'], ['du Costa Rica', 'Costa Rica'], ['du Guatemala', 'Guatemala'], ['du Honduras', 'Honduras'], ['du Salvador', 'El Salvador'], ['du Nicaragua', 'Nicaragua'], ['de Cuba', 'Cuba'], ['de République dominicaine', 'Rep. Dominicana'], ['de Porto Rico', 'Puerto Rico'], ["d'Espagne", 'España'], ['des États-Unis', 'Estados Unidos'], ['du Brésil', 'Brasil']];
const GENTE = {
  colette: { quien: ['Je suis Colette.', 'Soy Colette.'], donde: ['Je viens de Paris.', 'Vengo de París.'], quequieres: ['Je voudrais dormir.', 'Quisiera dormir.'] }, marcel: { quien: ['Je suis Marcel.', 'Soy Marcel.'], donde: ['Je viens de Paris.', 'Vengo de París.'], quequieres: ['Un croissant !', '¡Un croissant!'] },
  escargot: { quien: ["Je suis l'inspecteur Escargot.", 'Soy el inspector Escargot.'], donde: ['Je viens de Lyon.', 'Vengo de Lyon.'], quequieres: ['Un café.', 'Un café.'] }, gargola: { quien: ['Je suis Gigi.', 'Soy Gigi.'], donde: ['Je viens de Notre-Dame.', 'Vengo de Notre-Dame.'], quequieres: ['Un massage.', 'Un masaje.'] },
  lune: { quien: ['Je suis un croissant.', 'Soy un croissant.'], donde: ['Je ne sais pas.', 'No sé.'], quequieres: ['Je voudrais le ciel.', 'Quisiera el cielo.'] }
};
const NOMB = { escargot: 'El inspector', gargola: 'Gigi', macaron: 'El macaron', pigeon: 'La paloma', cactus: 'El cactus', lune: 'El croissant' };
const COMUN = { hola: 'Bonjour.', no: 'Non.', si: 'Oui.', gracias: 'Non, merci.', que: 'Quoi ?', eh: 'Hein ?', ahora: 'Pas maintenant !', ay: 'Oh là là !', nose: 'Je ne sais pas.', aja: 'Ah bon.' };
/* frases hechas con una pieza: siempre [francés, español] */
const T_ = k => CARTA[k].t, E_ = k => CARTA[k].es, Y_ = t => t[0].toUpperCase() + t.slice(1), sinPar = t => t.replace(/ \(.*/, '');
const FR = {
  soy: k => [`Je suis ${T_(k)}.`, `Soy ${E_(k)}.`], soyde: l => [`Je viens de ${T_(l)}.`, `Vengo de ${sinPar(E_(l))}.`], nosoyde: l => [`Je ne viens pas de ${T_(l)}.`, `No vengo de ${sinPar(E_(l))}.`], eresde: l => [`Tu viens de ${T_(l)}.`, `Vienes de ${sinPar(E_(l))}.`], eresdeq: l => [`Tu viens de ${T_(l)} ?`, `¿Vienes de ${sinPar(E_(l))}?`],
  no: [COMUN.no, 'No.'], adios: ['Au revoir !', '¡Adiós!'], gracias: ['Merci !', '¡Gracias!'], sip: ["Oui, s'il te plaît.", 'Sí, por favor.'], nog: [COMUN.gracias, 'No, gracias.'], quiero: k => [`Je voudrais ${T_(k)}.`, `Quisiera ${E_(k)}.`], quieroP: k => [`Je voudrais ${T_(k)}, s'il vous plaît.`, `Quisiera ${E_(k)}, por favor.`], quieresq: k => [`Tu veux ${T_(k)} ?`, `¿Quieres ${E_(k)}?`], o: (a, b) => [`${Y_(T_(a))} ou ${T_(b)}.`, `${Y_(E_(a))} o ${E_(b)}.`], sinp: () => ["Et « s'il vous plaît » ?", '¿Y el «por favor»?'],
  un: k => [T_(k), E_(k)], num: n => [Y_(NUMS[n]) + '.', NUMES[n]], hay: k => [`C'est ${T_(k)}.`, `Es ${E_(k)}.`]
};
/* los huecos: QUIÉN, QUÉ, DE DÓNDE */
const VAC = { who: ['stool', 'Qui ?', 'falta una persona', 'Toca a quien puede sentarse ahí.'], what: ['plate', 'Quoi ?', 'falta una cosa', 'Toca lo que podría ir en el plato.'], where: ['pin', "D'où ?", 'falta un lugar', 'Toca el lugar.'] };
const YO = ['coffee', 'key', 'sun', 'hat', 'icecream', 'apple', 'water'];
/* toda frase correcta se cumple. Devuelve [quién contesta, qué dice, traducción, {lo que se ve}] */
function responde(l, p) {
  const q = p.q, c = l.o && CARTA[l.o], v = VAR[S.x], g = GENTE[q] || { quien: [`Je suis ${v.nom}.`, `Soy ${v.nom}.`], donde: [`Je viens de ${v.de}.`, `Vengo de ${v.deEs}.`], quequieres: [COMUN.gracias, 'No, gracias.'] }, o = l.o && (c.img || l.o), que = [q, COMUN.que, '¿Qué?'], yo = c && (YO.includes(c.yo || l.o) ? 'yo_' + (c.yo || l.o) : o);
  switch (l.f) {
    case 'hola': return [q, COMUN.hola, 'Hola.']; case 'soy': return l.o === 'name' ? [q, COMUN.aja, 'Ah, ya.'] : [...que, { fx: 'magia', y: [yo], luz: l.o === 'sun' }]; case 'eres': return [...que, { fx: 'magia', como: l.o === 'name' ? q : o }];
    case 'soyde': case 'eresde': return [...que, { fx: 'puerta', f: 'p_' + l.o, c: c.frio ? 'nieve' : '' }];
    case 'quiero': return ['colette', ...FR.sinp(l.o)]; case 'quieroP': return [...que, { fx: 'ding', y: [o], luz: l.o === 'sun' }]; case 'tuquieres': return [q, COMUN.gracias, 'No, gracias.', { y: [o] }];
    case 'esuno': return l.o === 'name' ? [q, COMUN.aja, 'Ah, ya.'] : [q, COMUN.ay, '¡Ay, ay, ay!', { fx: 'magia', y: [o] }];
  }
  const k = l.f === 'nombre' ? 'quien' : l.f; return [q, ...(g[k] || [COMUN.que, '¿Qué?'])];
}
/* lo que acaba de decir el alumno, en español */
const TRAD = l => { const e = l.o === 'name' ? S.n : l.o ? sinPar(CARTA[l.o].es) : ''; return { hola: 'Hola.', soy: `Soy ${e}.`, soyde: `Vengo de ${e}.`, eres: `Eres ${e}.`, eresde: `Vienes de ${e}.`, quien: '¿Quién eres?', nombre: '¿Cómo te llamas?', donde: '¿De dónde vienes?', quequieres: '¿Qué quieres?', quiero: `Quisiera ${e}.`, quieroP: `Quisiera ${e}, por favor.`, tuquieres: `¿Quieres ${e}?`, esuno: `Es ${e}.` }[l.f] || ''; };
/* las respuestas de las charlas, con su traducción debajo */
const DICE = {
  "Je m'appelle {N}.": 'Me llamo {N}.', 'Je suis {N}.': 'Soy {N}.', "Tu t'appelles comment ?": '¿Cómo te llamas?', 'Tu es qui ?': '¿Quién eres?', 'Non !': '¡No!', 'Oui.': 'Sí.', 'Je viens {C}.': 'Vengo de {P}.', 'Non, je ne viens pas de Paris.': 'No, no vengo de París.', 'Oui, je viens de Paris !': '¡Sí, vengo de París!', "C'est qui ?": '¿Quién es?', "Il vient d'où ?": '¿De dónde viene?',
  'Non, merci.': 'No, gracias.', "Oui, s'il te plaît.": 'Sí, por favor.', "Oui, s'il vous plaît.": 'Sí, por favor.', "Un café, s'il vous plaît.": 'Un café, por favor.', "Un croissant, s'il vous plaît.": 'Un croissant, por favor.', "Je voudrais la lune, s'il te plaît.": 'Quisiera la luna, por favor.', "Je voudrais un café, s'il te plaît.": 'Quisiera un café, por favor.', 'Non. Je suis {N}.': 'No. Soy {N}.', 'Oui, je suis un croissant.': 'Sí, soy un croissant.'
};
if (typeof module !== 'undefined') module.exports = { CURSO, NUMS, VAR, CARTA, FORMAS, PREG, ESCRIBE, AVISO, PAISES, GENTE, NOMB, COMUN, FR, VAC, TRAD, DICE, responde };
