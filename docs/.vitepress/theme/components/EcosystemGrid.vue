<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  locale?: 'en' | 'zh';
}>();

const items = computed(() => {
  if (props.locale === 'zh') {
    return [
      {
        name: 'touched-app',
        badge: 'AGPL-3.0 · 五端客户端',
        desc: '全平台客户端（touched），覆盖 Windows、macOS、Linux、Android 与 iOS，支持离线阅读、本机 Steam/GOG/Epic 游戏扫描与启动、系统分享入库、本地海报导出与节点切换。',
        href: 'https://github.com/touched-page/touched-app',
        docHref: '/zh/guide/app',
        docLabel: '客户端指南',
        icon: 'devices',
      },
      {
        name: 'touched-node',
        badge: 'AGPL-3.0 · Docker 自建',
        desc: '单人自建个人媒体库与博客节点。自带本地数据库（也可换外接 PostgreSQL），支持可分享主题页、RSS、touched.json、全量备份与内置 MCP。',
        href: 'https://github.com/touched-page/touched-node',
        docHref: '/zh/guide/self-hosting',
        docLabel: '部署文档',
        icon: 'server',
      },
      {
        name: 'catalog-edge',
        badge: 'AGPL-3.0 · Cloudflare Workers',
        desc: '独立目录解析 Worker：支持数十个书影音游站点（含 Xbox 与 NeoDB）的粘贴链接填表与多源目录搜索，零运行时依赖，可一键部署到自己的 Cloudflare 账号。',
        href: 'https://github.com/touched-page/catalog-edge',
        docHref: 'https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge',
        docLabel: '一键部署',
        externalDoc: true,
        icon: 'edge',
      },
      {
        name: 'touched-frontend',
        badge: 'Apache-2.0 · Vercel 模板',
        desc: '一键部署到 Vercel 的独立博客与媒体库前端，无需维护数据库，附带可嵌入任意静态博客的 <touched-work-card> 卡片。',
        href: 'https://github.com/touched-page/touched-frontend',
        docHref: '/zh/guide/frontend',
        docLabel: '模板指南',
        icon: 'layout',
      },
      {
        name: 'extension',
        badge: 'AGPL-3.0 · Chrome / Edge',
        desc: '可选浏览器扩展：浏览作品页时一键打分、写评与关联多平台来源，也适合需要浏览器登录才能访问的站点。',
        href: 'https://github.com/touched-page/extension',
        docHref: '/zh/guide/extension',
        docLabel: '扩展说明',
        icon: 'puzzle',
      },
      {
        name: 'extension-store',
        badge: 'Apache-2.0 · 纯 JSON 规则',
        desc: '社区站点规则目录。不执行任何远程脚本，提交一份简短的 JSON 规则即可让扩展支持新的书影音游网站。',
        href: 'https://github.com/touched-page/extension-store',
        docHref: '/zh/guide/extension#提交你的站点规则',
        docLabel: '提交规则 PR',
        icon: 'store',
      },
      {
        name: 'mcp',
        badge: 'Apache-2.0 · AI 接入',
        desc: '官方 MCP 服务，让 Claude Desktop、Cursor、OpenCode 读取你的品味画像与媒体库，或帮你起草私密随笔草稿。',
        href: 'https://github.com/touched-page/mcp',
        docHref: '/zh/guide/mcp',
        docLabel: 'MCP 指南',
        icon: 'mcp',
      },
      {
        name: 'touched.json v1',
        badge: 'Apache-2.0 · 开放格式',
        desc: '静态文件就能运行的公开数据与跨节点订阅格式，搭配 OPML 订阅导出与全量备份，把自建节点和个人博客连在一起。',
        href: '/zh/guide/protocol',
        docHref: '/zh/guide/protocol',
        docLabel: '阅读协议',
        icon: 'braces',
        internal: true,
      },
      {
        name: 'feedback',
        badge: '公开反馈与建议',
        desc: '遇到 Bug、希望补充新站点，或有产品体验建议？欢迎直接在公开反馈仓库发起 Issue 讨论。',
        href: 'https://github.com/touched-page/feedback',
        docHref: 'https://github.com/touched-page/feedback/issues',
        docLabel: '提交反馈',
        externalDoc: true,
        icon: 'feedback',
      },
    ];
  }
  return [
    {
      name: 'touched-app',
      badge: 'AGPL-3.0 · 5 Platforms',
      desc: 'Dedicated touched app for Windows, macOS, Linux, Android, and iOS—with offline reading, local Steam/GOG/Epic game scanning and launch, Android share-to-add, local poster export, and node switching.',
      href: 'https://github.com/touched-page/touched-app',
      docHref: '/guide/app',
      docLabel: 'App Guide',
      icon: 'devices',
    },
    {
      name: 'touched-node',
      badge: 'AGPL-3.0 · Self-Hosted',
      desc: 'Single-container personal media library and blog with a built-in database (or PostgreSQL), shareable topics, RSS, touched.json, full backups, and built-in MCP.',
      href: 'https://github.com/touched-page/touched-node',
      docHref: '/guide/self-hosting',
      docLabel: 'Self-Hosting Guide',
      icon: 'server',
    },
    {
      name: 'catalog-edge',
      badge: 'AGPL-3.0 · Cloudflare Workers',
      desc: 'Lightweight Worker that searches public media catalogs and prefills work details from pasted links across dozens of sites (including Xbox and NeoDB), ready for one-click deploy.',
      href: 'https://github.com/touched-page/catalog-edge',
      docHref: 'https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge',
      docLabel: '1-Click Deploy',
      externalDoc: true,
      icon: 'edge',
    },
    {
      name: 'touched-frontend',
      badge: 'Apache-2.0 · Vercel Template',
      desc: 'Customizable personal blog and media library template for Vercel with no database to manage, plus the <touched-work-card> widget for Hugo, Astro, or WordPress.',
      href: 'https://github.com/touched-page/touched-frontend',
      docHref: '/guide/frontend',
      docLabel: 'Frontend Guide',
      icon: 'layout',
    },
    {
      name: 'extension',
      badge: 'AGPL-3.0 · Chrome / Edge',
      desc: 'Optional browser extension for saving, rating, and linking works in one click while browsing—especially helpful on login-gated sites.',
      href: 'https://github.com/touched-page/extension',
      docHref: '/guide/extension',
      docLabel: 'Extension Guide',
      icon: 'puzzle',
    },
    {
      name: 'extension-store',
      badge: 'Apache-2.0 · Plain JSON Rules',
      desc: 'Community directory of site capture rules with zero remote JavaScript. Add one-click support for a new media site in a short pull request.',
      href: 'https://github.com/touched-page/extension-store',
      docHref: '/guide/extension#submit-a-site-rule-pr',
      docLabel: 'Submit a Rule PR',
      icon: 'store',
    },
    {
      name: 'mcp',
      badge: 'Apache-2.0 · AI Integration',
      desc: 'Official MCP server connecting your media library, ratings, and private post drafts to Claude Desktop, Cursor, and OpenCode.',
      href: 'https://github.com/touched-page/mcp',
      docHref: '/guide/mcp',
      docLabel: 'MCP Guide',
      icon: 'mcp',
    },
    {
      name: 'touched.json v1',
      badge: 'Apache-2.0 · Open Format',
      desc: 'Static-friendly public JSON format for profiles, reviews, and posts—paired with OPML, RSS, and full backups so any blog or personal server can join.',
      href: '/guide/protocol',
      docHref: '/guide/protocol',
      docLabel: 'Read Spec',
      icon: 'braces',
      internal: true,
    },
    {
      name: 'feedback',
      badge: 'Issues & Ideas',
      desc: 'Found a bug, want support for another site, or have a product suggestion? Share it in our public feedback repository.',
      href: 'https://github.com/touched-page/feedback',
      docHref: 'https://github.com/touched-page/feedback/issues',
      docLabel: 'Open Issue',
      externalDoc: true,
      icon: 'feedback',
    },
  ];
});
</script>

<template>
  <div class="tp-eco-grid">
    <article v-for="item in items" :key="item.name" class="tp-eco-card" :class="{ 'is-wide': item.wide }">
      <div class="tp-eco-top">
        <div class="tp-eco-title-row">
          <span class="tp-eco-icon" aria-hidden="true">
            <svg v-if="item.icon === 'server'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/></svg>
            <svg v-else-if="item.icon === 'edge'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            <svg v-else-if="item.icon === 'layout'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
            <svg v-else-if="item.icon === 'puzzle'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/></svg>
            <svg v-else-if="item.icon === 'store'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            <svg v-else-if="item.icon === 'devices'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="10" rx="2"/><line x1="6" y1="18" x2="12" y2="18"/><line x1="9" y1="14" x2="9" y2="18"/><rect x="15" y="9" width="7" height="11" rx="1.5"/><line x1="18.5" y1="17.5" x2="18.51" y2="17.5"/></svg>
            <svg v-else-if="item.icon === 'feedback'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <svg v-else-if="item.icon === 'mcp'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>
            <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"/></svg>
          </span>
          <h3>{{ item.name }}</h3>
        </div>
        <span class="tp-eco-badge">{{ item.badge }}</span>
      </div>
      <p class="tp-eco-desc">{{ item.desc }}</p>
      <div class="tp-eco-links">
        <a
          :href="item.docHref"
          :target="item.externalDoc ? '_blank' : undefined"
          :rel="item.externalDoc ? 'noopener noreferrer' : undefined"
          class="tp-eco-link primary"
        >{{ item.docLabel }} →</a>
        <a
          v-if="!item.internal"
          :href="item.href"
          target="_blank"
          rel="noopener noreferrer"
          class="tp-eco-link"
        >GitHub</a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.tp-eco-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.tp-eco-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: var(--tp-doc-card-bg);
  border: 1px solid var(--tp-doc-card-border);
  border-radius: 16px;
  padding: 20px;
  backdrop-filter: blur(12px);
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.tp-eco-card.is-wide {
  grid-column: span 2;
}

.tp-eco-card:hover {
  border-color: var(--tp-doc-card-border-hover);
  transform: translateY(-2px);
}

.tp-eco-top {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;
}

.tp-eco-card.is-wide .tp-eco-top {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}

.tp-eco-title-row {
  display: flex;
  align-items: center;
  gap: 9px;
}

.tp-eco-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
}

.tp-eco-title-row h3 {
  margin: 0 !important;
  font-size: 1rem !important;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-1);
}

.tp-eco-badge {
  display: inline-flex;
  align-self: flex-start;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.tp-eco-desc {
  margin: 0 0 16px !important;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  flex: 1;
}

.tp-eco-links {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 0.85rem;
  font-weight: 600;
}

.tp-eco-link {
  color: var(--vp-c-text-2) !important;
  text-decoration: none !important;
}

.tp-eco-link.primary {
  color: var(--vp-c-brand-1) !important;
}

.tp-eco-link:hover {
  text-decoration: underline !important;
}

@media (max-width: 960px) {
  .tp-eco-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .tp-eco-card.is-wide {
    grid-column: span 1;
  }
  .tp-eco-card.is-wide .tp-eco-top {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .tp-eco-grid {
    grid-template-columns: 1fr;
  }
  .tp-eco-card.is-wide .tp-eco-top {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
