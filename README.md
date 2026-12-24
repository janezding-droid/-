# 特戰英灝 v3.5.1

瀏覽器第一人稱特務競技遊戲（原名英昊城奪寶）。十三名特務，兩種玩法：核心死鬥與寶物攻防。電腦用鍵鼠，手機與平板用橫向觸控。單機不需要帳號或外部服務。

[線上遊玩](https://janezding-droid.github.io/-/)

## 操作

| 動作 | 鍵鼠 | 觸控 |
| --- | --- | --- |
| 移動 | WASD，反向鍵急停 | 左側拖曳 |
| 視角 | 滑鼠 | 右側拖曳 |
| 普攻／格擋 | 左鍵／右鍵 | 武器鍵／盾牌鍵 |
| 跳躍／閃避 | 空白／Shift | 箭頭鍵 |
| 技能 | 按住 Q、E、R 預覽，放開施放，右鍵取消 | 按住技能拖曳瞄準，移到取消圈放棄 |
| 安裝／拆除／拾取 | 按住 F | 按住互動鍵 |
| 商店／戰況／選單 | 備戰時自動開啟／Tab／Esc | 畫面按鈕 |

脫離戰鬥約 2.4 秒後往前跑會收武加速，攜寶時不會。金光攻擊可格擋，猩紅必須閃避，紫色是控場，青綠是治療，暖金是寶物與撤離點。

輔助瞄準在「操作與設定」調整：關閉、標準、強力。觸控預設強力，鍵鼠預設標準。準星靠近可見敵人時會減速、跟隨並計入提前量，不會隔牆或隔煙鎖定。

## 核心死鬥

A、B 兩個據點與中路。三對三以下在「英灝工坊」（76 × 80 公尺），四對四以上在「英灝要塞」（100 × 100 公尺，每區三個入口）。進攻方安裝核心後守到引爆，防守方須拆除。每人每局一條命。

- 四勝制：每三局換邊，先贏四局。六勝制：每五局換邊，先贏六局。
- 安裝 3 秒，拆除 6 秒，過半會保留進度。引爆倒數工坊 22 秒、要塞 28 秒。
- 大招點數：先拿 4 勝為 2 或 3 點，先拿 6 勝為 3 或 4 點。擊倒、陣亡、安裝、拆除各得 1 點。
- 多人房為四位數房號。進房後選特務、換隊、準備，由房主開始。
- 對戰中按 H 或「技能」看被動與技能數值，數字與實際傷害計算共用常數。
- 擊殺、勝敗與安裝都有金幣。備戰時購買武器強化、護甲與 Q 充能。E 每局附贈，大招靠擊殺、安裝與拆除充能。
- 傷害高於寶物攻防，頭部兩倍。數值在 src/config/core.ts。

## 寶物攻防與生涯

1 對 1 到 5 對 5，空位由 AI 補上。AI 分新手、標準、高手三級，都會有反應延遲、瞄準飄移與漏擋。「時間與回合」可調每局 30 秒至 10 分鐘、1 至 15 回合（每回合攻守各一局）、備戰、復活與起始金幣。

生涯包含十五個關卡、六項能力值（火力、精準、生存、奪寶、防守、團隊）、Elo 積分、玩家排名、英雄勝率與最近 30 場紀錄。快速賽與經典賽計入積分與全服英雄勝率，自訂與關卡不計。填寫暱稱才會上傳個人數據。生涯資料存在瀏覽器，清除網站資料會重新開始。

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
| src/core/core.ts | 核心死鬥的安裝、拆除、勝負與經濟 |
| src/ai/tactics.ts | 核心死鬥的隊伍戰術：分路、守點、回防、拆除 |
| src/config | maps.ts 切換場地（arena 英灝城、forge 英灝工坊、citadel 英灝要塞），core.ts 核心死鬥數值，agents.ts 特務與普攻節奏，rules.ts 規則，shop.ts 九種改裝，arena.json 與 forge.json 由腳本產生，請勿手改 |
| src/career | 能力值、積分、評分公式與關卡 |
| src/net/cloud.ts | 排名與英雄勝率。數值大改時把 SEASON 遞增即可重新累計 |
| src/net/room.ts | 房主模擬、12 Hz 快照、輸入序號比對的本地預測 |
| src/render | assets.ts 動畫混合，kinematics.ts 第一人稱體感，skillfx.ts 技能特效，vfx.ts 著色器與粒子 |
| src/audio/sfx.ts | 多層合成音效。若要換成採樣，把檔案放進 public/assets/audio，並以 index.json 列出檔名（如 ["parry.ogg"]） |
| tools/audit.ts | 場地稽核：開門互看、機器人推擠閘門、隨機走跳卡死 |
| tools | Blender 美術管線，見 tools/README.md |

連線測試需要 Java 與 Firebase Database Emulator 4.11.2：`RTDB_JAR=/path/to.jar bash tools/test-room.sh`。瀏覽器冒煙測試：`npx vite preview` 後執行 `node tools/smoke.mjs`。

## Firebase

Web 設定在 public/firebase.json。專案需開啟 Anonymous 登入，並把 database.rules.json 的 `yinghao` 節點合併到 Realtime Database 規則，保留其他節點。v3.0 新增七名特務與核心死鬥統計，**必須重新發布規則**，否則新特務無法連線與上傳。本遊戲只使用 `yinghao` 之下的 rooms、players、heroes。房主斷線會關房，沒有房主遷移。與 v1.2 無法互連。

排名與勝率由玩家端回報，規則會擋下越權、倒扣與單次過大的增量，但不能完全防止作弊。

## 英雄平衡

`tools/core.ts` 模擬整場 5 對 5 核心死鬥，`tools/balance.ts` 模擬寶物攻防。工坊 3 對 3 與要塞 5 對 5 共 330 場，特務勝率 43% 至 56%。普攻節奏在 src/config/core.ts 的 marks：遠程打掉 230 生命約需 1.6 至 2.6 秒。

## 素材授權

人體底模取自 MakeHuman／MPFB2 的 CC0 資產。其餘模型、貼圖、動畫與音效由本專案的腳本產生。

## 素材載入

`src/render/depot.ts` 負責下載：優先序、12 秒停頓偵測、最多重試 4 次、大小驗證、本機快取（依雜湊更新）。`src/ui/loading.ts` 顯示逐項進度，失敗時可重試或先進場。模型以 gzip 壓成 `.bin`，清單 `src/config/assets.json` 由 `tools/pack.mjs` 產生。所有素材就緒並編譯完成後才開始計時。

新增核心死鬥場地：仿照 `tools/blender/citadel_layout.py` 寫配置，執行該檔、`forge.py <名稱>`、`tools/pack.mjs`，再用 `tools/audit.ts` 檢查視線、推擠與卡死。

## 高光重播

`src/replay/tape.ts` 在比賽中保留最近 22 秒的場上狀態，遇到連殺、殘局、拆除就剪成片段（電腦六段、手機四段）。`src/replay/reel.ts` 以同一套畫面重播，可切換任一玩家的第一人稱、跟隨或環繞鏡頭，並用 MediaRecorder 輸出 1280 × 720 或 720 × 1280 影片（支援 H.264 時為 MP4，否則 WebM）。錄製是即時進行，須停留在該分頁。
