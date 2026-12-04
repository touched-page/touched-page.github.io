---
layout: home
title: touched.page
titleTemplate: 个人媒体库、博客、MCP 与跨媒介开放发现协议
description: 让人们在作品和文字之间相遇 — 跨媒介个人媒体库、免装扩展 84 源链接直收与联邦目录搜索、个人博客、官方 MCP 服务端与白盒品味发现网络。

hero:
  name: touched.page
  text: 让人们在作品和文字之间相遇。
  tagline: 跨媒介个人媒体库、个人博客、免装扩展 84 认证源链接直收与联邦目录搜索、官方 MCP 服务端与白盒品味发现网络。单人离线也完整好用，默认匿名、随时全量迁出，也可三分钟单容器自建节点。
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
    <h2 class="tp-section-title">Playnite 工作台、Emby 剧场舞台、画廊胶囊排榜墙与安静阅读。</h2>
    <p class="tp-section-lead">
      切换下方 13 个真实界面标签，直接查看白盒发现流、桌面个人媒体库、双 Tab 作品页、96px 画廊胶囊排榜与 <code>/t/:id</code> 分享主题、免密钥联邦目录搜索、粘贴链接直收、随笔实时卡片、Tab 3 个人元数据覆盖以及移动端 PWA 页面。点击右上角主题按钮可实时切换纯净碳黑（<code>#09090B</code>）与瓷白亮色（<code>#F4F5F8</code>）2× 实拍。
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
        就算全站只有你一个人，它先是一套顺手的跨平台个人媒体库与博客：全站严格只有 <strong>评价</strong> 与 <strong>随笔</strong> 两概念，依托 <code>catalog.touched.page</code> 实现免扩展粘贴链接直收 84 个认证源与 10 个免密钥源搜索、Tab 3 个人元数据覆盖、画廊胶囊五档排榜、随笔内嵌实时水合作品卡、WebSocket 实时热刷与官方 MCP。
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>默认匿名与完整撤回权</h3>
      <p>
        书影音游品味高度私人。外部 OAuth 与匿名邀请码只负责鉴权，绝不抄录外部身份；公开评价严格要求 <code>1..5</code> 打分且永久禁评防出警，未打分收藏绝不外泄；静音永久私密，社区多数共识 <code>#标签</code> 需 <code>&gt;= 3</code> 名合资格成员独立标出才显示，NSFW 封面直连浏览器且零服务端缓存。
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>强分布、弱中心，不做过度工程</h3>
      <p>
        四通道目录架构让核心服务端做到<strong>零外部目录 HTTP 出站请求</strong>（由 AGPL-3.0 协议的独立 <code>catalog-edge</code> Worker 与浏览器直连 API 分担）。每个空间原生提供 CORS <code>touched.json</code> 与 RSS、内容哈希不可变静态资源（<code>/assets/app.&lt;hash&gt;.{css,js}</code>）、全量备份、OPML 导迁与 PGlite 单容器独立节点直连。
      </p>
    </div>
  </div>
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Open-Core 开源生态 · AGPL-3.0 & Apache-2.0</div>
    <h2 class="tp-section-title">开放仓库与统一协议，随意自建、定制或参与共建。</h2>
    <p class="tp-section-lead">
      自建个人节点、独立边缘目录 Worker（<code>catalog-edge</code>）、零数据库 Vercel 前端、可选桌面扩展、声明式规则商店、Android 薄壳客户端（<code>touched</code>）、官方 MCP 服务端与 <code>touched.json v1</code> 规范全部在 <code>touched-page</code> 组织下公开维护。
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
