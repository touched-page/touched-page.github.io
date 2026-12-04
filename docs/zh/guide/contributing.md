# 参与共建指南

`touched.page` 采用清晰的分层 **Open-Core** 开源策略：托管主站负责多用户发现与公共 WorkDB 运维，完整应用仓库（`touched-node`、`catalog-edge`、`extension`、`touched-android`）采用 **AGPL-3.0-only + `NOTICE`（第 7(b) 条合理署名保留）**，协议、SDK、组件、规则商店与前端模板仓库（`mcp`、`touched-frontend`、`extension-store`、`touched-page.github.io`、`.github`）采用 **Apache-2.0 + `NOTICE`**，全部公开在 **[`github.com/touched-page`](https://github.com/touched-page)**。

无论你只有 10 分钟还是有一个周末，下面是最容易直接产出的 **五条共建路径**。

---

## 五条最干净的共建路径

### 1. 向 `extension-store` 提交站点规则（10 分钟，零 JS）
常用的冷门书站、影迷数据库、独立游戏商店、漫画站或播客平台还没支持一键收录？
- 按 [`touched.page/site-rules/v1`](/zh/guide/extension) 写一份纯声明式 JSON 规则包（可附带安全声明式圆形徽标 `badge: { label, bg, fg, icon? }`）。
- 向 **[`touched-page/extension-store`](https://github.com/touched-page/extension-store)** 的 `registry.json` 提交一个 10 行 PR。
- 仓库 CI 会自动校验格式、徽标白名单与正则/主机安全限制；合并后全网用户都能在扩展内一键安装。

### 2. 为自己的博客或生态工具实现 `touched.json` 适配（30 分钟）
如果你已经在维护 Hugo、Astro、Hexo、WordPress、Obsidian Publish 或自研博客：
- 输出一份带 `Access-Control-Allow-Origin: *` 的 **[`touched.json v1`](/zh/guide/protocol)** 文件。
- 非常欢迎社区贡献第三方插件或导入器（例如 `astro-touched-json`、`hugo-touched-feed`，或把豆瓣 / Steam / Letterboxd / Goodreads 历史导出转换为 `touched.page/backup/v1` 的离线脚本）。

### 3. 一起打磨 `touched-node` 自建节点与 `catalog-edge`
- 仓库：**[`touched-page/touched-node`](https://github.com/touched-page/touched-node)** 与 **[`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge)**（`AGPL-3.0-only`）
- 欢迎贡献：群晖 / Unraid / Coolify / NixOS / Fly.io / Cloudflare Worker 部署模板、为 `catalog-edge` 扩充新媒体站点提取器或免密钥源、PGlite/PostgreSQL 存储优化、RSS/OPML 细节，以及个人节点间 P2P 直连阅读体验。

### 4. 制作风格迥异的自定义前端与外链卡片（`touched-frontend`）
- 仓库：**[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)**
- 基于同一套 `TOUCHED_API_KEY` 只读接口，打造杂志风、极简文字风、海报墙等不同风格的个人空间主题，或改进零依赖的 `<touched-work-card>` Web Component。

### 5. 完善 `touched-android` 与桌面扩展 `extension`
- Android 客户端：**[`touched-page/touched-android`](https://github.com/touched-page/touched-android)** — 补充更多国内/海外 App 的 `ShareUrlExtractor` 分享文案清洗规则、优化状态栏与手势细节。
- 桌面浏览器扩展：**[`touched-page/extension`](https://github.com/touched-page/extension)** — 增强多语言别名抓取、Firefox / Safari 适配与快捷键体验。

---

## 清晰透明的 Open-Core 边界

如需查看完整的四层系统拓扑、数据模型、隐私与 NSFW 工程底线以及共建路线图，请阅读 **[系统架构与开源边界](/zh/guide/architecture)**；也可直接在浏览器内使用 **[规则包校验器](/zh/guide/extension#在线规则包校验与-url-测试器)** 与 **[协议演练场](/zh/guide/protocol#在线协议校验与预览演练场)**。

我们把开源与托管运维的边界讲清楚，避免贡献者产生不确定感：

- **开源应用仓库（`AGPL-3.0-only` + `NOTICE` 第 7(b) 条署名保留）**：
  - `touched-node`（完整单人个人媒体库、博客、五档排榜、海报工作室、`/t/:id` 分享主题页、原生 `/mcp` 端点、PGlite/PostgreSQL 存储、云端桥接、节点直连）
  - `catalog-edge`（独立边缘 Worker，提供 15 个免密钥与中日韩书库源及 84 认证源 `/v1/extract`）
  - `extension`（可选 Manifest V3 收录伴侣与 `v1.2.0` 官方入门规则包）
  - `touched-android`（Kotlin WebView 薄壳客户端与 `TouchedNative` 端侧桥接）
- **开源协议、SDK、组件、规则商店与前端模板（`Apache-2.0` + `NOTICE`）**：
  - `touched-frontend` 与 `<touched-work-card>` 外链卡片组件
  - `extension-store`（社区站点规则索引与自动校验脚本）
  - `mcp`（官方 Streamable HTTP + `stdio` MCP 服务端，内置 12 个安全工具）
  - `touched-page.github.io` 与 `.github`（本官方网站、双语开发文档与组织主页）
- **仅托管主站运维（`https://touched.page`）**：
  - 多租户反滥用与风控规则、OAuth 运营密钥、公共 WorkDB 运营合并脚本与主站运维部署。

凡是关乎 **个人数据主权、跨平台采集、可迁移备份与跨节点订阅** 的能力，全部开源且可独立自建。

---

## 提交 PR 前的五条工程底线

向任意 `touched-page` 仓库提交 Pull Request 前，请确认遵循以下不变量：

1. **保持「评价 + 随笔」两概念收敛**：公开评价严格要求 `1..5` 档位评分，随笔必填标题——不要引入第三类碎片动态或无标题微动态框。
2. **隐私与 NSFW 文本/媒体分离**：绝不将 NSFW 封面送进服务端图片代理缓存，也绝不把私密记录、归档条目、静音列表或未公开外链泄漏到公开接口。
3. **跨节点零 SSRF**：外部节点订阅与独立节点直连严格在浏览器端执行（Android 端侧抓页必须通过公网 IP/DNS 守卫）。
4. **直白文案、禁用系统彩色 Emoji 作界面图标**：界面文字保持克制、准确、无 AI 文艺腔；UI 图标统一使用单色线性 `<svg>`（`stroke="currentColor"`）。
5. **浅色与深色主题同等对待**：任何界面改动必须在深色模式，以及系统暗色偏好下的浅色模式中都清晰无串色。

有想法、Bug 反馈或新的站点规则包，欢迎直接在 **[github.com/touched-page](https://github.com/touched-page)** 对应仓库发起 Issue 或 Pull Request。
