---
title: AI 与 MCP 接入
description: 通过官方 Model Context Protocol（MCP）服务端，将你的 touched.page 或自建 touched-node 个人媒体库、五档品味画像、主题清单与随笔草稿安全接入 Claude Desktop、Cursor、OpenCode 与 OpenChamber。
---

# AI 与 MCP 接入（`touched-page/mcp`）

[`touched-page/mcp`](https://github.com/touched-page/mcp)（`Apache-2.0` + `NOTICE`）将你的跨媒介个人媒体库、主观五档品味画像、主题清单与 Markdown 随笔草稿直接接入 **Claude Desktop**、**Cursor**、**OpenCode**、**OpenChamber**、**Windsurf** 或任意支持 MCP 的 AI 客户端。

两种接入方式同时兼容托管主站 `https://touched.page` 与任意自建 [`touched-node`](/zh/guide/self-hosting)：

1. **远程 Streamable HTTP（推荐，免安装）**：`https://touched.page/mcp` 与每个自建节点 `https://your-node.example/mcp` 原生内置，复制配置即可连接。
2. **本地 `stdio` CLI**：通过 `npx -y github:touched-page/mcp` 在本机运行，适合只支持本地子进程的桌面客户端。

---

## 1. 准备密钥（或自建节点 `OWNER_KEY`）

- **托管主站 `touched.page`**：前往 **`/settings` → 扩展与密钥 → MCP 快速接入** 生成作用域 API Key（`tp_live_...`）。
  - 仅用于让 AI 读取品味画像、媒体库、主题、关注流和随笔：只勾选 **`read:self`** 即可。
  - 需要让 AI 协助打分写评、整理主题清单或保存**私密随笔草稿**：按需勾选 **`mark:write`**、**`topics:write`** 或 **`articles:write`**。
- **自建 `touched-node`**：直接使用节点环境变量中的 **`OWNER_KEY`** 作为 Bearer Token，连接到 `https://your-node.example/mcp`（本地运行则为 `http://127.0.0.1:4411/mcp`）。

---

## 2. 复制即用的客户端配置

### Cursor（`.cursor/mcp.json`）— 远程 Streamable HTTP

```json
{
  "mcpServers": {
    "touched": {
      "url": "https://touched.page/mcp",
      "headers": {
        "Authorization": "Bearer tp_live_your_api_key"
      }
    }
  }
}
```

### OpenCode / OpenChamber（`opencode.json`）— 远程 Streamable HTTP

```json
{
  "mcp": {
    "touched": {
      "type": "remote",
      "url": "https://touched.page/mcp",
      "headers": {
        "Authorization": "Bearer tp_live_your_api_key"
      }
    }
  }
}
```

### Claude Desktop（`claude_desktop_config.json`）— 本地 `stdio`

```json
{
  "mcpServers": {
    "touched": {
      "command": "npx",
      "args": ["-y", "github:touched-page/mcp"],
      "env": {
        "TOUCHED_BASE_URL": "https://touched.page",
        "TOUCHED_API_KEY": "tp_live_your_api_key"
      }
    }
  }
}
```

### 接入自建 `touched-node`

把上面的 `url` 换成 `https://your-node.example/mcp`（或将 `TOUCHED_BASE_URL` 指向你的节点地址），Bearer Token 填写你的 `OWNER_KEY` 即可。

---

## 3. 工具一览（12 个安全工具）

| 工具名 | 类型 | 所需权限 | 说明 |
| --- | --- | --- | --- |
| `get_taste_profile` | 只读 | `read:self` / `OWNER_KEY` | 高信噪比品味摘要（五档标签、Tier 5/4/1 代表作、媒介分布、公开主题清单及 `/t/:id` 分享链接），自动排除私密与归档条目 |
| `list_my_library` | 只读 | `read:self` / `OWNER_KEY` | 按档位（`1`–`5`）、系统清单、媒介分类、主题、标签或关键词筛选媒体库（默认排除归档与私密记录） |
| `search_works` | 只读 | 公开 / 可选 Bearer | 跨语言检索 WorkDB（主标题、多语言别名、创作者与 `namespace:externalId` 来源键） |
| `get_work_reviews` | 只读 | 公开 / 可选 Bearer | 读取作品元信息与已打分公开评价（`1..5` 档位），支持按 `taste`（同频优先）、`latest`（最新）、`top`（最热）排序与档位筛选 |
| `get_following_feed` | 只读 | `read:self` / 可选 Bearer | 读取「推荐」或「关注」动态流（`all` / `reviews` / `posts`）及白盒推荐理由 |
| `list_my_topics` | 只读 | `read:self` / `OWNER_KEY` | 列出你的自定义主题清单、三态可见性（`public` / `unlisted` / `private`）、条目数与 `/t/:id` 分享链接 |
| `list_posts` | 只读 | `read:self` / `OWNER_KEY` | 列出你的随笔（鉴权后包含私密草稿），支持按可见性、关联作品或关键词筛选 |
| `get_post` | 只读 | 公开 / `read:self` | 按 `slug` 或 UUID 读取单篇随笔（或本人私密草稿）完整 Markdown 正文 |
| `read_public_node` | 只读 | 无需鉴权（公开 HTTPS） | 读取并汇总任意公开 `https://.../touched.json` 开放协议节点（内置严格 SSRF 防护） |
| `save_work_review` | 写入 | `mark:write` / `OWNER_KEY` | 为已有作品打分（`1`–`5`）、更新评语/状态/标签、修改系统清单、主题归属或公开/私密状态 |
| `manage_topic` | 写入 | `topics:write` / `OWNER_KEY` | 创建或编辑主题清单（`public` / `unlisted` / `private`），并增删、评分（`1`–`5`）或标注主题内作品 |
| `draft_post` | 写入 | `articles:write` / `OWNER_KEY` | 创建关联 `0–N` 部作品的 Markdown 随笔。**硬性安全不变量：始终以 `visibility: "private"` 草稿保存** |

---

## 4. 隐私与安全不变量

1. **随笔起草强制私密（`draft_post`）**：`draft_post` 写死 `visibility: "private"`。AI 可以帮你整理大纲或写初稿，但**绝不会**绕过你在网页编辑器里的人工复核直接公开发布。
2. **零敏感个人信息泄漏**：MCP 工具绝不输出用户邮箱、外部 OAuth 凭据/绑定、私密静音列表（`user_mutes`）或会话 Cookie。
3. **零破坏性批量接口**：不提供删号、批量清空媒体库或注销密钥等高危工具。
4. **`read_public_node` 严格防 SSRF**：仅放行 `https://`，对初始地址与每一次重定向跳转执行 DNS 解析与 IP 检查，拒绝回环地址、RFC1918 内网、链路本地与云元数据 IP，强制 `5s` 超时与 `512 KB` 体积上限。
5. **最小权限作用域**：只读 Key（`read:self`）调用任何写入工具都会被明确拦截并返回 HTTP `403`。

---

## 5. 可以直接试的提问示例

- 「调用 `get_taste_profile` 看一下我排在『夯』档的游戏，跨媒介给我推 3 本小说或唱片。」
- 「用 `get_following_feed` 看看我关注列表这周新评了哪些作品，挑出和我共同喜欢的类型。」
- 「用 `manage_topic` 建一个『仅凭链接』主题叫『周末能打通的短游戏』，把《星际拓荒》和《哈迪斯》加进去。」
- 「用 `read_public_node` 读一下 `https://library.example.com/touched.json`，看看对方和我的高分作品有哪些重合。」
- 「用 `draft_post` 帮我起草一篇私密随笔草稿，对比《极乐迪斯科》和《看不见的城市》的叙事结构，我自己去网页编辑器里改完再发。」
