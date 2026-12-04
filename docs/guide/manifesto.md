# Manifesto & Design Principles

`touched.page` exists because modern cultural platforms broke two things at once: they stopped being good personal tools, and they replaced human taste with global average scores and engagement algorithms.

This page lays out the core product and design principles behind `touched.page`—and the tradeoffs we explicitly reject.

---

## 1. Anti-Global-Average: People ⇄ Works as Mutual Currency

Ask ten people why a game or film holds an `8.1 / 10` on a mainstream review site and you still will not know whether *you* will care about it. Global averages erase the sharp edges that make a work unforgettable to the right person.

- **Silo lock-in is a business-model problem**: Steam sells games, Goodreads sells books, Letterboxd tracks film, Spotify streams music. Large platforms cannot do real cross-medium discovery because sending you to another medium or an indie blog leaks revenue. Human taste, however, crosses every medium naturally.
- **Two-way bipartite exchange (`People ⇄ Works`)**:
  1. **Works reveal people**: Every `/works/:id` page defaults to **For You (`taste`)** sorting—ranking reviewers by how closely their subjective 5-tier ratings overlap with yours across *other* works, never by likes or follower counts.
  2. **People reveal cross-medium works**: Once taste overlap points you to someone on your wavelength (`11 shared · 5 both rated S`), following their space surfaces books, anime, albums, and essays across media you would never have searched for.
- **Timelines are not the enemy—opaque algorithms are**: Vertical infinite feeds are a low-friction reading format. What ruins social timelines is hidden engagement ranking and pile-on mechanics. On `touched.page`, Home `/` offers **For You** (white-box taste overlap with a 1-tap **Personalized** off-switch that drops straight to the deterministic non-personalized stream) and **Following** (direct query on followed authors, with same-day rating-only batches collapsed into one compact poster strip).

---

## 2. "Hell Is Other People": Default Anonymity & Full Withdrawal

Taste in games, books, anime, and music is personal. Tying your library to a real-name account or an external developer/forum profile invites policing and judgment. Privacy is enforced as a system default, not a promise:

1. **Credentials only, zero auto-copy**: External OAuth (GitHub, Linux.DO), email, and anonymous invite codes act strictly as authentication and anti-sybil keys. We never auto-copy or backfill your external username, display name, avatar, email, or profile link onto `touched.page`.
2. **Independent pseudonym on `/onboarding`**: First-time OAuth sign-in seals the verified provider inside a short-lived `HttpOnly` cookie and opens `/onboarding` where you choose an independent `@handle` and display name (blank by default, with an optional neutral pseudonym generator).
3. **Strict opt-in public links**: External OAuth badges (`oauth_accounts.is_public`), personal blog URLs (`users.blog_url_public`), and self-hosted node URLs (`users.node_url_public`) all default to `false`. Even when opted in, public endpoints emit only `{ provider, username, profileUrl }`—never tokens or trust metadata.
4. **Account sovereignty & safety rails**:
   - **Default Work Visibility**: Choose `public` or `private` as the default for newly added works under `/settings` (`Archive` items and manually private items stay strictly private).
   - **OAuth unbind lockout guard**: Unbinding an OAuth provider requires confirmation, warns if it affects public posting eligibility, and blocks removal with HTTP `409` if it is your last login method.
   - **7-day handle cooldown**: Changing `@handle` lives in its own confirmation dialog with a 7-day cooldown instead of sitting inside routine profile saves.
   - **Private mutes (`user_mutes`)**: Mute any work (keyed by portable `namespace:externalId`) or account—whether you dislike a popular title or want to avoid spoilers. Mutes never leak publicly and travel inside your personal backup.

---

## 3. `N = 1` Personal Tool First, Discovery Second

Most social trackers fail because an empty network feels useless on Day 1. `touched.page` reverses that priority:

- **Works for a single user offline**: Even if nobody else exists or the central hub shuts down, `touched.page` (and self-hosted `touched-node`) must hold up as a fast cross-platform **Personal Media Library** (`库`) and personal blog (`随笔`).
- **Complex product, calm progressive surface**: `touched.page` deliberately fuses a personal media library, Gallery Pill 5-tier TierMaker & Poster Studio, zero-extension URL-paste & 10-provider keyless search across 84 verified sources (`catalog.touched.page`), shareable `/t/:id` topics, long-form Markdown blog with live-hydrated `<touched-work-card>` embeds, Tab 3 personal metadata overlays, optional browser extension, self-hosted node, open protocol, and MCP server. Complexity stays tucked into dedicated studio pages (`/@handle/works/:id/edit`, `/@handle/topics/:id/edit`, `/@handle/poster`, `/@handle/blog/new`) while reading screens stay quiet.
- **Strictly 2 content concepts**: Across the entire product there are only **Reviews** (`1 user × 1 work = 1 living record` in `user_work_states`, strictly requiring a `1..5` rating on public surfaces, non-commentable to eliminate score-policing, with a restrained monochrome heart that hides `0`) and **Posts** (titled long-form writing linked to `0–N` works, with comments open by default). No overlapping micro-composer or third activity feed.
- **Subjective 5-tier scale**: `S · A · B · C · D` (English/Japanese/Korean) and `夯 · 顶级 · 人上人 · NPC · 拉完了` (Chinese), customizable globally in `/settings` or per topic. No fake `5.0`-star precision or critic authority labels.

---

## 4. Strong Distribution, Weak Center (Nostr's Soul Without Event-Sourcing Bloat)

Purely centralized sites lock your data in; purely decentralized networks struggle with cross-user indexing and push private-key management onto ordinary readers. `touched.page` takes a pragmatic **strong-distribution, weak-center** path:

- **What we borrow from Nostr**: Physical separation of text and media (NSFW covers and backdrops **never** route through `/api/proxy/image`, never cache on server disk, and never enter `og:image` / `twitter:image`), static CORS-open `touched.json v1` with NIP-36 `contentWarning`, full JSON/OPML export & idempotent restore, and zero-SSRF browser Direct Node Pull from followed self-hosted nodes.
- **What we explicitly reject**: We do **not** turn a personal media library into immutable Nostr Event Sourcing. Libraries are high-frequency mutable state stores that need instant re-ranking, instant privacy flips, and clean withdrawal without managing `nsec` private keys. We keep a clean **State Snapshot** architecture while reserving forward-compatible `pubkey` / `relays` / `sig` fields on `touched.page/v1`.
- **Transparent Open-Core**: The multi-user discovery hub and WorkDB operations stay hosted; everything that protects personal ownership stays open source under layered attribution licenses—`touched-node`, `catalog-edge`, `extension`, and `touched-android` under `AGPL-3.0-only` + `NOTICE`, and `touched-frontend`, `extension-store`, `mcp`, and `touched.json v1` under `Apache-2.0` + `NOTICE`.

---

## 5. Visual Craft: Four Product Archetypes & Dual-Theme Contract

`touched.page` refuses generic enterprise dashboard chrome. Four visual archetypes anchor every screen:

- **Playnite**: Left library tree, 2:3 mini thumbnails, rating/theme/time grouping, and fast collector triage.
- **Emby**: Theater-grade ambient hero backdrops (`blur(14px)` aura when no dedicated wide artwork exists) and floating 2:3 posters.
- **Steam & Gallery Pill Walls**: Crisp 2:3 showcase walls, Gallery Pill Tier Walls (`96px` translucent left pill lane, uniform 5-tier rows, floating glass `#tp-tier-hover-card`), compact rating micro-cards, and visible taste clues.
- **Qidian-style long-form reading**: Comfortable CJKE line measure, clean hierarchy, quiet side TOC, and live-hydrated inline work cards.

Two exact themes let 2:3 artwork take center stage:

- **Pure Carbon Gallery Dark (`#09090B`)**: Neutral pure-carbon canvas with subtle top ambient light, elevated `#17171C -> #121216` cards edged by a `1px` soft-white specular top highlight, neutral zinc ink (`#F4F4F5` / `#A1A1AA` / `#787882`), and translucent glowing tier badges.
- **Porcelain Light (`#F4F5F8`)**: Cool paper canvas with crisp white cards, slate ink, `tp_theme` SSR cookie persistence, and `color-scheme: only light` to block reload flashes and mobile Auto Dark Mode corruption.

Desktop (`> 768px`) and mobile (`<= 768px`) diverge natively: desktop keeps the 2-column workbench, TierMaker, and 4-section sticky `/settings`; mobile uses a floating liquid-glass bottom dock, 0ms Soft-Nav route skeletons, smart auto-hide toolbars, borderless hairline lists, iOS-style drill-down `/settings`, and hides the traditional web footer.

---

## Next Steps

- Ready to start? Head to **[Quick Start](/guide/quick-start)**.
- Explore the workbench in **[Personal Media Library](/guide/library)**.
- Want your own server? See **[Self-Hosting touched-node](/guide/self-hosting)**.
