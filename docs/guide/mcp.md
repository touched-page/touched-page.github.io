---
title: AI & MCP Server
description: Connect your touched.page or self-hosted touched-node media library, 5-tier taste profile, topics, and post drafts to Claude Desktop, Cursor, OpenCode, or OpenChamber.
---

# AI & MCP Server (`touched-page/mcp`)

[`touched-page/mcp`](https://github.com/touched-page/mcp) (`Apache-2.0` + `NOTICE`) connects your cross-medium Personal Media Library, 5-tier taste profile, custom topics, and Markdown drafts directly to **Claude Desktop**, **Cursor**, **OpenCode**, **OpenChamber**, **Windsurf**, or any MCP-compatible AI client.

You get **two** ways to connect—both work identically with `https://touched.page` and any self-hosted [`touched-node`](/guide/self-hosting):

1. **Remote URL (Recommended, zero install)**: Built straight into `https://touched.page/mcp` and `https://your-node.example/mcp`.
2. **Local CLI**: Run `npx -y github:touched-page/mcp` for desktop clients that run local MCP processes.

---

## 1. Create a Key (or Use `OWNER_KEY`)

- **Hosted `touched.page`**: Open **`/settings` -> Extension & Keys -> MCP Quick-Connect** and create a scoped API key (`tp_live_...`).
  - Pick **`read:self`** if you only want AI to read your taste profile, library, topics, feed, and posts.
  - Add **`mark:write`**, **`topics:write`**, or **`articles:write`** only if you want AI to rate works, organize topics, or save **private** post drafts.
- **Self-hosted `touched-node`**: Use your node's **`OWNER_KEY`** as the Bearer token against `https://your-node.example/mcp` (or `http://127.0.0.1:4411/mcp` locally).

---

## 2. Copy-Paste Client Configs

### Cursor (`.cursor/mcp.json`) — Remote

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

### OpenCode / OpenChamber (`opencode.json`) — Remote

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

### Claude Desktop (`claude_desktop_config.json`) — Local CLI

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

### Self-Hosted `touched-node`

Replace `url` with `https://your-node.example/mcp` (or set `TOUCHED_BASE_URL` to your node URL) and pass your `OWNER_KEY` as the Bearer token.

---

## 3. Available Tools (12)

| Tool | Mode | Permission | What It Does |
| --- | --- | --- | --- |
| `get_taste_profile` | Read | `read:self` / `OWNER_KEY` | Compact summary of your tier labels, top and bottom signature works, media breakdown, and public topics. Excludes private and archived items. |
| `list_my_library` | Read | `read:self` / `OWNER_KEY` | Filter your library by tier (`1`–`5`), system list, media category, topic, tag, or search text (archived & private excluded by default). |
| `search_works` | Read | Public / Optional Bearer | Cross-language catalog search across titles, aliases, creators, and platform keys. |
| `get_work_reviews` | Read | Public / Optional Bearer | Read work details and rated public reviews (`1`–`5`) sorted by taste match, latest, or top. |
| `get_following_feed` | Read | `read:self` / Optional Bearer | Read your recommended or following feed (`all`, `reviews`, `posts`) along with overlap reasons. |
| `list_my_topics` | Read | `read:self` / `OWNER_KEY` | List your custom topics, visibility settings, item counts, and `/t/:id` share links. |
| `list_posts` | Read | `read:self` / `OWNER_KEY` | List your blog posts (including private drafts when signed in), filtered by visibility, work, or keyword. |
| `get_post` | Read | Public / `read:self` | Read the full Markdown content of a post or your own private draft. |
| `read_public_node` | Read | Public HTTPS | Fetch and summarize any public `https://.../touched.json` page safely. |
| `save_work_review` | Write | `mark:write` / `OWNER_KEY` | Rate (`1`–`5`), write or update a review note, add tags, or update list/topic/visibility settings on an existing work. |
| `manage_topic` | Write | `topics:write` / `OWNER_KEY` | Create or edit a topic (`public` / `unlisted` / `private`) and add, rank (`1`–`5`), annotate, or remove works. |
| `draft_post` | Write | `articles:write` / `OWNER_KEY` | Create a Markdown post linked to any number of works. **Always saved as a private draft.** |

---

## 4. Built-in Privacy & Safety Guardrails

1. **Drafts always stay private**: `draft_post` always saves with `visibility: "private"`, so an AI assistant can never publish a post publicly without you reviewing it first in the editor.
2. **No sensitive account data**: MCP tools never expose your email address, external login credentials, private mute list, or session cookies.
3. **No destructive bulk actions**: Account deletion, bulk wipes, and key revocation are not exposed through MCP.
4. **Safe public node fetches**: `read_public_node` allows public `https://` URLs only, blocks loopback and private network addresses (including redirects), and enforces strict time and size limits.
5. **Least-privilege API keys**: Read-only keys (`read:self`) work for recommendations and summaries while rejecting all write actions.

---

## 5. Prompts to Try

- *"Read my `get_taste_profile` and suggest 3 novels or albums I haven't logged yet based on my top-tier games."*
- *"Check `get_following_feed` for this week and summarize reviews from people who share my favorite RPGs."*
- *"Use `manage_topic` to create an unlisted topic called 'Weekend Short Games' and add Outer Wilds and Hades with short notes."*
- *"Pull `read_public_node` on `https://library.example.com/touched.json` and compare their top-tier list with mine."*
- *"Draft a private post with `draft_post` comparing Disco Elysium and Invisible Cities so I can edit it in the web editor later."*
