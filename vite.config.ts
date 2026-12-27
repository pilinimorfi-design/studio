// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { fileURLToPath } from "node:url";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const tslibEntry = fileURLToPath(new URL("./node_modules/tslib/tslib.es6.mjs", import.meta.url));

export default defineConfig({
  plugins: [
    {
      name: "bundle-tslib",
      enforce: "pre",
      resolveId(source) {
        return source === "tslib" ? tslibEntry : null;
      },
    },
  ],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: process.env.VERCEL
    ? { preset: "vercel", noExternals: true }
    : undefined,
  vite: {
    ssr: {
      noExternal: ["tslib"],
    },
    resolve: {
      alias: {
        tslib: fileURLToPath(new URL("./node_modules/tslib/tslib.es6.mjs", import.meta.url)),
      },
    },
  },
});
