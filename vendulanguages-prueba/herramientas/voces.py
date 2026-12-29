"""Voces de la prueba, con Kokoro (Apache-2.0). Uso: python3 voces.py CARPETA_KOKORO parte/partes
Cada línea: nombre → (personaje, trozos). Un trozo «en:…» se lee en inglés aunque la frase sea en español. Los nombres de la gente se graban con la frase entera."""
import re, subprocess, sys, unicodedata; from pathlib import Path
V = Path(__file__).resolve().parent.parent / 'voz'; ECO = ''
R = {'es': ('ef_dora', .97, 1), 'yo': ('af_heart', .86, 1), 'dot': ('af_bella', .88, 1), 'walt': ('am_fenrir', .86, 1), 'gary': ('am_michael', .82, .94), 'pres': ('am_puck', .92, 1.05), 'gallina': ('am_puck', .9, 1.3)}
L = {
 'cv1': ('es', 'Quiero aprender idiomas. Pero nadie te contrata para aprender.'), 'cv2': ('es', 'Inglés… ¿Qué tanto hablo? Seamos honestos.'), 'cv3': ('es', '¡Perfecto! Bueno, más o menos.'), 'cv4': ('es', 'Hablo cuatro idiomas. Tres son mentira.'),
 'a1': ('es', '¡Dot no ve nada! Perdió los lentes.'), 'a2': ('es', 'Me preguntó algo… y no dije nada.'), 'a3': ('es', '¡Cree que soy un perchero! Tengo que decirle quién soy.'),
 'b1': ('es', 'Este plato es de Walt. ¿Será él? Tengo que averiguarlo.'), 'c1': ('es', 'Queda un plato, y nadie lo reclama. ¿Quién está ahí? Pregúntaselo.'), 'c2': ('es', '¡Un caballo! ¡Y tiene los lentes de Dot!'), 'c3': ('es', 'Ahora me lo pregunta a mí. Contéstale.'),
 'f1': ('es', 'Hoy ayudé a dos personas y a un caballo.'), 'm2': ('es', '¡El sol se metió al restaurante! ¡Walt se derrite!'),
 't1a': ('es', ['Ah, ya.', "en:I'm", 'es: soy.']), 't1b': ('es', 'Es como un presentador que no sabe callarse. Grita quién viene detrás.'), 't1c': ('es', 'Cámbiale lo de atrás, a ver qué grita.'), 't1d': ('es', ['¿Ves?', "en:I'm", 'se queda. Lo que cambia es quién eres.']),
 't2a': ('es', ["en:What's your name?", 'es: ¿cómo te llamas?']), 't2b': ('es', 'Es una caña de pescar. La lanzas, y vuelve con un nombre. ¡Lánzala!'), 't2c': ('es', 'Ahora cambia la carnada, a ver qué pescas.'), 't2d': ('es', ['¿Ves?', "en:What's your", 'es el anzuelo. Lo de atrás es lo que pescas.']),
 'd1': ('dot', "I'm Dot. What's your name?"), 'd2': ('dot', 'Oh! A coat rack!'), 'd3': ('dot', 'Oh! A hat!'), 'd4': ('dot', 'Oh! A chicken!'), 'd5': ('dot', 'Walt! Walt!'), 'd6': ('dot', 'Oh! My glasses!'),
 'y1': ('yo', "I'm a hat."), 'y2': ('yo', "I'm a chicken."), 'y3': ('yo', "I'm a pancake."), 'y4': ('yo', "What's your hat?"), 'y5': ('yo', "What's your name?"),
 'w1': ('walt', "I'm Walt."), 'w2': ('walt', 'My hat? OK.'), 'w3': ('walt', 'Mmm! A pancake!'), 'w4': ('walt', 'Thanks!'), 'w5': ('walt', 'My hat!'), 'w6': ('walt', 'Hot! Hot! Hot!'), 'g1': ('gary', "I'm Gary. What's your name?"), 'g2': ('gary', 'My hat? No hat.'), 'g3': ('gary', 'Thanks!'),
 'p1': ('pres', "I'm a hat!"), 'p2': ('pres', "I'm a chicken!")}
N = """José María Juan Ana Luis Carlos Jesús Miguel Pedro Jorge Manuel Francisco Antonio Alejandro Andrés Daniel David Diego Eduardo Enrique Fernando Gabriel Gustavo Héctor Iván Javier Joel Jonathan Julio Kevin Leonardo Marco Mario Martín Mauricio Nicolás Óscar Pablo Rafael Ramón Raúl Ricardo Roberto Rodrigo Samuel Santiago Sebastián Sergio Simón Tomás Víctor William Wilmer Yorman Alberto Alfredo Ángel Armando Arturo César Christian Cristian Edgar Elías Emilio Ernesto Esteban Felipe Félix Guillermo Hugo Ignacio Jaime Joaquín Lucas Mateo Matías Omar Orlando Adrián Aarón Bruno Emmanuel Gerardo Rubén Salvador Saúl Ulises Vicente Xavier Alexander Anthony Jhon John Mike Tom Alex Chris Sam Leo Max Pepe Paco Beto Nacho Luisa Laura Carmen Rosa Patricia Gabriela Daniela Andrea Alejandra Valentina Camila Sofía Isabella Isabel Lucía Paula Paola Mariana Marta Elena Diana Claudia Carolina Adriana Verónica Mónica Natalia Karina Karla Carla Sandra Silvia Teresa Victoria Yolanda Beatriz Bárbara Alicia Angélica Amanda Ángela Cecilia Clara Cristina Emma Emily Estefanía Eva Fabiola Fernanda Gloria Inés Irene Jessica Johana Julia Juliana Katherine Lina Lorena Luz Maribel Marisol Melissa Mercedes Michelle Miriam Nancy Nicole Norma Olga Oriana Pilar Raquel Rebeca Rocío Romina Sara Sarah Stephanie Susana Vanessa Virginia Viviana Ximena Yesenia Mía Emilia Martina Antonella Renata Regina Génesis Yuliana Dayana Mary Lucy Pau Gabo Nico Santi Vale Cami Dani Isa Majo Mafe Migue Fer Juanjo Eli Alba Noa Hana Yuki Ali Omaira Zulay Yajaira Milagros Marcos Jean Paul Peter Robert Michael James Jennifer Linda Susan Lisa Anna Kate""".split()
norma = lambda n: re.sub('[^a-z]', '', unicodedata.normalize('NFD', n.lower().replace('ñ', 'ny')).encode('ascii', 'ignore').decode())
M = {norma(n): n for n in N}
for k, n in M.items(): L.update({f'n/y_{k}': ('yo', f"I'm {n}."), f'n/d_{k}': ('dot', f'Oh! {n}!'), f'n/t_{k}': ('dot', f'Thanks, {n}!'), f'n/p_{k}': ('pres', f"I'm {n}!")})
if __name__ == '__main__':
    import numpy as np, soundfile as sf, onnxruntime as rt; from kokoro_onnx import Kokoro
    i, m = map(int, sys.argv[2].split('/')); D = Path(sys.argv[1]); so = rt.SessionOptions(); so.intra_op_num_threads = 1
    if i == 0: (V / 'nombres.js').write_text('/* nombres que tienen su frase grabada (los demás los dice la voz del teléfono) */\nconst NOMBRES = new Set(' + repr(' '.join(sorted(M))) + ".split(' '));\n")
    K = Kokoro.from_session(rt.InferenceSession(str(D / 'kokoro-v1.0.onnx'), so, providers=['CPUExecutionProvider']), str(D / 'voices-v1.0.bin'))
    for k, (q, t) in [x for x in L.items() if not (V / f'{x[0]}.mp3').exists()][i::m]:
        v, vel, tono = R[q]; P = []
        for tr in ([t] if isinstance(t, str) else t):
            en = tr.startswith('en:'); s, sr = K.create(tr[3:] if en else tr, voice=v, speed=(vel * (.8 if en else 1)) / tono, lang='es-419' if q == 'es' and not en else 'en-us'); a = np.abs(s) > .012; j = np.flatnonzero(a); s = s[max(0, j[0] - 1200):j[-1] + 2400]; P += [s, np.zeros(int(sr * .14), s.dtype)]
        w = V / f'_{i}.wav'; sf.write(w, np.concatenate(P), sr); af = ','.join(x for x in (f'asetrate={int(sr * tono)},aresample=24000' if tono != 1 else '', 'loudnorm=I=-17:TP=-1.5:LRA=9,aresample=24000') if x)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(w), '-af', af, '-ac', '1', '-b:a', '40k', str(V / f'{k}.mp3')], check=True); w.unlink()
    print('fin', i)
