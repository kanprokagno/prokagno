// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only), VITE_* env injection, @ path alias, React/TanStack dedupe, error logger
//     plugins, and sandbox detection (port/host/strictPort).
// The wrapper defaults to Cloudflare inside Lovable's sandbox; outside it, the explicit `nitro`
// option below builds a standard Node.js server for DirectAdmin hosting (`.output/server/index.mjs`).
// Never set ssr.external or resolve.external: it can break Nitro's bundled server output.
// Never add compression (compressPublicAssets, vite-plugin-compression): the web server/reverse
// proxy already compresses responses, and the SSR wrapper must not encode response bodies.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: {
    // Standard Node.js server output: .output/server/index.mjs + .output/public.
    // Nitro's node-server preset listens on PORT/NITRO_PORT and HOST/NITRO_HOST.
    preset: "node-server",
  },
});
