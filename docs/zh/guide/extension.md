# 浏览器扩展与规则商店

官方桌面扩展 **[`touched-page/extension`](https://github.com/touched-page/extension)**（Manifest V3，`AGPL-3.0-only` + `NOTICE`）是 `touched.page` 的**可选桌面伴侣**：对于绝大部分公开页面，你已经可以直接在 `/works/search` 或 `/share` 粘贴 **84 个认证权威来源** URL 完成免扩展收录；当你在 Chrome、Edge、Arc 或 Brave 浏览时想**一键弹窗入库**，或遇到 **Cloudflare 盾 / 需登录站点**（URL 解析返回 `challenge_blocked`）时，扩展直接读取浏览器当前页面 DOM 完成提取，同时支持 `https://touched.page` 主站与自建 `touched-node`。

---

## 1. 安装与连接扩展

1. 从 **[`touched-page/extension`](https://github.com/touched-page/extension)**（或直接从任意节点的 `/extension.zip`）下载扩展压缩包并解压。
2. 在浏览器打开 `chrome://extensions`（或 `edge://extensions`），开启右上角 **开发者模式**，点击 **加载已解压的扩展程序** 选择解压目录。
3. 点击工具栏中的 `touched.page` 图标填写连接信息：
   - **服务器地址**：主站填 `https://touched.page`，自建节点填你的域名（例如 `https://library.example.com`，不含末尾斜杠）。
   - **API Key**：在主站 `/settings` 生成的 `tp_live_...` 密钥（勾选 `read:self` 与 `mark:write`），或自建节点 `.env` 中的 `OWNER_KEY`。
4. 点击 **验证连接** 后，在 Steam、豆瓣、Bangumi、VNDB、TMDB、Letterboxd、起点中文网、微信读书等作品页即可直接一键收录、绑定多平台来源、打分、加标签与写评语。新收录条目自动遵循你的 **`defaultVisibility`** 偏好（默认 `public`，与 `/settings` 新入库默认可见性一致，也可在弹窗内单条切私密）。

---

## 2. 一键社区规则商店

在扩展面板打开 **站点规则** 即可访问内置的 **社区规则商店**，默认索引源为 **[`touched-page/extension-store`](https://github.com/touched-page/extension-store)**：

- 默认拉取 `https://raw.githubusercontent.com/touched-page/extension-store/main/registry.json`；当 GitHub 暂时不可达时自动回退至当前节点的 `GET /api/extension/rules/starter.json`。
- **官方入门包 v1.2.0**（14 条规则，覆盖 12 个跨媒介站点，均内置声明式圆形平台徽标 `badge`）：Letterboxd、MyAnimeList（动画与漫画）、Goodreads、HowLongToBeat、TapTap、IGDB、起点中文网、TMDB（电影与剧集）、哔哩哔哩番剧、微信读书、RateYourMusic、MusicBrainz。
- 也支持直接粘贴任意 HTTPS Raw 规则包链接或导入本地 JSON 文件。

---

## 3. 声明式站点规则格式（`touched.page/site-rules/v1`）

规则包只包含**纯声明式 JSON**——CSS 选择器、HTML 属性（含 `<meta>`）、安全的 JSON-LD 点路径以及受限正则。**不包含任何远程 JavaScript**，无 `eval`、无 `new Function`，天然符合 Chrome Web Store Manifest V3 安全要求。

### 安全校验边界（本地导入与 CI 自动强制检查）

| 检查项 | 限制 |
| --- | --- |
| 规则数量 | 每包最多 `100` 条 |
| 文件体积 | UTF-8 编码不超过 `512 KB`（`524,288` 字节） |
| 正则表达式 | 每条不超过 `200` 字符，自动拒绝可能引发 ReDoS 的嵌套量词 |
| 域名匹配 | 必须显式列出具体主机名，禁止 `<all_urls>` 或裸 `*` |
| JSON-LD 路径 | 仅允许安全点路径，禁止 `__proto__`、`prototype`、`constructor` |
| 声明式 `badge` | 可选 `{ label, bg, fg, icon? }` — `label` 限 1–3 位 ASCII（`/^[A-Za-z0-9.+]{1,3}$/`），`bg`/`fg` 必须为 6 位十六进制色，`icon` 仅限 17 个内置白名单键；严禁原始 `<svg>`、HTML、URL 或未知字段 |
| 错误隔离 | 单步提取失败或为空时自动跳至下一步，不中断识别 |

### 最小可用示例（Letterboxd 电影）

```json
{
  "protocol": "touched.page/site-rules/v1",
  "id": "example-letterboxd",
  "name": "Letterboxd 电影",
  "version": "1.0.0",
  "rules": [
    {
      "id": "letterboxd-film",
      "name": "Letterboxd Film",
      "namespace": "letterboxd",
      "hosts": ["letterboxd.com", "www.letterboxd.com"],
      "pathPattern": "^/film/([a-z0-9-]+)/?$",
      "category": "video",
      "subtype": "movie",
      "badge": {
        "label": "LB",
        "bg": "#14181C",
        "fg": "#00E054",
        "icon": "film"
      },
      "externalId": {
        "from": "path",
        "pattern": "^/film/([a-z0-9-]+)/?$",
        "group": 1
      },
      "canonicalUrlTemplate": "https://letterboxd.com/film/{id}/",
      "extract": {
        "title": [
          { "selector": "h1.headline-1" },
          { "jsonLdPath": "name" },
          { "selector": "meta[property=\"og:title\"]", "attr": "content" }
        ],
        "originalTitle": [
          { "selector": "h2.originalname" }
        ],
        "cover": [
          { "jsonLdPath": "image" },
          { "selector": "meta[property=\"og:image\"]", "attr": "content" }
        ],
        "creator": [
          { "jsonLdPath": "director.0.name" }
        ],
        "releaseYear": [
          { "jsonLdPath": "releasedEvent.0.startDate", "regex": "(\\d{4})", "group": 1 }
        ]
      }
    }
  ]
}
```

### 字段要点

- `category`：支持 `"game" | "book" | "video" | "music" | "other"`（`video` 自动映射为 `screen`，`music` 映射为 `audio`）。
- `externalId.from`：支持 `"path" | "query" | "selector" | "meta"`，与 `namespace` 共同组成跨节点通用的 `namespace:externalId` 作品来源键。
- `canonicalUrlTemplate`：支持 `{id}`（提取的 `externalId`）、`{host}` 与 `$1`（`pathPattern` 第一个捕获组）。
- `badge`（可选，`v1.2.0` 新增）：声明式圆形平台徽标 `{ label, bg, fg, icon? }`。`icon` 仅允许从 17 个安全内置键选取（`steam`、`bangumi`、`douban`、`bilibili`、`vndb`、`tmdb`、`qidian`、`weread`、`dlsite`、`fanza`、`spotify`、`netease`、`game`、`film`、`book`、`music`、`globe`）；图标键渲染单色矢量徽标，其余渲染居中字母标。所有原始 `<svg>`、HTML、远程图片 URL 或未知字段均会被本地与 CI 直接拒绝。
- `extract`：每个字段按数组顺序逐项回退尝试，支持 `title`（必填）、`originalTitle`、`localizedTitles`、`cover`、`creator`、`releaseYear`、`subtype`。
- 优先级：旧版自定义规则 → 内置规则 → 已启用的声明式规则包 → Open Graph 通用回退。

---

## 4. 认证公开域名门控（84 个认证权威来源）

为了让个人媒体库完全自由、同时保证公开页面不混入垃圾或私有链接，平台实行**两层域名边界**：

- **个人媒体库零限制**：你可以在个人库里收录、关联、点击、编辑并随 `/api/me/export.json` 导出任意 `https://` 链接（私有书签站、独立小站或冷门资料库）；未认证域名会在作品编辑页「媒体与来源」里标注为「仅自己可见」。
- **公开页与公共 WorkDB 严格白名单（84 个认证权威来源）**：作品详情页（`/works/:id`）、访客浏览他人媒体库、`/@handle/touched.json` 与 `<touched-work-card>` **仅输出 84 个认证权威来源链接**（由 12 站点入门包与 72 个精选资料库合并构成，覆盖完整 NeoDB 对齐站点、中日韩图书/网文/轻小说、游戏、影视与播客音乐）。WorkDB 绝不会在未认证域名上做跨用户聚合或合并。

---

## 在线规则包校验与 URL 测试器 {#在线规则包校验与-url-测试器}

使用与 `touched-page/extension-store` CI 完全一致的校验逻辑（零远程 JS、防 ReDoS 正则、显式主机名、安全 `badge` 徽标、512 KB 限制与安全 JSON-LD 路径）在线检查规则包、实时预览圆形徽标、实测作品页 URL 提取结果，并一键复制可直接提 PR 的 `registry.json` 片段。

<RulePackValidator locale="zh" />

---

## 提交你的站点规则 {#提交你的站点规则}

为你常去的垂直书站、播客站、小众游戏库或影迷站补齐一键收录，只需要 10 分钟：

1. **本地实测**：将写好的 `touched.page/site-rules/v1` JSON 文件导入扩展的「站点规则」面板，打开目标作品页点击 **测试当前页**，确认 `externalId`、标题与封面提取准确。
2. **托管 JSON**：将规则文件推送到公开 GitHub 仓库（或 GitHub Gist），获取 `https://raw.githubusercontent.com/...` Raw 链接。
3. **向 [`touched-page/extension-store`](https://github.com/touched-page/extension-store) 提交一个 10 行 PR**：在 `registry.json` 中追加一条记录：

```json
{
  "id": "my-community-pack",
  "name": "我的站点规则包",
  "description": "支持站点 A 与站点 B 的一键作品收录。",
  "author": "your-github-handle",
  "repository": "https://github.com/you/your-rules-repo",
  "packUrl": "https://raw.githubusercontent.com/you/your-rules-repo/main/rules.json",
  "sites": ["Site A", "Site B"],
  "categories": ["book", "game"],
  "tags": ["community"],
  "license": "Apache-2.0",
  "version": "1.0.0"
}
```

`extension-store` 的 GitHub Actions 会自动拉取你的 `packUrl` 并验证 Schema 与所有安全限制；合并后，全网所有 `touched.page` 与 `touched-node` 用户都能在扩展里一键安装你的规则包。
