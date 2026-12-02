# Manifesto & Design Principles

`touched.page` exists because modern cultural platforms broke two things at once: they stopped being good personal tools, and they replaced human taste with opaque averages and engagement bait.

This page explains the core architectural choices behind `touched.page` and why we refuse to compromise on them.

---

## 1. Why Global Average Scores Fail

Ask ten people why a film holds an `8.1 / 10` on a mainstream review site and you will learn almost nothing about whether *you* will love it. Global averages compress incompatible preferences into one number:

- **Consensus bias**: Safe, well-produced crowd-pleasers float to the top; sharp, polarizing, or niche works get averaged into mediocrity.
- **Silo lock-in**: Steam knows your RPGs, Letterboxd knows your movies, Goodreads knows your books, and RateYourMusic knows your albums. None of them know that the person who shares your exact taste in weird narrative RPGs also just finished an obscure Italian novel you would devour.
- **Platform incentives**: Large vertical databases optimize for catalog lock-in and ad impressions. Connecting you to an indie blog or another medium leaks traffic, so they structurally cannot build cross-medium discovery.

---

## 2. The Bipartite Exchange: People <-> Works

`touched.page` treats **works** and **people** as mutual currency across all media (`game`, `screen`, `book`, `audio`, `other`):

1. **Works reveal people**: Every work page (`/works/:id`) aggregates authentic reviews sorted by **For You (`taste`)** first—ranking reviewers by how closely their subjective ratings overlap with yours across *other* works, never by follower count or likes.
2. **People reveal cross-medium works**: Once you find someone who shares your taste (`3 shared · 2 both rated top tier`), subscribing to their space surfaces their top picks across *every* medium—games, anime, essays, books, and albums—with transparent white-box explanations.

No black-box engagement model. No viral reshare amplification. If you want a plain chronological stream, the **Personalized** toggle on Home turns recommendation scoring off in one click.

---

## 3. Personal Tool First, Social Network Second

Most social media-tracking apps die of the cold-start problem because they feel empty until your friends join. `touched.page` inverts that priority:

- **Day 1 value for a single user**: Even with zero followers, you get a clean Playnite/Emby-inspired **Personal Media Library** (`库`), a **5-tier TierMaker board**, a **Poster Studio**, playlist-style shareable **Topics (`/t/:topicId`)** with 3-state visibility, a calm **personal blog** (`随笔`) with outbound RSS, and an official **MCP server** (`touched-page/mcp`) for Claude Desktop, Cursor, and OpenCode.
- **Strictly two content concepts**: Across the entire app there are only **Reviews (`评价`)** (`1 user × 1 work = 1 living record`) and **Posts (`随笔`)** (titled long-form writing linked to 0–N works). No redundant "footprints", "short notes", or microblog clutter.
- **Complex product, simple progressive UX**: Deep features (multi-source work merging, per-theme ratings, declarative extension rules, cross-node subscriptions, full backup/restore) stay tucked behind progressive disclosure so reading surfaces remain calm.

---

## 4. Non-Adversarial Community Design

Online review communities routinely turn hostile when every rating becomes a public debate arena. We design the structure to prevent hostility rather than relying on heavy moderation alone:

- **Default pseudonymity**: External OAuth accounts (GitHub, Linux.DO) and emails are strictly authentication and anti-abuse credentials. We never auto-copy your external username, avatar, or profile link. Every public external link or badge is opt-in and off by default.
- **Non-commentable reviews, commentable posts**: Short reviews on works cannot receive replies (`403 review_comments_disabled`), eliminating "rating police" dogpiles on personal opinions. Long-form posts (`随笔`) keep comments open for genuine discussion. Both support lightweight monochrome hearts (with zero count hidden).
- **Same-day batch rating collapse**: Rapidly grading ten backlog items in your library collapses into a single compact poster strip in your followers' feed instead of flooding their timeline.
- **Strictly private mutes**: Muting a work (by portable `namespace:externalId` keys) or an account hides them immediately in your feed and never leaks publicly. Mutes round-trip inside your encrypted/authenticated personal backup.
- **NSFW text/media separation (Option A + NIP-36)**: Adult works are strictly excluded from logged-out Home and search. Signed-in members choose `hide`, `blur` (default), or `show`. Most importantly, NSFW covers and backdrops **never pass through `/api/proxy/image`, never cache on server disk, and never appear in `og:image` previews**—the browser loads them directly with `referrerpolicy="no-referrer"`.

---

## 5. Strong Distribution, Weak Center (Pragmatic Open-Core)

Purely decentralized networks often struggle with discovery and onboarding; purely centralized platforms trap user data. `touched.page` takes a pragmatic **strong-distribution, weak-center** path:

1. **Hosted convenience without lock-in**: `https://touched.page` runs the multi-user discovery hub and cross-platform WorkDB, while remaining 100% portable via `GET /api/me/export.json`, `GET /api/me/following.opml`, and `POST /api/me/import`.
2. **First-class self-hosting**: [`touched-node`](https://github.com/touched-page/touched-node) gives any individual a turnkey MIT-licensed single-container library and blog backed by embedded PGlite (or PostgreSQL). It works offline forever, or optionally links a free cloud account at `/cloud` for WorkDB sync and cross-medium discovery.
3. **Browser Direct Node Pull (Zero SSRF)**: Every space publishes CORS-enabled `touched.json` (`touched.page/v1`). When you follow someone who runs their own self-hosted node (and opts in to publish their `nodeUrl`), your browser pulls their `touched.json` directly over CORS—replacing stale hub copies with fresher direct-node entries, honoring your local mutes and NSFW mode, and falling back smoothly if their home server goes offline.
4. **Forward-compatible protocol**: Every work record is keyed by portable `namespace:externalId` source pairs (`steam:632470`, `bangumi:400602`, `douban:6082808`), every post by stable `slug`, and optional cryptographic identity fields (`pubkey`, `relays`, `sig`) can layer onto `touched.page/v1` without breaking existing clients.

---

## Next Steps

- Ready to try it? Head to **[Quick Start](/guide/quick-start)**.
- Want to run your own server? See **[Self-Hosting touched-node](/guide/self-hosting)**.
- Want to plug your existing blog into the network? Read **[Open Protocol `touched.json v1`](/guide/protocol)**.
