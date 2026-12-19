"""Música del reel "Despedida de año 2026": pop muy alegre y bailable, 124 BPM, en Sol mayor.

Distinta a las anteriores: progresión vi–IV–I–V en Do, arpegio pulsado en semicorcheas,
pad con bombeo (sidechain), bajo en contratiempo, bombo en negras, palmas en 2 y 4,
platillos y un barrido que sube antes de cada foto. Sólo numpy. Lee src/gala/timeline.json:
bajo los videos queda en silencio (suena su audio real).

Uso:  python3 audio/make_audio_gala.py   ->  public/gala/soundtrack.wav
"""

import json
import pathlib
import wave

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
T = json.loads((ROOT / "src" / "fiesta" / "timeline.json").read_text())
SR = 44100
FPS = T["fps"]
frames = [round(t["seg"] * FPS) for t in T["tomas"]]
inicios = np.cumsum([0] + frames[:-1])
FIN = (inicios[-1] + frames[-1]) / FPS
TOTAL = FIN + T["cierre"]
FIN_VIDEOS = max((a + n) / FPS for t, a, n in zip(T["tomas"], inicios, frames) if t.get("video"))
N = int(SR * TOTAL)
BEAT = 60 / 124
rng = np.random.default_rng(2026)
mix = np.zeros((2, N))


def tv(d):
    return np.arange(int(d * SR)) / SR


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def lowpass(x, w):
    c = np.cumsum(np.concatenate([np.zeros(w), x]))
    return (c[w:] - c[:-w]) / w


def place(sig, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= N or i < 0:
        return
    sig = sig[: N - i]
    a = (pan + 1) * np.pi / 4
    mix[0, i : i + len(sig)] += np.cos(a) * sig * gain
    mix[1, i : i + len(sig)] += np.sin(a) * sig * gain


def saw(f, t):
    return 2 * ((f * t) % 1) - 1


def pluck(n, d=0.25):
    t = tv(d)
    s = sum(saw(midi(n) * (1 + det), t) for det in (-0.004, 0.004)) / 2
    return lowpass(s, 4)[: len(t)] * np.exp(-t * 14) * np.minimum(t / 0.003, 1)


def pad(notes, d):
    t = tv(d)
    s = sum(saw(midi(n) * (1 + det), t) for n in notes for det in (-0.006, 0, 0.006))
    s = lowpass(s, 18)[: len(t)] / (3 * len(notes))
    bombeo = 0.35 + 0.65 * np.minimum(((t % BEAT) / (BEAT * 0.55)), 1) ** 1.5
    return s * bombeo * np.minimum(t / 0.05, 1) * np.clip((d - t) / 0.1, 0, 1)


def bajo(n, d):
    t = tv(d)
    s = np.sin(2 * np.pi * midi(n) * t) + 0.3 * np.sin(4 * np.pi * midi(n) * t)
    return s * np.minimum(t / 0.005, 1) * np.exp(-t * 6)


def kick():
    t = tv(0.4)
    return np.sin(2 * np.pi * (45 + 120 * np.exp(-t * 35)) * t) * np.exp(-t * 7)


def palmas():
    t = tv(0.25)
    ruido = lowpass(rng.uniform(-1, 1, len(t)), 2)[: len(t)]
    return sum(ruido * np.exp(-(t - d) * 30) * (t >= d) for d in (0, 0.01, 0.022)) * 0.5


def hat(d=0.05):
    t = tv(d)
    r = rng.uniform(-1, 1, len(t))
    return (r - lowpass(r, 3)[: len(t)]) * np.exp(-t * 70)


def platillo():
    t = tv(2.0)
    r = rng.uniform(-1, 1, len(t))
    return (r - lowpass(r, 4)[: len(t)]) * np.exp(-t * 2.2) * 0.6


def barrido(d):
    t = tv(d)
    r = rng.uniform(-1, 1, len(t))
    w = np.linspace(40, 2, len(t)).astype(int)
    out = np.array([0.0] * len(t))
    c = np.cumsum(np.concatenate([[0], r]))
    idx = np.arange(len(t))
    lo = np.maximum(idx - w, 0)
    out = (c[idx + 1] - c[lo]) / (idx + 1 - lo)
    return out * (t / d) ** 2 * 1.5


# vi – IV – I – V en Do: Am, F, C, G
PROG = [(43, [67, 71, 74]), (38, [66, 69, 74]), (40, [67, 71, 76]), (36, [67, 72, 76])]
ARP = [0, 1, 2, 1, 0, 2, 1, 2]
bar = 0
while bar * 4 * BEAT < TOTAL - 2.0:
    t0 = bar * 4 * BEAT
    root, chord = PROG[bar % 4]
    place(pad(chord + [chord[0] - 12], 4 * BEAT), t0, gain=0.5)
    for s in range(16):
        place(pluck(chord[ARP[s % 8]] + (12 if s % 4 == 3 else 0)), t0 + s * BEAT / 4, pan=0.35 * np.sin(s), gain=0.16)
    for b in range(4):
        tb = t0 + b * BEAT
        place(kick(), tb, gain=0.8)
        place(bajo(root - 12, BEAT / 2), tb + BEAT / 2, gain=0.42)
        place(hat(), tb + BEAT / 2, pan=0.3, gain=0.18)
        place(hat(0.03), tb + BEAT / 4, pan=-0.3, gain=0.07)
        place(hat(0.03), tb + 3 * BEAT / 4, pan=-0.3, gain=0.07)
        if b in (1, 3):
            place(palmas(), tb, pan=0.1, gain=0.35)
    if bar % 4 == 0:
        place(platillo(), t0, gain=0.18)
    bar += 1

def silbido(n, d):
    t = tv(d)
    vib = 1 + 0.006 * np.sin(2 * np.pi * 6 * t)
    s = np.sin(2 * np.pi * midi(n) * np.cumsum(vib) / SR) + 0.15 * np.sin(4 * np.pi * midi(n) * np.cumsum(vib) / SR)
    return s * np.minimum(t / 0.02, 1) * np.clip((d - t) / 0.06, 0, 1)


MEL = [83, 81, 79, 81, 83, 83, 83, None, 81, 81, 81, None, 83, 86, 86, None,
       83, 81, 79, 81, 83, 83, 83, 83, 81, 81, 83, 81, 79, None, None, None]
mb = 0
while mb * BEAT / 2 < FIN:
    n = MEL[mb % len(MEL)]
    if n and (mb // 32) % 2 == 0:
        place(silbido(n, BEAT * 0.45), mb * BEAT / 2, pan=0.15, gain=0.14)
    mb += 1

# barrido + platillo en cada foto que viene después de un video, y antes del cierre
for k, (t, a) in enumerate(zip(T["tomas"], inicios)):
    if k and t.get("foto") and T["tomas"][k - 1].get("video"):
        place(barrido(1.2), a / FPS - 1.2, gain=0.12)
        place(platillo(), a / FPS, gain=0.25)
place(barrido(1.6), FIN_VIDEOS - 1.6, gain=0.35)
place(platillo(), FIN_VIDEOS, gain=0.45)
place(kick(), FIN_VIDEOS, gain=0.9)
place(platillo(), FIN, gain=0.3)
place(kick(), FIN, gain=0.9)
# acorde final, abierto, en los últimos 2 segundos
place(pad([55, 59, 62, 67, 71], 2.0), TOTAL - 2.0, gain=0.8)
place(platillo(), TOTAL - 2.0, gain=0.3)

# reverb corta
ir_t = tv(1.4)
for ch in range(2):
    ir = lowpass(rng.uniform(-1, 1, len(ir_t)), 4)[: len(ir_t)] * np.exp(-ir_t * 4)
    n2 = 1 << int(np.ceil(np.log2(N + len(ir))))
    mix[ch] += np.fft.irfft(np.fft.rfft(mix[ch], n2) * np.fft.rfft(ir / np.sqrt(np.sum(ir**2)), n2), n2)[:N] * 0.25

# silencio bajo los videos (suena su audio real), con fundidos cortos
nivel = np.ones(N)
for t, a, n in zip(T["tomas"], inicios, frames):
    if t.get("video"):
        nivel[int(a / FPS * SR) : int((a + n) / FPS * SR)] = 0.3
# en el último segundo y medio de la tira de gorras la música ya empieza a subir hacia el cierre
i_fin = int(FIN_VIDEOS * SR)
nivel[i_fin - int(1.5 * SR) : i_fin] = np.linspace(0.3, 1.0, int(1.5 * SR))
nivel = lowpass(nivel, int(0.3 * SR))[:N]
nivel = np.pad(nivel, (0, N - len(nivel)), constant_values=1)
tt = np.arange(N) / SR
mix *= nivel * np.minimum(tt / 0.3, 1) * np.clip((TOTAL - tt) / 1.5, 0, 1)
mix = np.tanh(mix * 1.4) / np.tanh(1.4)
mix *= 0.9 / np.max(np.abs(mix))

out = ROOT / "public" / "fiesta" / "soundtrack.wav"
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(mix.T, -1, 1) * 32767).astype("<i2").tobytes())
print(f"OK -> {out.relative_to(ROOT)}  ({TOTAL:.1f}s)")
