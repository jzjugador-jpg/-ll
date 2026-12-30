/* ── JAPONÉS ── tu nombre con sus letras (José → ホセ) y cada frase con las nuestras (ねこ → neko) */
const KANA = (() => {
  const B = {}, F = { '': 'アイウエオ', k: 'カキクケコ', s: 'サシスセソ', t: 'タチツテト', n: 'ナニヌネノ', h: 'ハヒフヘホ', m: 'マミムメモ', r: 'ラリルレロ', g: 'ガギグゲゴ', z: 'ザジズゼゾ', d: 'ダディドゥデド', b: 'バビブベボ', p: 'パピプペポ', y: 'ヤイユイェヨ', w: 'ワウィウウェウォ' };
  for (const c in F) { const L = c === 'd' ? ['ダ', 'ディ', 'ドゥ', 'デ', 'ド'] : c === 'y' ? ['ヤ', 'イ', 'ユ', 'イェ', 'ヨ'] : c === 'w' ? ['ワ', 'ウィ', 'ウ', 'ウェ', 'ウォ'] : [...F[c]]; 'aiueo'.split('').forEach((v, i) => B[c + v] = L[i]); }
  Object.assign(B, { ti: 'ティ', tu: 'トゥ', fa: 'ファ', fi: 'フィ', fu: 'フ', fe: 'フェ', fo: 'フォ', cha: 'チャ', chi: 'チ', chu: 'チュ', che: 'チェ', cho: 'チョ', nya: 'ニャ', nyi: 'ニ', nyu: 'ニュ', nye: 'ニェ', nyo: 'ニョ', kwa: 'クア' }); return B;
})();
const kana = n => {
  let s = n.toLowerCase().replace(/ñ/g, 'ny').normalize('NFD').replace(/[^a-z]/g, '').replace(/([aeiou])\1+/g, '$1').replace(/gü/g, 'gu').replace(/g(?=[ei])/g, 'h').replace(/gu(?=[ei])/g, 'g').replace(/j/g, 'h').replace(/^hh/, 'h').replace(/qu(?=[ei])/g, 'k').replace(/q/g, 'k').replace(/c(?=[ei])/g, 's').replace(/ch/g, 'C').replace(/c/g, 'k').replace(/C/g, 'ch').replace(/sh/g, 's').replace(/th/g, 't').replace(/ph/g, 'f').replace(/ll/g, 'y').replace(/([bdfgklmnprstvz])\1/g, '$1').replace(/v/g, 'b').replace(/l/g, 'r').replace(/x/g, 'kus').replace(/z/g, 's').replace(/y(?![aeiou])/g, 'i'), o = '';
  while (s) { const m = /^(ch|ny|kw|[bdfghkmnprstwy])?([aeiou])/.exec(s); if (m && KANA[m[0]]) { o += KANA[m[0]]; s = s.slice(m[0].length); } else { const c = s[0]; o += /^m(?=[bp])/.test(s) || c === 'n' ? 'ン' : c === 't' || c === 'd' ? { t: 'ト', d: 'ド' }[c] : s.startsWith('ch') ? 'チ' : c === 'h' ? '' : KANA[c + 'u'] || ''; s = s.slice(s.startsWith('ch') ? 2 : 1); } }
  return o || 'アナタ';
};
const romaji = (() => {
  const B = {}; 'か ka き ki く ku け ke こ ko が ga ぎ gi ぐ gu げ ge ご go さ sa し shi す su せ se そ so ざ za じ ji ず zu ぜ ze ぞ zo た ta ち chi つ tsu て te と to だ da で de ど do な na に ni ぬ nu ね ne の no は ha ひ hi ふ fu へ he ほ ho ば ba び bi ぶ bu べ be ぼ bo ぱ pa ぴ pi ぷ pu ぺ pe ぽ po ま ma み mi む mu め me も mo や ya ゆ yu よ yo ら ra り ri る ru れ re ろ ro わ wa を o ん n あ a い i う u え e お o'.split(' ').forEach((x, i, L) => { if (i % 2) B[L[i - 1]] = x; });
  const S1 = { 'ゃ': 'a', 'ゅ': 'u', 'ょ': 'o' }, V = { 'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'u', 'ぇ': 'e', 'ぉ': 'o' }, G = { '。': '.', '、': ',', '？': '?', '！': '!', '…': '…', '・': ' ' }, PA = { 'は': 'wa', 'へ': 'e', 'を': 'o', 'こんにちは': 'konnichiwa' };
  const pal = w => { w = [...w].map(c => c >= 'ァ' && c <= 'ヶ' ? String.fromCharCode(c.charCodeAt(0) - 96) : c).join(''); const m = /^(.*?)([。、？！…]*)$/.exec(w), fin = [...m[2]].map(c => G[c]).join(''); if (PA[m[1]]) return PA[m[1]] + fin; let o = '', dob = 0; const L = [...m[1]]; for (let i = 0; i < L.length; i++) { const c = L[i], n = L[i + 1]; let x; if (c === 'っ') { dob = 1; continue; } if (c === 'ー') { o += o.slice(-1); continue; } if (n && S1[n]) { x = B[c].slice(0, -1) + (/^(shi|chi|ji)$/.test(B[c]) ? '' : 'y') + S1[n]; i++; } else if (n && V[n]) { x = (c === 'う' ? 'w' : B[c].slice(0, -1)) + V[n]; i++; } else x = B[c] || G[c] || c; if (dob) { x = x[0] + x; dob = 0; } o += x; } return o + fin; };
  return t => t.split(' ').map(pal).join(' ');
})();
if (typeof module !== 'undefined') module.exports = { kana, romaji };
