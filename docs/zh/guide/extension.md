# 浏览器扩展与规则商店

官方浏览器扩展 **[`touched-page/extension`](https://github.com/touched-page/extension)**（`AGPL-3.0-only` + `NOTICE`）是面向 Chrome、Edge、Arc 与 Brave 的 **可选伴侣工具**。绝大多数公开作品链接已经可以直接在 `/works/search` 粘贴收录（完整列表见 **[支持站点](/zh/guide/supported-sites)**）；当你希望 **浏览网页时一键弹窗入库**，或遇到 **需要登录、有访问限制的站点** 时，扩展可以直接从当前标签页读取信息，同时支持 `https://touched.page` 主站与自建 `touched-node`。

---

## 1. 安装与连接

1. 从 `https://touched.page/extension.zip`（或自建节点的 `/extension.zip`）下载压缩包并解压。
2. 在浏览器打开 `chrome://extensions`（或 `edge://extensions`），开启右上角 **开发者模式**，点击 **加载已解压的扩展程序** 选择解压后的目录。
3. 点击工具栏中的 `touched.page` 图标填写连接信息：
   - **服务器地址**：主站填 `https://touched.page`，自建节点填你的域名（例如 `https://library.example.com`，不含末尾斜杠）。
   - **API Key**：在主站 `/settings` 生成的 `tp_live_...` 密钥（含 `read:self` 与 `mark:write`），或自建节点 `.env` 中的 `OWNER_KEY`。
4. 点击 **验证连接** 后，在 Steam、豆瓣、Bangumi、VNDB、TMDB、Letterboxd、起点中文网、微信读书等作品页即可一键收录、关联多平台来源、打分、加标签与写评语。新收录默认沿用你在 `/settings` 设定的可见性，也可在弹窗中单条切换私密。

---

## 2. 一键社区规则商店

在扩展面板打开 **站点规则** 即可浏览内置的 **社区规则商店**，索引源为 **[`touched-page/extension-store`](https://github.com/touched-page/extension-store)**：

- 默认读取 `https://raw.githubusercontent.com/touched-page/extension-store/main/registry.json`；若 GitHub 暂时不可达，会自动回退到当前站点的 `/api/extension/rules/starter.json`。
- **官方入门包**：开箱覆盖 Xbox、NeoDB、Letterboxd、MyAnimeList（动画与漫画）、Goodreads、HowLongToBeat、TapTap、IGDB、起点中文网、TMDB（电影与剧集）、哔哩哔哩番剧、微信读书、RateYourMusic 与 MusicBrainz。
- 也支持直接订阅任意 HTTPS Raw JSON 规则链接或导入本地 JSON 文件。

---

## 3. 声明式站点规则格式（`touched.page/site-rules/v1`）

规则包只包含 **纯 JSON**——CSS 选择器、HTML 属性、安全 JSON-LD 路径与受限正则，**不包含任何远程 JavaScript**。

### 安全限制（本地导入与 CI 自动校验）

| 检查项 | 限制 |
| --- | --- |
| 规则数量 | 每包最多 `100` 条 |
| 文件体积 | 不超过 `512 KB` |
| 正则表达式 | 每条不超过 `200` 字符，拦截高风险回溯模式 |
| 域名匹配 | 必须明确列出具体主机名，禁止 `<all_urls>` 或裸 `*` |
| JSON-LD 路径 | 仅允许安全点路径，禁止 `__proto__`、`prototype`、`constructor` |
| 平台徽标 `badge` | 可选 `{ label, bg, fg, icon? }` — 1–3 位 ASCII、6 位十六进制色与白名单内置图标键；严禁原始 `<svg>`、HTML 或外链 |
| 回退机制 | 单步提取为空时自动尝试下一步，不中断识别 |

### 示例规则（Letterboxd 电影）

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

---

## 4. 个人链接与公开认证来源

为了让个人媒体库不受限制、同时保持公开页面干净，平台区分个人链接与公开来源：

- **个人媒体库无限制**：可以在个人库里私密保存、点击、编辑并导出任意 `https://` 链接；未认证域名会在作品编辑页标注为「仅自己可见」。
- **公开页面与公共聚合**：作品详情页（`/works/:id`）、访客浏览页、`touched.json` 与 `<touched-work-card>` 仅展示认证公开目录链接，跨用户合并也只在认证来源间进行。

---

## 在线规则包校验与 URL 测试器 {#在线规则包校验与-url-测试器}

直接在浏览器中校验 `touched.page/site-rules/v1` 规则包、实时预览平台圆形徽标、测试样本链接提取结果，并一键复制 `registry.json` 条目片段。

<RulePackValidator locale="zh" />

---

## 提交你的站点规则 {#提交你的站点规则}

为你常去的书站、影迷库、独立游戏商店或播客平台添加一键收录，只需要 10 分钟：

1. **本地实测**：将写好的 JSON 规则包导入扩展的「站点规则」面板，打开目标作品页点击 **测试当前页** 确认识别结果。
2. **托管 JSON**：将文件提交到公开 GitHub 仓库并复制 `https://raw.githubusercontent.com/...` 链接。
3. **向 [`touched-page/extension-store`](https://github.com/touched-page/extension-store) 提交 PR**：在 `registry.json` 中追加一条记录：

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

仓库 CI 会自动校验格式与所有安全限制；合入后，全网扩展用户都能一键安装你的规则包。
