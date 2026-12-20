"""Música del reel "Despedida de año 2026": dance/EDM de festival, bien arriba, 126 BPM (composición original).

Estilo "big room": bombo en negras, bajo en contratiempo con bombeo, acordes supersaw, piano house
en los versos, subidas con redoble y barrido antes de cada "drop", y aplausos. Sólo numpy.
Lee src/fiesta/timeline.json: bajo los videos queda baja (suena el audio original).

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
BEAT = 60 / 126
BAR = 4 * BEAT
rng = np.random.default_rng(2027)
mix = np.zeros((2, N))


def tv(d):
    return np.arange(int(d * SR)) / SR


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def lowpass(x, w):
    w = max(1, int(w))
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


def supersaw(notes, d, brillo=3):
    t = tv(d)
    s = sum(saw(midi(n) * (1 + det), t + rng.uniform(0, 1)) for n in notes for det in (-0.012, -0.006, 0, 0.006, 0.012))
    s = lowpass(s, brillo)[: len(t)] / (5 * len(notes))
    return s * np.minimum(t / 0.01, 1) * np.clip((d - t) / 0.03, 0, 1)


def piano(notes, d=0.3):
    t = tv(d)
    s = sum(np.sin(2 * np.pi * midi(n) * t) + 0.5 * np.sin(4 * np.pi * midi(n) * t) * np.exp(-t * 8) for n in notes) / len(notes)
    return s * np.exp(-t * 6) * np.minimum(t / 0.003, 1)


def kick():
    t = tv(0.35)
    return np.tanh(2.2 * np.sin(2 * np.pi * (45 + 140 * np.exp(-t * 32)) * t)) * np.exp(-t * 8)


def clap():
    t = tv(0.25)
    r = rng.uniform(-1, 1, len(t))
    r = r - lowpass(r, 2)[: len(t)]
    return sum(r * np.exp(-(t - d) * 30) * (t >= d) for d in (0, 0.01, 0.02)) * 0.7


def hat(d=0.06):
    t = tv(d)
    r = rng.uniform(-1, 1, len(t))
    return (r - lowpass(r, 2)[: len(t)]) * np.exp(-t * 60)


def bajo(n, d):
    t = tv(d)
    s = saw(midi(n), t) * 0.6 + np.sin(2 * np.pi * midi(n) * t)
    return lowpass(s, 10)[: len(t)] * np.minimum(t / 0.004, 1) * np.clip((d - t) / 0.02, 0, 1)


def riser(d):
    t = tv(d)
    r = rng.uniform(-1, 1, len(t))
    hp = r - lowpass(r, 6)[: len(t)]
    return hp * (t / d) ** 2 * 0.8


def redoble(d):
    out = np.zeros(int(d * SR))
    n = 0
    while True:
        k = d * (1 - 0.5 ** (n / 4 + 1))
        if k > d - 0.03:
            break
        c = clap()[: len(out) - int(k * SR)]
        out[int(k * SR) : int(k * SR) + len(c)] += c * (0.4 + 0.6 * k / d)
        n += 1
    return out


# La menor: Am – F – C – G (la progresión de los himnos de pista)
PROG = [(45, [69, 72, 76]), (41, [69, 72, 77]), (48, [67, 72, 76]), (43, [67, 71, 74])]
LEAD = [81, 81, 79, 76, 76, None, 79, 81, 84, 83, 81, 79, 79, None, 76, None]
# secciones de 8 compases: verso (piano), subida, drop
bar = 0
while bar * BAR < TOTAL - 2.5:
    t0 = bar * BAR
    root, ch = PROG[bar % 4]
    seccion = ((bar // 8) + 2) % 3  # arranca en drop; luego verso, subida, drop
    if seccion == 0:
        for b in range(4):
            place(kick(), t0 + b * BEAT, gain=0.7)
            place(hat(), t0 + b * BEAT + BEAT / 2, pan=0.3, gain=0.18)
            for o in (0, 0.75, 1.5, 2.5, 3.25):
                if b == 0:
                    place(piano([n + 12 for n in ch]), t0 + o * BEAT, pan=-0.15, gain=0.32)
        place(bajo(root - 12, BEAT * 3.5), t0, gain=0.3)
    elif seccion == 1:
        prog = (bar % 8) / 8
        for b in range(4):
            place(kick(), t0 + b * BEAT, gain=0.6 * (1 - prog * 0.6))
            place(clap(), t0 + b * BEAT, gain=0.2 + 0.3 * prog)
        place(supersaw([n + 12 for n in ch], BAR, brillo=12 - 9 * prog), t0, gain=0.22 + 0.15 * prog)
        if bar % 8 == 4:
            place(riser(4 * BAR), t0, gain=0.35)
            place(redoble(4 * BAR), t0, gain=0.45)
    else:
        for b in range(4):
            tb = t0 + b * BEAT
            place(kick(), tb, gain=0.95)
            place(bajo(root - 12, BEAT * 0.45), tb + BEAT / 2, gain=0.55)
            place(hat(0.05), tb + BEAT / 2, pan=0.3, gain=0.25)
            place(hat(0.03), tb + BEAT / 4, pan=-0.3, gain=0.1)
            place(hat(0.03), tb + 3 * BEAT / 4, pan=-0.3, gain=0.1)
            if b % 2:
                place(clap(), tb, gain=0.45)
            # acordes supersaw "con bombeo" en corcheas
            place(supersaw([n + 12 for n in ch] + [ch[0] + 24], BEAT * 0.42, brillo=2), tb + BEAT / 2, gain=0.33)
        for k in range(8):
            n = LEAD[((bar % 2) * 8 + k)]
            if n:
                place(supersaw([n], BEAT * 0.45, brillo=2), t0 + k * BEAT / 2, pan=0.1, gain=0.22)
    bar += 1

# final: acorde grande
place(supersaw([57, 64, 69, 72, 76, 81], 2.5, brillo=3), TOTAL - 2.5, gain=0.5)
place(kick(), TOTAL - 2.5, gain=1.0)

# reverb corta
ir_t = tv(1.2)
for chn in range(2):
    ir = lowpass(rng.uniform(-1, 1, len(ir_t)), 4)[: len(ir_t)] * np.exp(-ir_t * 5)
    n2 = 1 << int(np.ceil(np.log2(N + len(ir))))
    mix[chn] += np.fft.irfft(np.fft.rfft(mix[chn], n2) * np.fft.rfft(ir / np.sqrt(np.sum(ir**2)), n2), n2)[:N] * 0.2

nivel = np.ones(N)
for t, a, n in zip(T["tomas"], inicios, frames):
    if t.get("video"):
        nivel[int(a / FPS * SR) : int((a + n) / FPS * SR)] = 0.3
nivel = lowpass(nivel, int(0.3 * SR))[:N]
nivel = np.pad(nivel, (0, N - len(nivel)), constant_values=1)
tt = np.arange(N) / SR
mix *= nivel * np.minimum(tt / 0.3, 1) * np.clip((TOTAL - tt) / 1.5, 0, 1)
mix = np.tanh(mix * 1.5) / np.tanh(1.5)
mix *= 0.9 / np.max(np.abs(mix))

out = ROOT / "public" / "fiesta" / "soundtrack.wav"
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(mix.T, -1, 1) * 32767).astype("<i2").tobytes())
print(f"OK -> {out.relative_to(ROOT)}  ({TOTAL:.1f}s)")
