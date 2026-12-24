"""建築化英灝城場地：具名碰撞節點 + 分區建築。執行：python tools/blender/arena.py"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from city import *
from terrain import *
import layout as L
# ── 依配置生成
ZONE = lambda x, z: "west" if x < -14.6 else "east" if x > 14.6 else "hall"
FCOL = {"west": "#83736d", "east": "#6d7b83", "hall": "#8a8274"}
def gcol(v):
    x, y, z = v; w = np.clip((-x - 13) / 5, 0, 1); e = np.clip((x - 13) / 5, 0, 1); a, b_, c = map(np.array, (srgb(FCOL["west"]), srgb(FCOL["east"]), srgb(FCOL["hall"]))); return tuple(a * w + b_ * e + c * (1 - w - e))
LOOK = dict(west=("#a5805f", "#5c4844", WEST, "#8b6f66"), east=("#8fa6ae", "#46586a", EAST, "#7892a0"), hall=("#a89c86", "#5e5648", GOLD, "#9b8d70")); look = lambda x, z: LOOK[ZONE(x, z)]
for x0, x1, z0, z1, y0, y1, st in L.S:
    cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
    if st == "basin": t = look(cx, cz); basin(x0, x1, z0, z1, y1, t[3], t[0], t[2])
    elif st == "ground":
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
def tall(e):
    """主廳斜牆與邊界扶壁"""
    p = [tuple(v) for v in e["p"]]
    if e.get("st") == "edge": prism(p, 0, 7.5, col("#6c6f78"), WA, .1, 3); trim(p, 7.4, .8, .1, col("#3f444d"), ME); cap(p, 8.2, col("#3f444d"), ME); trim(p, 3.1, .3, .04, col("#4c5059"), WA); trim(p, 6.6, .08, .03, (1, 1, 1), look(*p[0])[2]); return
    prism(p, 0, 8, col("#a89c86"), WA, .06); trim(p, 0, .7, .03, col("#5e5648"), WA); trim(p, 7.5, .5, .03, col("#5e5648"), WA); trim(p, 3.75, .27, .02, col("#7a6c4e"), ME); trim(p, 7.2, .1, .04, (1, 1, 1), GOLD)
    for a, t, l in edges(p):
        if l > 2:
            with turned(*a, t): [box(c - .22, c + .22, .6, 7.6, -.2, .04, col("#c4b89e"), WA, .05) for c in (.3, l / 2, l - .3)]; [box(c - .5, c + .5, 4.7, 6.7, -.1, .05, col("#fff"), GL, .02) for c in (l * .27, l * .73)]
for e in L.EX: element(e, look, tall)
# ── 主廳寶座、桁架、吊燈（高於 8 m，不影響碰撞）
for r0, r1, m, c in ((2.2, 2.3, GOLD, (1, 1, 1)), (2.6, 3.4, PAINT, srgb("#a98a4a")), (3.5, 3.56, GOLD, (1, 1, 1)), (6.4, 6.7, PAINT, srgb("#7d6b48"))): ring(0, .014, 0, r0, r1, c, m, 64)
for z in range(-10, 11, 5):
    box(-14, 14, 8, 8.35, z - .18, z + .18, col("#4d4a46"), ME, .04, 4); box(-14, 14, 9.3, 9.55, z - .12, z + .12, col("#4d4a46"), ME, .04, 4)
    for k in range(-6, 7):
        tube([(k * 2, 8.3, z), (k * 2 + 1, 9.35, z)], .06, col("#5a5752"), ME, 6); tube([(k * 2 + 1, 9.35, z), (k * 2 + 2, 8.3, z)], .06, col("#5a5752"), ME, 6) if k < 6 else None
for z in (-5, 5): box(-4, 4, 7.72, 7.86, z - .12, z + .12, (1, 1, 1), GOLD, .02, 9); [tube([(x, 7.8, z), (x, 8.1, z)], .03, col("#333"), ME, 6) for x in (-3.5, 3.5)]
# ── 西巷：遮雨棚、燈籠、晾繩（離地 3.4 m 以上）
for s in (-1, 1):
    for (xa, za, xb, zb, y) in ((-45, 6, -40, 8, 4.7), (-45, 11, -40, 9.5, 4.5), (-33, 7, -26, 8, 5), (-40, 18.5, -43, 21, 4.8), (-30, 20, -25, 21, 4.8), (-43, 27, -37, 30, 5.2)):
        P = [(xa + (xb - xa) * t, y - 1.1 * t * (1 - t) * 1.6, s * (za + (zb - za) * t)) for t in np.linspace(0, 1, 9)]; tube(P, .018, col("#2a2528"), ME, 5)
        for k in (2, 4, 6): lantern(P[k][0], P[k][1] - .34, P[k][2])
# ── 地面導引（暖＝西、青＝東、金＝中庭）與交付區外環
for s in (-1, 1):
    arrow(-14, s * 41, math.pi, "#c8573e"); arrow(12, s * 41, 0, "#3d9cba"); arrow(0, s * 30.5, -s * math.pi / 2, "#cf9d3c"); arrow(-16, s * 15, math.pi, "#c8573e"); arrow(15, s * 15, 0, "#3d9cba"); arrow(37, s * 40.5, 0, "#3d9cba")
for k, x, y, z in L.P:
    if k == "EXIT": ring(x, .012, z, 3.1, 3.7, srgb("#c79a3e"), PAINT); ring(x, .013, z, 4, 4.12, srgb("#c79a3e"), PAINT)
    if k == "MED": ring(x, .012, z, .9, 1.05, srgb("#5fc9a0"), PAINT)
skyline(); shade()
ob = M.build("ARENA_VISUAL", mats)
# ── 具名碰撞與點位
nodes(L.data())
cnt = {}
for k, x, y, z in L.P: cnt[k] = cnt.get(k, -1) + 1; empty(f"{k}_{cnt[k]}", x, y, z)
if "--blend" in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=os.path.join(RAW, "urban_arena.blend"))
export(os.path.join(RAW, "urban_arena.glb"), export_image_format="AUTO", export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_tangents=False)
