# 快速开始

使用 `touched.page` 有三种方式，三者共用同一套全量备份与开放协议格式——你可以今天先在主站记几部作品，将来随时无损迁到自己的服务器。

| 方式 | 适合人群 | 上手耗时 | 数据存储位置 |
| --- | --- | --- | --- |
| **1. 主站云端**（`https://touched.page`） | 零运维、即刻体验跨媒介发现与 WorkDB 多源聚合 | 30 秒 | 云端托管 + 一键 JSON/OPML 全量导出 |
| **2. 自建单人节点**（`touched-node`） | 希望数据完全落在自己的 VPS / NAS / 家庭服务器 | 3 分钟 | 宿主机磁盘（嵌入式 PGlite 或外接 PostgreSQL） |
| **3. 零数据库自定义前端**（`touched-frontend`） | 想要独立域名与自由排版，但不愿维护数据库 | 2 分钟 | 服务端通过 API Key 拉取主站或自建节点数据 |

---

## 方式一：直接使用 `https://touched.page`（30 秒）

1. 访问 **[https://touched.page/login](https://touched.page/login)**，通过 GitHub、Linux.DO 或邮箱登录（支持匿名邀请码解锁，绝不破坏默认匿名性）。
2. 首次登录会进入 `/onboarding` 自主设定独立的 `@handle` 与展示名；系统绝不抄录外部 OAuth 的用户名、头像或主页链接，你也可以随时在 `/settings` 调整新作品的 **默认可见性**（公开或私密）。
3. **无需安装任何浏览器扩展**即可立刻入库：点击媒体库右上角 **`+`** 或访问 **`/works/search`**，直接粘贴 **84 个认证权威来源** 的作品链接（由 `https://catalog.touched.page/v1/extract` 自动解析），或检索 **10 个免密钥联邦源 + 浏览器直连开放 API**（RanobeDB、Open Library、IMDb、AniList、MusicBrainz、GOG、Bangumi、VNDB、Steam、Apple Music、Google Books），手机端还可通过 PWA **`/share`** 粘贴链接直收；仅遇 CF/登录墙或想浏览时一键收录，再按需配合 **[浏览器扩展](/zh/guide/extension)** 与 **[Android 薄壳客户端（`touched`）](/zh/guide/android)**。
4. 回到首页 `/`（「推荐」栏）即可看到带白盒品味交集理由的跨媒介内容（流顶随时可一键关闭「个性化」）；进入个人空间 **`库`**（`/@handle?tab=library`）即可建立可分享 `/t/:id` 主题清单、自定义 Tab 3 元数据覆盖与画廊胶囊五档排榜。

---

## 方式二：三分钟自建 `touched-node`

官方预构建多架构 Docker 镜像（`linux/amd64`、`linux/arm64`）默认内置嵌入式 **PGlite**，单容器直接起跑，不需要额外部署 PostgreSQL。

```bash
git clone https://github.com/touched-page/touched-node.git
cd touched-node
mkdir -p data && chmod 700 data && sudo chown 1000:1000 data

cp .env.example .env
printf 'OWNER_KEY=tp_live_%s\n' "$(openssl rand -hex 32)" >> .env

docker compose up -d
```

验证服务健康与开放协议：

```bash
curl -s http://127.0.0.1:4411/healthz
# {"ok":true,"mode":"personal-node","storage":"pglite","cloudLinked":false}

curl -sI http://127.0.0.1:4411/touched.json | grep -iE 'HTTP/|access-control-allow-origin'
```

打开 `http://127.0.0.1:4411/unlock`，输入 `.env` 里的 `OWNER_KEY` 即可进入编辑状态。完整部署（Caddy HTTPS 反向代理、外接 PostgreSQL、云端桥接与节点直连）请阅读 **[自建部署指南](/zh/guide/self-hosting)**。

---

## 方式三：一键部署零数据库 Vercel 独立前端

如果你已经在使用 `touched.page` 或 `touched-node`，只想要一个独立域名、样式任你魔改的个人站点：

1. 在主站 `/settings` 生成一把带 `read:self` 权限的 `tp_live_...` API Key（对接自建节点则直接使用节点 `.env` 中的 `OWNER_KEY`）。
2. 从 **[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)** 一键部署到 Vercel，配置两个服务端环境变量（切勿加客户端公开前缀）：
   - `TOUCHED_API_KEY`：你的 `tp_live_...` 密钥
   - `TOUCHED_API_BASE_URL`：`https://touched.page` 或你的自建节点域名

详情与独立作品卡片嵌入方式见 **[自定义前端与外链卡片](/zh/guide/frontend)**。

---

## 主站与自建节点随时无损互迁

主站与 `touched-node` 完整兼容 `touched.page/backup/v1` 备份协议：

- **导出**：进入 `/settings` 点击 **导出全量备份**（`GET /api/me/export.json`）
- **导入**：在目标站点的 `/settings` 点击 **导入备份 JSON**（`POST /api/me/import`）

导入天然幂等：重复导入会自动按作品来源键与 `slug` 合并记录、主题清单、标签、随笔与私密静音列表，不会产生重复数据。
