# Manifesto & Design Principles

`touched.page` exists because modern cultural platforms broke two things at once: they stopped being good personal tools, and they replaced human taste with global average scores and opaque recommendation algorithms.

This page explains the ideas behind `touched.page`—and the tradeoffs we choose not to make.

---

## 1. Skip Global Averages: People and Works Discover Each Other

Seeing an `8.1 / 10` on a mainstream review site tells you almost nothing about whether *you* will love a game or film. Global averages flatten the sharp qualities that make a work memorable to the right audience.

- **Single-medium silos are a business-model problem**: Steam sells games, Goodreads sells books, Letterboxd tracks film, Spotify streams music. Large platforms rarely help you jump across media because sending you elsewhere hurts their business. Human taste, however, crosses every medium naturally.
- **Two-way discovery**:
  1. **Works reveal people**: Every work page defaults to **For You** sorting—ranking reviewers by how closely their 5-tier ratings overlap with yours across *other* works, never by likes or follower counts.
  2. **People reveal cross-medium works**: Once shared taste points you to someone on your wavelength (`11 shared · 5 both rated S`), following them brings books, anime, albums, and essays across media you would never think to search for.
- **Clear feeds with an off-switch**: Vertical feeds are fast to scan; what ruins them is hidden ranking and pile-on arguments. Home `/` offers **For You** (which explains why each item appears and lets you turn personalization off in one click) and **Following** (a straightforward feed of the people you follow, grouping multiple rating-only updates from the same day into one compact strip).

---

## 2. Private by Default & Full Control Over Your Identity

Taste in games, books, anime, and music is personal. Tying your library to a real-name account or an external developer or forum profile invites judgment. Privacy is the default, not an afterthought:

1. **Login keys only, never auto-copied**: External logins (GitHub, Linux.DO), email, and invite codes are used strictly for sign-in and spam prevention. We never copy your external username, display name, avatar, email, or profile link onto `touched.page`.
2. **Choose your own pseudonym**: First-time sign-in takes you through onboarding where you pick an independent `@handle` and display name (with an optional neutral pseudonym generator).
3. **Opt-in public links**: External account badges, personal blog links, and self-hosted node URLs are all hidden by default until you explicitly enable them in Settings.
4. **Account safety rails**:
   - **Default visibility**: Pick whether newly added works start as public or private in `/settings` (archived and private entries always stay hidden).
   - **Safe sign-in management**: Unbinding an external login requires confirmation and blocks removing your last remaining login method so you never lock yourself out.
   - **Private mutes**: Mute any work or account—whether you dislike a popular title or want to avoid spoilers. Your mute list never appears publicly and travels with your personal backup.

---

## 3. A Good Personal Tool First, Discovery Second

Most social trackers fail because an empty network feels useless on Day 1. `touched.page` puts personal utility first:

- **Useful even on your own**: Even with zero followers—or running completely offline on your own `touched-node`—it works as a fast cross-medium **Personal Media Library** and personal blog.
- **Rich capability, calm screens**: `touched.page` brings together a media library, 5-tier ranking boards, poster export, quick link capture, shareable topic lists, Markdown essays with live work cards, an optional browser extension, self-hosting, an open JSON format, and MCP support. Editing controls live on dedicated editor pages so reading views stay quiet.
- **Just two content types**: Everything is either a **Review** (one living record per person per work, requiring a rating to appear publicly, with comments turned off to avoid score-policing) or a **Post** (a titled essay linked to any number of works, with comments open by default).
- **Subjective 5-tier scale**: `S · A · B · C · D` (English/Japanese/Korean) and `夯 · 顶级 · 人上人 · NPC · 拉完了` (Chinese), all customizable in `/settings` or per topic.

---

## 4. Open Data Without Extra Complexity

Purely centralized sites lock your data in; purely decentralized networks often make everyday editing clumsy and ask ordinary readers to manage cryptographic keys. `touched.page` takes a practical middle path:

- **What stays portable and open**: Mature work covers load directly in the browser without server image caching or social-preview leaks; every public space publishes a standard `touched.json` file and RSS feed; full JSON and OPML backups export and restore cleanly; and browsers can pull updates straight from followed self-hosted nodes.
- **Simple state, not forced key management**: A personal media library needs quick re-ranking, instant privacy switches, and clean deletion—without requiring users to manage private keys just to log a book.
- **Clear open-source boundaries**: Multi-user discovery and shared catalog maintenance run on the hosted service; everything needed to own, capture, host, and read your library (`touched-node`, `catalog-edge`, `extension`, `touched-android`, `touched-frontend`, `extension-store`, `mcp`, and `touched.json`) is open source under AGPL-3.0 or Apache-2.0.

---

## 5. Calm Design Across Desktop & Mobile

`touched.page` avoids cluttered dashboard tables and keeps the focus on cover art and writing:

- **Desktop**: A collector-style library tree paired with a spacious detail stage, visual 5-tier ranking walls, and comfortable long-form essay reading with a quiet table of contents.
- **Mobile**: A floating bottom navigation bar, clean borderless list rows, grouped drill-down settings, and a dedicated quick-share page for saving links on the go.
- **Dark & Light themes**: Neutral dark and light palettes that let colorful covers stand out without jarring flashes between page loads.

---

## Next Steps

- Ready to start? Head to **[Quick Start](/guide/quick-start)**.
- Explore how the library works in **[Personal Media Library](/guide/library)**.
- Want to run your own server? See **[Self-Hosting touched-node](/guide/self-hosting)**.
