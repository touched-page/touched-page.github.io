# Personal Media Library, Catalog Search & TierMaker

Every user space (`/@handle`) is organized into three calm tabs: **`Me` (`我`)**, **`Posts` (`随笔`)**, and **`Library` (`库`)** (visitors see gender-neutral **`Them` (`TA`)** in place of `Me`). Desktop delivers a Playnite + Emby media workbench; mobile renders a native-feel borderless reading shell.

---

## 1. The Four-Layer Organization Model

Instead of forcing books, games, films, and records into rigid `watching / dropped` buckets, `touched.page` separates organization into four orthogonal layers:

| Layer | Cardinality | Purpose |
| --- | --- | --- |
| **7 System Lists** | Mutually exclusive (pick 1) | `Collect` (`ready`), **5 Subjective Tiers** (`5`–`1`), and `Archive` (`archive`, strictly private and hidden from all public routes, feeds, and exports) |
| **Custom Theme Lists (Topics)** | Multi-select (up to 50) | Curated shareable `/t/:topicId` lists with 3-state visibility (`public` / `unlisted` / `private`), per-theme `contextNote`, and isolated `1`–`5` `topicScore` |
| **Tags / POV** | Multi-select (up to 50/work) | Lightweight cross-medium labels (`#CRPG`, `#roguelike`, `#time-loop`, `#jazz-hop`) |
| **Free-Form Status** | Plain string (`<= 120` chars) | Honest progress in your own words: *"All endings cleared"*, *"Season 1 finished"*, *"Heavy rotation"* |

### Subjective 5-Tier Scale (Customizable in `/settings`)

- **English / Japanese / Korean**: `S` (5) · `A` (4) · `B` (3) · `C` (2) · `D` (1)
- **Simplified Chinese**: `夯` (5) · `顶级` (4) · `人上人` (3) · `NPC` (2) · `拉完了` (1)
- **Traditional Chinese**: `夯` (5) · `頂級` (4) · `人上人` (3) · `NPC` (2) · `拉完了` (1)

Rename all five labels globally in `/settings`, or set custom labels per Theme List.

---

## 2. In-App Federated Catalog Search (`/works/search` & `+ Add Work`)

You do not need a browser extension just to start building your library. Open **`+ Add Work`** from your Library toolbar or visit **`/works/search`** to search both your local catalog and official public media APIs in one place:

- **Zero-config official sources**: **Bangumi** (anime, books, games, music), **Steam** (PC games), **VNDB** (visual novels), **iTunes / Apple Music** (albums), and **Google Books** (books), plus optional **TMDB** (`TMDB_API_TOKEN`) and **IGDB** (`IGDB_CLIENT_ID` + `IGDB_CLIENT_SECRET`) when configured.
- **Explicit search trigger**: Typing filters local WorkDB instantly with zero outbound keystroke spam; clicking **Web catalog** (or pressing Enter) queries the targeted providers for your selected media filter (`All`, `Games`, `Film & TV`, `Books`, `Audio`).
- **4-layer resilience & 2-step cover fallback**: Protected by per-provider token buckets, a 60s circuit breaker on 429/5xx, Singleflight request coalescing, a 24h LRU cache, and an automatic `coverUrl -> coverFallbackUrl -> theme-aware editorial SVG` fallback chain (strictly honoring `data-no-proxy="1"` for NSFW).
- **1-click lazy materialization**: Clicking **`+ Add`** writes only the work you actually choose into WorkDB, respects your **`Default Work Visibility`** (`/settings`), persists the verified working cover URL, and emits a live space update.

---

## 3. Reviews (`评价`) vs. Posts (`随笔`) & Dual-Tab Work Detail

Across the entire product there are strictly **2** content concepts:

1. **Reviews (`1 user × 1 work = 1 living record`)**:
   - Stored directly in `user_work_states` (`rating`, `systemList`, `statusText`, `summaryNote`, `visibility`).
   - Supports `2,000` visual-width units (`1,000` CJK / `2,000` ASCII). Put a concise headline on line 1 (`< 100` CJK chars) and the stage renders it as a serif pull-quote with clean expand/collapse below.
   - Non-commentable (`403`), paired with a restrained monochrome heart (hiding `0`).
2. **Posts (`随笔`)**:
   - Titled long-form Markdown essays (`<= 50,000` chars) written in `/@handle/blog/new`, linked to `0–N` cross-medium works, with automatic TOC, open comments by default, and outbound RSS (`/@handle/rss.xml?scope=all|posts|reviews`).

On **`/works/:id`**, the Emby Hero stays pinned at the top while **`Reviews (N) | Posts (M)`** switch in place below—sharing zero-flash AJAX sorting (**For You** | **Latest** | **Top**), 5-tier filters, and a **2-column Card Grid ⇄ List** toggle.

---

## 4. Desktop Workbench, Real-Time Sync & Native Mobile Shell

### Desktop (`> 768px`)
- **Playnite Tree + Emby Stage**: Two-button sidebar header (`Rank` + `+`), three underline tabs (**By Rating · By Theme · By Time**), compact glass Filter Popover (single-select topic scope + inline **Manage** trigger, tiers, media, tags), and Archive tucked at the footer.
- **Official Circular Badges & Clean Privacy Cues**: Major platforms render official Simple Icons vectors (Steam, Bangumi, Douban, Bilibili, Spotify, IMDb, Letterboxd) alongside crisp geometric monograms (`VN`, `ES`, `DL`); private items show a single monochrome lock icon with zero extra text.
- **Owner-Only WebSocket Live Sync (`/api/me/ws`)**: When viewing your own `/@handle`, captures from the browser extension, mobile app, or MCP server silently refresh `<main>` in place—preserving scroll and active selection while automatically deferring whenever you are typing, holding an open dialog, or moving posters in TierMaker.
- **Visitor Mode**: Switch between **All**, **Shared Taste**, and **Unseen Gems** inside the glass Filter Popover and collect works via in-place AJAX.

### Mobile (`<= 768px`)
- **Soft-Nav App Shell**: Floating liquid-glass bottom dock (`Discover` / `Me · Posts · Library`) with 0ms active feedback, pointerdown prefetch, and route-matched skeletons—plus smart auto-hide toolbars that disappear while scrolling down and reappear on upward scroll.
- **Borderless Hairline List**: Symmetric 1-row `36px` toolbar (search + unified glass filter + `+` + `⋯`), untruncated titles on line 1, `[Tier] Status · Date` on line 2, pure monochrome lock icon on private works, and zero traditional web footer.
- **Mobile `/settings` (iOS Drill-Down Scheme A)**: Clean Overview with Account Summary + 4 monochrome-icon grouped inset cards (**Profile & Tiers**, **Extension & Keys**, **Data & Protocol**, **App & Account**) that drill into dedicated sub-pages with a sticky `‹ Settings` bar.

---

## 5. Shareable Topic Pages (`/t/:topicId`) & TierMaker Board

- **Shareable Topics (`/t/:topicId`)**: Every custom topic gets a playlist-style page with a `128×128px` 2×2 mosaic built strictly from non-NSFW, non-private covers, `80×120px` numbered tracklist rows, zero-reload **`List | Tier`** switching (`?view=list|tier`), and **`Public` / `Unlisted` (`noindex`) / `Private` (`404`)** visibility.
- **TierMaker Board (`/@handle?tab=library&view=tiermaker`)**: Desktop-only 5-tier poster board supporting both **Full Library** and per-topic ranking (`topicScore 5..1` isolated from global tiers), height-based poster zoom, Markdown copy, and **Poster Studio (`/@handle/poster`)** high-DPI PNG export with safe NSFW cover protection.
