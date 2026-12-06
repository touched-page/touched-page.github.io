---
layout: home
title: touched.page
titleTemplate: 个人媒体库、博客与跨媒介同好发现
description: 把游戏、影视、书籍与音乐收进同一个安静的个人媒体库和博客。用自己的五档标准打分写评，在独立马甲下通过共同喜欢的作品发现同好，数据随时完整导出或自建托管。

hero:
  name: touched.page
  text: 让人们在作品和文字之间相遇。
  tagline: 把游戏、影视、书籍与音乐收进同一个安静的个人媒体库和博客。用自己的五档标准打分写评，在独立马甲下通过共同喜欢的作品发现同好，数据随时完整导出或自建托管。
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
    <div class="tp-section-eyebrow">界面预览 · 深浅双色主题</div>
    <h2 class="tp-section-title">个人媒体库、五档排榜与长文阅读，收进同一处空间。</h2>
    <p class="tp-section-lead">
      切换下方界面标签，查看发现流、个人媒体库、作品详情页、五档排榜与可分享主题页、站内搜索、粘贴链接直收、随笔阅读以及手机端页面。点击右上角主题按钮可实时切换深色与浅色预览。
    </p>
  </div>
  <ShowcaseTabs locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">发现方式</div>
    <h2 class="tp-section-title">告别大众均分，由作品遇见同好。</h2>
    <p class="tp-section-lead">
      大多数书影音游平台被锁在各自单一媒介里，大众均分也早就把不同品味抹平了。在 <code>touched.page</code>，游戏、影视、书籍与音乐共用一套主观五档——通过共同喜欢的作品发现同频的人，再顺着他们发现跨媒介的好作品。
    </p>
  </div>
  <BipartiteGraph locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-pillars-grid">
    <div class="tp-pillar-card">
      <h3>先是顺手的个人媒体库</h3>
      <p>
        就算完全一个人离线使用，它也是一套顺手的个人媒体库与博客：用自己的五档标签打分、按主题整理片单、在海报工作室导出排榜图、写评价或带作品卡片的长篇随笔，支持站内直搜、粘贴链接或从公开 Bangumi / AniList 收藏挑选入库。
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>默认匿名，减少社交负担</h3>
      <p>
        看什么、玩什么是私人的事。登录账号只用于验证，不会自动复制你的外部昵称、头像或主页链接；评价不设评论区避免争吵，屏蔽和外链默认私密，敏感封面只在你的设备上本地模糊显示。
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>数据归你，随时带走或自建</h3>
      <p>
        随时导出完整的 JSON 备份与 OPML 订阅列表，自带 RSS 与开放的 <code>touched.json</code>，支持通过 MCP 接入 Claude、Cursor 等 AI 助手，也能用 Docker 几分钟部署属于自己的独立节点。
      </p>
    </div>
  </div>
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">开源生态 · AGPL-3.0 & Apache-2.0</div>
    <h2 class="tp-section-title">开放工具与统一协议，自由自建、定制或参与共建。</h2>
    <p class="tp-section-lead">
      覆盖五端的 <code>touched</code> 客户端（Windows、macOS、Linux、Android、iOS）、自建个人节点、目录解析 Worker、Vercel 博客模板、可选浏览器扩展、社区规则目录、官方 MCP 服务与 <code>touched.json</code> 协议均在 GitHub 公开维护。
    </p>
  </div>
  <EcosystemGrid locale="zh" />
</section>

<section class="tp-landing-section">
  <div class="tp-cocreate-box">
    <div class="tp-cocreate-copy">
      <h2>一起共建</h2>
      <p>
        用一份简短的 JSON 规则为喜欢的站点补充一键收录，通过 MCP 接入你的 AI 助手，在自己的博客发布 <code>touched.json</code>，把 <code>touched-node</code> 部署在自己的服务器上，或在 <code>touched-page/feedback</code> 提交问题与想法。
      </p>
    </div>
    <div class="tp-cocreate-actions">
      <a href="/zh/guide/contributing" class="tp-action-link primary">参与共建指南</a>
      <a href="/zh/guide/app" class="tp-action-link secondary">全平台客户端</a>
      <a href="/zh/guide/mcp" class="tp-action-link secondary">MCP 接入指南</a>
      <a href="https://github.com/touched-page/feedback/issues" target="_blank" rel="noopener noreferrer" class="tp-action-link secondary">问题反馈</a>
    </div>
  </div>
</section>
