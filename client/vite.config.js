import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // open: false — 개발 서버 기동 시 브라우저 자동 오픈하지 않음
  },
  build: {
    outDir: "build", // CRA 출력 경로 유지 (배포 호환)
  },
  test: {
    globals: true,
    environment: "jsdom",
    css: true,
  },
});
