---
title: Architecture & Open-Core
description: System topology, 4-layer data model, transparent Open-Core boundaries, privacy/NSFW invariants, and the co-creation roadmap for touched.page.
---

# Architecture & Open-Core Boundaries

This page documents how the `touched.page` ecosystem fits together, how our layered open-source licensing (`AGPL-3.0` for full applications, `Apache-2.0` for protocols, SDKs, components, registries, and templates) compares to the hosted service, and the non-negotiable engineering invariants that protect user privacy and data ownership.

---

## 1. System Topology

Every layer speaks the same canonical work source keys (`namespace:externalId`, such as `steam:632470`, `bangumi:400602`, `douban:6082808`) and stable essay `slug` identifiers, so self-hosted nodes, browser extensions, Android shells, custom frontends, and static blogs interoperate without vendor lock-in.

<ArchitectureDiagram locale="en" />

- **4-Channel Capture & Zero-Outbound Catalog Layer**:
  1. **Browser-Direct Open CORS APIs**: `/works/search` queries **Bangumi**, **VNDB**, **iTunes / Apple Music**, **Google Books**, and **AniList** (plus local BYOK **TMDB** / **OMDb** keys kept strictly in your browser) directly from the client.
  2. **Edge Catalog Worker (`https://catalog.touched.page`, standalone AGPL-3.0 [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge))**: Handles non-CORS/keyed search (`Steam`, site `TMDB`/`IGDB`, fallback), **15 keyless & CJK federated providers** (`/v1/keyless/search`: **RanobeDB**, **Syosetsu**, **Open Library**, **MangaUpdates**, **AniList**, **IMDb**, **MAL/Jikan**, **GOG**, **Apple Podcasts**, **MusicBrainz**, plus **WeRead**, **Qidian**, **Naver Series**, **Novelpia**, **BookWalker**), and **3-tier SSRF-hardened URL extraction** (`GET`/`POST /v1/extract`) across **84 verified authoritative sources** (full NeoDB parity, CN/JP/KR books & light novels, Galgame, Podcast RSS XML, schema.org/OG) with honest `challenge_blocked` wall detection and 10-minute HMAC-SHA256 `catalogSig` signatures.
  3. **Optional User-Directed Companions**: [`touched-page/extension`](https://github.com/touched-page/extension) (MV3 + [`extension-store`](https://github.com/touched-page/extension-store)), [`touched-page/touched-android`](https://github.com/touched-page/touched-android) (`ACTION_SEND` + `window.TouchedNative`), and [`touched-page/mcp`](https://github.com/touched-page/mcp) capture Cloudflare/login-walled sites and 1-click browsing discoveries via scoped `tp_live_...` Bearer tokens.
  4. **Zero-Outbound Core Server**: The core server makes **0 outbound external catalog HTTP requests**—serving only pure SQL `POST /api/catalog/overlay` (`/works/catalog-overlay`) and HMAC-verified `POST /api/catalog/materialize` (`/works/catalog-materialize`), while removed legacy server-proxy search routes return `410`. Offline `touched-node` instances without `CATALOG_EDGE_URL` gracefully skip edge providers while browser-direct + BYOK search continues working.
- **Node & Live Sync Layer**: [`touched-page/touched-node`](https://github.com/touched-page/touched-node) runs standalone in one container on embedded **PGlite** (or external PostgreSQL), pairs cleanly with standalone [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) via `CATALOG_EDGE_URL`, and optionally links a free cloud account at `/cloud` for bidirectional sync and WorkDB enrichment. On hosted `touched.page`, an owner-only authenticated WebSocket (`/api/me/ws`) silently refreshes `<main>` when new captures arrive from extension, mobile, or MCP—preserving scroll and deferring while inputs, dialogs, or TierMaker edits are active.
- **Open Protocol Layer (State Snapshot, Not Event Sourcing)**: Public spaces emit CORS-enabled `touched.json` (`touched.page/v1`) and RSS; authenticated owners export `following.opml`, `following.json`, and full idempotent `touched.page/backup/v1` archives anytime. We intentionally keep a mutable **State Snapshot** model (preserving instant re-ranking, privacy flips, and withdrawal rights without user key management) while reserving optional `pubkey` / `relays` / `sig` fields.
- **Consumption & Native-Shell Layer**: Browsers pull opted-in peer nodes directly over CORS (zero server SSRF) with freshness-first deduplication; SSR pages ship content-hashed immutable assets (`/assets/app.<hash>.{css,js}` with `Cache-Control: public, max-age=31536000, immutable`, trimming HTML payloads by ~94–97%); desktop showcases Gallery Pill Tier Walls (`96px` translucent pill lane, `88×132px` read-only posters, `#tp-tier-hover-card`) and live-hydrated inline `<touched-work-card>` essays; mobile delivers a 0ms Soft-Nav shell, `/share` URL auto-extraction, and iOS-style drill-down `/settings`; [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) deploys zero-DB Vercel sites; [`touched-page/mcp`](https://github.com/touched-page/mcp) exposes 12 safe tools over stateless remote `/mcp` and local `stdio`.

---

## 2. The 4-Layer Data Model, Personal Overlays & WorkDB Governance

Rather than duplicating state across parallel activity feeds, every user-work relationship has a **single source of truth**:

| Layer | Cardinality | Key Fields & Rules |
| --- | --- | --- |
| **System List** | Mutually exclusive (7 lists) | `ready` (`Collect`), subjective 5-tier scale (`5`–`1`), and `archive` (strictly private, omitted from all public routes, feeds, and `touched.json`) |
| **Custom Theme Lists** | Multi-select (`<= 50`) | Curated shareable `/t/:topicId` lists with 3-state visibility (`public` / `unlisted` / `private`), isolated per-theme `topicScore` (`1`–`5`), and `contextNote`—never alters your global rating and never auto-copies into `#tags` |
| **Personal `#tags`** | Multi-select (`<= 50` / work) | Strictly personal per-user work metadata (`#CRPG`, `#roguelike`, `#dialogue`); `/works/:id` surfaces up to 5 community consensus `#tag` pills only when `>= 3` eligible public taggers agree by majority |
| **Free-Form Status** | Plain text (`<= 120` chars) | Honest progress in your own words; never mapped to hardcoded `watching/dropped` enums |

**Strictly Two Content Concepts**:
- **Reviews (`评价`)**: Stored directly on each `(user, work)` record (`rating`, `summaryNote`, `statusText`, `visibility`, `updatedAt`). All public read paths (`/works/:id`, Discover `/`, `/@handle`, `/touched.json`, `/rss.xml`) strictly require a **`1..5` rating** (`rating BETWEEN 1 AND 5`, `visibility = 'public'`, `system_list NOT IN ('ready', 'archive')`). Unrated/`ready` works stay quietly in the owner's Library even if they contain draft `summaryNote` text.
- **Posts (`随笔`)**: Titled Markdown essays linked to `0–N` cross-medium works by canonical work ID and source keys, keeping comments open by default and live-hydrating embedded `<touched-work-card>` blocks from your current tier, status, and personal cover overlay.

### Personal Metadata Overlays vs. Global WorkDB Consensus
- **Personal Overlays (`/@:handle/works/:id/edit?tab=media`)**: Must-own-to-edit Tab 3 overrides (`customTitle`, `customCategory`, `customSubtype`, `customCreator`, `customReleaseYear`, `customCoverUrl`, `customBackdropUrl`, `customNsfw`, plus multi-source cover picker) apply only on your personal space (`/@handle`, Library, `/t/:id`), keeping public `/works/:id` and Discover `/` on the canonical global layer.
- **Two-Tier Write-Time Consensus & Reversible `work_revisions`**: Eligible accounts (`>= 3` non-archived works) govern shared mutations in `< 2ms` with zero external calls: **Simple Majority (`> 50%`, min `3`, `< 40%` fallback hysteresis)** updates community `is_nsfw` (adult namespaces `erogamescape`, `fanza`, `getchu`, `dlsite` remain permanently locked `true`), while **Supermajority (`>= 2/3`, min `3`)** governs cross-source verified merges, unverified metadata self-healing, and shared `titles_i18n` aliases.
- **Auto-GC vs. Dormant Certified Works & Split Snapshots**: Removing a work from your library auto-GCs unverified personal orphans once zero references remain, while works holding any Verified `source_refs` or inbound merge pointers stay preserved as dormant certified records (hidden from local search, resolving on direct URLs, reviving under the same ID on re-add). Splitting a source restores its own extracted `rawMetadata` snapshot without carrying over sibling source edits.

---

## 3. Transparent Open-Core Boundaries

We draw a hard, predictable boundary so self-hosters and contributors know nothing essential to personal ownership is held back:

| Component | License / Scope | What Lives Here | Why |
| --- | --- | --- | --- |
| **`touched-node`** | **AGPL-3.0-only + NOTICE** | Full single-user Personal Media Library, blog, TierMaker, Poster Studio, embedded PGlite / PostgreSQL storage, Cloud Bridge, Direct Node Pull, built-in `/mcp`, full backup/restore | Guarantees lifetime personal ownership, zero-outbound core servers, and offline sovereignty with Section 7(b) attribution |
| **`catalog-edge`** | **AGPL-3.0-only + NOTICE** | Standalone Cloudflare Worker (1-click deploy) for 84-site `/v1/extract`, 15 keyless & CJK search providers, and 10-minute HMAC `catalogSig` signing | Keeps core servers at zero external catalog egress while staying open and auditable |
| **`extension`** | **AGPL-3.0-only + NOTICE** | Optional MV3 browser extension, 12-site starter rule pack (`v1.2.0` with declarative safe `badge` spec), declarative `site-rules/v1` engine | Anyone can inspect capture logic and extend site coverage |
| **`touched-android`** | **AGPL-3.0-only + NOTICE** | Android WebView thin-shell, `ACTION_SEND` extractor, SSRF-guarded `window.TouchedNative` bridge, server switcher | Transparent mobile permissions (`INTERNET` only) and first-class self-hosted node support |
| **`touched-frontend`** | **Apache-2.0 + NOTICE** | Zero-DB Vercel blog & library template + standalone `<touched-work-card>` Web Component | Separates personal presentation and domain from storage with permissive template reuse |
| **`extension-store`** | **Apache-2.0 + NOTICE** | Community declarative rule registry (`registry.json`) & automated ReDoS/badge/schema validator | Anyone can add new media sites via 10-line JSON PRs |
| **`mcp`** | **Apache-2.0 + NOTICE** | Official MCP server (`Streamable HTTP /mcp` + local `stdio` CLI) with 12 read/write tools, private-only `draft_post`, and SSRF-hardened `read_public_node` | Lets AI assistants read your real taste and draft essays without vendor lock-in |
| **`touched.json v1` & Docs** | **Apache-2.0 + NOTICE** | Public JSON schema, NIP-36 NSFW convention, OPML 2.0, backup format, interactive validators (`touched-page.github.io`, `.github`) | Enables static blogs, Cloudflare Workers, and third-party backends to join the network freely |
| **Hosted `touched.page`** | **Hosted Multi-Tenant Service** | Multi-user OAuth pseudonym onboarding, anti-abuse & trust gating, global WorkDB dedup operations, cross-user white-box taste-overlap feed | Sustains shared multi-user discovery infrastructure without locking anyone in |

Every user on hosted `touched.page` can export their complete archive (`GET /api/me/export.json`), subscriptions (`GET /api/me/following.opml`), and migrate to `touched-node` in minutes.

---

## 4. Hard Engineering Invariants (Privacy, Security & NSFW)

1. **Credentials-Only External OAuth, Invite Codes & Account Sovereignty**: GitHub / Linux.DO OAuth, email, and anonymous `invite_codes` exist strictly for authentication and anti-abuse. External usernames, avatars, and profile links are never auto-copied onto a user's `touched.page` identity; public external badges and blog links default to `false` (explicit opt-in only). OAuth unbinding enforces confirmation + HTTP `409` lockout protection on the last login method; `@handle` changes live in an explicit confirmation modal with a 7-day cooldown; `defaultWorkVisibility` lets every user set `public` or `private` default visibility for new additions.
2. **NSFW Text/Media Separation (Option A + NIP-36)**:
   - Covers and backdrops of NSFW works (`isNsfw: true`) **never route through `/api/proxy/image`**, **never cache on server disk**, and **never appear in `og:image` / `twitter:image`** (including across catalog search fallback covers).
   - Logged-out Home `/` and search strictly exclude NSFW items; signed-in members pick `hide`, `blur` (default), or `show`.
   - Public `touched.json` emits `"contentWarning": "nsfw"` (omitted on safe items) so browser readers respect the viewer's preference across nodes.
3. **Zero SSRF on Cross-Node Reading**: Remote `touched.json` subscriptions and opt-in Direct Node Pull execute exclusively inside the viewer's browser (`mode: "cors"`, `credentials: "omit"`, strict DOM text sanitization)—the server never fetches untrusted remote URLs on a user's behalf.
4. **Non-Adversarial Interaction Defaults**: Reviews are non-commentable (`403`) to prevent score-policing; same-day rating-only batches collapse cleanly; mute lists (`user_mutes`) are permanently private and travel only inside authenticated backups.
5. **84 Verified Authoritative Sources, Official Badges & Safe `draft_post`**: Personal libraries allow saving and exporting any `https://` URL privately, while public pages (`/works/:id`, visitor `/@handle`, `touched.json`, `<touched-work-card>`) and cross-user WorkDB aggregation emit/merge only the **84 verified authoritative sources** rendered with official Simple Icons vectors & geometric monograms (`VN`, `ES`, `DL`) driven by the `site-rules/v1` declarative `badge` spec. AI writes via MCP `draft_post` always save with `visibility: "private"`.

---

## 5. Co-Creation Roadmap

| Area | Status | Concrete Opportunities for Contributors |
| --- | --- | --- |
| **Single-container `touched-node` & `catalog-edge`** | Shipped | Add NAS / Coolify / NixOS / Fly.io deployment templates or new extractors & keyless catalog providers in [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) |
| **Declarative `site-rules/v1` & 12-site Starter Pack** | Shipped | Submit new media site packs to [`extension-store`](https://github.com/touched-page/extension-store) (test live in our [Rule Pack Validator](/guide/extension#interactive-rule-pack-validator)) |
| **Open Protocol `touched.json v1` + Backup/OPML** | Shipped | Build static-site plugins (`astro-touched-json`, `hugo-touched-feed`) or non-JS server adapters in Go / Rust / Python (test live in our [Protocol Playground](/guide/protocol#interactive-protocol-playground)) |
| **Zero-DB `touched-frontend` & `<touched-work-card>`** | Shipped | Create alternative editorial, minimalist, or gallery themes; improve widget themes |
| **Official MCP Server (`touched-page/mcp` + `/mcp`)** | Shipped | Build custom workflows, reading-list scripts, and cross-node recommendation prompts (see [AI & MCP Guide](/guide/mcp)) |
| **Shareable Topic Pages (`/t/:topicId`) & 3-State Visibility** | Shipped | Share curated cross-medium playlists (`Public` / `Unlisted` / `Private`) with 2×2 safe mosaics and instant `List | Tier` views |
| **Android Thin-Shell (`v0.1.0-preview.1` APK)** | Active | Expand `ShareUrlExtractor` support for regional reading/music/film apps; polish gesture & tablet ergonomics |
| **Cross-Platform Importers & Ecosystem Tools** | Open | Contribute offline converters from Douban, Steam, Letterboxd, Goodreads, or Bangumi exports into `touched.page/backup/v1` |
| **Optional Cryptographic Identity (`pubkey` / `sig`)** | Open | Explore lightweight optional signing for `touched.page/v1` payloads compatible with relay ecosystems |

Ready to dive in? Head to **[Contributing & Co-Creation](/guide/contributing)** or try the interactive **[Protocol Playground](/guide/protocol#interactive-protocol-playground)** and **[Rule Pack Validator](/guide/extension#interactive-rule-pack-validator)**.
