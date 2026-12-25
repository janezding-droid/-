"""街區十七位的技能道具：每個具名節點對應一種技能。+Z 為前方。執行：YH_RAW=<輸出目錄> python3 tools/blender/props_street.py"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from make_agents import textures
import street_weapons as SW
RAW_ = os.environ.get("YH_RAW", RAW); reset(); mats = textures(dict(glow="#ffffff")); G = (1, 1, 1); I = np.eye(3); FZ = np.array([[1, 0, 0], [0, 0, -1.], [0, 1, 0]]); UPZ = rot((1, 0, 0), 90); X90 = rot((1, 0, 0), 90)
P_ = lambda main, accent, trim: dict(main=main, accent=accent, trim=trim, glow="#ffffff", suit="#222222")
def node(name, k):
    d = bpy.data.objects.new(name + "_tmp", None); bpy.context.collection.objects.link(d); ob = build(k, name, mats, d); ob.modifiers.clear(); ob.vertex_groups.clear(); ob.parent = None; bpy.data.objects.remove(d); print(name, len(k.f))
def rock(k, sc, col, seed, sub=2, off=(0, 0, 0), cuts=12, mat=PLATE):
    q = np.random.default_rng(seed); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); v = np.array([tuple(p.co) for p in bm.verts]); f = [[p.index for p in t.verts] for t in bm.faces]; bm.free()
    for _ in range(cuts): n = unit(q.standard_normal(3)); h = q.uniform(.62, .92); v -= np.outer(np.maximum(0, v @ n - h), n)
    k.add(v * sc + off, f, [tuple(c * q.uniform(.94, 1.05) for c in srgb(col)) for _ in f], mat, "r")
def ring(k, R, r, y=0., col=G, mat=GLOW, n=28, m=6): k.torus(R, r, col, mat, "r", X90, (0, y, 0), n, m)
def flame(k, o, h, r, n=5):
    for j in range(n): a = j * math.tau / max(1, n - 1); q = 0 if j == n - 1 else 1; l = h * (1 if not q else .6 + .2 * (j % 2)); c = np.array(o) + np.array((math.cos(a), 0, math.sin(a))) * r * .6 * q; k.tube([c + np.array((math.cos(a) * r * .5 * q * math.sin(t * 2.6), l * t, math.sin(a) * r * .5 * q * math.sin(t * 2.6))) for t in np.linspace(0, 1, 6)], [r * .42 * w for w in (.7, 1, .85, .55, .28, .04)], G, GLOW, "r", 6)
def weapon(name, fn, p, M=None, pos=(0, 0, 0)): k = Skin(); s, inf = fn(p); k.merge(s, M, pos); node(name, k)
# 貫成：奔馳的戰馬（披甲、長鬃）
k = Skin(); B = [(-.8, .98, .08, .1), (-.66, 1.04, .19, .24), (-.35, 1.02, .24, .28), (0, .98, .22, .26), (.3, 1.0, .24, .3), (.52, 1.06, .2, .26), (.62, 1.1, .1, .14)]
k.loft([[(w * math.cos(a), y + h * math.sin(a), z) for a in np.linspace(0, math.tau, 12, False)] for z, y, w, h in B], "#7a5a3c", PLATE, "r")
k.tube([(0, 1.08, .42), (0, 1.3, .62), (0, 1.54, .8), (0, 1.74, .9), (0, 1.84, .93)], [.25, .2, .155, .125, .09], "#7a5a3c", PLATE, "r", 12); k.tube([(0, 1.8, .86), (0, 1.76, 1.02), (0, 1.62, 1.2), (0, 1.48, 1.36), (0, 1.42, 1.43)], [.11, .125, .095, .075, .03], "#6b4c30", PLATE, "r", 10)
k.plate([(-.07, 0), (.07, 0), (.05, .3), (0, .42), (-.05, .3)], .03, "#ffcf7a", METAL, "r", frame(unit((0, -.66, .75)), (0, .75, .66)), (0, 1.84, 1.02), bevel=.01, edge="#fff0c4"); k.torus(.25, .03, "#ffcf7a", METAL, "r", rot((1, 0, 0), -44), (0, 1.12, .46), 24, 6)
for s in (-1, 1):
    k.plate([(-.03, 0), (.03, 0), (0, .15)], .03, "#5a4028", PLATE, "r", None, (s * .06, 1.86, .9), bevel=.006); k.lathe([(0, 0), (.02, .002)], G, GLOW, "r", 7, np.column_stack([(0, 0, 1), (s, 0, 0), (0, 1, 0)]), (s * .098, 1.7, 1.1))
    for L in ([(s * .15, .95, .5), (s * .16, .72, .82), (s * .15, .5, .98), (s * .15, .34, .84)], [(s * .15, .95, -.55), (s * .17, .68, -.72), (s * .15, .42, -1.02), (s * .15, .2, -1.2)]): k.tube(L, [.11, .075, .045, .05], "#6b4c30", PLATE, "r", 7); k.lathe([(.055, -.03), (.06, .03), (0, .035)], "#ffcf7a", METAL, "r", 8, None, L[-1])
for j in range(9): t = j / 8; o = np.array((0, 1.32 + .56 * t, .42 + .42 * t)); k.plate([(-.03, 0), (.03, 0), (.02, .2), (0, .3), (-.03, .18)], .02, G if j % 2 else "#3a2616", GLOW if j % 2 else CLOTH, "r", frame(unit((.1 * (-1) ** j, .7, -.8)), (1, 0, 0)), o, bevel=.004)
k.tube([(0, 1.1, -.76), (0, 1.22, -1.05), (0, 1.1, -1.38), (0, .92, -1.62)], [.04, .07, .06, .01], G, GLOW, "r", 7); k.patch(lambda u, v: np.array((math.sin(u) * .27, 1.0 + math.cos(u) * .33, -.45 + .95 * v)), -1.9, 1.9, 1, 0, 12, 4, .02, "#8a4a24", METAL, "r", edge="#ffcf7a"); node("S_Horse", k)
# 峻欽：盾牆（寬四公尺）與岩台（半徑一、高一，執行期縮放）
k = Skin()
for j in range(5): x = (j - 2) * .8; k.plate([(-.38, 0), (.38, 0), (.38, 1.75), (.2, 2.05 + .08 * (j == 2)), (-.2, 2.05 + .08 * (j == 2)), (-.38, 1.75)], .09, ["#7a8474", "#6c7667"][j % 2], PLATE, "r", None, (x, .02, 0), bevel=.03, edge="#c0c8a8"); [k.block(s, G, GLOW, "r", None, (x, y, .05)) for s, y in (((.05, 1.2, .02), .95), ((.36, .05, .02), 1.35))]; k.lathe([(0, 0), (.13, .01), (.1, .07), (0, .1)], "#c0c8a8", METAL, "r", 12, FZ, (x, 1.35, .045))
for y in (.3, 1.7): k.block((4., .07, .07), "#3f473e", METAL, "r", None, (0, y, -.07))
node("S_ShieldWall", k)
k = Skin(); n = 8; A = [(j + .5) * math.tau / n for j in range(n)]; q_ = np.random.default_rng(3)
k.loft([[(w * math.cos(a) * (1 + q_.uniform(-.03, .03)), y, w * math.sin(a) * (1 + q_.uniform(-.03, .03))) for a in A] for y, w in ((-.24, 1.0), (.2, .97), (.45, 1.01), (.7, .95), (.93, 1.0), (1., .97))], "#8b8a78", PLATE, "r"); k.lathe([(.97, .998), (0, 1.)], "#a8ab90", PLATE, "r", 8, rot((0, 1, 0), 22.5))
for j in range(n): a = A[j]; k.tube([(math.cos(a) * w * 1.01, y, math.sin(a) * w * 1.01) for y, w in ((.05, .985), (.3, .99), (.55, .985), (.8, .975))], .022, G, GLOW, "r", 5)
for j in range(9): a = j * .7; rock(k, np.array((.2, .16, .2)) * q_.uniform(.7, 1.2), "#77765f", 50 + j, 1, (math.cos(a) * 1.0, .02 + .1 * (j % 3), math.sin(a) * 1.0), 6)
node("S_Mesa", k)
# 勁樺：巨斧與地裂
weapon("S_Axe", SW.axe, P_("#8c5636", "#4a2e1c", "#d09a68"))
k = Skin(); q_ = np.random.default_rng(11); xs = [0] + [q_.uniform(-.28, .28) for _ in range(9)] + [0]; Z = np.linspace(-.5, .5, 11)
k.loft([[(x - w, .012, z), (x, .03, z), (x + w, .012, z), (x, -.05, z)] for x, z, w in zip(xs, Z, [.02, .1, .15, .17, .16, .18, .15, .14, .1, .06, .01])], G, GLOW, "r")
for j in range(20): z = q_.uniform(-.48, .46); s = (-1) ** j; x = np.interp(z, Z, xs) + s * q_.uniform(.18, .5); rock(k, np.array((.16, .2, .012)) * q_.uniform(.6, 1.3), "#6d5f50", 80 + j, 1, (x, .04, z), 6)
node("S_Crack", k)
# 茈菘：藤種、花藤拱
k = Skin(); k.lathe([(0, 0), (.13, .04), (.18, .16), (.14, .3), (.05, .38), (0, .4)], "#5a3a6e", PLATE, "r", 10); [k.plate([(-.04, 0), (.04, 0), (.07, .16), (0, .3), (-.07, .16)], .014, "#cf9ae6", CLOTH, "r", frame(unit((math.cos(a), .9, math.sin(a))), (math.cos(a), 0, math.sin(a))), (math.cos(a) * .1, .04, math.sin(a) * .1), bevel=.004, edge="#f0dcff") for a in np.linspace(0, math.tau, 6, False)]; k.lathe([(0, .3), (.06, .36), (0, .46)], G, GLOW, "r", 8); [k.tube([(0, .03, 0), (math.cos(a) * .2, .05, math.sin(a) * .2), (math.cos(a) * .36, -.04, math.sin(a) * .36)], [.03, .02, .006], "#4f6b3a", PLATE, "r", 5) for a in np.linspace(.4, 6.6, 5, False)]; node("S_Seed", k)
k = Skin(); T = np.linspace(0, 1, 15); q_ = np.random.default_rng(5)
for ph in (0, 2.1, 4.2): k.tube([(-.5 + t, .5 + .22 * math.sin(math.pi * t) + .07 * math.sin(t * 13 + ph), .07 * math.cos(t * 13 + ph)) for t in T], [.03 - .008 * math.cos(t * 6) for t in T], ["#5d4a30", "#4f6b3a", "#6a4a3a"][int(ph / 2)], PLATE, "r", 6)
for j in range(9): t = (j + .5) / 9; y = .5 + .22 * math.sin(math.pi * t); [k.lathe([(0, -r), (r, 0), (0, r)], G if m % 3 == 2 else ["#cf9ae6", "#8d5fae"][m % 2], GLOW if m % 3 == 2 else CLOTH, "r", 5, None, (-.5 + t, y - .07 - .06 * m, .05 * math.sin(j * 3 + m))) for m in range(5) for r in (.045 * (1 - m / 7),)]
node("S_Vine", k)
# 鴻罡：墜落的星
k = Skin(); [k.plate([(-.09 * w, 0), (0, .62 * w), (.09 * w, 0), (0, -.62 * w)], .09, "#ffe2a0" if w > .8 else G, METAL if w > .8 else GLOW, "r", rot((0, 0, 1), a) @ rot((0, 1, 0), b), bevel=.02, edge="#fff6da") for a, b, w in ((0, 0, 1), (90, 0, 1), (0, 90, 1), (45, 0, .62), (-45, 0, .62), (0, 45, .62))]; k.lathe([(0, -.16), (.16, 0), (0, .16)], G, GLOW, "r", 8); node("S_Star", k)
# 緻璞：玉片、玉屏
k = Skin(); H = [(.2 * math.sin(a), .24 * math.cos(a)) for a in np.linspace(0, math.tau, 6, False)][::-1]; k.plate(H, .04, "#9fe0bf", PLATE, "r", None, bevel=.014, edge="#e6fff2"); k.plate([(x * .55, y * .55) for x, y in H], .05, G, GLOW, "r", None, bevel=.004); k.torus(.26, .008, "#d8f6e4", METAL, "r", None, (0, 0, 0), 30, 5); node("S_Jade", k)
k = Skin()
for j in range(3): x = (j - 1) * .68; k.plate([(-.32, 0), (.32, 0), (.32, 1.7), (.16, 2.), (-.16, 2.), (-.32, 1.7)], .06, "#8fd6b0", PLATE, "r", None, (x, .04, -.05 * abs(j - 1)), bevel=.02, edge="#e6fff2"); k.torus(.17, .014, G, GLOW, "r", None, (x, 1.2, .045 - .05 * abs(j - 1)), 24, 5); [k.block((.3, .02, .02), G, GLOW, "r", None, (x, y, .035 - .05 * abs(j - 1))) for y in (.4, .52)]
k.block((2.1, .08, .16), "#6b4a30", PLATE, "r", None, (0, .04, -.02)); node("S_Screen", k)
# 哨虞、鷹橡：箭；暗哨：蹲踞的木鳥
k = Skin(); k.tube([(0, 0, z) for z in np.linspace(-.55, .4, 6)], .011, "#7a5a34", PLATE, "r", 6); k.plate([(-.01, .4), (.01, .4), (.045, .47), (0, .66), (-.045, .47)], .02, "#e6edf2", METAL, "r", FZ, bevel=.008, edge="#ffffff"); k.torus(.03, .012, G, GLOW, "r", None, (0, 0, .36), 14, 5); [k.plate([(.01, -.54), (.06, -.6), (.055, -.42), (.01, -.36)], .006, G if j == 0 else "#d2c284", GLOW if j == 0 else CLOTH, "r", FZ @ rot((0, 1, 0), j * 120), bevel=.002) for j in range(3)]; node("S_Arrow", k)
k = Skin(); k.lathe([(0, 0), (.14, .02), (.12, .06), (.05, .1), (.05, .22)], "#5a4028", PLATE, "r", 12); k.lathe([(0, .2), (.09, .24), (.12, .36), (.08, .5), (0, .54)], "#d2b878", PLATE, "r", 12); k.lathe([(0, 0), (.055, .012), (0, .05)], G, GLOW, "r", 12, FZ, (0, .4, .095)); [k.plate([(0, 0), (.14, .08), (.1, -.06)], .02, "#a58a50", CLOTH, "r", rot((0, 1, 0), 90 + s * 80), (s * .06, .34, -.02), bevel=.004) for s in (-1, 1)]; k.lathe([(.03, 0), (0, .1)], "#e0a83a", METAL, "r", 6, FZ, (0, .33, .1)); node("S_Ward", k)
# 哨騎：收兵旗；崇役：霸陣大旗與王冠
def flagpole(name, h, w, l, col, trim, twin):
    k = Skin(); k.lathe([(0, 0), (.16, .02), (.1, .1), (.03, .14)], "#3a3228", METAL, "r", 10); k.tube([(0, y, 0) for y in np.linspace(.08, h, 7)], .024, "#5a4028", PLATE, "r", 8); k.lathe([(.03, h - .02), (.055, h + .04), (0, h + .22)], G, GLOW, "r", 8)
    k.patch(lambda u, v: np.array((.02 + w * u, h - .1 - l * v * (1 - .32 * (1 - abs(2 * v - 1)) * u ** 6), .07 * math.sin(u * 5) * u)), 0, 1, 1, 0, 14, 8, .014, col, CLOTH, "r", edge=trim); k.patch(lambda u, v: np.array((.16 + w * .42 * u, h - .1 - l * (.3 + .4 * v), .022 + .07 * math.sin((.16 / w + .42 * u) * 5) * (.16 / w + .42 * u))), 0, 1, 1, 0, 6, 4, .006, G, GLOW, "r")
    if twin: k.patch(lambda u, v: np.array((-.02 - w * .8 * u, h - .34 - l * .7 * v, -.06 * math.sin(u * 5) * u)), 1, 0, 1, 0, 12, 6, .014, trim, CLOTH, "r", edge=col); k.tube([(-.3, h - .06, 0), (.3, h - .06, 0)], .018, trim, METAL, "r", 6)
    node(name, k)
flagpole("S_Camp", 2.1, .8, .55, "#8a8450", "#f0e0a0", False); flagpole("S_Banner", 2.7, 1.15, .95, "#8c2836", "#ffd06a", True)
k = Skin(); k.lathe([(.3, 0), (.32, .02), (.32, .1), (.3, .12), (.28, .1), (.28, .02)], "#ffd06a", METAL, "r", 24, None, (0, 0, 0), False); [k.plate([(-.07, 0), (.07, 0), (.04, .16), (0, .3 if j % 2 == 0 else .2), (-.04, .16)], .025, "#ffd06a", METAL, "r", frame((0, 1, 0), (math.sin(j * .7854), 0, math.cos(j * .7854))), (.3 * math.sin(j * .7854), .1, .3 * math.cos(j * .7854)), bevel=.006, edge="#fff3c8") for j in range(8)]; [k.lathe([(0, -.03), (.03, 0), (0, .03)], G, GLOW, "r", 6, None, (.33 * math.sin(j * .7854), .06, .33 * math.cos(j * .7854))) for j in range(8)]; node("S_Crown", k)
# 郡埕：長矛（尖端朝 +Z）
weapon("S_Spear", SW.spear, P_("#8a4468", "#4a2038", "#e8a8c8"), np.array([[1, 0, 0], [0, 0, -1.], [0, 1, 0]]) @ I)
# 辛符：展開的墨卷
k = Skin(); k.patch(lambda u, v: np.array((u, .7 * v, .05 * math.sin(u * 3))), -.8, .8, -.5, .5, 16, 4, .008, "#efe6cf", CLOTH, "r", edge="#a8a8ee"); [k.lathe([(.05, -.42), (.05, .42)], "#ddd6c2", CLOTH, "r", 12, None, (s * .82, 0, .05 * math.sin(s * 2.4))) for s in (-1, 1)]; [k.lathe([(.02, e * .42), (.07, e * .43), (.06, e * .5), (0, e * .53)][::e], "#7878c8", METAL, "r", 10, None, (s * .82, 0, .05 * math.sin(s * 2.4))) for s in (-1, 1) for e in (-1, 1)]
for j in range(6): x = -.55 + .22 * j; [k.block(b, G, GLOW, "r", rot((0, 0, 1), 8 * (-1) ** (j + m)), (x, y, .05 * math.sin(x * 3) + .012)) for m, (b, y) in enumerate((((.12, .02, .01), .18), ((.02, .26, .01), .06), ((.1, .02, .01), -.04), ((.13, .02, .01), -.2)))]
node("S_Scroll", k)
# 彙靈：鎖鉤、鏈環、魂火
k = Skin(); k.tube([(0, 0, -.2), (0, 0, .2), (0, .1, .36), (0, .24, .36), (0, .32, .22), (0, .28, .1)], [.03, .035, .035, .03, .02, .004], "#aab8b4", METAL, "r", 8); k.tube([(0, 0, .22), (.1, -.06, .34), (.2, -.12, .28), (.2, -.14, .16)], [.03, .028, .02, .004], "#aab8b4", METAL, "r", 7); k.tube([(0, 0, .22), (-.1, -.06, .34), (-.2, -.12, .28), (-.2, -.14, .16)], [.03, .028, .02, .004], "#aab8b4", METAL, "r", 7); k.lathe([(0, -.06), (.055, 0), (0, .06)], G, GLOW, "r", 8, None, (0, 0, .2)); node("S_Hook", k)
k = Skin(); k.torus(.07, .018, "#aab8b4", METAL, "r", None, (0, 0, 0), 14, 6, 1.4) if False else k.tube([(.05 * math.cos(a), 0, .085 * math.sin(a)) for a in np.linspace(0, math.tau, 13)], .016, "#aab8b4", METAL, "r", 6); k.tube([(.05 * math.cos(a), .012, .085 * math.sin(a)) for a in np.linspace(0, math.tau, 13)], .007, G, GLOW, "r", 4); node("S_Link", k)
k = Skin(); flame(k, (0, .1, 0), .75, .22, 6); k.lathe([(0, .02), (.16, .1), (.12, .26), (0, .34)], G, GLOW, "r", 10); [k.tube([(math.cos(a) * .3, .12, math.sin(a) * .3), (math.cos(a + .5) * .34, .4, math.sin(a + .5) * .34), (math.cos(a + 1.2) * .2, .74, math.sin(a + 1.2) * .2)], [.02, .03, .004], "#6ad0c0", PLATE, "r", 5) for a in (0, 2.1, 4.2)]; node("S_Soul", k)
# 虹胤：烽火台
k = Skin(); [k.tube([(math.cos(a) * .42, 0, math.sin(a) * .42), (math.cos(a) * .2, .75, math.sin(a) * .2), (math.cos(a) * .32, 1.12, math.sin(a) * .32)], [.05, .04, .035], "#4a2a1c", METAL, "r", 7) for a in np.linspace(0, math.tau, 4, False)]; k.lathe([(.05, .72), (.18, .78), (.4, 1.06), (.42, 1.14), (.37, 1.12), (.14, .86), (0, .84)], "#5a3a30", METAL, "r", 18, None, (0, 0, 0), False); ring(k, .41, .018, 1.13, "#ffb050", METAL); ring(k, .33, .012, .92); flame(k, (0, 1.0, 0), .85, .3, 7); [rock(k, np.array((.12, .09, .12)), "#3a2a24", 30 + j, 1, (.2 * math.cos(j * 2), 1.06, .2 * math.sin(j * 2)), 6) for j in range(5)]; node("S_Beacon", k)
# 陰嚎：喪鐘與鐘架
k = Skin(); [k.tube([(s * .78, 0, z * .3), (s * .7, 1.0, z * .16), (s * .62, 1.95, 0)], [.07, .06, .05], "#3a3440", PLATE, "r", 8) for s in (-1, 1) for z in (-1, 1)]; k.tube([(-.8, 1.95, 0), (.8, 1.95, 0)], .06, "#3a3440", PLATE, "r", 8); [k.lathe([(0, -.09), (.08, 0), (0, .16)], "#8a7448", METAL, "r", 8, rot((0, 0, 1), -90 * s), (s * .84, 1.95, 0)) for s in (-1, 1)]
k.lathe([(0, 1.86), (.14, 1.84), (.23, 1.74), (.28, 1.5), (.31, 1.1), (.42, .84), (.46, .72), (.42, .7), (.28, 1.0), (.2, 1.6), (0, 1.7)], "#8a7448", METAL, "r", 28, None, (0, 0, 0), False); [k.torus(r, .02, "#c8ac68", METAL, "r", X90, (0, y, 0), 32, 6) for y, r in ((1.56, .275), (.96, .36))]; ring(k, .45, .018, .74, n=36); k.lathe([(0, .42), (.1, .52), (.09, .62), (.03, .7), (.025, 1.6)], "#26222c", METAL, "r", 12)
[k.plate([(-.05, 0), (.05, 0), (.03, .16), (0, .22), (-.03, .16)], .02, G, GLOW, "r", frame((0, 1, 0), (math.sin(a), 0, math.cos(a))), (.31 * math.sin(a), 1.12, .31 * math.cos(a)), bevel=.004) for a in np.linspace(0, math.tau, 8, False)]; node("S_Bell", k)
# 鷹橡：張開的網（寬一高一，執行期縮放）、木樁、捕獸夾
k = Skin()
for j in range(9): t = -.5 + j / 8; k.tube([(t, .04, .03 * math.sin(t * 9)), (t * .97, .5, .05), (t, 1., .0)], .008, "#d8cdb0", CLOTH, "r", 4); 
for j in range(8): y = .06 + j * .13; k.tube([(-.5, y, 0), (-.2, y - .03, .05), (.2, y - .03, .05), (.5, y, 0)], .008, "#d8cdb0" if j % 3 else G, CLOTH if j % 3 else GLOW, "r", 4)
node("S_Net", k)
k = Skin(); k.tube([(0, y, 0) for y in np.linspace(-.1, 2.2, 6)], [.06, .055, .05, .05, .045, .04], "#6e4a2c", PLATE, "r", 8); k.lathe([(.045, 2.18), (0, 2.42)], "#d8b070", METAL, "r", 8); [k.torus(.062, .014, "#d8cdb0", CLOTH, "r", X90, (0, y, 0), 14, 5) for y in (.3, 1.1, 2.0)]; node("S_Stake", k)
k = Skin(); k.lathe([(0, 0), (.42, 0), (.44, .03), (.36, .05), (0, .05)], "#4a4440", METAL, "r", 20); k.lathe([(0, .05), (.13, .055), (.11, .085), (0, .09)], G, GLOW, "r", 14)
for s in (-1, 1): k.tube([(.4 * math.cos(a), .05 + .16 * math.sin(a) ** 2, s * .42 * math.sin(a)) for a in np.linspace(0, math.pi, 12)], .028, "#8c8f96", METAL, "r", 6); [k.lathe([(.03, 0), (0, .15)], "#dfe4ea", METAL, "r", 5, frame((0, 1, -s * .35), (1, 0, 0)), (.4 * math.cos(a), .07 + .16 * math.sin(a) ** 2, s * .42 * math.sin(a))) for a in np.linspace(.3, math.pi - .3, 7)]
node("S_Trap", k)
export(os.path.join(RAW_, "props_street.glb"), export_vertex_color="ACTIVE", export_all_vertex_colors=False)
