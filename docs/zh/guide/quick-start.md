# 快速开始

使用 `touched.page` 有三种方式，三者共用同一套备份与开放格式——你可以今天先在主站记几部作品，将来随时无损迁到自己的服务器。

| 方式 | 适合人群 | 上手耗时 | 数据存储位置 |
| --- | --- | --- | --- |
| **1. 线上主站**（`https://touched.page`） | 免运维、立刻体验跨媒介同好发现 | 30 秒 | 云端托管 + 一键导出 JSON/OPML |
| **2. 自建单人节点**（`touched-node`） | 希望数据完全保存在自己的 VPS / NAS / 家庭服务器 | 3 分钟 | 自己的硬盘（内置本地库或 PostgreSQL） |
| **3. Vercel 独立前端**（`touched-frontend`） | 想要独立域名与自由排版，不想维护数据库 | 2 分钟 | 服务端通过 API 密钥读取主站或自建节点 |

---

## 方式一：直接使用 `https://touched.page`（30 秒）

1. 访问 **[https://touched.page/login](https://touched.page/login)** 登录。
2. 首次登录时自主设定独立的 `@handle` 与显示名；系统不会复制你的外部账号资料，你也可以在 `/settings` 选择新入库作品默认公开还是私密。
3. 无需先装任何扩展即可添加作品：点击媒体库里的 **`+`**（或访问 **`/works/search`**），直接粘贴数十个常见游戏、影视、动画、书籍与音乐站点的链接（含 Xbox 与 NeoDB）、站内搜索，或点击 **从外站挑选** 浏览并导入自己的公开 **Bangumi / AniList** 收藏（完整站点见 **[支持站点](/zh/guide/supported-sites)**）。手机端可在 **`/share`** 粘贴链接，也可按需安装 **[浏览器扩展](/zh/guide/extension)** 与覆盖五端的 **[`touched` 客户端](/zh/guide/app)**（Windows、macOS、Linux、Android、iOS）。
4. 回到首页 `/` 即可看到带清晰推荐理由的动态流（顶部随时可一键关闭个性化），或进入自己的 **`库`** 整理自定义主题与五档排榜。

---

## 方式二：三分钟自建 `touched-node`

官方多架构 Docker 镜像（`linux/amd64`、`linux/arm64`）默认自带本地数据库，单容器即可运行，不需要额外安装 PostgreSQL。

```bash
git clone https://github.com/touched-page/touched-node.git
cd touched-node
mkdir -p data && chmod 700 data && sudo chown 1000:1000 data

cp .env.example .env
printf 'OWNER_KEY=tp_live_%s\n' "$(openssl rand -hex 32)" >> .env

docker compose up -d
```

验证服务是否启动成功：

```bash
curl -s http://127.0.0.1:4411/healthz
curl -sI http://127.0.0.1:4411/touched.json | grep -iE 'HTTP/|access-control-allow-origin'
```

打开 `http://127.0.0.1:4411/unlock`，输入 `.env` 里的 `OWNER_KEY` 即可开始编辑。配置 HTTPS 反向代理、外接 PostgreSQL、云端同步与节点直连见 **[自建部署指南](/zh/guide/self-hosting)**。

---

## 方式三：部署自己的 Vercel 前端站点

已经在使用 `touched.page` 或 `touched-node`，想用自己的域名和自定义样式？

1. 在 `/settings` 生成一把只读 `tp_live_...` API 密钥（`read:self`），对接自建节点则使用 `OWNER_KEY`。
2. 从 **[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)** 部署到 Vercel，配置两个服务端环境变量：
   - `TOUCHED_API_KEY`：你的 `tp_live_...` 密钥（不会暴露给浏览器）
   - `TOUCHED_API_BASE_URL`：`https://touched.page` 或你的自建节点域名

更多自定义与 `<touched-work-card>` 嵌入方法见 **[自定义前端与外链卡片](/zh/guide/frontend)**。

---

## 主站与自建节点随时无损互迁

主站与 `touched-node` 使用同一套备份格式：

- **导出**：设置页 → **导出全量备份**（`GET /api/me/export.json`）
- **导入**：目标站点的设置页 → **导入备份 JSON**（`POST /api/me/import`）

重复导入会自动安全合并作品、评分、主题清单、标签、随笔与私密静音列表，不会产生重复记录。
