"""Edición de video con FFmpeg. Funciones puras de cálculo arriba; las que llaman a FFmpeg, abajo."""
import json, os, re, subprocess
from dataclasses import dataclass
from pathlib import Path

import numpy as np

HZ = 8000
MAX_SEG = 600  # basta con los primeros 10 min para alinear


class ErrorVideo(Exception):
    """Mensaje apto para mostrar a la persona."""


def desfase(ref: np.ndarray, ext: np.ndarray, hz: int = HZ) -> tuple[float, float]:
    """Segundos que hay que retrasar `ext` para que coincida con `ref`, y confianza de 0 a 1."""
    if not len(ref) or not len(ext) or not ref.any() or not ext.any():
        return 0.0, 0.0
    a, b = ref - ref.mean(), ext - ext.mean()
    n = 1 << (len(a) + len(b) - 1).bit_length()
    # Fase transformada (PHAT): afina el pico aunque los micrófonos suenen distinto.
    x = np.fft.rfft(a, n) * np.conj(np.fft.rfft(b, n))
    c = np.fft.irfft(x / (np.abs(x) + 1e-9 * np.abs(x).max()), n)
    i = int(np.argmax(c))
    lag = i - n if i > n // 2 else i
    ia, ib = max(lag, 0), max(-lag, 0)
    m = min(len(a) - ia, len(b) - ib)
    if m < hz // 2:
        return 0.0, 0.0
    # Confianza: qué tanto sobresale el pico frente al ruido de fondo.
    return lag / hz, float(np.clip((c[i] / (c.std() + 1e-12) - 6) / 24, 0, 1))


def tramos(silencios: list[tuple[float, float]], dur: float, margen: float = 0.12) -> list[tuple[float, float]]:
    """Convierte los silencios en los tramos que se conservan, con un respiro a cada lado."""
    fuera, t = [], 0.0
    for ini, fin in sorted(silencios):
        a, b = ini + margen, dur if fin >= dur - 0.05 else fin - margen
        if b - a <= 0.05:
            continue
        if a - t > 0.1:
            fuera.append((t, a))
        t = max(t, b)
    if dur - t > 0.1:
        fuera.append((t, dur))
    return fuera or [(0.0, dur)]


def _t(s: float) -> str:
    cs = round(s * 100)
    return f"{cs // 360000}:{cs // 6000 % 60:02}:{cs // 100 % 60:02}.{cs % 100:02}"


def ass(palabras: list[tuple[float, float, str]], ancho: int, alto: int) -> str:
    """Subtítulos por grupos cortos, resaltando la palabra que suena."""
    limpio = lambda w: re.sub(r"[{}\\\r\n]", "", w).strip()
    palabras = [(a, b, limpio(w)) for a, b, w in palabras if limpio(w)]
    grupos: list[list[tuple[float, float, str]]] = []
    for p in palabras:
        g = grupos[-1] if grupos else None
        if g and len(g) < 4 and p[0] - g[-1][1] < 0.6 and sum(len(w[2]) for w in g) + len(p[2]) < 22:
            g.append(p)
        else:
            grupos.append([p])
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {ancho}
PlayResY: {alto}

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV
Style: S,DejaVu Sans,{round(min(ancho, alto) * .066)},&H00FFFFFF,&H00141F0A,&H00000000,-1,1,{max(2, round(min(ancho, alto) * .005))},0,2,{ancho // 14},{ancho // 14},{round(alto * .18)}

[Events]
Format: Layer, Start, End, Style, Text
"""
    lineas = []
    for g in grupos:
        for i, (a, b, _) in enumerate(g):
            fin = g[i + 1][0] if i + 1 < len(g) else b
            txt = " ".join(f"{{\\c&H637AFF&}}{w}{{\\c&HFFFFFF&}}" if j == i else w for j, (_, _, w) in enumerate(g))
            if fin > a:
                lineas.append(f"Dialogue: 0,{_t(a)},{_t(fin)},S,{txt}")
    return cab + "\n".join(lineas) + "\n"


# ---------- FFmpeg ----------
def _correr(args: list[str], cwd: Path | None = None) -> subprocess.CompletedProcess:
    r = subprocess.run(args, capture_output=True, cwd=cwd, timeout=int(os.getenv("LIMITE_SEGUNDOS", "7200")))
    if r.returncode:
        print(r.stderr.decode(errors="replace")[-2000:], flush=True)
        raise ErrorVideo("No se pudo procesar el video. Revisa que el archivo no esté dañado.")
    return r


@dataclass
class Info:
    dur: float
    ancho: int
    alto: int
    audio: bool


def info(p: Path) -> Info:
    r = json.loads(_correr(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(p)]).stdout)
    v = next((s for s in r["streams"] if s["codec_type"] == "video"), None)
    if not v:
        raise ErrorVideo("El archivo no contiene video.")
    an, al = int(v["width"]), int(v["height"])
    giro = next((abs(int(d["rotation"])) for d in v.get("side_data_list", []) if "rotation" in d), 0)
    if giro in (90, 270):
        an, al = al, an
    return Info(float(r["format"]["duration"]), an, al, any(s["codec_type"] == "audio" for s in r["streams"]))


def pcm(p: Path) -> np.ndarray:
    r = _correr(["ffmpeg", "-v", "error", "-t", str(MAX_SEG), "-i", str(p), "-vn", "-ac", "1", "-ar", str(HZ), "-f", "s16le", "-"])
    return np.frombuffer(r.stdout, np.int16).astype(np.float32) / 32768


def silencios(p: Path, dur: float) -> list[tuple[float, float]]:
    e = _correr(["ffmpeg", "-hide_banner", "-nostats", "-i", str(p), "-vn", "-af", "silencedetect=noise=-35dB:d=0.6", "-f", "null", "-"]).stderr.decode(errors="replace")
    ini = [max(0.0, float(x)) for x in re.findall(r"silence_start: (-?[\d.]+)", e)]
    fin = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", e)]
    return list(zip(ini, fin + [dur] * (len(ini) - len(fin))))


def transcribir(p: Path) -> list[tuple[float, float, str]]:
    try:
        from faster_whisper import WhisperModel
    except ImportError as e:
        raise ErrorVideo("Los subtítulos automáticos no están instalados en el servicio de video.") from e
    m = WhisperModel(os.getenv("WHISPER_MODELO", "small"), device=os.getenv("WHISPER_EQUIPO", "cpu"), compute_type="int8")
    seg, _ = m.transcribe(str(p), language=os.getenv("WHISPER_IDIOMA", "es"), word_timestamps=True, vad_filter=True)
    return [(w.start, w.end, w.word) for s in seg for w in s.words or []]


def procesar(dir: Path, video: Path, audio: Path | None, op: dict, transcribe=transcribir) -> tuple[Path, dict]:
    i, res = info(video), {"avisos": []}
    ent, filtro = ["-i", str(video)], []
    v, a = "0:v:0", "0:a:0" if i.audio else None
    if audio and op.get("sincronizar"):
        seg, conf = desfase(pcm(video), pcm(audio)) if i.audio else (0.0, 0.0)
        res |= {"desfaseMs": round(seg * 1000), "confianza": round(conf, 2)}
        if conf < 0.2:
            res["avisos"].append("No se pudo alinear el audio con seguridad. Se dejó el audio original de la cámara." if i.audio else "El video no trae audio de cámara: se usó el audio externo desde el inicio.")
        if conf >= 0.2 or not i.audio:
            ent += ["-i", str(audio)]
            ajuste = f"adelay={round(seg * 1000)}:all=1" if seg >= 0 else f"atrim=start={-seg:.4f},asetpts=PTS-STARTPTS"
            filtro.append(f"[1:a:0]{ajuste},apad,atrim=end={i.dur:.3f}[mezcla]")
            a = "[mezcla]"
    base = dir / "base.mkv"
    # Paso 1: audio definitivo pegado al video original, sin recomprimir la imagen.
    if a == "[mezcla]":
        _correr(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", ";".join(filtro), "-map", v, "-map", a, "-c:v", "copy", "-c:a", "pcm_s16le", str(base)])
    else:
        base = video
    # Paso 2: cortes, encuadre y subtítulos en una sola compresión.
    tr = [(0.0, i.dur)]
    if op.get("silencios"):
        if a:
            tr = tramos(silencios(base, i.dur), i.dur)
        else:
            res["avisos"].append("El video no tiene audio, así que no hay pausas que quitar.")
    dentro = sum(f - s for s, f in tr)
    an, al = i.ancho, i.alto
    vf = []
    if len(tr) > 1 or tr[0] != (0.0, i.dur):
        sel = "+".join(f"between(t,{s:.3f},{f:.3f})" for s, f in tr)
        vf += [f"select='{sel}'", "setpts=N/FRAME_RATE/TB"]
        af = f"aselect='{sel}',asetpts=N/SR/TB,"
        vf.insert(0, "fps=30")
    else:
        af = ""
    if op.get("vertical") and an * 16 > al * 9:
        vf += ["crop='trunc(ih*9/16/2)*2':ih", "scale=1080:1920:flags=lanczos", "setsar=1"]
        an, al = 1080, 1920
    else:
        vf.append("scale='trunc(iw/2)*2':'trunc(ih/2)*2'")
    if op.get("subtitulos"):
        if a:
            voz = dir / "voz.wav"
            _correr(["ffmpeg", "-v", "error", "-y", "-i", str(base), "-vn", "-af", f"{af}aresample=16000", "-ac", "1", str(voz)])
            pal = transcribe(voz)
            if pal:
                (dir / "sub.ass").write_text(ass(pal, an, al), encoding="utf-8")
                vf.append("subtitles=sub.ass")
            else:
                res["avisos"].append("No se escucharon palabras para subtitular.")
        else:
            res["avisos"].append("El video no tiene audio, así que no hay nada que subtitular.")
    sal = dir / "salida.mp4"
    guion = dir / "filtro.txt"  # en archivo: con muchos cortes no cabe en la línea de comandos
    partes = [f"[0:v:0]{','.join(vf)},format=yuv420p[v]"] + ([f"[0:a:0]{af}loudnorm=I=-14:TP=-1.5,aresample=48000[a]"] if a else [])
    guion.write_text(";".join(partes))
    _correr(["ffmpeg", "-v", "error", "-y", "-i", str(base), "-filter_complex_script", str(guion), "-map", "[v]", *(["-map", "[a]", "-c:a", "aac", "-b:a", "160k"] if a else []), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-movflags", "+faststart", str(sal)], cwd=dir)
    res |= {"segundosCortados": round(i.dur - dentro, 1), "duracion": round(info(sal).dur, 1)}
    return sal, res
