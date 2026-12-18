import { defineConfig } from "vite-plus";

// Repo-wide settings for `vp check` / `vp lint` / `vp fmt` / `vp run`.
// Each package has its own vite.config.ts for dev/build/pack.
export default defineConfig({
  fmt: {
    printWidth: 110,
    ignorePatterns: ["**/routeTree.gen.ts"],
  },
  lint: {
    ignorePatterns: ["**/dist/**", "**/routeTree.gen.ts"],
    // Type-aware linting: `vp check` also type-checks every package.
    options: { typeAware: true, typeCheck: true },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "no-console": ["error", { allow: ["info", "warn", "error"] }],
      "vite-plus/prefer-vite-plus-imports": "error",
    },
  },
  // `vp run` runs the package.json scripts across the workspace.
  // Caching is left off so environment variables (PORT, VITE_API_URL, ...) always reach the scripts;
  // a cached task only receives the env vars it declares.
});
