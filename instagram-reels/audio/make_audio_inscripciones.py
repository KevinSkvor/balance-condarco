"""Música de la pieza "Inscripciones abiertas 2027" (12 s): alegre y luminosa, 120 BPM,
marimba en arpegio, bajo redondo, bombo suave, palmas y un "ding" en cada aparición
(escudo, título, cada foto y la web). Sólo numpy.

Uso:  python3 audio/make_audio_inscripciones.py   ->  public/vacantes/soundtrack.wav
"""

import pathlib
import wave

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 44100
TOTAL = 12.0
N = int(SR * TOTAL)
BEAT = 0.5
rng = np.random.default_rng(27)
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


def marimba(n, d=0.5):
    t = tv(d)
    f = midi(n)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 30)) * np.exp(-t * 7) * np.minimum(t / 0.002, 1)


def ding(n):
    t = tv(1.6)
    f = midi(n)
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 5)) * np.exp(-t * 2.5)


def bajo(n, d):
    t = tv(d)
    return np.sin(2 * np.pi * midi(n) * t) * np.exp(-t * 4) * np.minimum(t / 0.01, 1)


def kick():
    t = tv(0.3)
    return np.sin(2 * np.pi * (50 + 80 * np.exp(-t * 30)) * t) * np.exp(-t * 10)


def palma():
    t = tv(0.2)
    r = rng.uniform(-1, 1, len(t))
    return sum(r * np.exp(-(t - d) * 40) * (t >= d) for d in (0, 0.012, 0.024)) * 0.5


PROG = [(48, [60, 64, 67]), (45, [60, 64, 69]), (41, [60, 65, 69]), (43, [62, 67, 71])]
ARP = [0, 1, 2, 1, 0, 2, 1, 2]
bar = 0
while bar * 4 * BEAT < TOTAL - 2:
    t0 = bar * 4 * BEAT
    root, ch = PROG[bar % 4]
    for s in range(8):
        place(marimba(ch[ARP[s]] + 12), t0 + s * BEAT / 2, pan=-0.3 + 0.08 * s, gain=0.28)
    for b in range(4):
        tb = t0 + b * BEAT
        place(kick(), tb, gain=0.45)
        if b % 2:
            place(palma(), tb, gain=0.18)
        place(bajo(root - 12, BEAT), tb, gain=0.3)
    bar += 1
# dings en cada aparición (frames a 30 fps)
for fr, n in [(4, 84), (26, 79), (52, 88), (78, 84), (100, 88), (122, 91), (175, 96), (196, 91)]:
    place(ding(n), fr / 30, pan=0.2, gain=0.16)
# acorde final
t = tv(2.2)
fin = sum(np.sin(2 * np.pi * midi(n) * t) for n in (60, 64, 67, 72, 76)) * np.exp(-t * 1.5) / 5
place(fin, TOTAL - 2.2, gain=0.8)

tt = np.arange(N) / SR
mix *= np.minimum(tt / 0.2, 1) * np.clip((TOTAL - tt) / 1.0, 0, 1)
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
mix *= 0.85 / np.max(np.abs(mix))
out = ROOT / "public" / "vacantes" / "soundtrack.wav"
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(mix.T, -1, 1) * 32767).astype("<i2").tobytes())
print(f"OK -> {out.relative_to(ROOT)}")
