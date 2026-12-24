/** 所有 AI 的反應下限（秒）。從敵人現身、出招到 AI 有任何動作（轉頭、開火、閃避、格擋）都至少要這麼久；瞄準依據也是這麼久以前看到的位置。 */
export const REACT = 0.2;
/** 戰術參數：由 tools/train.ts 以自我對戰演化而來，不含瞄準能力。
 *  stop 開火前多久煞停　flip 換向頻率　hurt 退入掩體的血量　hide 躲多久　wait 隔多久才再躲　low 優先打殘血（折合公尺）　mate 集火隊友目標　
 *  reach 願意停步對射的射程比例　high 遠程搶高處架點　push 集結多少人就進攻　chase 追擊半徑　peek 慢射武器打完縮回掩體　slip 挨打時閃避　crowd 人多才開大　
 *  pre 反應延遲期間相信對方會維持原速的程度　lead 彈道飛行期間的預判量　head 瞄頭傾向　watch 推進時槍口對準多遠內的已知敵蹤 */
export type Policy = { stop: number; flip: number; hurt: number; hide: number; wait: number; low: number; mate: number; reach: number; high: number; push: number; chase: number; peek: number; slip: number; crowd: number; pre: number; lead: number; head: number; watch: number };
export const plain: Policy = { stop: 0.12, flip: 0.3, hurt: 0.5, hide: 1.1, wait: 5, low: 5, mate: 0, reach: 0.85, high: 0, push: 0.5, chase: 16, peek: 0, slip: 0, crowd: 1, pre: 1, lead: 0.8, head: 0, watch: 0 };
export const trained: Policy = { stop: 0.15, flip: 0.25, hurt: 0.24, hide: 0.8, wait: 5, low: 6.7, mate: 4.8, reach: 0.92, high: 0.55, push: 0.4, chase: 18, peek: 0.16, slip: 0.4, crowd: 1.4, pre: 0.58, lead: 0.42, head: 0.52, watch: 19.5 };
/** 三種難度都保留人類式的失誤：瞄準飄移、停火空檔、漏擋。沒有任何一級會完美瞄準或必定彈反。lead 與 head 為戰術參數的發揮程度。 */
export const levels = [
  { name: "新手", sway: 0.15, react: 0.85, turn: 4.2, duty: 0.45, block: 0.02, dodge: 0.02, lead: 0.4, skill: 7, cover: 0, head: 0, pol: plain, note: "反應慢、常射偏，適合熟悉操作" },
  { name: "標準", sway: 0.088, react: 0.42, turn: 7, duty: 0.78, block: 0.12, dodge: 0.2, lead: 0.85, skill: 2.6, cover: 0.6, head: 0.3, pol: trained, note: "會搶高處、集火與找掩體，仍會失誤" },
  { name: "高手", sway: 0.044, react: 0.22, turn: 12, duty: 0.96, block: 0.3, dodge: 0.45, lead: 1, skill: 0.9, cover: 1, head: 1, pol: trained, note: "架點、急停、集火俱全，不容易對付" },
];
