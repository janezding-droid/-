"""技能道具與互動物：每個具名節點對應一種技能或物件。執行：python tools/blender/props.py"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
from make_agents import textures
reset(); mats = textures(dict(glow="#ffffff")); r = np.random.default_rng(4); I = np.eye(3); X = None
def node(name, k):
    # 重用蒙皮建構流程後移除骨架，保留環境遮蔽頂點色
    d = bpy.data.objects.new(name + "_tmp", None); bpy.context.collection.objects.link(d); ob = build(k, name, mats, d); ob.modifiers.clear(); ob.vertex_groups.clear(); ob.parent = None; bpy.data.objects.remove(d)
def rock(k, sc, col, seed, sub=3, amp=.2, off=(0, 0, 0), flat=None, glow=False, mat=PLATE):
    q = np.random.default_rng(seed); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); v = np.array([tuple(p.co) for p in bm.verts]); f = [[p.index for p in t.verts] for t in bm.faces]; bm.free()
    # 以多個隨機切面削出岩石稜角
    for _ in range(16): n = unit(q.standard_normal(3)); h = q.uniform(.62, .92); d = v @ n; v -= np.outer(np.maximum(0, d - h), n)
    v *= 1 + amp * .12 * q.standard_normal((len(v), 1)); v = v * sc + off
    if flat is not None: v[:, 1] = np.maximum(v[:, 1], flat)
    k.add(v, f, [tuple(c * q.uniform(.96, 1.04) for c in srgb(col)) for _ in f], mat, "r")
    return v
k = Skin(); 
for a in range(4): d = math.radians(45 + a * 90); M = rot((0, 1, 0), math.degrees(-d)); k.plate([(.05, .3), (.12, .34), (.42, .04), (.5, .04), (.5, 0), (.36, 0), (.08, .2)], .07, "#9fb6c1", PLATE, "r", M, bevel=.014, edge="#e3f3f9")
k.lathe([(.0, .1), (.16, .12), (.18, .2), (.13, .3), (.09, .36), (.085, .8), (.14, .84), (.15, .92), (0, .93)], "#28313b", METAL, "r", 18); k.torus(.155, .012, (1, 1, 1), GLOW, "r", rot((1, 0, 0), 90), (0, .88, 0)); node("P_TowerBase", k)
k = Skin(); k.plate([(-.3, .02), (-.28, .22), (.1, .26), (.42, .2), (.46, .08), (.1, 0)], .2, "#9fb6c1", PLATE, "r", np.array([[0, 0, -1.], [0, 1, 0], [1, 0, 0]]), bevel=.04, edge="#e3f3f9"); k.block((.06, .03, .62), (1, 1, 1), GLOW, "r", None, (0, .25, .1))
for s in (-1, 1): k.loft([[(s * (.06 + .5 * t), .13 + y * (1 - .5 * t), .4 - .16 * t * t + z) for y, z in ((-.05, -.03), (-.05, .03), (.05, .03), (.05, -.03))] for t in np.linspace(0, 1, 8)], "#c5d0d8", METAL, "r"); k.tube([(s * .56, .13, .24), (0, .2, -.05)], .006, "#dff7ff", METAL, "r", 5); k.lathe([(0, 0), (.035, .001)], (1, 1, 1), GLOW, "r", 14, np.array([[1, 0, 0], [0, 0, -1.], [0, 1, 0]]), (s * .06, .16, .47), False)
node("P_TowerHead", k)
k = Skin(); k.lathe([(0, 0), (.26, 0), (.29, .03), (.33, .2), (.35, .42), (.33, .64), (.29, .81), (.26, .84), (0, .84)], "#8c3a2a", PLATE, "r", 28)
for y, q in ((.1, .318), (.42, .358), (.74, .318)): k.torus(q, .022, "#33343a", METAL, "r", rot((1, 0, 0), 90), (0, y, 0), 32, 8)
for a in range(6): d = a * math.pi / 3; k.block((.06, .2, .02), (1, 1, 1), GLOW, "r", rot((0, 1, 0), math.degrees(d)), (.345 * math.sin(d), .26, .345 * math.cos(d))); k.block((.06, .2, .02), (1, 1, 1), GLOW, "r", rot((0, 1, 0), math.degrees(d)), (.345 * math.sin(d), .58, .345 * math.cos(d)))
k.lathe([(.09, .84), (.09, .92), (.05, .95), (0, .95)], "#33343a", METAL, "r", 12); k.tube([(0, .93, 0), (.03, 1.03, .02), (.09, 1.1, .03)], [.014, .012, .008], "#d8c7a0", CLOTH, "r"); node("P_Barrel", k)
for j in range(3):
    k = Skin(); rock(k, np.array((.62, 1.5, .56)), "#7d6a5a", 20 + j, 3, .2, (0, .85, 0), -.3); rock(k, np.array((.42, .7, .42)), "#6b5a4e", 30 + j, 2, .2, (.34 * (-1) ** j, .35, .22), -.3); rock(k, np.array((.36, .55, .4)), "#8a7665", 40 + j, 2, .2, (-.32 * (-1) ** j, .25, -.2), -.3)
    for t in range(4): a = r.uniform(0, 6.28); P = [np.array((math.cos(a) * .55 * (1 - .25 * h), h * 1.7 + .1, math.sin(a) * .5 * (1 - .25 * h))) + r.uniform(-.05, .05, 3) for h in np.linspace(0, .8, 6)]; k.tube(P, [.035 * (1 - i / 7) for i in range(6)], (1, 1, 1), GLOW, "r", 5)
    node(f"P_Rock{j}", k)
k = Skin(); 
for a, h, x, z, tl in ((0, 1.9, 0, 0, 0), (1, 1.2, .24, .1, 14), (2, 1.05, -.2, .16, -15), (3, .9, .04, -.24, 12)):
    M = rot((0, 0, 1), -tl) @ rot((1, 0, 0), -z * 40); k.loft([[M @ np.array((q * w * math.cos(b), y, q * w * math.sin(b))) + (x, -.1, z) for b in np.linspace(0, math.tau, 6, False)] for y, w, q in ((0, .13, 1), (h * .5, .085, 1), (h * .92, .02, 1), (h, .002, 1))], "#54504e", METAL, "r"); k.loft([[M @ np.array((w * math.cos(b), y, w * math.sin(b))) + (x, -.1, z) for b in np.linspace(.5, math.tau + .5, 4, False)] for y, w in ((h * .1, .118), (h * .28, .112))], (1, 1, 1), GLOW, "r")
node("P_Spike", k)
k = Skin(); MZ = np.array([[0, 0, -1.], [0, 1, 0], [1, 0, 0]]); k.plate([(-.09, 0), (.09, 0), (.11, .5), (.07, 1.2), (0, 1.5), (-.07, 1.2), (-.11, .5)], .05, "#e2bc62", METAL, "r", I, bevel=.03, edge="#fff0c4"); k.plate([(-.02, .05), (.02, .05), (.02, 1.15), (0, 1.3), (-.02, 1.15)], .058, (1, 1, 1), GLOW, "r", I, bevel=.004); k.plate([(-.24, -.06), (0, -.02), (.24, -.06), (.2, .05), (-.2, .05)], .09, "#c9973d", METAL, "r", I, bevel=.02); k.tube([(0, -.06, 0), (0, -.34, 0)], .03, "#46403b", SUIT, "r"); k.lathe([(0, -.42), (.045, -.4), (.05, -.36), (.03, -.33)], "#c9973d", METAL, "r", 10); node("P_Sword", k)
# 寶物：切面晶體懸於棱座
for nm, col, sc in (("P_Loot0", "#bfe6ee", .8), ("P_Loot1", "#e3c4ff", .95), ("P_Loot2", "#ffe39a", 1.2)):
    k = Skin(); n = 6; R = [(0, -.34), (.13, -.2), (.2, .02), (.14, .2), (0, .33)]
    for q, w, m in ((1., col, METAL),): k.lathe([(a * sc, b * sc) for a, b in R], w, m, "r", n)
    k.lathe([(a * sc * .5 + .001, b * sc * .8) for a, b in R], (1, 1, 1), GLOW, "r", n)
    for t in range(3 if sc < 1 else 5): a = t * math.tau / (3 if sc < 1 else 5); d = np.array((math.cos(a), 0, math.sin(a))); k.plate([(-.03, -.16), (.03, -.16), (.045, .05), (0, .16), (-.045, .05)], .03, "#c9973d", METAL, "r", frame((0, 1, 0), d), d * .29 * sc, bevel=.01, edge="#fff0c4")
    k.torus(.3 * sc, .012, (1, 1, 1), GLOW, "r", rot((1, 0, 0), 90), (0, -.12 * sc, 0), 36, 6); node(nm, k)
k = Skin(); k.block((.62, .42, .4), "#e6ebe4", PLATE, "r", None, (0, .3, 0), .2); [k.block((.05, .46, .44), "#3f9d83", PLATE, "r", None, (x, .3, 0)) for x in (-.24, .24)]; [k.block(s, (1, 1, 1), GLOW, "r", None, (0, .31, z)) for z in (-.2, .2) for s in ((.09, .24, .03), (.24, .09, .03))]; k.tube([(-.12, .51, 0), (-.1, .6, 0), (.1, .6, 0), (.12, .51, 0)], .02, "#2b3438", METAL, "r"); node("P_Med", k)
k = Skin(); k.tube([(0, y, 0) for y in np.linspace(0, 3.1, 8)], .03, "#c9a75f", METAL, "r", 10); k.lathe([(0, 3.4), (.05, 3.2), (.07, 3.12), (.03, 3.08)], (1, 1, 1), GLOW, "r", 8); k.tube([(-.62, 2.95, 0), (.62, 2.95, 0)], .022, "#c9a75f", METAL, "r"); k.patch(lambda u, v: np.array((u * .56, 2.92 - 1.5 * v - .25 * v * (1 - abs(u)), .05 + .07 * math.sin(v * 5 + u))), 1, -1, 1, 0, 10, 14, .012, "#3f9d83", CLOTH, "r", edge="#ffffff"); k.patch(lambda u, v: np.array((u * .2 * (1 - abs(v - .5)), 2.62 - .7 * v, .075 + .07 * math.sin((.2 + v * .45) * 5 + u * .3))), 1, -1, 1, 0, 6, 8, .012, (1, 1, 1), GLOW, "r"); node("P_Banner", k)
k = Skin(); v = rock(k, np.array((1., 1., 1.)), "#4c3a30", 9, 3, .3); rock(k, np.array((.945, .945, .945)), "#ffffff", 9, 3, .0, mat=GLOW); node("P_Boulder", k)
k = Skin(); A = np.linspace(-1.35, 1.35, 25); k.loft([[(q * math.sin(a), y, q * math.cos(a) - .7) for q, y in ((1.45, 0), (1.45 - w * .5, .05 * w), (1.45 - w, 0), (1.45 - w * .5, -.05 * w))] for a in A for w in [max(.01, .55 * math.cos(a / 1.36 * math.pi / 2) ** .8)]], (1, 1, 1), GLOW, "r"); node("P_Crescent", k)
k = Skin(); FZ = np.array([[1, 0, 0], [0, 0, -1.], [0, 1, 0]]); k.lathe([(.0, -.9), (.03, -.85), (.035, .5), (.12, .55), (.07, .8), (0, 1.15)], "#c5d0d8", METAL, "r", 10, FZ); [k.tube([(.11 * math.cos(t * 9 + p) * (1 - t * .3), .11 * math.sin(t * 9 + p) * (1 - t * .3), -.8 + 1.4 * t) for t in np.linspace(0, 1, 26)], .018, (1, 1, 1), GLOW, "r", 6) for p in (0, math.tau / 3, 2 * math.tau / 3)]; node("P_Dragon", k)
k = Skin(); k.torus(1, .03, "#c9a75f", METAL, "r", rot((1, 0, 0), 90), (0, 0, 0), 64, 8); k.torus(.8, .012, (1, 1, 1), GLOW, "r", rot((1, 0, 0), 90), (0, 0, 0), 64, 6)
for t in range(12): a = t * math.pi / 6; d = np.array((math.cos(a), 0, math.sin(a))); k.block((.03 if t % 3 else .06, .03, .13), (1, 1, 1), GLOW, "r", frame((0, 1, 0), d), d * .9)
node("P_Dial", k)
# 核心死鬥的核心裝置：三足底座、懸浮能量柱與護環
k = Skin()
for t in range(3): a = t * math.tau / 3 + .5; d = np.array((math.cos(a), 0, math.sin(a))); k.plate([(.05, .02), (.3, 0), (.32, .05), (.16, .2), (.12, .52), (.05, .56)], .07, "#3a4250", PLATE, "r", np.column_stack([d, (0, 1, 0), np.cross(d, (0, 1, 0))]), bevel=.014, edge="#aeb9c8"); k.block((.02, .16, .03), (1, 1, 1), GLOW, "r", np.column_stack([np.cross(d, (0, 1, 0)), (0, 1, 0), d]), d * .165 + (0, .3, 0))
k.lathe([(0, 0), (.13, 0), (.15, .05), (.1, .12), (.09, .5), (.13, .56), (.13, .6), (0, .62)], "#262c36", METAL, "r", 20); k.lathe([(0, .62), (.055, .66), (.07, .8), (.055, .94), (0, .99)], (1, 1, 1), GLOW, "r", 8); [k.torus(R, .013, "#c9973d", METAL, "r", rot((1, 0, 0), 90) @ rot((0, 1, 0), t), (0, .8, 0), 36, 7) for R, t in ((.15, 18), (.19, -22))]; node("P_Core", k)
# 靈鷹：身、雙翼羽片、尾羽，光質半透
k = Skin(); FZ2 = np.array([[1, 0, 0], [0, 0, -1.], [0, 1, 0]]); k.lathe([(0, -.34), (.05, -.26), (.085, -.05), (.07, .14), (.05, .22), (.055, .28), (0, .36)], "#6f8a4a", PLATE, "r", 12, FZ2); k.lathe([(.02, 0), (0, .09)], "#d9b45a", METAL, "r", 6, FZ2, (0, -.01, .33))
for sx in (-1, 1):
    k.lathe([(0, 0), (.013, .002)], (1, 1, 1), GLOW, "r", 8, np.column_stack([(0, 0, 1), (sx, 0, 0), (0, 1, 0)]), (sx * .046, .02, .27))
    for j in range(9): t = j / 8; o = np.array((sx * (.06 + .62 * t), .05 + .12 * math.sin(t * 2.4), .1 - .12 * t * t)); d = unit((sx * (.25 + .75 * t), .02, -1.1 + .55 * t)); k.plate([(-.035, 0), (.035, 0), (.045, .2), (0, .36 + .1 * math.sin(t * 3)), (-.04, .2)], .012, ["#6f8a4a", "#d9cfa8"][j % 2], CLOTH, "r", frame(d, (0, 1, 0)), o, bevel=.005, edge="#f2ecc8"); (k.plate([(-.005, .03), (.005, .03), (.004, .3), (-.004, .3)], .018, (1, 1, 1), GLOW, "r", frame(d, (0, 1, 0)), o, bevel=.001) if j % 2 == 0 else None)
for j in range(5): k.plate([(-.03, 0), (.03, 0), (.04, .2), (0, .26), (-.04, .2)], .01, "#d9cfa8", CLOTH, "r", frame(unit(((j - 2) * .22, 0, -1)), (0, 1, 0)), (0, .02, -.28), bevel=.004, edge="#6f8a4a")
node("P_Hawk", k)
# 靈狼：奔跑伸展姿態
k = Skin(); body_ = [(-.62, .62, .1, .13), (-.45, .68, .15, .19), (-.1, .66, .15, .2), (.25, .72, .19, .27), (.45, .84, .14, .19), (.62, .98, .12, .14), (.78, 1.0, .115, .12), (.92, .95, .07, .07), (1.08, .92, .045, .045)]
k.loft([[(w * math.cos(a), y + hh * math.sin(a), z) for a in np.linspace(0, math.tau, 14, False)] for z, y, w, hh in body_], "#97a3b6", PLATE, "r")
for sx in (-1, 1):
    k.plate([(-.03, 0), (.03, 0), (.0, .16)], .03, "#cfd6e0", PLATE, "r", None, (sx * .07, 1.07, .68), bevel=.008); k.lathe([(0, 0), (.018, .002)], (1, 1, 1), GLOW, "r", 8, np.column_stack([(0, 0, 1), (sx, 0, 0), (0, 1, 0)]), (sx * .1, 1.03, .84))
    for P in ([(sx * .13, .66, .32), (sx * .14, .42, .5), (sx * .13, .16, .74), (sx * .13, .1, .84)], [(sx * .12, .66, -.45), (sx * .14, .44, -.6), (sx * .13, .3, -.86), (sx * .13, .12, -1.0)]): k.tube(P, [.085, .06, .035, .045], "#8892a3", PLATE, "r", 8); k.tube([np.array(q) + (sx * .05, .02, 0) for q in P[:3]], .012, (1, 1, 1), GLOW, "r", 5)
q_ = np.random.default_rng(6)
for j in range(46): t = q_.uniform(0, 1); a = q_.uniform(.3, 2.84); o = np.array((.2 * math.cos(a), .72 + .22 * t + .26 * math.sin(a), .1 + .55 * t)); k.lathe([(.035, 0), (.02, .09), (0, .2)], ["#eef1f6", "#cfd6e0", "#6f7a8c"][j % 3], CLOTH, "r", 4, frame(unit((math.cos(a), .5 * math.sin(a), -1.3)), (0, 1, .1)), o)
k.tube([(0, .68, -.6), (0, .8, -.85), (0, .82, -1.1), (0, .74, -1.32)], [.05, .085, .07, .01], "#cfd6e0", CLOTH, "r", 8); k.tube([(0, .97, .5), (0, .9, .2), (0, .87, -.2), (0, .86, -.5)], .02, (1, 1, 1), GLOW, "r", 5); node("P_Wolf", k)
k = Skin(); k.plate([(-.02, -.34), (.02, -.34), (.07, -.1), (.06, .22), (0, .46), (-.05, .18), (-.05, -.1)], .02, "#6f8a4a", PLATE, "r", FZ2, bevel=.012, edge="#f2ecc8"); k.plate([(-.008, -.36), (.008, -.36), (.006, .4), (-.006, .4)], .03, (1, 1, 1), GLOW, "r", FZ2, bevel=.002); node("P_Feather", k)
k = Skin(); k.plate([(-.09, -.26), (.09, -.26), (.09, .22), (0, .27), (-.09, .22)], .008, "#f0e2a8", CLOTH, "r", None, bevel=.004, edge="#b5336a"); [k.block((w, .02, .014), (1, 1, 1), GLOW, "r", None, (0, y, 0)) for w, y in ((.12, .15), (.08, .09), (.12, .03), (.06, -.12), (.11, -.18))]; k.block((.018, .36, .014), (1, 1, 1), GLOW, "r", None, (0, -.01, 0)); node("P_Talisman", k)
for j in range(2):
    k = Skin(); q_ = np.random.default_rng(12 + j)
    for t in range(6): a = t * math.tau / 6 + q_.uniform(-.3, .3); h_ = q_.uniform(1.3, 2.3) * (1.15 if t == 0 else .85); P = [np.array((math.cos(a) * (.42 * (1 - u) + .12 * math.sin(u * 7 + t)), -.3 + h_ * u, math.sin(a) * (.42 * (1 - u) + .12 * math.cos(u * 6 + t)))) for u in np.linspace(0, 1, 9)]; k.tube(P, [.12 * (1 - u) ** .8 + .008 for u in np.linspace(0, 1, 9)], ["#6d5232", "#8a6a42", "#4f6b3a"][t % 3], PLATE, "r", 7); k.tube([p + (0, .0, .0) + unit((p[0], 0, p[2] + 1e-3)) * .085 * (1 - i / 9) for i, p in enumerate(P[:7])], .012, (1, 1, 1), GLOW, "r", 4)
    node(f"P_Root{j}", k)
k = Skin(); k.tube([(0, 0, z) for z in np.linspace(-.75, .45, 8)], .016, "#7a5a34", PLATE, "r", 7); k.plate([(-.012, .44), (.012, .44), (.05, .56), (0, .8), (-.05, .56)], .018, "#dfe9df", METAL, "r", FZ2, bevel=.012, edge="#ffffff"); k.plate([(-.004, .48), (.004, .48), (0, .72)], .024, (1, 1, 1), GLOW, "r", FZ2, bevel=.001); [k.plate([(.012, -.74), (.07, -.78), (.06, -.6), (.012, -.54)], .008, "#44734f", CLOTH, "r", rot((0, 0, 1), t * 120) @ np.column_stack([(1, 0, 0), (0, 0, 1), (0, -1, 0)]), bevel=.003) for t in range(3)]; node("P_Javelin", k)
# 浪頭：捲曲水牆
k = Skin(); 
def wave(u, v): a = v * 2.5; R_ = .55 + .12 * math.cos(u * 1.4); return np.array((u, 1.0 - .95 * math.cos(a) * (.7 + .3 * v), -.55 * math.sin(a) * R_ * 1.6 + 1.25 * v ** 2 * .7)) * (1, 1 - .16 * u * u, 1)
k.patch(wave, -1, 1, 0, 1, 14, 12, .05, "#4c86c8", PLATE, "r", edge="#e8f4ff"); [k.tube([wave(u, v) + (0, .03, .05) for v in np.linspace(.15, .98, 9)], [.012 + .014 * v for v in np.linspace(0, 1, 9)], (1, 1, 1), GLOW, "r", 5) for u in (-.8, -.45, -.1, .28, .62, .9)]; k.tube([wave(u, 1) + (0, .02 * math.sin(u * 17), .04) for u in np.linspace(-1, 1, 22)], .04, (1, 1, 1), GLOW, "r", 6); node("P_Wave", k)
export(os.path.join(RAW, "props.glb"), export_vertex_color="ACTIVE", export_all_vertex_colors=False)
