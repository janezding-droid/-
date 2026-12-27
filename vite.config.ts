import { defineConfig } from "vite";
/** watch.html 是獨立的對戰監看頁，不載入 3D，手機與沒有顯示卡的裝置都能開 */
export default defineConfig({ build: { rollupOptions: { input: ["index.html", "watch.html"] } } });
