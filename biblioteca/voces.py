"""Graba las voces de las clases con Supertonic 3 (voz neuronal, licencia OpenRAIL-M: hay que decir que la voz es
generada por ordenador) y las guarda en assets/voz/*.js.
  node voces_lineas.js lineas.json
  python voces.py graba lineas.json CARPETA_MODELOS CACHE [parte/partes]     # se puede lanzar en paralelo
  python voces.py empaqueta lineas.json CACHE
Necesita: pip install sherpa-onnx==1.12.40 soundfile numpy, ffmpeg, y en CARPETA_MODELOS las carpetas
sherpa-onnx-supertonic-3-tts-int8-2026-05-11 y sherpa-onnx-whisper-small (del proyecto k2-fsa/sherpa-onnx).
Whisper escucha cada frase grabada; si no la entiende, se repite y se queda la mejor."""
import sys, json, re, os, hashlib, subprocess, base64, unicodedata
from pathlib import Path
A = Path(__file__).resolve().parent
# personaje: (voz de Supertonic, tono en peque, tono en teen). 0 a 4 son voces de mujer y 5 a 9 de hombre; la 1 es la de Kuyo
REPARTO = {'curi': (1, 1.0, 1.0), 'voz': (0, 1.03, 1.0), 'leo': (5, 1.2, 1.06), 'nico': (7, 1.34, 1.15), 'ana': (3, 1.16, 1.05), 'sara': (4, 1.12, 1.04),
  # los Absurdones: la voz no pega con el bicho a propósito
  'a_pulpo': (5, 1.12, 1.12), 'a_croqueta': (1, 1.28, 1.28), 'a_patata': (9, .84, .84), 'a_huevo': (8, 1.0, 1.0), 'a_cactus': (3, 1.45, 1.45), 'a_pollo': (5, 1.42, 1.42), 'a_vaca': (4, .88, .88), 'a_platano': (7, 1.1, 1.1), 'a_caracol': (9, .95, .95), 'a_abuela': (2, .97, .97), 'a_vater': (7, .85, .85), 'a_pepino': (6, .92, .92),
  # protagonistas de las unidades y personajes de la historia
  'nam': (7, 1.24, 1.12), 'tos': (5, 1.12, 1.12), 'chi': (2, 1.24, 1.17), 'h_lalo': (8, 1.28, 1.2), 'lal': (8, 1.28, 1.2), 'cli': (2, 1.1, 1.06), 'fantasma': (9, 1.2, 1.2), 'mom': (6, 1.1, 1.08), 'moc': (4, 1.1, 1.05), 'tom': (7, 1.2, 1.14), 'lol': (3, 1.02, .96), 'pli': (6, 1.32, 1.26), 'abu': (2, .97, .97), 'h_momo': (6, 1.1, 1.08), 'm_pego': (9, 1.14, 1.14), 'm_uno': (5, .9, .9), 'm_seis': (1, 1.16, 1.16), 'm_piernas': (7, 1.24, 1.24), 'm_brazos': (6, .96, .96), 'm_bocas': (4, 1.2, 1.2), 'm_orejas': (0, 1.18, 1.14), 'm_narices': (8, .94, .94), 'a_caja': (6, 1.02, 1.02), 'h_tuki': (5, 1.16, 1.16), 'car': (9, .95, .95), 'tuk': (5, 1.16, 1.16), 'vat': (7, .85, .85), 'h_paco': (7, 1.0, 1.0), 'h_coco': (9, 1.08, 1.08), 'h_lola': (3, .94, .94), 'h_madame': (4, 1.08, 1.02), 'h_plim': (1, 1.22, 1.22), 'an_leon': (9, .9, .9), 'an_pez': (1, 1.34, 1.34), 'an_perro': (0,1.0,1.15), 'an_mono': (7, 1.3, 1.3), 'robot': (8, .9, .9), 'gato': (7, 1.2, 1.14), 'fiesta': (0, 1.03, 1.0), 'dragon': (6, 1.05, 1.05), 'vampiro': (6, .82, .82), 'eco': (0, 1.03, 1.0),
  # las visitas, la mochila y la nube
  'tin': (8, 1.04, 1.0), 'an_pajaro': (5, 1.4, 1.4), 'timbre': (9, .95, .95), 'f_mama': (1, 1.0, 1.0), 'f_hermano': (7, 1.3, 1.3), 'nub': (0, 1.24, 1.2), 'cro': (1, 1.24, 1.2), 'huv': (8, 1.04, 1.0), 'vla': (6, .87, .87), 'pow': (5, 1.36, 1.36), 'coc': (9, .97, .95), 'kar': (7, 1.12, 1.1), 'chp': (8, .92, .9), 'mad': (4, 1.08, 1.02), 'nev': (2, .84, .82), 'mue': (1, 1.3, 1.24), 'pat': (9, .92, .9), 'v_pie': (5, 1.3, 1.3), 'v_muela': (1, 1.34, 1.34), 'v_ojo': (3, 1.25, 1.25), 'v_cabeza': (7, 1.2, 1.2), 'v_barriga': (9, 1.04, 1.04), 'v_mochila': (4, .96, .96), 'v_nube': (0, 1.24, 1.24)}
RITMO = {'peque': .86, 'teen': .97, 'comun': .94}
ESPECIAL = {'ir': 'Tienes que ir.', 'reír': 'Hay que reír.', 'beber': 'Tienes que beber.', '___ hambre': '¿Tengo o estoy? Hambre.', 'Ana dice: «Estoy…»': 'Soy Ana. Hoy estoy...', 'A un dragón': 'Y a un dragón.', 'Una cabeza → me duele': 'Una cabeza: me duele.', 'Dos pies → me…': 'Dos pies: me...', 'la espalda → duele': 'La espalda: duele.', 'I am thirsty = ___ sed': '¿Cómo se dice? ... sed.', 'Tengo + cosa': 'Tengo... más una cosa.', 'Estoy + cómo': 'Estoy... más cómo.'}
# los nombres de las letras: «L, E, O» se lee «ele, e, o»
LETRA = dict(zip('ABCDEFGHIJKLMNÑOPQRSTUVWXYZ', 'a be ce de e efe ge hache i jota ca ele eme ene eñe o pe cu erre ese te u uve uve_doble equis i_griega zeta'.replace('_', '-').split())) | {'LL': 'elle'}
def letras(t):
    n = lambda m: LETRA[m[1]]
    if re.fullmatch(r'([A-ZÑÍ] ?)+', t): return ', '.join(LETRA.get(x, x.lower()) for x in t.replace(' ', ''))
    t = re.sub(r'(?<!\w)([A-ZÑ])(?= [oye] [A-ZÑ](?!\w))', n, t); t = re.sub(r'(?<!\w)([A-ZÑ])(?=[,.:;!?»…]|$)', n, t); t = re.sub(r'(?<!\w)(LL|[A-XZÑ])(?= de[ …])', n, t); t = re.sub(r'(?<!\w)([B-XZÑ])(?= con )', n, t);
    return re.sub(r'\b(la|La|una|con|Con|las) (LL|[A-ZÑ])(?!\w)', lambda m: m[1] + ' ' + LETRA[m[2]], t)
def limpia(t):
    t = letras(ESPECIAL.get(t, t)); t = t.replace('___', '...').replace('…', '...').replace(' · ', ', ').replace(' / ', ', ').replace('→', ':').replace(' + ', ' más ')
    t = re.sub(r'¡(Ay|Uf|Eh)[!…]* ', r'\1, ', t); t = re.sub(r'[«»—]', '', t).strip(); t = t[0].upper() + t[1:]
    return t if t[-1] in '.!?' else t + '.'
def nombre(m, q, t): return hashlib.md5(f'st3|{m}|{q}|{limpia(t)}|{REPARTO[q]}|{RITMO[m]}'.encode()).hexdigest()[:16]
norm = lambda t: re.sub(r'[^a-z0-9 ]', ' ', unicodedata.normalize('NFD', t.lower()).encode('ascii', 'ignore').decode()).split()
def dist(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p = d[:]; d[0] = i
        for j, y in enumerate(b, 1): d[j] = min(p[j] + 1, d[j - 1] + 1, p[j - 1] + (x != y))
    return d[-1]
def todas(o): return list({nombre(k.split('-')[-1], q, t): (k.split('-')[-1], q, t) for k, v in o.items() for t, q in v}.items())

def graba(o, mod, cache, parte):
    import sherpa_onnx as so, numpy as np, soundfile as sf
    D, W = f'{mod}/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/', f'{mod}/sherpa-onnx-whisper-small/small-'
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(**{k: D + k + '.int8.onnx' for k in ('duration_predictor', 'text_encoder', 'vector_estimator', 'vocoder')}, tts_json=D + 'tts.json', unicode_indexer=D + 'unicode_indexer.bin', voice_style=D + 'voice.bin'), num_threads=1)))
    rec = so.OfflineRecognizer.from_whisper(encoder=W + 'encoder.int8.onnx', decoder=W + 'decoder.int8.onnx', tokens=W + 'tokens.txt', language='es', num_threads=1)
    i, n = map(int, parte.split('/')); L = todas(o)[i::n]; os.makedirs(cache, exist_ok=True)
    def crea(m, q, t, r=1):
        g = so.GenerationConfig(); g.sid = REPARTO[q][0]; g.num_steps = 12; g.speed = RITMO[m] / REPARTO[q][1 if m == 'peque' else 2] * r; g.extra = {'lang': 'es'}
        a = tts.generate(limpia(t), g); return np.array(a.samples, dtype=np.float32), a.sample_rate
    def oye(x, sr): s = rec.create_stream(); s.accept_waveform(sr, x); rec.decode_stream(s); return s.result.text.strip()
    def guarda(h, m, q, t, e, oido, x, sr):
        f = Path(cache) / h; tono = REPARTO[q][1 if m == 'peque' else 2]; w = f.with_suffix('.wav'); sf.write(w, x, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(w), '-af', f'asetrate={int(sr * tono)},aresample=44100,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,highpass=f=70,loudnorm=I=-17:TP=-2:LRA=7,aresample=32000', '-ac', '1', '-b:a', '48k', str(f.with_suffix('.tmp.mp3'))], check=True)
        w.unlink(); f.with_suffix('.txt').write_text(json.dumps([round(e, 2), m, q, limpia(t), oido], ensure_ascii=False)); f.with_suffix('.tmp.mp3').rename(f.with_suffix('.mp3'))
    def sola(h, m, q, t):   # hasta cinco intentos, se queda la que mejor se entiende
        mejor = None; txt = ''.join(norm(limpia(t)))
        for k, r in enumerate((1, .94, 1, 1.05, .9)):
            x, sr = crea(m, q, t, r); oido = oye(x, sr); e = dist(txt, ''.join(norm(oido))) / max(1, len(txt))
            if mejor is None or e < mejor[0]: mejor = (e, oido, x, sr)
            if e == 0 or (k and mejor[0] <= .06): break   # una letra de diferencia ya es entenderse
        guarda(h, m, q, t, *mejor)
    def juntas(G):   # varias en una sola escucha: la que no se entienda bien, se repite sola
        from difflib import SequenceMatcher
        sr = G[0][2]; hueco = np.zeros(int(sr * .7), dtype=np.float32); R = [''.join(norm(limpia(i[1][2]))) for i in G]
        o = ''.join(norm(oye(np.concatenate([p for i in G for p in (i[3], hueco)]), sr))); ref = ''.join(R); E = [0] * len(ref + '.')
        for op, a, b, c, d in SequenceMatcher(None, ref, o, False).get_opcodes():
            if op != 'equal':
                for k in range(a, max(b, a + 1)): E[k] += max(1, (d - c) / max(1, b - a)) if op != 'insert' else d - c
        p = 0
        for (h, (m, q, t), _, x), r in zip(G, R):
            e = sum(E[p:p + len(r)]) / max(1, len(r)); p += len(r)
            guarda(h, m, q, t, e, '(en grupo)', x, sr) if r and e <= .06 else sola(h, m, q, t)
    G, seg = [], 0
    for c, (h, d) in enumerate(L):
        if (Path(cache) / h).with_suffix('.mp3').exists(): continue
        x, sr = crea(*d); s = len(x) / sr + .7
        if G and seg + s > 27: juntas(G); G, seg = [], 0
        G.append((h, d, sr, x)); seg += s
        if c % 25 == 0: print(c, len(L), flush=True)
    if G: juntas(G)
    print('fin', parte)
def ligera(f):
    # la web lleva Opus a 24k: suena igual y pesa la mitad que el mp3 de la caché
    g = f.with_suffix('.ogg')
    if not g.exists():
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-c:a', 'libopus', '-b:a', '24k', '-frame_duration', '60', '-map_metadata', '-1', '-f', 'ogg', str(g) + '~'], check=True); os.replace(str(g) + '~', g)
    return g.read_bytes()
def empaqueta(o, cache):
    (A / 'assets/voz').mkdir(exist_ok=True); T = 0
    for k, v in o.items():
        m = k.split('-')[-1]; d = {f'{q}|{t}': base64.b64encode(ligera(Path(cache) / (nombre(m, q, t) + '.mp3'))).decode() for t, q in v if (Path(cache) / (nombre(m, q, t) + '.mp3')).exists()}
        s = f'(window.VDATA=window.VDATA||{{}}).{m}={json.dumps(d, ensure_ascii=False)};'; (A / f'assets/voz/{k}.js').write_text(s, 'utf-8'); T += len(s); print(k, len(d), len(s) // 1024, 'KB')
    print('total', T // 1024, 'KB')
if __name__ == '__main__':
    o = json.load(open(sys.argv[2]))
    graba(o, sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else '0/1') if sys.argv[1] == 'graba' else empaqueta(o, sys.argv[3])
