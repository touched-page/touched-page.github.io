# Custom Frontend & Embeddable Work Cards

Want your own domain and custom typography without managing a database, or want to embed rated media cards inside an existing Hugo, Astro, Hexo, or WordPress blog?

Inside native `touched.page` and `touched-node` blog posts, embedded **`<touched-work-card>`** blocks automatically update to show your latest 5-tier rating, personal status, platform badges, and custom cover—so you never need to edit old essays after updating a rating.

---

## 1. One-Click Vercel Template (`touched-frontend`)

[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) (`Apache-2.0` + `NOTICE`) is a customizable personal website template for Vercel that pulls your data on the server side via a scoped API key—working equally well with **`https://touched.page`** or your self-hosted **`touched-node`**.

### Deploy Steps

1. **Create an API key**:
   - Against `touched.page`: open `https://touched.page/settings` -> **Extension & Keys** -> create a `tp_live_...` key with `read:self`.
   - Against self-hosted `touched-node`: use your node's `OWNER_KEY` (`tp_live_...`).
2. **Deploy to Vercel**:
   - Visit **[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)** and click **Use this template** (or the Deploy with Vercel button in its README).
3. **Set server-side environment variables** (never expose the key to client-side browser scripts):

| Variable | Value |
| --- | --- |
| `TOUCHED_API_KEY` | Your `tp_live_...` scoped API key or `OWNER_KEY` |
| `TOUCHED_API_BASE_URL` | `https://touched.page` (or your `touched-node` HTTPS origin) |
| `TOUCHED_CACHE_TTL_SECONDS` | Optional cache TTL in seconds (default `30`, with automatic stale fallback) |

Your deployed site renders `/` (Me), `/?tab=blog` (Posts), `/?tab=library` (Library), `/posts/:id` (Post Reader), and `/rss.xml`—and you can customize every line of HTML and CSS.

---

## 2. Embed `<touched-work-card>` in Any External Blog

`touched-frontend` (and `@touched/widgets`) builds a zero-dependency standalone browser bundle (`widgets.browser.js`) registering **`<touched-work-card>`** with Shadow DOM style isolation so it never clashes with your blog's CSS.

### Usage Example (Hugo / Astro / Hexo / WordPress / Plain HTML)

```html
<script src="https://your-site.example/widgets.browser.js" defer></script>

<touched-work-card
  work-title="Disco Elysium"
  category="game"
  rating="5"
  status="Second playthrough"
  note="Dialogue-heavy detective RPG where skill checks argue mid-conversation."
  cover-url="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/632470/library_600x900_2x.jpg"
  work-url="https://store.steampowered.com/app/632470/"
  discuss-url="https://touched.page/works/k7m4p9x2"
></touched-work-card>
```

### Supported Attributes

| Attribute | Description |
| --- | --- |
| `work-title` | Display title of the work |
| `category` | `game` · `screen` · `book` · `audio` · `other` |
| `rating` | Subjective tier `1`–`5` (optional) |
| `tier-label` | Custom tier label override (e.g. `S` or `夯`) |
| `status` | Free-form status string (e.g. `Finished`, `Vol. 5`) |
| `note` | Short review excerpt |
| `cover-url` | Poster image URL (loaded directly in the browser) |
| `work-url` | Original platform link (Steam, Douban, Bangumi, etc.) |
| `discuss-url` | Link to the work's review page on `touched.page` or your node |

### Local Development

```bash
git clone https://github.com/touched-page/touched-frontend.git
cd touched-frontend
cp .env.example .env
pnpm install
pnpm run build:widgets
pnpm dev
```
