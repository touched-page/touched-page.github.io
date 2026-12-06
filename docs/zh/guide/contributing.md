# 参与共建指南

`touched.page` 采用清晰的分层 **Open-Core** 开源方式：应用仓库（`touched-app`、`touched-node`、`catalog-edge`、`extension`）采用 **AGPL-3.0-only** 并附带 `NOTICE` 署名说明，协议文档、模板、规则商店与 MCP 仓库（`mcp`、`touched-frontend`、`extension-store`、`touched-page.github.io`、`.github`）采用 **Apache-2.0**，全部公开在 **[`github.com/touched-page`](https://github.com/touched-page)**。

无论你只有 10 分钟还是有一个周末，下面是最容易直接上手的 **五条共建方向**。

---

## 五条共建路径

### 1. 向 `extension-store` 提交站点规则（10 分钟，纯 JSON）
常用的垂直书站、影迷数据库、独立游戏商店、漫画站或播客平台还没支持一键收录？
- 按 [`touched.page/site-rules/v1`](/zh/guide/extension) 写一份纯 JSON 规则包。
- 向 **[`touched-page/extension-store`](https://github.com/touched-page/extension-store)** 的 `registry.json` 提交一个简短 PR。
- 仓库 CI 自动校验格式与安全规则，合入后所有扩展用户都能一键安装。

### 2. 为自己的博客发布 `touched.json` 或编写导入脚本（30 分钟）
如果你已经在维护 Hugo、Astro、Hexo、WordPress 或自研博客：
- 输出一份带 `Access-Control-Allow-Origin: *` 的 **[`touched.json v1`](/zh/guide/protocol)** 文件。
- 也欢迎分享博客插件，或把豆瓣、Steam、Letterboxd、Goodreads、Bangumi 历史记录转换成 `touched.page/backup/v1` 的离线导入脚本。

### 3. 完善 `touched-node` 与 `catalog-edge`
- 仓库：**[`touched-page/touched-node`](https://github.com/touched-page/touched-node)** 与 **[`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge)**（`AGPL-3.0-only`）
- 欢迎贡献：群晖 / Unraid / Coolify / NixOS / Fly.io 部署方案、为 `catalog-edge` 扩充新站点解析器或搜索源、数据库性能优化与 RSS/OPML 细节改进。

### 4. 制作自定义前端主题（`touched-frontend`）
- 仓库：**[`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend)**
- 基于同一套 `TOUCHED_API_KEY` 数据接口，打造不同视觉风格的个人空间主题，或改进 `<touched-work-card>` 外链卡片组件。

### 5. 扩展 `touched-app` 与桌面扩展 `extension`
- 全平台客户端：**[`touched-page/touched-app`](https://github.com/touched-page/touched-app)** — 优化 Windows、macOS、Linux、Android 与 iOS 体验，支持更多本地游戏启动器，补充更多读书/影音/播客 App 的分享链接清理规则。
- 桌面浏览器扩展：**[`touched-page/extension`](https://github.com/touched-page/extension)** — 改进多语言标题识别、Firefox/Safari 适配与快捷键。

---

## 清晰的开源边界

完整的架构说明与路线图见 **[系统架构与开源边界](/zh/guide/architecture)**，也可直接在浏览器体验 **[规则校验器](/zh/guide/extension#在线规则包校验与-url-测试器)** 与 **[协议演练场](/zh/guide/protocol#在线协议校验与预览演练场)**。

- **开源应用（`AGPL-3.0-only` + `NOTICE`）**：`touched-app`、`touched-node`、`catalog-edge`、`extension`。
- **开源协议、模板、规则目录与 MCP（`Apache-2.0` + `NOTICE`）**：`touched-frontend`、`extension-store`、`mcp`、`touched-page.github.io`、`.github`。
- **公开反馈与建议（`touched-page/feedback`）**：主站 Bug、站点补充与功能建议统一在 **[`touched-page/feedback/issues`](https://github.com/touched-page/feedback/issues)** 收集。
- **仅托管主站运维（`https://touched.page`）**：多用户反滥用风控、外部登录运营密钥与主站运维部署。

凡是关乎个人数据主权、采集、备份迁移与跨节点订阅的能力，全部开源且支持独立自建。

---

## 提交 PR 的五条原则

向任意 `touched-page` 仓库提交 Pull Request 前，请确认遵循以下原则：

1. **保持「评价 + 随笔」两类内容**：公开评价需要打分，随笔需要标题，不增加重复的碎片动态。
2. **保护隐私与成熟内容**：绝不把成熟封面送入服务端代理缓存，也绝不把私密记录、归档、静音列表或未公开外链暴露到公开接口。
3. **跨节点读取留在客户端**：外部 `touched.json` 订阅由浏览器直接完成（`touched-app` 端侧抓取须拦截本机和内网地址）。
4. **直白文案与单色图标**：界面文案保持平实准确，图标统一使用简洁单色线性 SVG，不使用彩色 Emoji。
5. **同时检查深色与浅色主题**：确保界面改动在两种主题下都清晰协调。

产品问题与功能建议欢迎前往 **[`touched-page/feedback`](https://github.com/touched-page/feedback/issues)** 发起 Issue；提交代码或规则 PR 请直接前往 **[github.com/touched-page](https://github.com/touched-page)** 对应仓库。
