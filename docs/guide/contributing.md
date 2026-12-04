# Contributing & Co-Creation

`touched.page` is built as an **Open-Core** ecosystem: applications (`touched-node`, `catalog-edge`, `extension`, `touched-android`) are licensed under **AGPL-3.0-only** with attribution terms in `NOTICE`, and protocol docs, templates, the rule directory, and the MCP server (`mcp`, `touched-frontend`, `extension-store`, `touched-page.github.io`, `.github`) are licensed under **Apache-2.0** under **[`github.com/touched-page`](https://github.com/touched-page)**.

Whether you have ten minutes or a weekend, here are the **five easiest ways to contribute**.

---

## Five Ways to Contribute

### 1. Add a Site Rule to `extension-store` (10 Minutes, Plain JSON)
Missing your favorite book archive, film database, indie game store, manga tracker, or podcast site?
- Write a plain JSON rule pack following [`touched.page/site-rules/v1`](/guide/extension).
- Open a short PR adding your pack to `registry.json` in **[`touched-page/extension-store`](https://github.com/touched-page/extension-store)**.
- Automated CI checks schema and safety rules; once merged, every extension user gets one-click install.

### 2. Publish a `touched.json` Feed or Migration Script (30 Minutes)
Already run a Hugo, Astro, Hexo, WordPress, or custom site?
- Serve `/touched.json` following **[`touched.page/v1`](/guide/protocol)** with `Access-Control-Allow-Origin: *`.
- Share a plugin or offline converter (such as `astro-touched-json`, `hugo-touched-feed`, or a Letterboxd/Goodreads/Douban CSV importer for `touched.page/backup/v1`).

### 3. Improve `touched-node` & `catalog-edge`
- Repositories: **[`touched-page/touched-node`](https://github.com/touched-page/touched-node)** & **[`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge)** (`AGPL-3.0-only`)
- Helpful areas: deployment recipes (Unraid, Synology NAS, Coolify, NixOS, Fly.io), new catalog extractors or search sources in `catalog-edge`, database performance, and RSS/OPML refinements.

### 4. Build Custom Themes (`touched-frontend`)
- Repository: **[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)**
- Create alternative blog and library themes on top of the same `TOUCHED_API_KEY` data source, or refine the standalone `<touched-work-card>` widget.

### 5. Extend `touched-android` & `extension`
- Android App: **[`touched-page/touched-android`](https://github.com/touched-page/touched-android)** — add share-text cleanup rules for more apps or polish tablet ergonomics.
- Browser Extension: **[`touched-page/extension`](https://github.com/touched-page/extension)** — improve multilingual title detection, Firefox/Safari support, and shortcuts.

---

## Clear Open-Core Boundaries

For the full system overview and roadmap, see **[Architecture & Open-Core](/guide/architecture)**. You can also test rule packs and feeds right in your browser with the **[Rule Validator](/guide/extension#interactive-rule-pack-validator)** and **[Protocol Playground](/guide/protocol#interactive-protocol-playground)**.

- **Open-Source Applications (`AGPL-3.0-only` + `NOTICE`)**: `touched-node`, `catalog-edge`, `extension`, `touched-android`.
- **Open-Source Protocol, Templates, Rule Directory & MCP (`Apache-2.0` + `NOTICE`)**: `touched-frontend`, `extension-store`, `mcp`, `touched-page.github.io`, `.github`.
- **Hosted Service Only (`https://touched.page`)**: Multi-user anti-abuse protection, external login credentials, and hosted operations.

Everything related to personal ownership, portability, capture, and cross-node reading stays open and self-hostable.

---

## PR Guidelines

Before opening a pull request in any `touched-page` repository, keep these five principles in mind:

1. **Keep content simple**: Stick to **Reviews** (rated `1`–`5` publicly) and **Posts** (titled essays) without introducing overlapping activity feeds.
2. **Protect privacy and mature media**: Never proxy or cache mature work covers on the server, and never expose private records, archive items, mutes, or hidden external links on public endpoints.
3. **Keep external node reads on the client**: External `touched.json` subscriptions run directly in the browser (and Android on-device fetches block local/private network addresses).
4. **Plain copy and monochrome icons**: Keep interface text factual and concise across languages; use simple monochrome SVG icons rather than color emojis.
5. **Check Light and Dark themes**: Verify UI changes cleanly in both themes.

Have an idea, bug report, or new rule pack? Open an issue or PR in the matching repository under **[github.com/touched-page](https://github.com/touched-page)**.
