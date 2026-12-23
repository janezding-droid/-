# 特戰英灝 v3.1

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

封閉場地「英灝工坊」，A、B 兩個據點與中路。進攻方安裝核心後守到引爆，防守方須拆除。每人每局一條命。

- 四勝制：每三局換邊，先贏四局。六勝制：每五局換邊，先贏六局。
- 安裝 4 秒，拆除 6 秒，過半會保留進度。引信 38 秒。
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
| src/config | maps.ts 切換場地（arena 英灝城、forge 英灝工坊），core.ts 核心死鬥數值，agents.ts 特務與普攻節奏，rules.ts 規則，shop.ts 九種改裝，arena.json 與 forge.json 由腳本產生，請勿手改 |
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

`tools/core.ts` 模擬整場 5 對 5 核心死鬥，`tools/balance.ts` 模擬寶物攻防。220 場核心死鬥的估計值介於 41% 至 60%（誤差約 ±8），回合進攻勝率約 55%。遊戲內「生涯 → 英雄勝率」顯示真人數據，滿 30 場且 95% 信賴區間偏離五成才標示偏強或偏弱。調整數值後請重跑。

## 素材授權

人體底模取自 MakeHuman／MPFB2 的 CC0 資產。其餘模型、貼圖、動畫與音效由本專案的腳本產生。
