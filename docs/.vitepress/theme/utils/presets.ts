export const PROTOCOL_PRESETS = {
  valid: JSON.stringify(
    {
      protocol: 'touched.page/v1',
      generatedAt: '2026-12-02T14:20:00.000Z',
      profile: {
        handle: 'lin',
        displayName: '林深 · Lin',
        bio: 'CRPGs, old anime, sci-fi paperbacks, and records.',
        spaceUrl: 'https://library.lin.example',
        touchedJsonUrl: 'https://library.lin.example/touched.json',
        tierLabels: { '5': '夯', '4': '顶级', '3': '人上人', '2': 'NPC', '1': '拉完了' },
      },
      reviews: [
        {
          id: 'rev-disco-1',
          rating: 5,
          tierLabel: '夯',
          statusText: '二周目通关',
          note: '开局摘领带死了两次，对话树写得真绝，冰面上看到竹节虫那段直接坐直了。',
          updatedAt: '2026-12-01T10:30:00.000Z',
          work: {
            publicId: 'k7m4p9x2',
            title: '极乐迪斯科 / Disco Elysium',
            category: 'game',
            creator: 'ZA/UM',
            releaseYear: 2019,
            sources: [{ namespace: 'steam', externalId: '632470', canonicalUrl: 'https://store.steampowered.com/app/632470/' }],
          },
        },
        {
          id: 'rev-rancex-1',
          rating: 3,
          tierLabel: '人上人',
          statusText: '一周目通路线',
          note: '系列三十年收官真没糊弄人，策略深度放到今天还是独一档。',
          contentWarning: 'nsfw',
          updatedAt: '2026-11-22T09:00:00.000Z',
          work: {
            publicId: 'r9x4k2n7',
            title: 'Rance X -決戦-',
            category: 'game',
            creator: 'AliceSoft',
            releaseYear: 2018,
            sources: [{ namespace: 'erogamescape', externalId: '25420', canonicalUrl: 'https://erogamescape.dyndns.org/~ap2/ero/toukei_kaiseki/game.php?game=25420' }],
          },
        },
      ],
      posts: [
        {
          id: 'post-disco-inland',
          slug: 'disco-inland-empire-run',
          title: '二周目《极乐迪斯科》：为什么内陆帝国线最值得走',
          summary: '一周目靠逻辑和视觉计算硬推主线，二周目拉满内陆帝国和感同身受，整个马丁内斯的对话走向完全变了样。',
          url: 'https://library.lin.example/articles/disco-inland-empire-run',
          publishedAt: '2026-11-30T08:00:00.000Z',
          workSources: [{ workPublicId: 'k7m4p9x2', namespace: 'steam', externalId: '632470', canonicalUrl: 'https://store.steampowered.com/app/632470/' }],
        },
      ],
    },
    null,
    2,
  ),
  minimal: JSON.stringify(
    {
      protocol: 'touched.page/v1',
      generatedAt: '2026-12-02T00:00:00.000Z',
      profile: {
        handle: 'static-reader',
        displayName: 'Static Blog Reader',
        spaceUrl: 'https://reader.github.io',
        touchedJsonUrl: 'https://reader.github.io/touched.json',
      },
      reviews: [
        {
          id: 'outer-wilds',
          rating: 5,
          tierLabel: 'S',
          statusText: 'Finished',
          note: 'Go in completely blind. Flying into Dark Bramble for the first time with zero spoilers is unforgettable.',
          updatedAt: '2026-11-28T12:00:00.000Z',
          work: {
            title: 'Outer Wilds',
            category: 'game',
            creator: 'Mobius Digital',
            releaseYear: 2019,
            sources: [{ namespace: 'steam', externalId: '753640', canonicalUrl: 'https://store.steampowered.com/app/753640/' }],
          },
        },
      ],
      posts: [],
    },
    null,
    2,
  ),
  broken: JSON.stringify(
    {
      protocol: 'touched.page/v0',
      profile: {
        handle: 'bad handle!',
        displayName: 'Leak Demo',
        email: 'private@example.com',
      },
      reviews: [
        {
          id: 'rev-bad',
          rating: 6,
          visibility: 'private',
          note: 'Should never be public and rating is out of bounds.',
          work: {
            title: 'Broken Entry',
            category: 'book',
            sources: [{ namespace: 'bad ns!', externalId: '', canonicalUrl: 'javascript:alert(1)' }],
          },
        },
      ],
      posts: [],
    },
    null,
    2,
  ),
};

export const RULE_PRESETS = {
  multisite: {
    sampleUrl: 'https://store.steampowered.com/app/632470/Disco_Elysium/',
    samples: [
      'https://store.steampowered.com/app/632470/Disco_Elysium/',
      'https://bgm.tv/subject/400602',
    ],
    json: JSON.stringify(
      {
        protocol: 'touched.page/site-rules/v1',
        id: 'steam-bangumi-sample',
        name: 'Steam & Bangumi Sample Pack',
        description: 'Sample declarative capture rules with v1.2.0 circular badges.',
        version: '1.2.0',
        author: 'your-github-handle',
        rules: [
          {
            id: 'steam-app',
            name: 'Steam Store App',
            namespace: 'steam',
            hosts: ['store.steampowered.com'],
            pathPattern: '^/app/(\\d+)(?:/|$)',
            category: 'game',
            subtype: 'pc',
            badge: { label: 'ST', bg: '#132E53', fg: '#FFFFFF', icon: 'steam' },
            externalId: { from: 'path', pattern: '^/app/(\\d+)(?:/|$)', group: 1 },
            canonicalUrlTemplate: 'https://store.steampowered.com/app/{id}/',
            extract: {
              title: [{ selector: '#appHubAppName' }, { selector: 'meta[property="og:title"]', attr: 'content' }],
              cover: [{ selector: 'meta[property="og:image"]', attr: 'content' }],
            },
          },
          {
            id: 'bangumi-subject',
            name: 'Bangumi Subject',
            namespace: 'bangumi',
            hosts: ['bgm.tv', 'bangumi.tv'],
            pathPattern: '^/subject/(\\d+)(?:/|$)',
            category: 'video',
            subtype: 'anime',
            badge: { label: 'BG', bg: '#F09199', fg: '#FFFFFF', icon: 'bangumi' },
            externalId: { from: 'path', pattern: '^/subject/(\\d+)(?:/|$)', group: 1 },
            canonicalUrlTemplate: 'https://bgm.tv/subject/{id}',
            extract: {
              title: [{ selector: 'h1.nameSingle a' }, { selector: 'meta[property="og:title"]', attr: 'content' }],
              cover: [{ selector: 'meta[property="og:image"]', attr: 'content' }],
            },
          },
        ],
      },
      null,
      2,
    ),
  },
  indiebook: {
    sampleUrl: 'https://books.example.org/work/invisible-cities',
    samples: ['https://books.example.org/work/invisible-cities'],
    json: JSON.stringify(
      {
        protocol: 'touched.page/site-rules/v1',
        id: 'indie-books-pack',
        name: 'Indie Books Catalog',
        description: 'Minimal starter rule pack with custom circular monogram badge.',
        version: '1.2.0',
        author: 'your-github-handle',
        rules: [
          {
            id: 'indie-book-work',
            name: 'Indie Book Work',
            namespace: 'indiebooks',
            hosts: ['books.example.org'],
            pathPattern: '^/work/([a-z0-9-]+)(?:/|$)',
            category: 'book',
            subtype: 'novel',
            badge: { label: 'IB', bg: '#1D4ED8', fg: '#FFFFFF', icon: 'book' },
            externalId: { from: 'path', pattern: '^/work/([a-z0-9-]+)(?:/|$)', group: 1 },
            canonicalUrlTemplate: 'https://books.example.org/work/{id}',
            extract: {
              title: [{ selector: 'h1.book-title' }, { jsonLdPath: 'name' }],
              cover: [{ jsonLdPath: 'image' }, { selector: 'meta[property="og:image"]', attr: 'content' }],
              creator: [{ jsonLdPath: 'author.name' }],
            },
          },
        ],
      },
      null,
      2,
    ),
  },
  unsafe: {
    sampleUrl: 'https://store.steampowered.com/app/632470/',
    samples: ['https://store.steampowered.com/app/632470/'],
    json: JSON.stringify(
      {
        protocol: 'touched.page/site-rules/v1',
        id: 'unsafe-demo',
        name: 'Unsafe Rule & Badge Demo',
        version: '1.2.0',
        rules: [
          {
            id: 'redos-and-bad-badge',
            name: 'Unsafe Pattern',
            namespace: 'demo',
            hosts: ['*'],
            pathPattern: '^/work/(a+)+$',
            category: 'book',
            badge: {
              label: '<svg>',
              bg: 'red',
              fg: '#FFF',
              icon: 'https://evil.example/icon.svg',
              rawSvg: '<svg onload="alert(1)"/>',
            },
            externalId: { from: 'path', pattern: '^/work/(a+)+$', group: 1 },
            extract: {
              title: [{ selector: '<script>alert(1)</script>' }, { jsonLdPath: '__proto__.polluted' }],
            },
          },
        ],
      },
      null,
      2,
    ),
  },
};
