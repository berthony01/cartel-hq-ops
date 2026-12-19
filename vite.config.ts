// Direct Vite config, Phase 3 transfer readiness (Dec 18, 2026).
// Replaces @lovable.dev/vite-tanstack-config so the standard build works
// outside Lovable with no wrapper. Plugin set mirrors what the wrapper
// loaded: tsConfigPaths (@ alias), tailwindcss, tanstackStart (server
// entry src/server.ts), viteReact, nitro cloudflare-module preset.
// The MCP plugin stays for now. Removing the MCP surface is a separate
// Bert decision, proposed in docs/TRANSFER_RUNBOOK.md, not done here.
// Lovable can still build this same config; no Lovable-only switch is
// required. If a future Lovable build ever needs the wrapper back, the
// exact switch is restoring defineConfig from
// @lovable.dev/vite-tanstack-config with tanstackStart server entry
// "server" and vite.plugins [mcpPlugin(), browserEventsPlugin].
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";
import { fileURLToPath } from "node:url";

const EVENTS_NPM = fileURLToPath(new URL("./node_modules/events/events.js", import.meta.url));

// WalletConnect (UniversalProvider, SignClient, Core) imports `events`.
// Nitro's unenv aliases rewrite `events` -> `node:events` for every
// environment, and the browser build then swaps `node:events` for Vite's
// empty browser-external stub, so `new EventEmitter()` threw
// "x.default is not a constructor" in production. Client build only:
// resolve both specifiers to the real npm `events` package. Server
// environments keep the runtime's native node:events.
const browserEventsPlugin = {
  name: "cartel:browser-events",
  enforce: "pre" as const,
  applyToEnvironment(env: { name: string }) {
    return env.name === "client";
  },
  resolveId(id: string) {
    return id === "events" || id === "node:events" ? EVENTS_NPM : null;
  },
};

// unenv injects a shared `globalthis` polyfill that router-core and
// supabase-realtime also use. Nitro's default per-package grouping let that
// polyfill land inside the browser-only @reown/appkit chunk, so those
// server-side modules statically imported that chunk — and `lit` evaluates
// `class extends HTMLElement` at module scope, which throws on Cloudflare
// Workers and killed SSR module evaluation before any route ran.
// Give the unenv runtime its own chunk with the highest priority so it can
// never be co-located with browser-only code again.
const UNENV_RUNTIME = /node_modules[\\/]unenv[\\/]/;

const serverChunkIsolation = {
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "_libs/unenv-runtime",
              test: UNENV_RUNTIME,
              priority: 100,
            },
          ],
        },
      },
    },
  },
};

export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      // Redirect TanStack Start's bundled server entry to src/server.ts
      // (our SSR error wrapper). nitro/vite builds from this.
      server: { entry: "server" },
    }),
    viteReact(),
    nitro({
      preset: "cloudflare-module",
      cloudflare: { nodeCompat: true, deployConfig: true },
    }),
    mcpPlugin(),
    browserEventsPlugin,
  ],
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-query"],
    // Vite's native alias fast-path resolves Nitro's `events` -> `node:events`
    // alias without consulting plugins. An alias entry with a customResolver
    // makes Vite use the JS alias plugin, which forwards the rewritten id
    // through browserEventsPlugin. This entry itself never changes resolution.
    alias: [{ find: "\0cartel-alias-js-path", replacement: "\0cartel-alias-js-path", customResolver: () => null }],
  },
  environments: {
    nitro: serverChunkIsolation,
    ssr: serverChunkIsolation,
  },
});
