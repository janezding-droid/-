# 美術管線

全部在 Blender 5.x 的 Python 環境（`pip install bpy numpy pillow`）產生，亦可用 `--blend` 另存 .blend 檔手動編修。

| 指令 | 產物（tools/raw） |
| --- | --- |
| `python tools/blender/layout.py`（奪寶）、`forge_layout.py`、`citadel_layout.py` | 由配置輸出 src/config 的碰撞與戰術點 JSON |
| `python tools/blender/arena.py` | urban_arena.glb：場地、COL_／EXIT_／LOOT_／MED_／SPAWN_ 節點 |
| `python tools/blender/make_agents.py [編號]` | n.glb（第三人稱）、n_fp.glb（第一人稱手臂） |
| `python tools/blender/props.py` | props.glb：弩塔、爆桶、岩障、寶物等 |
| `node tools/pack.mjs` | 壓縮到 public，並核對場地碰撞節點與 src/config 的 JSON（ONLY=forge,citadel 可只打包指定檔案） |

人體底模與蒙皮權重取自 [MPFB2 / MakeHuman](https://github.com/makehumancommunity/mpfb2) 的 CC0 資產，先 git clone，再設定 `MPFB_DATA=.../src/mpfb/data`。

## 換成手工模型

把同名 .glb 放進 tools/raw 再打包即可。需保留：骨骼名稱（pelvis、spine_01–03、thigh_l…）、NLA 動畫名稱、掛點 `FP_Weapon_Base/Tip`、`FP_Muzzle`、`FP_LeftHand_VFX`、`FP_RightHand_VFX`、`Weapon_Base/Tip`、`Muzzle_Socket`、`VFX_Chest`、`VFX_Root`。打包腳本會比對骨骼、動畫、掛點，缺漏即中止。角色面向 Blender 的 −Y。

## 示範影片

`tools/film` 以固定種子重播一段衛亭一穿五並逐格錄影：clutch.ts 搜尋回合，record.mjs 錄畫面，audio.mjs 離線混音。先用 esbuild 把 entry.ts 打包成 /tmp/setup.js，並開啟 vite preview（5180 埠）。
`take.json` 只對應 v3.0（提交 cecd95c）的場地與數值，之後的版本要重新搜尋。
