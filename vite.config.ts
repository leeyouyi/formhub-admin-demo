import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    // 相對路徑：可直接部署到 GitHub Pages 的 /<repo>/ 子目錄
    base: "./",
    plugins: [react(), tsconfigPaths()],
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 5.3 尚未改用 Sass module 語法，先關閉相關提醒
          silenceDeprecations: ["import", "global-builtin", "color-functions", "mixed-decls"],
          quietDeps: true,
        },
      },
    },
    build: {
      chunkSizeWarningLimit: 900,
    },
    server: {
      proxy: {
        // 接真實後端時（VITE_USE_MOCK=false）把 /api 轉發到後端
        "/api": {
          target: env.VITE_PROXY_TARGET || "http://localhost:8080",
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
