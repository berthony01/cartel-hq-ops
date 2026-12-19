# Transfer runbook: Lovable to Cloudflare (Phase 3 readiness)

Date: Dec 18, 2026. Status: readiness only. Nothing in this document is
approved to execute by itself. No deploy, no Cloudflare project creation,
no DNS change, no domain purchase, and no cutover without Bert explicit
approval for that step. Zero Lovable credits: all work runs in GitHub and
local builds.

Locked direction: fix first. Move to Cloudflare free later, together with
the clean trust-first rebrand and the new domain, so the platform moves
once. Supabase backend never moves: database, Auth, Storage, RLS, Edge
Functions, and cron stay on the external Supabase project. Lovable stays
untouched as rollback until Bert declares the move final.

## What changed in this readiness PR

`vite.config.ts` no longer uses `@lovable.dev/vite-tanstack-config`. It
configures Vite directly with the same plugin set the wrapper loaded:
`vite-tsconfig-paths` (@ alias), `@tailwindcss/vite`,
`@tanstack/react-start/plugin/vite` with server entry `server`
(src/server.ts), `@vitejs/plugin-react`, and `nitro/vite` with the
`cloudflare-module` preset and nodeCompat. The WalletConnect `events`
browser fix and the unenv chunk isolation are preserved byte for byte in
intent. React and TanStack dedupe is explicit.

Proof on the PR 23 tree, dummy public env, no .env present: typecheck
passed with zero errors before and after the unwrap. Production build
passed before and after, same nitro preset, same generated wrangler
config shape, same public asset set. Two sampled regressions
(public-discovery-seo, commercial-billing) fail identically on base and
on this branch, so those failures are pre-existing, not unwrap damage.
cartel-guide-shell passed 53 of 53.

Lovable can still build this same config. No Lovable-only switch is
required. If a future Lovable build ever needs the wrapper back, the
exact switch is: restore `defineConfig` from
`@lovable.dev/vite-tanstack-config`, pass
`tanstackStart: { server: { entry: "server" } }`, and pass
`vite: { plugins: [mcpPlugin(), browserEventsPlugin], resolve: { alias },
environments }` exactly as the pre-unwrap file had them. That file is in
git history on the PR 23 branch.

## Lovable-shaped pieces inventory

| Piece | Where | Decision | State |
|---|---|---|---|
| Build wrapper `@lovable.dev/vite-tanstack-config` | vite.config.ts, devDependencies | Replaced with direct Vite config | Done in this PR. Dependency removal waits until preview proof, so rollback stays one file. |
| MCP plugin `@lovable.dev/mcp-js` | vite.config.ts plugins | Delete by default, keep only on Bert explicit call | Proposal only. Still wired, unchanged. See MCP proposal below. |
| MCP route and tools | src/routes/mcp.ts, src/lib/mcp/ (list-workspaces, list-launches, get-project-profile, supabase helper) | Delete by default with the plugin | Proposal only, not deleted in this PR. |
| OAuth consent route | src/routes/[.]lovable.oauth.consent.tsx | Delete with MCP, or replace with owned OAuth only if MCP is kept | Proposal only. |
| OAuth protected-resource metadata | src/routes/[.well-known]/oauth-protected-resource.ts | Delete with MCP | Proposal only. |
| Error reporting | src/lib/lovable-error-reporting.ts, used in src/routes/__root.tsx | Replace with owned reporting or console plus host logs before cutover | Not done. Replace before cutover, not after, so error visibility exists during the move. |
| Preview auth storage | src/integrations/supabase/previewAuthStorage.ts, Lovable preview zones and origins | Replace with explicit allowed origins for the new host plus localhost | Not done. Test signup and login on preview. |
| Cron secret names | src/integrations/supabase/cron-auth.ts: LOVABLE_CRON_SECRET, LOVABLE_CRON_SECRET_PREVIOUS | Rename to an owned scheduler secret name during transfer, keep previous-secret overlap until callers update | Names only here. Rotation is a separate approved step. |
| Lovable project metadata | .lovable/ (project.json, plan.md, mcp/, plan/) | Archive in history, remove from deploy path at cutover | Not done. Label archived so a future agent is not misled. |
| Template package name | package.json name `tanstack_start_ts` | Rename at rebrand | Not done. Nitro worker name derives from it, so rename lands with the final name. |
| Committed .env | repo root | Phase 0 Batch 3 and 4 own this: classify names only, rotate if secret, remove, gitignore | Not touched here. Values never read. |
| Duplicate Edge Function trees | supabase/functions (4 functions plus _shared) vs backend-source/edge-functions (23 functions) | One canonical tree, supabase/functions, per Phase 0 Batch 6 and 7 | Not touched here. Supabase does not move. |

## MCP surface proposal (Bert decision, not executed)

Recommendation: delete the MCP surface before any public Cloudflare
deployment. The tools read workspaces, launches, and project profiles.
On a public host that is an attack surface, not a feature, until it is
scoped, authenticated, and approved as a product. Deletion set, in one
later approved PR: mcpPlugin() from vite.config.ts, src/routes/mcp.ts,
src/lib/mcp/, the OAuth consent route, the well-known
oauth-protected-resource route, the `@lovable.dev/mcp-js` dependency,
and route tree regeneration. Keep only if Bert explicitly calls for an
owned MCP product with its own auth design. This PR deletes none of it.

## Environment and secret inventory (names only)

Names come from code references on the PR 23 tree. No values were read.
Each name needs an owner and a home before preview. Public build names
are visible to browsers by design and must never hold secrets.

Public build variables (Cloudflare build env, also local .env for dev):
VITE_SUPABASE_PROJECT_ID, VITE_WALLETCONNECT_PROJECT_ID,
VITE_ROBINHOOD_TESTNET_RPC_URL (verify the RPC URL embeds no key before
exposing), VITE_CARTEL_MEMBER_VERIFICATION_BACKEND_READY.
Note: src/integrations/supabase/client.ts currently hardcodes the
Supabase URL and publishable anon key. Publishable keys are public by
design, but moving them to build env is cleaner at rebrand. Not changed
here.

Server and Edge Function secrets (Supabase Edge Function secret store,
never Cloudflare, never chat, never files): SUPABASE_URL,
SUPABASE_ANON_KEY, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SERVICE_ROLE_KEY,
TELEGRAM_BOT_TOKEN, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET,
CARTEL_HQ_BILLING_ENVIRONMENT, CARTEL_HQ_PUBLIC_BASE_URL,
CARTEL_HQ_STRIPE_TERMS_CONSENT_ENABLED,
CARTEL_MEMBER_VERIFICATION_ENABLED, MISSION_CONTROL_MINIAPP_LINK,
LOVABLE_CRON_SECRET, LOVABLE_CRON_SECRET_PREVIOUS, FAL_KEY,
KIE_API_KEY, KIE_STICKER_MODEL, KIE_MOTION_MODEL, CLOUDCONVERT_API_KEY,
X_API_BEARER_TOKEN.

Indirect names referenced through env-name variables, resolve the real
names before transfer: REFETCHER_API_KEY_ENV,
ROBINHOOD_MAINNET_MANAGED_RPC_ENV, X_BEARER_TOKEN_ENV,
YOUTUBE_API_KEY_ENV. Scheduler and Vault secret names for cron live in
the live database setup, not proven in repo, and get inventoried under
approved Cartel Supabase read access.

Transfer rules: values move through host and Supabase secret stores
directly. Any secret that ever lived in the committed .env is rotated,
not copied. Cloudflare preview needs only the public build variables
plus any server names the SSR layer reads at request time, confirmed by
name during preview setup. Service role and bot token never go to
Cloudflare unless a named server route proves it needs them and Bert
approves that placement.

## Cloudflare target shape

This is a server-rendered TanStack Start app. Nitro builds the
`cloudflare-module` preset: a Cloudflare Worker plus static assets in
`.output/public`, server entry `.output/server/index.mjs`, generated
`.output/server/wrangler.json` with nodejs_compat and an ASSETS binding.
That is Cloudflare Workers free tier shape, same account and same free
allowances Bert already uses, not a static-only Pages site. A Pages
deployment would need advanced mode with a `_worker.js` copy step,
which is unproven for this build. Recommendation: preview on Workers
free first. Pages only if Bert prefers it after a proven _worker.js
attempt. Either way, no project gets created without Bert approval.

Draft config: `wrangler.preview.jsonc.example` in the repo root. It is
an example, not a live config, so nothing can deploy by accident. At
preview time, copy it to `wrangler.jsonc`, set the final rebrand name,
and confirm compatibility date. Nitro already emits `_headers` with
immutable caching for /assets/*, so no custom headers or redirects file
is needed for preview. Canonical host redirect (apex vs www) is a
cutover decision with the new domain.

Build commands for preview: install with bun frozen lockfile, build with
`bun run build`, output `.output`. Public build variables set in the
Cloudflare build environment by name. No secrets in build logs.

## Callback inventory

Each item needs current value, new value, owner, and verification step
recorded before cutover. Current domain, DNS host, and registrar are
unknown and must be recorded first. That unknown is a blocker.

1. Domain and DNS: registrar, DNS host, apex and www records, TTL
   lowered before the cutover window, TLS issuance on Cloudflare, one
   canonical host, old domain kept for 301 redirect and a plain
   migration page after rebrand.
2. Supabase Auth: site URL, redirect allowlist including
   /auth/callback on preview and production domains, email template
   links, password reset return URL. Add new domains before cutover,
   remove Lovable preview origins after. Keep both domains during any
   rollback to avoid lockout.
3. Telegram: bot webhook points at the Supabase Edge Function
   telegram-webhook (functions/v1/telegram-webhook). It does not move
   with the website. What changes at rebrand is the Mini App URL
   (/tg on the site domain), MISSION_CONTROL_MINIAPP_LINK, bot menu
   button URL, and Launch Watch deep link base. Bot usernames cannot be
   renamed, so a new bot under the final name is created at cutover on
   Bert approval, and the old bot is never deleted until migration is
   proven, because deletion frees the username for impersonators.
   allowed_updates list preserved exactly if the webhook is ever reset.
4. Stripe: webhook endpoint is the Supabase Edge Function
   stripe-billing-webhook. It does not move with the website. What
   changes is CARTEL_HQ_PUBLIC_BASE_URL, which drives checkout success
   (/settings?billing=success), cancel (/settings?billing=cancelled),
   and portal return (/settings#billing) URLs. Test mode first on
   preview. Live value changes only on Bert approval at cutover.
5. WalletConnect and Reown: allowed origins and domain allowlist add
   preview and production domains. Project identifier unchanged unless
   Bert decides otherwise. Wallet connect smoke on preview, no
   transaction.
6. Cron and scheduled jobs, claimed, none verified live: launch
   notifications every minute, telegram message cleanup every minute,
   sticker drops every 5 minutes, plus social mission runner paths.
   Each job needs scheduler home, secret name, endpoint, and proof it
   fires once, not twice, after the move. Duplicate cron means
   duplicate Telegram sends. Cron stays on Supabase scheduling; the
   website move must not create a second scheduler.
7. Email and other callbacks: transactional email sender domain
   records if any, X and social mission callback URLs, sticker AI
   provider webhooks if any. Inventory from code at the frozen head.
   Unknown stays listed as unknown.
8. Search and sharing: canonical URLs, sitemap, robots, social preview
   image URLs, network project and launch slugs unchanged so shared
   links survive the rebrand, with redirects from old slugs if any
   change.

## Preview smoke checklist (14 items)

Run on the preview URL, test data, Stripe test mode, Bert approved
Telegram test group only. Record pass or fail per item with evidence.
No live payment, no mainnet, no real customer group.

1. Homepage loads, pricing matches proof label, network shell loads
   with honest empty state.
2. Signup, email confirmation if enabled, login, logout, password
   reset, auth callback on the preview domain.
3. Create workspace and project profile, save, publish, view public
   profile, draft privacy check.
4. Brand Kit prefill, logo upload if storage is in scope, ticker
   consistency between profile and brand surfaces.
5. Connect Telegram test group, welcome message, Launch Watch CTA
   card, cleanup after lifetime.
6. Launch create and schedule on test data, Launch Watch join by deep
   link, mute, stop, rewatch, reminder path in test timing.
7. Mini App opens inside real Telegram on the preview domain,
   operator view loads, non-operator denial is clean.
8. Billing test checkout, portal, webhook, entitlement flip, owner
   bypass spot check. Short version on the new host; full proof is
   Phase 2.
9. Network listing shows the published test project, signals page
   loads, watchlist loads.
10. Sticker flow spot check if sold, distribution pause and emergency
    pause.
11. Admin owner surfaces load for owner, deny for Pro customer
    fixture. Owner unrestricted access holds on the new host.
12. Error reporting fires a test error to the owned path, health check
    responds, logs readable in Cloudflare.
13. Phone and desktop visual check, signed out and signed in, no
    Private Beta contradiction on sold surfaces.
14. Cron proof: each scheduled job fires once in the preview window,
    logs show single execution, no duplicate Telegram sends.

## Cutover checklist (Bert go only)

Preconditions: Phase 0 freeze landed, Phase 2 proof recorded, preview
smoke green, final rebrand name cleared by attorney knockout, domain
purchased on Bert exact name and price approval, new bot decision made,
MCP deletion decision made, error reporting replaced, callback
inventory filled with current and new values.

1. Announce window, lower DNS TTL in advance, freeze code and content.
2. Record final database and function version table. No schema change
   during the window.
3. Deploy the frozen SHA to Cloudflare production, set production
   public env names, verify health on the host URL before DNS moves.
4. Add callbacks in safe order: Supabase Auth redirects add the new
   domain, WalletConnect allowlist add the new origin, Stripe test
   endpoints proven, CARTEL_HQ_PUBLIC_BASE_URL prepared, Mini App URL
   prepared, cron confirmed single scheduler on Supabase.
5. Switch DNS to Cloudflare, verify TLS, homepage, auth, profile,
   network.
6. Update Mini App URL, MISSION_CONTROL_MINIAPP_LINK, bot menu button,
   and deep link base. Test in the approved group. Webhook itself does
   not move.
7. Update CARTEL_HQ_PUBLIC_BASE_URL to the new domain on Bert
   approval. Confirm one test mode Stripe event end to end. Monitor
   the first real event, no forced live payment.
8. Rerun the 14-item smoke list on the production domain.
9. Monitor errors, billing events, Telegram sends, and cron for the
   agreed window.
10. Keep the Lovable deployment untouched as rollback until Bert
    declares the move final. Removing it is a separate decision.
11. Old domain serves 301 redirects and a plain migration page. Old
    bot stays alive until migration is proven.

## Rollback

Triggers, any one is enough: auth broken for real users, billing
webhook failing, Telegram sends failing or duplicating, cron double
firing, data writing to the wrong place, TLS or DNS failure beyond the
window.

Steps: DNS back to the previous host, Mini App URL and deep link base
back, CARTEL_HQ_PUBLIC_BASE_URL back, Auth redirects keep both domains
during rollback, cron confirmed single scheduler, then an incident note
with timeline and root cause before any second attempt. The database
does not roll back because Supabase never moved. That is the strength
of the external backend. Code rollback is redeploy of the previous
frozen SHA, never hot edits on production.

## Approvals needed, in order

1. Merge order for the stack this PR sits on (PR 22, PR 23, then this
   PR), each merge a separate Bert approval. No deploy bundled in.
2. MCP surface deletion, or explicit keep with an auth design.
3. Cloudflare preview: create the Workers project on Bert account,
   set public build variables by name, deploy the frozen SHA to the
   preview URL. This is the first deploy approval.
4. Telegram test sends in the approved test group during smoke.
5. Stripe test mode proof on preview, including any test product,
   price, or endpoint creation.
6. Attorney knockout, final name, domain purchase at exact price, new
   bot creation.
7. Cutover: DNS switch, Mini App and deep link switch,
   CARTEL_HQ_PUBLIC_BASE_URL live change.
8. Retire Lovable deployment and old bot, only after Bert declares the
   move final and migration proven.
