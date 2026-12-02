---
layout: home
title: touched.page
titleTemplate: 个人媒体库、博客、MCP 与跨媒介开放发现协议
description: 让人们在作品和文字之间相遇 — 跨媒介个人媒体库、站内联邦目录搜索、个人博客、官方 MCP 服务端与白盒品味发现网络。

hero:
  name: touched.page
  text: 让人们在作品和文字之间相遇。
  tagline: 跨媒介个人媒体库、个人博客、站内联邦目录搜索、官方 MCP 服务端与白盒品味发现网络。单人离线也完整好用，默认匿名、随时全量迁出，也可三分钟单容器自建节点。
  actions:
    - theme: brand
      text: 访问 touched.page
      link: https://touched.page
    - theme: alt
      text: 阅读产品理念
      link: /zh/guide/manifesto
    - theme: alt
      text: 三分钟自建节点
      link: /zh/guide/self-hosting
---

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">真实界面实拍 · 纯净碳黑画廊 / 瓷白亮色</div>
    <h2 class="tp-section-title">Playnite 工作台、Emby 剧场舞台、Steam 海报墙与安静阅读。</h2>
    <p class="tp-section-lead">
      切换下方标签，直接查看白盒发现流、桌面个人媒体库、双 Tab 作品详情页、歌单式 <code>/t/:id</code> 分享主题、站内官方目录搜索、五档排榜、移动端 App 框架与 iOS 二级设置页。点击右上角主题按钮可实时切换纯净碳黑（<code>#09090B</code>）与瓷白亮色（<code>#F4F5F8</code>）2× 实拍。
    </p>
  </div>
  <ShowcaseTabs locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">核心范式</div>
    <h2 class="tp-section-title">反对全局均分榜，以「人 ⇄ 作品」互为货币。</h2>
    <p class="tp-section-lead">
      大厂做不到跨媒介，是因为商业围墙锁死了（Steam 只卖游戏、起点只卖网文、豆瓣和 Letterboxd 困在各自垂类），大众均分也早就把不同品味拉成了无意义的平均数。在 <code>touched.page</code>，游戏、影视、书籍与唱片共用同一套主观五档——由作品发现同频之人，再由人带你跨过媒介围墙。
    </p>
  </div>
  <BipartiteGraph locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-pillars-grid">
    <div class="tp-pillar-card">
      <h3>N = 1 个人工具优先</h3>
      <p>
        就算全站只有你一个人，它先是一套顺手的跨平台个人媒体库与博客：全站严格只有 <strong>评价</strong> 与 <strong>随笔</strong> 两概念，内置 Bangumi / Steam / VNDB / Apple Music / Google Books 站内联邦搜索、五档排榜、<code>/t/:id</code> 分享主题、个人空间 WebSocket 实时热刷与官方 MCP。
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>默认匿名与完整撤回权</h3>
      <p>
        书影音游品味高度私人。外部 OAuth 只作登录与防滥用钥匙，绝不自动复制头像、用户名或主页；外链默认关闭、支持默认入库可见性设置、OAuth 解绑防锁死、改名设 7 天冷却；评价禁评杜绝评分出警，静音永久私密，NSFW 封面客户端直连且零服务端缓存。
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>强分布、弱中心，不做过度工程</h3>
      <p>
        借 Nostr 的图文物理分离与数据主权，而不把高频编辑的个人库重构成事件溯源、不把私钥门槛推给普通人。每个空间原生提供 CORS <code>touched.json</code> 与 RSS，支持全量备份、OPML 导迁、单容器 <code>touched-node</code>（PGlite）与浏览器直连同好独立节点。
      </p>
    </div>
  </div>
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Open-Core 开源生态 · MIT 协议</div>
    <h2 class="tp-section-title">开放仓库与统一协议，随意自建、定制或参与共建。</h2>
    <p class="tp-section-lead">
      自建个人节点、零数据库 Vercel 前端、桌面浏览器扩展、声明式规则商店、Android 薄壳客户端（<code>touched</code>）、官方 MCP 服务端与 <code>touched.json v1</code> 规范全部在 <code>touched-page</code> 组织下公开维护。
    </p>
  </div>
  <EcosystemGrid locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-cocreate-box">
    <div class="tp-cocreate-copy">
      <h2>一起把跨媒介书影音游生态做活</h2>
      <p>
        你可以用 10 行声明式 JSON 和安全圆形徽标为常去的站点提一条规则 PR，通过 MCP 接入你的 AI 工作流，在自己的博客发布一份 <code>touched.json</code>，或直接把 <code>touched-node</code> 跑在自己的 NAS 和 VPS 上。
      </p>
    </div>
    <div class="tp-cocreate-actions">
      <a href="/zh/guide/contributing" class="tp-action-link primary">参与共建指南</a>
      <a href="/zh/guide/mcp" class="tp-action-link secondary">MCP 接入指南</a>
      <a href="/zh/guide/protocol#在线协议校验与预览演练场" class="tp-action-link secondary">协议演练场</a>
      <a href="/zh/guide/extension#在线规则包校验与-url-测试器" class="tp-action-link secondary">规则校验器</a>
    </div>
  </div>
</section>
