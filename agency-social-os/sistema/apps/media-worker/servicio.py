"""Servicio de video. Recibe archivos, los edita en segundo plano y entrega el resultado. No conoce la base de datos."""
import hmac, json, os, shutil, tempfile, threading, time, uuid
from concurrent.futures import ThreadPoolExecutor
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import Depends, FastAPI, File, Form, Header, HTTPException, UploadFile
from fastapi.responses import FileResponse

from edicion import ErrorVideo, procesar

SECRETO = os.environ["SECRETO"]
VIDA = 6 * 3600
cola = ThreadPoolExecutor(max_workers=int(os.getenv("TRABAJOS_A_LA_VEZ", "1")))
trabajos: dict[str, dict] = {}
cerrojo = threading.Lock()


def limpiar() -> None:
    with cerrojo:
        for k, t in list(trabajos.items()):
            if t["estado"] in ("listo", "error") and time.time() - t["fin"] > VIDA:
                shutil.rmtree(t["dir"], ignore_errors=True)
                del trabajos[k]


def autorizado(authorization: str = Header("")) -> None:
    if not hmac.compare_digest(authorization.encode(), f"Bearer {SECRETO}".encode()):
        raise HTTPException(401, "No autorizado")


@asynccontextmanager
async def vida(_: FastAPI):
    yield
    cola.shutdown(wait=False, cancel_futures=True)


app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None, lifespan=vida)


@app.get("/salud")
def salud() -> dict:
    return {"ok": True}


def _hacer(k: str, d: Path, video: Path, audio: Path | None, op: dict) -> None:
    t = trabajos[k]
    t["estado"] = "procesando"
    try:
        t["salida"], t["resultado"] = procesar(d, video, audio, op)
        t["estado"] = "listo"
    except ErrorVideo as e:
        t |= {"estado": "error", "error": str(e)}
    except Exception as e:  # el detalle queda en el registro; a la persona, un mensaje claro
        print(f"trabajo {k}: {e!r}", flush=True)
        t |= {"estado": "error", "error": "El servicio de video falló. Inténtalo de nuevo."}
    t["fin"] = time.time()


@app.post("/trabajos", dependencies=[Depends(autorizado)], status_code=202)
def crear(video: UploadFile = File(), audio: UploadFile | None = File(None), opciones: str = Form("{}")) -> dict:
    limpiar()
    op = json.loads(opciones)
    k, d = str(uuid.uuid4()), Path(tempfile.mkdtemp(prefix="aso-"))
    rutas: list[Path | None] = []
    for nombre, f in (("video", video), ("audio", audio)):
        if f is None:
            rutas.append(None)
            continue
        with open(d / nombre, "wb") as s:
            shutil.copyfileobj(f.file, s)
        rutas.append(d / nombre)
    trabajos[k] = {"estado": "en_cola", "dir": d}
    cola.submit(_hacer, k, d, rutas[0], rutas[1], op)
    return {"id": k}


def _buscar(k: str) -> dict:
    if k not in trabajos:
        raise HTTPException(404, "Ese trabajo no existe")
    return trabajos[k]


@app.get("/trabajos/{k}", dependencies=[Depends(autorizado)])
def ver(k: str) -> dict:
    t = _buscar(k)
    return {c: t[c] for c in ("estado", "error", "resultado") if c in t}


@app.get("/trabajos/{k}/salida", dependencies=[Depends(autorizado)])
def salida(k: str) -> FileResponse:
    t = _buscar(k)
    if t["estado"] != "listo":
        raise HTTPException(409, "Todavía no está listo")
    return FileResponse(t["salida"], media_type="video/mp4")


@app.delete("/trabajos/{k}", dependencies=[Depends(autorizado)], status_code=204)
def borrar(k: str) -> None:
    t = _buscar(k)
    if t["estado"] in ("listo", "error"):
        shutil.rmtree(t["dir"], ignore_errors=True)
        trabajos.pop(k, None)
