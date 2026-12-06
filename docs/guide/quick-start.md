# Quick Start

There are three ways to use `touched.page`, and all three share the same backup and open data format—so you can start on the hosted site today and move to your own server later without losing anything.

| Option | Best For | Setup Time | Where Your Data Lives |
| --- | --- | --- | --- |
| **1. Hosted Site** (`https://touched.page`) | Zero setup, instant taste discovery across users | 30 seconds | Hosted cloud + 1-click JSON/OPML export |
| **2. Self-Hosted `touched-node`** | Full control on your own VPS, NAS, or home server | 3 minutes | Your own disk (built-in local DB or PostgreSQL) |
| **3. Custom Vercel Frontend** (`touched-frontend`) | Your own domain and design with no database to manage | 2 minutes | Pulls from `touched.page` or your `touched-node` via API key |

---

## Option 1: Start on `https://touched.page` (30 Seconds)

1. Visit **[https://touched.page/login](https://touched.page/login)** and sign in.
2. On first sign-in, choose an independent `@handle` and display name. Nothing is copied from your external login account, and you can choose whether new works default to public or private in `/settings`.
3. Add 3–5 works right away without installing any extension: click **`+`** in your Library (or open **`/works/search`**) to paste a work link from dozens of popular game, film, book, anime, and music sites (including Xbox and NeoDB), search public catalogs directly, or pick favorites from your public **Bangumi** or **AniList** shelf (see the full **[Supported Sites](/guide/supported-sites)** list). On phones, you can paste links at **`/share`**, or install the optional **[Browser Extension](/guide/extension)** and the cross-platform **[`touched` App](/guide/app)** (Windows, macOS, Linux, Android, and iOS).
4. Open Home `/` to see taste-matched reviews appear immediately (with a one-tap **Personalized** toggle), or open your **Library** to organize custom topics and build a 5-tier ranking board.

---

## Option 2: Self-Host `touched-node` in 3 Minutes

The multi-arch Docker image (`linux/amd64` and `linux/arm64`) includes a built-in local database—no separate database server required.

```bash
git clone https://github.com/touched-page/touched-node.git
cd touched-node
mkdir -p data && chmod 700 data && sudo chown 1000:1000 data

cp .env.example .env
printf 'OWNER_KEY=tp_live_%s\n' "$(openssl rand -hex 32)" >> .env

docker compose up -d
```

Verify your node is running:

```bash
curl -s http://127.0.0.1:4411/healthz
curl -sI http://127.0.0.1:4411/touched.json | grep -iE 'HTTP/|access-control-allow-origin'
```

Open `http://127.0.0.1:4411/unlock` with your `OWNER_KEY` to start editing. Read the **[Self-Hosting Guide](/guide/self-hosting)** for HTTPS reverse proxy setup, external PostgreSQL, Cloud Sync, and direct peer reading.

---

## Option 3: Launch a Custom Site on Vercel

Already using `touched.page` or `touched-node` and want your own domain and custom look?

1. Create a read-only `tp_live_...` API key (`read:self`) in `/settings` (or use your `touched-node` `OWNER_KEY`).
2. Deploy **[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)** to Vercel and set two server-side environment variables:
   - `TOUCHED_API_KEY`: your `tp_live_...` key (never exposed to browsers)
   - `TOUCHED_API_BASE_URL`: `https://touched.page` or your self-hosted node URL

See **[Custom Frontend & Embeds](/guide/frontend)** for customization and `<touched-work-card>` usage.

---

## Move Between Cloud and Self-Hosted Anytime

Both `touched.page` and `touched-node` use the same full backup format:

- **Export**: Settings -> **Export full backup** (`GET /api/me/export.json`)
- **Import**: Settings -> **Import backup JSON** (`POST /api/me/import`)

Re-importing the same backup safely merges works, ratings, topics, tags, posts, and private mutes without creating duplicates.
