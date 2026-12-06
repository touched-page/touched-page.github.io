# Browser Extension & Rule Store

The **[`touched-page/extension`](https://github.com/touched-page/extension)** browser extension (`AGPL-3.0-only` + `NOTICE`) is an **optional desktop companion** for Chrome, Edge, Arc, and Brave. Most public work links can already be pasted directly into `/works/search` (see **[Supported Sites](/guide/supported-sites)**); install this extension when you want **one-click saving while browsing** or when capturing from **login-walled sites** that block automated previews. Both `https://touched.page` and self-hosted `touched-node` are supported identically.

---

## 1. Install & Connect

1. Download the prebuilt zip from `https://touched.page/extension.zip` (or `/extension.zip` on your own `touched-node`) and unzip it.
2. Open `chrome://extensions` (or `edge://extensions`), enable **Developer mode**, and click **Load unpacked** pointing at the unzipped folder.
3. Click the `touched.page` toolbar icon and configure:
   - **Server URL**: `https://touched.page` (or your self-hosted node domain, e.g. `https://library.example.com`, without a trailing slash).
   - **API Key**: A scoped `tp_live_...` key (`read:self` + `mark:write`) from `/settings`, or your `touched-node` `OWNER_KEY`.
4. Click **Verify Connection**. Visit any supported work page (Steam, Douban, Bangumi, VNDB, TMDB, Letterboxd, Goodreads, Qidian, and more) to rate, tag, link multiple platforms, and save in place. New items follow your default visibility setting from `/settings`, with a quick privacy toggle right in the popup.

---

## 2. One-Click Community Rule Store

Open the **Site Rules** panel inside the extension to browse the built-in **Rule Store**, backed by **[`touched-page/extension-store`](https://github.com/touched-page/extension-store)**:

- Loads `https://raw.githubusercontent.com/touched-page/extension-store/main/registry.json` (and falls back automatically to your server's `/api/extension/rules/starter.json` if GitHub is unreachable).
- **Starter Pack**: Covers Xbox, NeoDB, Letterboxd, MyAnimeList (anime & manga), Goodreads, HowLongToBeat, TapTap, IGDB, Qidian, TMDB (movies & TV), Bilibili Bangumi, WeRead, RateYourMusic, and MusicBrainz out of the box.
- You can also subscribe to any HTTPS raw JSON rule pack URL or import local JSON directly.

---

## 3. Declarative Rule Format (`touched.page/site-rules/v1`)

Rule packs contain **plain JSON only**—CSS selectors, HTML attributes, safe JSON-LD paths, and bounded regex patterns. There is **zero remote JavaScript**, no `eval`, and no `new Function`.

### Safety Limits (Checked on Import & CI)

| Check | Limit |
| --- | --- |
| Rules per pack | Max `100` rules |
| JSON file size | Max `512 KB` |
| Regular expressions | Max `200` chars per pattern; unsafe backtracking patterns rejected |
| Host matching | Explicit hostnames only (`<all_urls>` and bare `*` rejected) |
| JSON-LD paths | Safe dot-paths only (`__proto__`, `prototype`, `constructor` blocked) |
| Platform `badge` | Optional `{ label, bg, fg, icon? }` — 1–3 ASCII chars, 6-digit hex colors, allowlisted built-in icon keys only; raw `<svg>`, HTML, and external URLs blocked |
| Fallbacks | Each extraction step falls through cleanly to the next if empty |

### Example Rule (Letterboxd)

```json
{
  "protocol": "touched.page/site-rules/v1",
  "id": "example-letterboxd",
  "name": "Letterboxd Films",
  "version": "1.0.0",
  "rules": [
    {
      "id": "letterboxd-film",
      "name": "Letterboxd Film",
      "namespace": "letterboxd",
      "hosts": ["letterboxd.com", "www.letterboxd.com"],
      "pathPattern": "^/film/([a-z0-9-]+)/?$",
      "category": "video",
      "subtype": "movie",
      "badge": {
        "label": "LB",
        "bg": "#14181C",
        "fg": "#00E054",
        "icon": "film"
      },
      "externalId": {
        "from": "path",
        "pattern": "^/film/([a-z0-9-]+)/?$",
        "group": 1
      },
      "canonicalUrlTemplate": "https://letterboxd.com/film/{id}/",
      "extract": {
        "title": [
          { "selector": "h1.headline-1" },
          { "jsonLdPath": "name" },
          { "selector": "meta[property=\"og:title\"]", "attr": "content" }
        ],
        "originalTitle": [
          { "selector": "h2.originalname" }
        ],
        "cover": [
          { "jsonLdPath": "image" },
          { "selector": "meta[property=\"og:image\"]", "attr": "content" }
        ],
        "creator": [
          { "jsonLdPath": "director.0.name" }
        ],
        "releaseYear": [
          { "jsonLdPath": "releasedEvent.0.startDate", "regex": "(\\d{4})", "group": 1 }
        ]
      }
    }
  ]
}
```

---

## 4. Personal Links vs. Verified Public Links

`touched.page` separates private personal links from public directory links so your personal library stays flexible while public pages stay clean:

- **Personal Library (No Restriction)**: Save, click, edit, and export any `https://` URL—indie stores, private catalogs, or niche sites. Non-verified links are clearly marked **Personal link** in the work editor.
- **Public Pages**: Public work pages (`/works/:id`), visitor library views, `touched.json`, and `<touched-work-card>` display verified catalog links only, and shared catalog merging applies only to verified sources.

---

## Interactive Rule Pack Validator & URL Tester {#interactive-rule-pack-validator}

Validate any `touched.page/site-rules/v1` rule pack right in your browser, preview its circular platform badge, test sample work URLs, and copy a ready-to-submit `registry.json` entry.

<RulePackValidator locale="en" />

---

## Submit a Site Rule PR

Adding support for a book archive, podcast directory, indie game store, or film database takes ten minutes:

1. **Test locally**: Import your JSON rule pack in the extension's **Site Rules** panel, open a real work page on that site, and click **Test current page**.
2. **Host the JSON**: Commit the file to a public GitHub repository and copy its `https://raw.githubusercontent.com/...` URL.
3. **Open a pull request to [`touched-page/extension-store`](https://github.com/touched-page/extension-store)**: Append one entry to `registry.json`:

```json
{
  "id": "my-community-pack",
  "name": "My Site Rules",
  "description": "One-click capture rules for Site A and Site B.",
  "author": "your-github-handle",
  "repository": "https://github.com/you/your-rules-repo",
  "packUrl": "https://raw.githubusercontent.com/you/your-rules-repo/main/rules.json",
  "sites": ["Site A", "Site B"],
  "categories": ["book", "game"],
  "tags": ["community"],
  "license": "Apache-2.0",
  "version": "1.0.0"
}
```

Automated checks in `extension-store` validate the file and all safety limits; once merged, every extension user can install your rule pack in one click.
