"""封閉式核心死鬥場地。牆面沿可走區邊界生成，A、B 區與中路各有主題色。執行：python tools/blender/forge.py [forge|citadel]"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from city import *
from terrain import *
import importlib, core_layout, shapes as SH
NAME = next((a for a in sys.argv[1:] if a in ("forge", "citadel")), "forge"); F = importlib.import_module(NAME + "_layout"); BIG = NAME == "citadel"
TOP = 5.4
zone = lambda x, z: "hall" if abs(x) < 4.6 or abs(z) > F.H - 11.5 else "east" if x > 0 else "west"
PAL = dict(west=("#a3705e", "#54424a", WEST, "#83736d"), east=("#8fa6ae", "#46586a", EAST, "#6d7b83"), hall=("#b3a489", "#5e5648", GOLD, "#8a8274"))
if BIG: PAL = dict(west=("#a9bba9", "#64786f", WEST, "#8a8f86"), east=("#ddd6c6", "#57909b", EAST, "#979f9b"), hall=("#e6decf", "#a85a4e", GOLD, "#ada495"))
W, H = F.W, F.H; g = [[any(a <= x + .5 <= b and c <= z + .5 <= d for a, b, c, d, _ in F.OPEN) for x in range(-W, W)] for z in range(-H, H)]
op = lambda x, z: -W <= x < W and -H <= z < H and g[z + H][x + W]
roofed = lambda x, z: any(a - .1 <= x <= b + .1 and c - .1 <= z <= d + .1 for a, b, c, d in F.ROOF)
# ── 地坪
def gc(v):
    x, y, z = v; k = np.clip((abs(x) - 3.5) / 2.5, 0, 1) * np.clip((29 - abs(z)) / 2, 0, 1); a, b_ = map(np.array, (srgb(PAL["hall"][3]), srgb(PAL["east" if x > 0 else "west"][3]))); return tuple(a * (1 - k) + b_ * k)
look = lambda x, z: PAL[zone(x, z)]
WALLS = [e for e in F.EX if e["t"] == "wall"]; inwall = lambda x, z: any(SH.inside(e, x, z) for e in WALLS); SINK = [e for e in F.EX if e["t"] == "sink"]
for x0, x1, z0, z1 in SH.carve(-W, W, -H, H, [e["r"] for e in SINK]): quad((x0, 0, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), max(1, round((x1 - x0) / 1.3)), max(1, round((z1 - z0) / 1.3)), gc, FL, flip=True)
for e in SINK: t = look((e["r"][0] + e["r"][1]) / 2, (e["r"][2] + e["r"][3]) / 2); basin(*e["r"], e["y"], t[3], t[0], t[2])
# ── 沿邊界取得每一面牆的連續線段
runs = []
for side, dx, dz in (("z1", 0, 1), ("z0", 0, -1), ("x1", 1, 0), ("x0", -1, 0)):   # side＝牆朝向可走區的方向
    for i in range(2 * (H if dx == 0 else W)):
        s = None
        for j in range(2 * (W if dx == 0 else H) + 1):
            x, z = (j - W, i - H) if dx == 0 else (i - W, j - H); on = not op(x, z) and op(x + dx, z + dz) and not inwall(x + dx + .5, z + dz + .5)
            if on and s is None: s = j
            if not on and s is not None: runs.append((side, i - (H if dx == 0 else W), s - (W if dx == 0 else H), j - (W if dx == 0 else H))); s = None
q = 0
def run(side, i, a0, a1, m, px, pz, cov):
    """一段連續牆面：底座、腰線、壁柱、窗、捲門與招牌"""
    global q
    A = (side, i, i + 1, i, i + 1); t = zone(px, pz); wc, tc, gl, _ = PAL[t]; L_ = a1 - a0
    face(*A, a0 + .12, a1 - .12, 0, TOP, -.1, .3, col(wc), WA, .02, step=2.6 if BIG else 1.3); face(*A, a0, a1, 0, .45, 0, .3, col(tc), WA, .05); face(*A, a0, a1, TOP - .4, TOP, 0, .5, col(tc), WA, .05); face(*A, a0 + .03, a1 - .03, 2.96, 3.16, -.02, .2, col(tc), WA, .03)
    n = max(1, round(L_ / 2.6)); w = L_ / n
    for k in range(n + 1): p = min(max(a0 + k * w, a0 + .18), a1 - .18); face(*A, p - .18, p + .18, .4, TOP - .35, 0, .3, col(tc if t != "hall" else "#c9bb9d"), WA, .05)
    if L_ > 2.2: face(*A, a0 + .4, a1 - .4, TOP - .66, TOP - .58, -.05, .06, (1, 1, 1), gl, .01)
    for k in range(n):
        c = a0 + (k + .5) * w; h_ = w / 2 - .34; r = rng.random(); q += 1
        if h_ < .4: continue
        if t == "west" and r < .5: face(*A, c - h_, c + h_, .5, 2.7, -.04, .08, col(["#6b5a52", "#5b6472", "#7a4a40"][q % 3]), CO, .02); face(*A, c - h_, c + h_, 2.7, 2.86, .0, .2, col("#2b3038"), ME, .02)
        elif t == "east" and r < .6:
            face(*A, c - h_, c + h_, .7, 2.7, -.04, .08, col("#5c7080"), ME, .04); [face(*A, c - h_ + .15, c + h_ - .15, .95 + .3 * s, 1.08 + .3 * s, -.01, .06, col("#7d929c"), ME, .02) for s in range(5)]
        elif r < .85: face(*A, c - h_, c + h_, .85, 2.6, -.05, .08, col(tc), WA, .04); face(*A, c - h_ + .12, c + h_ - .12, .97, 2.48, -.03, .06, col("#fff"), GL, .01); face(*A, c - .04, c + .04, .97, 2.48, -.01, .06, col(tc), ME, .01)
        else: [face(*A, c - h_ * .7, c + h_ * .7, 1. + s * .2, 1.12 + s * .2, -.03, .08, col("#767e88"), ME, .02) for s in range(6)]
        if not cov(c) and rng.random() < .55: face(*A, c - h_, c + h_, 3.4, 4.6, -.06, .06, col(tc), WA, .03); face(*A, c - h_ + .1, c + h_ - .1, 3.5, 4.5, -.04, .05, col("#fff"), GL, .01)
        elif not cov(c) and t == "west" and q % 3 == 0 and w > 2: sign(side, i, i + 1, i, i + 1, c, 3.45, 1.9, .95, [7, 8, 12, 13][q % 4], .0)
for side, i, a0, a1 in runs:
    m = (a0 + a1) / 2; px, pz = (m, i + .5) if side[0] == "z" else (i + .5, m)
    run(side, i, a0, a1, m, px, pz, lambda c, side=side, i=i: roofed(*((c, i + .5 + (side == "z1") - (side == "z0")) if side[0] == "z" else (i + .5 + (side == "x1") - (side == "x0"), c))))
# ── 斜牆：每一邊只在面向可走區的部分建立立面
for e in WALLS:
    p = [tuple(v) for v in e["p"]]; cap(p, TOP - .02, col("#5d6068"), FL)
    for (ax, az), t, l in edges(p):
        n = max(1, round(l / .25)); dx, dz = math.cos(t), math.sin(t); free = [op(math.floor(ax + dx * l * (k + .5) / n - dz * .2), math.floor(az + dz * l * (k + .5) / n + dx * .2)) and not any(o is not e and SH.inside(o, ax + dx * l * (k + .5) / n - dz * .2, az + dz * l * (k + .5) / n + dx * .2) for o in WALLS) for k in range(n)]; s0 = None
        for k in range(n + 1):
            on = k < n and free[k]
            if on and s0 is None: s0 = k
            if not on and s0 is not None:
                u0, u1 = l * s0 / n, l * k / n; s0 = None
                if u1 - u0 < .4: continue
                w = lambda u, ax=ax, az=az, dx=dx, dz=dz: (ax + dx * u, az + dz * u); m = (u0 + u1) / 2
                with turned(ax, az, t): run("z1", -1, u0, u1, m, *w(m), lambda c, w=w, dx=dx, dz=dz: roofed(w(c)[0] - dz * .5, w(c)[1] + dx * .5))
# ── 區域標示：各入口上方的 A／B 大字與地面箭頭
for side, i, a, y, k in F.SIGNS:
    x, z, dx, dz = (a, i, 0, 1 if side == "z1" else -1) if side[0] == "z" else (i, a, 1 if side == "x1" else -1, 0)
    if op(math.floor(x), math.floor(z)) or not op(math.floor(x + dx), math.floor(z + dz)) or inwall(x + dx + .5 * (dz != 0), z + dz + .5 * (dx != 0)): print("招牌位置無效，略過", (side, i, a, k)); continue
    if y: sign(side, i, i + 1, i, i + 1, a, y, 2.9, 1.45, k, .02)
for x, z, a, c in F.ARROWS: arrow(x, z, a, c)
DATA = core_layout.data(F); FLOOR = DATA["solids"] + DATA["ramps"]; up = lambda x, z: SH.height(FLOOR, x, z, 1.6)
for (x0, x1, z0, z1), c in zip(F.SITES, ("#3d9cba", "#c8573e")):
    # 區域邊線逐格貼合地面高低，斜坡與牆內略過
    for (a, b_, d, e) in ((x0, x1, z0, z0 + .16), (x0, x1, z1 - .16, z1), (x0, x0 + .16, z0, z1), (x1 - .16, x1, z0, z1)):
        n = round(max(b_ - a, e - d) / .5); al = b_ - a > e - d
        for k in range(n):
            u0, u1 = (a + (b_ - a) * k / n, a + (b_ - a) * (k + 1) / n) if al else (a, b_); v0, v1 = (d, e) if al else (d + (e - d) * k / n, d + (e - d) * (k + 1) / n); h = [up(u, v) for u in (u0, u1) for v in (v0, v1)]
            if max(h) - min(h) < .02 and not inwall(u0, v0): quad((u0, h[0] + .014, v0), (u1 - u0, 0, 0), (0, 0, v1 - v0), 1, 1, srgb(c), PAINT, flip=True)
    for q_ in F.EX:
        if q_["t"] == "plat" and len(q_["p"]) == 8:
            cx, cz = sum(v[0] for v in q_["p"]) / 8, sum(v[1] for v in q_["p"]) / 8; r = math.hypot(q_["p"][0][0] - cx, q_["p"][0][1] - cz)
            if x0 < cx < x1 and z0 < cz < z1: ring(cx, q_["y1"] + .012, cz, r * .78, r * .82, srgb(c), PAINT); ring(cx, q_["y1"] + .012, cz, r * .5, r * .62, srgb(c), PAINT)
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
for x0, x1, z0, z1, h, st in F.COVER: piece(x0, x1, z0, z1, 0, h, st, look, ((x0 + x1) / 2, (z0 + z1) / 2))
for e in F.EX:
    if e["t"] not in ("wall", "sink"): element(e, look)
# ── 牆後樓房：退縮量體、窗與屋頂設備，讓露天區望出去仍是城市
for x0, x1, z0, z1 in core_layout.walls(F):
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
for x0, x1, z0, z1 in core_layout.walls(F): quad((x0, TOP - .02, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), max(1, round((x1 - x0) / 4)), max(1, round((z1 - z0) / 4)), col("#5d6068"), FL, flip=True)
# ── B 區燈籠與遮棚、中路吊旗、A 區管線
for xa, za, xb, zb, y in F.LINES:
    P = [(xa + (xb - xa) * t, y - .9 * 4 * t * (1 - t) * .5, za + (zb - za) * t) for t in np.linspace(0, 1, 13)]; tube(P, .018, col("#2a2528"), PAINT, 5); [lantern(P[k][0], P[k][1] - .34, P[k][2]) for k in (2, 4, 6, 8, 10)]
[awning(*a) for a in F.AWNING]
for z, hw in F.FLAGS: box(-hw, hw, 4.7, 4.95, z - .15, z + .15, col("#5e5648"), ME, .04); [quad((x, 4.7, z), (1.1, 0, 0), (0, -1.15, 0), 1, 1, col("#8f3a32" if BIG else "#a8873f"), CLOTH) for x in (-2.7, 1.6)]
for z, pa, pb in F.PIPES: tube([(pa, 4.75, z), (pb, 4.75, z)], .16, col("#5f727c"), PAINT, 10); [box(x - .22, x + .22, 4.5, 5, z - .22, z + .22, col("#46586a"), ME, .04) for x in np.linspace(pa + 3, pb - 1, 4)]
skyline(F.H + 14); shade()
ob = M.build(NAME.upper() + "_VISUAL", mats); d = core_layout.data(F)
nodes(d)
for t, l in enumerate(d["spawns"]): [empty(f"SPAWN_{t}_{i}", v["x"], v["y"], v["z"]) for i, v in enumerate(l)]
export(os.path.join(RAW, NAME + ".glb"), export_image_format="AUTO", export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_tangents=False)
