# 自建部署 `touched-node`

[`touched-page/touched-node`](https://github.com/touched-page/touched-node)（`AGPL-3.0-only` + `NOTICE`）是 `touched.page` 官方开源的单人个人媒体库、博客与开放协议节点。

它提供预构建多架构 Docker 镜像（`ghcr.io/touched-page/touched-node:latest`，原生支持 `linux/amd64` 与 `linux/arm64`），默认内置嵌入式 **PGlite** 数据库——无需外置 PostgreSQL、无需 OAuth 登录，**核心服务端零外部目录 HTTP 出站请求**（纯本地 SQL 处理覆盖检查与入库，并输出内容哈希不可变 `/assets/app.<hash>.{css,js}`），可按需搭配独立开源的 [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) Worker（`CATALOG_EDGE_URL`）与原生 `/mcp` 服务端，开箱兼容桌面扩展与 Android 薄壳客户端，并可选开启免费云端桥接与独立节点直连。

<img src="/screenshots/zh/node-cloud-light.png" alt="touched-node 云端桥接与独立节点直连（浅色）" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/zh/node-cloud-dark.png" alt="touched-node 云端桥接与独立节点直连（深色）" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 1. 一键部署（Docker + 嵌入式 PGlite，推荐）

### 第一步：克隆仓库并准备持久化目录

容器默认以非 root UID `1000` 运行，请先准备本地数据目录：

```bash
git clone https://github.com/touched-page/touched-node.git
cd touched-node
mkdir -p data && chmod 700 data
sudo chown 1000:1000 data
```

### 第二步：配置 `.env` 并生成站长密钥 `OWNER_KEY`

`OWNER_KEY` 用于在 `/unlock` 页面解锁编辑权限，同时也是浏览器扩展与外部客户端的 Bearer 鉴权密钥（推荐以 `tp_live_` 开头）：

```bash
cp .env.example .env
printf 'OWNER_KEY=tp_live_%s\n' "$(openssl rand -hex 32)" >> .env
```

按需编辑 `.env` 中的标识、显示名、站点标题与对外 HTTPS 域名：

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

### 第四步：验证健康检查与开放协议

```bash
curl -s http://127.0.0.1:4411/healthz
# 预期返回：{"ok":true,"mode":"personal-node","storage":"pglite","cloudLinked":false}

curl -sI http://127.0.0.1:4411/touched.json | grep -iE 'HTTP/|access-control-allow-origin'
# 预期返回：HTTP/1.1 200 OK 与 access-control-allow-origin: *
```

打开 `http://127.0.0.1:4411/unlock` 输入 `OWNER_KEY` 即可进入编辑状态。访客无需登录即可只读浏览公开评价、随笔、`/rss.xml` 与 `/touched.json`；私密内容与归档条目不会对外暴露。

---

## 2. 配置 HTTPS 反向代理（Caddy 示例）

默认 Compose 仅监听宿主机回环地址 `127.0.0.1:4411`。公网部署时建议前置 Caddy（或 Nginx / Traefik）自动签发 HTTPS 证书，保留强随机 `OWNER_KEY`，切勿开启 `ALLOW_OPEN_LOCAL_WRITE`：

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

如果你更偏好独立 PostgreSQL，只要在 `.env` 中配置专属 `DATABASE_URL` 并重启，节点会自动切换存储引擎并幂等创建精简的 8 张单用户表，无需手工迁移：

```dotenv
DATABASE_URL=postgresql://user:password@ep-example.us-east-2.aws.neon.tech/personal_node?sslmode=require
```

或者启用 Compose 内置的 PostgreSQL 17 Profile：

```dotenv
POSTGRES_PASSWORD=请替换为强密码
DATABASE_URL=postgresql://personal_node:请替换为强密码@postgres:5432/personal_node
```

```bash
docker compose --profile postgres up -d --wait postgres
docker compose up -d node
```

重启后检查 `GET /healthz` 返回 `"storage":"postgres"` 即切换成功。请勿让多个独立节点共用同一个数据库。

---

## 4. 数据迁移、备份与镜像升级

### 从 `touched.page` 主站无损迁移

1. 在 `https://touched.page/settings` 点击 **导出全量备份**，保存 `touched-backup-<handle>.json`。
2. 解锁你的个人节点后，在 `/settings` 上传导入该 JSON，或使用命令行导入：

```bash
curl -X POST https://library.example.com/api/import \
  -H "Authorization: Bearer tp_live_你的OWNER_KEY" \
  -H "Content-Type: application/json" \
  --data-binary @touched-backup-handle.json
```

### PGlite 底层目录备份与镜像升级

```bash
# 先安全停止容器再打包数据目录
docker compose stop node
tar czf personal-node-data-$(date +%Y%m%d).tar.gz data
docker compose start node

# 拉取最新多架构镜像并平滑重启
docker compose pull && docker compose up -d
```

---

## 5. 可选云端桥接与独立节点直连

个人节点完全可以终身离线运行；如果你希望一边把主数据握在自己手里，一边体验主站的跨媒介发现与 WorkDB 多源聚合，随时可以打开节点的 **`/cloud`** 页面：

1. 在 `https://touched.page/settings` 创建一把包含 `read:self` 与 `mark:write` 权限的 `tp_live_...` API Key。
2. 在个人节点的 `/cloud` 页面填入 `https://touched.page` 与密钥，点击 **保存并连接**。
3. 点击 **立即同步** 推送本地记录并增量拉取跨设备元数据，随后即可在个人节点的 **`/discover`** 浏览「推荐」与「关注」流。
4. **主动开启独立节点直连（默认关闭）**：在 `/cloud` 底部的「独立节点直连」区域填入你的公开地址（如 `https://library.example.com/touched.json`）并开启公开展示。此后关注你的同好在浏览器中会直接拉取你的独立节点，自动用更新的直连记录替换云端旧缓存，若你的节点临时离线则无缝回退云端缓存；同时你的节点也会在本地记住关注同好的直连地址，即使未来断开云端连接，个人节点之间依然可以直接互通。

随时可在 `/cloud` 点击 **断开云端连接**——这只会清除已保存的云端密钥，不会修改或删除任何本地作品、随笔与主题清单。

---

## 6. 零外部目录出站架构、环境变量与公开接口

`touched-node` 核心服务端严格执行 **零外部目录 HTTP 出站**：

- **离线 / 默认模式（零外部配置）**：在 `/works/search` 中，浏览器直连开放 CORS API（**Bangumi、VNDB、iTunes / Apple Music、Google Books、AniList**）以及本地浏览器自备密钥（**TMDB / OMDb**）开箱可用；未配置 `CATALOG_EDGE_URL` 时，离线节点会静默跳过边缘数据源而绝不报错。
- **可选部署独立 [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge)（`CATALOG_EDGE_URL`）**：可通过 [一键部署到 Cloudflare Workers](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) 将 AGPL-3.0 边缘 Worker 部署到自己的 Cloudflare 账号（在 `ALLOWED_ORIGINS` 放行你的节点域名），并在 `.env` 配置 `CATALOG_EDGE_URL=https://catalog.example.com` 与共享 `CATALOG_EDGE_HMAC_SECRET`，即可在 `/works/search` 与 `/share` 启用 **15 个免密钥与中日韩书库联邦数据源**、**Steam / 站点 TMDB / IGDB** 及 **84 认证源粘贴链接提取（`/v1/extract`）**。

| 环境变量 | 说明 | 默认值 |
| --- | --- | --- |
| `OWNER_HANDLE` | 首次初始化时的站长标识（不含 `@`） | `owner` |
| `OWNER_DISPLAY_NAME` | 首次初始化时的显示名 | `owner` |
| `SITE_TITLE` | 自定义站点标题 | 空 |
| `OWNER_KEY` | 站长解锁、`/mcp` 与扩展 Bearer 密钥（推荐 `tp_live_` 前缀） | 空 |
| `ALLOW_OPEN_LOCAL_WRITE` | 是否允许免密写入（仅限完全隔离的本机回环测试） | `false` |
| `PGLITE_DATA_DIR` | 嵌入式 PGlite 目录（未设置 `DATABASE_URL` 时生效） | `/data/pglite` |
| `DATABASE_URL` | 外部 PostgreSQL 连接串（配置后优先于 PGlite） | 空 |
| `TOUCHED_PUBLIC_ORIGIN` | 对外公开 HTTPS 域名（用于 RSS、`touched.json` 与标准链接） | 自动推断 |
| `CATALOG_EDGE_URL` | 可选独立 [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) Worker 根域名（不含路径） | 空 |
| `CATALOG_EDGE_HMAC_SECRET` | 可选边缘签名密钥，用于校验 `catalogSig` | 空 |
| `BIND_IP` / `HOST_PORT` | Compose 宿主机监听 IP 与端口 | `127.0.0.1` / `4411` |
| `CLOUD_API_URL` / `CLOUD_API_KEY` | 可选预置云端桥接地址与密钥 | `https://touched.page` / 空 |

主要公开与工具端点：
- `GET /healthz` — 健康状态与存储引擎
- `GET /touched.json` 与 `GET /@<handle>/touched.json` — 开放协议（带 `Access-Control-Allow-Origin: *`）
- `GET /rss.xml` 与 `GET /@<handle>/rss.xml?scope=all|posts|reviews` — 标准 RSS
- `POST /mcp` — 原生 Streamable HTTP MCP 服务端（`Authorization: Bearer <OWNER_KEY>`）
- `GET /extension.zip` — 打包好的桌面浏览器扩展
