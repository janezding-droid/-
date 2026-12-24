"""非正方地形元件：任意角度的牆、平台、坡道、胸牆、掩體與下沉區。配置檔只列元件，本檔換算成遊戲碰撞資料；外觀由 terrain.py 以同一份元件建立。
wall／plat 為凸多邊形；cover 為旋轉方體；ramp 由低點 a 到高點 b；rail 為沿 a→b 的胸牆；sink 為挖低的矩形地面。"""
import math
q = lambda v: round(v, 3)
def wall(*p, y0=0, y1=10, **k): return dict(t="wall", p=list(p), y0=y0, y1=y1, **k)
def wedge(x, z, dx, dz, **k): return wall((x, z), (x + dx, z), (x, z + dz), **k)                     # 填掉直角牆角，形成斜牆
def plat(*p, y1, y0=0, **k): return dict(t="plat", p=list(p), y0=y0, y1=y1, **k)
def ngon(x, z, r, n=8, a=22.5, sz=1.): return [(x + r * math.cos(math.radians(a + 360 * i / n)), z + sz * r * math.sin(math.radians(a + 360 * i / n))) for i in range(n)]
def disc(x, z, r, y1, y0=0, n=8, a=22.5, **k): return plat(*ngon(x, z, r, n, a), y1=y1, y0=y0, **k)
def pillar(x, z, r, y1, y0=0, n=8, **k): return dict(t="pillar", p=ngon(x, z, r, n), y0=y0, y1=y1, **k)
def cover(x, z, w, d, a, h, st="crate", y0=0): return dict(t="cover", c=(x, z), s=(w, d), a=a, y0=y0, y1=y0 + h, st=st)
def ramp(a, b, w, y1, y0=0, **k): return dict(t="ramp", a=a, b=b, w=w, y0=y0, y1=y1, **k)
def rail(a, b, y0, h=1.0, th=.32): return dict(t="rail", a=a, b=b, y0=y0, y1=y0 + h, w=th)
def bridge(a, b, w, y, th=.4): return dict(t="bridge", a=a, b=b, w=w, y0=y - th, y1=y)                    # 架高的走道板
def sink(x0, x1, z0, z1, y): return dict(t="sink", r=(x0, x1, z0, z1), y=y)
def mirror(e):
    e = dict(e); f = lambda v: (v[0], -v[1])
    if "p" in e: e["p"] = [f(v) for v in e["p"]]
    for k in "abc":
        if k in e and isinstance(e[k], tuple): e[k] = f(e[k])
    if e["t"] == "cover": e["a"] = -e["a"]
    if e["t"] == "sink": a, b, c, d = e["r"]; e["r"] = (a, b, -d, -c)
    return e
def line(e):
    """坡道與胸牆的中心、半長、半寬與角度"""
    (ax, az), (bx, bz) = e["a"], e["b"]; return (ax + bx) / 2, (az + bz) / 2, math.hypot(bx - ax, bz - az) / 2, e["w"] / 2, math.atan2(bz - az, bx - ax)
def convex(p):
    S = [(p[(i + 1) % len(p)][0] - p[i][0]) * (p[(i + 2) % len(p)][1] - p[(i + 1) % len(p)][1]) - (p[(i + 1) % len(p)][1] - p[i][1]) * (p[(i + 2) % len(p)][0] - p[(i + 1) % len(p)][0]) for i in range(len(p))]; return all(v > 1e-6 for v in S) or all(v < -1e-6 for v in S)
def solids(E):
    out = []
    for e in E:
        if "p" in e and not convex(e["p"]): raise ValueError(f"多邊形必須為凸：{e}")
        k = e.get("st") or {"wall": "block", "plat": "terrace", "pillar": "pillar", "rail": "parapet", "bridge": "deck"}.get(e["t"])
        if "p" in e:
            X, Z = [v[0] for v in e["p"]], [v[1] for v in e["p"]]
            out.append(dict(x=q((min(X) + max(X)) / 2), z=q((min(Z) + max(Z)) / 2), w=q((max(X) - min(X)) / 2), h=q((max(Z) - min(Z)) / 2), b=q(e["y0"]), t=q(e["y1"]), k=k, p=[[q(a), q(b)] for a, b in e["p"]]))
        elif e["t"] == "cover": out.append(dict(x=q(e["c"][0]), z=q(e["c"][1]), w=q(e["s"][0] / 2), h=q(e["s"][1] / 2), b=q(e["y0"]), t=q(e["y1"]), k=e["st"], a=q(math.radians(e["a"]))))
        elif e["t"] in ("rail", "bridge"): x, z, l, w, a = line(e); out.append(dict(x=q(x), z=q(z), w=q(l), h=q(w), b=q(e["y0"]), t=q(e["y1"]), k=k, a=q(a)))
    return out
def ramps(E):
    out = []
    for e in E:
        if e["t"] == "ramp": x, z, l, w, a = line(e); out.append(dict(x=q(x), z=q(z), w=q(l), h=q(w), b=q(e["y0"]), t=q(e["y1"]), dx=1, dz=0, a=q(a)))
    return out
def carve(x0, x1, z0, z1, holes):
    """矩形地面扣掉下沉區，切成互不重疊的矩形"""
    R = [(x0, x1, z0, z1)]
    for a, b, c, d in holes:
        N = []
        for p, r, s, t in R:
            A, B_, C, D = max(p, a), min(r, b), max(s, c), min(t, d)
            if A >= B_ or C >= D: N.append((p, r, s, t)); continue
            if s < C: N.append((p, r, s, C))
            if D < t: N.append((p, r, D, t))
            if p < A: N.append((p, A, C, D))
            if B_ < r: N.append((B_, r, C, D))
        R = N
    return R
def inside(s, x, z):
    if "p" in s:
        P = s["p"]; S = [(P[(i + 1) % len(P)][0] - a[0]) * (z - a[1]) - (P[(i + 1) % len(P)][1] - a[1]) * (x - a[0]) for i, a in enumerate(P)]; return all(v >= -1e-6 for v in S) or all(v <= 1e-6 for v in S)
    c, n = math.cos(s.get("a", 0)), math.sin(s.get("a", 0)); u, v = (x - s["x"]) * c + (z - s["z"]) * n, -(x - s["x"]) * n + (z - s["z"]) * c; return abs(u) <= s["w"] + 1e-6 and abs(v) <= s["h"] + 1e-6
def height(S, x, z, top=3.4, skip=("crate", "container", "barrier", "parapet", "planter")):
    """某點最高的可站立面（不含掩體）"""
    best = -9
    for s in S:
        if s["t"] > 9 and "dx" not in s or s.get("k") in skip or not inside(s, x, z): continue
        t = s["t"]
        if "dx" in s: c, n = math.cos(s.get("a", 0)), math.sin(s.get("a", 0)); u, v = (x - s["x"]) * c + (z - s["z"]) * n, -(x - s["x"]) * n + (z - s["z"]) * c; k = u * s["dx"] / s["w"] + v * s["dz"] / s["h"]; t = s["b"] + (s["t"] - s["b"]) * (k + 1) / 2
        if best < t <= top: best = t
    return q(best)
