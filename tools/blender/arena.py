"""建築化英昊城場地：具名碰撞節點 + 分區建築 + 頂點環境遮蔽。執行：python tools/blender/arena.py"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(__file__))
from common import *
import layout as L
from mathutils.bvhtree import BVHTree
from PIL import Image, ImageDraw, ImageFont
reset(); random.seed(7); rng = np.random.default_rng(7)
N = 1024
def fbm(n=N, power=1.7, seed=0):
    r = np.random.default_rng(seed); f = np.fft.fft2(r.standard_normal((n, n)))
    k = np.hypot(*np.meshgrid(np.fft.fftfreq(n), np.fft.fftfreq(n))); k[0, 0] = 1
    a = np.real(np.fft.ifft2(f / k ** power)); a = (a - a.mean()) / a.std(); return a
def nmap(h, s):
    dx = np.roll(h, -1, 1) - np.roll(h, 1, 1); dy = np.roll(h, -1, 0) - np.roll(h, 1, 0)
    n = np.dstack([-dx * s, dy * s, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True); return n * .5 + .5
yy, xx = np.mgrid[0:N, 0:N] / N
def seam(a, n, w):
    d = np.abs((a * n + .5) % 1 - .5) / n; return np.clip(d / w, 0, 1)
def tset(name, alb, h, rough, metal, s=6):
    g = np.dstack([alb * 1.0, alb * .995, alb * .985]); orm = np.dstack([np.ones_like(alb), rough, np.full_like(alb, metal)])
    return image(name + "_alb", g), image(name + "_nrm", nmap(h, s), False), image(name + "_orm", orm, False)
big, fine = fbm(seed=1), fbm(power=1.0, seed=2)
# 地坪：兩米石板、每片色差
cell = rng.uniform(-1, 1, (4, 4))[(yy * 4).astype(int) % 4, (xx * 4).astype(int) % 4]
g = np.minimum(seam(xx, 2, .006), seam(yy, 2, .006)); g2 = np.minimum(seam(xx, 4, .003), seam(yy, 4, .003))
floor = tset("floor", np.clip(.84 + cell * .035 + big * .028 + fine * .012, 0, 1) * (.62 + .38 * g) * (.88 + .12 * g2), g * .55 + g2 * .2 + fine * .012, np.clip(.72 - cell * .08 + big * .04, .3, 1), 0.)
# 牆面：錯縫大板、收邊與鉚點
row = (yy * 3).astype(int); xs = (xx + row * .25) % 1
g = np.minimum(seam(xs, 2, .004), seam(yy, 3, .004)); inner = np.clip(np.minimum(seam(xs, 2, .03), seam(yy, 3, .03)), 0, 1)
wall = tset("wall", np.clip(.86 + big * .03 + fine * .012 + (yy * 3 % 1 - .5) * -.05, 0, 1) * (.7 + .3 * g), g * .6 + inner * .25 + fine * .008, np.clip(.78 + big * .05, .3, 1), 0.)
# 金屬板
g = np.minimum(seam(xx, 4, .004), seam(yy, 2, .004)); bolt = np.clip(1 - np.hypot((xx * 8 + .5) % 1 - .5, (yy * 4 + .5) % 1 - .5) * 14, 0, 1)
brush = np.repeat(fbm(power=.8, seed=5)[:, :1], N, 1)
metal = tset("metal", np.clip(.8 + brush * .02 + big * .025, 0, 1) * (.65 + .35 * g), g * .6 + bolt * .5, np.clip(.42 + big * .06 + brush * .03, .2, 1), .55)
rib = np.clip(np.sin(xx * math.tau * 16) * 1.8, -1, 1)
cont = tset("cont", np.clip(.8 + rib * .05 + big * .035, 0, 1), rib * 1.6, np.clip(.55 + big * .06, .3, 1), .35)
win = np.zeros((512, 512, 3), np.float32) + .02
for j in range(16):
    for i in range(16):
        on = rng.random() < .34; c = np.array([(1, .72, .42), (.55, .85, 1), (1, .9, .75)][rng.integers(3)]) * rng.uniform(.35, 1)
        win[j * 32 + 7:j * 32 + 25, i * 32 + 6:i * 32 + 26] = c if on else (.05, .08, .13)
FONT = "/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc"
signs = ["中庭", "西巷", "東廊", "地下道", "英昊城", "奪寶", "交付", "夜市", "茶館", "修甲", "↑", "→", "機工", "煙火", "當鋪", "天台"]
sg = Image.new("RGB", (2048, 1024)); d = ImageDraw.Draw(sg)
tones = ["#ffd36a", "#ff7d9c", "#6fe6ff", "#c39bff", "#ffd36a", "#ffd36a", "#6fffdc", "#ff9a4d", "#ffe3a8", "#ff6f6f", "#ffd36a", "#6fe6ff", "#8fd0ff", "#ff7d9c", "#ffcf5a", "#9dffcf"]
for i, s in enumerate(signs):
    x, y = i % 4 * 512, i // 4 * 256; c = tones[i]
    d.rectangle((x + 8, y + 8, x + 503, y + 247), fill="#0b0e16", outline=c, width=7)
    f = ImageFont.truetype(FONT, 190 if len(s) == 1 else 158 if len(s) == 2 else 132, index=3)
    d.text((x + 256, y + 124), s, font=f, fill=c, anchor="mm")
sgi = np.asarray(sg, np.float32) / 255
mats = [material("Floor", tex=floor[0], nrm=floor[1], orm=floor[2]), material("Wall", tex=wall[0], nrm=wall[1], orm=wall[2]),
    material("Metal", tex=metal[0], nrm=metal[1], orm=metal[2]), material("Container", tex=cont[0], nrm=cont[1], orm=cont[2]),
    material("Glass", srgb("#1b2a3a"), .12, .3), material("Foliage", (1, 1, 1), .85),
    material("Glow_Gold", (.02, .02, .02), .5, 0, srgb("#ffbf4d"), 3.2), material("Glow_West", (.02, .02, .02), .5, 0, srgb("#ff6a4a"), 3.2),
    material("Glow_East", (.02, .02, .02), .5, 0, srgb("#46d7ff"), 3.2), material("Glow_Tunnel", (.02, .02, .02), .5, 0, srgb("#a884ff"), 3.4),
    material("Signs", (.02, .02, .02), .4, 0, tex=None, etex=image("signs", sgi), strength=1.5), material("Skyline", (1, 1, 1), .8, 0, etex=image("windows", win), strength=1.1),
    material("Paint", (1, 1, 1), .75), material("Cloth", (1, 1, 1), .9, double=True)]
FL, WA, ME, CO, GL, LEAF, GOLD, WEST, EAST, TUN, SIGN, SKY, PAINT, CLOTH = range(14)
M = Mesh()
def col(h, j=0):
    k = 1 + rng.uniform(-j, j); return tuple(c * k for c in srgb(h))
def quad(o, u, v, nu, nv, c, m, uv=None, flip=False):
    """o 起點、u v 邊向量，細分 nu×nv；uv 預設為世界尺度 4 m。"""
    o, u, v = map(np.array, (o, u, v)); vs, fs, us = [], [], []
    lu, lv = np.linalg.norm(u), np.linalg.norm(v); n = np.cross(u, v); ax = int(np.argmax(np.abs(n)))
    for j in range(nv + 1):
        for i in range(nu + 1): vs.append(tuple(o + u * i / nu + v * j / nv))
    def tuv(p, i, j):
        if uv: return (uv[0] + (uv[2] - uv[0]) * i / nu, uv[1] + (uv[3] - uv[1]) * j / nv)
        return ((p[2] / 4, p[1] / 4) if ax == 0 else (p[0] / 4, p[2] / 4) if ax == 1 else (p[0] / 4, p[1] / 4))
    for j in range(nv):
        for i in range(nu):
            a = j * (nu + 1) + i; q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]; id = [a, a + 1, a + nu + 2, a + nu + 1]
            if flip: q.reverse(); id.reverse()
            fs.append(id); us.append([tuv(vs[k], *w) for k, w in zip(id, q)])
    M.add(vs, fs, us, c, m)
def box(x0, x1, y0, y1, z0, z1, c, m, b=.05, step=1.6, skip=""):
    """倒角方體，大面細分以承接環境遮蔽。skip 可略去看不見的面（b=底）。"""
    b = min(b, (x1 - x0) / 3, (y1 - y0) / 3, (z1 - z0) / 3); X, Y, Z = x1 - x0 - 2 * b, y1 - y0 - 2 * b, z1 - z0 - 2 * b
    n = lambda l: max(1, round(l / step))
    a = (x0 + b, y0 + b, z0 + b)
    quad((a[0], a[1], z1), (X, 0, 0), (0, Y, 0), n(X), n(Y), c, m); quad((a[0], a[1], z0), (X, 0, 0), (0, Y, 0), n(X), n(Y), c, m, flip=True)
    quad((x0, a[1], a[2]), (0, 0, Z), (0, Y, 0), n(Z), n(Y), c, m); quad((x1, a[1], a[2]), (0, 0, Z), (0, Y, 0), n(Z), n(Y), c, m, flip=True)
    quad((a[0], y1, a[2]), (X, 0, 0), (0, 0, Z), n(X), n(Z), c, m, flip=True)
    if "b" not in skip: quad((a[0], y0, a[2]), (X, 0, 0), (0, 0, Z), n(X), n(Z), c, m)
    lite = tuple(min(1, k * 1.22 + .02) for k in c)
    def strip(p): M.add([tuple(q) for q in p], [list(range(len(p)))], [[(q[0] / 4 + q[2] / 4, q[1] / 4 + q[2] / 9) for q in p]], lite, m)
    def orient(p, out):
        p = [np.array(q) for q in p]
        return p if np.dot(np.cross(p[1] - p[0], p[2] - p[0]), out) > 0 else p[::-1]
    lo, hi = (x0, y0, z0), (x1, y1, z1)
    for ax in range(3):
        o1, o2 = [i for i in range(3) if i != ax]
        for s1 in (0, 1):
            for s2 in (0, 1):
                if ax != 1 and "b" in skip and ((o1 == 1 and not s1) or (o2 == 1 and not s2)): continue
                P = []
                for t, inn in ((0, 0), (0, 1), (1, 1), (1, 0)):
                    p = [0, 0, 0]; p[ax] = (lo[ax] + b) if not t else (hi[ax] - b)
                    A, Bv = (hi[o1] if s1 else lo[o1]), (hi[o2] if s2 else lo[o2])
                    p[o1] = A if not inn else A + (-b if s1 else b); p[o2] = Bv if inn else Bv + (-b if s2 else b); P.append(p)
                out = [0, 0, 0]; out[o1] = 1 if s1 else -1; out[o2] = 1 if s2 else -1; strip(orient(P, out))
    for sx in (0, 1):
        for sy in (0, 1):
            for sz in (0, 1):
                if "b" in skip and not sy: continue
                s = (sx, sy, sz); c0 = [hi[i] if s[i] else lo[i] for i in range(3)]; i0 = [c0[i] + (-b if s[i] else b) for i in range(3)]
                strip(orient([[c0[k] if k == i else i0[k] for k in range(3)] for i in range(3)], [1 if q else -1 for q in s]))
def face(side, x0, x1, z0, z1, a0, a1, y0, y1, out, depth, c, m, b=.03, **k):
    """在牆面 side 上貼一塊：a0..a1 沿牆方向，out 為凸出量（負值表示內縮）。"""
    if side == "z1": box(a0, a1, y0, y1, z1 + out - depth, z1 + out, c, m, b, **k)
    if side == "z0": box(a0, a1, y0, y1, z0 - out, z0 - out + depth, c, m, b, **k)
    if side == "x1": box(x1 + out - depth, x1 + out, y0, y1, a0, a1, c, m, b, **k)
    if side == "x0": box(x0 - out, x0 - out + depth, y0, y1, a0, a1, c, m, b, **k)
def sign(side, x0, x1, z0, z1, a, y, w, h, i, out=.02):
    u, v = i % 4 / 4, 1 - (i // 4 + 1) / 4; r = (u, v, u + .25, v + .25); face(side, x0, x1, z0, z1, a - w / 2 - .08, a + w / 2 + .08, y - .08, y + h + .08, out, .12, col("#20242e"), ME)
    e = .012 + out
    if side == "z1": quad((a - w / 2, y, z1 + e), (w, 0, 0), (0, h, 0), 1, 1, (1, 1, 1), SIGN, r)
    if side == "z0": quad((a + w / 2, y, z0 - e), (-w, 0, 0), (0, h, 0), 1, 1, (1, 1, 1), SIGN, r)
    if side == "x1": quad((x1 + e, y, a + w / 2), (0, 0, -w), (0, h, 0), 1, 1, (1, 1, 1), SIGN, r)
    if side == "x0": quad((x0 - e, y, a - w / 2), (0, 0, w), (0, h, 0), 1, 1, (1, 1, 1), SIGN, r)
def building(x0, x1, z0, z1, y0, y1, wallc, trim, glow, shop=False, flat=False, words=()):
    """量體內縮、壁柱與腰線齊平碰撞面，立面以開間安排窗、捲門、招牌與管線。"""
    i = .22; box(x0 + i, x1 - i, y0, y1 - .02, z0 + i, z1 - i, col(wallc), WA, .02, skip="b")
    box(x0, x1, y0, y0 + .5, z0, z1, col(trim), WA, .06, skip="b")
    box(x0, x1, y1 - .35, y1, z0, z1, col(trim), WA if not flat else FL, .05)
    H = y1 - y0; belt = y0 + 3.1
    if H > 4.4: box(x0 + .02, x1 - .02, belt, belt + .28, z0 + .02, z1 - .02, col(trim), WA, .04)
    if not flat and H > 4.4:
        for _ in range(2):
            u, w = rng.uniform(x0 + 1, x1 - 2.4), rng.uniform(z0 + 1, z1 - 2.2); box(u, u + 1.4, y1, y1 + rng.uniform(.7, 1.3), w, w + 1.1, col("#8b9098"), ME, .05)
    wi = 0
    for side in ("z0", "z1", "x0", "x1"):
        a0, a1 = (x0, x1) if side[0] == "z" else (z0, z1); n = max(1, round((a1 - a0) / 2.9)); w = (a1 - a0) / n; A = (side, x0, x1, z0, z1)
        for k in range(n + 1) if side[0] == "z" else range(1, n):
            p = min(max(a0 + k * w, a0 + .2), a1 - .2); face(*A, p - .2, p + .2, y0 + .45, y1 - .3, 0, .4, col(trim), WA, .05)
        for k in range(n):
            c = a0 + (k + .5) * w; r = rng.random(); q = w / 2 - .42
            if shop and r < .62 and H > 3.4:
                face(*A, c - q, c + q, y0 + .5, y0 + 2.45, -.1, .1, col(["#5b6472", "#6b5a52", "#4d6a6c"][rng.integers(3)]), CO, .02); face(*A, c - q, c + q, y0 + 2.45, y0 + 2.62, -.02, .2, col("#2b3038"), ME, .02)
                if r < .32 and words: sign(*A, c, y0 + 2.5 if H < 4.4 else y0 + 3.5, 1.7, .85, words[wi % len(words)], -.04); wi += 1
            elif r < .85:
                face(*A, c - q, c + q, y0 + .95, y0 + 2.55, -.1, .1, col(trim), WA, .04); face(*A, c - q + .12, c + q - .12, y0 + 1.07, y0 + 2.43, -.07, .06, col("#ffffff"), GL, .01)
                face(*A, c - .04, c + .04, y0 + 1.07, y0 + 2.43, -.05, .06, col(trim), ME, .01)
            else:
                for s in range(6): face(*A, c - q * .7, c + q * .7, y0 + 1.1 + s * .2, y0 + 1.22 + s * .2, -.1, .08, col("#767e88"), ME, .02)
            if H > 4.4 and rng.random() < .8:
                face(*A, c - q, c + q, belt + .6, min(y1 - .6, belt + 2), -.12, .08, col(trim), WA, .03); face(*A, c - q + .1, c + q - .1, belt + .7, min(y1 - .7, belt + 1.9), -.1, .06, col("#fff"), GL, .01)
        face(*A, a0 + .3, a1 - .3, y1 - .62, y1 - .54, -.12, .06, (1, 1, 1), glow, .01)
def slab(x0, x1, z0, z1, y0, y1, c, glow, rail=True):
    box(x0, x1, y0, y1, z0, z1, col(c), FL, .04)
    if rail:
        for a in (z0 + .1, z1 - .1): box(x0 + .1, x1 - .1, y1 - .012, y1 + .012, a - .04, a + .04, (1, 1, 1), glow, .004, 3)
    n = max(1, round((x1 - x0) / 3))
    for k in range(n + 1):
        p = x0 + .3 + (x1 - x0 - .6) * k / n; box(p - .12, p + .12, y0 - .22, y0, z0 + .1, z1 - .1, col("#5d6570"), ME, .03)
def crate(x0, x1, z0, z1, y0, y1, glow, c="#7b8794"):
    e = .1; box(x0 + .06, x1 - .06, y0 + .06, y1 - .05, z0 + .06, z1 - .06, col(c, .08), ME, .02)
    for a in (x0, x1 - e):
        for b_ in (z0, z1 - e): box(a, a + e, y0, y1, b_, b_ + e, col("#3d454f"), ME, .025)
    for y in (y0, y1 - e):
        for b_ in (z0, z1 - e): box(x0, x1, y, y + e, b_, b_ + e, col("#3d454f"), ME, .025)
        for a in (x0, x1 - e): box(a, a + e, y, y + e, z0, z1, col("#3d454f"), ME, .025)
    for s in ("z0", "z1"): face(s, x0, x1, z0, z1, (x0 + x1) / 2 - .25, (x0 + x1) / 2 + .25, y1 - .42, y1 - .34, -.03, .06, (1, 1, 1), glow, .01)
def blob(x, y, z, r, c):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1); ph = rng.uniform(0, 9, 3)
    vs = []
    for v in bm.verts:
        p = v.co; k = 1 + .16 * math.sin(p.x * 4 + ph[0]) + .14 * math.sin(p.y * 5 + ph[1]) + .12 * math.sin(p.z * 6 + ph[2]); vs.append((x + p.x * r * k, y + p.z * r * .8 * k, z + p.y * r * k))
    fs = [[v.index for v in f.verts][::-1] for f in bm.faces]; bm.free()
    M.add(vs, fs, [[(0, 0)] * 3] * len(fs), lambda v: tuple(q * (.65 + .5 * max(0, min(1, (v[1] - y) / r * .5 + .5))) for q in srgb(c)), LEAF)
def tube(pts, r, c, m, n=8):
    pts = [np.array(p, float) for p in pts]; vs, fs = [], []
    for i, p in enumerate(pts):
        t = pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]; t /= np.linalg.norm(t); u = np.cross(t, (0, 1, 0) if abs(t[1]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); w = np.cross(t, u)
        for k in range(n): a = k * math.tau / n; vs.append(tuple(p + r * (u * math.cos(a) + w * math.sin(a))))
    for i in range(len(pts) - 1):
        for k in range(n): a = i * n + k; b_ = i * n + (k + 1) % n; fs.append([a, a + n, b_ + n, b_])
    M.add(vs, fs, [[(0, 0)] * 4] * len(fs), c, m)
# ── 依配置生成
ZONE = lambda x, z: "west" if x < -14.6 else "east" if x > 14.6 else "hall"
FCOL = {"west": "#83736d", "east": "#6d7b83", "hall": "#8a8274"}
def gcol(v):
    x, y, z = v; w = np.clip((-x - 13) / 5, 0, 1); e = np.clip((x - 13) / 5, 0, 1); a, b_, c = map(np.array, (srgb(FCOL["west"]), srgb(FCOL["east"]), srgb(FCOL["hall"]))); return tuple(a * w + b_ * e + c * (1 - w - e))
for x0, x1, z0, z1, y0, y1, st in L.S:
    cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
    if st == "ground":
        n = lambda l: max(1, round(l / 1.3)); quad((x0, 0, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), n(x1 - x0), n(z1 - z0), gcol, FL, flip=True)
        if y0 > -1:
            quad((x0, y0, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), n(x1 - x0), 3, col("#4c4a5c"), WA)
            for a in (x0, x1): quad((a, y0, z0), (0, 0, z1 - z0), (0, y1 - y0, 0), 2, 1, col("#5c5a66"), WA, flip=a == x1)
    elif st == "tunnel":
        quad((x0, y1, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), 48, 4, col("#5a5670"), FL, flip=True)
        for z, f in ((-2, False), (2, True)): quad((x0, y1, z), (x1 - x0, 0, 0), (0, 3.2, 0), 40, 3, col("#6a657e"), WA, flip=f)
        for k in range(-7, 8):
            x = k * 3.2
            for s in (-1, 1): box(x - .16, x + .16, y1, -.36, s * 1.99 - .1, s * 1.99 + .1, col("#4b4760"), ME, .03)
            if abs(x) < 17 and abs(x + 6.5) > 1.3: box(x - .5, x + .5, -.42, -.35, -.09, .09, (1, 1, 1), TUN, .01)
        for s in (-1, 1): box(-17, 17, -1.2, -1.12, s * 1.97 - .04, s * 1.97 + .04, (1, 1, 1), TUN, .01, 4)
    elif st == "hall":
        if y0 == 0:
            i = .12; box(x0 + i, x1 - i, 0, 8, z0 + i, z1 - i, col("#a89c86"), WA, .03, skip="b"); box(x0, x1, 0, .7, z0, z1, col("#5e5648"), WA, .06, skip="b"); box(x0, x1, 7.5, 8, z0, z1, col("#5e5648"), WA, .06); box(x0 + .03, x1 - .03, 3.75, 4.02, z0 + .03, z1 - .03, col("#7a6c4e"), ME, .04)
            lx, lz = x1 - x0, z1 - z0; al = lx > lz; m = max(lx, lz); n = max(1, round(m / 2.4))
            for k in range(n + 1):
                p = (x0 if al else z0) + .22 + (m - .44) * k / n
                if al: box(p - .22, p + .22, .6, 7.6, z0, z1, col("#c4b89e"), WA, .05)
                else: box(x0, x1, .6, 7.6, p - .22, p + .22, col("#c4b89e"), WA, .05)
            for s in (("z0", "z1") if al else ("x0", "x1")):
                a0, a1 = (x0, x1) if al else (z0, z1); face(s, x0, x1, z0, z1, a0 + .3, a1 - .3, 7.2, 7.3, -.05, .05, (1, 1, 1), GOLD, .01)
                for k in range(n):
                    p = a0 + .22 + (m - .44) * (k + .5) / n; face(s, x0, x1, z0, z1, p - .55, p + .55, 4.7, 6.7, -.06, .05, col("#fff"), GL, .02); face(s, x0, x1, z0, z1, p - .6, p + .6, 1.1, 2.9, -.05, .06, col("#8f8269"), WA, .04)
        else:
            box(x0, x1, y0, y1, z0, z1, col("#5e5648"), WA, .08); al = x1 - x0 > z1 - z0
            for s in (("z0", "z1") if al else ("x0", "x1")): sign(s, x0, x1, z0, z1, cx if al else cz, y0 + (1.15 if al else .1), 3.6 if al else 1.5, 1.8 if al else .75, 0, .03)
    elif st == "deck": slab(x0, x1, z0, z1, y0, y1, {"west": "#8b6f66", "east": "#6d8a96", "hall": "#9b8d70"}[ZONE(cx, cz)], {"west": WEST, "east": EAST, "hall": GOLD}[ZONE(cx, cz)])
    elif st == "pillar": box(x0, x1, y0, y1, z0, z1, col("#c4b89e"), WA, .12); box(x0 - .02, x1 + .02, 1.7, 1.8, z0 - .02, z1 + .02, (1, 1, 1), GOLD, .02)
    elif st == "west": building(x0, x1, z0, z1, y0, y1, ["#a3705e", "#94685f", "#a58468", "#7f5f6b"][rng.integers(4)], "#54424a", WEST, True, words=[7, 8, 9, 12, 13, 14, 1])
    elif st == "roof": building(x0, x1, z0, z1, y0, y1, "#a5805f", "#5c4844", WEST, True, True, [15, 7])
    elif st == "east": building(x0, x1, z0, z1, y0, y1, "#8fa6ae", "#46586a", EAST, words=[2, 12])
    elif st in ("terrace", "tower"):
        box(x0 + .15, x1 - .05, y0, y1 - .1, z0 + .15, z1 - .15, col("#87a0aa"), WA, .02, skip="b"); box(x0, x1, y0, y0 + .5, z0, z1, col("#46586a"), WA, .05, skip="b"); box(x0, x1, y1 - .4, y1, z0, z1, col("#8299a3"), FL, .05, 1.3)
        n = round((z1 - z0) / 3)
        for k in range(n + 1): p = z0 + .25 + (z1 - z0 - .5) * k / n; box(x0, x0 + .5, y0 + .4, y1 - .3, p - .25, p + .25, col("#5c7080"), WA, .05)
        for k in range(n): p = z0 + .25 + (z1 - z0 - .5) * (k + .5) / n; face("x0", x0, x1, z0, z1, p - .9, p + .9, y0 + .9, y1 - 1, -.09, .06, col("#5c7080"), ME, .04)
        face("x0", x0, x1, z0, z1, z0 + .2, z1 - .2, y1 - .62, y1 - .54, -.06, .06, (1, 1, 1), EAST, .01)
    elif st == "container":
        c = "#c08a3e" if x0 > 25 else "#4c8c98"; box(x0 + .08, x1 - .08, .12, y1 - .06, z0 + .08, z1 - .08, col(c), CO, .02)
        for a in (x0, x1 - .16):
            for b_ in (z0, z1 - .16): box(a, a + .16, 0, y1, b_, b_ + .16, col("#39424c"), ME, .03)
        for y in (0, y1 - .16):
            for b_ in (z0, z1 - .16): box(x0, x1, y, y + .16, b_, b_ + .16, col("#39424c"), ME, .03)
            for a in (x0, x1 - .16): box(a, a + .16, y, y + .16, z0, z1, col("#39424c"), ME, .03)
    elif st == "crate": crate(x0, x1, z0, z1, y0, y1, {"west": WEST, "east": EAST}.get(ZONE(cx, cz), GOLD))
    elif st == "planter":
        box(x0, x1, 0, y1, z0, z1, col("#9a9182"), WA, .12); box(x0 + .25, x1 - .25, y1 - .02, y1 + .015, z0 + .25, z1 - .25, col("#3c3128"), PAINT, .01)
        for k in range(7): blob(rng.uniform(x0 + .5, x1 - .5), y1 + .16, rng.uniform(z0 + .5, z1 - .5), rng.uniform(.28, .48), ["#5f8f5a", "#77a05a", "#4e7f63"][k % 3])
    elif st == "kiosk": building(x0, x1, z0, z1, y0, y1, "#b59b63", "#4a4238", GOLD, True, words=[5, 8])
    elif st == "billboard":
        box(x0, x1, 0, y1, z0, z1, col("#6d6a68"), WA, .1); [sign(s, x0, x1, z0, z1, a, 1.5, 6, 3, i, .03) for s in ("z0", "z1") for a, i in ((-3.8, 4), (3.8, 5))]
    elif st == "parapet":
        t = {"west": "#8a6d62", "east": "#6f8792", "hall": "#9a9182"}[ZONE(cx, cz)]; box(x0 + .06, x1 - .06, y0, y1 - .1, z0 + .06, z1 - .06, col(t), WA, .03, skip="b"); box(x0, x1, y1 - .22, y1, z0, z1, col("#4b5058"), ME, .05)
    elif st == "edge": box(x0, x1, 0, 7.5, z0, z1, col("#6c6f78"), WA, .1, 3, skip="b"); box(x0 - .1, x1 + .1, 7.5, 8.2, z0 - .1, z1 + .1, col("#3f444d"), ME, .1, 4)
for x0, x1, z0, z1, y0, y1, dr, st in L.R:
    al = dr[1] == "x"; up = dr[0] == "+"; ln = (x1 - x0) if al else (z1 - z0); t = ZONE((x0 + x1) / 2, 0); c = {"west": "#8b6f66", "east": "#7892a0", "hall": "#a09071"}[t]; g = TUN if y0 < 0 else {"west": WEST, "east": EAST, "hall": GOLD}[t]
    n = round((y1 - y0) / .2) if st == "stair" else 1
    if n > 1:
        for k in range(n):
            a, b_ = ln * k / n, ln; h0, h = y0 + (y1 - y0) * k / n, y0 + (y1 - y0) * (k + .5) / n
            if not up: a, b_ = ln - ln, ln - a
            if al: box(x0 + a, x0 + b_, max(y0, h0 - .1), h, z0, z1, col(c, .02), FL, .02, 2, "b")
            else: box(x0, x1, max(y0, h0 - .1), h, z0 + a, z0 + b_, col(c, .02), FL, .02, 2, "b")
        for s in (0, 1):
            A = [(ln * u, v) for u, v in ((0, y0), (1, y0), (1, y1), (0, y0 + .05))]
            pts = [((x0 + (q if up else ln - q), y, [z0 + .002, z1 - .002][s]) if al else ([x0 + .002, x1 - .002][s], y, z0 + (q if up else ln - q))) for q, y in A]
            out = np.array((0, 0, 2 * s - 1) if al else (2 * s - 1, 0, 0)); p = list(map(np.array, pts))
            if np.dot(np.cross(p[1] - p[0], p[2] - p[0]), out) < 0: pts.reverse()
            M.add(pts, [[0, 1, 2, 3]], [[(q[0] / 4 + q[2] / 4, q[1] / 4) for q in pts]], col(c), WA)
    else:
        f = lambda q, w, dy=0: ((x0 + (q if up else ln - q), y0 + (y1 - y0) * q / ln + dy, z0 + w) if al else (x0 + w, y0 + (y1 - y0) * q / ln + dy, z0 + (q if up else ln - q)))
        W = (z1 - z0) if al else (x1 - x0)
        def sq(q0, q1, w0, w1, c, m, dy, n=1, k=1):
            o, u, v = np.array(f(q0, w0, dy)), None, None; u = np.array(f(q1, w0, dy)) - o; v = np.array(f(q0, w1, dy)) - o; quad(o, u, v, n, k, c, m, flip=np.cross(u, v)[1] < 0)
        sq(0, ln, 0, W, col(c), FL, 0, round(ln), 3)
        for k in range(int(ln)): sq(k + .4, k + .52, .3, W - .3, col("#4c4f57"), PAINT, .012)
        for w in (.08, W - .14): sq(.1, ln - .1, w, w + .06, (1, 1, 1), g, .014)
        for w in (0, W):
            p = [np.array(q) for q in (f(0, w), f(ln, w), np.array(f(ln, w)) * (1, 0, 1) + (0, y0, 0))]; out = np.array((0, 0, 1 if w else -1) if al else (1 if w else -1, 0, 0))
            if np.dot(np.cross(p[1] - p[0], p[2] - p[0]), out) < 0: p.reverse()
            M.add([tuple(q) for q in p], [[0, 1, 2]], [[(q[0] / 4 + q[2] / 4, q[1] / 4) for q in p]], col(c), WA)
# ── 主廳寶座、桁架、吊燈（高於 8 m，不影響碰撞）
def ring(x, y, z, r0, r1, c, m, n=48):
    vs = [(x + r * math.cos(a), y, z + r * math.sin(a)) for r in (r0, r1) for a in np.linspace(0, math.tau, n, False)]; M.add(vs, [[i, n + i, n + (i + 1) % n, (i + 1) % n][::-1] for i in range(n)], [[(0, 0)] * 4] * n, c, m)
for r0, r1, m, c in ((2.2, 2.3, GOLD, (1, 1, 1)), (2.6, 3.4, PAINT, srgb("#a98a4a")), (3.5, 3.56, GOLD, (1, 1, 1)), (6.4, 6.7, PAINT, srgb("#7d6b48"))): ring(0, .014, 0, r0, r1, c, m, 64)
for z in range(-10, 11, 5):
    box(-14, 14, 8, 8.35, z - .18, z + .18, col("#4d4a46"), ME, .04, 4); box(-14, 14, 9.3, 9.55, z - .12, z + .12, col("#4d4a46"), ME, .04, 4)
    for k in range(-6, 7):
        tube([(k * 2, 8.3, z), (k * 2 + 1, 9.35, z)], .06, col("#5a5752"), ME, 6); tube([(k * 2 + 1, 9.35, z), (k * 2 + 2, 8.3, z)], .06, col("#5a5752"), ME, 6) if k < 6 else None
for z in (-5, 5): box(-4, 4, 7.72, 7.86, z - .12, z + .12, (1, 1, 1), GOLD, .02, 9); [tube([(x, 7.8, z), (x, 8.1, z)], .03, col("#333"), ME, 6) for x in (-3.5, 3.5)]
# ── 西巷：遮雨棚、燈籠、晾繩（離地 3.4 m 以上）
def awning(x0, x1, z, d, c0, c1):
    n = max(2, round((x1 - x0) / .5))
    for k in range(n): a, w = x0 + (x1 - x0) * k / n, (x1 - x0) / n; o = np.array((a, 3.55, z)); quad(o, (w, 0, 0), (0, -.45, d), 1, 1, col(c0 if k % 2 else c1), CLOTH, flip=d < 0)
def lantern(x, y, z):
    vs, fs = [], []; pr = [(.02, .3), (.16, .27), (.25, .12), (.27, 0), (.25, -.12), (.16, -.27), (.02, -.3)]
    for r, h in pr: vs += [(x + r * math.cos(a), y + h, z + r * math.sin(a)) for a in np.linspace(0, math.tau, 10, False)]
    for i in range(6): fs += [[i * 10 + k, i * 10 + (k + 1) % 10, i * 10 + 10 + (k + 1) % 10, i * 10 + 10 + k][::-1] for k in range(10)]
    M.add(vs, fs[::1], [[(0, 0)] * 4] * 60, (1, 1, 1), WEST)
for s in (-1, 1):
    awning(-40, -33, s * 11 + s * .02, s * 1.1, "#b5533f", "#d8c7a8"); awning(-38, -31.5, s * 17 - s * .02, -s * 1.1, "#4f7a78", "#d8c7a8"); awning(-49.5, -45.5, s * 14 + s * .02, s * 1.1, "#8a5a86", "#d8c7a8")
    for (xa, za, xb, zb, y) in ((-45, 6, -40, 8, 4.7), (-45, 11, -40, 9.5, 4.5), (-33, 7, -26, 8, 5), (-40, 18.5, -43, 21, 4.8), (-30, 20, -25, 21, 4.8), (-43, 27, -37, 30, 5.2)):
        P = [(xa + (xb - xa) * t, y - 1.1 * t * (1 - t) * 1.6, s * (za + (zb - za) * t)) for t in np.linspace(0, 1, 9)]; tube(P, .018, col("#2a2528"), ME, 5)
        for k in (2, 4, 6): lantern(P[k][0], P[k][1] - .34, P[k][2])
# ── 地面導引（暖＝西、青＝東、金＝中庭）與交付區外環
def arrow(x, z, a, c):
    ca, sa = math.cos(a), math.sin(a); r = lambda p: (x + p[0] * ca - p[1] * sa, .013, z + p[0] * sa + p[1] * ca)
    for o in (0, .7, 1.4): M.add([r(p) for p in ((o, -.6), (o + .5, 0), (o, .6), (o - .28, .6), (o + .22, 0), (o - .28, -.6))], [[5, 4, 1, 0], [4, 3, 2, 1]], [[(0, 0)] * 4] * 2, srgb(c), PAINT)
for s in (-1, 1):
    arrow(-14, s * 41, math.pi, "#c8573e"); arrow(12, s * 41, 0, "#3d9cba"); arrow(0, s * 30.5, -s * math.pi / 2, "#cf9d3c"); arrow(-16, s * 15, math.pi, "#c8573e"); arrow(15, s * 15, 0, "#3d9cba"); arrow(37, s * 40.5, 0, "#3d9cba")
for k, x, y, z in L.P:
    if k == "EXIT": ring(x, .012, z, 3.1, 3.7, srgb("#c79a3e"), PAINT); ring(x, .013, z, 4, 4.12, srgb("#c79a3e"), PAINT)
    if k == "MED": ring(x, .012, z, .9, 1.05, srgb("#5fc9a0"), PAINT)
# ── 遠景天際線
for i in range(90):
    a = i * math.tau / 90 + rng.uniform(-.02, .02); r = rng.uniform(66, 118); x, z = r * math.cos(a), r * math.sin(a)
    if max(abs(x), abs(z)) < 63: k = 64 / max(abs(x), abs(z)); x *= k; z *= k
    w, d_, h = rng.uniform(3.5, 8), rng.uniform(3.5, 8), rng.uniform(9, 34) * (r / 80); c = col(["#75808f", "#8b8491", "#6f7f88", "#9a8c86"][i % 4], .08); u = rng.integers(8) / 8
    for o, U in (((x - w, 0, z + d_), (2 * w, 0, 0)), ((x + w, 0, z - d_), (-2 * w, 0, 0)), ((x + w, 0, z + d_), (0, 0, -2 * d_)), ((x - w, 0, z - d_), (0, 0, 2 * d_))): quad(o, U, (0, h, 0), 1, 1, c, SKY, (u, 0, u + round(np.linalg.norm(U) / 1.5) / 16, round(h / 1.5) / 16))
    quad((x - w, h, z - d_), (2 * w, 0, 0), (0, 0, 2 * d_), 1, 1, c, SKY, (0, 0, .001, .001), flip=True)
# ── 頂點環境遮蔽
print("faces", len(M.f)); V = np.array(M.v); tree = BVHTree.FromPolygons([tuple(v) for v in V], M.f)
dirs = []; k = 28
for i in range(k): r = math.sqrt((i + .5) / k); a = i * 2.39996; dirs.append((r * math.cos(a), r * math.sin(a), math.sqrt(1 - r * r)))
cache = {}; out = []
for f, c, m in zip(M.f, M.c, M.m):
    if m in (GOLD, WEST, EAST, TUN, SIGN, SKY): out.append([(1, 1, 1)] * len(f) if m != SKY else c); continue
    p = V[f]; n = np.cross(p[1] - p[0], p[2] - p[0]); q = np.linalg.norm(n); n = n / q if q > 1e-9 else np.array((0, 1., 0)); row = []; ce = p.mean(0)
    if m == LEAF: out.append(c); continue
    key0 = tuple(np.round(n, 1)); T = np.cross(n, (0, 1, 0) if abs(n[1]) < .9 else (1, 0, 0)); T /= np.linalg.norm(T); Bt = np.cross(n, T)
    for j, i in enumerate(f):
        key = (tuple(np.round(V[i], 2)), key0)
        if key not in cache:
            o = V[i] + (ce - V[i]) * min(.12, .04 / (np.linalg.norm(ce - V[i]) + 1e-6)) + n * .03; h = 0
            for dx, dy, dz in dirs:
                w = T * dx + Bt * dy + n * dz; hit = tree.ray_cast(Vector(o), Vector(w), 5.5)
                if hit[0] is not None: h += 1 - (hit[3] / 5.5) ** .8
            cache[key] = max(.3, 1 - h / k * .95)
        base = c[j] if isinstance(c, list) else c; row.append(tuple(b_ * cache[key] for b_ in base))
    out.append(row)
M.c = out
ob = M.build("ARENA_VISUAL", mats)
# ── 具名碰撞與點位（空物件；縮放＝半尺寸）
def empty(name, x, y, z, s=(1, 1, 1), yaw=0):
    e = bpy.data.objects.new(name, None); e.empty_display_type = "CUBE"; e.location = B(x, y, z); e.scale = (s[0], s[2], s[1]); e.rotation_euler = (0, 0, yaw); bpy.context.collection.objects.link(e)
for i, (x0, x1, z0, z1, y0, y1, st) in enumerate(L.S): empty(f"COL_SOLID_{st}_{i:03}", (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, ((x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2))
for i, (x0, x1, z0, z1, y0, y1, dr, st) in enumerate(L.R):
    a = {"+x": 0, "-z": 1, "-x": 2, "+z": 3}[dr]; h = ((x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2); h = h if a % 2 == 0 else (h[2], h[1], h[0]); empty(f"COL_RAMP_{st}_{i:03}", (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, h, a * math.pi / 2)
cnt = {}
for k, x, y, z in L.P: cnt[k] = cnt.get(k, -1) + 1; empty(f"{k}_{cnt[k]}", x, y, z)
if "--blend" in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=os.path.join(RAW, "urban_arena.blend"))
export(os.path.join(RAW, "urban_arena.glb"), export_image_format="AUTO", export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_tangents=False)
