"""Graba las frases con Kokoro (Apache-2.0). Solo graba las que faltan; la parte 0 borra las que ya no se usan.
  node revisa.mjs lineas lineas.json && python3 voces.py lineas.json CARPETA_KOKORO parte/partes [nombres]
Con «nombres» graba también las frases que dicen tu nombre, una por cada nombre de voz/nombres.js.
Necesita: pip install kokoro-onnx soundfile, ffmpeg y kokoro-v1.0.onnx + voices-v1.0.bin."""
import json, re, subprocess, sys, unicodedata
from pathlib import Path
from kana import fonemas
R = Path(__file__).resolve().parent.parent
TEL = 'highpass=f=380,lowpass=f=3300,acompressor=threshold=-18dB:ratio=6,volume=1.5'
# personaje: (voz, velocidad, tono, filtro). Todo un poco lento: el alumno empieza de cero
REPARTO = {'yo': ('af_heart', .84, 1, ''), 'dot': ('af_bella', .86, 1, ''), 'walt': ('am_fenrir', .84, 1, ''), 'june': ('af_nicole', .92, 1, ''), 'earl': ('am_onyx', .86, 1, ''),
  'horse': ('am_michael', .8, .96, ''), 'moon': ('bm_george', .82, .97, ''), 'sandwich': ('am_puck', .86, 1.04, ''), 'cactus': ('am_echo', .84, 1, ''), 'pigeon': ('am_liam', .9, 1.14, ''), 'breakfast': ('bm_fable', .86, 1.06, ''),
  'vera': ('bf_isabella', .84, .97, ''), 'otis': ('am_onyx', .8, .9, ''), 'kevin': ('am_puck', .84, 1.08, 'aecho=.8:.5:55:.22'),
  'phone': ('am_eric', .86, 1, TEL), 'fish': ('bm_lewis', .84, 1.05, ''), 'mug': ('am_adam', .84, .92, ''), 'egg': ('af_sky', .86, 1.08, ''), 'hat': ('am_santa', .86, 1, ''), 'banana': ('af_jessica', .86, 1.08, TEL), 'lamp': ('bf_emma', .84, 1, '')}
# el de Venezuela: voces de habla hispana, italiana y brasileña de Kokoro, todas leyendo fonemas de español de América (es-419)
REPARTO_ES = {'yo': ('ef_dora', .84, 1, ''), 'chela': ('if_sara', .86, .95, ''), 'wilmer': ('em_alex', .86, 1, ''), 'aurora': ('ef_dora', .8, .9, ''), 'nelson': ('pm_alex', .86, 1.06, ''), 'avila': ('em_santa', .78, .82, 'aecho=.8:.5:70:.18'),
  'marisol': ('pf_dora', .85, 1.02, ''), 'tito': ('em_santa', .85, .95, ''), 'pancho': ('im_nicola', .85, .93, ''), 'mar': ('em_alex', .78, .84, 'aecho=.8:.6:90:.25'), 'chiguire': ('pm_santa', .8, .93, ''), 'arepa': ('ef_dora', .88, 1.1, ''), 'guacamaya': ('if_sara', .92, 1.16, ''),
  'mango': ('im_nicola', .88, 1.14, ''), 'greca': ('pf_dora', .88, 1.14, ''), 'cactus': ('em_alex', .84, .92, ''), 'phone': ('em_alex', .86, 1, TEL), 'fish': ('pm_alex', .84, .95, ''), 'burro': ('em_alex', .82, .88, ''), 'coco': ('im_nicola', .86, .86, ''), 'banana': ('ef_dora', .86, 1.08, TEL), 'maraca': ('if_sara', .9, 1.2, ''), 'cuatro': ('pm_santa', .86, 1.08, ''), 'egg': ('ef_dora', .88, 1.18, ''), 'hat': ('em_santa', .86, 1, '')}
# el de París: Kokoro solo tiene una voz francesa. Las demás son mezclas de esa con otra: conservan su acento y cambian de persona
REPARTO_FR = {'beret': ('ff_siwis+em_alex:.65', .84, .98, ''), 'croissant': ('ff_siwis', .9, 1.14, ''), 'yo': ('ff_siwis', .84, 1, ''), 'colette': ('ff_siwis', .84, .95, ''), 'marcel': ('ff_siwis+pm_santa:.65', .86, .94, ''), 'escargot': ('ff_siwis+em_alex:.65', .74, .78, ''), 'gargola': ('ff_siwis+af_nicole:.75', .82, .86, 'aecho=.8:.5:60:.2'), 'lune': ('ff_siwis+if_sara:.6', .78, .96, 'aecho=.8:.6:90:.25'),
  'fromage': ('ff_siwis+pm_santa:.65', .82, .82, ''), 'caniche': ('ff_siwis', .92, 1.2, ''), 'baguette': ('ff_siwis+em_alex:.65', .88, 1.04, ''), 'macaron': ('ff_siwis+if_sara:.6', .9, 1.22, ''), 'pigeon': ('ff_siwis+em_alex:.65', .9, 1.14, ''), 'cactus': ('ff_siwis+pm_santa:.65', .84, .88, ''),
  'phone': ('ff_siwis+em_alex:.65', .86, .92, TEL), 'fish': ('ff_siwis+pm_santa:.65', .84, .98, ''), 'egg': ('ff_siwis', .88, 1.18, ''), 'banana': ('ff_siwis', .86, 1.08, TEL), 'lamp': ('ff_siwis+af_nicole:.75', .84, 1, ''), 'mug': ('ff_siwis+em_alex:.65', .84, .86, ''), 'hat': ('ff_siwis+af_nicole:.75', .84, .92, '')}
# el de la estación: cinco voces japonesas, con el tono movido. Leen los fonemas que saca kana.py
REPARTO_JA = {'jefe': ('jm_kumo', .78, .9, ''), 'dango': ('jf_nezumi', .92, 1.24, ''), 'yo': ('jf_alpha', .84, 1, ''), 'haruko': ('jf_nezumi', .84, 1.03, 'aecho=.8:.4:22:.18'), 'tanuki': ('jm_kumo', .88, 1.06, ''), 'kiku': ('jf_tebukuro', .78, .88, ''), 'rana': ('jm_kumo', .8, .82, ''),
  'neko': ('jf_gongitsune', .88, 1.12, ''), 'onigiri': ('jf_nezumi', .9, 1.18, ''), 'daruma': ('jm_kumo', .82, .9, ''), 'kasa': ('jf_tebukuro', .86, 1.1, ''), 'tako': ('jm_kumo', .9, 1.18, ''), 'cactus': ('jm_kumo', .84, .94, ''),
  'phone': ('jf_gongitsune', .86, 1, TEL), 'fish': ('jm_kumo', .84, 1.02, ''), 'egg': ('jf_alpha', .88, 1.18, ''), 'banana': ('jf_alpha', .86, 1.06, TEL), 'lamp': ('jf_tebukuro', .84, 1, ''), 'mug': ('jm_kumo', .84, .88, ''), 'hat': ('jf_gongitsune', .86, .94, '')}
REPARTO = {'en': REPARTO, 'es': REPARTO_ES, 'fr': REPARTO_FR, 'ja': REPARTO_JA}
REPARTO['en'].update(pres=('am_puck', .9, 1, ''), gary=REPARTO['en']['horse'])
REPARTO['fr'].update(lu=REPARTO['fr']['lune'])
# quien te acompaña habla tu idioma; lo que va entre [ ] lo dice en el que aprendes, con la misma voz
# quien te acompaña: (curso, idioma en que explica)
GUIAS = {('en', 'es'): ('em_alex', .92, .95, ''), ('en', 'en'): ('am_onyx', .86, 1, ''), ('es', 'en'): ('am_puck', .83, 1, ''), ('es', 'es'): ('im_nicola', .88, 1.14, ''), ('fr', 'es'): ('pf_dora', .92, 1.05, ''), ('fr', 'en'): ('af_bella', .86, 1.04, ''), ('ja', 'es'): ('ef_dora', .92, 1.13, ''), ('ja', 'en'): ('af_sky', .86, 1.13, '')}
NARRA = {'es': ('em_santa', .9, 1, ''), 'en': ('bm_fable', .9, 1, '')}
IDIOMA = {'en': 'en-us', 'es': 'es-419', 'fr': 'fr-fr'}
FONEMAS = {'Brrr!': 'bɹˈɜːːːɹ, bɹˈɜːːːɹ!'}
def clave(q, t):
    h, k = 2166136261, 5381
    for c in q + '|' + t: h = (h ^ ord(c)) * 16777619 & 0xffffffff; k = (k * 33 & 0xffffffff) ^ ord(c)
    f = lambda n: (f(n // 36) if n > 35 else '') + '0123456789abcdefghijklmnopqrstuvwxyz'[n % 36]; return f(h) + f(k)
limpia_ = lambda t: t.replace('…', '...').replace('’', "'").replace('?!', '?')
def nombres(): return re.search(r"Set\('([^']+)", (R / 'voz/nombres.js').read_text())[1].split()
BONITOS = {'jose': 'José', 'maria': 'María', 'andres': 'Andrés', 'angel': 'Ángel', 'angelica': 'Angélica', 'barbara': 'Bárbara', 'cesar': 'César', 'jesus': 'Jesús', 'ivan': 'Iván', 'ines': 'Inés', 'julian': 'Julián', 'martin': 'Martín', 'monica': 'Mónica', 'oscar': 'Óscar', 'ramon': 'Ramón', 'ruben': 'Rubén', 'sebastian': 'Sebastián', 'sofia': 'Sofía', 'tomas': 'Tomás', 'victor': 'Víctor', 'veronica': 'Verónica', 'adrian': 'Adrián', 'hector': 'Héctor', 'raul': 'Raúl', 'rocio': 'Rocío', 'lucia': 'Lucía', 'nestor': 'Néstor', 'simon': 'Simón', 'joaquin': 'Joaquín', 'nicolas': 'Nicolás', 'fabian': 'Fabián', 'german': 'Germán', 'hernan': 'Hernán', 'agustin': 'Agustín', 'matias': 'Matías', 'moises': 'Moisés', 'valentin': 'Valentín', 'begona': 'Begoña', 'inaki': 'Iñaki'}
if __name__ == '__main__':
    L = json.load(open(sys.argv[1])); i, n = map(int, sys.argv[3].split('/')); T = []
    for l in L:
        k = clave(l['q'], l['t'])
        if '{N}' not in l['t']: T.append((R / l['dir'] / f'{k}.mp3', l, None))
        elif 'nombres' in sys.argv: T += [(R / l['dir'] / f'{k}_{x}.mp3', l, x) for x in nombres()]
    if i == 0 and 'nombres' in sys.argv: bien = {f for f, *_ in T}; [f.unlink() for d in {l['dir'] for l in L} for f in (R / d).glob('*.mp3') if f not in bien]
    for l in L: (R / l['dir']).mkdir(exist_ok=True)
    T = [t for t in T if not t[0].exists()][i::n]
    import onnxruntime as rt, soundfile as sf, numpy as np; from kokoro_onnx import Kokoro
    so = rt.SessionOptions(); so.intra_op_num_threads = 1; m = Path(sys.argv[2]); K = Kokoro.from_session(rt.InferenceSession(str(m / 'kokoro-v1.0.onnx'), so, providers=['CPUExecutionProvider']), str(m / 'voices-v1.0.bin'))
    KANA = json.load(open(m / 'kana_nombres.json')) if (m / 'kana_nombres.json').exists() else {}
    def timbre(v):
        m_ = re.match(r'(\w+)\+(\w+):([\d.]+)', v); return v if not m_ else K.get_voice_style(m_[1]) * float(m_[3]) + K.get_voice_style(m_[2]) * (1 - float(m_[3]))
    def suena(t, le, v=''):                                    # letras → sonidos; un nombre español suena a español aunque la frase sea en otro idioma
        if le == 'ja': return fonemas(t)
        return K.tokenizer.phonemize(limpia_(t), 'en-gb' if le == 'en' and v[0] == 'b' else IDIOMA[le])
    for f, l, nom in T:
        c, q, t, le = l['cur'], l['q'], l['t'], l['leng']; guia = l.get('g') or q == 'narra'
        v, vel, tono, fil = NARRA[le] if q == 'narra' else GUIAS[c, le] if guia else REPARTO[le if c == 'ini' else c][q]
        if nom and le == 'ja': t = t.replace('{N}', KANA[nom]); nom = None
        if nom: fo = ' '.join(filter(None, (suena(x, le, v) if x.strip(" .!¡") else x.strip(' ¡') for x in t.split('{N}')[:1]))) + ' ' + suena(BONITOS.get(nom, nom.capitalize()), 'es') + t.split('{N}')[1][-1]
        elif '[' in t: fo = ' '.join(suena(x, c if h % 2 else le, v) for h, x in enumerate(re.split(r'[\[\]]', t)) if x.strip()); fo = re.sub(r' ([.,!?:;…])', r'\1', fo)
        else: fo = FONEMAS.get(t) or suena(t, le, v)
        if fo[-1] not in '.!?': fo += '.'
        s, sr = K.create(fo, voice=timbre(v), speed=vel / tono, is_phonemes=True); w = f.with_suffix(f'.{i}.wav'); sf.write(w, s, sr)
        af = ','.join(x for x in [f'asetrate={int(sr * tono)},aresample=24000' if tono != 1 else '', 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.09,afade=t=in:d=0.03,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.12,areverse', fil, 'loudnorm=I=-17:TP=-1.5:LRA=9,aresample=24000'] if x)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(w), '-af', af, '-ac', '1', '-b:a', '48k', str(f.with_suffix('.tmp.mp3'))], check=True); w.unlink(); f.with_suffix('.tmp.mp3').rename(f)
    print('fin', i, len(T))
