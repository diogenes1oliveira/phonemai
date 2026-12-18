import { defineConfig } from "vite-plus";

export default defineConfig({
  // `vp pack` (tsdown) builds the server into ONE self-contained file: dist/index.mjs.
  // Every dependency (express, oRPC, zod and @ipa/common) is bundled in,
  // so deploying is: copy dist/ and run `node dist/index.mjs`. No node_modules needed.
  pack: {
    entry: ["src/index.ts"],
    platform: "node",
    format: "esm",
    target: "node22",
    sourcemap: true,
    dts: false,
    deps: {
      alwaysBundle: [/.*/],
      onlyBundle: false,
    },
  },
});
