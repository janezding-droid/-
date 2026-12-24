"""英灝城 104×104 m 場地配置。南北鏡射保持攻守公平，東西兩翼刻意不對稱。
正方向的量體用 solid／ramp；斜向與多邊形元件放在 EX（見 shapes.py）。執行 python tools/blender/layout.py 會輸出 src/config/arena.json；arena.py 以同一份資料建立外觀。"""
import shapes as X
from shapes import cover, disc, ngon, pillar, plat, rail, sink, wall, wedge, bridge
S, R, P, EX = [], [], [], []
def solid(x0, x1, z0, z1, y0, y1, st, mirror=True):
    S.append((x0, x1, z0, z1, y0, y1, st))
    if mirror: S.append((x0, x1, -z1, -z0, y0, y1, st))
def ramp(x0, x1, z0, z1, y0, y1, d, st, mirror=True):
    """d：往上坡的方向，+x -x +z -z"""
    R.append((x0, x1, z0, z1, y0, y1, d, st))
    if mirror: R.append((x0, x1, -z1, -z0, y0, y1, {"+z": "-z", "-z": "+z"}.get(d, d), st))
def spot(kind, x, y, z, mirror=True):
    P.append((kind, x, y, z))
    if mirror: P.append((kind, x, y, -z))
def ex(*l, mirror=True):
    for e in l:
        EX.append(e)
        if mirror: EX.append(X.mirror(e))
# ── 地面：扣掉下沉劇場與兩條乾溪溝；地下捷徑維持不變
HOLE = [(-7, 7, 17.2, 24, -1.1), (24, 38, 39.4, 44.4, -1.2), (-38, -25, 38.2, 43, -1.2)]
for r in X.carve(-52, 52, 2, 52, [h[:4] for h in HOLE]): solid(*r, -3.6, 0, "ground")
for h in HOLE: solid(*h[:4], -3.6, h[4], "basin")
solid(31, 52, -2, 2, -3.6, 0, "ground", False); solid(-52, -31, -2, 2, -3.6, 0, "ground", False)
solid(-31, 31, -2, 2, -3.8, -3.2, "tunnel", False)
solid(-17, -7.5, -2, 2, -.35, 0, "ground", False); solid(-5.5, 17, -2, 2, -.35, 0, "ground", False)
ramp(24, 31, -2, 2, -3.2, 0, "+x", "stair", False); ramp(-31, -24, -2, 2, -3.2, 0, "-x", "stair", False)
# ── 中央主廳：四角削斜成八角形，夾層跟著轉折
for s in (-1, 1):
    a, b = sorted((s * 13.5, s * 14.5)); solid(a, b, 3, 8.4, 0, 8, "hall")
    solid(a, b, -3, 3, 7, 8, "hall", False)
    a, b = sorted((s * 4, s * 10.4)); solid(a, b, 11.5, 12.5, 0, 8, "hall")
    ex(wall((s * 13.5, 8.4), (s * 14.5, 8.4), (s * 14.5, 8.9), (s * 10.8, 12.5), (s * 10.4, 12.5), (s * 10.4, 11.5), y1=8, st="hall"))
    ex(plat((s * 9, -11.5), (s * 10.4, -11.5), (s * 13.5, -8.4), (s * 13.5, 8.4), (s * 10.4, 11.5), (s * 9, 11.5), y0=3.6, y1=4, st="deck"), mirror=False)
    a, b = sorted((s * 2.5, s * 9)); ramp(a, b, 8, 11, 0, 4, "+x" if s > 0 else "-x", "ramp")
    a, b = sorted((s * 9, s * 9.6)); solid(a, b, 5, 5.6, 0, 3.6, "pillar")
    ex(rail((s * 9.15, 1.6), (s * 9.15, 7.6), 4, .95, .24))
solid(-4, 4, 11.5, 12.5, 4.6, 8, "hall")
solid(-9, 9, -1.25, 1.25, 3.6, 4, "deck", False)
# ── 西翼：歪斜巷弄。屋頂之間以天橋相連，從矮屋一路可走到夜市上方
solid(-20, -14.5, -1.5, 1.5, 3.6, 4, "deck", False); solid(-20, -17, 1.5, 6, 3.6, 4, "deck")
ex(plat((-26, 5), (-20, 5), (-20, 11), (-22.4, 13.4), (-26, 13.4), y1=4, st="roof")); ramp(-29, -26, 5, 13, 0, 4, "-z", "stair")
ex(plat(*[(-21.4 + x, 22 + z) for x, z in ((-3.8, -2.6), (.6, -4), (3.9, -1), (2.8, 3), (-2.2, 3.8))], y1=4, st="roof"), bridge((-23.6, 12.8), (-22.4, 19.4), 1.9, 4), rail((-19.3, 18.7), (-17.9, 20.4), 4), rail((-18.2, 23.6), (-19.4, 24.8), 4), rail((-20.2, 9.4), (-20.2, 6.4), 4))
ex(cover(-36.6, 7.6, 7, 6.6, 14, 6.5, "west"), cover(-47.4, 8.8, 5, 10.6, -7, 5.5, "west"), cover(-35.4, 19.8, 10, 5, -13, 5, "west"), cover(-46.8, 25, 5.6, 9, 11, 7, "west"), cover(-32, 31, 9.6, 6.2, 19, 5.5, "west"))
ex(cover(-41.6, 15.4, 1.5, 1.4, 28, 1.2), cover(-27.6, 24.6, 1.5, 1.4, -20, 1.2), cover(-24.6, 16.4, 1.4, 1.4, 35, 1.2), cover(-40.4, 32.4, 2.1, 1.6, 18, 1.25), plat((-52, 15.4), (-49.6, 15.4), (-48.2, 17), (-49.2, 19), (-52, 19), y1=1.2))
# ── 東翼：四米高台，正面突出兩座稜堡；空中坡道把南側看台接上高台
solid(36, 52, -30, 30, 0, 4, "terrace", False)
solid(14.5, 36, -1.5, 1.5, 3.6, 4, "deck", False)
ex(X.ramp((28, 13), (36.3, 10.4), 3.4, 4), X.ramp((45.6, 39), (42.8, 29.6), 5.6, 4), plat((36, 15), (32.6, 17.2), (31.6, 20.4), (33, 23.4), (36, 24.6), y1=4), rail((35.6, 15.5), (32.9, 17.25), 4), rail((32.7, 17.6), (31.85, 20.2), 4), rail((31.9, 20.9), (33, 23.2), 4), plat((36, 3.2), (34, 4), (33.4, 6.4), (34.4, 8.2), (36, 8.6), y1=4), rail((33.95, 4.3), (33.55, 6.2), 4))
solid(43, 50, -3.5, 3.5, 4, 7, "tower", False); ramp(46.5, 50, 3.5, 9.5, 4, 7, "-z", "stair")
solid(43, 43.5, -3.5, 3.5, 7, 8, "parapet", False)
ex(cover(40, 14.4, 2.1, 2.8, 22, 1.3, y0=4), cover(46, 20.6, 3.6, 1.8, -18, 1.3, y0=4), cover(39.6, 23.6, 2.6, 1.6, 34, 1.3, y0=4), disc(47.6, 26.4, 2.4, 5.2, y0=4), cover(22, 7.8, 4, 3.8, 16, 2.6, "container"), cover(20, 22.4, 4.4, 7, -18, 5, "east"), cover(27, 27, 2.4, 2.2, 24, 1.25), cover(27.2, 17.6, 5.2, 2.6, 28, 2.7, "container"), cover(24.6, 19.4, 1.5, 1.5, -14, 1.25))
# ── 廣場：下沉劇場、觀星台、東南看台
ex(X.ramp((0, 19.6), (0, 17.2), 5, 0, -1.1), X.ramp((4.2, 21), (7, 21), 3.4, 0, -1.1), X.ramp((-4.2, 21), (-7, 21), 3.4, 0, -1.1), disc(0, 21.6, 1.9, -.7, -1.1), pillar(0, 27.4, 2.1, 3.4))
ex(rail((-6, 15), (-1.8, 16), 0, 1.2, .6), rail((6, 15), (1.8, 16), 0, 1.2, .6), cover(-11, 20.2, 4, 2, 24, 1.2, "planter"), cover(10.6, 24.8, 4, 2, -28, 1.2, "planter"), cover(-4.6, 33.6, 7.2, 1.4, 14, 5, "billboard"), cover(4.6, 33.6, 7.2, 1.4, -14, 5, "billboard"))
ex(disc(-17, 32, 4.4, 1.2), disc(-17, 32, 2.5, 2.4), X.ramp((-9.4, 30), (-14.9, 31.4), 2.2, 2.4), rail((-18.1, 34.05), (-16, 34.05), 2.4), rail((-19.1, 31), (-19.1, 33), 2.4), cover(-21, 39.6, 8, 1, -14, 3.2, "parapet"))
ex(plat((15.4, 29.4), (21.6, 27.8), (25.8, 30.2), (25, 34.8), (17, 35.4), y1=2.4), X.ramp((9.2, 32.8), (16, 32), 2.6, 2.4), X.ramp((25, 31.4), (36.3, 27.6), 2.4, 4, 2.4), rail((16.2, 29.45), (21.2, 28.15), 2.4), rail((22, 28.25), (24.6, 29.75), 2.4), cover(20.6, 39.8, 8, 1, 14, 3.2, "parapet"))
ex(X.ramp((27, 41.9), (24, 41.9), 4.8, 0, -1.2), X.ramp((34.6, 41.9), (38, 41.9), 4.8, 0, -1.2), cover(31, 40.6, 2.2, 1.5, 30, 1.25, y0=-1.2), X.ramp((-28.4, 40.6), (-25, 40.6), 4.6, 0, -1.2), X.ramp((-34.8, 40.6), (-38, 40.6), 4.6, 0, -1.2), cover(-31.6, 41.8, 2, 1.5, -26, 1.25, y0=-1.2))
# ── 邊界：四角削斜，沿牆突出扶壁
for a in (-54, 52): solid(a, a + 2, -54, 54, -3.6, 14, "edge", False)
solid(-52, 52, 52, 54, -3.6, 14, "edge")
ex(wedge(52, 52, -7, -7, y1=14, st="edge"), wedge(-52, 52, 7, -7, y1=14, st="edge"), wall((-24, 52), (-20.6, 49), (-15.4, 49), (-12, 52), y1=14, st="edge"), wall((14, 52), (17.4, 49.4), (23.6, 49.4), (27, 52), y1=14, st="edge"), wall((-52, 40), (-49.6, 38), (-49.6, 33.6), (-52, 31.6), y1=14, st="edge"))
# ── 互動點
spot("LOOT_HOT", 0, 0, 0, False); spot("LOOT_HOT", 0, -3.2, 0, False); spot("LOOT_HOT", 46.4, 7, 0, False)
for v in ((-23, 4, 9), (-36, 0, 14.4), (0, -.7, 21.6), (24.4, 0, 22.8), (48, 4, 14), (-41.6, 0, 25.4), (-21.4, 4, 22), (21, 2.4, 31.6)): spot("LOOT", *v)
spot("LOOT", -48, 0, 0, False)
P += [("EXIT", -44, 0, -37), ("EXIT", 44, 0, 43), ("EXIT", -44, 0, 37), ("EXIT", 44, 0, -43)]
spot("MED", -29, 0, 16.4); spot("MED", 25, 0, 14.6)
for i, x in enumerate((0, -4.5, 4.5, -9, 9)): P += [("SPAWN_0", x, 0, 46), ("SPAWN_1", x, 0, -46)]
def data():
    q = X.q; box = lambda x0, x1, z0, z1, y0, y1: dict(x=q((x0 + x1) / 2), z=q((z0 + z1) / 2), w=q((x1 - x0) / 2), h=q((z1 - z0) / 2), b=q(y0), t=q(y1)); D = {"+x": (1, 0), "-x": (-1, 0), "+z": (0, 1), "-z": (0, -1)}; v = lambda p: dict(x=p[1], y=p[2], z=p[3]); of = lambda k: [v(p) for p in P if p[0] == k]
    return dict(solids=[dict(box(*s[:6]), k=s[6]) for s in S] + X.solids(EX), ramps=[dict(box(*r[:6]), dx=D[r[6]][0], dz=D[r[6]][1]) for r in R] + X.ramps(EX), exits=of("EXIT"), loot=[dict(v(p), hot=p[0] == "LOOT_HOT") for p in P if p[0].startswith("LOOT")], meds=of("MED"), spawns=[of("SPAWN_0"), of("SPAWN_1")])
if __name__ == "__main__":
    import core_layout; core_layout.write("arena", data())
