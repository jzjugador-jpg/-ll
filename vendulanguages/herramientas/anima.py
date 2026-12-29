"""Los cuerpos en movimiento. Cada personaje de dibujos.py se arma con cabeza, brazos y sombrero sueltos y se le ponen poses, como un muñeco de stop-motion.
Uso: python3 anima.py CARPETA [i/n] [personaje|personaje:gesto …]   →  a_<personaje>_<gesto>.webp, hoja de 5 columnas a 12 poses por segundo
Gestos: h (habla) · j (salta de alegría) · s (susto) · n (dice que no). La clase Muneco también la usa cine.py."""
import sys, os, math, tempfile; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _luz
import kit, dibujos as M
def _marca(f, k):
    """Envuelve una pieza de dibujos.py para saber después de qué parte del cuerpo es."""
    def g(*a, **kw):
        antes = set(bpy.data.objects); r = f(*a, **kw)
        for o in set(bpy.data.objects) - antes:
            if k == 'tubo': p = a[0]; o['cx'], o['cy'], o['cz'] = [sum(q[i] for q in p) / len(p) for i in range(3)]
            elif k == 'brazo': o['brazo'] = a[0]
            else: o['gorro'] = 1
        return r
    return g
M.tubo = _marca(M.tubo, 'tubo'); M.brazo = _marca(M.brazo, 'brazo'); M.sombrero = _marca(M.sombrero, 'gorro')
# personaje: (altura del cuello, hombro (x, y, z), qué piezas sueltas son brazo (dx mínimo, z mín, z máx), base)
HUM = (-.6, (1.0, 0, -1.25), None, -2.6)
CU = {'dot': HUM, 'walt': HUM, 'june': HUM, 'yo': (-.6, (1.0, 0, -1.25), (.6, -2.2, -1.3), -2.6), 'earl': (-.35, (1.0, .4, -.6), (1.05, -1.3, .8), -1.3), 'moon': (None, (1.5, 0, -.5), (1.35, -1.6, -.4), -1.6), 'horse': (-.55, (1.1, .2, -1.5), (1.05, -2.3, -1.4), -2.6),
      'sandwich': (None, (1.3, 0, -.3), (1.35, -1.0, .1), -2.1), 'cactus': (None, (.7, 0, -.4), (1.0, -.6, .7), -1.95), 'pigeon': (.5, (.8, .2, -.3), (.9, -1.2, -.3), -2.1), 'breakfast': (None, (1.3, 0, .1), (1.45, -.4, 1.0), -2.1), 'gallina': (None, (1, 0, 0), None, -2.1),
      **{q: HUM for q in ('vera', 'otis', 'chela', 'wilmer', 'aurora', 'nelson', 'marisol', 'tito')}, 'kevin': (None, (1.0, -.2, -.5), None, -2.3), 'burro': (-.75, (1.0, .1, -1.3), None, -2.6), 'chiguire': (-.45, (1.05, -.4, -1.0), None, -2.6), 'arepa': (None, (1.55, 0, -.1), None, -2.2), 'guacamaya': (-.15, (1.0, 0, -.5), None, -2.4), 'avila': (None, (1.7, -.1, -.75), None, -2.0), 'mango': (None, (1.1, 0, 0), None, -2.1), 'greca': (None, (.75, 0, -.2), None, -2.1), 'pancho': (.0, (.95, .2, -.7), None, -2.4), 'mar': (None, (1.35, 0, -.5), None, -2.1)}
CU.update({q: HUM for q in ('colette', 'marcel', 'kiku', 'jefe')}); CU.update(escargot=(None, (-1.35, -.1, -1.0), None, -2.6), gargola=(None, (1, 0, 0), None, -2.3), lune=(None, (1, 0, 0), None, -1.7), fromage=(None, (1.4, 0, -.15), None, -2.2), caniche=(-.25, (.7, 0, -.7), None, -2.5), baguette=(None, (.6, 0, 0), None, -2.5), macaron=(None, (1.15, 0, 0), None, -1.6),
  haruko=(None, (1.3, 0, -.3), None, -2.35), tanuki=(-.62, (1.1, 0, -.95), None, -2.6), rana=(None, (1, 0, 0), None, -1.95), neko=(None, (.95, -.1, -.75), None, -2.1), onigiri=(None, (1.25, 0, -.2), None, -1.9), daruma=(None, (1.35, 0, -.1), None, -1.7), kasa=(None, (.95, 0, -.3), None, -2.2), tako=(None, (1, 0, 0), None, -1.6))
PIERNA = {'dot': (M.PIEL1, '#D8432F'), 'walt': ('#2E4A66', '#6E3A22'), 'june': (M.PIEL3, '#1C2326'), 'yo': ('#34495A', '#FFFDF6'), 'vera': (M.PIEL1, '#C46A9A'), 'otis': ('#2C5F8A', '#1C2326'), 'chela': ('#C98660', '#F2B632'), 'wilmer': ('#5B6B7A', '#3A2A20'), 'aurora': ('#6B7A45', '#6E3A22'), 'nelson': ('#F7F3EA', '#F28BA8'), 'marisol': ('#B97650', '#F4C542'), 'tito': ('#EFEDE4', '#5B3420'), 'colette': (M.PIEL1, '#C8322F'), 'marcel': ('#1B1513', '#1B1513'), 'kiku': ('#6E5A8C', '#F4F1EA'), 'jefe': ('#1E3A5F', '#1B1513')}
class Muneco:
    def __init__(s, n, caras=('', '-b', '-w', '-p'), f=None):
        s.n, s.caras = n, caras; cu, (hx, hy, hz), br, s.z0 = CU.get(n, (None, (1, 0, 0), None, -2.1)); V = lambda *p: s._vacio(*p)
        s.raiz = V(0, 0, 0); s.cpo = V(0, 0, s.z0, s.raiz); s.cab = V(0, .1, cu if cu is not None else 0, s.cpo); s.b = {q: V(q * hx, hy, hz, s.cpo) for q in (-1, 1)}; s.gor = V(0, 0, 1, s.cab); s.quieto = V(0, 0, 0, s.raiz); s.obs = []
        for k in caras:
            antes = set(bpy.data.objects); (f or getattr(M, n))(k if n != 'gallina' else k)
            if n == 'yo': [M.bola(q * .42, -.9, -2.02, .2, M.PIEL2, (1, .8, 1.05)).__setitem__('brazo', q) for q in (-1, 1)]
            if n in PIERNA:
                for q in (-1, 1): M.tubo([(q * .42, 0, -2.5), (q * .44, -.02, -3.3)], .17, PIERNA[n][0]); bola(q * .46, -.16, -3.42, .27, PIERNA[n][1], (.95, 1.45, .7))
            bpy.context.view_layer.update()
            for o in set(bpy.data.objects) - antes:
                bb = o.bound_box; c = o.matrix_world @ (Vector(bb[0]) * .5 + Vector(bb[6]) * .5); x, y, z = (o['cx'], o['cy'], o['cz']) if 'cx' in o else c; L = o.location; p = s.cpo
                if n == 'earl' and ((o.name[:4] == 'Cube' and not (L.x > 1.45 and L.y < -.7)) or (o.name[:4] == 'Cyli' and L.y > .65)): p = s.quieto
                elif 'brazo' in o: p = s.b[1 if o['brazo'] > 0 else -1]
                elif 'gorro' in o: p = s.gor
                elif br and abs(x) > br[0] and br[1] < z < br[2]: p = s.b[1 if x > 0 else -1]
                elif n == 'dot' and x > 1.2 and y < -.75: p = s.b[1]
                elif n == 'june' and x > .9 and y < -.9: p = s.b[1]
                elif cu is not None and z > cu: p = s.cab
                s._cuelga(o, p); s.obs.append((o, k))
        s.pose()
    def _vacio(s, x, y, z, padre=None):
        e = bpy.data.objects.new('v', None); bpy.context.collection.objects.link(e); e['w'] = (x, y, z); e.location = Vector((x, y, z)) - Vector(padre['w'] if padre else (0, 0, 0)); e.parent = padre; return e
    def _cuelga(s, o, p): o.parent = p; o.matrix_parent_inverse.identity(); o.matrix_parent_inverse.translation = -Vector(p['w'])
    def pon(s, x, y, z, e=.5, giro=0): s.raiz.location = (x, y, z); s.raiz.scale = (e, e, e); s.raiz.rotation_euler = (0, 0, math.radians(giro)); return s
    def ver(s, si=True): s._ver = si; s.cara(s._c)
    def cara(s, k):
        if k not in s.caras: k = '-b' if k == '-w' and '-b' in s.caras else ''
        s._c = k
        for o, q in s.obs: o.hide_render = not getattr(s, '_ver', True) or q != k
    def pose(s, k='', dz=0, dx=0, sx=1, sz=1, rx=0, ry=0, rz=0, hx=0, hy=0, hz=0, al=0, ar=0, ab=0, gorro=0):
        """k cara · dz salto · sx sz aplastar y estirar · r* giro del cuerpo · h* giro de la cabeza · al ar subir brazos · ab abrirlos · gorro cuánto vuela"""
        R = math.radians; s.cara(k); s.cpo.location = (dx, 0, s.z0 + dz); s.cpo.scale = (sx, sx, sz); s.cpo.rotation_euler = (R(rx), R(ry), R(rz)); s.cab.rotation_euler = (R(hx), R(hy), R(hz)); s.gor.location.z = 1 - s.cab['w'][2] + gorro; s.gor.rotation_euler = (0, R(gorro * 14), 0)
        for q, a in ((-1, al), (1, ar)): s.b[q].rotation_euler = (R(-a), R(q * ab), 0)
p = dict
G = {'h': [p(k='-b', hz=4, hx=2, ar=8), p(hz=6, hy=3, ar=22), p(k='-b', hz=3, hy=4, ar=34, sz=1.02), p(k='-b', hz=-3, hy=0, ar=26, al=8), p(hz=-6, hy=-3, ar=12, al=20), p(k='-b', hz=-5, hy=-4, al=32, sz=1.02), p(k='-b', hz=0, hx=4, al=20), p(hz=2, al=6)],
     'j': [p(sz=.9, sx=1.05, al=10, ar=10), p(sz=.82, sx=1.1, al=-10, ar=-10, k='-b'), p(k='-b', dz=.45, sz=1.12, sx=.95, al=95, ar=95, ab=8, gorro=.1), p(k='-b', dz=.85, sz=1.06, al=140, ar=140, ab=16, ry=4, gorro=.4), p(k='-b', dz=.95, al=150, ar=150, ab=22, ry=7, hy=6, gorro=.6), p(k='-b', dz=.6, sz=1.05, al=145, ar=145, ab=18, ry=4, gorro=.65), p(k='-b', sz=.82, sx=1.1, al=130, ar=130, ab=20, gorro=.2), p(k='-b', sz=1.05, sx=.98, dz=.12, al=140, ar=125, ab=14, ry=-5, hy=-6), p(k='-b', al=125, ar=140, ab=14, ry=5, hy=6), p(k='-b', sz=.97, al=140, ar=125, ab=14, ry=-3, hy=-5)],
     's': [p(k='-w', sz=.9, sx=1.05), p(k='-w', sz=1.16, sx=.93, dz=.3, rx=5, al=70, ar=70, ab=18, gorro=.5), p(k='-w', sz=1.1, sx=.96, dz=.45, rx=7, al=100, ar=100, ab=26, gorro=.95), p(k='-w', sz=.94, sx=1.03, rx=6, al=105, ar=105, ab=24, gorro=.6, ry=-3), p(k='-w', rx=6, al=95, ar=110, ab=24, gorro=.15, ry=3), p(k='-w', rx=5, al=110, ar=95, ab=24, ry=-3, sz=1.02), p(k='-w', rx=5, al=95, ar=108, ab=22, ry=3), p(k='-w', rx=4, al=106, ar=96, ab=22, ry=-2)],
     'n': [p(hz=14, k='-b', ar=10), p(hz=30, k='-b', ar=26, al=10), p(hz=12, ar=38, al=24), p(hz=-14, k='-b', ar=38, al=38), p(hz=-30, k='-b', ar=24, al=26), p(hz=-10, ar=10, al=10)]}
SIN_CUELLO = ('moon', 'sandwich', 'cactus', 'breakfast', 'kevin', 'arepa', 'avila', 'mango', 'greca', 'mar', 'escargot', 'gargola', 'lune', 'fromage', 'baguette', 'macaron', 'haruko', 'rana', 'neko', 'onigiri', 'daruma', 'kasa', 'tako')
def poses(n, g):
    L = [dict(q) for q in G[g]]
    for q in L:
        if n in SIN_CUELLO: q['ry'] = q.get('ry', 0) + q.get('hy', 0); q['rz'] = q.get('hz', 0) * .8
        if n == 'yo' and max(q.get('al', 0), q.get('ar', 0)) > 50: q['ab'] = q.get('ab', 0) + 42
        q['gorro'] = min(q.get('gorro', 0), .55)
        if n == 'june': q['ar'] = min(q.get('ar', 0), 28)              # que no se le caiga el café… de 1987
        if n in ('cactus', 'breakfast', 'sandwich', 'pigeon', 'arepa', 'mango', 'greca', 'guacamaya', 'pancho'): a = max(q.get('al', 0), q.get('ar', 0)); q['al'] = q['ar'] = 0; q['ab'] = q.get('ab', 0) - (a * .3 if n not in ('pigeon', 'guacamaya', 'pancho') else a * .6)
        if n in ('vera', 'chela', 'nelson', 'marisol') and '-w' != q.get('k'): q['ar'] = min(q.get('ar', 0), 45)      # lo que llevan en la mano no se vuelca
        if n in ('colette', 'haruko', 'tanuki', 'jefe') and '-w' != q.get('k'): q['ar'] = min(q.get('ar', 0), 40)
        if n == 'kiku' and '-w' != q.get('k'): q['al'] = q['ar'] = 0
        if n in ('escargot', 'fromage', 'neko'): q['al'] = min(q.get('al', 0), 35); q['ar'] = min(q.get('ar', 0), 35)
        if n in ('haruko', 'daruma', 'escargot'): q['dz'] = q.get('dz', 0) * .6
        if n == 'earl': q['dz'] = q.get('dz', 0) * .5; q['al'] = q.get('al', 0) * .5; q['ar'] = q.get('ar', 0) * .35
    return L
def hoja(n, gestos, out, alto_px=420, spp=14):
    from PIL import Image
    d = M.D[n]; w, h, alto, c = d[2:6]; upp = alto / h; W, H = 1.24 * w, 1.3 * h; ch = alto_px; cw = round(ch * W / H); limpia(); m = Muneco(n, tuple(k for k in ('', '-b', '-w') if n + k in M.D))
    viejo = kit._luz; kit._luz = lambda *a, **q: None; M.luz_noche(c); tmp = tempfile.mkdtemp()
    ro = bpy.ops.render.render; ce = (c[0], c[1], c[2] + .15 * alto); render(tmp + '/x.webp', 8, 8, 4, ce, 7, 0, 1); kit._luz = viejo
    sc = bpy.context.scene; sc.camera.data.ortho_scale = max(W, H) * upp; sc.render.resolution_x, sc.render.resolution_y = cw, ch; sc.cycles.samples = spp; sc.render.use_persistent_data = True; sc.render.image_settings.file_format = 'PNG'
    for g in gestos:
        L = poses(n, g); S = Image.new('RGBA', (cw * 5, ch * -(-len(L) // 5)))
        for i, q in enumerate(L): m.pose(**q); sc.render.filepath = f'{tmp}/{g}{i}.png'; ro(write_still=True); S.paste(Image.open(sc.render.filepath), (cw * (i % 5), ch * (i // 5)))
        from color import revela; S = revela(S, 'suave'); S.save(f'{out}/a_{n}_{g}.webp', quality=80, method=6, alpha_quality=85); print('hecho', n, g, len(L), S.size, flush=True)
TODOS = {'colette': 'hjs', 'marcel': 'hjsn', 'escargot': 'hjn', 'gargola': 'hjn', 'lune': 'hjn', 'fromage': 'hj', 'caniche': 'hj', 'baguette': 'hj', 'haruko': 'hjs', 'tanuki': 'hjsn', 'kiku': 'hjn', 'rana': 'hjn', 'neko': 'hj', 'onigiri': 'hj', 'daruma': 'hj', 'jefe': 'hjs', 'dot': 'hjs', 'walt': 'hjsn', 'june': 'hjsn', 'earl': 'hj', 'yo': 'hjs', 'moon': 'hj', 'horse': 'hj', 'sandwich': 'hj', 'cactus': 'hjn', 'pigeon': 'hjn', 'breakfast': 'hjn', 'vera': 'hjsn', 'otis': 'hjs', 'kevin': 'hjs', 'chela': 'hjs', 'wilmer': 'hjsn', 'aurora': 'hjn', 'nelson': 'hjs', 'chiguire': 'hj', 'arepa': 'hj', 'guacamaya': 'hj', 'avila': 'hjn', 'marisol': 'hjs', 'tito': 'hjs', 'pancho': 'hj', 'mar': 'hjn', 'mango': 'hjn', 'greca': 'hjn'}
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); i, m = 0, 1; os.makedirs(out, exist_ok=True)
    if a and '/' in a[0]: i, m = map(int, a.pop(0).split('/'))
    for x in (a or list(TODOS)[i::m]): n, _, g = x.partition(':'); hoja(n, g or TODOS[n], out)
