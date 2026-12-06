---
title: 系统架构与开源边界
description: 了解 touched.page 的整体结构、数据模型、透明 Open-Core 开源边界、隐私与安全原则，以及社区共建方向。
---

# 系统架构与开源边界

这篇文档说明 `touched.page` 生态各部分如何协同工作、哪些部分以 **AGPL-3.0-only** 与 **Apache-2.0** 协议开源、哪些由托管主站维护，以及保护用户隐私与数据主权的核心底线。

---

## 1. 整体结构

整个生态统一围绕跨平台通用的作品来源键（`namespace:externalId`，如 `steam:632470`、`bangumi:400602`、`douban:6082808`）与稳定的随笔标识运转，因此自建节点、浏览器扩展、手机客户端、独立前端和静态博客之间天然互通、没有平台锁定。

<ArchitectureDiagram locale="zh" />

- **采集与目录层**：
  1. **浏览器直连开放目录**：`/works/search` 直接在浏览器中查询 Bangumi、VNDB、iTunes / Apple Music、Google Books 与 AniList 等开放接口（并支持本地填写个人 TMDB / OMDb 密钥）。
  2. **独立目录解析 Worker（[`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge)）**：轻量 Cloudflare Worker，负责多源公开目录搜索以及数十个常见站点的粘贴链接元数据提取，仅返回结构化 JSON，遇到登录墙或人机验证时直接停止。
  3. **可选伴侣客户端**：[`touched-page/touched-app`](https://github.com/touched-page/touched-app)（覆盖 Windows、macOS、Linux、Android、iOS 的全平台客户端）、[`touched-page/extension`](https://github.com/touched-page/extension)（搭配 [`extension-store`](https://github.com/touched-page/extension-store)）与 [`touched-page/mcp`](https://github.com/touched-page/mcp)，分别负责离线阅读与本地游戏扫描、移动端系统分享入库、需登录站点一键收录以及 AI 助手接入。
  4. **核心服务不外发目录请求**：核心应用服务端不对外请求外部目录接口，让离线自建节点保持干净轻量。
- **个人节点与实时更新**：[`touched-page/touched-node`](https://github.com/touched-page/touched-node) 单容器运行，默认自带本地数据库（也可切换外接 PostgreSQL），可按需搭配自己的 `catalog-edge` Worker，或在 `/cloud` 可选同步免费主站账号。在主站浏览本人空间时，来自扩展、手机或 MCP 的新记录会自动局部刷新，不打断正在进行的输入或排榜。
- **开放协议与数据迁移**：公开空间输出带跨域许可的 `touched.json`（`touched.page/v1`）与标准 RSS；所有者随时导出 `following.opml`、`following.json` 与全量备份 `touched.page/backup/v1`。我们采用直观可编辑的状态快照模型，让改档、切私密和撤回即刻生效，无需普通用户管理私钥，同时预留面向未来的签名扩展位。
- **多端消费与嵌入**：外部 `touched.json` 与同好独立节点全部由读者浏览器直接读取；[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) 可零数据库部署定制 Vercel 博客；[`touched-page/mcp`](https://github.com/touched-page/mcp) 支持远程 `/mcp` 或本地 CLI 接入 AI 客户端。

---

## 2. 数据模型、个人定制与公共目录

每一条「人—作品」记录保持 **单一数据源**：

| 层级 | 关系 | 说明 |
| --- | --- | --- |
| **系统列表** | 单选互斥（7 个） | `收藏`（未打分）、主观五档（`5`–`1`）、`归档`（永久私密，不进入任何公开页、发现流或 `touched.json`） |
| **自定义主题清单** | 多选共存（最多 50 个） | 可分享的 `/t/:topicId` 片单，支持公开、仅凭链接或私密可见性，以及独立的主题评分与备注，不影响全局评分和个人标签 |
| **个人 `#标签`** | 多选共存（每作最多 50 个） | 个人分类标签；同一作品有足够多合资格成员独立标出时，公共作品页才会汇总展示最多 5 个社区常用标签 |
| **自由状态** | 自由文本（最多 120 字） | 用自然语言记录进度，不强行套用僵硬的固定状态 |

**全站只有两类内容**：
- **评价**：每人每部作品一条记录。公开页面仅展示已打分（`1`–`5`）且公开的条目；未打分收藏即使写了草稿笔记，也只会安静留在个人库内。
- **随笔**：带标题的 Markdown 长文，可关联任意数量作品，默认开放评论，正文内嵌的 `<touched-work-card>` 自动同步你最新的档位、状态与自定义封面。

### 个人定制与公共目录共治
- **个人覆盖信息**：你可以在自己已入库作品的「媒体」编辑页自定义显示标题、分类、作者、发行年份、封面、背景与成熟内容标记，仅在本人空间与主题页生效，不影响公共作品页。
- **社区共识维护**：合资格成员可以通过多数共识改善公共封面、标题、分类、成熟内容标记与多来源合并，所有变更都保留可逆修订记录，随时可以回退。完整通俗说明见 **[社区如何共同维护作品库](https://touched.page/docs/community-workdb)**。
- **清理与拆分**：移出个人库时，不再被引用的纯个人条目会自动清理，而带认证来源的作品会保持原链接可达并在再次添加时无缝复用；拆分合并来源时会准确恢复各来源原本的提取信息。

---

## 3. 透明的 Open-Core 开源边界

凡是关乎个人拥有权、自建、采集与数据迁出的能力全部开源，采用清晰的分层协议：

| 组件 | 协议 | 包含内容 | 划分原因 |
| --- | --- | --- | --- |
| **`touched-node`** | **AGPL-3.0-only + NOTICE** | 完整单人个人媒体库、博客、五档排榜、海报导出、本地数据库或 PostgreSQL、云端同步、节点直连、内置 `/mcp` 与全量备份恢复 | 保证个人数据终身自治与离线独立运行 |
| **`catalog-edge`** | **AGPL-3.0-only + NOTICE** | 独立 Cloudflare Worker，负责粘贴链接解析与公开目录搜索 | 保持核心服务干净轻量，解析逻辑完全公开可审计 |
| **`extension`** | **AGPL-3.0-only + NOTICE** | 可选 Chrome / Edge 扩展、内置入门规则包与纯 JSON 规则引擎 | 采集逻辑透明，方便任何人扩展支持站点 |
| **`touched-app`** | **AGPL-3.0-only + NOTICE** | 覆盖五端的统一客户端（`touched`：Windows、macOS、Linux、Android、iOS），支持离线只读库、本机游戏扫描与启动、Android 系统分享入库、本地海报导出、应用内更新与节点切换 | 保证桌面与移动端客户端完全开源透明，并原生支持自建节点 |
| **`touched-frontend`** | **Apache-2.0 + NOTICE** | Vercel 零数据库博客与媒体库模板 + 独立 `<touched-work-card>` 卡片组件 | 让独立域名与页面风格完全自由定制 |
| **`extension-store`** | **Apache-2.0 + NOTICE** | 社区纯 JSON 站点规则目录与自动校验脚本 | 任何人都能用简短 PR 添加新站点 |
| **`mcp`** | **Apache-2.0 + NOTICE** | 官方 MCP 服务（远程 `/mcp` + 本地 CLI），提供 12 个工具并强制私密草稿 | 让 AI 安全读取真实品味，不绑定特定平台 |
| **`touched.json v1` 与文档** | **Apache-2.0 + NOTICE** | 公开 JSON 格式、OPML 2.0、备份格式、官网与在线工具（`touched-page.github.io`、`.github`） | 让任意静态博客或自研后端自由接入 |
| **托管主站 `touched.page`** | **托管多租户服务** | 多用户匿名建号、反滥用风控、公共目录维护与跨用户品味发现 | 承担公共发现与运维成本，同时允许随时完整迁出 |

托管主站上的任何用户都可随时下载全量备份（`GET /api/me/export.json`）与订阅清单（`GET /api/me/following.opml`），几分钟内迁至自己的 `touched-node`。

---

## 4. 隐私与安全底线

1. **登录只用于验证**：GitHub、Linux.DO、邮箱与邀请码仅用于登录与防滥用，不会自动复制外部用户名、头像与主页链接，所有外链默认关闭。
2. **成熟内容文本与图片分离**：成熟作品的封面不会经过服务器代理缓存，也不会出现在社交分享缩略图（`og:image`）中。未登录访客的首页与搜索隐藏成熟条目；登录用户可在设置中自由切换隐藏、模糊（默认）或显示。公开 `touched.json` 用 `"contentWarning": "nsfw"` 标出，由阅读端按偏好处理。
3. **跨节点订阅在浏览器端完成**：外部 `touched.json` 订阅与同好独立节点直连均在读者浏览器内直接请求，服务器从不代用户拉取不受信任的外部链接。
4. **克制的社交默认**：评价不设评论区以减少争吵；同日纯打分自动折叠；静音列表永久仅自己可见，仅随个人备份导出。
5. **公开来源门控与私密 AI 草稿**：个人库允许私密保存任意 `https://` 链接，但公开页面与公共目录聚合只展示已认证站点来源；通过 MCP 起草的随笔始终保存为私密草稿。

---

## 5. 共建路线图

| 方向 | 状态 | 欢迎参与的具体内容 |
| --- | --- | --- |
| **`touched-node` 与 `catalog-edge`** | 已上线 | 补充 NAS / Coolify / NixOS / Fly.io 部署方案，或为 [`catalog-edge`](https://github.com/touched-page/catalog-edge) 增加新站点解析与搜索源 |
| **浏览器扩展规则** | 已上线 | 向 [`extension-store`](https://github.com/touched-page/extension-store) 提交新站点规则（可用 [规则校验器](/zh/guide/extension#在线规则包校验与-url-测试器) 调试） |
| **开放格式 `touched.json v1`** | 已上线 | 开发 Astro / Hugo 插件或 Go / Rust / Python 适配器（可用 [协议演练场](/zh/guide/protocol#在线协议校验与预览演练场) 检验） |
| **`touched-frontend` 与作品卡片** | 已上线 | 设计新风格的独立前端主题或改进卡片组件 |
| **官方 MCP 服务** | 已上线 | 分享跨媒介荐片、读书清单工作流与实用提示词（见 [MCP 指南](/zh/guide/mcp)） |
| **全平台客户端（`touched`）** | 已上线 | 完善 Windows、macOS、Linux、Android、iOS 细节，补充更多本地游戏启动器与分享链接清理规则（见 [客户端指南](/zh/guide/app)） |
| **数据导入迁移工具** | 开放认领 | 编写离线脚本，把豆瓣、Steam、Letterboxd、Goodreads、Bangumi 历史记录转换为 `touched.page/backup/v1` |

想一起动手？请查看 **[参与共建指南](/zh/guide/contributing)**，遇到问题或有功能想法欢迎前往 **[`touched-page/feedback`](https://github.com/touched-page/feedback/issues)**，或直接在浏览器体验 **[协议演练场](/zh/guide/protocol#在线协议校验与预览演练场)** 与 **[规则校验器](/zh/guide/extension#在线规则包校验与-url-测试器)**。
