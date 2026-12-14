"""Empaqueta el motor de reconocimiento opcional sin cargar código externo en el sitio."""
import base64
import hashlib
import io
import re
import tarfile
import urllib.request
import zipfile
from pathlib import Path

dest = Path("public/voz")
dest.mkdir(exist_ok=True)
cache = Path("tmp/asr")
cache.mkdir(parents=True, exist_ok=True)

def artifact(name, url, digest):
    path = cache / name
    if not path.exists():
        urllib.request.urlretrieve(url, path)
    if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
        raise ValueError(f"Contenido inesperado en {name}")
    return path

engine = artifact("vosk-browser-0.0.8.tgz",
    "https://registry.npmjs.org/vosk-browser/-/vosk-browser-0.0.8.tgz",
    "fd16fc7e64c935d7a79cf07c8f67d84232b6485376a59144af8a234979a9a4b4")
with tarfile.open(engine) as library:
    source = library.extractfile("package/dist/vosk.js").read()
    encoded = re.search(rb"var WorkerFactory = createBase64WorkerFactory\('([^']+)'", source)
    worker = base64.b64decode(encoded.group(1))
    (dest / "vosk-0.0.8.js").write_bytes(worker)

model = artifact("es.zip", "https://alphacephei.com/vosk/models/vosk-model-small-es-0.42.zip",
    "09b239888f633ef2f0b4e09736e3d9936acfd810bc65d53fad45261762c6511f")
with zipfile.ZipFile(model) as archive, tarfile.open(dest / "es-0.42.tar.gz", "w:gz", format=tarfile.GNU_FORMAT) as bundle:
    for member in archive.infolist():
        entry = tarfile.TarInfo("model/" + member.filename.split("/", 1)[1])
        if member.is_dir():
            entry.type = tarfile.DIRTYPE
            entry.mode = 0o755
            bundle.addfile(entry)
            continue
        payload = archive.read(member)
        entry.size = len(payload)
        bundle.addfile(entry, io.BytesIO(payload))
