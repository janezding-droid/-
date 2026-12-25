"""街區 17 位的完整版：第三人稱全動作 n.glb ＋ 第一人稱手臂 n_fp.glb（n＝13–29，依 CAST 順序）。
執行：MPFB_DATA=<mpfb2>/src/mpfb/data YH_RAW=<輸出目錄> python3 street_full.py [編號…]"""
from street_roster import *
from make_agents import fp_pose, ORDER
import street_moves
def make_full(n, s, fp):
    MA.reset(); MA.bpy.context.scene.render.fps = FPS; L, mo, extra = s["look"], s["mo"], []
    A.SPEC[L] = s; A.HEAD[L] = s["head"]; R.dress = dress; A.PAD[0] = .075 if L in A.BIG else .06; h = A.human(L); wsk, inf = s["weapon"](s); k = Skin(not fp)
    if s["cape"] and not fp:
        ny = h.head["neck_01"][1]; bk = h.fc[np.isin(h.bone, ("spine_03",)) & (h.fn[:, 2] < -.5), 2].min()
        for tag, x in (("a", .06), ("b", -.06)): extra += [(f"cape_{tag}{j + 1}", "spine_03" if j == 0 else f"cape_{tag}{j}", (x, ny - .01 - .27 * j, bk - .05)) for j in range(3)]
    rig = Rig(h, wsk, inf, fp, extra); A.arms(k, h, L, True) if fp else A.body(k, h, L); k.merge(wsk, rig.W0, rig.w0)
    if s["left"]: k.merge(s["left"](s)[0], rig.gl[0], rig.gl[1], w=lambda q: {"hand_l": 1.})
    tail = dict(h.tail)
    if fp:   # 以眼睛為原點，只留用到的骨骼（同 make_agents.make）
        e = rig.eye
        for b in rig.pos: rig.pos[b] = rig.pos[b] - e
        k.v = [np.asarray(v) - e for v in k.v]; rig.w0 = rig.w0 - e; rig.gr = (rig.gr[0], rig.gr[1] - e, rig.gr[2]); rig.gl = (rig.gl[0], rig.gl[1] - e, rig.gl[2]); tail = {b: np.array(h.tail[b]) - e for b in ORDER}; rig.eye = np.zeros(3)
        used = {b for w in k.w for b in w} | {"Root"}
        for b in list(used):
            while rig.par.get(b): b = rig.par[b]; used.add(b)
        rig.order = [b for b in rig.order if b in used]
    pre = "FP_" if fp else ""; arm = armature(rig, "FP_Armature" if fp else "Armature", tail); build(k, "FP_Mesh" if fp else "Body", textures(s), arm); at = lambda q: rig.W0 @ np.array(q) + rig.w0; tb = inf.get("tipbone", "weapon")
    socket(arm, pre + "Weapon_Base", "weapon", at(inf["base"])); socket(arm, pre + "Weapon_Tip", tb, at(inf["tip"])); socket(arm, "FP_Muzzle" if fp else "Muzzle_Socket", tb, at(inf["muzzle"]))
    if fp: [socket(arm, name, "hand_" + q, getattr(rig, "g" + q)[1] + getattr(rig, "g" + q)[2] * .03) for q, name in (("l", "FP_LeftHand_VFX"), ("r", "FP_RightHand_VFX"))]
    else: socket(arm, "VFX_Chest", "spine_03", (0, h.head["spine_03"][1] + .17, .2)); socket(arm, "VFX_Root", "Root", (0, .02, 0))
    own = MOVES[s["id"]](fp) if s["id"] in MOVES else {}; keep = MO.IDLE[mo]
    if own: MO.IDLE[mo] = (own["Idle"][0]["R"], own["Idle"][0]["L"])
    elif s["id"] in REST: MO.IDLE[mo] = (REST[s["id"]], keep[1])
    base = MO.clips(mo); base.update(own or street_moves.own(s["id"], base, *MO.IDLE[mo], fp)); cl = {c: Clip(rig, q) for c, q in base.items()}; MO.IDLE[mo] = keep
    names = list(cl) if fp else [c for c in cl if c != "Sprint"] + list(DUR) + ["Jump_Start", "Jump_Air", "Land", "Death"]
    for c in names:
        ln = DUR.get(c) or {"Jump_Start": .17, "Jump_Air": .8, "Land": .36, "Death": 1.2}.get(c) or cl[c].len; nf = max(2, round(ln * FPS))
        fr = [fp_pose(rig, mo, c, f / nf * ln, cl[c]) if fp else tp_pose(rig, mo, c, f / nf * ln, cl.get(c), cl["Idle"]) for f in range(nf + 1)]
        if "w_ball" in rig.pos: chain_sim(rig, fr, 5, c in DUR or c in ("Idle", "Jump_Air", "Sprint"))
        bake(arm, rig, c, fr)
    print(n, s["name"], "FP" if fp else "TP", len(k.f), "面", len(names), "動作")
    MA.export(os.path.join(RAW, f"{n}{'_fp' if fp else ''}.glb"), export_animation_mode="NLA_TRACKS", export_force_sampling=False, export_frame_range=False, export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_def_bones=False, export_optimize_animation_size=True, export_skins=True, export_morph=False)
if __name__ == "__main__":
    pick = [int(x) for x in sys.argv[1:] if x.isdigit()]
    for n, s in enumerate(CAST, 13):
        if not pick or n in pick:
            for fp in (False, True): make_full(n, dict(s), fp)
