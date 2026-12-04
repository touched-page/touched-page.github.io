---
title: AI 与 MCP 接入
description: 通过官方 MCP 服务，将你的 touched.page 或自建 touched-node 个人媒体库、五档品味画像、主题清单与随笔草稿安全接入 Claude Desktop、Cursor、OpenCode 与 OpenChamber。
---

# AI 与 MCP 接入（`touched-page/mcp`）

[`touched-page/mcp`](https://github.com/touched-page/mcp)（`Apache-2.0` + `NOTICE`）将你的跨媒介个人媒体库、五档品味画像、主题清单与 Markdown 随笔草稿直接接入 **Claude Desktop**、**Cursor**、**OpenCode**、**OpenChamber**、**Windsurf** 或任意支持 MCP 的 AI 客户端。

提供 **两种** 接入方式，均同时兼容 `https://touched.page` 主站与任意自建 [`touched-node`](/zh/guide/self-hosting)：

1. **远程地址（推荐，免安装）**：`https://touched.page/mcp` 与每个自建节点 `https://your-node.example/mcp` 原生内置，复制配置即可连接。
2. **本地命令行**：通过 `npx -y github:touched-page/mcp` 在本机运行，适合只支持本地子进程的桌面客户端。

---

## 1. 准备密钥（或使用自建节点 `OWNER_KEY`）

- **托管主站 `touched.page`**：前往 **`/settings` → 扩展与密钥 → MCP 快速接入** 生成作用域 API 密钥（`tp_live_...`）。
  - 仅用于让 AI 读取品味画像、媒体库、主题、动态和随笔：只勾选 **`read:self`** 即可。
  - 需要让 AI 协助打分写评、整理主题清单或保存 **私密随笔草稿**：按需勾选 **`mark:write`**、**`topics:write`** 或 **`articles:write`**。
- **自建 `touched-node`**：直接使用节点配置中的 **`OWNER_KEY`** 作为 Bearer Token，连接到 `https://your-node.example/mcp`（本地运行则为 `http://127.0.0.1:4411/mcp`）。

---

## 2. 复制即用的客户端配置

### Cursor（`.cursor/mcp.json`）— 远程接入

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

### OpenCode / OpenChamber（`opencode.json`）— 远程接入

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

### Claude Desktop（`claude_desktop_config.json`）— 本地命令行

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

## 3. 提供的 12 个工具

| 工具名 | 类型 | 所需权限 | 说明 |
| --- | --- | --- | --- |
| `get_taste_profile` | 只读 | `read:self` / `OWNER_KEY` | 紧凑的品味摘要（五档标签、代表作、媒介分布与公开主题及 `/t/:id` 链接），自动排除私密与归档条目 |
| `list_my_library` | 只读 | `read:self` / `OWNER_KEY` | 按档位（`1`–`5`）、系统清单、媒介分类、主题、标签或关键词筛选媒体库（默认排除归档与私密记录） |
| `search_works` | 只读 | 公开 / 可选 Bearer | 跨语言检索作品库（标题、多语言别名、创作者与平台来源键） |
| `get_work_reviews` | 只读 | 公开 / 可选 Bearer | 读取作品信息与已打分公开评价（`1`–`5`），支持按同频优先、最新或最热排序 |
| `get_following_feed` | 只读 | `read:self` / 可选 Bearer | 读取推荐或关注动态流（评价与随笔）及清晰的推荐理由 |
| `list_my_topics` | 只读 | `read:self` / `OWNER_KEY` | 列出自定义主题清单、可见性、条目数与 `/t/:id` 分享链接 |
| `list_posts` | 只读 | `read:self` / `OWNER_KEY` | 列出你的随笔（鉴权后包含私密草稿），支持按可见性、关联作品或关键词筛选 |
| `get_post` | 只读 | 公开 / `read:self` | 读取单篇随笔（或本人私密草稿）的完整 Markdown 正文 |
| `read_public_node` | 只读 | 无需鉴权 | 安全读取并汇总任意公开 `https://.../touched.json` 节点 |
| `save_work_review` | 写入 | `mark:write` / `OWNER_KEY` | 为已有作品打分（`1`–`5`）、更新评语、状态、标签、系统清单、主题归属或可见性 |
| `manage_topic` | 写入 | `topics:write` / `OWNER_KEY` | 创建或编辑主题清单（公开 / 仅凭链接 / 私密），增删、评分（`1`–`5`）或标注作品 |
| `draft_post` | 写入 | `articles:write` / `OWNER_KEY` | 创建关联任意数量作品的 Markdown 随笔。**始终以私密草稿保存** |

---

## 4. 内置隐私与安全保护

1. **随笔起草始终私密**：`draft_post` 固定保存为私密草稿，AI 不会绕过你在网页编辑器里的人工复核直接公开发布。
2. **不暴露敏感信息**：绝不返回邮箱、外部登录凭据、私密静音列表或会话 Cookie。
3. **无破坏性批量操作**：不提供删除账号、批量清空媒体库或注销密钥等高危工具。
4. **安全的外部节点读取**：`read_public_node` 仅放行公开 `https://` 地址，自动拒绝本机与内网 IP（含重定向跳转），并限制超时与响应体积。
5. **最小权限隔离**：只读密钥（`read:self`）调用任何写入工具都会被直接拒绝。

---

## 5. 可以直接试的提问示例

- 「调用 `get_taste_profile` 看一下我排在最高档的游戏，跨媒介给我推 3 本小说或唱片。」
- 「用 `get_following_feed` 看看我关注的人这周新评了哪些作品，挑出和我共同喜欢的类型。」
- 「用 `manage_topic` 建一个『仅凭链接』主题叫『周末能打通的短游戏』，把《星际拓荒》和《哈迪斯》加进去。」
- 「用 `read_public_node` 读一下 `https://library.example.com/touched.json`，看看对方和我的高分作品有哪些重合。」
- 「用 `draft_post` 帮我起草一篇私密随笔草稿，对比《极乐迪斯科》和《看不见的城市》的叙事结构，我自己去网页编辑器里改完再发。」
