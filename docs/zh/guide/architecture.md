---
title: 系统架构与开源边界
description: 完整了解 touched.page 的四层拓扑、四层数据模型、透明 Open-Core 开源边界、隐私与 NSFW 工程底线，以及开放给社区的共建路线图。
---

# 系统架构与开源边界

这篇文档把 `touched.page` 生态的整体技术架构、分层开源协议（完整应用采用 **AGPL-3.0-only** + `NOTICE` 第 7(b) 条署名保留，协议/SDK/组件/规则商店/模板采用 **Apache-2.0** + `NOTICE`）、哪些由托管主站运维，以及保护隐私与数据主权的硬性工程底线全部摊开讲清楚。

---

## 1. 四层系统拓扑

整套生态从采集到消费，统一围绕跨平台可对齐的 **`namespace:externalId`** 作品来源键（如 `steam:632470`、`bangumi:400602`、`douban:6082808`）与稳定的随笔 **`slug`** 运转，因此自建节点、浏览器扩展、Android 客户端、独立前端与静态博客之间天然互通、零平台锁定。

<ArchitectureDiagram locale="zh" />

- **四通道采集与零出站目录层**：
  1. **浏览器直连开放 API**：`/works/search` 直接在浏览器内查询 **Bangumi**、**VNDB**、**iTunes / Apple Music**、**Google Books** 与 **AniList**（并支持仅存于本地浏览器的自备 **TMDB / OMDb** 密钥）。
  2. **边缘目录 Worker（`https://catalog.touched.page`，独立 AGPL-3.0 仓库 [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge)）**：承担非 CORS 与带密钥源检索（`Steam`、站点 `TMDB/IGDB`、回退搜索）、**15 个免密钥与中日韩书库联邦数据源**（`/v1/keyless/search`：**RanobeDB、成为小说家吧、Open Library、MangaUpdates、AniList、IMDb、MAL/Jikan、GOG、Apple Podcasts、MusicBrainz**，以及 **微信读书、起点、Naver Series、Novelpia、BookWalker**），以及覆盖 **84 个认证权威来源** 的三层防 SSRF 链接解析器（`GET`/`POST /v1/extract`，含全量 NeoDB 对齐站点、中日韩网文轻小说与书站、Galgame、播客 RSS XML 与 schema.org/OG），遇到 CF/登录墙诚实返回 `challenge_blocked` 并附带 10 分钟 HMAC-SHA256 `catalogSig` 签名。
  3. **可选人工伴侣采集端**：[`touched-page/extension`](https://github.com/touched-page/extension)（MV3 + [`extension-store`](https://github.com/touched-page/extension-store)）、[`touched-page/touched-android`](https://github.com/touched-page/touched-android)（`ACTION_SEND` + 端侧 `window.TouchedNative`）与 [`touched-page/mcp`](https://github.com/touched-page/mcp) 负责攻克 CF/登录墙站点与浏览时一键收录，通过作用域 `tp_live_...` Bearer 密钥写入主站或自建节点。
  4. **核心服务端零外部目录出站**：主站与 `touched-node` 服务端发出 **0 次外部目录 HTTP 请求**，仅提供纯本地 SQL 的 `POST /api/catalog/overlay`（`/works/catalog-overlay`）与带 HMAC 校验的 `POST /api/catalog/materialize`（`/works/catalog-materialize`），旧版代理搜索路由均返回 `410`；离线自建节点在未配置 `CATALOG_EDGE_URL` 时自动跳过边缘源，浏览器直连与自备密钥照常可用。
- **节点存储与实时同步层**：[`touched-page/touched-node`](https://github.com/touched-page/touched-node) 单容器内置嵌入式 **PGlite**（也支持外接 PostgreSQL），可通过 `CATALOG_EDGE_URL` 按需对接独立 [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge)，并可在 `/cloud` 可选桥接免费主站账号。托管主站提供本人专属鉴权 WebSocket（`/api/me/ws`），收到扩展、手机端或 MCP 新收录时静默局部热刷 `<main>`，保留滚动位置并在用户正在输入、弹窗开启或排榜未保存时自动挂起。
- **开放协议层（State Snapshot，不做事件溯源）**：每个公开空间输出带 `Access-Control-Allow-Origin: *` 的 `touched.json`（`touched.page/v1`）与 RSS；所有者随时导出 `following.opml`、`following.json` 与幂等恢复的 `touched.page/backup/v1`。我们刻意采用可编辑的状态快照模型以保留瞬时改档、设私密与完整撤回权（不推给用户私钥管理门槛），同时在协议层预留 `pubkey` / `relays` / `sig` 前向槽位。
- **消费与原生交互外壳层**：浏览器通过 CORS 直接拉取同好公开独立节点（零服务端 SSRF）并按时间智能去重；SSR 页面输出内容哈希不可变静态资源（`/assets/app.<hash>.{css,js}`，`Cache-Control: public, max-age=31536000, immutable`，HTML 体积缩减约 94–97%）；桌面端提供 96px 左侧玻璃档位轨的画廊胶囊排榜墙与随笔内嵌实时水合作品卡；移动端提供 0ms 软切页骨架屏、`/share` 链接自动提取与 iOS 二级钻取 `/settings`；[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) 部署零数据库 Vercel 站点；[`touched-page/mcp`](https://github.com/touched-page/mcp) 提供 12 个安全工具。

---

## 2. 四层数据模型、个人元数据覆盖与 WorkDB 共治

为了避免在「主记录」与「动态流水」之间制造双重真相，系统强制单一数据源：

| 层级 | 关系 | 关键字段与规则 |
| --- | --- | --- |
| **系统列表** | 单选互斥（7 个） | `ready`（收藏）、主观五档（`5`–`1`）、`archive`（归档：永久私密，绝不进入任何公开页、推荐流或 `touched.json`） |
| **自定义主题清单** | 多选共存（`<= 50`） | 可分享 `/t/:topicId` 片单，支持三态可见性（公开 / 仅凭链接 / 私密）、主题专属 `topicScore`（`1`–`5`）与 `contextNote`，绝不覆盖全局评分，也绝不自动拷贝进 `#标签` |
| **个人 `#标签`** | 多选共存（每作 `<= 50`） | 纯个人视角元数据（`#CRPG`、`#肉鸽`、`#对话树`）；仅当同一作品有 `>= 3` 名合资格用户独立标出时，`/works/:id` 才汇聚展示最多 5 个社区多数共识 `#标签` |
| **自由状态** | 自由文本（`<= 120` 字） | 用自然语言记录进度，绝不映射为僵硬的 `watching/dropped` 枚举 |

**全站严格收敛为两个内容概念**：
- **评价（`Reviews`）**：直接挂在 `(用户, 作品)` 主记录上（`rating`、`summaryNote`、`statusText`、`visibility`、`updatedAt`）。所有公开读路径（`/works/:id`、发现首页、`/@handle`、`touched.json`、`rss.xml`）**严格要求 `1..5` 档位评分**（`rating BETWEEN 1 AND 5`、`visibility = 'public'` 且非 `ready`/`archive`）；未打分 `ready` 收藏即使填了草稿笔记也仅静默留在本人媒体库内。
- **随笔（`Posts`）**：必须带标题的 Markdown 长文，可关联 `0–N` 部跨媒介作品，评论区默认开放，正文内嵌的 `<touched-work-card>` 在渲染时自动水合同步最新档位、状态与个人封面覆盖。

### 个人元数据覆盖与 WorkDB 写时共识
- **个人元数据覆盖（`/@:handle/works/:id/edit?tab=media`）**：仅本人已入库作品可编辑 Tab 3「媒体」，覆盖 `customTitle`、`customCategory`、`customSubtype`、`customCreator`、`customReleaseYear`、`customCoverUrl`、`customBackdropUrl` 与 `customNsfw`（含多源封面拾取器），仅在本人空间与 `/t/:id` 生效，公共作品页与发现流保持全局规范数据。
- **两级写时共识与可逆 `work_revisions`**：合资格账户（`>= 3` 部非归档作品）在 `< 2ms` 内无外部调用完成公共条目治理：**简单多数（`> 50%`，最少 `3` 人，`< 40%` 迟滞回退）** 决定社区 `is_nsfw`（成人命名空间 `erogamescape`、`fanza`、`getchu`、`dlsite` 永久锁定 `true`）；**绝对多数（`>= 2/3`，最少 `3` 人）** 决定跨源认证合并、未认证元信息自愈与共享 `titles_i18n` 别名准入。
- **个人孤岛自动清理 vs 休眠认证条目**：移出个人库时，无引用关系的未认证个人孤岛会被事务级清理；只要存在任一认证 `source_refs` 或合并入边指针，作品将作为休眠认证条目保留（搜索不可见，原链接可达，再次入库复用原 ID）。拆分来源时从该来源自身的 `rawMetadata` 快照还原提取信息。

---

## 3. 透明的 Open-Core 开源边界

我们划出清晰、可预期的分层开源边界——完整应用以 **AGPL-3.0-only + `NOTICE`（第 7(b) 条合理署名保留）** 开源，协议、SDK、组件、规则商店与前端模板以 **Apache-2.0 + `NOTICE`** 开源：

| 组件 | 协议与范围 | 包含能力 | 划分原因 |
| --- | --- | --- | --- |
| **`touched-node`** | **AGPL-3.0-only + NOTICE** | 完整单人个人媒体库、博客、五档排榜、海报工作室、嵌入式 PGlite / PostgreSQL、云端桥接、节点直连、内置 `/mcp` 与全量备份导入 | 保证个人数据终身自治、零出站核心服务与离线可用，同时保留合理署名 |
| **`catalog-edge`** | **AGPL-3.0-only + NOTICE** | 独立 Cloudflare Worker（一键部署）：84 认证源 `/v1/extract`、15 个免密钥与中日韩书库源及 10 分钟 HMAC `catalogSig` 签名 | 保持核心服务零外部目录出站，且解析逻辑完全公开可审计 |
| **`extension`** | **AGPL-3.0-only + NOTICE** | 可选 MV3 浏览器扩展、12 站点官方规则包（`v1.2.0` 含声明式安全 `badge` 徽标）与声明式 `site-rules/v1` 引擎 | 采集逻辑完全可审计，任何人都能按需扩展站点覆盖 |
| **`touched-android`** | **AGPL-3.0-only + NOTICE** | Android WebView 薄壳、`ACTION_SEND` 清洗器、带公网 IP 守卫的 `window.TouchedNative` 桥接、节点切换器 | 权限极简透明（仅需 `INTERNET`），原生支持自建节点 |
| **`touched-frontend`** | **Apache-2.0 + NOTICE** | Vercel 零数据库博客与媒体库前端模板 + 独立 `<touched-work-card>` Web Component | 让前端外观与独立域名完全脱离中心托管，自由二次开发 |
| **`extension-store`** | **Apache-2.0 + NOTICE** | 社区声明式站点规则注册表（`registry.json`）与自动 ReDoS / 徽标 / Schema 校验脚本 | 任何人都能用 10 行 JSON PR 扩充支持站点 |
| **`mcp`** | **Apache-2.0 + NOTICE** | 官方 MCP 服务端（远程 Streamable HTTP `/mcp` + 本地 `stdio` CLI），提供 12 个工具、强制私密 `draft_post` 与防 SSRF `read_public_node` | 让 AI 安全读取真实品味并辅助起草，杜绝越权公开与平台锁定 |
| **`touched.json v1` 与文档** | **Apache-2.0 + NOTICE** | 公开 JSON 协议、NIP-36 NSFW 约定、OPML 2.0、备份格式与在线交互式校验器（`touched-page.github.io`、`.github`） | 让任意静态博客、Cloudflare Worker 或自研后端都能自由接入网络 |
| **托管主站 `touched.page`** | **托管多租户服务** | 多用户 OAuth 匿名建号、反滥用风控、公共 WorkDB 运营去重与跨用户白盒品味发现流 | 承担公共发现与运维成本，同时随时允许用户一键完整迁出 |

托管主站上的任何用户都可随时下载全量备份（`GET /api/me/export.json`）与订阅清单（`GET /api/me/following.opml`），几分钟内迁至自己的 `touched-node`。

---

## 4. 硬性工程底线（隐私、安全与 NSFW）

1. **外部 OAuth、匿名邀请码与账户主权护栏**：GitHub / Linux.DO OAuth、邮箱与匿名邀请码（`invite_codes`）仅用于登录鉴权与反滥用，绝不自动抄录外部用户名、头像与主页；外部账号徽章与个人博客外链默认关闭。OAuth 解绑强制二次确认并对唯一登录方式返回 `409` 防锁死；修改 `@handle` 走独立确认弹窗并设 7 天冷却；`defaultWorkVisibility` 允许用户自定新入库作品默认「公开」或「私密」。
2. **NSFW 文本与媒体彻底分离（Option A + NIP-36）**：
   - 标记 NSFW 的作品封面与背景图**绝不经过 `/api/proxy/image` 代理**、**绝不落盘缓存在服务器**、**绝不出现在 `og:image` / `twitter:image` 分享预览中**（含站内目录搜索封面回退链）。
   - 未登录访客的首页与搜索严格屏蔽 NSFW 条目；登录用户在设置页自由切换「隐藏」「模糊（默认）」「显示」。
   - 公开 `touched.json` 按 NIP-36 约定输出 `"contentWarning": "nsfw"`（安全内容省略该字段），供跨节点浏览器端按读者偏好安全渲染。
3. **跨节点阅读零 SSRF**：外部节点订阅与主动开启的独立节点直连全部在读者浏览器内直连完成（`mode: "cors"`、`credentials: "omit"`、安全 DOM 文本渲染），服务端从不代用户请求不受信任的外部 URL。
4. **非对抗性交互默认**：评价关闭评论区（`403`）杜绝「评分出警」；同日纯打分自动折叠；静音列表（`user_mutes`）永久仅本人可见且仅随鉴权全量备份迁移。
5. **84 认证公开域名门控、官方标准圆标与私密起草守卫**：个人库允许私密保存和导出任意 `https://` 外链，但公开作品页、访客媒体库、`touched.json`、`<touched-work-card>` 与公共 WorkDB 聚合仅输出和合并 **84 个认证权威来源**，并由 `site-rules/v1` 安全 `badge` 与 Simple Icons 官方矢量标 / 饱满几何字标（`VN`、`ES`、`DL`）统一驱动；MCP `draft_post` 强制保存为 `visibility: "private"` 草稿。

---

## 5. 共建路线图（已上线 · 进行中 · 欢迎认领）

| 方向 | 当前状态 | 欢迎社区参与的具体切入点 |
| --- | --- | --- |
| **单容器 `touched-node` 与 `catalog-edge`** | 已上线 | 补充群晖 / Unraid / Coolify / NixOS / Fly.io 部署模板，或为独立 [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) 扩充新提取器与免密钥目录源 |
| **声明式 `site-rules/v1` 与 12 站点入门包** | 已上线 | 向 [`extension-store`](https://github.com/touched-page/extension-store) 提交新站点规则 PR（可直接在 [在线规则包校验器](/zh/guide/extension#在线规则包校验与-url-测试器) 调试） |
| **开放协议 `touched.json v1` 与全量备份 / OPML** | 已上线 | 开发 `astro-touched-json`、`hugo-touched-feed` 插件或 Go / Rust / Python 适配器（可直接在 [在线协议演练场](/zh/guide/protocol#在线协议校验与预览演练场) 检验） |
| **零数据库 `touched-frontend` 与 `<touched-work-card>`** | 已上线 | 设计杂志风、极简文字风或海报墙前端主题，扩展卡片组件样式 |
| **官方 MCP 服务端（`touched-page/mcp` + `/mcp`）** | 已上线 | 构建跨媒介推荐工作流、阅读清单自动化脚本与 AI 协作提示词（详见 [AI 与 MCP 接入](/zh/guide/mcp)） |
| **歌单式分享主题页（`/t/:topicId`）与三态可见性** | 已上线 | 支持公开 / 仅凭链接 / 私密主题清单，2×2 安全封面拼接与无刷新「列表 / 排榜」切换 |
| **Android 薄壳客户端（`v0.1.0-preview.1` APK）** | 进行中 | 为更多读书/影音/播客 App 扩充 `ShareUrlExtractor` 分享文案清洗规则、优化平板与手势体验 |
| **跨平台历史记录迁移工具** | 开放认领 | 编写离线转换脚本，将豆瓣、Steam、Letterboxd、Goodreads、Bangumi 历史导出转为 `touched.page/backup/v1` |
| **可选加密身份签名（`pubkey` / `sig`）** | 开放讨论 | 探索兼容 `touched.page/v1` 的轻量可选签名校验，衔接更松散的中继网络 |

准备好动手了吗？查看 **[参与共建指南](/zh/guide/contributing)**，或直接在文档页体验 **[在线协议演练场](/zh/guide/protocol#在线协议校验与预览演练场)** 与 **[规则包校验器](/zh/guide/extension#在线规则包校验与-url-测试器)**。
