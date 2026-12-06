import { defineConfig } from 'vitepress';

const HOSTNAME = 'https://touched-page.github.io';
const OG_IMAGE = `${HOSTNAME}/screenshots/discover-dark.png`;

export default defineConfig({
  title: 'touched.page',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: true,
  sitemap: {
    hostname: HOSTNAME,
    transformItems(items) {
      return items.filter(item => !/(^|\/)guide\/android$/.test(item.url));
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#2563EB' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'touched.page' }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:width', content: '2880' }],
    ['meta', { property: 'og:image:height', content: '1800' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],
  ],

  transformPageData(pageData) {
    const isZh = pageData.relativePath.startsWith('zh/');
    const canonicalPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '');
    const canonicalUrl = `${HOSTNAME}/${canonicalPath}`;
    const pageTitle = pageData.title
      ? (pageData.title === 'touched.page' ? 'touched.page' : `${pageData.title} | touched.page`)
      : 'touched.page';
    const pageDesc =
      pageData.description ||
      (isZh
        ? '让人们在作品和文字之间相遇 — 把游戏、影视、书籍与音乐收进同一个个人媒体库与博客，通过共同喜欢的作品遇见同好，数据随时可导出与自建。'
        : 'Meet people through works and writing — track games, films, books, and music in one personal media library and blog, find people who share your taste, and keep full control over your data.');

    pageData.frontmatter.head ??= [];
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { property: 'og:locale', content: isZh ? 'zh_CN' : 'en_US' }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDesc }],
    );
  },

  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'touched.page',

    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档',
              },
              modal: {
                noResultsText: '未找到相关结果',
                resetButtonTitle: '清除查询',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/touched-page' },
    ],
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'touched.page',
      description: 'Track games, films, books, and music in one calm personal media library and blog. Find people who share your taste and own your data.',
      themeConfig: {
        nav: [
          { text: 'Manifesto', link: '/guide/manifesto' },
          { text: 'Quick Start', link: '/guide/quick-start' },
          { text: 'Supported Sites', link: '/guide/supported-sites' },
          { text: 'MCP', link: '/guide/mcp' },
          { text: 'Architecture', link: '/guide/architecture' },
          { text: 'Protocol', link: '/guide/protocol' },
          { text: 'Self-Hosting', link: '/guide/self-hosting' },
          { text: 'Open App', link: 'https://touched.page' },
        ],
        sidebar: [
          {
            text: 'Start Here',
            items: [
              { text: 'Manifesto', link: '/guide/manifesto' },
              { text: 'Quick Start', link: '/guide/quick-start' },
              { text: 'Personal Media Library', link: '/guide/library' },
              { text: 'Supported Sites', link: '/guide/supported-sites' },
            ],
          },
          {
            text: 'Self-Hosting & Clients',
            items: [
              { text: 'Desktop & Mobile App (touched)', link: '/guide/app' },
              { text: 'Self-Hosting touched-node', link: '/guide/self-hosting' },
              { text: 'AI & MCP Server', link: '/guide/mcp' },
              { text: 'Extension & Rule Store', link: '/guide/extension' },
              { text: 'Custom Frontend & Embeds', link: '/guide/frontend' },
            ],
          },
          {
            text: 'Protocol & Architecture',
            items: [
              { text: 'Protocol touched.json v1', link: '/guide/protocol' },
              { text: 'Architecture & Open-Core', link: '/guide/architecture' },
              { text: 'Contributing & Co-Creation', link: '/guide/contributing' },
            ],
          },
        ],
        editLink: {
          pattern: 'https://github.com/touched-page/touched-page.github.io/edit/main/docs/:path',
          text: 'Edit this page on GitHub',
        },
        footer: {
          message: 'Open-core ecosystem under AGPL-3.0 (apps) & Apache-2.0 (protocol / SDKs). Built around works, writing, and data sovereignty.',
          copyright: 'touched.page · <a href="https://touched.page">touched.page</a> · <a href="https://github.com/touched-page">GitHub</a> · <a href="https://github.com/touched-page/feedback/issues">Feedback</a>',
        },
        docFooter: {
          prev: 'Previous',
          next: 'Next',
        },
        outline: {
          label: 'On this page',
          level: [2, 3],
        },
      },
    },

    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      title: 'touched.page',
      description: '让人们在作品和文字之间相遇 — 把游戏、影视、书籍与音乐收进同一个个人媒体库和博客，通过共同喜欢的作品发现同好。',
      themeConfig: {
        nav: [
          { text: '产品理念', link: '/zh/guide/manifesto' },
          { text: '快速开始', link: '/zh/guide/quick-start' },
          { text: '支持站点', link: '/zh/guide/supported-sites' },
          { text: 'MCP 接入', link: '/zh/guide/mcp' },
          { text: '系统架构', link: '/zh/guide/architecture' },
          { text: '开放协议', link: '/zh/guide/protocol' },
          { text: '自建部署', link: '/zh/guide/self-hosting' },
          { text: '访问主站', link: 'https://touched.page' },
        ],
        sidebar: [
          {
            text: '从这里开始',
            items: [
              { text: '产品理念与路线图', link: '/zh/guide/manifesto' },
              { text: '快速开始', link: '/zh/guide/quick-start' },
              { text: '个人媒体库与排榜', link: '/zh/guide/library' },
              { text: '支持站点', link: '/zh/guide/supported-sites' },
            ],
          },
          {
            text: '自建与多端客户端',
            items: [
              { text: '全平台客户端（touched）', link: '/zh/guide/app' },
              { text: '自建 touched-node', link: '/zh/guide/self-hosting' },
              { text: 'AI 与 MCP 接入', link: '/zh/guide/mcp' },
              { text: '浏览器扩展与规则商店', link: '/zh/guide/extension' },
              { text: '自定义前端与外链卡片', link: '/zh/guide/frontend' },
            ],
          },
          {
            text: '协议、架构与共建',
            items: [
              { text: '开放协议 touched.json v1', link: '/zh/guide/protocol' },
              { text: '系统架构与开源边界', link: '/zh/guide/architecture' },
              { text: '参与共建指南', link: '/zh/guide/contributing' },
            ],
          },
        ],
        editLink: {
          pattern: 'https://github.com/touched-page/touched-page.github.io/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页',
        },
        footer: {
          message: 'Open-Core 开源生态（应用 AGPL-3.0 · 协议与工具 Apache-2.0）· 让人们在作品和文字之间相遇',
          copyright: 'touched.page · <a href="https://touched.page">访问主站</a> · <a href="https://github.com/touched-page">GitHub</a> · <a href="https://github.com/touched-page/feedback/issues">问题反馈</a>',
        },
        docFooter: {
          prev: '上一页',
          next: '下一页',
        },
        outline: {
          label: '本页目录',
          level: [2, 3],
        },
        lastUpdated: {
          text: '更新于',
        },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '目录',
        darkModeSwitchLabel: '主题',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
      },
    },
  },
});
