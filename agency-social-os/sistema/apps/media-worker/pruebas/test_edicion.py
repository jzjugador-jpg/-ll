import subprocess, sys, tempfile, unittest, wave
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from edicion import ErrorVideo, ass, desfase, info, procesar, silencios, tramos

R = np.random.default_rng(3)


def wav(p: Path, x: np.ndarray, hz: int = 16000):
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(hz)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())


def habla(seg: float, hz: int = 16000) -> np.ndarray:
    n = int(seg * hz)
    env = np.repeat(R.uniform(.15, 1, int(seg * 8) + 1), hz // 8)[:n]
    return R.normal(0, .15, n) * env


class Calculo(unittest.TestCase):
    def test_desfase_en_ambos_sentidos_con_ruido(self):
        x = habla(20, 8000)
        for lag in (0, 6000, -10000):
            ref = x
            ext = x[lag:] if lag >= 0 else np.concatenate([R.normal(0, .01, -lag), x])
            s, c = desfase(ref + R.normal(0, .05, len(ref)), .5 * ext + R.normal(0, .02, len(ext)))
            self.assertAlmostEqual(s, lag / 8000, delta=.002); self.assertGreater(c, .5)

    def test_audios_sin_relacion_no_dan_confianza(self):
        self.assertLess(desfase(habla(20, 8000), habla(20, 8000))[1], .2)
        self.assertEqual(desfase(np.zeros(8000), habla(1, 8000)), (0.0, 0.0))

    def test_tramos(self):
        self.assertEqual(tramos([], 10), [(0.0, 10)])
        self.assertEqual([tuple(round(v, 2) for v in t) for t in tramos([(2, 4), (8, 10)], 10)], [(0, 2.12), (3.88, 8.12)] )

    def test_subtitulos_sin_inyeccion_de_estilos(self):
        s = ass([(0, .4, " Hola"), (.4, .9, "{\\fs200}mundo")], 1080, 1920)
        self.assertNotIn("\\fs200}", s); self.assertEqual(s.count("Dialogue"), 2)


class Completo(unittest.TestCase):
    def setUp(self):
        self.t = tempfile.TemporaryDirectory(); d = self.d = Path(self.t.name)
        x = np.concatenate([habla(3), np.zeros(32000), habla(3)])
        cam = .4 * x + R.normal(0, .001, len(x))
        wav(d / "cam.wav", cam); wav(d / "ext.wav", np.concatenate([np.zeros(12000), x]))
        subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "testsrc=s=640x360:r=25:d=8", "-i", d / "cam.wav", "-c:v", "libx264", "-preset", "ultrafast", "-c:a", "aac", "-shortest", d / "video.mp4"], check=True)

    def tearDown(self): self.t.cleanup()

    def test_todo_junto(self):
        op = dict(sincronizar=True, silencios=True, vertical=True, subtitulos=True)
        s, r = procesar(self.d, self.d / "video.mp4", self.d / "ext.wav", op, lambda _: [(.2, .8, "Buenos"), (.8, 1.4, "días")])
        i = info(s)
        self.assertEqual((i.ancho, i.alto), (1080, 1920)); self.assertAlmostEqual(r["desfaseMs"], -750, delta=30)
        self.assertGreater(r["segundosCortados"], 1.3); self.assertAlmostEqual(i.dur, 8 - r["segundosCortados"], delta=.25)
        sar = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=sample_aspect_ratio", "-of", "csv=p=0", s], capture_output=True, text=True).stdout.strip()
        self.assertEqual(sar, "1:1")
        self.assertEqual(r["avisos"], []); self.assertEqual(silencios(s, i.dur), [])

    def test_audio_ajeno_conserva_el_de_la_camara(self):
        wav(self.d / "otro.wav", habla(8))
        _, r = procesar(self.d, self.d / "video.mp4", self.d / "otro.wav", {"sincronizar": True})
        self.assertEqual(len(r["avisos"]), 1)

    def test_archivo_que_no_es_video(self):
        (self.d / "x").write_text("hola")
        with self.assertRaises(ErrorVideo): procesar(self.d, self.d / "x", None, {})


if __name__ == "__main__": unittest.main()
