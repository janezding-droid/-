"""封閉式核心死鬥場地的共用產生器：讀取配置模組（OPEN、ROOF、COVER、EX…），輸出碰撞、閘門、守點與戰術點。"""
import json, os
import shapes as S_
def walls(F):
    """把未挖空的一公尺格合併成最少量的矩形"""
    W, H = F.W, F.H
    g = [[not any(a <= x + .5 <= b and c <= z + .5 <= d for a, b, c, d, _ in F.OPEN) for x in range(-W, W)] for z in range(-H, H)]; out = []
    for j in range(2 * H):
        for i in range(2 * W):
            if not g[j][i]: continue
            a = i
            while a < 2 * W and g[j][a]: a += 1
            b = j
            while b < 2 * H and all(g[b][i:a]): b += 1
            for q in range(j, b): g[q][i:a] = [False] * (a - i)
            out.append((i - W, a - W, j - H, b - H))
    return out
def data(F):
    W, H = F.W, F.H; q = lambda v: round(v, 3); holes = [e for e in F.EX if e["t"] == "sink"]
    box = lambda x0, x1, z0, z1, b, t, k: dict(x=q((x0 + x1) / 2), z=q((z0 + z1) / 2), w=q((x1 - x0) / 2), h=q((z1 - z0) / 2), b=b, t=t, k=k)
    s = [box(*r, -4, 0, "ground") for r in S_.carve(-W, W, -H, H, [e["r"] for e in holes])] + [box(*e["r"], -4, e["y"], "ground") for e in holes]
    s += [box(*r, 0, 10, "block") for r in walls(F)] + [box(*r, 4.2, 10, "ceil") for r in F.ROOF] + [box(*c[:4], 0, c[4], c[5]) for c in F.COVER] + S_.solids(F.EX); r = S_.ramps(F.EX)
    up = lambda x, z: S_.height(s + r, x, z)
    at = lambda x, z: dict(x=x, y=up(x, z), z=z)
    hold = lambda t, x, z, lx, lz: dict(at(x, z), tag=t, lx=lx, lz=lz, ly=q(up(lx, lz) + 1.45), **({"high": True} if up(x, z) > 1 else {}))
    return dict(solids=s, ramps=r, exits=[at((a + b) / 2, (c + e) / 2) for a, b, c, e in F.SITES] * 2, loot=[], meds=[], spawns=[[at(x, z) for x, z in t] for t in F.SPAWN],
        sites=[dict(x0=a, x1=b, z0=c, z1=e) for a, b, c, e in F.SITES], gates=[dict(x0=a, x1=b, z0=c, z1=e, side=t) for a, b, c, e, t in F.GATES], holds=[hold(*h) for h in F.HOLD], limit=max(W, H) + .5,
        tact={k: [[at(x, z) for x, z in l] for l in v] for k, v in F.TACT.items()}, areas=[dict(x0=a, x1=b, z0=c, z1=e, name=n) for a, b, c, e, n in F.AREAS])
def write(name, d):
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "src", "config", name + ".json"); open(p, "w").write(json.dumps(d, separators=(",", ":"), ensure_ascii=False).replace("},{", "},\n{") + "\n"); print(name, len(d["solids"]), "solids", len(d["ramps"]), "ramps")
def save(F, name): write(name, data(F))
