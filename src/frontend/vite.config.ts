import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    // File-based, type-safe routes from src/routes (generates src/routeTree.gen.ts).
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
  ],
  server: {
    port: 5173,
    // In dev, the SPA calls /api on its own origin and Vite forwards it to Express.
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
  build: {
    // `vp build` writes a static site to dist/: upload it to any static host / CDN.
    outDir: "dist",
    sourcemap: true,
  },
});
