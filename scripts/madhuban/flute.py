"""Makes the flute for the Radha Krishna invitation from real recordings.

Recordings: VSCO 2 Community Edition by Versilian Studios, CC0 (public domain),
https://github.com/sgossner/VSCO-2-CE
Run:  python3 flute.py <VSCO-2-CE folder> <output folder>      (needs numpy, scipy, ffmpeg)
"""
import subprocess, sys, glob
import numpy as np
from scipy.signal import butter, sosfiltfilt, fftconvolve
from scipy.ndimage import map_coordinates, gaussian_filter1d

LIB, OUT = sys.argv[1], sys.argv[2]
SR = 44100
SA = 293.66


def read(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)


def pitch_track(x, about):
    """Pitch every 10 ms, searching close to the note we know was played."""
    hop, win, out = 441, 2048, []
    lags = np.arange(int(SR / (about * 1.06)), int(SR / (about * 0.94)) + 2)
    for c in range(0, len(x), hop):
        s = x[max(0, c - win):c + win]
        if len(s) < 2 * win or np.abs(s).max() < 1e-4:
            out.append(np.nan)
            continue
        ac = np.array([np.dot(s[:-l], s[l:]) for l in lags])
        k = int(np.clip(ac.argmax(), 1, len(lags) - 2))
        a, b, d = ac[k - 1:k + 2]
        out.append(SR / (lags[k] + 0.5 * (a - d) / (a - 2 * b + d)))
    t = np.array(out)
    good = ~np.isnan(t)
    t = np.interp(np.arange(len(t)), np.flatnonzero(good), t[good])
    return np.interp(np.arange(len(x)), np.arange(len(t)) * hop, gaussian_filter1d(t, 2))


class Note:
    """One recorded note, evened out, with a gentler vibrato than an orchestra uses."""

    def __init__(self, name, hz):
        x = read(f"{LIB}/Woodwinds/Flute/expvib/LDFlute_expvib_{name}.wav")
        x = sosfiltfilt(butter(4, [min(200, hz * 0.7), 9000], "bandpass", fs=SR, output="sos"), x)
        level = np.sqrt(gaussian_filter1d(x ** 2, SR * 0.022))
        on = np.flatnonzero(level > level.max() * 0.12)[0]
        x, level = x[max(0, on - 1300):], level[max(0, on - 1300):]
        body = np.median(level[SR:5 * SR])
        self.x = x / np.maximum(level, body * 0.35) ** 0.8 / body ** 0.2
        self.hz, self.track = hz, pitch_track(x, hz)

    def play(self, target, start):
        """Read the recording so that it follows the target pitch, keeping some of its own vibrato."""
        pos, at = np.empty(len(target)), start * SR
        for i in range(0, len(target), 64):
            f0 = self.track[min(int(at), len(self.track) - 1)]
            step = target[i:i + 64] / (f0 ** 0.62 * self.hz ** 0.38)
            pos[i:i + 64] = at + np.cumsum(step)
            at = pos[min(i + 63, len(target) - 1)]
        return map_coordinates(self.x, [pos], order=3, mode="constant")


BANK = [Note("C3_v1_1", 261.63), Note("E3_v1_2", 329.63), Note("A3_v1_1", 440.0), Note("C4_v1_1", 523.25), Note("E4_v1_1", 659.26)]
hz = lambda semis: SA * 2 ** (np.asarray(semis) / 12)
nearest = lambda semis: min(BANK[1:], key=lambda n: abs(np.log2(n.hz / hz(semis))))


def phrase(notes):
    """notes: (semitone, seconds, glide-in seconds). One breath, no gaps, notes joined by meend."""
    total = sum(n[1] for n in notes)
    N = int((total + 0.5) * SR)
    curve, at = np.full(N, float(notes[0][0])), 0.0
    for k, (s, long, glide) in enumerate(notes):
        a = int(at * SR)
        if k:
            g = max(1, int(glide * SR))
            ramp = 0.5 - 0.5 * np.cos(np.pi * np.clip(np.arange(N - a) / g, 0, 1))
            curve[a:] = notes[k - 1][0] + (s - notes[k - 1][0]) * ramp
        at += long
    target, out, at, fade = hz(curve), np.zeros(N), 0.0, int(0.11 * SR)
    prev = None
    for k, (s, long, glide) in enumerate(notes):
        src = nearest(s)
        a = int((at + (glide * 0.45 if k else 0)) * SR)
        if src is not prev:
            piece = src.play(target[a:], 0.0 if k == 0 else 0.9)
            if k:
                # slide the new recording by up to one cycle so the two waves line up
                old, best = out[a:a + fade], (-1e9, 0)
                for shift in range(0, int(SR / target[a]) + 1, 2):
                    c = np.dot(old, piece[shift:shift + fade])
                    best = max(best, (c, shift))
                piece = np.append(piece[best[1]:], np.zeros(best[1]))
                w = np.sin(np.linspace(0, np.pi / 2, fade)) ** 2
                out[a:a + fade] = old * (1 - w) + piece[:fade] * w
                out[a + fade:] = piece[fade:]
            else:
                out[a:] = piece
            prev = src
        at += long
    # breath: swell into the long notes, ease away at the end
    env, at = np.ones(N), 0.0
    for s, long, glide in notes:
        a, b = int(at * SR), int((at + long) * SR)
        if long > 1:
            env[a:b] *= 0.86 + 0.2 * np.sin(np.pi * np.linspace(0, 1, b - a)) ** 1.5
        else:
            env[a:b] *= 0.84
        at += long
    env = gaussian_filter1d(env, SR * 0.05)
    end = int(total * SR)
    env[end - int(0.45 * SR):] *= np.interp(np.arange(N - end + int(0.45 * SR)), [0, 0.8 * SR], [1, 0]) ** 1.6
    env[:int(0.03 * SR)] *= np.linspace(0, 1, int(0.03 * SR))
    return out * env


def hall(seconds=2.8, seed=3):
    rng = np.random.default_rng(seed)
    n = int(seconds * SR)
    ir = rng.standard_normal((2, n)) * np.exp(-np.arange(n) / SR * 6.9 / seconds)
    dark = sosfiltfilt(butter(2, 2300, "lowpass", fs=SR, output="sos"), ir)
    mix = np.exp(-np.arange(n) / SR * 5)
    ir = sosfiltfilt(butter(2, 180, "highpass", fs=SR, output="sos"), ir * mix * 0.35 + dark)
    ir *= np.clip(np.arange(n) / (0.03 * SR), 0, 1)
    return np.pad(ir, ((0, 0), (int(0.028 * SR), 0))) / np.sqrt((ir ** 2).sum(1, keepdims=True))


def save(name, x, rate):
    x = np.atleast_2d(x)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", str(len(x)), "-i", "-", "-c:a", "libmp3lame", "-b:a", rate, f"{OUT}/{name}.mp3"], input=x.T.astype(np.float32).tobytes(), check=True)


# ── the alaap that plays under the arch: raga Bhupali, slow and low ──
SONG = [
    (0.6, [(2, 0.16, 0), (4, 1.75, 0.10), (2, 0.42, 0.10), (4, 0.38, 0.09), (7, 1.95, 0.30)]),
    (5.75, [(7, 0.18, 0), (9, 0.85, 0.12), (7, 0.42, 0.10), (9, 0.45, 0.10), (12, 2.35, 0.38)]),
    (10.5, [(14, 0.32, 0), (12, 0.72, 0.12), (9, 0.80, 0.20), (7, 0.62, 0.14), (4, 1.05, 0.28), (2, 0.62, 0.14), (0, 2.70, 0.24)]),
]
LONG = 20.0
flute = np.zeros(int(LONG * SR))
for at, notes in SONG:
    p, a = phrase(notes), int(at * SR)
    p *= (0.86, 1.0, 0.82)[[x[0] for x in SONG].index(at)] / np.percentile(np.abs(p), 99.5)
    flute[a:a + len(p)] += p
# lean gently on the loud moments, so no note jumps out
loud = np.sqrt(gaussian_filter1d(flute ** 2, SR * 0.03))
usual = np.median(loud[loud > loud.max() * 0.3])
flute *= np.where(loud > usual * 0.8, (np.maximum(loud, 1e-6) / (usual * 0.8)) ** -0.6, 1)
flute /= np.abs(flute).max()
if len(sys.argv) > 3:
    np.save(sys.argv[3], flute)

harp = np.zeros_like(flute)
STRINGS = {}
for path in glob.glob(f"{LIB}/Strings/Harp/*.wav"):
    n = path.split("/")[-1]
    for name in ("D2", "A2", "D3", "C3", "G2", "E3", "B2", "F3", "D4", "A3", "E1", "G1", "D1", "A1"):
        if f"_{name}_" in n:
            STRINGS.setdefault(name, path)
STEP = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
heard = {}
for name, path in STRINGS.items():
    x = read(path)
    s = x[int(0.15 * SR):int(0.15 * SR) + 32768] * np.hanning(32768)
    ac = np.fft.irfft(np.abs(np.fft.rfft(s, 1 << 17)) ** 2)
    lo, hi = SR // 700, SR // 45
    k = lo + int(np.argmax(ac[lo:hi]))
    heard[name] = (x / np.abs(x).max(), SR / k)
print("harp", {k: round(v[1], 1) for k, v in heard.items()})


def string(freq):
    x, f0 = min(heard.values(), key=lambda v: abs(np.log2(v[1] / freq)))
    y = map_coordinates(x, [np.arange(0, len(x) - 1, freq / f0)], order=3)
    onset = np.flatnonzero(np.abs(y) > 0.05)[0]
    return y[max(0, onset - 200):]


for i, at in enumerate(np.arange(0.0, 16.5, 1.32)):
    for semis, late, loud in ([(-12, 0, 1), (-5, 0.02, 0.5)], [(-5, 0, 0.75)], [(0, 0, 0.7)], [(-5, 0, 0.6)])[i % 4]:
        y, a = string(hz(semis)), int((at + late) * SR)
        y = y[:len(harp) - a]
        harp[a:a + len(y)] += y * loud
harp = sosfiltfilt(butter(2, 3200, "lowpass", fs=SR, output="sos"), harp) * 0.17

ir = hall()
wet = np.stack([fftconvolve(flute * 0.30 + harp * 0.35, c)[:len(flute)] for c in ir])
mix = np.stack([flute * 0.72 + harp * 0.95, flute * 0.72 + harp * 1.05]) + wet
mix *= np.interp(np.arange(len(flute)) / SR, [0, LONG - 2.2, LONG - 0.05], [1, 1, 0])
save("alaap", mix * 0.8 / np.abs(mix).max(), "128k")

# ── held notes for the flute guests play, each made to loop without a seam ──
for name, semis in (("e", 2), ("a", 7), ("d", 12), ("ee", 14)):
    src = nearest(semis)
    x = src.play(np.full(int(7.2 * SR), hz(semis)), 0.0)
    a, b, n = int(1.6 * SR), int(5.6 * SR), int(0.35 * SR)
    ref = x[a - n:a]
    shift = max(range(-400, 401), key=lambda d: np.dot(ref, x[b - n + d:b + d]))
    b += shift
    w = 0.5 - 0.5 * np.cos(np.pi * np.arange(n) / n)
    x[b - n:b] = x[b - n:b] * (1 - w) + ref * w
    x = np.concatenate([x[:b], x[a:a + int(0.4 * SR)]])
    x[:900] *= np.linspace(0, 1, 900)
    x *= 0.7 / np.abs(x).max()
    save(f"note-{name}", x, "80k")
    print(name, "loop length", round((b - a) / SR, 6))
