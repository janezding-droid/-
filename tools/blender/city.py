"""英灝城共用建築語彙：材質、招牌、倒角方體、立面、遮棚、管線與頂點環境遮蔽。供 arena.py 與 forge.py 使用。"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(__file__))
from common import *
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
signs = ["中庭", "西巷", "東廊", "地下道", "英灝城", "特戰", "交付", "夜市", "茶館", "修甲", "A", "B", "機工", "煙火", "當鋪", "天台"]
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
def shade(reach=5.5):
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
                    w = T * dx + Bt * dy + n * dz; hit = tree.ray_cast(Vector(o), Vector(w), reach)
                    if hit[0] is not None: h += 1 - (hit[3] / reach) ** .8
                cache[key] = max(.3, 1 - h / k * .95)
            base = c[j] if isinstance(c, list) else c; row.append(tuple(b_ * cache[key] for b_ in base))
        out.append(row)
    M.c = out
def empty(name, x, y, z, s=(1, 1, 1), yaw=0):
    e = bpy.data.objects.new(name, None); e.empty_display_type = "CUBE"; e.location = B(x, y, z); e.scale = (s[0], s[2], s[1]); e.rotation_euler = (0, 0, yaw); bpy.context.collection.objects.link(e)
def ring(x, y, z, r0, r1, c, m, n=48):
    vs = [(x + r * math.cos(a), y, z + r * math.sin(a)) for r in (r0, r1) for a in np.linspace(0, math.tau, n, False)]; M.add(vs, [[i, n + i, n + (i + 1) % n, (i + 1) % n][::-1] for i in range(n)], [[(0, 0)] * 4] * n, c, m)
def awning(x0, x1, z, d, c0, c1):
    n = max(2, round((x1 - x0) / .5))
    for k in range(n): a, w = x0 + (x1 - x0) * k / n, (x1 - x0) / n; o = np.array((a, 3.55, z)); quad(o, (w, 0, 0), (0, -.45, d), 1, 1, col(c0 if k % 2 else c1), CLOTH, flip=d < 0)
def lantern(x, y, z):
    vs, fs = [], []; pr = [(.02, .3), (.16, .27), (.25, .12), (.27, 0), (.25, -.12), (.16, -.27), (.02, -.3)]
    for r, h in pr: vs += [(x + r * math.cos(a), y + h, z + r * math.sin(a)) for a in np.linspace(0, math.tau, 10, False)]
    for i in range(6): fs += [[i * 10 + k, i * 10 + (k + 1) % 10, i * 10 + 10 + (k + 1) % 10, i * 10 + 10 + k][::-1] for k in range(10)]
    M.add(vs, fs[::1], [[(0, 0)] * 4] * 60, (1, 1, 1), WEST)
def arrow(x, z, a, c):
    ca, sa = math.cos(a), math.sin(a); r = lambda p: (x + p[0] * ca - p[1] * sa, .013, z + p[0] * sa + p[1] * ca)
    for o in (0, .7, 1.4): M.add([r(p) for p in ((o, -.6), (o + .5, 0), (o, .6), (o - .28, .6), (o + .22, 0), (o - .28, -.6))], [[5, 4, 1, 0], [4, 3, 2, 1]], [[(0, 0)] * 4] * 2, srgb(c), PAINT)
def skyline(near=66):
    for i in range(90):
        a = i * math.tau / 90 + rng.uniform(-.02, .02); r = rng.uniform(near, near + 52); x, z = r * math.cos(a), r * math.sin(a)
        if max(abs(x), abs(z)) < near - 3: k = (near - 2) / max(abs(x), abs(z)); x *= k; z *= k
        w, d_, h = rng.uniform(3.5, 8), rng.uniform(3.5, 8), rng.uniform(9, 34) * (r / 80); c = col(["#75808f", "#8b8491", "#6f7f88", "#9a8c86"][i % 4], .08); u = rng.integers(8) / 8
        for o, U in (((x - w, 0, z + d_), (2 * w, 0, 0)), ((x + w, 0, z - d_), (-2 * w, 0, 0)), ((x + w, 0, z + d_), (0, 0, -2 * d_)), ((x - w, 0, z - d_), (0, 0, 2 * d_))): quad(o, U, (0, h, 0), 1, 1, c, SKY, (u, 0, u + round(np.linalg.norm(U) / 1.5) / 16, round(h / 1.5) / 16))
        quad((x - w, h, z - d_), (2 * w, 0, 0), (0, 0, 2 * d_), 1, 1, c, SKY, (0, 0, .001, .001), flip=True)
