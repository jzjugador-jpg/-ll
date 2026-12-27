"""Dibujos de las metáforas (visitas, puerta, mochila, puente) y las islas de los niveles.
Uso: python metaforas.py CARPETA [nombres…]"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
import iconos as I
from escenas import grupo
R, G, B, Y, O, K, V, T, N, W, M, P = '#D93A45', '#34B36B', '#3E8BFF', '#FFC933', '#FF8A3D', '#FF6FA5', '#8B5CF6', '#2BC4B6', '#1B2340', '#FFFFFF', '#8A5A34', '#F2B68C'
L = {}
def ab(f): L[f.__name__] = f; return f
def patas(z=-1.35, c=N, s=.4):
    for q in (-1, 1): cil(q * s, 0, z, .1, .7, c); bola(q * s, -.12, z - .38, .2, c, (1, 1.4, .7))
def brazos(x, z, c=N):
    for q in (-1, 1): tubo([(q * x, 0, z), (q * (x + .4), -.2, z - .3), (q * (x + .55), -.3, z + .15)], .1, c); bola(q * (x + .55), -.3, z + .2, .17, W)
# las visitas: partes del cuerpo que vienen a molestar
@ab
def pie(a):
    tubo([(.45, .2, 1.1), (.45, .2, -.2), (.3, 0, -.7)], .55, P); bola(-.35, -.1, -.8, .72, P, (1.5, .95, .75))
    for i in range(5): bola(-1.3 + i * .04, -.55 + i * .28, -.72 + (.1 if i == 0 else 0), .27 - i * .025, P, (1.2, 1, 1))
    cil(.45, .2, 1.35, .62, .4, R, .12); cil(.45, .2, 1.62, .66, .25, W, .1); ojos(.35, -.42, .35, .3, .17, 'ok'); boca(.35, -.42, -.02, .17, 'feliz', abierta=a); caja(-.7, -.74, -.62, .7, .1, .26, '#F6D3B3', .1, (0, 20, 0))
@ab
def muela(a):
    bola(0, 0, .3, 1, W, (1.05, .85, .9), brillo=.15)
    for q in (-1, 1): bola(q * .5, 0, .95, .5, W, (1, 1, .8), brillo=.15); cil(q * .5, 0, -.75, .1, 1.1, W, .05, (180, 0, 0), .42, brillo=.15)
    ojos(0, -.84, .45, .36, .19, 'ok'); boca(0, -.86, -.02, .2, 'feliz', abierta=a); brazos(.95, .2); caja(0, -.05, 1.45, 1.1, .5, .16, N, .06); cil(0, -.05, 1.7, .4, .45, N, .08)
@ab
def ojo(a):
    bola(0, 0, .3, 1.15, W, brillo=.1); bola(0, -.72, .42, .62, T, (1, .72, 1), brillo=.1); bola(0, -1.06, .42, .34, N, (1, .5, 1), brillo=.05); bola(.14, -1.22, .58, .11, W, luz=1); boca(0, -1.02, -.42, .2, 'feliz', abierta=a); patas(-1.05)
    for x in (-.55, -.2, .2, .55): tubo([(x, -.3, 1.35 - abs(x) * .4), (x * 1.35, -.6, 1.75 - abs(x) * .4)], .06, N)
@ab
def cabeza(a):
    bola(0, 0, .25, 1.15, P, (.95, .92, 1.02)); bola(0, .18, .8, 1.02, '#6B4326', (1.08, 1, .78))
    for q in (-1, 1): bola(q * 1.08, 0, .15, .26, P)
    ojos(0, -1.0, .32, .4, .19, 'ok'); bola(0, -1.1, .05, .12, '#E79F72'); boca(0, -1.02, -.3, .22, 'feliz', abierta=a); patas(-1.1)
@ab
def barriga(a):
    bola(0, 0, .1, 1.25, P, (1.1, .95, 1)); cil(0, .02, 1.0, .85, .5, B, .2); cil(0, .02, -.95, 1.0, .5, B, .2); ojos(0, -1.12, .5, .4, .19, 'ok'); boca(0, -1.2, -.2, .26, 'feliz', abierta=a); patas(-1.45); brazos(1.2, .2)
@ab
def puerta(a):
    caja(0, 0, 0, 2.3, .22, 3.9, G, .1); 
    for x in (-.5, .5):
        for z, h in ((.95, 1.3), (-.95, 1.3)): caja(x, -.13, z, .75, .12, h, '#2A9A5A', .06)
    bola(.93, -.25, 0, .15, Y, brillo=.15); caja(0, -.2, .02, .9, .1, .3, Y, .05)
@ab
def marco(a):
    caja(0, .4, .1, 2.6, .1, 4.2, '#FFE9B8', .02, luz=.25); 
    for q in (-1, 1): caja(q * 1.35, 0, .1, .36, .5, 4.3, W, .08)
    caja(0, 0, 2.2, 3.1, .5, .36, W, .08); caja(0, -.1, -2.1, 3.3, 1, .25, O, .08)
@ab
def mochila(a):
    caja(0, 0, 0, 2.5, 1.3, 2.7, V, .5); caja(0, -.62, -.55, 1.9, .5, 1.2, '#A98BFF', .22); caja(0, -.9, -.25, 1.5, .08, .1, Y, .03); aro(0, .1, 1.45, .35, .1, '#6B3FD0', (90, 0, 0)); ojos(0, -.68, .62, .42, .2, 'ok'); boca(0, -.7, .22, .26, 'feliz', abierta=a)
    if a: caja(0, 0, 1.3, 2.1, 1.0, .1, N, .04); caja(0, .55, 1.75, 2.3, .16, 1.0, V, .08, (-14, 0, 0))
    else: caja(0, -.05, 1.25, 2.55, 1.4, .5, '#6B3FD0', .22)
@ab
def nube(a):
    for x, z, r in ((-1.1, 0, .75), (-.4, .45, .95), (.55, .35, .85), (1.2, -.05, .65), (0, -.15, .9)): bola(x, 0, z, r, W, (1, .7, 1))
    ojos(0, -.72, .25, .42, .19, 'ok'); boca(0, -.76, -.18, .22, 'feliz', abierta=a); bola(1.35, .7, 1.05, .7, Y, luz=.4)
@ab
def orilla(a):
    caja(0, 0, .85, 4, 2.2, .5, G, .2); caja(0, .05, -.6, 3.7, 1.9, 2.6, M, .3); caja(-.8, -.9, -.4, .9, .3, .6, '#A5713F', .12); caja(.9, -.9, -1, .7, .3, .5, '#A5713F', .12)
    for x in (-1.5, -1.2, 1.4): tubo([(x, -.7, 1.0), (x + .08, -.75, 1.5)], .07, '#2A9A5A')
@ab
def tabla(a, t='QUE'):
    for i in range(5): caja(-2 + i, 0, 0, .9, 1.7, .3, '#D9924A' if i % 2 else '#C57F3A', .08)
    for y in (-.8, .8): tubo([(-2.5, y, .25), (0, y, 1.15), (2.5, y, .25)], .09, W)
    caja(0, -1.15, -.1, 2.3, .2, 1.1, N, .12); texto(t, 0, -1.3, -.08, 1.0, Y, .06)
@ab
def tablade(a): tabla(a, 'DE')
def isla(cols, ic):
    c1, c2 = cols; bola(0, .6, -2.6, 6.3, c1, (1, .55, .16)); cil(0, .6, -4.2, 1.2, 3.0, M, .3, r2=5.4); bola(0, .6, -2.95, 5.7, '#A5713F', (1, .55, .16)); bola(-5.1, -.9, -2.1, .5, c2); bola(5.2, -.6, -2.1, .6, c2); bola(4.5, -1.3, -2.2, .36, c2)
    for x, z, r in ((-6.2, -4.6, .7), (-5.4, -4.4, .9), (-4.6, -4.7, .6), (5.0, -5.2, .7), (5.8, -5.0, .9), (6.5, -5.3, .55)): bola(x, -1.5, z, r, W, (1, .7, .75))
    for i, (x, k, y, z) in enumerate(((-3.7, 1.12, 0, -.1), (3.7, 1.12, 0, -.1), (0, 1.5, .5, .9))): e = grupo(I.I[ic[i]], x, k, z); e.location.y = y
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); m = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mapa.json')))
    islas = {n['id'].lower().replace('.', ''): [n['unidades'][i]['icono'] for i in (2, 4, 0)] for n in m['niveles']}; C = dict(zip(islas, (('#8ED65B', '#5DB83A'), ('#FFB45E', '#FF8A3D'), ('#FF9CC0', '#FF6FA5'), ('#B79BFF', '#8B5CF6'), ('#7CC3FF', '#3E8BFF'), ('#6FE0CC', '#2BC4B6'))))
    for q in sys.argv[2:] or list(L) + ['isla-' + k for k in islas]:
        if q.startswith('isla-'): limpia(); isla(C[q[5:]], islas[q[5:]]); render(f'{out}/{q}.webp', 760, 620, 11.6, (0, 0, -.5), 14, 0, 32); continue
        for a in ((False, True) if q in ('pie', 'muela', 'ojo', 'cabeza', 'barriga', 'mochila', 'nube') else (False,)):
            limpia(); L[q](a); an = q in ('orilla', 'tabla', 'tablade'); render(f"{out}/v_{q}{'-b' if a else ''}.webp", 560 if an else 460, 420 if an else 460, 4.2 if q == 'orilla' else 4 if an else 5.4 if q in ('puerta', 'marco', 'mochila') else 4.4, (0, 0, -.3 if q == 'orilla' else .1), 2 if q in ('puerta', 'marco') else 10, 0, 40)
        print('hecho', q, flush=True)
