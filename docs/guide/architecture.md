---
title: Architecture & Open-Core
description: System topology, 4-layer data model, transparent Open-Core boundaries, privacy/NSFW invariants, and the co-creation roadmap for touched.page.
---

# Architecture & Open-Core Boundaries

This page documents how the `touched.page` ecosystem fits together, what stays MIT open source versus what the hosted service operates, and the non-negotiable engineering invariants that protect user privacy and data ownership.

---

## 1. System Topology

Every layer speaks the same canonical work source keys (`namespace:externalId`, such as `steam:632470`, `bangumi:400602`, `douban:6082808`) and stable essay `slug` identifiers, so self-hosted nodes, browser extensions, Android shells, custom frontends, and static blogs interoperate without vendor lock-in.

<ArchitectureDiagram locale="en" />

- **Capture & Federated Catalog Layer**: In-app **Federated Catalog Search** (`/works/search` and `+ Add Work`) queries official APIs (**Bangumi**, **Steam**, **VNDB**, **iTunes / Apple Music**, **Google Books**, plus optional **TMDB** / **IGDB**) behind 4-layer resilience (token bucket + 60s circuit breaker + Singleflight dedup + 24h LRU cache + 2-step cover fallback) and lazily materializes only chosen works into WorkDB. Alongside it, [`touched-page/extension`](https://github.com/touched-page/extension) (Manifest V3 + declarative [`extension-store`](https://github.com/touched-page/extension-store) packs) and [`touched-page/touched-android`](https://github.com/touched-page/touched-android) (`ACTION_SEND` + on-device `window.TouchedNative` extraction) write via scoped `tp_live_...` Bearer tokens to either `touched.page` or any self-hosted `touched-node`.
- **Node & Live Sync Layer**: [`touched-page/touched-node`](https://github.com/touched-page/touched-node) runs standalone in one container on embedded **PGlite** (or external PostgreSQL) and optionally links a free cloud account at `/cloud` for bidirectional sync and WorkDB metadata enrichment. On hosted `touched.page`, an owner-only authenticated WebSocket (`/api/me/ws`) silently refreshes `<main>` when new captures arrive from extension, mobile, or MCP—preserving scroll and deferring while inputs, dialogs, or TierMaker edits are active.
- **Open Protocol Layer (State Snapshot, Not Event Sourcing)**: Public spaces emit CORS-enabled `touched.json` (`touched.page/v1`) and RSS; authenticated owners export `following.opml`, `following.json`, and full idempotent `touched.page/backup/v1` archives anytime. We intentionally keep a mutable **State Snapshot** model (preserving instant re-ranking, privacy flips, and withdrawal rights without user key management) while reserving optional `pubkey` / `relays` / `sig` fields.
- **Consumption & Native-Shell Layer**: Browsers pull opted-in peer nodes directly over CORS (zero server SSRF) with freshness-first deduplication; the web client delivers a 0ms Soft-Nav app shell with route skeletons, Mobile `/settings` iOS-style drill-down cards, Pure Carbon Gallery Dark (`#09090B`) + Porcelain Light (`#F4F5F8`) with `tp_theme` SSR cookie & `color-scheme: only light`; [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) deploys zero-DB custom sites on Vercel and builds `<touched-work-card>`; [`touched-page/mcp`](https://github.com/touched-page/mcp) exposes 12 safe tools over stateless remote `/mcp` and local `stdio`.

---

## 2. The 4-Layer Data Model & `1 User × 1 Work = 1 Review`

Rather than duplicating state across parallel activity feeds, every user-work relationship has a **single source of truth**:

| Layer | Cardinality | Key Fields & Rules |
| --- | --- | --- |
| **System List** | Mutually exclusive (7 lists) | `ready` (`Collect`), subjective 5-tier scale (`5`–`1`), and `archive` (strictly private, omitted from all public routes, feeds, and `touched.json`) |
| **Custom Theme Lists** | Multi-select (`<= 50`) | Curated shareable `/t/:topicId` lists with 3-state visibility (`public` / `unlisted` / `private`), isolated per-theme `topicScore` (`1`–`5`), and `contextNote`—never alters your global rating |
| **Tags / POV** | Multi-select (`<= 50` / work) | Lightweight cross-medium facets (`#CRPG`, `#roguelike`, `#dialogue`) |
| **Free-Form Status** | Plain text (`<= 120` chars) | Honest progress in your own words; never mapped to hardcoded `watching/dropped` enums |

**Strictly Two Content Concepts**:
- **Reviews (`评价`)**: Stored directly on each `(user, work)` record (`rating`, `summaryNote`, `statusText`, `visibility`, `updatedAt`). Public, non-archived reviews with either a `1..5` rating or non-empty note power `/works/:id`, Discover `/`, `/@handle`, `/touched.json`, and `/rss.xml`. Silent unrated collects never leak publicly.
- **Posts (`随笔`)**: Titled Markdown essays linked to `0–N` cross-medium works by canonical work ID and source keys, keeping comments open by default.

---

## 3. Transparent Open-Core Boundaries

We draw a hard, predictable boundary so self-hosters and contributors know nothing essential to personal ownership is held back:

| Component | License / Scope | What Lives Here | Why |
| --- | --- | --- | --- |
| **`touched-node`** | **MIT Open Source** | Full single-user Personal Media Library, blog, TierMaker, Poster Studio, embedded PGlite / PostgreSQL storage, Cloud Bridge, Direct Node Pull, full backup/restore | Guarantees lifetime personal ownership and offline sovereignty |
| **`touched-frontend`** | **MIT Open Source** | Zero-DB Vercel blog & library template + standalone `<touched-work-card>` Web Component | Separates personal presentation and domain from storage |
| **`extension` & `extension-store`** | **MIT Open Source** | MV3 browser extension, 12-site starter rule pack (`v1.2.0` with declarative safe `badge` spec), declarative `site-rules/v1` engine, community registry & ReDoS/schema validator | Anyone can inspect capture logic and add new media sites via 10-line JSON PRs |
| **`touched-android`** | **MIT Open Source** | Android WebView thin-shell, `ACTION_SEND` extractor, SSRF-guarded `window.TouchedNative` bridge, server switcher | Transparent mobile permissions (`INTERNET` only) and first-class self-hosted node support |
| **`mcp`** | **MIT Open Source** | Official MCP server (`Streamable HTTP /mcp` + local `stdio` CLI) with 12 read/write tools, private-only `draft_post`, and SSRF-hardened `read_public_node` | Lets AI assistants read your real taste and draft essays without vendor lock-in or accidental public posting |
| **`touched.json v1` & Docs** | **MIT Open Source** | Public JSON schema, NIP-36 NSFW convention, OPML 2.0, backup format, interactive validators | Enables static blogs, Cloudflare Workers, and third-party backends to join the network |
| **Hosted `touched.page`** | **Hosted Multi-Tenant Service** | Multi-user OAuth pseudonym onboarding, anti-abuse & trust gating, global WorkDB dedup operations, cross-user white-box taste-overlap feed | Sustains shared multi-user discovery infrastructure without locking anyone in |

Every user on hosted `touched.page` can export their complete archive (`GET /api/me/export.json`), subscriptions (`GET /api/me/following.opml`), and migrate to `touched-node` in minutes.

---

## 4. Hard Engineering Invariants (Privacy, Security & NSFW)

1. **Credentials-Only External OAuth & Account Sovereignty**: GitHub / Linux.DO OAuth and email exist strictly for authentication and anti-abuse. External usernames, avatars, and profile links are never auto-copied onto a user's `touched.page` identity; public external badges and blog links default to `false` (explicit opt-in only). OAuth unbinding enforces confirmation + HTTP `409` lockout protection on the last login method; `@handle` changes live in an explicit confirmation modal with a 7-day cooldown; `defaultWorkVisibility` lets every user set `public` or `private` default visibility for new additions.
2. **NSFW Text/Media Separation (Option A + NIP-36)**:
   - Covers and backdrops of NSFW works (`isNsfw: true`) **never route through `/api/proxy/image`**, **never cache on server disk**, and **never appear in `og:image` / `twitter:image`** (including across catalog search fallback covers).
   - Logged-out Home `/` and search strictly exclude NSFW items; signed-in members pick `hide`, `blur` (default), or `show`.
   - Public `touched.json` emits `"contentWarning": "nsfw"` (omitted on safe items) so browser readers respect the viewer's preference across nodes.
3. **Zero SSRF on Cross-Node Reading**: Remote `touched.json` subscriptions and opt-in Direct Node Pull execute exclusively inside the viewer's browser (`mode: "cors"`, `credentials: "omit"`, strict DOM text sanitization)—the server never fetches untrusted remote URLs on a user's behalf.
4. **Non-Adversarial Interaction Defaults**: Reviews are non-commentable (`403`) to prevent score-policing; same-day rating-only batches collapse cleanly; mute lists (`user_mutes`) are permanently private and travel only inside authenticated backups.
5. **Verified Public Domains Gate, Official Badges & Safe `draft_post`**: Personal libraries allow saving and exporting any `https://` URL privately, while public pages (`/works/:id`, visitor `/@handle`, `touched.json`, `<touched-work-card>`) and cross-user WorkDB aggregation emit/merge only Verified domains rendered with official Simple Icons vectors & geometric monograms (`VN`, `ES`, `DL`) driven by the `site-rules/v1` declarative `badge` spec. AI writes via MCP `draft_post` always save with `visibility: "private"`.

---

## 5. Co-Creation Roadmap

| Area | Status | Concrete Opportunities for Contributors |
| --- | --- | --- |
| **Single-container `touched-node` (PGlite / PG + Cloud Bridge + Direct Node Pull)** | Shipped | Add NAS / Coolify / NixOS / Fly.io deployment templates; optimize large-library imports |
| **Declarative `site-rules/v1` & 12-site Starter Pack** | Shipped | Submit new media site packs to [`extension-store`](https://github.com/touched-page/extension-store) (test live in our [Rule Pack Validator](/guide/extension#interactive-rule-pack-validator)) |
| **Open Protocol `touched.json v1` + Backup/OPML** | Shipped | Build static-site plugins (`astro-touched-json`, `hugo-touched-feed`) or non-JS server adapters in Go / Rust / Python (test live in our [Protocol Playground](/guide/protocol#interactive-protocol-playground)) |
| **Zero-DB `touched-frontend` & `<touched-work-card>`** | Shipped | Create alternative editorial, minimalist, or gallery themes; improve widget themes |
| **Official MCP Server (`touched-page/mcp` + `/mcp`)** | Shipped | Build custom workflows, reading-list scripts, and cross-node recommendation prompts (see [AI & MCP Guide](/guide/mcp)) |
| **Shareable Topic Pages (`/t/:topicId`) & 3-State Visibility** | Shipped | Share curated cross-medium playlists (`Public` / `Unlisted` / `Private`) with 2×2 safe mosaics and instant `List | Tier` views |
| **Android Thin-Shell (`v0.1.0-preview.1` APK)** | Active | Expand `ShareUrlExtractor` support for regional reading/music/film apps; polish gesture & tablet ergonomics |
| **Cross-Platform Importers & Ecosystem Tools** | Open | Contribute offline converters from Douban, Steam, Letterboxd, Goodreads, or Bangumi exports into `touched.page/backup/v1` |
| **Optional Cryptographic Identity (`pubkey` / `sig`)** | Open | Explore lightweight optional signing for `touched.page/v1` payloads compatible with relay ecosystems |

Ready to dive in? Head to **[Contributing & Co-Creation](/guide/contributing)** or try the interactive **[Protocol Playground](/guide/protocol#interactive-protocol-playground)** and **[Rule Pack Validator](/guide/extension#interactive-rule-pack-validator)**.
