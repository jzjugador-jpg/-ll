"""Graba las voces de las clases con Kokoro (voz neuronal, Apache-2.0) y las guarda en assets/voz/*.js.
  node voces_lineas.js lineas.json
  python voces.py graba lineas.json CARPETA_MODELOS CACHE [parte/partes]     # se puede lanzar en paralelo
  python voces.py empaqueta lineas.json CACHE
Necesita: pip install sherpa-onnx==1.12.40 soundfile numpy, ffmpeg, y en CARPETA_MODELOS las carpetas
kokoro-multi-lang-v1_0 y sherpa-onnx-whisper-small (del proyecto k2-fsa/sherpa-onnx). Whisper escucha cada
frase grabada; si no la entiende, se repite con otra velocidad y se queda la mejor."""
import sys, json, re, os, hashlib, subprocess, base64, unicodedata
from pathlib import Path
A = Path(__file__).resolve().parent
# personaje: (voz de Kokoro, tono en peque, tono en teen). 28 = ella, 29 = él, 30 = él, más grave
REPARTO = {'curi': (28, 1.16, 1.10), 'voz': (28, 1.0, 1.0), 'leo': (29, 1.24, 1.05), 'nico': (30, 1.36, 1.14), 'ana': (28, 1.24, 1.05), 'sara': (28, 1.09, .95),
  # los Absurdones: la voz no pega con el bicho a propósito
  'a_pulpo': (29, 1.3, 1.3), 'a_croqueta': (28, 1.42, 1.42), 'a_patata': (30, .74, .74), 'a_huevo': (30, .92, .92), 'a_cactus': (28, 1.5, 1.5), 'a_pollo': (29, 1.5, 1.5), 'a_vaca': (28, .8, .8), 'a_platano': (29, 1.12, 1.12), 'a_caracol': (30, .82, .82), 'a_abuela': (28, .9, .9), 'a_vater': (29, .82, .82), 'a_pepino': (30, .8, .8)}
RITMO = {'peque': .86, 'teen': .97, 'comun': .95}
ESPECIAL = {'ir': 'Tienes que ir.', 'reír': 'Hay que reír.', 'beber': 'Tienes que beber.', '___ hambre': '¿Tengo o estoy? Hambre.', 'Ana dice: «Estoy…»': 'Soy Ana. Hoy estoy...', 'A un dragón': 'Y a un dragón.', 'Una cabeza → me duele': 'Una cabeza: me duele.', 'Dos pies → me…': 'Dos pies: me...', 'la espalda → duele': 'La espalda: duele.', 'I am thirsty = ___ sed': '¿Cómo se dice? ... sed.', 'Tengo + cosa': 'Tengo... más una cosa.', 'Estoy + cómo': 'Estoy... más cómo.'}
def limpia(t):
    t = ESPECIAL.get(t, t); t = t.replace('___', '...').replace('…', '...').replace(' · ', ', ').replace(' / ', ', ').replace('→', ':')
    t = re.sub(r'¡(Ay|Uf|Eh)[!…]* ', r'\1, ', t); t = re.sub(r'[«»—]', '', t).strip(); t = t[0].upper() + t[1:]
    return t if t[-1] in '.!?' else t + '.'
def nombre(m, q, t): return hashlib.md5(f'{m}|{q}|{limpia(t)}|{REPARTO[q]}|{RITMO[m]}'.encode()).hexdigest()[:16]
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
    K, W = f'{mod}/kokoro-multi-lang-v1_0', f'{mod}/sherpa-onnx-whisper-small/small-'
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=K + '/model.onnx', voices=K + '/voices.bin', tokens=K + '/tokens.txt', data_dir=K + '/espeak-ng-data', dict_dir=K + '/dict', lexicon='', lang='es'), num_threads=1)))
    rec = so.OfflineRecognizer.from_whisper(encoder=W + 'encoder.int8.onnx', decoder=W + 'decoder.int8.onnx', tokens=W + 'tokens.txt', language='es', num_threads=1)
    i, n = map(int, parte.split('/')); L = todas(o)[i::n]; os.makedirs(cache, exist_ok=True)
    for c, (h, (m, q, t)) in enumerate(L):
        f = Path(cache) / h
        if f.with_suffix('.mp3').exists(): continue
        voz, tono = REPARTO[q][0], REPARTO[q][1 if m == 'peque' else 2]; mejor = None; txt = limpia(t)
        # el punto final mete un siseo que suena a plural («la barrigas»): cada oración va sin él y con su pausa
        P = [p for p in re.split(r'(?<=[.!?:])\s+(?=[¡¿A-ZÁÉÍÓÚÑ])', txt) if re.search(r'\w', p)]
        for fin, r in (('', 1), ('', .92), ('!', 1), (',', 1.06), ('', 1.12)):
            X = []
            for p in P:
                p = p.rstrip('.:') if p[-1] in '.:' else p; p = p if p[-1] in '!?' and fin == '' and r == 1 else (p if p[-1] == '?' else p.rstrip('!') + fin)
                a = tts.generate(p, sid=voz, speed=RITMO[m] / tono * r); x = np.array(a.samples, dtype=np.float32); v = np.where(np.abs(x) > .012)[0]; X += [x[max(0, v[0] - 700):v[-1] + 1500], np.zeros(int(.2 * a.sample_rate), np.float32)]
            x = np.concatenate(X); s = rec.create_stream(); s.accept_waveform(a.sample_rate, x); rec.decode_stream(s)
            oido = s.result.text.strip(); e = dist(''.join(norm(txt)), ''.join(norm(oido))) / max(1, len(''.join(norm(txt))))
            if mejor is None or e < mejor[0]: mejor = (e, oido, x, a.sample_rate)
            if e == 0: break
        w = f.with_suffix('.wav'); sf.write(w, mejor[2], mejor[3]); sr = mejor[3]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(w), '-af', f'asetrate={int(sr * tono)},aresample=24000,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,highpass=f=70,loudnorm=I=-17:TP=-2:LRA=7,aresample=24000', '-ac', '1', '-b:a', '32k', str(f.with_suffix('.tmp.mp3'))], check=True)
        w.unlink(); f.with_suffix('.txt').write_text(json.dumps([round(mejor[0], 2), m, q, txt, mejor[1]], ensure_ascii=False)); f.with_suffix('.tmp.mp3').rename(f.with_suffix('.mp3'))
        if c % 25 == 0: print(c, len(L), flush=True)
    print('fin', parte)
def empaqueta(o, cache):
    (A / 'assets/voz').mkdir(exist_ok=True); T = 0
    for k, v in o.items():
        m = k.split('-')[-1]; d = {f'{q}|{t}': base64.b64encode((Path(cache) / (nombre(m, q, t) + '.mp3')).read_bytes()).decode() for t, q in v}
        s = f'(window.VDATA=window.VDATA||{{}}).{m}={json.dumps(d, ensure_ascii=False)};'; (A / f'assets/voz/{k}.js').write_text(s, 'utf-8'); T += len(s); print(k, len(d), len(s) // 1024, 'KB')
    print('total', T // 1024, 'KB')
if __name__ == '__main__':
    o = json.load(open(sys.argv[2]))
    graba(o, sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else '0/1') if sys.argv[1] == 'graba' else empaqueta(o, sys.argv[3])
