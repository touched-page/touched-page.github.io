<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  locale?: 'en' | 'zh';
}>();

const items = computed(() => {
  if (props.locale === 'zh') {
    return [
      {
        name: 'touched-node',
        badge: 'AGPL-3.0 · Docker / PGlite',
        desc: '单人自建个人媒体库与博客节点。内置嵌入式 PGlite（零外置数据库）、核心服务端零外部目录出站、可分享 /t/:id 主题页、原生 /mcp 端点与全量备份，可选搭配独立 catalog-edge。',
        href: 'https://github.com/touched-page/touched-node',
        docHref: '/zh/guide/self-hosting',
        docLabel: '部署文档',
        icon: 'server',
      },
      {
        name: 'catalog-edge',
        badge: 'AGPL-3.0 · Cloudflare Workers',
        desc: '零运行时依赖的独立边缘 Worker：覆盖 84 个认证来源的防 SSRF URL 解析（/v1/extract）、15 个免密钥与中日韩书库搜索源及 10 分钟 HMAC 签名，支持一键部署。',
        href: 'https://github.com/touched-page/catalog-edge',
        docHref: 'https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge',
        docLabel: '一键部署',
        externalDoc: true,
        icon: 'edge',
      },
      {
        name: 'touched-frontend',
        badge: 'Apache-2.0 · Vercel 零数据库',
        desc: '一键部署到 Vercel 的开源独立博客与媒体库前端，通过服务端作用域密钥连接主站或自建节点，附带可嵌入任意博客的 <touched-work-card>。',
        href: 'https://github.com/touched-page/touched-frontend',
        docHref: '/zh/guide/frontend',
        docLabel: '模板指南',
        icon: 'layout',
      },
      {
        name: 'extension',
        badge: 'AGPL-3.0 · Manifest V3',
        desc: '可选桌面浏览器伴侣扩展：配合站内 84 个认证源链接直收，专门攻克 Cloudflare 盾与登录墙站点并支持浏览时一键收录，内置 12 站点入门包（v1.2.0 含声明式安全 badge 圆标）。',
        href: 'https://github.com/touched-page/extension',
        docHref: '/zh/guide/extension',
        docLabel: '扩展说明',
        icon: 'puzzle',
      },
      {
        name: 'extension-store',
        badge: 'Apache-2.0 · 声明式 JSON',
        desc: '社区站点规则商店注册表。零远程 JavaScript，只靠一份声明式 JSON 与安全 badge 徽标就能为任意书影音游站点提交 10 行 PR 支持一键收录。',
        href: 'https://github.com/touched-page/extension-store',
        docHref: '/zh/guide/extension#提交你的站点规则',
        docLabel: '提交规则 PR',
        icon: 'store',
      },
      {
        name: 'touched-android',
        badge: 'AGPL-3.0 · Kotlin / APK',
        desc: '轻量级 Android WebView 薄壳客户端，与 PWA /share 及 catalog-edge 协同工作，支持豆瓣、起点、Bilibili、微信读书、Steam 系统分享直收与端侧零跨域抓取。',
        href: 'https://github.com/touched-page/touched-android',
        docHref: '/zh/guide/android',
        docLabel: '下载 APK',
        icon: 'phone',
      },
      {
        name: 'mcp',
        badge: 'Apache-2.0 · Streamable HTTP + stdio',
        desc: '官方 Model Context Protocol 服务端，提供 12 个只读与安全写入工具，免安装远程 /mcp 或本地 npx 直连 Claude Desktop、Cursor、OpenCode 与 OpenChamber。',
        href: 'https://github.com/touched-page/mcp',
        docHref: '/zh/guide/mcp',
        docLabel: 'MCP 指南',
        icon: 'mcp',
      },
      {
        name: 'touched.json v1',
        badge: 'Apache-2.0 · 开放协议 / CORS 直连',
        desc: '静态文件就能跑的公开数据与跨节点订阅协议。含 NIP-36 NSFW 分级、OPML 2.0、全量备份导入与 30 行上手模板，把开源仓库矩阵和任意个人博客串成一张网。',
        href: '/zh/guide/protocol',
        docHref: '/zh/guide/protocol',
        docLabel: '阅读协议',
        icon: 'braces',
        internal: true,
        wide: true,
      },
    ];
  }
  return [
    {
      name: 'touched-node',
      badge: 'AGPL-3.0 · Docker / PGlite',
      desc: 'Single-user Personal Media Library, blog, and open protocol node with embedded PGlite (or PostgreSQL), zero-outbound core server, shareable /t/:id topics, built-in /mcp endpoint, full backup/restore, and optional catalog-edge integration.',
      href: 'https://github.com/touched-page/touched-node',
      docHref: '/guide/self-hosting',
      docLabel: 'Self-Hosting Guide',
      icon: 'server',
    },
    {
      name: 'catalog-edge',
      badge: 'AGPL-3.0 · Cloudflare Workers',
      desc: 'Zero-runtime-dependency Cloudflare Worker for 84-site SSRF-hardened URL metadata extraction (/v1/extract), 15 keyless & CJK catalog providers, and 10-minute HMAC catalogSig signing with 1-click deploy.',
      href: 'https://github.com/touched-page/catalog-edge',
      docHref: 'https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge',
      docLabel: '1-Click Deploy',
      externalDoc: true,
      icon: 'edge',
    },
    {
      name: 'touched-frontend',
      badge: 'Apache-2.0 · Zero-DB Vercel',
      desc: 'One-click Vercel blog and media library template powered by server-side scoped API keys, plus the standalone <touched-work-card> Web Component for Hugo, Astro, or WordPress.',
      href: 'https://github.com/touched-page/touched-frontend',
      docHref: '/guide/frontend',
      docLabel: 'Frontend Guide',
      icon: 'layout',
    },
    {
      name: 'extension',
      badge: 'AGPL-3.0 · Manifest V3',
      desc: 'Optional desktop companion complementing our 84 verified sources for Cloudflare-shielded or login-walled pages and 1-click browsing capture, shipping with 12-site starter rules (v1.2.0 declarative circular badges).',
      href: 'https://github.com/touched-page/extension',
      docHref: '/guide/extension',
      docLabel: 'Extension Guide',
      icon: 'puzzle',
    },
    {
      name: 'extension-store',
      badge: 'Apache-2.0 · Declarative JSON',
      desc: 'Community site-rules registry with zero remote JavaScript. Add one-click capture support and safe circular badges for any media site in a 10-line declarative JSON PR.',
      href: 'https://github.com/touched-page/extension-store',
      docHref: '/guide/extension#submit-a-site-rule-pr',
      docLabel: 'Submit a Rule PR',
      icon: 'store',
    },
    {
      name: 'touched-android',
      badge: 'AGPL-3.0 · Kotlin / APK',
      desc: 'Thin Android WebView shell working alongside Mobile PWA /share and catalog-edge to deliver native ACTION_SEND capture from Qidian, Douban, Bilibili, WeRead, and Steam plus zero-CORS on-device extraction.',
      href: 'https://github.com/touched-page/touched-android',
      docHref: '/guide/android',
      docLabel: 'Download APK',
      icon: 'phone',
    },
    {
      name: 'mcp',
      badge: 'Apache-2.0 · Streamable HTTP + stdio',
      desc: 'Official Model Context Protocol server exposing 12 curated safe tools over remote /mcp or local npx stdio for Claude Desktop, Cursor, OpenCode, and OpenChamber.',
      href: 'https://github.com/touched-page/mcp',
      docHref: '/guide/mcp',
      docLabel: 'MCP Guide',
      icon: 'mcp',
    },
    {
      name: 'touched.json v1',
      badge: 'Apache-2.0 · Open Protocol / CORS',
      desc: 'Static-friendly public profile, review, and post protocol with NIP-36 NSFW warnings, browser Direct Node Pull, OPML 2.0, and 30-line starter implementations unifying the open repositories and any external blog.',
      href: '/guide/protocol',
      docHref: '/guide/protocol',
      docLabel: 'Read Spec',
      icon: 'braces',
      internal: true,
      wide: true,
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
            <svg v-else-if="item.icon === 'phone'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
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
