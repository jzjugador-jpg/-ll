#!/usr/bin/env python3
"""Graba todas las frases de tools/lines.json con una voz neuronal (Kokoro, Apache-2.0) → voices/<clave>.mp3
Solo graba las que faltan. Uso:
  node tools/lines.mjs && python3 tools/voices.py <carpeta con kokoro-v1.0.onnx y voices-v1.0.bin>
Requiere: pip install kokoro-onnx soundfile, y ffmpeg.
"""
import json, os, re, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS = sys.argv[1] if len(sys.argv) > 1 else '.'
OUT = os.path.join(ROOT, 'voices'); os.makedirs(OUT, exist_ok=True)
# personaje → (voz, velocidad, filtro de ffmpeg)
PHONE = 'highpass=f=380,lowpass=f=3100,acompressor=threshold=-18dB:ratio=6,volume=1.6'
ROBOT = "afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=512:overlap=0.75,aecho=0.8:0.7:18:0.45,highpass=f=220,volume=2.2"
CAST = {
    'jules': ('af_heart', 0.96, ''),
    'ravi':  ('am_puck', 0.98, ''),
    'guard': ('am_onyx', 0.94, PHONE),
    'mia':   ('af_bella', 1.04, PHONE),
    'robot': ('am_echo', 0.9, ROBOT),
    'narr':  ('bm_george', 0.9, ''),
    'mod':   ('af_nova', 0.9, ''),
}
def clean(t):
    t = t.replace('{mod}', 'mod')
    t = re.sub(r'[\U0001F000-\U0001FAFF☀-➿️‍]', '', t)
    t = t.replace('“', '').replace('”', '').replace('—', ', ').replace('…', '... ')
    t = re.sub(r'\bR\.', 'R', t)                       # «R.» se lee «ar»
    t = re.sub(r'\b4400\b', 'four four, zero zero', t)
    t = re.sub(r'\b([A-Z]{2,})\b', lambda m: m.group(1) if m.group(1) in ('OK', 'CAM') else m.group(1).capitalize(), t)  # MAYÚSCULAS de énfasis: que no las deletree
    return re.sub(r'\s+', ' ', t).strip()
lines = json.load(open(os.path.join(ROOT, 'tools', 'lines.json')))
todo = [l for l in lines if not os.path.exists(os.path.join(OUT, l['k'] + '.mp3'))]
print(len(lines), 'frases;', len(todo), 'por grabar')
k = Kokoro(os.path.join(MODELS, 'kokoro-v1.0.onnx'), os.path.join(MODELS, 'voices-v1.0.bin')) if todo else None
for i, l in enumerate(todo):
    voice, speed, fx = CAST.get(l['who'], CAST['jules'])
    s, sr = k.create(clean(l['text']), voice=voice, speed=speed, lang='en-gb' if voice[0] == 'b' else 'en-us')
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as f: wav = f.name
    sf.write(wav, s, sr)
    af = ','.join(x for x in ['silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03', fx, 'loudnorm=I=-17:TP=-1.5:LRA=11', 'apad=pad_dur=0.06'] if x)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-af', af, '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '40k', os.path.join(OUT, l['k'] + '.mp3')], check=True)
    os.unlink(wav)
    if i % 25 == 0: print(i, l['who'], l['text'][:50])
# borra grabaciones de frases que ya no existen
keep = {l['k'] + '.mp3' for l in lines}
for f in os.listdir(OUT):
    if f.endswith('.mp3') and f not in keep: os.unlink(os.path.join(OUT, f))
print('total', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, 'KB')
