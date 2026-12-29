"""Kana → fonemas de Kokoro. Los textos del curso de japonés van en kana y con espacios entre palabras: no hace falta diccionario.
La tabla sigue a misaki (Apache-2.0), que es con la que se entrenaron las voces."""
B = dict(zip('ぁあぃいぅうぇえぉおかがきぎくぐけげこごさざしじすずせぜそぞただちぢつづてでとどなにぬねのはばぱひびぴふぶぷへべぺほぼぽまみむめもやゆよらりるれろわゐゑをゔ',
  'a a i i ɯ ɯ e e o o ka ɡa kʲi ɡʲi kɯ ɡɯ ke ɡe ko ɡo sa ʣa ɕi ʥi sɨ zɨ se ʣe so ʣo ta da ʨi ʥi ʦɨ zɨ te de to do na ɲi nɯ ne no ha ba pa çi bʲi pʲi ɸɯ bɯ pɯ he be pe ho bo po ma mʲi mɯ me mo ja jɨ jo ra ɾʲi rɯ re ro βa i e o vɯ'.split()))
for k in 'らりるれろ': B[k] = B[k].replace('r', 'ɾ')
CI = dict(zip('きぎしじちぢにひびぴみり', 'kʲ ɡʲ ɕ ʥ ʨ ʥ ɲ ç bʲ pʲ mʲ ɾʲ'.split()))
SIG = {'。': '.', '、': ',', '？': '?', '！': '!', '…': '...', '「': '“', '」': '”', '・': ' ', ' ': ' ', '　': ' ', '?': '?', '!': '!', '.': '.', ',': ','}
# partículas: se escriben de una manera y suenan de otra
PART = {'は': 'βa', 'へ': 'e', 'を': 'o', 'では': 'deβa', 'には': 'ɲiβa', 'こんにちは': 'koɲɲiʨiβa', 'こんばんは': 'kombaɰ̃βa'}
def _pal(w):
    w = ''.join(chr(ord(c) - 96) if 'ァ' <= c <= 'ヶ' else c for c in w)
    pre = ''; pos = ''
    while w and w[-1] in SIG: pos = SIG[w[-1]] + pos; w = w[:-1]
    while w and w[0] in SIG: pre += SIG[w[0]]; w = w[1:]
    if w in PART: return pre + PART[w] + pos
    o, i = '', 0
    while i < len(w):
        c, n = w[i], w[i + 1] if i + 1 < len(w) else ''
        if n and n in 'ゃゅょ' and c in CI: o += CI[c] + {'ゃ': 'a', 'ゅ': 'ɨ', 'ょ': 'o'}[n]; i += 2; continue
        if c == 'ー': o += 'ː'
        elif c == 'っ': o += 'ʔ'
        elif c == 'ん': o += 'm' if n and n in 'ばびぶべぼぱぴぷぺぽまみむめも' else 'ŋ' if n and n in 'かきくけこがぎぐげご' else 'ɲ' if n and n in 'ちじにぢ' else 'n' if n and n in 'ただてでとどつなぬねのらりるれろざぜぞ' else 'ɴ'
        elif c == 'う' and o and o[-1] in 'oɨ': o += 'ː'
        elif c == 'い' and o and o[-1] == 'e': o += 'ː'
        elif c == 'お' and o and o[-1] == 'o': o += 'ː'
        else: o += B.get(c, SIG.get(c, ''))
        i += 1
    # «desu» y «masu» casi no dicen la u
    if o.endswith('desɨ'): o = o[:-1] + 'ᵊ'
    if o.endswith('masɨ'): o = o[:-1] + 'ᵊ'
    return pre + o + pos
def fonemas(t): return ' '.join(_pal(w) for w in t.replace('　', ' ').split())
if __name__ == '__main__':
    import sys; [print(x, '→', fonemas(x)) for x in sys.argv[1:]]
