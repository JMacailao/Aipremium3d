#!/usr/bin/env python3
"""SFX track of "Ilaw na Tubig-Alat" (03_salt_lamp). Real CC0 / CC BY recordings (Openverse, in
public/03_salt_lamp/sfx_sources/, credits in CREDITS.md there) placed on story moments taken from the REAL word timings
(words.json + timeline.ts), ducked up to 5 dB under the narrator (if voice.wav exists).
Writes public/03_salt_lamp/sfx.wav (48 kHz stereo, voice length) and sfx_cues.json beside this file.
usage (from the code folder):  python src/videos/03_salt_lamp/sfx_cues.py [--gaps]
--gaps lists the pauses in the narration (good spots for a sound under a voice).
For your own story: copy this file, change ID, the sound files and the "story accents" block (T(shot, word) = time of a word)."""
import json, re, subprocess, sys, random
import numpy as np
SR = 48000
import os
ID = '03_salt_lamp'
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..')).replace(os.sep, '/')
A = ROOT + f'/public/{ID}/sfx_sources/'
W = json.load(open(ROOT + f'/public/{ID}/words.json', encoding='utf-8'))
ts = open(ROOT + f'/src/videos/{ID}/timeline.ts', encoding='utf-8').read()
SHOT = json.loads(re.search(r'SHOT_REAL[^=]*= (\{.*?\});', ts).group(1))
END = float(re.search(r'END_REAL = ([0-9.]+)', ts).group(1))
order = sorted(SHOT, key=SHOT.get)
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())

def T(shot, word, n=1, edge='s'):
    a = SHOT[shot]; i = order.index(shot); b = SHOT[order[i + 1]] if i + 1 < len(order) else END
    hits = [w for w in W if a - 0.05 <= w['s'] < b and norm(w['w']) == norm(word)]
    if len(hits) < n: raise SystemExit(f'no word {word!r} #{n} in {shot}')
    return hits[n - 1][edge]

if '--gaps' in sys.argv:
    for p, q in zip(W, W[1:]):
        if q['s'] - p['e'] > 0.35: print(f"{p['e']:6.2f}-{q['s']:6.2f}  gap {q['s'] - p['e']:.2f}  after {p['w']!r}")
    sys.exit()

_cache = {}
def load(name):
    if name not in _cache:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', A + name, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
        _cache[name] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _cache[name]
db = lambda x: 10 ** (x / 20)
out = np.zeros((int(END * SR) + SR, 2), np.float32)
log = []

def place(name, t, peak=None, rms=None, sl=None, fade_in=0.005, fade_out=0.05, length=None, pan=0.0, rate=1.0, anchor='start', tag=''):
    """put a slice of a recording at t (seconds). peak/rms: target dBFS of the slice. anchor 'peak' puts its loudest 20 ms on t."""
    x = load(name)
    if sl: x = x[int(sl[0] * SR): int((sl[0] + sl[1]) * SR)]
    if rate != 1.0:   # simple resample = pitch+speed (varies repeated takes)
        idx = np.arange(0, len(x) - 1, rate); x = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1).astype(np.float32)
    if length:   # loop with crossfade up to length
        L = int(length * SR); xf = min(int(0.4 * SR), len(x) // 3); y = x.copy()
        while len(y) < L:
            r = np.linspace(0, 1, xf)[:, None]; y[-xf:] = y[-xf:] * (1 - r) + x[:xf] * r; y = np.concatenate([y, x[xf:]])
        x = y[:L]
    x = x.copy(); n = len(x)
    trim = TRIM.get(tag, 0)
    if peak is not None: peak += (ACC if tag != 'crickets' else 6) + trim
    if rms is not None: rms += AMB + trim
    if peak is not None: x *= db(peak) / max(1e-6, np.abs(x).max())
    if rms is not None: x *= db(rms) / max(1e-6, np.sqrt((x ** 2).mean()))
    fi, fo = max(1, int(fade_in * SR)), max(1, int(fade_out * SR))
    x[:fi] *= np.linspace(0, 1, fi)[:, None]; x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if pan: x[:, 0] *= min(1, 1 - pan); x[:, 1] *= min(1, 1 + pan)
    off = 0.0
    if anchor == 'peak':
        e = np.convolve(np.abs(x).max(1), np.ones(960) / 960, 'same'); off = e.argmax() / SR
    s = int((t - off) * SR)
    if s < 0: x = x[-s:]; s = 0
    e = min(len(out), s + len(x)); out[s:e] += x[: e - s]
    log.append({'t': round(t, 2), 'sound': name, 'tag': tag, 'len': round(n / SR, 2), 'peak_db': peak, 'rms_db': rms})

ACC, AMB = 11, 6
# per-cue trims (dB) from the measured level against the voice (target: accents 7-14 dB under, beds 20-28 under)
TRIM = {'morning rooster': 5, 'lamp on shine': 5, 'cut to mountain': 6, 'doubters laugh': 4, 'pour (build)': 5, 'eight hours': 5, 'diagram card': 4, 'village lights up': 3, 'X 1': 2, 'Obama hit': -4, 'mountain wind': -3, 'cut to yard': 8}
random.seed(11)
have = lambda n: os.path.exists(A + n)
night = [('hook', 'gasera'), ('gasera', 'walk'), ('aisa', 'doubt'), ('light', 'doubted'), ('doubted', 'apec'), ('end', None)]
def span(a, b): return SHOT[a], (SHOT[b] if b else END)
# ---- ambience ----
for a, b in night:   # crickets under every night scene (louder outside, sparse inside)
    t0, t1 = span(a, b); outside = a in ('gasera', 'doubted', 'end'); t = t0 + 0.2
    while t < t1 - 0.3:
        place('crickets.mp3', t, peak=(-24 if outside else -31) + random.uniform(-3, 2), pan=random.uniform(-0.6, 0.6), rate=random.uniform(0.94, 1.06), tag='crickets')
        t += random.uniform(0.55, 1.1) if outside else random.uniform(1.0, 1.8)
t0, t1 = span('gasera', 'walk'); place('cold-wind.mp3', t0, rms=-44, length=t1 - t0, fade_in=0.5, fade_out=0.4, tag='mountain wind')
t0, t1 = span('doubted', 'apec'); place('cold-wind.mp3', t0, rms=-46, length=t1 - t0, fade_in=0.3, fade_out=0.3, tag='mountain wind 2')
if have('birds.mp3'):
    for a, b in [('walk', 'aisa'), ('doubt', 'build')]:
        t0, t1 = span(a, b); place('birds.mp3', t0, rms=-40, length=t1 - t0, fade_in=0.3, fade_out=0.4, tag='day birds')
place('rooster-crowing.mp3', SHOT['walk'] + 0.15, peak=-27, pan=0.4, anchor='peak', fade_out=0.5, tag='morning rooster')
if have('footsteps.mp3'):
    t0, t1 = span('walk', 'aisa'); place('footsteps.mp3', t0, rms=-36, length=t1 - t0, fade_in=0.2, fade_out=0.3, tag='walking steps')
if have('applause.mp3'):
    t0, t1 = span('apec', 'end'); place('applause.mp3', t0, rms=-36, length=min(3.0, t1 - t0), fade_in=0.05, fade_out=1.2, tag='stage applause')
# ---- story accents ----
if have('water-pour.mp3'): place('water-pour.mp3', T('hook', 'tubigalat'), rms=-34, length=T('hook', 'nagliwanag') - T('hook', 'tubigalat') - 0.1, fade_in=0.1, fade_out=0.3, tag='pour (hook)')
if have('switch-click.mp3'): place('switch-click.mp3', T('hook', 'nagliwanag'), peak=-20, anchor='peak', tag='lamp on click')
place('sparkle.mp3', T('hook', 'nagliwanag') + 0.05, peak=-25, sl=(0.0, 1.6), fade_out=0.6, tag='lamp on shine')
place('whoosh.mp3', SHOT['gasera'], peak=-24, anchor='peak', fade_out=0.3, tag='cut to mountain')
place('pop.mp3', T('idea', 'tubig') - 0.05, peak=-21, rate=1.05, tag='idea bubble')
place('crowd-laughing.mp3', T('doubt', 'laruan') - 0.1, rms=-38, sl=(0.0, 2.4), fade_in=0.2, fade_out=0.6, tag='doubters laugh')
if have('glass-clink.mp3'): place('glass-clink.mp3', T('build', 'baso'), peak=-21, anchor='peak', fade_out=0.3, tag='glass on table')
if have('salt.mp3'): place('salt.mp3', T('build', 'asin') - 0.1, rms=-36, length=0.9, fade_in=0.05, fade_out=0.3, tag='salt sprinkle')
if have('water-pour.mp3'): place('water-pour.mp3', T('build', 'ibuhos') + 0.35, rms=-34, length=1.2, fade_in=0.1, fade_out=0.4, tag='pour (build)')
else: place('water-bottle-slosh.mp3', T('build', 'ibuhos') + 0.35, rms=-36, sl=(1.0, 1.2), fade_in=0.1, fade_out=0.4, tag='pour (build)')
for i, w in enumerate([('isang', 1), ('isang', 2), ('walong', 1)]):
    tk = T('light', *w)
    if have('clock-tick.mp3'): place('clock-tick.mp3', tk, rms=-35, length=0.9, fade_out=0.2, rate=1.0 + 0.15 * i, tag=f'clock {i + 1}')
place('sparkle.mp3', T('light', 'walong') + 0.1, peak=-24, sl=(0.0, 1.4), fade_out=0.5, tag='eight hours')
if have('switch-click.mp3'): place('switch-click.mp3', T('glow', 'saksakan'), peak=-21, anchor='peak', rate=1.2, tag='USB plug')
if have('chime.mp3'): place('chime.mp3', T('glow', 'cellphone'), peak=-24, anchor='peak', fade_out=0.4, tag='phone charging')
place('pop.mp3', T('how', 'metal') - 0.2, peak=-21, rate=0.95, tag='diagram card')
for i in range(3): place('pop.mp3', T('how', 'walang', i + 1), peak=-20, rate=[1.1, 1.0, 0.9][i], tag=f'X {i + 1}')
place('whoosh.mp3', SHOT['doubted'], peak=-26, anchor='peak', fade_out=0.3, tag='cut to yard')
place('impact-bass-1.mp3', T('apec', 'obama'), peak=-19, tag='Obama hit')
place('sparkle.mp3', T('end', 'ngayon'), peak=-24, sl=(0.0, 2.0), fade_out=0.8, tag='village lights up')

# ---- duck under the narrator (up to 5 dB, 30 ms attack / 350 ms release) ----
VOICE = ROOT + f'/public/{ID}/voice.wav'
if not os.path.exists(VOICE): print('no voice.wav yet: SFX not ducked (make the voice first for the real mix)')
else:
  raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', VOICE, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
  v = np.frombuffer(raw, np.float32); hop = 480
  rms = np.array([np.sqrt((v[i:i + hop] ** 2).mean() + 1e-12) for i in range(0, len(v), hop)])
  active = (20 * np.log10(rms) > -40).astype(float); g = np.ones_like(active); cur = 1.0
  for i, a in enumerate(active):
      tgt = db(-5) if a else 1.0; k = 0.28 if tgt < cur else 0.028; cur += (tgt - cur) * k; g[i] = cur
  gain = np.interp(np.arange(len(out)), np.arange(len(g)) * hop, g, right=1.0).astype(np.float32)
  out *= gain[:, None]
out = out[: int(round(END * SR))]
pk = np.abs(out).max()
if pk > db(-3): out *= db(-3) / pk
pcm = (np.clip(out, -1, 1) * 32767).astype('<i2').tobytes()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', ROOT + f'/public/{ID}/sfx.wav'], input=pcm, check=True)
json.dump(log, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx_cues.json'), 'w'), indent=1)
print('cues', len(log), '(crickets', sum(1 for c in log if c['tag'] == 'crickets'), ') peak', round(20 * np.log10(np.abs(out).max()), 1), 'dBFS  len', round(len(out) / SR, 2))
