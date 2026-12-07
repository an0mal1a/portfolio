# AGENTS.md

Guide for any coding agent working in this repository. Read it before touching code.

## What this repository is

The personal portfolio and main sales channel of **Pablo Diez**, a full-stack developer based in Ibiza (domain `impablo.dev`). The site must rank for web/software development in Ibiza (Spain-wide as a stretch), turn visits into contact-form leads and prove craft through speed, clarity of data and well-made motion.

Product truth lives in `PRODUCT.md`. The visual system lives in `DESIGN.md` (plus `.impeccable/design.json`). Route-level strategy lives in `.impeccable/surfaces/`. Do not contradict them; update them when a decision changes.

```
frontend/            Nuxt 4 site (the only thing browsers load)
backends/rust-api    Axum public API: projects, clients, GitHub data, contact, system status
backends/python-api  FastAPI worker: GitHub sync jobs (scheduled + public with SSE)
backends/postgres    Schema, roles and seed SQL
docker-compose*.yml  Local and production stacks (Coolify)
```

## Frontend stack (fixed by the owner)

- **Nuxt 4** (`app/` directory layout, Nitro server), **Vue 3**, **TypeScript strict**.
- **TailwindCSS 4** via `@tailwindcss/vite`; design tokens are CSS variables in `app/assets/css/main.css` (`@theme`).
- **Lucide** icons through `@lucide/vue` only. No other icon sets, no emoji as icons.
- Supporting modules: `@nuxtjs/i18n`, `@nuxt/image`, `@nuxtjs/sitemap`, `@nuxtjs/robots`, `nuxt-schema-org`, `lenis` (smooth scroll). The signature motion (the stage entrance in `HomeHero.vue`, the Vestta tour walking its chapters, recordings playing in their windows on hover, the contribution graph lighting up, the security check reading each header, `v-reveal` on section headings) is hand-written with WAAPI, `requestAnimationFrame`, `IntersectionObserver` and CSS variables; `gsap` is installed but unused, so reach for it only when a sequence truly needs a timeline.
- Package manager: **npm** (the Dockerfile runs `npm ci`). npm 12 blocks install scripts: approve new ones with `npm install-scripts approve <pkg>`; never disable the policy globally.

## Commands

```bash
cd frontend
npm install
npm run dev        # http://localhost:3001 (port 3001 matches the Python API CORS allowlist)
npm run build      # production build -> .output/
npm run preview    # serve the build
npm run typecheck
```

In dev the browser writes to the backends through the Nuxt server (`/_backend/rust`, `/_backend/python`, see `nitro.devProxy` and `useBackendBase()`), so they work on any port; if 3001 is taken (the Docker frontend uses it) `npm run dev` moves to 3000. Dev reads are cached for 2 s only. Production still calls the backends directly.

Bump `ICON_VERSION` in `nuxt.config.ts` when the favicon or app icons change; `npm run plates` re-encodes the hero portrait; `npm run og` renders the link-preview cards from the hero (then bump `OG_VERSION` in `app/utils/ogCard.ts`). `npm run sync` runs the GitHub syncs in production as the owner, without the public daily limits (`-- repos`, `-- profile`, `-- --local`; needs `JOB_TOKEN`). `npm run indexnow` tells Bing and the other IndexNow engines that pages changed (all sitemap URLs, or `-- /path ...`); run it after a deploy is live. Its key is the 32-hex `.txt` file in `public/`.

On an NTFS mount under WSL, file watching needs polling: `WATCH_POLLING=1 npm run dev`. It is off by default because it makes dev SSR very slow; verifying against `npm run build` + `node .output/server/index.mjs` is faster there.

Backends locally: see `README.md` (`cargo run` in `backends/rust-api`, `uvicorn app:app --port 8080` in `backends/python-api`). Point the frontend at them with `NUXT_PUBLIC_API_BASE` / `NUXT_PUBLIC_PYTHON_API_BASE`.

## Data flow (important)

- **Reads** go browser -> Nuxt server (`frontend/server/api/*`) -> Rust API. Nitro caches every upstream read with stale-while-revalidate (`server/utils/data.ts`). Reason: SSR traffic reaches the Rust API from one IP and the API rate-limits **120 req/min per IP**. Never fetch the Rust API directly from page components during SSR.
- **Writes** go browser -> backend directly, so per-visitor rate limits stay per visitor:
  - `POST {apiBase}/contact` (3 req/min per IP) via `useContactForm()`. It carries a Cloudflare Turnstile token (`TurnstileField.vue`, loaded on first focus of the form) that the Rust API verifies (`services/turnstile.rs`). Two values go together: `NUXT_PUBLIC_TURNSTILE_SITE_KEY` (frontend) and `TURNSTILE_SECRET_KEY` (Rust). The secret without the site key rejects every message; the site key without the secret checks nothing.
  - `POST {pythonApiBase}/public/jobs/{repo_sync|profile}/run` and SSE `GET /public/jobs/{id}/events` via `usePublicJob()`.
- The Rust limits and the worker's daily sync limit count visitors, not connections: `backends/rust-api/src/services/rate_limiter/client_ip.rs` and `backends/python-api/services/depends/client_ip.py` resolve the address behind Cloudflare and Coolify's proxy with the same rules, and trust `CF-Connecting-IP` only when the proxy saw Cloudflare. If the proxy chain changes, change both (tests: `cargo test`, `python -m unittest discover tests`).
- `/system/status` reports GitHub from both sync histories: the worker's daily runs (`github.sync_jobs`) and the ones visitors start (`github.job_runs`).
- Analytics: self-hosted Umami, script tag in `app/app.vue`, values in `nuxt.config.ts`, off in dev and counted only on the live domain. Custom events go through `trackEvent()` and never carry what a visitor typed. The privacy page describes it and Turnstile: change them together.
- CORS: Rust accepts `https://impablo.dev` and any `http://localhost:*`; Python accepts `https://impablo.dev`, `https://www.impablo.dev` and `http://localhost:3001` only.
- API contracts are typed in `frontend/shared/types/api.ts`. If a backend model changes (`backends/rust-api/src/repositories/modules.rs`), update those types and the Nitro mappers together.

| Nitro route | Source | Cache |
| --- | --- | --- |
| `/api/overview` | projects + clients + repos + profile + status | per source |
| `/api/projects`, `/api/projects/:slug` | `GET /projects` (+ clients, repos) | 10 min fresh, SWR |
| `/api/clients` | `GET /clients` | 30 min, SWR |
| `/api/github/profile` | `GET /github/me`, summarised contributions | 10 min, SWR |
| `/api/github/repos` | `GET /github/repositories` + language shares | 10 min, SWR |
| `/api/status` | `GET /system/status` (can take ~5 s: SMTP probe) | 20 s, SWR |

## Routing, i18n and SEO

- Locales: `es` (default, no prefix) and `en` (`/en/...`). Localised slugs are declared once in `nuxt.config.ts` (`i18n.pages`, `customRoutes: 'config'`). Add a page there whenever you add one under `app/pages/`.
- Always link with `localePath()` / `<NuxtLinkLocale>`; never hard-code `/en`.
- UI strings live in `frontend/i18n/locales/{es,en}.json`. Case-study content comes from the database in Spanish; its English text lives in `frontend/server/content/projects-en.ts` (change both together). A Spanish rewrite that the live database does not have yet ships in `frontend/server/content/projects-es.ts`, which wins over the database copy. A project without a translation shows in Spanish on `/en` with the "written in Spanish" note.
- Every page sets title, description, canonical and OG through `useSeoMeta` and adds JSON-LD with `useSchemaOrg` where relevant (Person, ProfessionalService/LocalBusiness, Service, CreativeWork, BreadcrumbList, FAQPage only when the FAQ is visible on the page).
- Service landing pages target real queries (DataForSEO, Spain): "diseño web ibiza" / "diseñador web ibiza" (~140/mo, low competition) on `/diseno-web-ibiza`, "desarrollo software a medida" (~50) on `/desarrollo-software-a-medida`, "crm a medida" (~40) on `/crm-a-medida`, "web design ibiza" (EN) on `/en/web-design-ibiza`, "informático ibiza" (~140) and "reparación móviles ibiza" (~40) on `/informatico-ibiza` (repairs and 3D printing; scope in `PRODUCT.md`). "programador freelance" (~90) is mostly people looking for work or hiring platforms: it is a secondary phrase on `/sobre-mi`, not a landing. Keep one primary intent per URL.
- The service landings are listed once in `SERVICE_PAGES` (`app/content/services.ts`; footer and business schema read it). Each case study links the service it proves (`serviceForProject()`) and has its own search title in `CASE_TITLES` (`app/content/showcase.ts`): add both when a case study is added.
- Local reach is decided off the site as much as on it: the Google local pack and ChatGPT's local answers come from Google Business Profile listings with reviews. Keep the zones (`ZONES`), the 2–4 week timeline and the in-person promise identical on the site, in `public/llms.txt` and on any listing. The verified Business Profile ("Pablo Diez", category "Diseñador de sitios web") is linked by its CID in `GOOGLE_BUSINESS_MAPS` (`app/content/profiles.ts`), which feeds the business `sameAs` and `hasMap`.
- Never fabricate testimonials, ratings, prices, client results or certifications (see `PRODUCT.md` › Evidence on Hand).

## Performance budget

- LCP < 2.0 s on a mid-range phone over 4G, CLS < 0.05, INP < 150 ms.
- Images through `<NuxtImg>`/`<NuxtPicture>` (AVIF/WebP, explicit width/height, `sizes`). The hero portrait is preloaded; everything else is lazy.
- Project screenshots hosted on Cloudinary skip IPX and are resized at Cloudinary's edge (`app/utils/cloudinary.ts`). Never route `/_ipx/**` through the SWR route cache: it stores binary bodies as `{}`.
- `/media`, `/covers`, `/logos` and `/certificates` are mirrored on Bunny (`https://cdn.impablo.dev`, same paths) and rewritten by `useCdn()`; dev uses the local files and `NUXT_PUBLIC_CDN_BASE` overrides the host. After adding a file run `npm run cdn` (credentials in `frontend/.env`). Never change a file in place, rename it: edges and browsers keep it for 30 days. The hero plate and the fonts stay on the site's own origin so first paint needs one connection.
- Fonts are Gantari (all text, including the PABLO wordmark) and Azeret Mono (only for literal HTTP headers in the security sheet), self-hosted in `public/fonts` with `@font-face` in `app/assets/css/main.css`, latin subsets, `font-display: swap`, metric-matched fallbacks; Gantari is preloaded. The P mark and the PABLO lockup are the only binding brand elements. The brand kit uses Warm Paper and shares its Signal Orange accent with the site's tally token.
- GSAP and Lenis load client-side only and must never block first paint. Content is visible without JavaScript and without motion.
- Every animation respects `prefers-reduced-motion` (render the final state).

## Code conventions

- Vue SFCs with `<script setup lang="ts">`; components in PascalCase under `app/components/<area>/`.
- Composables in `app/composables/` (`useX`), pure helpers in `app/utils/`, server-only helpers in `server/utils/`.
- Tailwind utilities first; component-scoped `<style>` only for things utilities cannot express (SVG filters, keyframes, masks).
- Accessibility floor: WCAG 2.2 AA, visible focus, semantic landmarks, labelled form controls, live regions for async status.
- Keep backend code untouched unless the task is explicitly about the backend.
- Security headers are defined once in `shared/security-headers.ts`: the middleware (`server/middleware/security-headers.ts`) sends them and the home security sheet renders and re-checks the same list. Add or change a header there only.
- Work that is built but not yet public is listed in `shared/unpublished.ts`; those clients are shown without a link.

## Design workflow

Design work goes through the Impeccable skill (`/impeccable`): it reads `PRODUCT.md`, `DESIGN.md` and the surface briefs. SEO/GEO work goes through `/claude-seo:seo-geo` (DataForSEO, GSC and Bing Webmaster Tools are available to the owner's agents).
