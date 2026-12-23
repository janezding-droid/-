"""封閉式核心死鬥場地的共用產生器：讀取配置模組（OPEN、ROOF、COVER…），輸出碰撞、閘門、守點與戰術點。"""
import json, os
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
    W, H = F.W, F.H; q = lambda v: round(v, 3)
    box = lambda x0, x1, z0, z1, b, t, k: dict(x=q((x0 + x1) / 2), z=q((z0 + z1) / 2), w=q((x1 - x0) / 2), h=q((z1 - z0) / 2), b=b, t=t, k=k)
    s = [box(-W, W, -H, H, -1, 0, "ground")] + [box(*r, 0, 10, "block") for r in walls(F)] + [box(*r, 4.2, 10, "ceil") for r in F.ROOF] + [box(*c[:4], 0, c[4], c[5]) for c in F.COVER] + [box(*p[:4], p[4], p[5], "terrace") for p in F.PLAT]
    d = {"+x": (1, 0), "-x": (-1, 0), "+z": (0, 1), "-z": (0, -1)}
    r = [dict(box(*p[:4], p[4], p[5], "ramp"), dx=d[p[6]][0], dz=d[p[6]][1]) for p in F.RAMP]
    for p in r: p.pop("k")
    up = lambda x, z: next((p[5] for p in F.PLAT if p[0] <= x <= p[1] and p[2] <= z <= p[3]), 0)
    return dict(solids=s, ramps=r, exits=[dict(x=(a + b) / 2, y=0, z=(c + e) / 2) for a, b, c, e in F.SITES] * 2, loot=[], meds=[], spawns=[[dict(x=x, y=0, z=z) for x, z in t] for t in F.SPAWN],
        sites=[dict(x0=a, x1=b, z0=c, z1=e) for a, b, c, e in F.SITES], gates=[dict(x0=a, x1=b, z0=c, z1=e, side=t) for a, b, c, e, t in F.GATES], holds=[dict(x=x, y=up(x, z), z=z, tag=t, lx=lx, lz=lz) for t, x, z, lx, lz in F.HOLD], limit=max(W, H) + .5,
        tact={k: [[dict(x=x, y=up(x, z), z=z) for x, z in l] for l in v] for k, v in F.TACT.items()}, areas=[dict(x0=a, x1=b, z0=c, z1=e, name=n) for a, b, c, e, n in F.AREAS])
def save(F, name):
    p = os.path.join(os.path.dirname(__file__), "..", "..", "src", "config", name + ".json"); d = data(F); open(p, "w").write(json.dumps(d, separators=(",", ":"), ensure_ascii=False).replace("},{", "},\n{") + "\n"); print(name, len(d["solids"]), "solids")
