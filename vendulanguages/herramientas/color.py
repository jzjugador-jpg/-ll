"""El revelado: quita el velo gris verdoso de Blender y deja los colores limpios. Todo dibujo del juego pasa por aquí UNA sola vez.
Uso: python3 color.py ENTRADA SALIDA [suave|escena]   (una imagen)   ·   from color import revela   ·   filtro de ffmpeg para los vídeos: FF"""
import sys, numpy as np; from PIL import Image
def revela(im, modo='escena'):
    im = im.convert('RGBA'); a = np.asarray(im).astype(np.float32) / 255; x, al = a[..., :3], a[..., 3:]
    f = 1 if modo == 'escena' else .8
    x = np.clip((x - .035 * f) / (1 - .035 * f), 0, 1); x = x ** (1 - .16 * f)                      # negros de verdad y más luz en los medios
    x = x + f * .20 * x * (1 - x) * (2 * x - .72)                                                # contraste suave
    l = (x @ np.array([.2627, .678, .0593], np.float32))[..., None]; mx, mn = x.max(-1, keepdims=True), x.min(-1, keepdims=True); s = (mx - mn) / np.maximum(mx, 1e-4)
    x = l + (x - l) * (1 + f * (.42 - .30 * s))                                                  # más color a lo apagado; lo que ya era vivo casi no se toca
    x = x * np.array([1.025, .995, .985], np.float32) ** f
    return Image.fromarray((np.clip(np.concatenate([x, al], -1), 0, 1) * 255 + .5).astype(np.uint8), 'RGBA')
if __name__ == '__main__':
    i = Image.open(sys.argv[1]); o = revela(i, sys.argv[3] if len(sys.argv) > 3 else 'escena'); (o if 'A' in i.getbands() else o.convert('RGB')).save(sys.argv[2], quality=84, method=6)
