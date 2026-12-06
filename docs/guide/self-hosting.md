# Self-Hosting `touched-node`

[`touched-page/touched-node`](https://github.com/touched-page/touched-node) (`AGPL-3.0-only` + `NOTICE`) is the self-hosted single-user personal media library, blog, and open-protocol server for `touched.page`.

It runs from a single multi-arch Docker image (`ghcr.io/touched-page/touched-node:latest`, supporting `linux/amd64` and `linux/arm64`) with a built-in local database by default—no separate PostgreSQL server and no third-party login required. It works out of the box with the browser extension, the 5-platform **[`touched` app](/guide/app)** (Windows, macOS, Linux, Android, and iOS), built-in `/mcp` server, optional `catalog-edge` Worker, and optional Cloud Sync.

<img src="/screenshots/en/node-cloud-light.png" alt="touched-node Cloud Sync and direct node status (Light)" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/node-cloud-dark.png" alt="touched-node Cloud Sync and direct node status (Dark)" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 1. Docker Quick Start (Built-in Local Database)

### Step 1: Clone & create the data directory

The container runs as non-root UID `1000`. Create the local data folder first:

```bash
git clone https://github.com/touched-page/touched-node.git
cd touched-node
mkdir -p data && chmod 700 data
sudo chown 1000:1000 data
```

### Step 2: Configure `.env` and generate `OWNER_KEY`

`OWNER_KEY` unlocks `/unlock` in your browser and authenticates `/mcp` and the browser extension. Use a strong random key starting with `tp_live_`:

```bash
cp .env.example .env
printf 'OWNER_KEY=tp_live_%s\n' "$(openssl rand -hex 32)" >> .env
```

Edit `.env` with your handle, display name, site title, and public HTTPS origin:

```dotenv
OWNER_HANDLE=lin
OWNER_DISPLAY_NAME=Lin
SITE_TITLE=Lin's Media Library
TOUCHED_PUBLIC_ORIGIN=https://library.example.com
```

### Step 3: Start the container

```bash
docker compose up -d
```

### Step 4: Verify health and open protocol

```bash
curl -s http://127.0.0.1:4411/healthz
curl -sI http://127.0.0.1:4411/touched.json | grep -iE 'HTTP/|access-control-allow-origin'
```

Open `http://127.0.0.1:4411/unlock` and enter your `OWNER_KEY` to start editing. Visitors can read your public reviews, posts, `/rss.xml`, and `/touched.json` without logging in; private and archived items never leave your database.

---

## 2. Reverse Proxy with HTTPS (Caddy Example)

By default Compose binds to `127.0.0.1:4411`. Put Caddy (or Nginx/Traefik) in front for automatic TLS, keep a strong `OWNER_KEY`, and leave `ALLOW_OPEN_LOCAL_WRITE=false`:

```txt
library.example.com {
    encode zstd gzip
    reverse_proxy 127.0.0.1:4411 {
        header_up X-Real-IP {remote_host}
    }
}
```

---

## 3. Optional External PostgreSQL / Neon / Supabase

Prefer PostgreSQL over the built-in local database? Set `DATABASE_URL` in `.env` and restart—`touched-node` switches automatically and creates its tables on startup:

```dotenv
DATABASE_URL=postgresql://user:password@ep-example.us-east-2.aws.neon.tech/personal_node?sslmode=require
```

Or use the bundled PostgreSQL 17 Compose profile:

```dotenv
POSTGRES_PASSWORD=replace-with-strong-password
DATABASE_URL=postgresql://personal_node:replace-with-strong-password@postgres:5432/personal_node
```

```bash
docker compose --profile postgres up -d --wait postgres
docker compose up -d node
```

Verify `GET /healthz` reports `"storage":"postgres"`. Do not share one database across two separate nodes.

---

## 4. Backup, Migration & Upgrades

### Move data from `touched.page` Cloud

1. Download your backup at `https://touched.page/settings` (`touched-backup-<handle>.json`).
2. Unlock your `touched-node`, open `/settings`, and upload the JSON—or import via CLI:

```bash
curl -X POST https://library.example.com/api/import \
  -H "Authorization: Bearer tp_live_YOUR_OWNER_KEY" \
  -H "Content-Type: application/json" \
  --data-binary @touched-backup-handle.json
```

### Local disk backup & upgrades

```bash
# Stop cleanly before archiving the data folder
docker compose stop node
tar czf personal-node-data-$(date +%Y%m%d).tar.gz data
docker compose start node

# Pull the latest image and restart
docker compose pull && docker compose up -d
```

---

## 5. Optional Cloud Sync & Direct Peer Reading

`touched-node` runs offline forever. Whenever you want cross-medium discovery without giving up self-hosting, open **`/cloud`** on your node:

1. Create a scoped API key (`read:self` + `mark:write`) in `https://touched.page/settings`.
2. Paste `https://touched.page` and your API key on `/cloud` and click **Save & Connect**.
3. Click **Sync Now** to sync local updates and browse **`/discover`** right from your node.
4. **Opt-in direct peer reading**: Enter your public `https://library.example.com/touched.json` URL in `/cloud` and turn visibility on (off by default). Followers' browsers will pull fresh updates straight from your server, falling back cleanly to the cloud copy if your server is offline.

Disconnecting on `/cloud` only removes the saved API key—your local library, posts, and topics stay untouched.

---

## 6. Optional Catalog Worker & Environment Variables

By default, `/works/search` queries open browser-friendly catalogs (Bangumi, VNDB, iTunes / Apple Music, Google Books, AniList, plus optional personal TMDB/OMDb keys) with zero external server configuration.

To also enable **link-paste extraction** across dozens of sites and extra catalog searches, deploy your own [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) Cloudflare Worker ([1-Click Deploy](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge)), add your node origin to `ALLOWED_ORIGINS`, and set `CATALOG_EDGE_URL` plus the matching shared secret in `.env`.

| Variable | Description | Default |
| --- | --- | --- |
| `OWNER_HANDLE` | Initial owner handle (without `@`) | `owner` |
| `OWNER_DISPLAY_NAME` | Initial display name | `owner` |
| `SITE_TITLE` | Custom top-bar title | empty |
| `OWNER_KEY` | Owner unlock, `/mcp` & extension key (`tp_live_...`) | empty |
| `ALLOW_OPEN_LOCAL_WRITE` | Allow passwordless local writes (isolated loopback only) | `false` |
| `PGLITE_DATA_DIR` | Local database directory (used when `DATABASE_URL` is unset) | `/data/pglite` |
| `DATABASE_URL` | External PostgreSQL URL (overrides local database) | empty |
| `TOUCHED_PUBLIC_ORIGIN` | Public HTTPS origin for RSS, `touched.json`, and canonical links | auto |
| `CATALOG_EDGE_URL` | Optional [`catalog-edge`](https://github.com/touched-page/catalog-edge) Worker origin (no path) | empty |
| `CATALOG_EDGE_HMAC_SECRET` | Optional shared signing secret with your `catalog-edge` Worker | empty |
| `BIND_IP` / `HOST_PORT` | Compose host bind IP & port | `127.0.0.1` / `4411` |
| `CLOUD_API_URL` / `CLOUD_API_KEY` | Optional preconfigured Cloud Sync settings | `https://touched.page` / empty |

Key endpoints:
- `GET /healthz` — health and storage status
- `GET /touched.json` & `GET /@<handle>/touched.json` — public JSON feed
- `GET /rss.xml` & `GET /@<handle>/rss.xml?scope=all|posts|reviews` — standard RSS
- `POST /mcp` — built-in MCP endpoint (`Authorization: Bearer <OWNER_KEY>`)
- `GET /extension.zip` — packaged browser extension
