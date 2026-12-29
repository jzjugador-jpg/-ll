"""Graba las frases con Kokoro (Apache-2.0) → ../cursos/<curso>/voz/<clave>.mp3. Solo graba las que faltan y borra las que sobran.
  node lineas.js es > lineas.json && python3 voces.py lineas.json CARPETA_KOKORO parte/partes en|es|fr|ja [rehace]
Necesita: pip install kokoro-onnx soundfile, ffmpeg y kokoro-v1.0.onnx + voices-v1.0.bin."""
import json, os, re, subprocess, sys
from pathlib import Path
from kana import fonemas
CUR = sys.argv[4] if len(sys.argv) > 4 else 'en'; ES = CUR == 'es'; OUT = Path(__file__).resolve().parent.parent / f'cursos/{CUR}/voz'; OUT.mkdir(exist_ok=True)
TEL = 'highpass=f=380,lowpass=f=3300,acompressor=threshold=-18dB:ratio=6,volume=1.5'
# personaje: (voz, velocidad, tono, filtro). Todo un poco lento: el alumno empieza de cero
REPARTO = {'yo': ('af_heart', .84, 1, ''), 'dot': ('af_bella', .86, 1, ''), 'walt': ('am_fenrir', .84, 1, ''), 'june': ('af_nicole', .92, 1, ''), 'earl': ('am_onyx', .86, 1, ''),
  'horse': ('am_michael', .8, .96, ''), 'moon': ('bm_george', .82, .97, ''), 'sandwich': ('am_puck', .86, 1.04, ''), 'cactus': ('am_echo', .84, 1, ''), 'pigeon': ('am_liam', .9, 1.14, ''), 'breakfast': ('bm_fable', .86, 1.06, ''),
  'vera': ('bf_isabella', .84, .97, ''), 'otis': ('am_onyx', .8, .9, ''), 'kevin': ('am_puck', .84, 1.08, 'aecho=.8:.5:55:.22'),
  'phone': ('am_eric', .86, 1, TEL), 'fish': ('bm_lewis', .84, 1.05, ''), 'mug': ('am_adam', .84, .92, ''), 'egg': ('af_sky', .86, 1.08, ''), 'hat': ('am_santa', .86, 1, ''), 'banana': ('af_jessica', .86, 1.08, TEL), 'lamp': ('bf_emma', .84, 1, '')}
# el de Venezuela: voces de habla hispana, italiana y brasileña de Kokoro, todas leyendo fonemas de español de América (es-419)
REPARTO_ES = {'yo': ('ef_dora', .84, 1, ''), 'chela': ('if_sara', .86, .95, ''), 'wilmer': ('em_alex', .86, 1, ''), 'aurora': ('ef_dora', .8, .9, ''), 'nelson': ('pm_alex', .86, 1.06, ''), 'avila': ('em_santa', .78, .82, 'aecho=.8:.5:70:.18'),
  'marisol': ('pf_dora', .85, 1.02, ''), 'tito': ('em_santa', .85, .95, ''), 'pancho': ('im_nicola', .85, .93, ''), 'mar': ('em_alex', .78, .84, 'aecho=.8:.6:90:.25'), 'chiguire': ('pm_santa', .8, .93, ''), 'arepa': ('ef_dora', .88, 1.1, ''), 'guacamaya': ('if_sara', .92, 1.16, ''),
  'mango': ('im_nicola', .88, 1.14, ''), 'greca': ('pf_dora', .88, 1.14, ''), 'cactus': ('em_alex', .84, .92, ''), 'phone': ('em_alex', .86, 1, TEL), 'fish': ('pm_alex', .84, .95, ''), 'coco': ('im_nicola', .86, .86, ''), 'banana': ('ef_dora', .86, 1.08, TEL), 'maraca': ('if_sara', .9, 1.2, ''), 'cuatro': ('pm_santa', .86, 1.08, ''), 'egg': ('ef_dora', .88, 1.18, ''), 'hat': ('em_santa', .86, 1, '')}
# el de París: Kokoro solo tiene una voz francesa. Las demás son mezclas de esa con otra: conservan su acento y cambian de persona
REPARTO_FR = {'beret': ('ff_siwis+em_alex:.65', .84, .98, ''), 'croissant': ('ff_siwis', .9, 1.14, ''), 'yo': ('ff_siwis', .84, 1, ''), 'colette': ('ff_siwis', .84, .95, ''), 'marcel': ('ff_siwis+pm_santa:.65', .86, .94, ''), 'escargot': ('ff_siwis+em_alex:.65', .74, .78, ''), 'gargola': ('ff_siwis+af_nicole:.75', .82, .86, 'aecho=.8:.5:60:.2'), 'lune': ('ff_siwis+if_sara:.6', .78, .96, 'aecho=.8:.6:90:.25'),
  'fromage': ('ff_siwis+pm_santa:.65', .82, .82, ''), 'caniche': ('ff_siwis', .92, 1.2, ''), 'baguette': ('ff_siwis+em_alex:.65', .88, 1.04, ''), 'macaron': ('ff_siwis+if_sara:.6', .9, 1.22, ''), 'pigeon': ('ff_siwis+em_alex:.65', .9, 1.14, ''), 'cactus': ('ff_siwis+pm_santa:.65', .84, .88, ''),
  'phone': ('ff_siwis+em_alex:.65', .86, .92, TEL), 'fish': ('ff_siwis+pm_santa:.65', .84, .98, ''), 'egg': ('ff_siwis', .88, 1.18, ''), 'banana': ('ff_siwis', .86, 1.08, TEL), 'lamp': ('ff_siwis+af_nicole:.75', .84, 1, ''), 'mug': ('ff_siwis+em_alex:.65', .84, .86, ''), 'hat': ('ff_siwis+af_nicole:.75', .84, .92, '')}
# el de la estación: cinco voces japonesas, con el tono movido. Leen los fonemas que saca kana.py
REPARTO_JA = {'jefe': ('jm_kumo', .78, .9, ''), 'dango': ('jf_nezumi', .92, 1.24, ''), 'yo': ('jf_alpha', .84, 1, ''), 'haruko': ('jf_nezumi', .84, 1.03, 'aecho=.8:.4:22:.18'), 'tanuki': ('jm_kumo', .88, 1.06, ''), 'kiku': ('jf_tebukuro', .78, .88, ''), 'rana': ('jm_kumo', .8, .82, ''),
  'neko': ('jf_gongitsune', .88, 1.12, ''), 'onigiri': ('jf_nezumi', .9, 1.18, ''), 'daruma': ('jm_kumo', .82, .9, ''), 'kasa': ('jf_tebukuro', .86, 1.1, ''), 'tako': ('jm_kumo', .9, 1.18, ''), 'cactus': ('jm_kumo', .84, .94, ''),
  'phone': ('jf_gongitsune', .86, 1, TEL), 'fish': ('jm_kumo', .84, 1.02, ''), 'egg': ('jf_alpha', .88, 1.18, ''), 'banana': ('jf_alpha', .86, 1.06, TEL), 'lamp': ('jf_tebukuro', .84, 1, ''), 'mug': ('jm_kumo', .84, .88, ''), 'hat': ('jf_gongitsune', .86, .94, '')}
REPARTO = {'en': REPARTO, 'es': REPARTO_ES, 'fr': REPARTO_FR, 'ja': REPARTO_JA}[CUR]
IDIOMA = {'es': 'es-419', 'fr': 'fr-fr', 'ja': 'ja'}
# lo que la voz no sabe leer escrito, se le da en fonemas
FONEMAS = {'Brrr!': 'bɹˈɜːːːɹ, bɹˈɜːːːɹ!', 'do': 'dˈuː.', 'Who': 'hˈuː?', 'Tick.': 'tˈɪk.', 'Tock!': 'tˈɑːk!', 'Please. Good.': 'plˈiːz. ɡˈʊd.'}
def limpia(t):
    t = t.replace('…', '...').replace('?!', '?').replace('June, 1987', 'June, nineteen eighty-seven').replace('3:07', 'three oh seven').replace('3:06', 'three oh six').replace('2:15', 'two fifteen').replace('Mr.', 'Mister')
    return t if t[-1] in '.!?' else t + '.'
if __name__ == '__main__':
    L = json.load(open(sys.argv[1])); i, n = map(int, (sys.argv[3] if len(sys.argv) > 3 else '0/1').split('/'))
    if i == 0:
        bien = {l['k'] + '.mp3' for l in L}; [f.unlink() for f in OUT.glob('*.mp3') if f.name not in bien]        # solo las que grabó este mismo programa y ya no se usan
    todo = [l for l in L if 'rehace' in sys.argv or not (OUT / (l['k'] + '.mp3')).exists()][i::n]                       # rehace: vuelve a grabarlas todas
    import onnxruntime as rt, soundfile as sf; from kokoro_onnx import Kokoro
    so = rt.SessionOptions(); so.intra_op_num_threads = 1; m = Path(sys.argv[2]); K = Kokoro.from_session(rt.InferenceSession(str(m / 'kokoro-v1.0.onnx'), so, providers=['CPUExecutionProvider']), str(m / 'voices-v1.0.bin'))
    def timbre(v):
        m_ = re.match(r'(\w+)\+(\w+):([\d.]+)', v); return v if not m_ else K.get_voice_style(m_[1]) * float(m_[3]) + K.get_voice_style(m_[2]) * (1 - float(m_[3]))
    for l in todo:
        v, vel, tono, fil = REPARTO[l['q']]; fo = fonemas(l['t']) if CUR == 'ja' else FONEMAS.get(l['t']) if CUR == 'en' else None; s, sr = K.create(fo or limpia(l['t']), voice=timbre(v), speed=vel / tono * (.85 if fo and CUR == 'en' else 1), lang=IDIOMA.get(CUR) or ('en-gb' if v[0] == 'b' else 'en-us'), is_phonemes=bool(fo)); f = OUT / (l['k'] + '.mp3'); w = f.with_suffix(f'.{i}.wav'); sf.write(w, s, sr)
        af = ','.join(x for x in [f'asetrate={int(sr * tono)},aresample=24000' if tono != 1 else '', 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.09,afade=t=in:d=0.03,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.12,areverse', fil, 'loudnorm=I=-17:TP=-1.5:LRA=9,aresample=24000'] if x)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(w), '-af', af, '-ac', '1', '-b:a', '48k', str(f.with_suffix('.tmp.mp3'))], check=True); w.unlink(); f.with_suffix('.tmp.mp3').rename(f)
    print('fin', i, len(todo))
