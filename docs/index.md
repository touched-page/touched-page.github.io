---
layout: home
title: touched.page
titleTemplate: Personal Media Library, Blog & Open Discovery Protocol
description: Organize games, films, anime, books, and albums in one Personal Media Library, paste work URLs or search 84 verified sources zero-extension, find kindred people via white-box taste overlap, and own your data on an open protocol.

hero:
  name: touched.page
  text: Meet people through works and writing.
  tagline: A cross-medium Personal Media Library, personal blog, zero-extension URL capture & federated search across 84 verified sources, MCP server, and white-box discovery network. Works for N = 1 offline or hosted, with default pseudonymity and full data exit.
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
    <h2 class="tp-section-title">Playnite workbench, Emby theater, Gallery Pill Tier Wall, calm reading.</h2>
    <p class="tp-section-lead">
      Inspect the white-box discovery stream, desktop library workbench, dual-tab work page, Gallery Pill <code>/t/:id</code> & TierMaker boards, zero-extension federated search & URL-paste capture, live-hydrated essay cards, Tab 3 personal metadata overlays, and mobile PWA views. Toggle the top-bar theme switch for live Pure Carbon Dark (<code>#09090B</code>) and Porcelain Light (<code>#F4F5F8</code>) 2× captures.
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
        Even with zero followers or no hub, <code>touched.page</code> is a fast personal media library and blog: strictly 2 content concepts (<strong>Reviews</strong> + <strong>Posts</strong>), URL-paste & 10 keyless providers via <code>catalog.touched.page</code> across 84 verified sources, Tab 3 personal metadata overlays, Gallery Pill Tier Walls, live-hydrated <code>&lt;touched-work-card&gt;</code> essays, WebSocket space sync, and official MCP.
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>Default anonymity & full withdrawal</h3>
      <p>
        Media taste is personal. External OAuth and anonymous invite codes never touch your profile identity. All bindings default private, reviews require a <code>1..5</code> rating and disable replies to stop score-policing, mutes stay private forever, community <code>#tag</code> consensus waits for <code>&gt;= 3</code> taggers, and NSFW covers load browser-direct with zero server proxying.
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>Strong distribution, weak center</h3>
      <p>
        Our 4-channel catalog keeps the core server at zero outbound external catalog HTTP calls (powered by AGPL-3.0 <code>catalog-edge</code> + browser CORS APIs). Every space publishes <code>touched.json</code> and RSS, ships immutable content-hashed assets (<code>/assets/app.&lt;hash&gt;.{css,js}</code>), exports idempotent JSON/OPML backups, and self-hosts on PGlite with Direct Node Pull.
      </p>
    </div>
  </div>
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Open-Core Ecosystem · AGPL-3.0 & Apache-2.0</div>
    <h2 class="tp-section-title">Open repositories and one protocol you can fork, self-host, or extend.</h2>
    <p class="tp-section-lead">
      Self-hosted personal node, standalone Cloudflare Worker (<code>catalog-edge</code>), zero-DB Vercel frontend, optional Manifest V3 extension, declarative rule store, Android thin-shell (<code>touched</code>), official MCP server, and <code>touched.json v1</code> all live openly under the <code>touched-page</code> GitHub organization.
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
