"""非正方地形的外觀：斜牆、多邊形平台、斜向坡道、胸牆、天橋、煙囪與旋轉掩體。與 shapes.py 的碰撞元件一一對應。"""
from city import *
import shapes as X
class turned:
    """暫時把座標系轉到以 (x, z) 為原點、水平旋轉 a 的框架，沿用所有正方向的建築函式"""
    def __init__(s, x, z, a): s.p = (x, z, math.cos(a), math.sin(a))
    def __enter__(s):
        x, z, c, n = s.p; s.o = M.T; o = s.o; f = lambda v: (x + v[0] * c - v[2] * n, v[1], z + v[0] * n + v[2] * c); M.T = (lambda v: o(f(v))) if o else f
    def __exit__(s, *_): M.T = s.o
def edges(p):
    """每一邊的 (起點, 角度, 長度)，框架的 +z 朝外"""
    A = sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p))); p = p if A < 0 else p[::-1]
    return [(a, math.atan2(b_[1] - a[1], b_[0] - a[0]), math.hypot(b_[0] - a[0], b_[1] - a[1])) for a, b_ in zip(p, p[1:] + p[:1])]
def inset(p, d):
    n = len(p); A = sum(p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1] for i in range(n)); s = 1 if A > 0 else -1; L = []
    for i in range(n):
        a, b_ = p[i], p[(i + 1) % n]; l = math.hypot(b_[0] - a[0], b_[1] - a[1]); nx, nz = s * (b_[1] - a[1]) / l, -s * (b_[0] - a[0]) / l; L.append((nx, nz, nx * a[0] + nz * a[1] - d))
    out = []
    for i in range(n): (a, b_, e), (c, d_, f) = L[i - 1], L[i]; D = a * d_ - b_ * c; out.append(((e * d_ - b_ * f) / D, (a * f - e * c) / D) if abs(D) > 1e-6 else p[i])
    return out
def cap(p, y, c, m, up=True, step=1.4):
    """多邊形頂面，由中心向外分環細分以承接環境遮蔽"""
    n = len(p); cx, cz = sum(v[0] for v in p) / n, sum(v[1] for v in p) / n; A = sum(p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1] for i in range(n))
    for i in range(n):
        a, b_ = p[i], p[(i + 1) % n]; r = max(1, round(max(math.hypot(a[0] - cx, a[1] - cz), math.hypot(b_[0] - cx, b_[1] - cz)) / step)); k = max(1, round(math.hypot(b_[0] - a[0], b_[1] - a[1]) / step))
        P = lambda j, q: (cx + (a[0] + (b_[0] - a[0]) * q / k - cx) * j / r, y, cz + (a[1] + (b_[1] - a[1]) * q / k - cz) * j / r)
        for j in range(r):
            for q in range(k):
                f = [P(j, q), P(j + 1, q), P(j + 1, q + 1), P(j, q + 1)] if j else ([P(0, 0), P(1, q), P(1, q + 1)]); f = f if (A < 0) == up else f[::-1]
                M.add(f, [list(range(len(f)))], [[(v[0] / 4, v[2] / 4) for v in f]], c, m)
def prism(p, y0, y1, c, m, b=.05, step=1.5, top=None, bottom=False):
    for a, t, l in edges(p):
        with turned(*a, t): quad((0, y0, 0), (l, 0, 0), (0, y1 - b - y0, 0), max(1, round(l / step)), max(1, round((y1 - b - y0) / step)), c, m)
    q = inset(p, b); lite = tuple(min(1, k * 1.22 + .02) for k in c) if isinstance(c, tuple) else c
    for (a, t, l), (a2, t2, l2) in zip(edges(p), edges(q)):
        d = lambda o, t_, l_, y: ((o[0], y, o[1]), (o[0] + l_ * math.cos(t_), y, o[1] + l_ * math.sin(t_)))
        (e, f), (g_, h) = d(a, t, l, y1 - b), d(a2, t2, l2, y1); M.add([e, f, h, g_], [[0, 1, 2, 3]], [[(v[0] / 4 + v[2] / 4, v[1] / 4) for v in (e, f, h, g_)]], lite, m)
    tc, tm = top or (c, m); cap(q, y1, tc, tm)
    if bottom: cap(p, y0, c, m, False)
def trim(p, y, h, out, c, m):
    """沿外緣的飾條"""
    for a, t, l in edges(p):
        if l > .5:
            with turned(*a, t): box(.04, l - .04, y, y + h, -.06, out, c, m, .008, 4)
def facade(p, y0, y1, tc, gl, shop=False):
    """量體側面：立柱、內凹面板或窗，讓高台不是一塊素面"""
    H = y1 - y0
    for a, t, l in edges(p):
        n = max(1, round(l / 2.6)); w = l / n
        with turned(*a, t):
            for k in range(n + 1): c = min(max(k * w, .16), l - .16); box(c - .16, c + .16, y0, y1 - .12, -.2, .035, col(tc), WA, .03, 2)
            for k in range(n):
                c, h_ = (k + .5) * w, w / 2 - .34
                if h_ < .35 or H < 1.7: continue
                r = rng.random(); t1 = min(y1 - .55, y0 + 2.6)
                if shop and r < .5: box(c - h_, c + h_, y0 + .3, t1, -.1, .03, col(["#5b6472", "#6b5a52", "#4d6a6c"][k % 3]), CO, .02); box(c - h_, c + h_, t1, t1 + .14, -.1, .1, col("#2b3038"), ME, .02)
                elif r < .75: box(c - h_, c + h_, y0 + .6, t1, -.1, .03, col(tc), WA, .03); box(c - h_ + .1, c + h_ - .1, y0 + .7, t1 - .1, -.08, .045, col("#fff"), GL, .01)
                else: [box(c - h_ * .8, c + h_ * .8, y0 + .7 + s * .2, y0 + .82 + s * .2, -.08, .05, col("#767e88"), ME, .02) for s in range(max(2, int((t1 - y0 - .8) / .2)))]
def platform(e, look):
    p = [tuple(v) for v in e["p"]]; cx, cz = sum(v[0] for v in p) / len(p), sum(v[1] for v in p) / len(p); wc, tc, gl, fl = look(cx, cz); y0, y1 = e["y0"], e["y1"]; st = e.get("st"); big = y1 - y0
    if st == "deck": prism(p, y0, y1, col(fl), FL, .04, bottom=True); trim(p, y1 - .24, .06, .012, (1, 1, 1), gl); return
    if st == "roof":
        prism(p, y0, y1, col(wc), WA, .05, top=(col(tc), FL)); trim(p, y1 - .32, .32, .05, col(tc), WA); trim(p, y1 - .5, .07, .03, (1, 1, 1), gl); trim(p, y0, .4, .05, col(tc), WA); facade(p, y0, y1 - .3, tc, gl, True); return
    prism(p, y0, y1, col(wc if big > 1.8 else tc, .03), WA if big > .8 else FL, .05, top=(col(fl), FL)); trim(p, y1 - .2, .06, .012, (1, 1, 1), gl)
    if big > 1.8: facade(p, y0, y1 - .24, tc, gl); trim(p, y1 - .13, .1, .05, col("#4b5058"), ME)
    if big > .8 or len(p) == 8: q = inset(p, .22); [box_line(a, t, l, y1 + .001, gl) for a, t, l in edges(q)]
def box_line(a, t, l, y, gl):
    with turned(*a, t): quad((0, y + .012, -.05), (l, 0, 0), (0, 0, .05), 1, 1, (1, 1, 1), gl, flip=True)
def slope(e, look):
    x, z, l, w, a = X.line(e); wc, tc, gl, fl = look(x, z); y0, y1 = e["y0"], e["y1"]; ln = 2 * l; f = lambda q, v, dy=0: (q - l, y0 + (y1 - y0) * q / ln + dy, v)
    with turned(x, z, a):
        def sq(q0, q1, v0, v1, c, m, dy, n=1, k=1): o = np.array(f(q0, v0, dy)); u = np.array(f(q1, v0, dy)) - o; v = np.array(f(q0, v1, dy)) - o; quad(o, u, v, n, k, c, m, flip=np.cross(u, v)[1] < 0)
        sq(0, ln, -w, w, col(fl), FL, 0, max(2, round(ln / 1.3)), max(1, round(w * 1.5))); [sq(k + .4, k + .52, -w + .25, w - .25, col("#4c4f57"), PAINT, .012) for k in range(int(ln - .1))]; [sq(.06, ln - .06, s * (w - .14) - .03, s * (w - .14) + .03, (1, 1, 1), gl, .014) for s in (-1, 1)]
        for s in (-1, 1):
            n = max(2, round(ln / 1.4))
            for k in range(n):
                q0, q1 = ln * k / n, ln * (k + 1) / n; P = [(q0 - l, y0, s * w), (q1 - l, y0, s * w), f(q1, s * w), f(q0, s * w)]; P = P[1:] if k == 0 else P; P = P if s > 0 else P[::-1]; M.add(P, [list(range(len(P)))], [[(v[0] / 4, v[1] / 4) for v in P]], col(wc), WA)
        quad((l, y0, w), (0, 0, -2 * w), (0, y1 - y0, 0), 1, 1, col(wc), WA)
        if y0 > .5:
            quad((-l, y0, -w), (ln, 0, 0), (0, 0, 2 * w), 4, 1, col(tc), WA); [box(q - .14, q + .14, 0, y0, s * (w - .3) - .14, s * (w - .3) + .14, col("#4b5058"), ME, .04) for q in (-l * .3, l * .55) for s in (-1, 1)]
def parapet(e, look):
    x, z, l, w, a = X.line(e); wc, tc, gl, fl = look(x, z)
    with turned(x, z, a): box(-l + .03, l - .03, e["y0"], e["y1"] - .08, -w + .04, w - .04, col(tc), WA, .04, 1.4, "b"); box(-l, l, e["y1"] - .12, e["y1"], -w, w, col("#4b5058"), ME, .04, 2); [box(-l + .08, l - .08, e["y0"] + .5, e["y0"] + .56, s * (w - .03) - .02, s * (w - .03) + .02, (1, 1, 1), gl, .006, 4) for s in (-1, 1)]
def span(e, look):
    x, z, l, w, a = X.line(e); wc, tc, gl, fl = look(x, z)
    with turned(x, z, a): slab(-l, l, -w, w, e["y0"], e["y1"], fl, gl)
def stack(e, look):
    """煙囪／中央塔柱：金屬箍、發光環與底座"""
    p = [tuple(v) for v in e["p"]]; cx, cz = sum(v[0] for v in p) / len(p), sum(v[1] for v in p) / len(p); wc, tc, gl, fl = look(cx, cz); y0, y1 = e["y0"], e["y1"]
    prism(p, y0, y1, col(wc), WA, .1, 1.2, top=(col("#3f444d"), ME)); trim(p, y0, .5, .05, col(tc), WA); y = y0 + 1.5
    while y < y1 - .4: trim(p, y, .16, .05, col("#4b5058"), ME); trim(p, y + .2, .07, .03, (1, 1, 1), gl); y += 1.6
    trim(p, y1 - .3, .3, .1, col("#4b5058"), ME)
def piece(x0, x1, z0, z1, y0, y1, st, look, at):
    """單件掩體或建築；座標為自身框架，at 為世界位置（決定配色）"""
    wc, tc, gl, fl = look(*at); h = y1 - y0; n = int(abs(at[0] * 3 + at[1])) ; cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
    if st == "crate":
        crate(x0, x1, z0, z1, y0 - .07, y0 + min(h, 1.25), gl, ["#b4c2d0", "#cbb48e", "#a3c4be"][n % 3])
        if h > 1.4: crate(x0 + .06, x1 - .06, z0 + .06, z1 - .06, y0 + 1.25, y1, gl, "#a5b3c2")
    elif st == "barrier": box(x0 + .05, x1 - .05, y0 - .1, y1 - .1, z0 + .05, z1 - .05, col("#8d8474"), WA, .08); box(x0, x1, y1 - .2, y1, z0, z1, col("#4b5058"), ME, .05); box(x0 + .02, x1 - .02, y0 + .55, y0 + .62, z0 + .02, z1 - .02, (1, 1, 1), gl, .01)
    elif st == "container":
        c = ["#4c8c98", "#c08a3e", "#b0603c"][n % 3]; box(x0 + .08, x1 - .08, y0 + .1, y1 - .06, z0 + .08, z1 - .08, col(c), CO, .02)
        for a in (x0, x1 - .16):
            for b_ in (z0, z1 - .16): box(a, a + .16, y0, y1, b_, b_ + .16, col("#39424c"), ME, .03)
        for y in (y0, y1 - .16):
            for b_ in (z0, z1 - .16): box(x0, x1, y, y + .16, b_, b_ + .16, col("#39424c"), ME, .03)
            for a in (x0, x1 - .16): box(a, a + .16, y, y + .16, z0, z1, col("#39424c"), ME, .03)
    elif st == "planter":
        box(x0, x1, y0, y1, z0, z1, col("#9a9182"), WA, .12); box(x0 + .25, x1 - .25, y1 - .02, y1 + .015, z0 + .25, z1 - .25, col("#3c3128"), PAINT, .01)
        for k in range(7): blob(rng.uniform(x0 + .5, x1 - .5), y1 + .16, rng.uniform(z0 + .5, z1 - .5), rng.uniform(.28, .48), ["#5f8f5a", "#77a05a", "#4e7f63"][k % 3])
    elif st == "billboard": box(x0, x1, y0, y1, z0, z1, col("#6d6a68"), WA, .1); [sign(s, x0, x1, z0, z1, 0, 1.6, 5.6, 2.8, 4 + (at[0] > 0), .03) for s in ("z0", "z1")]
    elif st == "parapet": box(x0 + .06, x1 - .06, y0, y1 - .1, z0 + .06, z1 - .06, col(tc), WA, .03, skip="b"); box(x0, x1, y1 - .22, y1, z0, z1, col("#4b5058"), ME, .05); box(x0 + .1, x1 - .1, y0 + 1.5, y0 + 1.58, z0 + .03, z1 - .03, (1, 1, 1), gl, .01)
    elif st == "west": building(x0, x1, z0, z1, y0, y1, ["#a3705e", "#94685f", "#a58468", "#7f5f6b"][n % 4], "#54424a", WEST, True, words=[[7, 8, 9], [12, 13, 14], [1, 8, 13]][n % 3]); awning(x0 + .5, x1 - .5, z1 + .02, 1.1, ["#b5533f", "#4f7a78", "#8a5a86"][n % 3], "#d8c7a8")
    elif st == "east": building(x0, x1, z0, z1, y0, y1, "#8fa6ae", "#46586a", EAST, words=[2, 12])
def element(e, look, wallf=None):
    t = e["t"]
    if t == "wall": wallf(e)
    elif t == "plat": platform(e, look)
    elif t == "pillar": stack(e, look)
    elif t == "ramp": slope(e, look)
    elif t == "rail": parapet(e, look)
    elif t == "bridge": span(e, look)
    elif t == "cover":
        w, d = e["s"][0] / 2, e["s"][1] / 2
        with turned(*e["c"], math.radians(e["a"])): piece(-w, w, -d, d, e["y0"], e["y1"], e["st"], look, e["c"])
def basin(x0, x1, z0, z1, y, floor, wallc, gl):
    """下沉區：底面、四壁與池緣"""
    n = lambda l: max(1, round(l / 1.3)); quad((x0, y, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), n(x1 - x0), n(z1 - z0), col(floor), FL, flip=True)
    quad((x0, y, z0), (x1 - x0, 0, 0), (0, -y, 0), n(x1 - x0), 2, col(wallc), WA); quad((x0, y, z1), (x1 - x0, 0, 0), (0, -y, 0), n(x1 - x0), 2, col(wallc), WA, flip=True)
    quad((x0, y, z0), (0, 0, z1 - z0), (0, -y, 0), n(z1 - z0), 2, col(wallc), WA, flip=True); quad((x1, y, z0), (0, 0, z1 - z0), (0, -y, 0), n(z1 - z0), 2, col(wallc), WA)
    for a, b_, c, d in ((x0 - .16, x1 + .16, z0 - .16, z0), (x0 - .16, x1 + .16, z1, z1 + .16), (x0 - .16, x0, z0, z1), (x1, x1 + .16, z0, z1)): quad((a, .012, c), (b_ - a, 0, 0), (0, 0, d - c), 4, 1, col("#4b5058"), PAINT, flip=True)
    for a, b_, c, d in ((x0 + .1, x1 - .1, z0, z0 + .03), (x0 + .1, x1 - .1, z1 - .03, z1), (x0, x0 + .03, z0 + .1, z1 - .1), (x1 - .03, x1, z0 + .1, z1 - .1)): box(a, b_, -.2, -.14, c, d, (1, 1, 1), gl, .004, 6)
def nodes(d):
    """具名碰撞節點（空物件；縮放＝半尺寸），供打包時核對"""
    for g_, l in (("SOLID", d["solids"]), ("RAMP", d["ramps"])):
        for i, b_ in enumerate(l): empty(f"COL_{g_}_{b_.get('k') or 'ramp'}_{i:03}", b_["x"], (b_["b"] + b_["t"]) / 2, b_["z"], (b_["w"], (b_["t"] - b_["b"]) / 2, b_["h"]), -b_.get("a", 0))
