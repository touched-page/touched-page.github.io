# Contributing & Co-Creation

`touched.page` is built as an **Open-Core** ecosystem: the hosted multi-user service pays the bills and maintains the shared WorkDB, while full application repos (`touched-node`, `catalog-edge`, `extension`, `touched-android`) live under **AGPL-3.0-only + NOTICE** (with polite Section 7(b) attribution preservation) and protocol, SDK, component, registry, and template repos (`mcp`, `touched-frontend`, `extension-store`, `touched-page.github.io`, `.github`) live under **Apache-2.0 + NOTICE** in **[`github.com/touched-page`](https://github.com/touched-page)**.

Whether you have ten minutes or a weekend, here are the **five cleanest ways to co-create**.

---

## The 5 Cleanest Contribution Paths

### 1. Add a Site Rule to `extension-store` (10 Minutes, Zero JS)
Missing your favorite literature archive, regional film database, indie game store, manga tracker, or podcast directory?
- Write a declarative JSON pack following [`touched.page/site-rules/v1`](/guide/extension) (including an optional safe circular `badge: { label, bg, fg, icon? }`).
- Open a 10-line PR adding your pack to `registry.json` in **[`touched-page/extension-store`](https://github.com/touched-page/extension-store)**.
- Automated CI validates schema, badge safety, and ReDoS/host constraints; once merged, every extension user gets 1-click install.

### 2. Publish a `touched.json` Endpoint or Protocol Adapter (30 Minutes)
Already run a Hugo, Astro, Hexo, WordPress, Obsidian Publish, or custom site?
- Emit `/touched.json` matching **[`touched.page/v1`](/guide/protocol)** with `Access-Control-Allow-Origin: *`.
- Build and share an open-source plugin/generator (e.g., `astro-touched-json`, `hugo-touched-feed`, or a Letterboxd/Goodreads CSV -> `touched.page/backup/v1` importer!).

### 3. Hack on `touched-node` & `catalog-edge`
- Repositories: **[`touched-page/touched-node`](https://github.com/touched-page/touched-node)** & **[`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge)** (`AGPL-3.0-only`)
- Great areas: deployment recipes (Unraid, Synology NAS, Coolify, NixOS, Fly.io, Cloudflare Workers), new extractors/keyless search providers in `catalog-edge`, PGlite/PostgreSQL performance, RSS/OPML refinements, and peer-to-peer cross-node discovery UX.

### 4. Design Themes & Custom Frontends (`touched-frontend`)
- Repository: **[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)**
- Build alternative aesthetic templates (editorial zine, brutalist catalog, brutal-minimal reader, poster gallery) powered by the exact same `TOUCHED_API_KEY` read interface, or improve the standalone `<touched-work-card>` Web Component.

### 5. Extend `touched-android` & `extension`
- Android Shell: **[`touched-page/touched-android`](https://github.com/touched-page/touched-android)** — improve `ShareUrlExtractor` cleanup patterns for more apps, refine status-bar/gesture polish, or test new Android versions.
- Browser Extension: **[`touched-page/extension`](https://github.com/touched-page/extension)** — improve multi-title extraction, Firefox/Safari WebExtension support, and keyboard shortcuts.

---

## Open-Core Boundaries (Clear & Predictable)

For the complete 4-layer system diagram, data model, privacy/NSFW invariants, and co-creation roadmap, read **[Architecture & Open-Core](/guide/architecture)**. You can also test packs and feeds right in your browser with the **[Rule Pack Validator](/guide/extension#interactive-rule-pack-validator)** and **[Protocol Playground](/guide/protocol#interactive-protocol-playground)**.

We keep the boundary between open-source and hosted operations explicit so contributors never have to guess:

- **Open-Source Applications (`AGPL-3.0-only` + `NOTICE` Section 7(b))**:
  - `touched-node` (complete single-user Personal Media Library, blog, TierMaker, Poster Studio, `/t/:id` shareable topics, `/mcp` endpoint, PGlite/PG storage, Cloud Bridge, Direct Node Pull)
  - `catalog-edge` (standalone Cloudflare Worker for 15 keyless & CJK providers + 84-source `/v1/extract`)
  - `extension` (optional MV3 capture companion & official `v1.2.0` starter rule pack with declarative badges)
  - `touched-android` (Kotlin WebView thin-shell & `TouchedNative` bridge)
- **Open-Source Protocol, SDKs, Components, Registry & Templates (`Apache-2.0` + `NOTICE`)**:
  - `touched-frontend` & `<touched-work-card>` widget
  - `extension-store` (community rule registry & validator)
  - `mcp` (official Streamable HTTP + `stdio` Model Context Protocol server with 12 safe tools)
  - `touched-page.github.io` & `.github` (this documentation site, protocol specs, and org profile)
- **Hosted Service Only (`https://touched.page`)**:
  - Multi-tenant anti-abuse, OAuth operational credentials, private WorkDB deduplication/moderation ops, and hosted infrastructure.

Every feature that touches **personal ownership, portability, capture, or cross-node reading** stays open and self-hostable.

---

## Core Engineering & Product Guardrails for PRs

Before opening a pull request across any `touched-page` repo, keep these non-negotiable invariants in mind:

1. **Preserve the 2-concept content model**: Only **Reviews (`评价`)** (strictly requiring `1..5` ratings publicly) and **Posts (`随笔`)**—never introduce a third activity stream or micro-composer.
2. **Privacy & NSFW separation**: Never proxy or server-cache NSFW covers (`isNsfw: true` / `contentWarning: "nsfw"`). Never leak private records, archive items, mutes, or unconsented external bindings into public endpoints.
3. **Zero SSRF on cross-node features**: Remote `touched.json` subscriptions and Direct Node Pull run strictly client-side in the browser (or on-device with strict public-IP validation in Android).
4. **Plain copy, zero emoji UI chrome**: Keep interface text crisp, direct, and factual across locales; use monochrome linear SVG icons (`stroke="currentColor"`) instead of system color emojis.
5. **Respect Light & Dark themes equally**: Every UI change must render cleanly in both Dark mode and Light mode (including Light mode under an OS dark preference).

Have an idea, bug report, or new rule pack? Open an issue or PR in the matching repository under **[github.com/touched-page](https://github.com/touched-page)**.
