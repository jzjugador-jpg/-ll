"""Curi la tirita y los pacientes. Uso: python personajes.py CARPETA_SALIDA [nombre…]"""
import sys, os, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

def ojos(x, y, z, sep, r, pose, oscuro='#1B2340'):
    for s in (-1, 1):
        if pose == 'feliz':
            tubo([(x + s * sep - r, y, z - r * .3), (x + s * sep, y - .02, z + r * .9), (x + s * sep + r, y, z - r * .3)], r * .26, oscuro)
        elif pose == 'mal':
            tubo([(x + s * sep - r * s, y, z + r * .75), (x + s * sep + r * .7 * s, y - .02, z), (x + s * sep - r * s, y, z - r * .75)], r * .24, oscuro)
        elif pose == 'mareo':
            tubo([(x + s * sep + math.cos(t * .7) * t * r * .1, y - .03, z + math.sin(t * .7) * t * r * .1) for t in range(14)], r * .2, oscuro)
        elif pose == 'duerme':
            tubo([(x + s * sep - r, y, z + r * .1), (x + s * sep, y - .02, z - r * .7), (x + s * sep + r, y, z + r * .1)], r * .24, oscuro)
        elif pose in ('sorpresa', 'susto'):
            bola(x + s * sep, y, z + r * .2, r * 1.5, '#FFFFFF', (1, .4, 1.1)); bola(x + s * sep, y - r * .55, z + r * .2, r * .62, oscuro, (1, .4, 1))
        else:
            bola(x + s * sep, y, z, r, oscuro, (.85, .4, 1.1), brillo=.15)
            bola(x + s * sep - r * .28, y - r * .4, z + r * .42, r * .3, '#FFFFFF', (1, .5, 1), luz=.6)

def boca(x, y, z, a, pose, c='#7A1F3D', abierta=False):
    if abierta or pose in ('sorpresa', 'susto', 'achis'):
        k = 1.5 if pose == 'achis' else 1.0
        bola(x, y + .02, z - a * .1, a * k, c, (.95, .35, .95)); bola(x, y - a * .1, z - a * .5 * k, a * .55 * k, '#FF7A93', (1, .4, .55))
    elif pose == 'feliz':
        bola(x, y + .02, z, a, c, (1, .35, .62)); bola(x, y - a * .12, z - a * .28, a * .55, '#FF7A93', (1, .4, .5))
    elif pose == 'mal':
        tubo([(x - a, y, z - a * .4), (x - a * .4, y, z + a * .45), (x + a * .4, y, z - a * .35), (x + a, y, z + a * .3)], a * .16, c)
    else:
        tubo([(x - a * .8, y, z + a * .2), (x, y - .03, z - a * .5), (x + a * .8, y, z + a * .2)], a * .17, c)

def curi(pose, ab=False):
    P, G = '#FFB27A', '#FFF3E2'
    # cuerpo: una tirita de pie
    caja(0, 0, 0, 1.75, .55, 3.7, P, b=.27)
    caja(0, -.2, .35, 1.5, .36, 1.75, G, b=.15)
    for zz in (-1.2, -1.5, 1.5):
        for xx in (-.45, 0, .45): bola(xx, -.27, zz, .075, '#E8915A', (1, .4, 1))
    ojos(0, -.42, .55, .36, .2, {'achis': 'mal', 'baile1': 'feliz', 'baile2': 'feliz'}.get(pose, pose)); boca(0, -.42, .02, .24, {'baile1': 'feliz', 'baile2': 'feliz', 'mareo': 'mal'}.get(pose, pose), abierta=ab)
    if pose == 'gafas':
        for s in (-1, 1): caja(s * .37, -.52, .58, .62, .12, .42, '#1B2340', b=.05, brillo=.08); caja(s * .37 - .12, -.59, .66, .16, .02, .08, '#8FB6FF', b=.01, luz=.5)
        caja(0, -.52, .66, .3, .1, .1, '#1B2340', b=.03)
    for s in (-1, 1): bola(s * .62, -.38, .18, .14, '#FF8FA3', (1, .3, .7))
    b = {'hola': [(1.75, -.2, 1.15), (-1.45, -.2, -.75)], 'feliz': [(1.6, -.2, 1.5), (-1.6, -.2, 1.5)],
         'piensa': [(.55, -.75, -.42), (-1.45, -.2, -.75)], 'senala': [(2.0, -.3, .15), (-1.45, -.2, -.75)], 'mal': [(1.4, -.2, -1.0), (-1.4, -.2, -1.0)], 'baile1': [(1.55, -.2, 1.4), (-1.75, -.2, -.2)], 'baile2': [(1.75, -.2, -.2), (-1.55, -.2, 1.4)],
         'achis': [(1.7, .1, .5), (-1.7, .1, .5)], 'sorpresa': [(1.5, -.2, 1.2), (-1.5, -.2, 1.2)], 'mareo': [(1.7, -.2, .1), (-1.6, -.2, -.6)], 'gafas': [(1.15, -.55, -.75), (-1.15, -.55, -.75)], 'duerme': [(1.2, -.2, -1.2), (-1.2, -.2, -1.2)]}[pose]
    for s, m in zip((1, -1), b):
        tubo([(s * .8, 0, -.25), (s * 1.3, -.15, (-.25 + m[2]) / 2 - .15), m], .13, P); bola(*m, .23, G)
    for s in (-1, 1): tubo([(s * .38, 0, -1.75), (s * .38, 0, -2.25)], .14, P); bola(s * .42, -.14, -2.38, .27, '#E5484D', (1, 1.3, .7))
    # gorro de enfermera
    caja(0, -.02, 2.0, 1.25, .5, .5, '#FFFFFF', b=.16); caja(0, -.3, 2.02, .36, .08, .11, '#E5484D', b=.03); caja(0, -.3, 2.02, .11, .08, .36, '#E5484D', b=.03)

GENTE = {
    'leo':  dict(piel='#F2B48C', pelo='#5B3420', ropa='#2F9E77', pant='#2B4C8C', zap='#F4B400', corte='corto'),
    'ana':  dict(piel='#8D5A3B', pelo='#22160F', ropa='#FFC23C', pant='#D9467A', zap='#FFFFFF', corte='monos'),
    'nico': dict(piel='#FFD2B0', pelo='#E07B2A', ropa='#4B8BF5', pant='#5A4632', zap='#E5484D', corte='pinchos'),
    'sara': dict(piel='#D99A6C', pelo='#3A2030', ropa='#8B5CF6', pant='#28324E', zap='#2BC4B6', corte='largo'),
}

def persona(q, teen, pose, ab=False):
    g = GENTE[q]; K = '#5B3420'
    # peque: cabezón; teen: más alto y proporcionado
    if teen: R, hz, ty, th, tw, lz = .72, 1.72, .28, 1.5, .98, 1.55
    else:    R, hz, ty, th, tw, lz = 1.12, 1.15, -.55, 1.15, 1.0, .8
    y0 = ty - th / 2
    caja(0, 0, ty, tw, .62, th, g['ropa'], b=.24)
    if teen:
        caja(0, -.3, ty - .3, .56, .12, .36, g['ropa'], b=.06, brillo=.7); aro(0, -.02, ty + th / 2 - .02, .3, .11, g['ropa'])
    else:
        caja(0, -.32, ty + .02, tw * .99, .04, .2, '#FFFFFF', b=.02)
    cil(0, 0, ty + th / 2 + .05, .17, .4, g['piel'])
    for s in (-1, 1):
        tubo([(s * tw * .24, 0, y0 + .08), (s * tw * .25, 0, y0 - lz)], .2 if teen else .21, g['pant'])
        bola(s * tw * .27, -.13, y0 - lz - .16, .27, g['zap'], (1, 1.45, .72)); 
        az = ty + th / 2 - .2; m = (s * (tw / 2 + .42), -.12, y0 - .02) if pose != 'feliz' else (s * (tw / 2 + .62), -.1, az + .85)
        tubo([(s * (tw / 2 - .1), 0, az), (s * (tw / 2 + .3), -.03, (az + m[2]) / 2), m], .15, g['ropa'] if teen else g['piel'])
        if not teen: bola(s * (tw / 2 - .05), 0, az - .02, .22, g['ropa'])
        bola(*m, .19, g['piel'])
    bola(0, 0, hz, R, g['piel'], (1, .92, .97))
    for s in (-1, 1): bola(s * R * .98, .02, hz - .04, R * .2, g['piel'], (.6, .8, 1))
    ojos(0, -R * .88, hz + .02, R * .36, R * .15, pose); boca(0, -R * .86, hz - R * .42, R * .19, pose, abierta=ab)
    bola(0, -R * .95, hz - R * .13, R * .1, g['piel'], (1.1, .8, .9))
    for s in (-1, 1): bola(s * R * .58, -R * .74, hz - R * .24, R * .14, '#FF8FA3', (1, .3, .7))
    p = g['pelo']; c = g['corte']
    bola(0, R * .16, hz + R * .2, R * 1.03, p, (1.02, .95, .95))
    if c == 'corto':
        for i, xx in enumerate((-.55, -.2, .18, .52)): bola(xx * R, -R * .62, hz + R * (.68 - abs(xx) * .22), R * .3, p, (1, .8, .62), (0, xx * 40, 0))
    if c == 'pinchos':
        for xx in (-.6, -.3, 0, .3, .6): cil(xx * R, -R * .3, hz + R * (1.08 - abs(xx) * .4), R * .27, R * .62, p, rot=(12, xx * 60, 0), r2=.03, b=.02)
    if c == 'monos':
        for s in (-1, 1): bola(s * R * .78, .1, hz + R * .95, R * .4, p); aro(s * R * .62, .08, hz + R * .74, R * .2, R * .07, '#FF6FA5', (0, s * 40, 0))
        for xx in (-.45, 0, .45): bola(xx * R, -R * .58, hz + R * .72, R * .32, p, (1.1, .8, .5))
    if c == 'largo':
        for s in (-1, 1): tubo([(s * R * .85, .05, hz + R * .4), (s * R * 1.1, -.02, hz - R * .3), (s * R * .95, -.05, hz - R * 1.15)], R * .27, p)
        for xx in (-.5, -.1, .35): bola(xx * R, -R * .6, hz + R * .7, R * .34, p, (1.2, .8, .5), (0, xx * 35, 0))
    r = R
    return {'cabeza': (0, -r, hz + r * .62), 'ojos': (r * .36, -r, hz + .02), 'oido': (r * 1.0, -.1, hz - .04), 'muelas': (0, -r, hz - r * .42),
            'garganta': (0, -.35, ty + th / 2 + (.02 if not teen else .06)), 'barriga': (0, -.4, ty - .1), 'espalda': (tw * .42, .1, ty + th * .22),
            'mano': (-(tw / 2 + .42), -.2, y0 - .02), 'brazo': (-(tw / 2 + .26), -.1, ty + .05), 'pierna': (tw * .25, -.2, y0 - lz * .5), 'pies': (tw * .27, -.3, y0 - lz - .14)}

if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); solo = sys.argv[2:]; pts = {}
    C = ('hola', 'feliz', 'piensa', 'senala', 'mal', 'baile1', 'baile2', 'achis', 'sorpresa', 'mareo', 'gafas', 'duerme')
    T = [('curi-' + p, None, None, p) for p in C] + [('curi-' + p + '-b', None, None, p) for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas')] + \
        [(f'{q}-{"teen" if t else "peque"}-{p}', q, t, p) for q in GENTE for t in (0, 1) for p in ('mal', 'feliz', 'mal-b', 'feliz-b', 'susto')]
    for n, q, t, p in T:
        if solo and n not in solo and not (solo == ['faltan'] and not os.path.exists(f'{out}/{n}.webp')): continue
        ab = n.endswith('-b'); p = p.replace('-b', '')
        limpia(); t0 = time.time()
        if q is None: curi(p, ab); render(f'{out}/{n}.webp', 460, 520, 5.6, (0.1, 0, -.15), 6, -12 if p not in ('mal', 'duerme') else 8)
        else:
            z = persona(q, t, p, ab); r = render(f"{out}/{n}.webp", 460, 620, 5.5, (0, 0, .05 if t else .1), 5, 0, puntos=z)
            if p == 'mal' and not ab: pts[f'{q}-{"teen" if t else "peque"}'] = r
        print(n, round(time.time() - t0, 1), 's', flush=True)
    if pts: json.dump(pts, open(f'{out}/puntos.json', 'w'))
