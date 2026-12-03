# Personal Media Library, Catalog Search & TierMaker

Every user space (`/@handle`) is organized into three calm tabs: **`Me` (`我`)**, **`Posts` (`随笔`)**, and **`Library` (`库`)** (visitors see gender-neutral **`Them` (`TA`)** in place of `Me`). Desktop delivers a Playnite + Emby media workbench; mobile renders a native-feel borderless reading shell.

---

## 1. The Four-Layer Organization Model

Instead of forcing books, games, films, and records into rigid `watching / dropped` buckets, `touched.page` separates organization into four orthogonal layers:

| Layer | Cardinality | Purpose |
| --- | --- | --- |
| **7 System Lists** | Mutually exclusive (pick 1) | `Collect` (`ready`), **5 Subjective Tiers** (`5`–`1`), and `Archive` (`archive`, strictly private and hidden from all public routes, feeds, and exports) |
| **Custom Theme Lists (Topics)** | Multi-select (up to 50) | Curated shareable `/t/:topicId` lists with 3-state visibility (`public` / `unlisted` / `private`), per-theme `contextNote`, and isolated `1`–`5` `topicScore` (decoupled from `#tags`) |
| **Personal `#tags`** | Multi-select (up to 50/work) | Strictly personal per-user work metadata (`#CRPG`, `#roguelike`, `#time-loop`); `/works/:id` shows up to 5 community consensus `#tag` pills only when `>= 3` eligible public taggers agree |
| **Free-Form Status** | Plain string (`<= 120` chars) | Honest progress in your own words: *"All endings cleared"*, *"Season 1 finished"*, *"Heavy rotation"* |

### Subjective 5-Tier Scale (Customizable in `/settings`)

- **English / Japanese / Korean**: `S` (5) · `A` (4) · `B` (3) · `C` (2) · `D` (1)
- **Simplified Chinese**: `夯` (5) · `顶级` (4) · `人上人` (3) · `NPC` (2) · `拉完了` (1)
- **Traditional Chinese**: `夯` (5) · `頂級` (4) · `人上人` (3) · `NPC` (2) · `拉完了` (1)

Rename all five labels globally in `/settings`, or set custom labels per Theme List.

---

## 2. Zero-Extension Capture & Federated Search (`/works/search`)

You do not need a browser extension to build your library. Open **`+`** from your Library toolbar or visit **`/works/search`** (`Library  Search  New`) to paste any work URL or search local and external catalogs together:

- **URL-Paste Capture (`https://catalog.touched.page/v1/extract`)**: Paste a URL from **84 verified authoritative sources** (full NeoDB parity plus CN/JP/KR books, web novels & light novels like Qidian, Fanqie, WeRead, JJWXC, Readmoo, RanobeDB, BookWalker, Novelpia, Naver Series, Open Library, Goodreads; Steam, GOG, VNDB, DLsite, ErogameScape, 2DFan; IMDb, AniList, MAL, Letterboxd, TheTVDB; Apple Music, MusicBrainz, Spotify, Bandcamp, and Podcast RSS). A 3-tier SSRF-hardened extractor fills title, cover, creator, release year, and subtype—honestly flagging Cloudflare/login walls (`challenge_blocked`) when the optional browser extension is needed.
- **10 Keyless Federated Providers + Browser-Direct Open APIs**: Search **RanobeDB**, **Syosetsu**, **Open Library**, **MangaUpdates**, **AniList**, **IMDb**, **MAL (Jikan)**, **GOG**, **Apple Podcasts**, and **MusicBrainz** via `catalog.touched.page/v1/keyless/search` alongside browser-direct **Bangumi**, **VNDB**, **iTunes / Apple Music**, **Google Books**, and optional local BYOK **TMDB / OMDb** (plus edge Steam/IGDB).
- **Zero-Outbound Core Server & `Link existing`**: Typing filters local WorkDB instantly without keystroke network spam; the core server handles only pure SQL `/works/catalog-overlay` and HMAC-verified `/works/catalog-materialize` with **0 outbound external catalog HTTP calls**. Click **`+ Add`** to materialize a new entry or **`Link existing`** to bind a new platform source onto an existing work.

<img src="/screenshots/en/url-extract-light.png" alt="URL-Paste Capture on /works/search (Light)" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/url-extract-dark.png" alt="URL-Paste Capture on /works/search (Dark)" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 3. Reviews (`评价`), Live-Hydrated Essay Cards & Work Detail

Across the entire product there are strictly **2** content concepts:

1. **Reviews (`1 user × 1 work = 1 living record`)**:
   - Stored directly in `user_work_states` (`rating`, `systemList`, `statusText`, `summaryNote`, `visibility`).
   - Public reviews strictly require a **`1..5` rating** (`rating BETWEEN 1 AND 5`, `visibility = 'public'`, non-`ready`/`archive`) on all public feeds (`/works/:id`, Discover `/`, `/@handle`, `/touched.json`, `/rss.xml`). Unrated/`ready` works remain privately in your Library even if they hold draft notes.
   - Supports `2,000` visual-width units (`1,000` CJK / `2,000` ASCII). Line 1 (`< 100` CJK chars) renders as a serif pull-quote with expand/collapse below; reviews are non-commentable (`403`) with a restrained monochrome heart (hiding `0`).
2. **Posts (`随笔`) with Live-Hydrated `<touched-work-card>`**:
   - Titled long-form Markdown essays (`<= 50,000` chars) written in `/@handle/blog/new`, linked to `0–N` works, with automatic TOC, open comments by default, and outbound RSS (`/@handle/rss.xml?scope=all|posts|reviews`).
   - Inline **`<touched-work-card>`** embeds inside essays automatically live-hydrate on render—pulling your current tier, free-form status, source badges, and personal cover overlay without editing old posts.

<img src="/screenshots/en/article-reader-light.png" alt="Essay Reader with Live-Hydrated Work Card (Light)" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/article-reader-dark.png" alt="Essay Reader with Live-Hydrated Work Card (Dark)" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

On **`/works/:id`**, the Emby Hero stays pinned at the top (showing community consensus `#tags` once `>= 3` eligible public taggers agree) while **`Reviews (N) | Posts (M)`** switch in place below—sharing zero-flash AJAX sorting (**For You** | **Latest** | **Top**), 5-tier filters, and a **2-column Card Grid ⇄ List** toggle.

---

## 4. Desktop Workbench, Tab 3 Media Overlays & Mobile Shell

### Desktop (`> 768px`)
- **Playnite Tree + Emby Stage**: Two-button sidebar header (`Rank` + `+`), three underline tabs (**By Rating · By Theme · By Time**), compact glass Filter Popover (single-select topic scope + inline **Manage** trigger, tiers, media, tags), and Archive tucked at the footer.
- **Tab 3 Personal Metadata Overlays (`/@:handle/works/:id/edit?tab=media`)**: Must-own-to-edit Tab 3 lets owners customize `customTitle`, `customCategory`, `customSubtype`, `customCreator`, `customReleaseYear`, `customCoverUrl`, `customBackdropUrl`, `customNsfw`, and pick from a **`48×72px` multi-source cover grid**—applied solely on your personal space and `/t/:id` without polluting public WorkDB. You can also merge library duplicates (with undo) or split linked sources cleanly back to their own extracted snapshots.

<img src="/screenshots/en/work-edit-meta-light.png" alt="Work Editor Tab 3 Personal Metadata Overlay & Cover Picker (Light)" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/work-edit-meta-dark.png" alt="Work Editor Tab 3 Personal Metadata Overlay & Cover Picker (Dark)" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

- **Circular Badges across 84 Verified Sources**: Major platforms render official Simple Icons vectors alongside crisp geometric monograms (`VN`, `ES`, `DL`); private items show a single monochrome lock icon with zero extra text.
- **Owner-Only WebSocket Live Sync (`/api/me/ws`)**: When viewing your own `/@handle`, captures from the browser extension, mobile app, or MCP server silently refresh `<main>` in place—preserving scroll and deferring while inputs, dialogs, or TierMaker edits are active.
- **Visitor Mode**: Switch between **All**, **Shared Taste**, and **Unseen Gems** inside the glass Filter Popover and collect works via in-place AJAX.

### Mobile (`<= 768px`)
- **Soft-Nav App Shell**: Floating liquid-glass bottom dock (`Discover` / `Me · Posts · Library`) with 0ms active feedback, pointerdown prefetch, and route-matched skeletons—plus smart auto-hide toolbars on scroll.
- **Borderless Hairline List & PWA `/share`**: Symmetric 1-row `36px` toolbar (search + unified glass filter + `+` + `⋯`), untruncated titles on line 1, `[Tier] Status · Date` on line 2, pure monochrome lock icon on private works, `/share` URL auto-extraction via `catalog.touched.page`, and zero traditional web footer.
- **Mobile `/settings` (iOS Drill-Down Scheme A)**: Clean Overview with Account Summary + 4 monochrome-icon grouped inset cards (**Profile & Tiers**, **Extension & Keys**, **Data & Protocol**, **App & Account**) that drill into dedicated sub-pages with a sticky `‹ Settings` bar.

---

## 5. Gallery Pill Tier Walls (`/t/:topicId`, TierMaker & Poster Studio)

- **Shareable Topics (`/t/:topicId`)**: Every custom topic gets a playlist-style page with a `128×128px` 2×2 mosaic built strictly from non-NSFW, non-private covers, `80×120px` tracklist rows, zero-reload **`List | Tier`** switching (`?view=list|tier`), and **`Public` / `Unlisted` (`noindex`) / `Private` (`404`)** visibility.
- **Gallery Pill Tier Walls (`TierMaker`, Visitor Tier Wall & `/t/:id?view=tier`)**: Desktop replaces heavy solid label blocks with a translucent **`96px` left pill lane** (lightweight glowing tier pills + counts), uniform row heights (`calc(var(--tm-poster-h, 104px) + 20px)` in TierMaker so all 5 tiers fit on one screen), compact **`88×132px`** posters on read-only tier walls, and a shared **`#tp-tier-hover-card`** floating glass hover card. Mobile `/t/:id?view=tier` renders a clean 3-column poster gallery with top glass tier pills.
- **Poster Studio (`/@handle/poster`)**: Uses the pure-text **`[ Library  Poster ]`** Liquid-Glass header pill for high-DPI PNG exports with safe NSFW cover blur/exclude defaults.
