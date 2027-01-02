"""Graba las voces de Matemáticas. Uso: python3 mate_voces.py CARPETA_KOKORO [parte/partes] [mate|historia]. Solo graba lo que falta; la parte 0 borra lo que ya no se usa.
Ojo: varios números están elegidos entre varias tomas porque sueltos se entendían mal. Si los regrabas, escúchalos."""
import json, subprocess, sys; from pathlib import Path; from voces import clave, limpia_
A = Path(__file__).resolve().parent.parent; M = sys.argv[3] if len(sys.argv) > 3 else 'mate'; R = A / M; i, n = map(int, (sys.argv[2] if len(sys.argv) > 2 else '0/1').split('/'))
REPARTO = {'abuela': ('if_sara', .84, .94, ''), 'yuli': ('ef_dora', .9, 1.12, ''), 'buche': ('em_santa', .92, 1.03, ''), 'iguana': ('em_alex', .84, 1.08, ''), 'tortuga': ('ef_dora', .8, .93, ''), 'cangreja': ('if_sara', .9, 1.14, ''), 'guaca': ('ef_dora', .92, 1.28, ''), 'pereza': ('em_santa', .8, .9, ''),
  'marino': ('im_nicola', .95, 1.06, ''), 'paria': ('if_sara', .95, 1.18, ''), 'guaica': ('em_santa', .9, .88, ''), 'rosa': ('if_sara', .92, 1.0, ''), 'arriero': ('em_alex', .95, .95, ''), 'josefa': ('ef_dora', .95, .97, ''), 'emparan': ('im_nicola', .9, .88, ''), 'bolivar': ('em_alex', .95, 1.02, ''), 'gente': ('', 1, 1, '')}
CORO = [('if_sara', 1), ('em_santa', 1.05), ('im_nicola', .95), ('ef_dora', 1.1), ('em_alex', 1)]
L = json.loads(subprocess.run(['node', str(A / 'mate/frases.js'), 'lista', *([str(R)] if M != 'mate' else [])], capture_output=True, text=True, check=True).stdout); T = [(R / 'voz' / (clave(q, t) + '.mp3'), q, t) for q, t in L]
if i == 0: bien = {f for f, *_ in T}; [f.unlink() for f in (R / 'voz').glob('*.mp3') if f not in bien]
T = [t for t in T if not t[0].exists()][i::n]
import numpy as np, onnxruntime as rt, soundfile as sf; from kokoro_onnx import Kokoro
so = rt.SessionOptions(); so.intra_op_num_threads = 1; m = Path(sys.argv[1]); K = Kokoro.from_session(rt.InferenceSession(str(m / 'kokoro-v1.0.onnx'), so, providers=['CPUExecutionProvider']), str(m / 'voices-v1.0.bin'))
for f, q, t in T:
    v, vel, tono, _ = REPARTO[q]; vel *= .88 if M == 'historia' else 1;  # en Historia hay nombres nuevos: más despacio
    fo = K.tokenizer.phonemize(limpia_(t), 'es-419'); fo += '' if fo[-1] in '.!?' else '.'
    if q == 'gente':  # mucha gente a la vez
        P = [K.create(fo, voice=c, speed=x, is_phonemes=True) for c, x in CORO]; sr = P[0][1]; s = np.zeros(max(len(p[0]) for p in P) + 2400); [s.__setitem__(slice(j * 480, j * 480 + len(p[0])), s[j * 480:j * 480 + len(p[0])] + p[0] / len(P)) for j, p in enumerate(P)]
    else: s, sr = K.create(fo, voice=v, speed=vel / tono, is_phonemes=True)
    w = f.with_suffix(f'.{i}.wav'); sf.write(w, s, sr)
    af = ','.join(x for x in [f'asetrate={int(sr * tono)},aresample=24000' if tono != 1 else '', 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,afade=t=in:d=0.02,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.1,areverse', 'loudnorm=I=-17:TP=-1.5:LRA=9,aresample=24000'] if x)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(w), '-af', af, '-ac', '1', '-b:a', '48k', str(f.with_suffix('.tmp.mp3'))], check=True); w.unlink(); f.with_suffix('.tmp.mp3').rename(f)
print('fin', i, len(T))
