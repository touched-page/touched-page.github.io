---
layout: home
title: touched.page
titleTemplate: 个人媒体库、博客、MCP 与跨媒介开放发现协议
description: 让人们在作品和文字之间相遇 — 把游戏、影视、书籍与音乐收进同一个个人媒体库，由作品发现人、再由人发现跨媒介作品，原生支持 MCP 与开放协议。

hero:
  name: touched.page
  text: 让人们在作品和文字之间相遇。
  tagline: 跨媒介个人媒体库、个人博客、官方 MCP 服务端与白盒品味发现网络。你可以直接使用主站，也可以三分钟单容器自建个人节点，或用 30 行代码让任意博客接入 touched.json v1。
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
    <div class="tp-section-eyebrow">真实界面预览 · 浅色 / 深色自适应</div>
    <h2 class="tp-section-title">产品能力可以厚重，交互表面保持克制。</h2>
    <p class="tp-section-lead">
      切换下方标签，直接查看白盒发现流、桌面媒体库工作台、歌单式分享主题页、五档排榜面板、移动端毛玻璃筛选与自建节点云端桥接。点击右上角主题按钮可实时切换浅色与深色中文截图。
    </p>
  </div>
  <ShowcaseTabs locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">核心范式</div>
    <h2 class="tp-section-title">人 ⇄ 作品：彼此交换的双向货币。</h2>
    <p class="tp-section-lead">
      单一媒介评分站既容易把人锁死在信息孤岛，又习惯把审美压扁成一个毫无区分度的全局均分。在 touched.page，游戏、番剧、书籍与唱片共同锚定你的品味——和你一样把《极乐迪斯科》排进「夯」的人，能顺手把你带向下一本好书或一张耐听的唱片。
    </p>
  </div>
  <BipartiteGraph locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-pillars-grid">
    <div class="tp-pillar-card">
      <h3>先是好用的个人工具，再是发现网络</h3>
      <p>
        就算零粉丝、完全离线，它首先也是一个顺手的跨平台个人媒体库与博客：7 个互斥系统列表、主观五档排榜、可分享 <code>/t/:id</code> 主题清单、标签与关联作品的随笔，并可通过 MCP 直连 Claude / Cursor / OpenCode。
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>从结构上杜绝评分争吵</h3>
      <p>
        默认匿名建号（OAuth 仅作鉴权凭据、绝不自动抄录外部身份）；评价关闭评论区以杜绝「评分出警」，随笔保留开放讨论；静音列表永久私密，认证域名门控公开外链，NSFW 封面直连浏览器且绝不经服务端缓存。
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>强分发、弱中心的数据主权</h3>
      <p>
        每个公开空间原生提供带 CORS 的 <code>touched.json</code> 与 RSS。随时导出全量备份与 OPML，用嵌入式 PGlite 自建 <code>touched-node</code>，并允许关注者通过浏览器直连你的独立节点。
      </p>
    </div>
  </div>
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Open-Core 开源生态 · MIT 协议</div>
    <h2 class="tp-section-title">开放仓库与统一协议，随意自建、定制或参与共建。</h2>
    <p class="tp-section-lead">
      自建个人节点、零数据库前端模板、桌面浏览器扩展、社区规则商店、Android 薄壳客户端、官方 MCP 服务端与开放协议规范全部在 <code>touched-page</code> 组织下公开维护。
    </p>
  </div>
  <EcosystemGrid locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-cocreate-box">
    <div class="tp-cocreate-copy">
      <h2>一起把跨媒介书影音游生态做活</h2>
      <p>
        你可以用 10 行声明式 JSON 和圆形徽标为常去的站点提一条规则 PR，通过 MCP 接入你的 AI 工作流，在自己的博客发布一份 <code>touched.json</code>，或直接参与自建节点与 Android 客户端开发。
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
