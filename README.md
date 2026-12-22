# 英昊城奪寶 | Yinghao Treasure Scramble

跨平台第三人稱奪寶原型 v1.2。遊戲使用繁體中文介面。離線對戰不需要 Firebase 帳號或外部 CDN。

[線上遊玩](https://janezding-droid.github.io/-/)

## 挑選賽制

| 模式 | 初始規模 | 賽程 | 攻方陣亡 | 起始金 |
| --- | --- | --- | --- | --- |
| 快速賽（預設） | 2v2 | 六局，各 60 秒 | 5 秒重返，最後 15 秒內陣亡轉觀戰 | 200 G |
| 新手賽 | 2v2 | 同快速賽 | 同快速賽，單機對手反應放慢 | 200 G |
| 經典賽 | 3v3 | 十局，各 90 秒 | 全程單命 | 0 G |

快速賽和新手賽沿金色路標靠近寶物即可拾取，青色路標引導交付。守方攔截攜寶者，接近掉落物可回收。擊殺獎勵 50 G，回收獎勵 40 G。快速賽和新手賽在出生後有 2 秒保護，攻擊、施法或拾取會提前解除。單機可用「開戰」結束備戰。經典賽使用 F 或觸控拾取鍵。

準星白叉代表命中，金叉代表強化傷害。紅弧指向傷害來源，橘色範圍預告敵招，青色代表隊友。閃避、格擋可取消收招。死亡時可查看最近三秒的傷害。選單可切換畫質、FPS 與聲音。結算 MVP 採交付分加擊殺數乘 50。

## 第一次執行

使用 Node.js 22.12 以上或 24，於專案根目錄執行以下指令。

```sh
npm ci
npm run dev -- --host 0.0.0.0
```

在電腦開啟 Vite 顯示的本機網址，同一個 LAN 的平板或手機可用 Network 網址。橫放後開始。正式建置使用 npm run build，將 dist 目錄內全部內容部署到靜態主機。Netlify 可直接上傳展開的 Web 資料夾。直接點開 index.html 會受 file 協定的 ES 模組和 GLB 存取限制。

大廳按「大招特寫」即可慢速預覽選中角色的演出，實戰則按照技能前搖播放。

先選衛亭、1v1，再開 F3 將大回合調至 1、備戰 8 秒、單局 45 秒、起始 500 G。套用後按「單機出擊」。備戰購買勇武印記，靠近金色菱形標記後拾取，在青綠光柱內停留三秒。可繼續戰鬥或再搶下一批。掉落的寶物會合併成一堆，守方可回收消除。倒數歸零或攻方全滅換邊。大回合數乘二即為局數，累積分高者勝，同分平手。交付圈每 22 秒輪換。

## 操作

- 電腦點擊場景鎖定滑鼠。WASD 移動、左鍵連續普攻、右鍵短時格擋、空白閃避、Q E R 施放、F 拾取、B 備戰購物、按住 Tab 看戰況、Esc 選單、F3 調試。瀏覽器可能先用一次 Esc 解除鎖定，再按一次開選單。
- 橫屏左手在空白處按下後拖曳，右手在空白處滑動轉向。按住攻連發，技能按鍵可橫拖改方向、上下調距，下滑超過 58 px 取消。拾取在靠近時顯示。觸控輔瞄限視線內的近準星目標。
- 守方第一次死亡等 4 秒，再死每次加 3 秒。經典賽攻方本局陣亡轉觀戰。裝備、金幣與分數跨局保留，裝備僅在攻方生效。每件兩階，每階計入 5% 戰力預算。這是購買限制，實際戰力依特務和對手而變。
- 傷害不會重置交付進度，擊飛、沉默和黑洞會暫停。離圈每秒減少 0.22 秒進度。無自動回血。

## 調整

| 位置 | 用途 |
| --- | --- |
| src/config/rules.ts | 時間單位為秒，hz 為模擬率。ttk 是傷害倍率，增大使交火更快。goal 為 0 時交付不提前結束，非零時採團隊累積門檻。固定種子可重現同輸入對戰。 |
| src/config/shop.ts | 價格、階級效果、裝備檢核 |
| src/config/agents.ts | 六位可用特務與七位預留，生命、移速、技能傷害、前搖、格擋屬性 |
| src/config/maps.ts | 圓形玩家碰撞、矩形掩體的位置資料，撤離、醫療與寶物點 |
| src/core | 純 TS 固定步長模擬。特殊招式形狀、持續時間、狀態倍率在 skills.ts 與 hit.ts。新增特殊機制仍需添加處理程式。 |
| src/ai | 攻守決策、格擋、回血、距離場繞行 |
| src/net/room.ts | 房主推進模擬，12 Hz 快照，客端本地移動預測與校正 |
| src/render、src/input、src/audio、src/ui | 鏡頭、模型、特效、輸入、音效與介面 |

F3 大廳可調 AI、起始金、局數、時間、種子與復活懲罰。單機總人數為玩家加 AI，上限由隊伍規模決定。更改隊伍規模會重設空位數量。0 個 AI 用於單人走圖。連線由房主選規模，自動填滿空位。對戰時 F3 唯讀。

## 多人

1. 已內建 coin-6c184 的公開 Web 設定。此專案的管理員需在 [Firebase Authentication](https://console.firebase.google.com/project/coin-6c184/authentication/providers) 開啟 Anonymous 匿名登入。若專案採用 Identity Platform，請一併檢查是否限制建立新帳號。首次連線若顯示 ADMIN_ONLY_OPERATION，表示建立匿名工作階段遭拒。
2. [Realtime Database](https://console.firebase.google.com/project/coin-6c184/database/coin-6c184-default-rtdb/rules) 的 rooms 子樹需允許已授權玩家建房與傳送自己的輸入。參考 database.rules.json 合併該子樹，保留專案其他既有規則。Web 設定位於 public/firebase.json。請勿將服務帳號或私鑰放入前端。
3. 每個人先選角色。房主留空房號建房，其他玩家在不同裝置或瀏覽器設定檔輸入七碼房號。房主等到人數正確再按開始。座位依加入順序交錯分隊，從房主開始。房主請維持網頁前景執行。
4. 客戶端離開後 AI 接管。房主斷線會關房，沒有房主遷移、重連或排位反作弊。此版供私人測試，快照為完整 JSON，長時間遊玩請留意資料庫傳輸量。

## GitHub 部署

main 為原始碼，gh-pages 為已編譯網站。在 Settings → Pages 選 Deploy from a branch，選 gh-pages、/ (root) 後儲存。若採用其他靜態主機，直接部署 gh-pages 根目錄即可。

## 資產與驗證

GLB、Draco 解碼器及貼圖都在 public。六套裝甲具有獨立頭盔、肩、肘、腕、膝與腳踝關節，配備不同武器。Blender 匯出九段 NLA 動畫及 Camera_Ult_Anchor，再用 glTF Transform 合併網格、烘焙程序化地面遮蔭與裝甲漫射貼圖、Draco 壓縮。光照貼圖為簡化近似。更新模型可執行以下指令，會重建 public 內的模型。

```sh
npm ci --prefix tools
blender -b -t 4 -P tools/art.py
node tools/pack.mjs public/assets/models/agents/*.glb public/assets/models/maps/*.glb
```

測試使用 Blender 4.3.2、Node 24。npm test 跑核心與 AI 套件。Firebase 測試獨立執行，需 Java 21 和 Firebase Database Emulator 4.11.2，測試以模擬身分建立兩個客戶端。Linux 上另可使用 check.sh 做正式版瀏覽器冒煙測試。

```sh
npm test
RTDB_JAR=/path/to/firebase-database-emulator-v4.11.2.jar bash tools/test-room.sh
npm run build
bash check.sh
```

目前為可玩原型。鍵鼠、模擬橫屏觸控、購物、技能、規則與 RTDB 本機同步已測。實機 iOS、Android 持續幀率、公網延遲及正式匿名認證尚待實測。攻擊按地面方位判定，視角俯仰調整目標距離，沒有垂直爆頭判定。特寫、浮游劍、尖刺、爆炸等使用簡化幾何與合成音效。普攻測試涵蓋定點基準，技能傷害占比和全角色對局平衡仍需實戰調整。
