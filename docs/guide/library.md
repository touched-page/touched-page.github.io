# Personal Media Library, Search & Tier Ranking

Every space (`/@handle`) is organized into three simple tabs: **`Me`**, **`Posts`**, and **`Library`** (when visiting someone else's space, `Me` becomes **`Them`**).

---

## 1. Four Ways to Organize Your Collection

Instead of forcing books, games, films, and albums into rigid `watching / dropped` statuses, `touched.page` separates organization into four flexible layers:

| Layer | How It Works | What It Is For |
| --- | --- | --- |
| **7 System Lists** | Pick one | `Collect` (want to try), **5 Subjective Tiers** (`5`–`1`), and `Archive` (always private and hidden from public pages, feeds, and exports) |
| **Custom Topics** | Pick many (up to 50) | Shareable playlists (`/t/:topicId`) with Public, Unlisted, or Private visibility, optional per-topic notes, and independent topic rankings |
| **Personal `#tags`** | Pick many per work | Your own personal labels (`#CRPG`, `#roguelike`, `#time-loop`); work pages also surface common community `#tags` once enough members tag the same work |
| **Free-Form Status** | Plain text (up to 120 chars) | Describe progress in your own words: *"All endings cleared"*, *"Season 1 done"*, *"Heavy rotation"* |

### Subjective 5-Tier Scale (Customizable in `/settings`)

- **English / Japanese / Korean**: `S` (5) · `A` (4) · `B` (3) · `C` (2) · `D` (1)
- **Simplified Chinese**: `夯` (5) · `顶级` (4) · `人上人` (3) · `NPC` (2) · `拉完了` (1)
- **Traditional Chinese**: `夯` (5) · `頂級` (4) · `人上人` (3) · `NPC` (2) · `拉完了` (1)

Rename all five labels globally in `/settings`, or set custom labels for any individual topic.

---

## 2. Adding Works Without an Extension (`/works/search`)

Click **`+`** in your Library toolbar or open **`/works/search`** to paste a link or search catalogs together:

- **Paste a link to prefill**: Paste a URL from dozens of game, film, anime, book, music, and podcast sites (Steam, Xbox, GOG, NeoDB, Bangumi, VNDB, IMDb, TMDB, AniList, MAL, Letterboxd, Open Library, Goodreads, Qidian, WeRead, BookWalker, Apple Music, MusicBrainz, Spotify, Bandcamp, Podcast RSS, and more) to fill title, cover, creator, and year automatically. If a site blocks automated previews or requires login, the app tells you clearly so you can use the optional browser extension instead.
- **Search public catalogs**: Search your local library alongside multiple open game, book, film, anime, music, and podcast catalogs from one search bar (plus optional personal TMDB or OMDb keys stored locally in your browser).
- **Pick from Bangumi or AniList shelves**: Enter a public Bangumi or AniList username in **Pick from shelf** to browse top-rated or full lists, filter out works already in your library, and add picks without bulk clutter.
- **Scan installed desktop games**: Inside the desktop **[`touched` app](/guide/app)**, run a read-only scan of installed Steam, GOG, and Epic games to add missing titles in one place and launch installed games directly from your library.
- **Add or link existing**: Click **`+ Add`** to save a new work, or **`Link existing`** to attach another platform page onto a work already in your library. For the full breakdown of which platforms support direct search, link pasting, or one-click extension capture, see **[Supported Sites](/guide/supported-sites)**.

<img src="/screenshots/en/url-extract-light.png" alt="Pasting a work link on /works/search (Light)" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/url-extract-dark.png" alt="Pasting a work link on /works/search (Dark)" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 3. Reviews, Posts & Work Detail Pages

Everything in `touched.page` falls into **two** clear content types:

1. **Reviews (one living record per person per work)**:
   - Public reviews require a tier rating (`1`–`5`) and public visibility. Unrated bookmarks in `Collect` stay quietly in your personal library even if you jot down draft notes.
   - Supports up to 1,000 CJK characters (or 2,000 English characters), with a short opening line highlighted cleanly and longer text expandable below. Comments are turned off on reviews to avoid score-policing, leaving only a simple like heart.
2. **Posts (long-form essays with live work cards)**:
   - Titled Markdown essays written in `/@handle/blog/new`, linked to any number of works, with an automatic table of contents, open comments by default, and standard RSS (`/@handle/rss.xml`).
   - Embedded **`<touched-work-card>`** cards inside your posts automatically show your latest rating, status, platform links, and custom cover—so re-rating a work keeps old essays up to date.

<img src="/screenshots/en/article-reader-light.png" alt="Post reader with embedded work card (Light)" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/article-reader-dark.png" alt="Post reader with embedded work card (Dark)" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

On **`/works/:id`**, the work header sits above switchable **Reviews** and **Posts** tabs, with instant sorting (**For You** | **Latest** | **Top**), 5-tier filtering, and a card grid or list layout toggle.

---

## 4. Customizing Your Library Across Desktop & Mobile

### Desktop
- **Two-column workbench**: Browse your library on the left by rating, topic, or date while viewing covers, notes, tags, and verified platform links on the right, with archived items tucked quietly at the bottom.
- **Personal covers and details**: In the Media tab of your work editor (`/@:handle/works/:id/edit?tab=media`), you can customize the display title, category, creator, release year, mature-content setting, or pick your favorite cover across linked sources—affecting only your own space without overwriting shared public entries. You can also merge duplicate items in your library (with undo) or split linked sources cleanly. Read the plain-language **[How the Community Curates the Catalog](https://touched.page/docs/community-workdb)** guide for details.

<img src="/screenshots/en/work-edit-meta-light.png" alt="Customizing personal cover and work details (Light)" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/work-edit-meta-dark.png" alt="Customizing personal cover and work details (Dark)" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

- **Live updates**: When viewing your own space, new items captured from the browser extension, phone, or MCP refresh cleanly in place without interrupting active typing or editing.
- **Visiting others**: Filter another person's library by **All**, **Shared Taste**, or **Unseen Gems**, and add works to your own library in one click.

### Mobile
- **App-like mobile shell**: A floating bottom navigation bar, quick single-row toolbar, clean borderless list rows with untruncated titles, and private lock indicators.
- **Quick link sharing (`/share`)**: Paste links in any mobile browser—or share directly from other apps using the **[`touched` app](/guide/app)**—to prefill details and save in seconds.
- **Grouped settings**: Clean mobile settings overview drilling into dedicated sub-pages for Profile & Tiers, Extension & Keys, Data & Protocol, and App & Account.

---

## 5. Shareable Topics, TierMaker & Poster Export

- **Shareable Topics (`/t/:topicId`)**: Every custom topic has its own playlist-style page with an automatic safe cover collage, instant **List | Tier** view switching, and **Public**, **Unlisted**, or **Private** visibility.
- **5-Tier Ranking Boards**: Drag and drop works across all five tiers for your whole library or any single topic, hover over covers to inspect notes and status, adjust cover size, and share clean read-only tier walls on desktop or mobile.
- **Poster Studio (`/@handle/poster`)**: Export crisp high-resolution PNG posters of your rankings or collection with safe blur or hide defaults for mature covers; the **[`touched` app](/guide/app)** also handles complete local PNG export directly on your device without a server image proxy.
