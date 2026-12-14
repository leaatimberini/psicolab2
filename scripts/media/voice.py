"""Genera las voces y las marcas de tiempo a partir del guion local."""
import io
import hashlib
import json
import re
import subprocess
import wave
from pathlib import Path

import imageio_ffmpeg
from piper_tts import PiperVoice, SynthesisConfig

base = Path("tmp/media")
out = Path("public/media")
data = json.loads((base / "input.json").read_text(encoding="utf-8"))
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
(base / "ffmpeg.txt").write_text(ffmpeg, encoding="utf-8")
model = base / "es_AR-daniela-high.onnx"
voice = PiperVoice.load(model)
voice.session.set_providers(["CPUExecutionProvider"])
config = SynthesisConfig(length_scale=1.07, noise_scale=.43, noise_w_scale=.5, sentence_silence=.19)
hz = voice.config.sample_rate
fps = 15
assert hz % fps == 0

def speak(text):
    for word, replace in {
        "URSS": "Unión Soviética", "MIT": "eme i te", " ms": " milisegundos",
        "ZDP": "zona de desarrollo próximo", "Kuhn": "Kun", "Vygotsky": "Vigótski",
        "Wertsch": "Vertch", "Piaget": "Piazhé", "1956": "mil novecientos cincuenta y seis",
        "1920": "mil novecientos veinte", "«": "", "»": "", "…": ". ",
    }.items():
        text = text.replace(word, replace)
    text = re.sub(r" +", " ", text)
    cache = base / (hashlib.sha1((text + str(config)).encode()).hexdigest() + ".wav")
    if not cache.exists():
        buffer = io.BytesIO()
        with wave.open(buffer, "wb") as f:
            voice.synthesize_wav(text, f, syn_config=config)
        cache.write_bytes(buffer.getvalue())
    with wave.open(str(cache), "rb") as f:
        return f.readframes(f.getnframes())

def pause(sec):
    return bytes(round(sec * hz) * 2)

def wav(path, raw):
    with wave.open(str(path), "wb") as f:
        f.setparams((1, 2, hz, 0, "NONE", "NONE"))
        f.writeframes(raw)

def at(sec):
    ms = round(sec*1000)
    return f"00:{ms//60000:02}:{ms//1000%60:02}.{ms%1000:03}"

times = []
for clip in data["clips"]:
    key = "m" + str(clip["id"])
    raw = bytearray()
    starts = []
    vtt = ["WEBVTT", ""]
    for i, frame in enumerate(clip["frames"]):
        line = frame["line"]
        start = len(raw) / (2 * hz)
        starts.append(round(start, 3))
        raw += pause(.24) + speak(line) + pause(.32)
        raw += bytes(-len(raw) % (2 * (hz // fps)))
        end = len(raw) / (2 * hz)
        vtt.extend([f"{at(start)} --> {at(end)}", line, ""])
        print(key, i+1, round(end, 2), flush=True)
    wav(base / (key + ".wav"), raw)
    times.append(starts + [round(end, 3)])
    (out / (key + ".vtt")).write_text("\n".join(vtt), encoding="utf-8")
Path("src/content/timing.json").write_text(json.dumps(times), encoding="utf-8")

lessons = {}
for lesson in data["lessons"]:
    key = lesson["id"]
    first = pause(.15) + speak(lesson["easy"]) + pause(.32)
    raw = first + speak("Por ejemplo. " + lesson["example"]) + pause(.25)
    wav(base / "lesson.wav", raw)
    subprocess.run([ffmpeg, "-v", "error", "-y", "-i", str(base / "lesson.wav"),
                    "-codec:a", "libmp3lame", "-b:a", "56k", str(out / ("a" + key + ".mp3"))],
                    check=True)
    lessons[key] = [round(len(x) / (hz * 2), 2) for x in (first, raw)]
    print(key, lessons[key], flush=True)
Path("src/content/audio.json").write_text(json.dumps(lessons), encoding="utf-8")
