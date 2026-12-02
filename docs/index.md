---
layout: home
title: touched.page
titleTemplate: Personal Media Library, Blog & Open Discovery Protocol
description: Organize games, films, anime, books, and albums in one Personal Media Library, search official catalogs in-app, find kindred people via white-box taste overlap, and own your data on an open protocol.

hero:
  name: touched.page
  text: Meet people through works and writing.
  tagline: A cross-medium Personal Media Library, personal blog, federated catalog search, MCP server, and white-box discovery network. Works for N = 1 offline or hosted, with default pseudonymity and full data exit.
  actions:
    - theme: brand
      text: Open touched.page
      link: https://touched.page
    - theme: alt
      text: Read the Manifesto
      link: /guide/manifesto
    - theme: alt
      text: Self-Host in 3 Minutes
      link: /guide/self-hosting
---

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Real Interface · Pure Carbon Dark & Porcelain Light</div>
    <h2 class="tp-section-title">Playnite workbench, Emby theater, Steam wall, calm reading.</h2>
    <p class="tp-section-lead">
      Inspect the white-box discovery stream, desktop library workbench, dual-tab work page, shareable <code>/t/:id</code> topic, in-app federated catalog search, 5-tier board, mobile app shell, and iOS-style mobile settings. Toggle the top-bar theme switch for live Pure Carbon Dark (<code>#09090B</code>) and Porcelain Light (<code>#F4F5F8</code>) 2× captures.
    </p>
  </div>
  <ShowcaseTabs locale="en" />
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Core Paradigm</div>
    <h2 class="tp-section-title">No global averages. People and works are mutual currency.</h2>
    <p class="tp-section-lead">
      Every big catalog is trapped inside one medium's business model (Steam sells games, Goodreads sells books, Letterboxd tracks films) and flattens human taste into an average score. On <code>touched.page</code>, honest subjective tiers across all four media reveal people who share your exact taste—and following them surfaces cross-medium gems you would never search for.
    </p>
  </div>
  <BipartiteGraph locale="en" />
</section>

<section class="tp-landing-section">
  <div class="tp-pillars-grid">
    <div class="tp-pillar-card">
      <h3>N = 1 personal tool first</h3>
      <p>
        Even with zero followers or no hub, <code>touched.page</code> is a fast personal media library and blog: strictly 2 content concepts (<strong>Reviews</strong> + <strong>Posts</strong>), subjective 5-tier rankings, in-app federated search across Bangumi, Steam, VNDB, Apple Music & Google Books, shareable <code>/t/:id</code> topics, real-time WebSocket space sync, and official MCP for Claude / Cursor / OpenCode.
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>Default anonymity & full withdrawal</h3>
      <p>
        Media taste is personal. External OAuth is strictly a login key—never auto-copied to your profile. All bindings default private, reviews disable replies to stop score-policing, mutes stay private forever, OAuth unbind enforces lockout protection, handle changes carry a 7-day cooldown, and NSFW covers load browser-direct with zero server proxying.
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>Strong distribution, weak center</h3>
      <p>
        We borrow Nostr's text/media separation and data sovereignty without forcing Event-Sourcing or key-management onto a mutable library. Every space publishes CORS <code>touched.json</code> and RSS, exports idempotent JSON/OPML backups, self-hosts in one <code>touched-node</code> container on PGlite, and supports browser-direct peer node pulls.
      </p>
    </div>
  </div>
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Open-Core Ecosystem · MIT Licensed</div>
    <h2 class="tp-section-title">Open repositories and one protocol you can fork, self-host, or extend.</h2>
    <p class="tp-section-lead">
      Self-hosted personal node, zero-DB Vercel frontend, Manifest V3 extension, declarative rule store, Android thin-shell (<code>touched</code>), official MCP server, and <code>touched.json v1</code> all live openly under the <code>touched-page</code> GitHub organization.
    </p>
  </div>
  <EcosystemGrid locale="en" />
</section>

<section class="tp-landing-section">
  <div class="tp-cocreate-box">
    <div class="tp-cocreate-copy">
      <h2>Build the cross-medium web with us</h2>
      <p>
        Add a 10-line declarative JSON rule and safe circular badge for your favorite media site, connect your AI assistant via MCP, serve <code>touched.json</code> from your own blog, or run <code>touched-node</code> on your home server.
      </p>
    </div>
    <div class="tp-cocreate-actions">
      <a href="/guide/contributing" class="tp-action-link primary">How to Contribute</a>
      <a href="/guide/mcp" class="tp-action-link secondary">MCP Guide</a>
      <a href="/guide/protocol#interactive-protocol-playground" class="tp-action-link secondary">Protocol Playground</a>
      <a href="/guide/extension#interactive-rule-pack-validator" class="tp-action-link secondary">Rule Pack Validator</a>
    </div>
  </div>
</section>
