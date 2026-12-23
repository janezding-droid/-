# 英昊城奪寶 v2.0

瀏覽器第一人稱動作奪寶遊戲。電腦用鍵鼠，手機與平板用橫向觸控。單機不需要帳號或外部服務。

[線上遊玩](https://janezding-droid.github.io/-/)

## 操作

| 動作 | 鍵鼠 | 觸控 |
| --- | --- | --- |
| 移動 | WASD，反向鍵急停 | 左側拖曳 |
| 視角 | 滑鼠 | 右側拖曳 |
| 普攻／格擋 | 左鍵／右鍵 | 武器鍵／盾牌鍵 |
| 跳躍／閃避 | 空白／Shift | 箭頭鍵 |
| 技能 | 按住 Q、E、R 預覽，放開施放，右鍵取消 | 按住技能拖曳瞄準，移到取消圈放棄 |
| 拾取／戰況／選單 | F／Tab／Esc | 畫面按鈕 |

脫離戰鬥約 2.4 秒後往前跑會收武加速，攜寶時不會。金光攻擊可格擋，猩紅必須閃避，紫色是控場，青綠是治療，暖金是寶物與撤離點。

## 開發

需要 Node.js 22.12 以上。

```sh
npm ci
npm run dev -- --host 0.0.0.0
npm test
npm run build
```

| 位置 | 內容 |
| --- | --- |
| src/core | 純 TypeScript 固定 60 Hz 模擬。world.ts 是三維碰撞、斜坡與射線；move.ts 是移動；skills.ts 是技能與落點 aimPoint() |
| src/ai | path.ts 三維導航，brain.ts 決策 |
| src/config | agents.ts 特務與普攻節奏，rules.ts 規則，shop.ts 九種改裝，arena.json 由 GLB 產生，請勿手改 |
| src/net/room.ts | 房主模擬、12 Hz 快照、輸入序號比對的本地預測 |
| src/render | assets.ts 動畫混合，kinematics.ts 第一人稱體感，skillfx.ts 技能特效，vfx.ts 著色器與粒子 |
| src/audio/sfx.ts | 多層合成音效。若要換成採樣，把檔案放進 public/assets/audio，並以 index.json 列出檔名（如 ["parry.ogg"]） |
| tools | Blender 美術管線，見 tools/README.md |

連線測試需要 Java 與 Firebase Database Emulator 4.11.2：`RTDB_JAR=/path/to.jar bash tools/test-room.sh`。瀏覽器冒煙測試：`npx vite preview` 後執行 `node tools/smoke.mjs`。

## 多人

Web 設定在 public/firebase.json。專案需開啟 Anonymous 登入，並把 database.rules.json 的 rooms 規則合併到 Realtime Database。房主斷線會關房，沒有房主遷移。v1.2 與 v2.0 無法互連。

## 素材授權

人體底模取自 MakeHuman／MPFB2 的 CC0 資產。其餘模型、貼圖、動畫與音效由本專案的腳本產生。
