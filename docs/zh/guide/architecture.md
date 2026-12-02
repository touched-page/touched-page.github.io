---
title: 系统架构与开源边界
description: 完整了解 touched.page 的四层拓扑、四层数据模型、透明 Open-Core 开源边界、隐私与 NSFW 工程底线，以及开放给社区的共建路线图。
---

# 系统架构与开源边界

这篇文档把 `touched.page` 生态的整体技术架构、哪些能力以 MIT 协议完全开源、哪些由托管主站运维，以及保护隐私与数据主权的硬性工程底线全部摊开讲清楚。

---

## 1. 四层系统拓扑

整套生态从采集到消费，统一围绕跨平台可对齐的 **`namespace:externalId`** 作品来源键（如 `steam:632470`、`bangumi:400602`、`douban:6082808`）与稳定的文章 **`slug`** 运转，因此自建节点、浏览器扩展、Android 客户端、独立前端与静态博客之间天然互通、零平台锁定。

<ArchitectureDiagram locale="zh" />

- **采集与站内联邦目录层**：站内 **联邦目录搜索**（`/works/search` 与 `+ 添加作品`）直连官方公开 API（**Bangumi、Steam、VNDB、iTunes / Apple Music、Google Books**，可选 **TMDB / IGDB**），配 4 层韧性保护（令牌桶限流 + 60 秒熔断 + Singleflight 并发合并 + 24 小时 LRU 缓存 + 两级封面回退）并采用一键懒写入 WorkDB。桌面扩展 [`touched-page/extension`](https://github.com/touched-page/extension)（Manifest V3 + [`extension-store`](https://github.com/touched-page/extension-store)）与 [`touched-page/touched-android`](https://github.com/touched-page/touched-android)（`ACTION_SEND` + 端侧 `window.TouchedNative`）共用作用域 `tp_live_...` Bearer 密钥写入主站或自建节点。
- **节点存储与实时同步层**：[`touched-page/touched-node`](https://github.com/touched-page/touched-node) 单容器内置嵌入式 **PGlite**（也支持外接 PostgreSQL），可在 `/cloud` 可选桥接免费主站账号。托管主站提供本人专属鉴权 WebSocket（`/api/me/ws`），收到扩展、手机端或 MCP 新收录时静默局部热刷 `<main>`，保留滚动位置并在用户正在输入、弹窗开启或排榜未保存时自动挂起。
- **开放协议层（State Snapshot，不做事件溯源）**：每个公开空间输出带 `Access-Control-Allow-Origin: *` 的 `touched.json`（`touched.page/v1`）与 RSS；所有者随时导出 `following.opml`、`following.json` 与幂等恢复的 `touched.page/backup/v1`。我们刻意采用可编辑的状态快照模型以保留瞬时改档、设私密与完整撤回权（不推给用户私钥管理门槛），同时在协议层预留 `pubkey` / `relays` / `sig` 前向槽位。
- **消费与原生交互外壳层**：浏览器通过 CORS 直接拉取同好公开独立节点（零服务端 SSRF）并按时间智能去重；Web 客户端提供 0ms 软切页骨架屏、移动端 `/settings` iOS 二级钻取卡片、纯净碳黑画廊（`#09090B`）+ 瓷白亮色（`#F4F5F8`，配 `tp_theme` SSR Cookie 与 `color-scheme: only light`）；[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) 部署零数据库 Vercel 站点与 `<touched-work-card>`；[`touched-page/mcp`](https://github.com/touched-page/mcp) 提供 12 个安全工具。

---

## 2. 四层数据模型与「1 人 × 1 作品 = 1 评价」

为了避免在「主记录」与「动态流水」之间制造双重真相，系统强制单一数据源：

| 层级 | 关系 | 关键字段与规则 |
| --- | --- | --- |
| **系统列表** | 单选互斥（7 个） | `ready`（收藏）、主观五档（`5`–`1`）、`archive`（归档：永久私密，绝不进入任何公开页、推荐流或 `touched.json`） |
| **自定义主题清单** | 多选共存（`<= 50`） | 可分享 `/t/:topicId` 片单，支持三态可见性（公开 / 仅凭链接 / 私密）、主题专属 `topicScore`（`1`–`5`）与 `contextNote`，绝不覆盖全局评分 |
| **作品标签** | 多选共存（每作 `<= 50`） | 跨媒介轻量视角标签（`#CRPG`、`#肉鸽`、`#对话树`） |
| **自由状态** | 自由文本（`<= 120` 字） | 用自然语言记录进度，绝不映射为僵硬的 `watching/dropped` 枚举 |

**全站严格收敛为两个内容概念**：
- **评价（`Reviews`）**：直接挂在 `(用户, 作品)` 主记录上（`rating`、`summaryNote`、`statusText`、`visibility`、`updatedAt`）。所有读路径（`/works/:id`、发现首页、个人空间、`touched.json`、`rss.xml`）均直接读取公开、非归档且已打分或有评语的记录；静默未评收藏永不外泄。
- **随笔（`Posts`）**：必须带标题的 Markdown 长文，可关联 `0–N` 部跨媒介作品，评论区默认开放。

---

## 3. 透明的 Open-Core 开源边界

我们划出清晰、可预期的边界——凡是关乎个人数据主权、采集、迁移与独立部署的能力全部以 MIT 协议开源：

| 组件 | 协议与范围 | 包含能力 | 划分原因 |
| --- | --- | --- | --- |
| **`touched-node`** | **MIT 开源** | 完整单人个人媒体库、博客、五档排榜、海报工作室、嵌入式 PGlite / PostgreSQL、云端桥接、节点直连、全量备份导入 | 保证个人数据终身自治与离线可用 |
| **`touched-frontend`** | **MIT 开源** | Vercel 零数据库博客与媒体库前端模板 + 独立 `<touched-work-card>` Web Component | 让前端外观与独立域名完全脱离中心托管 |
| **`extension` 与 `extension-store`** | **MIT 开源** | MV3 浏览器扩展、12 站点官方规则包（`v1.2.0` 含声明式安全 `badge` 徽标）、声明式 `site-rules/v1` 引擎、社区索引与 ReDoS/Schema 校验脚本 | 采集逻辑完全可审计，任何人都能用 10 行 JSON PR 扩充支持站点 |
| **`touched-android`** | **MIT 开源** | Android WebView 薄壳、`ACTION_SEND` 清洗器、带公网 IP 守卫的 `window.TouchedNative` 桥接、节点切换器 | 权限极简透明（仅需 `INTERNET`），原生支持自建节点 |
| **`mcp`** | **MIT 开源** | 官方 MCP 服务端（远程 Streamable HTTP `/mcp` + 本地 `stdio` CLI），提供 12 个工具、强制私密 `draft_post` 与防 SSRF `read_public_node` | 让 AI 安全读取真实品味并辅助起草，同时杜绝越权公开与平台锁定 |
| **`touched.json v1` 与文档** | **MIT 开源** | 公开 JSON 协议、NIP-36 NSFW 约定、OPML 2.0、备份格式与在线交互式校验器 | 让任意静态博客、Cloudflare Worker 或自研后端都能 5 分钟入网 |
| **托管主站 `touched.page`** | **托管多租户服务** | 多用户 OAuth 匿名建号、反滥用风控、公共 WorkDB 运营去重与跨用户白盒品味发现流 | 承担公共发现与运维成本，同时随时允许用户一键完整迁出 |

托管主站上的任何用户都可随时下载全量备份（`GET /api/me/export.json`）与订阅清单（`GET /api/me/following.opml`），几分钟内迁至自己的 `touched-node`。

---

## 4. 硬性工程底线（隐私、安全与 NSFW）

1. **外部 OAuth 仅作凭据与账户主权护栏**：GitHub / Linux.DO 与邮箱仅用于登录鉴权与防滥用，绝不自动抄录外部用户名、头像与主页；外部账号徽章与个人博客外链默认关闭。OAuth 解绑强制二次确认并对唯一登录方式返回 `409` 防锁死；修改 `@handle` 走独立确认弹窗并设 7 天冷却；`defaultWorkVisibility` 允许用户自定新入库作品默认「公开」或「私密」。
2. **NSFW 文本与媒体彻底分离（Option A + NIP-36）**：
   - 标记 NSFW 的作品封面与背景图**绝不经过 `/api/proxy/image` 代理**、**绝不落盘缓存在服务器**、**绝不出现在 `og:image` / `twitter:image` 分享预览中**（含站内目录搜索封面回退链）。
   - 未登录访客的首页与搜索严格屏蔽 NSFW 条目；登录用户在设置页自由切换「隐藏」「模糊（默认）」「显示」。
   - 公开 `touched.json` 按 NIP-36 约定输出 `"contentWarning": "nsfw"`（安全内容省略该字段），供跨节点浏览器端按读者偏好安全渲染。
3. **跨节点阅读零 SSRF**：外部节点订阅与主动开启的独立节点直连全部在读者浏览器内直连完成（`mode: "cors"`、`credentials: "omit"`、安全 DOM 文本渲染），服务端从不代用户请求不受信任的外部 URL。
4. **非对抗性交互默认**：评价关闭评论区（`403`）杜绝「评分出警」；同日纯打分自动折叠；静音列表（`user_mutes`）永久仅本人可见且仅随鉴权全量备份迁移。
5. **认证公开域名门控、官方标准圆标与私密起草守卫**：个人库允许私密保存和导出任意 `https://` 外链，但公开作品页、访客媒体库、`touched.json`、`<touched-work-card>` 与公共 WorkDB 聚合仅输出和合并认证白名单域名，并由 `site-rules/v1` 安全 `badge` 与 Simple Icons 官方矢量标 / 饱满几何字标（`VN`、`ES`、`DL`）统一驱动；MCP `draft_post` 强制保存为 `visibility: "private"` 草稿。

---

## 5. 共建路线图（已上线 · 进行中 · 欢迎认领）

| 方向 | 当前状态 | 欢迎社区参与的具体切入点 |
| --- | --- | --- |
| **单容器 `touched-node`（PGlite/PG + 云端桥接 + 节点直连）** | 已上线 | 补充群晖 / Unraid / Coolify / NixOS / Fly.io 部署模板、大库导入性能优化 |
| **声明式 `site-rules/v1` 与 12 站点入门包** | 已上线 | 向 [`extension-store`](https://github.com/touched-page/extension-store) 提交新站点规则 PR（可直接在 [在线规则包校验器](/zh/guide/extension#在线规则包校验与-url-测试器) 调试） |
| **开放协议 `touched.json v1` 与全量备份 / OPML** | 已上线 | 开发 `astro-touched-json`、`hugo-touched-feed` 插件或 Go / Rust / Python 适配器（可直接在 [在线协议演练场](/zh/guide/protocol#在线协议校验与预览演练场) 检验） |
| **零数据库 `touched-frontend` 与 `<touched-work-card>`** | 已上线 | 设计杂志风、极简文字风或海报墙前端主题，扩展卡片组件样式 |
| **官方 MCP 服务端（`touched-page/mcp` + `/mcp`）** | 已上线 | 构建跨媒介推荐工作流、阅读清单自动化脚本与 AI 协作提示词（详见 [AI 与 MCP 接入](/zh/guide/mcp)） |
| **歌单式分享主题页（`/t/:topicId`）与三态可见性** | 已上线 | 支持公开 / 仅凭链接 / 私密主题清单，2×2 安全封面拼接与无刷新「列表 / 排榜」切换 |
| **Android 薄壳客户端（`v0.1.0-preview.1` APK）** | 进行中 | 为更多读书/影音/播客 App 扩充 `ShareUrlExtractor` 分享文案清洗规则、优化平板与手势体验 |
| **跨平台历史记录迁移工具** | 开放认领 | 编写离线转换脚本，将豆瓣、Steam、Letterboxd、Goodreads、Bangumi 历史导出转为 `touched.page/backup/v1` |
| **可选加密身份签名（`pubkey` / `sig`）** | 开放讨论 | 探索兼容 `touched.page/v1` 的轻量可选签名校验，衔接更松散的中继网络 |

准备好动手了吗？查看 **[参与共建指南](/zh/guide/contributing)**，或直接在文档页体验 **[在线协议演练场](/zh/guide/protocol#在线协议校验与预览演练场)** 与 **[规则包校验器](/zh/guide/extension#在线规则包校验与-url-测试器)**。
