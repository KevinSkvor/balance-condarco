"""Música cálida del reel "Despedida de año 2026": piano, cuerdas y celesta, suave y luminosa.
Suena todo el reel; bajo los videos queda baja para que se escuche el sonido original.

Sólo numpy. Lee src/cierre/timeline.json: la música baja casi del todo en las tomas con video
(que llevan su audio real), crece hacia la despedida del profe Gustavo y cierra con un acorde abierto.

Uso:  python3 audio/make_audio_cierre.py   ->  public/cierre/soundtrack.wav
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
N = int(SR * TOTAL)
BEAT = 60 / 72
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
    if i >= N:
        return
    sig = sig[: N - i]
    a = (pan + 1) * np.pi / 4
    mix[0, i : i + len(sig)] += np.cos(a) * sig * gain
    mix[1, i : i + len(sig)] += np.sin(a) * sig * gain


def piano(note, dur=3.0, vel=1.0):
    t = tv(dur)
    f = midi(note)
    s = sum(a * np.sin(2 * np.pi * f * k * (1 + 0.0004 * k * k) * t) * np.exp(-t * d) for k, (a, d) in enumerate([(1, 0.9), (0.4, 1.6), (0.18, 2.8), (0.08, 4.2)], 1))
    return s * np.minimum(t / 0.006, 1) * np.clip((dur - t) / 0.4, 0, 1) * vel


def cuerdas(notes, dur, attack=1.2, release=1.4):
    t = tv(dur + release)
    vib = 1 + 0.0025 * np.sin(2 * np.pi * 5 * t)
    out = sum(np.sin(2 * np.pi * midi(n) * (1 + det) * k * np.cumsum(vib) / SR) / k**1.6 for n in notes for det in (-0.003, 0.0, 0.003) for k in range(1, 5))
    env = np.minimum(t / attack, 1) * np.clip((dur + release - t) / release, 0, 1)
    return lowpass(out, 6)[: len(t)] * env / (3 * len(notes))


def celesta(note, dur=1.8):
    t = tv(dur)
    f = midi(note)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 2.4) + 0.3 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 7)) * np.minimum(t / 0.002, 1)


# Re mayor: D – A/C# – Bm – G (y G – A al final), compás de 4 tiempos a 72 BPM
PROG = [(38, [62, 66, 69]), (37, [61, 64, 69]), (35, [59, 62, 66]), (43, [59, 62, 67])]
ARP = [0, 1, 2, 1, 2, 1, 0, 1]
MEL = [78, None, 76, 74, 76, None, 74, 73, 71, None, 73, 74, 74, None, None, None]
bar = 0
while bar * 4 * BEAT < FIN:
    t0 = bar * 4 * BEAT
    root, chord = PROG[bar % 4]
    crece = min(1.0, t0 / FIN * 1.4)
    place(cuerdas(chord + [chord[0] + 12], 4 * BEAT), t0, gain=0.35 + 0.3 * crece)
    place(piano(root - 12, 4.0, 0.7), t0, gain=0.38)
    for s in range(8):
        place(piano(chord[ARP[s]] + 12, 2.2, 0.55), t0 + s * BEAT / 2, pan=-0.3 + 0.08 * s, gain=0.2)
    if bar >= 2:
        for s in range(4):
            n = MEL[(bar % 4) * 4 + s]
            if n:
                place(piano(n, 2.5, 0.8), t0 + s * BEAT, pan=0.2, gain=0.22 * crece + 0.05)
    bar += 1
for i, n in enumerate([74, 78, 81, 86, 90]):  # entrada con el escudo
    place(celesta(n), 0.3 + i * 0.12, pan=-0.4 + i * 0.2, gain=0.08)
place(cuerdas([50, 62, 66, 69, 74], TOTAL - FIN, attack=0.6, release=0.1), FIN, gain=0.7)
place(piano(38, TOTAL - FIN, 0.8), FIN, gain=0.45)
for i, n in enumerate([74, 78, 81, 86, 90, 93]):
    place(celesta(n, 2.4), FIN + 0.3 + i * 0.12, pan=-0.5 + i * 0.2, gain=0.1)

# reverb
ir_t = tv(2.6)
for ch in range(2):
    ir = lowpass(rng.uniform(-1, 1, len(ir_t)), 5)[: len(ir_t)] * np.exp(-ir_t * 2.2)
    ir[: int(0.02 * SR)] = 0
    n2 = 1 << int(np.ceil(np.log2(N + len(ir))))
    mix[ch] += np.fft.irfft(np.fft.rfft(mix[ch], n2) * np.fft.rfft(ir / np.sqrt(np.sum(ir**2)), n2), n2)[:N] * 0.4

# nivel: baja bajo los videos (con su audio real)
nivel = np.ones(N)
for t, a, n in zip(T["tomas"], inicios, frames):
    if t.get("video"):
        i0, i1 = int(a / FPS * SR), int((a + n) / FPS * SR)
        nivel[i0:i1] = 0.3
nivel = lowpass(nivel, int(0.6 * SR))[:N]
nivel = np.pad(nivel, (0, N - len(nivel)), constant_values=1)
tt = np.arange(N) / SR
mix *= nivel * np.minimum(tt / 0.8, 1) * np.clip((TOTAL - tt) / 1.8, 0, 1)
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
mix *= 0.85 / np.max(np.abs(mix))

out = ROOT / "public" / "fiesta" / "soundtrack.wav"
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(mix.T, -1, 1) * 32767).astype("<i2").tobytes())
print(f"OK -> {out.relative_to(ROOT)}  ({TOTAL:.1f}s)")
