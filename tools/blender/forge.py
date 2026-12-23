"""煉核坊：封閉式核心死鬥場地。牆面沿可走區邊界生成，東側 A 區鋼構、西側 B 區磚造燈市、中路金石。執行：python tools/blender/forge.py"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from city import *
import forge_layout as F
TOP = 5.4
zone = lambda x, z: "hall" if abs(x) < 4.6 or abs(z) > 28.5 else "east" if x > 0 else "west"
PAL = dict(west=("#a3705e", "#54424a", WEST, "#83736d"), east=("#8fa6ae", "#46586a", EAST, "#6d7b83"), hall=("#b3a489", "#5e5648", GOLD, "#8a8274"))
W, H = F.W, F.H; g = [[any(a <= x + .5 <= b and c <= z + .5 <= d for a, b, c, d, _ in F.OPEN) for x in range(-W, W)] for z in range(-H, H)]
op = lambda x, z: -W <= x < W and -H <= z < H and g[z + H][x + W]
roofed = lambda x, z: any(a - .1 <= x <= b + .1 and c - .1 <= z <= d + .1 for a, b, c, d in F.ROOF)
# ── 地坪
def gc(v):
    x, y, z = v; k = np.clip((abs(x) - 3.5) / 2.5, 0, 1) * np.clip((29 - abs(z)) / 2, 0, 1); a, b_ = map(np.array, (srgb(PAL["hall"][3]), srgb(PAL["east" if x > 0 else "west"][3]))); return tuple(a * (1 - k) + b_ * k)
quad((-W, 0, -H), (2 * W, 0, 0), (0, 0, 2 * H), 58, 61, gc, FL, flip=True)
# ── 沿邊界取得每一面牆的連續線段
runs = []
for side, dx, dz in (("z1", 0, 1), ("z0", 0, -1), ("x1", 1, 0), ("x0", -1, 0)):   # side＝牆朝向可走區的方向
    for i in range(2 * (H if dx == 0 else W)):
        s = None
        for j in range(2 * (W if dx == 0 else H) + 1):
            x, z = (j - W, i - H) if dx == 0 else (i - W, j - H); on = not op(x, z) and op(x + dx, z + dz)
            if on and s is None: s = j
            if not on and s is not None: runs.append((side, i - (H if dx == 0 else W), s - (W if dx == 0 else H), j - (W if dx == 0 else H))); s = None
q = 0
for side, i, a0, a1 in runs:
    A = (side, i, i + 1, i, i + 1); m = (a0 + a1) / 2; px, pz = (m, i + .5) if side[0] == "z" else (i + .5, m); t = zone(px, pz); wc, tc, gl, _ = PAL[t]; L_ = a1 - a0
    face(*A, a0 + .12, a1 - .12, 0, TOP, -.1, .3, col(wc), WA, .02, step=1.3); face(*A, a0, a1, 0, .45, 0, .3, col(tc), WA, .05); face(*A, a0, a1, TOP - .4, TOP, 0, .5, col(tc), WA, .05); face(*A, a0 + .03, a1 - .03, 2.96, 3.16, -.02, .2, col(tc), WA, .03)
    n = max(1, round(L_ / 2.6)); w = L_ / n
    for k in range(n + 1): p = min(max(a0 + k * w, a0 + .18), a1 - .18); face(*A, p - .18, p + .18, .4, TOP - .35, 0, .3, col(tc if t != "hall" else "#c9bb9d"), WA, .05)
    if L_ > 2.2: face(*A, a0 + .4, a1 - .4, TOP - .66, TOP - .58, -.05, .06, (1, 1, 1), gl, .01)
    for k in range(n):
        c = a0 + (k + .5) * w; h_ = w / 2 - .34; r = rng.random(); q += 1; X, Z = (c, i + .5) if side[0] == "z" else (i + .5, c)
        if h_ < .4: continue
        cov = roofed(X + (side == "x1") - (side == "x0"), Z + (side == "z1") - (side == "z0"))
        if t == "west" and r < .5: face(*A, c - h_, c + h_, .5, 2.7, -.04, .08, col(["#6b5a52", "#5b6472", "#7a4a40"][q % 3]), CO, .02); face(*A, c - h_, c + h_, 2.7, 2.86, .0, .2, col("#2b3038"), ME, .02)
        elif t == "east" and r < .6:
            face(*A, c - h_, c + h_, .7, 2.7, -.04, .08, col("#5c7080"), ME, .04); [face(*A, c - h_ + .15, c + h_ - .15, .95 + .3 * s, 1.08 + .3 * s, -.01, .06, col("#7d929c"), ME, .02) for s in range(5)]
        elif r < .85: face(*A, c - h_, c + h_, .85, 2.6, -.05, .08, col(tc), WA, .04); face(*A, c - h_ + .12, c + h_ - .12, .97, 2.48, -.03, .06, col("#fff"), GL, .01); face(*A, c - .04, c + .04, .97, 2.48, -.01, .06, col(tc), ME, .01)
        else: [face(*A, c - h_ * .7, c + h_ * .7, 1. + s * .2, 1.12 + s * .2, -.03, .08, col("#767e88"), ME, .02) for s in range(6)]
        if not cov and rng.random() < .55: face(*A, c - h_, c + h_, 3.4, 4.6, -.06, .06, col(tc), WA, .03); face(*A, c - h_ + .1, c + h_ - .1, 3.5, 4.5, -.04, .05, col("#fff"), GL, .01)
        elif not cov and t == "west" and q % 3 == 0 and w > 2: sign(side, i, i + 1, i, i + 1, c, 3.45, 1.9, .95, [7, 8, 12, 13][q % 4], .0)
# ── 區域標示：各入口上方的 A／B 大字與地面箭頭
for side, i, a, y, k in (("z0", 9, 28, 3.3, 10), ("z1", -4, 21, 3.3, 10), ("z0", 14, 6, 3.2, 10), ("x0", 13, 0, 0, 0), ("z0", 9, -21, 3.3, 11), ("z1", 0, -28, 3.3, 11), ("x1", -35, -9, 3.3, 11), ("x0", 34, -9, 3.3, 10), ("z1", -21, 15, 3.3, 10), ("z1", -20, -25, 3.3, 11)):
    if y: sign(side, i, i + 1, i, i + 1, a, y, 2.9, 1.45, k, .02)
for x, z, a, c in ((12, 26, 0, "#3d9cba"), (-12, 26, math.pi, "#c8573e"), (26, 19, -math.pi / 2, "#3d9cba"), (-27.5, 19, -math.pi / 2, "#c8573e"), (0, 17, -math.pi / 2, "#cf9d3c"), (-10, 14, math.pi, "#c8573e"), (10, 16, 0, "#3d9cba"), (14, -25.5, 0, "#3d9cba"), (-14, -25.5, math.pi, "#c8573e")): arrow(x, z, a, c)
for (x0, x1, z0, z1), c in zip(F.SITES, ("#3d9cba", "#c8573e")):
    for (a, b_, d, e) in ((x0, x1, z0, z0 + .16), (x0, x1, z1 - .16, z1), (x0, x0 + .16, z0, z1), (x1 - .16, x1, z0, z1)): quad((a, .012, d), (b_ - a, 0, 0), (0, 0, e - d), 1, 1, srgb(c), PAINT, flip=True)
    X, Z = (x0 + x1) / 2, (z0 + z1) / 2; ring(X, .012, Z, 2.5, 2.62, srgb(c), PAINT); ring(X, .012, Z, 1.6, 2., srgb(c), PAINT)
# ── 屋頂、門楣、掩體、高台
for x0, x1, z0, z1 in F.ROOF:
    t = zone((x0 + x1) / 2, (z0 + z1) / 2); wc, tc, gl, _ = PAL[t]; box(x0 - .3, x1 + .3, 4.2, 4.62, z0, z1, col(tc), WA, .05, 1.5); al = x1 - x0 > z1 - z0; n = max(1, round(max(x1 - x0, z1 - z0) / 3))
    for k in range(n + 1):
        p = (x0 if al else z0) + .2 + (max(x1 - x0, z1 - z0) - .4) * k / n
        if al: box(p - .14, p + .14, 3.98, 4.22, z0, z1, col("#4b5058"), ME, .03)
        else: box(x0, x1, 3.98, 4.22, p - .14, p + .14, col("#4b5058"), ME, .03)
    for k in range(n):
        p = (x0 if al else z0) + .2 + (max(x1 - x0, z1 - z0) - .4) * (k + .5) / n; cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
        if al: box(p - .7, p + .7, 4.12, 4.19, cz - .08, cz + .08, (1, 1, 1), gl, .01)
        else: box(cx - .08, cx + .08, 4.12, 4.19, p - .7, p + .7, (1, 1, 1), gl, .01)
for x0, x1, z0, z1, h, st in F.COVER:
    gl = PAL[zone((x0 + x1) / 2, (z0 + z1) / 2)][2]
    if st == "crate":
        crate(x0, x1, z0, z1, 0, min(h, 1.25), gl, ["#b4c2d0", "#cbb48e", "#a3c4be"][int(abs(x0 * 3)) % 3])
        if h > 1.3: crate(x0, x1, z0, z1, 1.25, h, gl, "#a5b3c2")
    elif st == "barrier": box(x0 + .05, x1 - .05, 0, h - .1, z0 + .05, z1 - .05, col("#8d8474"), WA, .08); box(x0, x1, h - .2, h, z0, z1, col("#4b5058"), ME, .05); box(x0 + .02, x1 - .02, .55, .62, z0 + .02, z1 - .02, (1, 1, 1), gl, .01)
    else:
        c = "#4c8c98" if x0 > 0 else "#b0603c"; box(x0 + .08, x1 - .08, .12, h - .06, z0 + .08, z1 - .08, col(c), CO, .02)
        for a in (x0, x1 - .16):
            for b_ in (z0, z1 - .16): box(a, a + .16, 0, h, b_, b_ + .16, col("#39424c"), ME, .03)
        for y in (0, h - .16):
            for b_ in (z0, z1 - .16): box(x0, x1, y, y + .16, b_, b_ + .16, col("#39424c"), ME, .03)
            for a in (x0, x1 - .16): box(a, a + .16, y, y + .16, z0, z1, col("#39424c"), ME, .03)
for x0, x1, z0, z1, y0, y1 in F.PLAT:
    t = zone((x0 + x1) / 2, 0); box(x0, x1, y0, y1, z0, z1, col("#8299a3" if t == "east" else "#957468"), FL, .05, 1.2); box(x0 + .02, x1 - .02, y1 - .3, y1 - .22, z0 - .015, z1 + .015, (1, 1, 1), PAL[t][2], .005); box(x0 - .015, x1 + .015, y1 - .3, y1 - .22, z0 + .02, z1 - .02, (1, 1, 1), PAL[t][2], .005)
for x0, x1, z0, z1, y0, y1, d in F.RAMP:
    al = d[1] == "x"; up = d[0] == "+"; ln = (x1 - x0) if al else (z1 - z0); wd = (z1 - z0) if al else (x1 - x0); f = lambda q_, w, dy=0: ((x0 + (q_ if up else ln - q_), y0 + (y1 - y0) * q_ / ln + dy, z0 + w) if al else (x0 + w, y0 + (y1 - y0) * q_ / ln + dy, z0 + (q_ if up else ln - q_)))
    def sq(q0, q1, w0, w1, c, m, dy, n=1, k=1): o = np.array(f(q0, w0, dy)); u = np.array(f(q1, w0, dy)) - o; v = np.array(f(q0, w1, dy)) - o; quad(o, u, v, n, k, c, m, flip=np.cross(u, v)[1] < 0)
    gl = PAL[zone(x0, 0)][2]; sq(0, ln, 0, wd, col("#7892a0" if x0 > 0 else "#8b6f66"), FL, 0, 4, 3); [sq(k + .4, k + .52, .25, wd - .25, col("#4c4f57"), PAINT, .012) for k in range(int(ln))]; [sq(.1, ln - .1, w, w + .06, (1, 1, 1), gl, .014) for w in (.08, wd - .14)]
    for w in (0, wd):
        p = [np.array(v) for v in (f(0, w), f(ln, w), np.array(f(ln, w)) * (1, 0, 1) + (0, y0, 0))]; out = np.array((0, 0, 1 if w else -1) if al else (1 if w else -1, 0, 0))
        if np.dot(np.cross(p[1] - p[0], p[2] - p[0]), out) < 0: p.reverse()
        M.add([tuple(v) for v in p], [[0, 1, 2]], [[(v[0] / 4 + v[2] / 4, v[1] / 4) for v in p]], col("#6d7f88" if x0 > 0 else "#7d645b"), WA)
# ── 牆後樓房：退縮量體、窗與屋頂設備，讓露天區望出去仍是城市
for x0, x1, z0, z1 in F.walls():
    if x1 - x0 < 4 or z1 - z0 < 4: continue
    nx, nz = max(1, round((x1 - x0) / 9)), max(1, round((z1 - z0) / 9))
    for a in range(nx):
        for b_ in range(nz):
            X0, X1 = x0 + (x1 - x0) * a / nx + 1.1, x0 + (x1 - x0) * (a + 1) / nx - .5; Z0, Z1 = z0 + (z1 - z0) * b_ / nz + 1.1, z0 + (z1 - z0) * (b_ + 1) / nz - .5; t = zone((X0 + X1) / 2, (Z0 + Z1) / 2); h = rng.uniform(6.6, 10.5); wc, tc, gl, _ = PAL[t]
            if X1 - X0 < 1.5 or Z1 - Z0 < 1.5: continue
            box(X0, X1, TOP - .1, h, Z0, Z1, col(wc, .07), WA, .04, 3, "b"); box(X0 - .12, X1 + .12, h - .3, h, Z0 - .12, Z1 + .12, col(tc), WA, .05, 4); box(X0 - .02, X1 + .02, h - .5, h - .42, Z0 - .02, Z1 + .02, (1, 1, 1), gl, .01, 9)
            for s in ("z0", "z1", "x0", "x1"):
                u0, u1 = (X0, X1) if s[0] == "z" else (Z0, Z1); m = int((u1 - u0) / 1.7)
                for k in range(m): c = u0 + (k + .5) * (u1 - u0) / m; face(s, X0, X1, Z0, Z1, c - .45, c + .45, TOP + .45, min(h - .75, TOP + 1.75), .02, .05, col("#fff"), GL, .01)
            box((X0 + X1) / 2 - .6, (X0 + X1) / 2 + .6, h, h + 1, (Z0 + Z1) / 2 - .5, (Z0 + Z1) / 2 + .5, col("#8b9098"), ME, .05)
quad((-W, TOP - .12, -H), (2 * W, 0, 0), (0, 0, 2 * H), 1, 1, col("#4b4f58"), FL, flip=True) if False else None
for x0, x1, z0, z1 in F.walls(): quad((x0, TOP - .02, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), max(1, round((x1 - x0) / 4)), max(1, round((z1 - z0) / 4)), col("#5d6068"), FL, flip=True)
# ── B 區燈籠與遮棚、中路吊旗、A 區管線
for xa, za, xb, zb, y in ((-34, -8, -13, -10, 5), (-32, 4, -18, 8.6, 4.9), (-34, -14, -13, -16.5, 5), (-31, 24, -13, 28.6, 5)):
    P = [(xa + (xb - xa) * t, y - .9 * 4 * t * (1 - t) * .5, za + (zb - za) * t) for t in np.linspace(0, 1, 13)]; tube(P, .018, col("#2a2528"), PAINT, 5); [lantern(P[k][0], P[k][1] - .34, P[k][2]) for k in (2, 4, 6, 8, 10)]
awning(-33.9, -30.4, -1.05, -1., "#b5533f", "#d8c7a8"); awning(-17.4, -13.6, -1.05, -1., "#4f7a78", "#d8c7a8")
for z in (-10.5, 5.2, 12.6): box(-4, 4, 4.7, 4.95, z - .15, z + .15, col("#5e5648"), ME, .04); [quad((x, 4.7, z), (1.1, 0, 0), (0, -1.15, 0), 1, 1, col("#a8873f"), CLOTH) for x in (-2.7, 1.6)]
for z in (-7.5, -15.5): tube([(13, 4.75, z), (34, 4.75, z)], .16, col("#5f727c"), PAINT, 10); [box(x - .22, x + .22, 4.5, 5, z - .22, z + .22, col("#46586a"), ME, .04) for x in (16, 22, 28, 33)]
skyline(54); shade()
ob = M.build("FORGE_VISUAL", mats); d = F.data()
for i, b_ in enumerate(d["solids"]): empty(f"COL_SOLID_{b_['k']}_{i:03}", b_["x"], (b_["b"] + b_["t"]) / 2, b_["z"], (b_["w"], (b_["t"] - b_["b"]) / 2, b_["h"]))
for t, l in enumerate(d["spawns"]): [empty(f"SPAWN_{t}_{i}", v["x"], v["y"], v["z"]) for i, v in enumerate(l)]
export(os.path.join(RAW, "forge.glb"), export_image_format="AUTO", export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_tangents=False)
