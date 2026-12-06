---
title: Architecture & Open-Core
description: System overview, data model, transparent open-source licensing boundaries, privacy guarantees, and roadmap for touched.page.
---

# Architecture & Open-Core Boundaries

This page explains how the pieces of the `touched.page` ecosystem fit together, what is open source under `AGPL-3.0-only` and `Apache-2.0` versus hosted, and the core privacy guarantees every component follows.

---

## 1. System Overview

Every app and tool in the ecosystem shares canonical work identifiers (`namespace:externalId`, such as `steam:632470`, `bangumi:400602`, `douban:6082808`) and stable post slugs, so self-hosted servers, browser extensions, mobile clients, custom frontends, and static blogs work together without lock-in.

<ArchitectureDiagram locale="en" />

- **Catalog & Capture Layer**:
  1. **Direct Browser Catalogs**: `/works/search` queries open APIs such as Bangumi, VNDB, iTunes / Apple Music, Google Books, and AniList directly from the browser (plus optional personal TMDB or OMDb keys stored locally).
  2. **Catalog Edge Worker ([`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge))**: A standalone Cloudflare Worker handling cross-origin catalog searches and link-paste metadata extraction across dozens of media sites, returning structured JSON metadata only and stopping cleanly when a site requires login or verification.
  3. **Optional Companion Clients**: [`touched-page/touched-app`](https://github.com/touched-page/touched-app) (5-platform desktop & mobile app for Windows, macOS, Linux, Android, and iOS), [`touched-page/extension`](https://github.com/touched-page/extension) (paired with [`extension-store`](https://github.com/touched-page/extension-store)), and [`touched-page/mcp`](https://github.com/touched-page/mcp) handle offline reading, local game scanning, mobile sharing, login-walled sites, one-click browsing capture, and AI workflows.
  4. **Zero-Outbound Core Server**: The core application server makes no outbound external catalog requests, keeping offline self-hosted nodes fast and self-contained.
- **Personal Node & Live Updates**: [`touched-page/touched-node`](https://github.com/touched-page/touched-node) runs in a single Docker container with a built-in local database (or external PostgreSQL), optionally connects to your own `catalog-edge` Worker, and optionally bridges to a free `touched.page` account at `/cloud`. On the hosted site, your own space silently refreshes when new items arrive from your extension, phone, or MCP client without disrupting active edits.
- **Open Protocol & Portability**: Public spaces serve CORS-enabled `touched.json` (`touched.page/v1`) and standard RSS. Owners can export `following.opml`, `following.json`, and full `touched.page/backup/v1` archives anytime. Libraries stay simple mutable state snapshots (so re-ranking and privacy flips happen instantly without requiring private-key management) while reserving optional fields for future cryptographic signing.
- **Clients & Embeds**: Browsers fetch followed external `touched.json` feeds directly over HTTPS without server proxying; [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) deploys custom Vercel sites with zero database maintenance; [`touched-page/mcp`](https://github.com/touched-page/mcp) connects AI assistants over remote `/mcp` or local CLI.

---

## 2. Data Model, Personal Customizations & Shared Catalog

Every user-work relationship has a **single source of truth**:

| Layer | Cardinality | How It Works |
| --- | --- | --- |
| **System List** | Pick one (7 lists) | `Collect` (unrated bookmark), 5 subjective tiers (`5`–`1`), and `Archive` (always private and excluded from public pages, feeds, and `touched.json`) |
| **Custom Topics** | Multi-select (up to 50) | Shareable `/t/:topicId` lists with Public, Unlisted, or Private visibility, optional per-topic ratings, and notes—independent from your global rating and personal tags |
| **Personal `#tags`** | Multi-select (up to 50/work) | Private per-user labels; public work pages display up to 5 common community `#tags` only when enough eligible members independently use the same tag |
| **Free-Form Status** | Plain text (up to 120 chars) | Progress in your own words instead of rigid fixed status enums |

**Strictly Two Content Types**:
- **Reviews**: One living record per person per work. Public feeds require a `1`–`5` rating and public visibility; unrated bookmarks stay privately in your library even if they include draft notes.
- **Posts**: Titled Markdown essays linked to any number of works, with comments open by default and embedded `<touched-work-card>` elements that stay automatically synced with your latest rating and custom cover.

### Personal Customizations vs. Shared Public Entries
- **Personal overrides**: Owners can customize display title, category, creator, release year, cover, backdrop, and mature-content settings for items in their own library. Those edits appear on your personal space and topic pages without altering shared public work pages.
- **Community-guided catalog updates**: Eligible community members can improve shared covers, titles, categories, mature-content flags, and multi-source merges through majority consensus, with reversible revision history so mistakes can always be undone. Read **[How the Community Curates the Catalog](https://touched.page/docs/community-workdb)** for the plain-language guide.
- **Clean removal & splitting**: Removing an unlinked personal entry cleans it up automatically once unused, while works linked to verified catalog sources stay reachable at their existing URLs and revive cleanly if added again. Splitting a linked source restores that source's own original metadata cleanly.

---

## 3. Transparent Open-Core Boundaries

Everything needed for personal ownership, self-hosting, capture, and portability is open source under clear layered licenses:

| Component | License | What Lives Here | Why |
| --- | --- | --- | --- |
| **`touched-node`** | **AGPL-3.0-only + NOTICE** | Full single-user Personal Media Library, blog, 5-tier ranking, poster export, built-in local DB or PostgreSQL, Cloud Sync, direct peer reading, built-in `/mcp`, full backup/restore | Guarantees lifetime personal ownership and offline independence |
| **`catalog-edge`** | **AGPL-3.0-only + NOTICE** | Standalone Cloudflare Worker for link-paste metadata extraction and public catalog search | Keeps core servers clean with zero outbound catalog requests while remaining open and auditable |
| **`extension`** | **AGPL-3.0-only + NOTICE** | Optional Chrome / Edge extension, bundled starter rules, and plain-JSON rule engine | Lets anyone inspect capture logic and add new sites |
| **`touched-app`** | **AGPL-3.0-only + NOTICE** | Unified 5-platform app (`touched`) for Windows, macOS, Linux, Android, and iOS—offline library reader, local Steam/GOG/Epic game scan & launch, Android share-to-add, local poster PNG export, in-app updates, and node switcher | Keeps desktop and mobile clients open, inspectable, and compatible with self-hosted nodes |
| **`touched-frontend`** | **Apache-2.0 + NOTICE** | Zero-DB Vercel blog & library template + standalone `<touched-work-card>` widget | Lets you run your own domain and design freely |
| **`extension-store`** | **Apache-2.0 + NOTICE** | Community JSON site-rule directory and automated validator | Anyone can add new media sites via a short pull request |
| **`mcp`** | **Apache-2.0 + NOTICE** | Official MCP server (remote `/mcp` + local CLI) with 12 tools and private-only post drafting | Connects AI assistants to your real taste without platform lock-in |
| **`touched.json v1` & Docs** | **Apache-2.0 + NOTICE** | Public JSON format, OPML 2.0, backup schema, website, and browser tools (`touched-page.github.io`, `.github`) | Lets static blogs, Workers, and custom backends join freely |
| **Hosted `touched.page`** | **Hosted Multi-Tenant Service** | Multi-user pseudonymous onboarding, anti-abuse protection, shared catalog operations, cross-user taste discovery | Sustains shared multi-user discovery without locking anyone in |

Any member on hosted `touched.page` can export a full backup (`GET /api/me/export.json`), download OPML subscriptions (`GET /api/me/following.opml`), and move to `touched-node` in minutes.

---

## 4. Core Privacy & Safety Guarantees

1. **Credentials-only logins**: External sign-ins (GitHub, Linux.DO), email, and invite codes are strictly for authentication and spam prevention—external usernames, avatars, and profile links are never auto-copied, and public links default to hidden.
2. **Mature content separation**: Covers for mature works are never proxied or cached on the server and never appear in social link previews (`og:image`). Logged-out home and search pages hide mature entries; signed-in members choose Hide, Blur (default), or Show. Public `touched.json` marks mature items with `"contentWarning": "nsfw"` so external readers respect user preferences.
3. **Browser-direct external subscriptions**: External `touched.json` subscriptions and direct self-hosted node reading happen inside the viewer's browser—the server never fetches user-supplied remote URLs on your behalf.
4. **Calm social defaults**: Reviews disable comments to stop score-policing; same-day rating batches collapse cleanly; mute lists stay private forever and move only inside authenticated backups.
5. **Verified public source links & private AI drafts**: Your personal library accepts any `https://` link privately, while public pages and cross-user aggregation display verified catalog sources only. Posts drafted via MCP always save privately first.

---

## 5. Roadmap & Ways to Help

| Area | Status | Ideas for Contributors |
| --- | --- | --- |
| **`touched-node` & `catalog-edge`** | Live | Deployment recipes (NAS, Coolify, NixOS, Fly.io) or new catalog extractors in [`catalog-edge`](https://github.com/touched-page/catalog-edge) |
| **Extension rules & starter pack** | Live | Submit new site rules to [`extension-store`](https://github.com/touched-page/extension-store) using our [Rule Validator](/guide/extension#interactive-rule-pack-validator) |
| **Open format `touched.json v1`** | Live | Static-site plugins (Astro, Hugo) or server adapters in Go, Rust, or Python—test in the [Protocol Playground](/guide/protocol#interactive-protocol-playground) |
| **`touched-frontend` & `<touched-work-card>`** | Live | Alternative visual themes or widget improvements |
| **Official MCP server** | Live | Reading-list workflows, taste-comparison prompts, and integrations ([MCP Guide](/guide/mcp)) |
| **Cross-platform app (`touched`)** | Live | Windows, macOS, Linux, Android, and iOS polish, additional local game launchers, and share-text cleanup rules ([App Guide](/guide/app)) |
| **Migration scripts** | Open | Offline converters from Douban, Steam, Letterboxd, Goodreads, or Bangumi exports into `touched.page/backup/v1` |

Ready to help out? Read **[Contributing & Co-Creation](/guide/contributing)**, report issues or ideas in **[`touched-page/feedback`](https://github.com/touched-page/feedback/issues)**, or try the **[Protocol Playground](/guide/protocol#interactive-protocol-playground)** and **[Rule Validator](/guide/extension#interactive-rule-pack-validator)**.
