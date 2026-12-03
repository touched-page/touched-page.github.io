# Quick Start

There are three ways to use `touched.page`, and all three speak the same open backup and protocol format—you can start on Cloud today and move to your own server later without losing a single record.

| Path | Best For | Time to Start | Data Location |
| --- | --- | --- | --- |
| **1. Hosted Cloud** (`https://touched.page`) | Zero maintenance, instant cross-medium discovery, WorkDB linking | 30 seconds | Hosted cloud + 1-click JSON/OPML export |
| **2. Self-Hosted `touched-node`** | Full data sovereignty on a VPS, NAS, or home server | 3 minutes | Your disk (embedded PGlite or PostgreSQL) |
| **3. Custom Vercel Frontend** (`touched-frontend`) | Your own domain & custom design with zero database ops | 2 minutes | Pulls from Cloud or your `touched-node` via API key |

---

## Option 1: Start on `https://touched.page` (30 Seconds)

1. Visit **[https://touched.page/login](https://touched.page/login)** and sign in with GitHub, Linux.DO, or email (with optional anonymous invite code support during invite-gated onboarding).
2. On first sign-in, pick an independent pseudonym (`@handle` and display name) on `/onboarding`. Nothing is copied from your external OAuth account, and you can set **Default Work Visibility** (`public` or `private`) anytime in `/settings`.
3. Add 3–5 works right away with **zero extensions required**: open **`/works/search`** (`+` in your Library) and either paste a work URL from **84 verified authoritative sources** (parsed via `https://catalog.touched.page/v1/extract`) or search **10 keyless providers + browser-direct open APIs** (RanobeDB, Open Library, IMDb, AniList, MusicBrainz, GOG, Bangumi, VNDB, Steam, Apple Music, Google Books), or share URLs on mobile via PWA **`/share`**. Optional **[Browser Extension](/guide/extension)** and **[Android Thin-Shell (`touched`)](/guide/android)** handle Cloudflare/login-walled sites and 1-click browsing capture.
4. Open Home `/` (`For You` tab) to see white-box taste overlap reasons appear immediately (with a 1-tap **Personalized** off-switch), or open your **`Library`** (`/@handle?tab=library`) to build shareable `/t/:id` topics, customize Tab 3 metadata overlays, and rank your Gallery Pill TierMaker board.

---

## Option 2: Self-Host `touched-node` in 3 Minutes

Prebuilt multi-arch Docker images (`linux/amd64` and `linux/arm64`) ship with embedded **PGlite**—no external PostgreSQL server required.

```bash
git clone https://github.com/touched-page/touched-node.git
cd touched-node
mkdir -p data && chmod 700 data && sudo chown 1000:1000 data

cp .env.example .env
printf 'OWNER_KEY=tp_live_%s\n' "$(openssl rand -hex 32)" >> .env

docker compose up -d
```

Verify your node is live and serving the open protocol:

```bash
curl -s http://127.0.0.1:4411/healthz
# {"ok":true,"mode":"personal-node","storage":"pglite","cloudLinked":false}

curl -sI http://127.0.0.1:4411/touched.json | grep -iE 'HTTP/|access-control-allow-origin'
```

Open `http://127.0.0.1:4411/unlock` with your `OWNER_KEY` to edit. Read the full **[Self-Hosting Guide](/guide/self-hosting)** for Caddy HTTPS reverse proxy, external PostgreSQL, Cloud Bridge, and Direct Node Pull.

---

## Option 3: Launch a Zero-DB Custom Frontend on Vercel

Already using `touched.page` or `touched-node` and want your own custom domain and theme?

1. Generate a scoped `tp_live_...` API key with `read:self` in `/settings` (or use your `touched-node` `OWNER_KEY`).
2. Deploy **[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)** to Vercel and set server-side environment variables:
   - `TOUCHED_API_KEY`: your `tp_live_...` key (never exposed to browsers)
   - `TOUCHED_API_BASE_URL`: `https://touched.page` or your self-hosted node origin

See **[Custom Frontend & Embeds](/guide/frontend)** for full customization and `<touched-work-card>` usage.

---

## Moving Between Cloud and Self-Hosted Anytime

Both `touched.page` and `touched-node` share the exact same `touched.page/backup/v1` archive format:

- **Export**: Settings -> **Export full backup** (`GET /api/me/export.json`)
- **Import**: Settings -> **Import backup JSON** (`POST /api/me/import`)

Imports are idempotent—re-importing the same backup safely merges works, states, custom theme lists, tags, posts, and private mutes without creating duplicates.
