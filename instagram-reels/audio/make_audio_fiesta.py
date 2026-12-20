"""Música del reel "Despedida de año 2026": bien alegre y divertida, ritmo de cumbia-pop a 100 BPM.

Composición original: güiro y cencerro marcando el contratiempo, bajo saltarín, teclado "acordeón"
con la melodía, acordes en staccato, palmas y algún "¡hey!" de bronces sintéticos en los cambios.
Sólo numpy. Lee src/fiesta/timeline.json: bajo los videos queda baja (suena el audio original).

Uso:  python3 audio/make_audio_fiesta.py   ->  public/fiesta/soundtrack.wav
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
BEAT = 60 / 100
rng = np.random.default_rng(1219)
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


def acordeon(n, d):
    t = tv(d)
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.5 * t)
    ph = 2 * np.pi * midi(n) * np.cumsum(vib) / SR
    s = sum(np.sign(np.sin(ph * (1 + det))) * 0.5 + np.sin(ph * 2 * (1 + det)) * 0.3 for det in (-0.004, 0.004))
    s = lowpass(s, 7)[: len(t)]
    return s * np.minimum(t / 0.015, 1) * np.clip((d - t) / 0.05, 0, 1) * 0.5


def tecla(notes, d=0.16):
    t = tv(d)
    s = sum(np.sin(2 * np.pi * midi(n) * t) + 0.4 * np.sin(4 * np.pi * midi(n) * t) for n in notes) / len(notes)
    return s * np.exp(-t * 18) * np.minimum(t / 0.003, 1)


def bajo(n, d):
    t = tv(d)
    s = np.sin(2 * np.pi * midi(n) * t) + 0.25 * np.sin(4 * np.pi * midi(n) * t)
    return s * np.minimum(t / 0.004, 1) * np.exp(-t * 5)


def guiro():
    t = tv(0.12)
    r = rng.uniform(-1, 1, len(t)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 70 * t)))
    return (r - lowpass(r, 3)[: len(t)]) * np.exp(-t * 25)


def cencerro():
    t = tv(0.25)
    return (np.sign(np.sin(2 * np.pi * 562 * t)) + np.sign(np.sin(2 * np.pi * 845 * t))) * np.exp(-t * 22) * 0.4


def kick():
    t = tv(0.3)
    return np.sin(2 * np.pi * (50 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 10)


def palma():
    t = tv(0.2)
    r = rng.uniform(-1, 1, len(t))
    return sum(r * np.exp(-(t - d) * 35) * (t >= d) for d in (0, 0.011, 0.023)) * 0.5


def bronces(notes, d=0.35):
    t = tv(d)
    s = sum(2 * ((midi(n) * t) % 1) - 1 for n in notes) / len(notes)
    s = lowpass(s, 5)[: len(t)]
    return s * np.minimum(t / 0.02, 1) * np.exp(-t * 4)


# Do mayor: C – F – G – C / Am – F – G – C
PROG = [(48, [60, 64, 67]), (41, [60, 65, 69]), (43, [59, 62, 67]), (48, [60, 64, 67]),
        (45, [60, 64, 69]), (41, [60, 65, 69]), (43, [59, 62, 67]), (48, [60, 64, 67])]
MEL = [76, 76, 77, 79, 79, 77, 76, 74, 72, 72, 74, 76, 76, None, 74, None,
       76, 76, 77, 79, 81, 79, 77, 76, 74, 74, 76, 74, 72, None, None, None]
bar = 0
while bar * 4 * BEAT < TOTAL - 2.2:
    t0 = bar * 4 * BEAT
    root, ch = PROG[bar % 8]
    for b in range(4):
        tb = t0 + b * BEAT
        place(kick(), tb, gain=0.55 if b % 2 == 0 else 0.35)
        place(guiro(), tb, pan=-0.35, gain=0.16)
        place(guiro(), tb + BEAT / 2, pan=-0.35, gain=0.22)
        place(cencerro(), tb + BEAT / 2, pan=0.4, gain=0.12)
        place(tecla([n + 12 for n in ch]), tb + BEAT / 2, pan=0.25, gain=0.28)
        if b % 2:
            place(palma(), tb, pan=0.1, gain=0.25)
        place(bajo(root - 12 if b % 2 == 0 else root - 5, BEAT * 0.9), tb, gain=0.45)
    for k in range(8):
        n = MEL[((bar % 4) * 8 + k) % len(MEL)]
        if n and (bar // 4) % 2 == 1:
            place(acordeon(n, BEAT * 0.46), t0 + k * BEAT / 2, pan=-0.1, gain=0.22)
    if bar % 8 == 0 and bar:
        place(bronces([72, 76, 79]), t0 - BEAT / 2, gain=0.22)
    bar += 1

# final: acorde de bronces y cencerro
place(bronces([60, 64, 67, 72], 2.0), TOTAL - 2.2, gain=0.35)
place(kick(), TOTAL - 2.2, gain=0.8)

# nivel: baja bajo los videos (suena el audio original) y sube hacia el cierre
nivel = np.ones(N)
for t, a, n in zip(T["tomas"], inicios, frames):
    if t.get("video"):
        nivel[int(a / FPS * SR) : int((a + n) / FPS * SR)] = 0.3
nivel = lowpass(nivel, int(0.3 * SR))[:N]
nivel = np.pad(nivel, (0, N - len(nivel)), constant_values=1)
tt = np.arange(N) / SR
mix *= nivel * np.minimum(tt / 0.3, 1) * np.clip((TOTAL - tt) / 1.5, 0, 1)
mix = np.tanh(mix * 1.3) / np.tanh(1.3)
mix *= 0.9 / np.max(np.abs(mix))

out = ROOT / "public" / "fiesta" / "soundtrack.wav"
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(mix.T, -1, 1) * 32767).astype("<i2").tobytes())
print(f"OK -> {out.relative_to(ROOT)}  ({TOTAL:.1f}s)")
