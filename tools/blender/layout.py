"""英灝城 104×104 m 場地配置。南北鏡射保持攻守公平，東西兩翼刻意不對稱。
格式：solid(x0,x1,z0,z1,y0,y1,style)；ramp(..., rise 方向)。"""
S, R, P = [], [], []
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
# ── 地面與地下捷徑
solid(-52, 52, 2, 52, -3.6, 0, "ground")
solid(31, 52, -2, 2, -3.6, 0, "ground", False); solid(-52, -31, -2, 2, -3.6, 0, "ground", False)
solid(-31, 31, -2, 2, -3.8, -3.2, "tunnel", False)
solid(-17, -7.5, -2, 2, -.35, 0, "ground", False); solid(-5.5, 17, -2, 2, -.35, 0, "ground", False)
ramp(24, 31, -2, 2, -3.2, 0, "+x", "stair", False); ramp(-31, -24, -2, 2, -3.2, 0, "-x", "stair", False)
# ── 中央主廳
for s in (-1, 1):
    a, b = sorted((s * 13.5, s * 14.5)); solid(a, b, 3, 12.5, 0, 8, "hall")
    solid(a, b, -3, 3, 7, 8, "hall", False)
    a, b = sorted((s * 4, s * 13.5)); solid(a, b, 11.5, 12.5, 0, 8, "hall")
    a, b = sorted((s * 9, s * 13.5)); solid(a, b, -11.5, 11.5, 3.6, 4, "deck", False)
    a, b = sorted((s * 2.5, s * 9)); ramp(a, b, 8, 11, 0, 4, "+x" if s > 0 else "-x", "ramp")
    a, b = sorted((s * 9, s * 9.6)); solid(a, b, 5, 5.6, 0, 3.6, "pillar")
solid(-4, 4, 11.5, 12.5, 4.6, 8, "hall")
solid(-9, 9, -1.25, 1.25, 3.6, 4, "deck", False)
# ── 西翼：近距離巷弄
solid(-20, -14.5, -1.5, 1.5, 3.6, 4, "deck", False); solid(-20, -17, 1.5, 6, 3.6, 4, "deck")
solid(-26, -20, 5, 13, 0, 4, "roof"); ramp(-29, -26, 5, 13, 0, 4, "-z", "stair")
solid(-40, -33, 4, 11, 0, 6.5, "west"); solid(-50, -45, 3, 14, 0, 5.5, "west")
solid(-40, -30, 17, 22, 0, 5, "west"); solid(-25, -18, 18, 25, 0, 5.5, "west")
solid(-49, -43, 20, 29, 0, 7, "west"); solid(-37, -27, 27, 34, 0, 5.5, "west")
solid(-42.6, -41.2, 15, 16.4, 0, 1.2, "crate"); solid(-28.6, -27.2, 23.4, 24.8, 0, 1.2, "crate")
solid(-23.6, -22.2, 14.8, 16.2, 0, 1.2, "crate"); solid(-41.8, -39.6, 30.4, 32, 0, 1.25, "crate")
# ── 東翼：高低長廊
solid(36, 52, -30, 30, 0, 4, "terrace", False)
solid(14.5, 36, -1.5, 1.5, 3.6, 4, "deck", False)
ramp(29, 36, 10, 13.5, 0, 4, "+x", "ramp"); ramp(40, 46, 30, 38, 0, 4, "-z", "ramp")
solid(43, 50, -3.5, 3.5, 4, 7, "tower", False); ramp(46.5, 50, 3.5, 9.5, 4, 7, "-z", "stair")
solid(43, 43.5, -3.5, 3.5, 7, 8, "parapet", False)
solid(36, 36.5, 3, 9, 4, 5, "parapet"); solid(36, 36.5, 15, 28, 4, 5, "parapet")
solid(39, 41, 13, 16, 4, 5.3, "crate"); solid(44, 48, 20, 22, 4, 5.3, "crate")
solid(20, 24, 6, 10, 0, 2.6, "container"); solid(18, 22, 19, 26, 0, 5, "east")
solid(27, 30, 25, 28, 0, 1.25, "crate"); solid(29, 32, 16.5, 22, 0, 2.7, "container")
# ── 廣場與出生區
solid(-11, -7, 18, 20, 0, 1.2, "planter"); solid(6, 10, 22, 24, 0, 1.2, "planter")
solid(-2.5, 2.5, 25, 28, 0, 3.2, "kiosk"); solid(-3, 3, 16, 16.7, 0, 1.2, "parapet")
solid(-9, 9, 33, 34.5, 0, 5, "billboard"); solid(-24, -15, 36, 37, 0, 3.2, "parapet"); solid(15, 24, 36, 37, 0, 3.2, "parapet")
# ── 邊界
for a in (-54, 52): solid(a, a + 2, -54, 54, -3.6, 14, "edge", False)
solid(-52, 52, 52, 54, -3.6, 14, "edge")
# ── 互動點
spot("LOOT_HOT", 0, 0, 0, False); spot("LOOT_HOT", 0, -3.2, 0, False); spot("LOOT_HOT", 46.4, 7, 0, False)
for v in ((-23, 4, 9), (-36, 0, 14), (0, 0, 20.5), (26, 0, 21), (48, 4, 14), (-42.5, 0, 24)): spot("LOOT", *v)
spot("LOOT", -48, 0, 0, False)
P += [("EXIT", -44, 0, -37), ("EXIT", 44, 0, 43), ("EXIT", -44, 0, 37), ("EXIT", 44, 0, -43)]
spot("MED", -28, 0, 15); spot("MED", 25.5, 0, 14)
for i, x in enumerate((0, -4.5, 4.5, -9, 9)): P += [("SPAWN_0", x, 0, 46), ("SPAWN_1", x, 0, -46)]
