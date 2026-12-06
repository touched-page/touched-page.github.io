# 自建部署 `touched-node`

[`touched-page/touched-node`](https://github.com/touched-page/touched-node)（`AGPL-3.0-only` + `NOTICE`）是 `touched.page` 官方开源的单人个人媒体库、博客与开放协议节点。

它提供多架构 Docker 镜像（`ghcr.io/touched-page/touched-node:latest`，支持 `linux/amd64` 与 `linux/arm64`），默认自带本地数据库——无需额外部署 PostgreSQL，也不需要第三方登录。开箱支持浏览器扩展、覆盖五端的 **[`touched` 客户端](/zh/guide/app)**（Windows、macOS、Linux、Android、iOS）、内置 `/mcp` 服务、可选 `catalog-edge` 目录解析以及可选云端同步。

<img src="/screenshots/zh/node-cloud-light.png" alt="touched-node 云端同步与独立节点状态（浅色）" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/zh/node-cloud-dark.png" alt="touched-node 云端同步与独立节点状态（深色）" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 1. Docker 快速部署（默认内置本地数据库）

### 第一步：克隆仓库并准备数据目录

容器以非 root 用户 UID `1000` 运行，先创建数据目录：

```bash
git clone https://github.com/touched-page/touched-node.git
cd touched-node
mkdir -p data && chmod 700 data
sudo chown 1000:1000 data
```

### 第二步：配置 `.env` 并生成站长密钥 `OWNER_KEY`

`OWNER_KEY` 用于在 `/unlock` 解锁编辑权限，同时也是 `/mcp` 与浏览器扩展的访问密钥（推荐使用 `tp_live_` 前缀）：

```bash
cp .env.example .env
printf 'OWNER_KEY=tp_live_%s\n' "$(openssl rand -hex 32)" >> .env
```

按需填写 `.env` 中的空间标识、显示名、站点标题与对外 HTTPS 域名：

```dotenv
OWNER_HANDLE=lin
OWNER_DISPLAY_NAME=林深
SITE_TITLE=林深的个人媒体库
TOUCHED_PUBLIC_ORIGIN=https://library.example.com
```

### 第三步：拉取镜像并启动

```bash
docker compose up -d
```

### 第四步：验证运行状态

```bash
curl -s http://127.0.0.1:4411/healthz
curl -sI http://127.0.0.1:4411/touched.json | grep -iE 'HTTP/|access-control-allow-origin'
```

打开 `http://127.0.0.1:4411/unlock` 输入 `OWNER_KEY` 即可进入编辑。访客无需登录就能浏览公开评价、随笔、`/rss.xml` 与 `/touched.json`，私密与归档条目不会对外输出。

---

## 2. 配置 HTTPS 反向代理（Caddy 示例）

默认 Compose 只监听本机 `127.0.0.1:4411`。公网访问建议前置 Caddy（或 Nginx / Traefik）自动配置 HTTPS，保留强随机 `OWNER_KEY`，保持 `ALLOW_OPEN_LOCAL_WRITE=false`：

```txt
library.example.com {
    encode zstd gzip
    reverse_proxy 127.0.0.1:4411 {
        header_up X-Real-IP {remote_host}
    }
}
```

---

## 3. 可选外接 PostgreSQL / Neon / Supabase

如果你更偏好独立的 PostgreSQL 数据库，在 `.env` 填入 `DATABASE_URL` 并重启即可自动切换并建表：

```dotenv
DATABASE_URL=postgresql://user:password@ep-example.us-east-2.aws.neon.tech/personal_node?sslmode=require
```

或者启用 Compose 内置的 PostgreSQL 17 服务：

```dotenv
POSTGRES_PASSWORD=请替换为强密码
DATABASE_URL=postgresql://personal_node:请替换为强密码@postgres:5432/personal_node
```

```bash
docker compose --profile postgres up -d --wait postgres
docker compose up -d node
```

检查 `GET /healthz` 返回 `"storage":"postgres"` 即切换成功。不要让多个节点共用同一个数据库。

---

## 4. 迁移、备份与升级

### 从 `touched.page` 主站无损迁移

1. 在 `https://touched.page/settings` 点击 **导出全量备份**，保存 `touched-backup-<handle>.json`。
2. 解锁你的个人节点后，在 `/settings` 上传导入该 JSON，或使用命令行导入：

```bash
curl -X POST https://library.example.com/api/import \
  -H "Authorization: Bearer tp_live_你的OWNER_KEY" \
  -H "Content-Type: application/json" \
  --data-binary @touched-backup-handle.json
```

### 本地数据备份与镜像升级

```bash
# 先停止容器再打包数据目录
docker compose stop node
tar czf personal-node-data-$(date +%Y%m%d).tar.gz data
docker compose start node

# 拉取最新镜像并重启
docker compose pull && docker compose up -d
```

---

## 5. 可选云端同步与独立节点直连

个人节点可以完全离线自用；如果你想把主数据握在自己手里，同时体验主站的跨媒介发现，随时可以打开节点的 **`/cloud`**：

1. 在 `https://touched.page/settings` 创建一把包含 `read:self` 与 `mark:write` 权限的 `tp_live_...` 密钥。
2. 在节点的 `/cloud` 填入 `https://touched.page` 与密钥，点击 **保存并连接**。
3. 点击 **立即同步** 同步本地与云端记录，即可在节点的 **`/discover`** 浏览推荐和关注流。
4. **开启独立节点直连（默认关闭）**：在 `/cloud` 填入你的公开 `https://library.example.com/touched.json` 并开启公开展示。此后关注你的同好会由浏览器直接拉取你的节点最新记录；如果你的服务器临时离线，页面会自动回退到云端缓存。

随时可在 `/cloud` 断开连接，本地库、随笔和主题清单都不会受到影响。

---

## 6. 可选目录解析服务与环境变量

默认情况下，`/works/search` 直接在浏览器内查询 Bangumi、VNDB、iTunes / Apple Music、Google Books、AniList（以及本地自填的 TMDB / OMDb 密钥），无需任何额外配置。

如果希望启用数十个站点的 **粘贴链接自动填表** 与更多公开目录搜索，可一键部署独立的 [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) Worker（[一键部署到 Cloudflare Workers](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge)），在 `ALLOWED_ORIGINS` 加入你的节点域名，并在 `.env` 中配置 `CATALOG_EDGE_URL` 与共享密钥。

| 环境变量 | 说明 | 默认值 |
| --- | --- | --- |
| `OWNER_HANDLE` | 初始空间标识（不含 `@`） | `owner` |
| `OWNER_DISPLAY_NAME` | 初始显示名 | `owner` |
| `SITE_TITLE` | 自定义顶栏标题 | 空 |
| `OWNER_KEY` | 站长解锁、`/mcp` 与扩展访问密钥（推荐 `tp_live_` 前缀） | 空 |
| `ALLOW_OPEN_LOCAL_WRITE` | 是否允许免密写入（仅限隔离的本机测试环境） | `false` |
| `PGLITE_DATA_DIR` | 本地数据库存储目录（未配置 `DATABASE_URL` 时生效） | `/data/pglite` |
| `DATABASE_URL` | 外部 PostgreSQL 连接串（配置后替代本地数据库） | 空 |
| `TOUCHED_PUBLIC_ORIGIN` | 对外公开 HTTPS 域名（用于 RSS、`touched.json` 与链接） | 自动推断 |
| `CATALOG_EDGE_URL` | 可选独立 [`catalog-edge`](https://github.com/touched-page/catalog-edge) Worker 根域名（不含路径） | 空 |
| `CATALOG_EDGE_HMAC_SECRET` | 可选与 `catalog-edge` 共享的签名密钥 | 空 |
| `BIND_IP` / `HOST_PORT` | Compose 宿主机监听 IP 与端口 | `127.0.0.1` / `4411` |
| `CLOUD_API_URL` / `CLOUD_API_KEY` | 可选预置云端同步地址与密钥 | `https://touched.page` / 空 |

常用端点：
- `GET /healthz` — 健康状态与存储类型
- `GET /touched.json` 与 `GET /@<handle>/touched.json` — 公开 JSON 订阅源
- `GET /rss.xml` 与 `GET /@<handle>/rss.xml?scope=all|posts|reviews` — 标准 RSS
- `POST /mcp` — 内置远程 MCP 端点（`Authorization: Bearer <OWNER_KEY>`）
- `GET /extension.zip` — 打包好的桌面浏览器扩展
