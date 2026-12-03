<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

interface TabDef {
  id: string;
  label: string;
  shortLabel: string;
  caption: string;
  urlLabel: string;
  lightSrc: string;
  darkSrc: string;
  mobile?: boolean;
}

const props = defineProps<{
  locale?: 'en' | 'zh';
}>();

const activeId = ref('discover');
const lightboxOpen = ref(false);
const tabsScroller = ref<HTMLElement | null>(null);
const hasMoreRight = ref(false);

const tabs = computed<TabDef[]>(() => {
  const dir = props.locale === 'zh' ? '/screenshots/zh' : '/screenshots/en';
  if (props.locale === 'zh') {
    return [
      {
        id: 'discover',
        label: '发现流（推荐）',
        shortLabel: '发现流',
        caption: '纯净碳黑画廊（#09090B）与瓷白亮色（#F4F5F8）双态自适应：紧凑两行评价卡对齐随笔卡片，白盒标出「共同 9 部 · 6 部同为「夯」」，流顶提供一键关闭个性化开关，右栏「按作品找同好」。',
        urlLabel: 'touched.page/?tab=recommended',
        lightSrc: `${dir}/discover-light.png`,
        darkSrc: `${dir}/discover-dark.png`,
      },
      {
        id: 'library',
        label: '个人媒体库',
        shortLabel: '媒体库',
        caption: 'Playnite 左侧目录树 + Emby 右侧氛围舞台：内置 84 个认证权威来源圆标与主题内「管理」弹层，私密条目仅显示纯净单色锁头，归档沉底隔离。',
        urlLabel: 'touched.page/@chenmo?tab=library',
        lightSrc: `${dir}/library-light.png`,
        darkSrc: `${dir}/library-dark.png`,
      },
      {
        id: 'work-detail',
        label: '作品详情页',
        shortLabel: '作品页',
        caption: 'Hero 常驻顶部并展示社区多数共识 #标签，下方「评价 | 随笔」双 Tab 支持无刷新「同频优先 | 最新 | 最热」三态排序与 2 列卡片 / 多行列表切换，评价永久禁评防出警。',
        urlLabel: 'touched.page/works/k7m4p9x2',
        lightSrc: `${dir}/work-detail-light.png`,
        darkSrc: `${dir}/work-detail-dark.png`,
      },
      {
        id: 'topic-share',
        label: '分享主题（排榜）',
        shortLabel: '分享主题',
        caption: '歌单式 /t/:id 分享页：2×2 安全封面拼接、无刷新切换「列表 | 排榜」，桌面排榜采用 96px 半透明左侧玻璃档位轨、88×132 海报与 #tp-tier-hover-card 悬浮信息卡，支持公开 / 仅凭链接 / 私密三态。',
        urlLabel: 'touched.page/t/t8r4m6x2?view=tier',
        lightSrc: `${dir}/topic-share-light.png`,
        darkSrc: `${dir}/topic-share-dark.png`,
      },
      {
        id: 'tiermaker',
        label: '五档排榜',
        shortLabel: '排榜',
        caption: '96px 半透明左侧玻璃档位轨与等高五档行（五档同屏完整呈现），悬停海报弹出 #tp-tier-hover-card 悬浮信息卡；支持全库与任意主题独立排榜、海报高度缩放与进入「海报工作室」。',
        urlLabel: 'touched.page/@chenmo?tab=library&view=tiermaker',
        lightSrc: `${dir}/tiermaker-light.png`,
        darkSrc: `${dir}/tiermaker-dark.png`,
      },
      {
        id: 'catalog-search',
        label: '联邦目录搜索',
        shortLabel: '搜目录',
        caption: '免装扩展即可站内检索 10 个免密钥源（RanobeDB / IMDb / GOG / MusicBrainz / AniList 等）与浏览器直连开放 API（Bangumi / VNDB / Apple Music / Google Books），支持「关联已有」与一键懒写入 WorkDB。',
        urlLabel: 'touched.page/works/search',
        lightSrc: `${dir}/catalog-search-light.png`,
        darkSrc: `${dir}/catalog-search-dark.png`,
      },
      {
        id: 'url-extract',
        label: '粘贴链接直收',
        shortLabel: '链接直收',
        caption: '把起点中文网、RanobeDB、豆瓣、Steam、播客 RSS 等作品页链接直接贴入 /works/search，由 catalog.touched.page/v1/extract 三层防 SSRF 提取器瞬间解析入库，遇到 CF/登录墙诚实提示「需扩展辅助」。',
        urlLabel: 'touched.page/works/search',
        lightSrc: `${dir}/url-extract-light.png`,
        darkSrc: `${dir}/url-extract-dark.png`,
      },
      {
        id: 'article-reader',
        label: '随笔与实时卡片',
        shortLabel: '随笔阅读',
        caption: '舒适 CJKE 长文阅读与侧栏目录；正文内嵌的 <touched-work-card> 在渲染时自动水合，实时同步作者最新的五档评分、自由状态、来源圆标与个人封面覆盖。',
        urlLabel: 'touched.page/articles/steam-vndb-bangumi',
        lightSrc: `${dir}/article-reader-light.png`,
        darkSrc: `${dir}/article-reader-dark.png`,
      },
      {
        id: 'work-edit-meta',
        label: '个人元数据覆盖',
        shortLabel: '媒体覆盖',
        caption: '作品编辑器 Tab 3「媒体」：仅对本人已入库作品开放，可独立覆盖个人显示标题、媒介/二级分类、作者与年份，提供 48×72 多来源封面拾取器与个人 NSFW 开关，不污染公共 WorkDB。',
        urlLabel: 'touched.page/@chenmo/works/k7m4p9x2/edit?tab=media',
        lightSrc: `${dir}/work-edit-meta-light.png`,
        darkSrc: `${dir}/work-edit-meta-dark.png`,
      },
      {
        id: 'mobile-app',
        label: '移动端媒体库',
        shortLabel: '手机库',
        caption: '原生 App 交互框架：底部悬浮液态玻璃导航与 0ms 软切页骨架屏、36px 对称单行工具栏、无外框细线列表配纯净锁头徽标，隐藏传统网页页脚。',
        urlLabel: 'touched.page/@chenmo?tab=library',
        lightSrc: `${dir}/mobile-app-light.png`,
        darkSrc: `${dir}/mobile-app-dark.png`,
        mobile: true,
      },
      {
        id: 'mobile-topic-tier',
        label: '移动端主题排榜',
        shortLabel: '手机排榜',
        caption: '移动端 /t/:id?view=tier 自动切换为 3 列海报画廊与顶部玻璃档位胶囊，保留 2×2 安全封面拼接与「列表 | 排榜」切换，小屏单屏浏览多档作品。',
        urlLabel: 'touched.page/t/t8r4m6x2?view=tier',
        lightSrc: `${dir}/mobile-topic-tier-light.png`,
        darkSrc: `${dir}/mobile-topic-tier-dark.png`,
        mobile: true,
      },
      {
        id: 'mobile-share',
        label: '移动端系统分享页',
        shortLabel: '手机分享',
        caption: 'Mobile PWA /share 与 Android ACTION_SEND 共用的快收页面：自动调用 catalog.touched.page 提取作品名、封面、作者与年份，一键选档、写评并入库。',
        urlLabel: 'touched.page/share',
        lightSrc: `${dir}/mobile-share-light.png`,
        darkSrc: `${dir}/mobile-share-dark.png`,
        mobile: true,
      },
      {
        id: 'mobile-settings',
        label: '移动端设置',
        shortLabel: '手机设置',
        caption: '移动端 /settings 采用 iOS 二级钻取菜单 + 分组圆角卡片，单色线性图标分区收纳资料、密钥/MCP、协议备份与隐私偏好，零盒中套盒。',
        urlLabel: 'touched.page/settings',
        lightSrc: `${dir}/mobile-settings-light.png`,
        darkSrc: `${dir}/mobile-settings-dark.png`,
        mobile: true,
      },
    ];
  }
  return [
    {
      id: 'discover',
      label: 'Discover (For You)',
      shortLabel: 'Discover',
      caption: 'Pure Carbon Gallery Dark (#09090B) and Porcelain Light (#F4F5F8): tightened 2-line review cards aligned with post cards, white-box overlap ("9 shared · 6 both rated S"), 1-tap Personalized off-switch, and right discovery rail.',
      urlLabel: 'touched.page/?tab=recommended',
      lightSrc: `${dir}/discover-light.png`,
      darkSrc: `${dir}/discover-dark.png`,
    },
    {
      id: 'library',
      label: 'Personal Library',
      shortLabel: 'Library',
      caption: 'Playnite-style left tree paired with an Emby ambient stage: circular platform badges across 84 verified authoritative sources, inline Manage popover, pure monochrome lock icon for private items, and isolated Archive footer.',
      urlLabel: 'touched.page/@maren?tab=library',
      lightSrc: `${dir}/library-light.png`,
      darkSrc: `${dir}/library-dark.png`,
    },
    {
      id: 'work-detail',
      label: 'Work Detail',
      shortLabel: 'Work',
      caption: 'Pinned hero with community consensus #tags and Reviews | Posts dual tabs, zero-flash For You | Latest | Top sorting, 2-column grid / list switch, official source badges, and non-commentable reviews.',
      urlLabel: 'touched.page/works/k7m4p9x2',
      lightSrc: `${dir}/work-detail-light.png`,
      darkSrc: `${dir}/work-detail-dark.png`,
    },
    {
      id: 'topic-share',
      label: 'Shareable Topic (Tier)',
      shortLabel: 'Topic',
      caption: 'Playlist-style /t/:id page with a 2×2 safe-cover mosaic, zero-reload List | Tier toggle, 96px translucent pill lane, compact 88×132 posters, floating glass #tp-tier-hover-card, and Public / Unlisted / Private visibility.',
      urlLabel: 'touched.page/t/t8r4m6x2?view=tier',
      lightSrc: `${dir}/topic-share-light.png`,
      darkSrc: `${dir}/topic-share-dark.png`,
    },
    {
      id: 'tiermaker',
      label: 'TierMaker Board',
      shortLabel: 'TierMaker',
      caption: '96px translucent left pill lane with uniform 5-tier row heights (all 5 tiers fit on one screen), floating glass #tp-tier-hover-card on hover, full-library or per-topic ranking, poster zoom, and Poster Studio export.',
      urlLabel: 'touched.page/@maren?tab=library&view=tiermaker',
      lightSrc: `${dir}/tiermaker-light.png`,
      darkSrc: `${dir}/tiermaker-dark.png`,
    },
    {
      id: 'catalog-search',
      label: 'Federated Search',
      shortLabel: 'Search',
      caption: 'Zero-extension federated search across 10 keyless edge providers (RanobeDB, Open Library, IMDb, AniList, MusicBrainz, GOG, etc.) and browser-direct open APIs (Bangumi, VNDB, Apple Music, Google Books), with Link existing and 1-click materialization.',
      urlLabel: 'touched.page/works/search',
      lightSrc: `${dir}/catalog-search-light.png`,
      darkSrc: `${dir}/catalog-search-dark.png`,
    },
    {
      id: 'url-extract',
      label: 'URL-Paste Capture',
      shortLabel: 'URL Paste',
      caption: 'Paste any RanobeDB, Qidian, Steam, or podcast RSS URL into /works/search—parsed via catalog.touched.page/v1/extract with 3-tier SSRF defenses, 84 verified sources, and honest challenge_blocked detection.',
      urlLabel: 'touched.page/works/search',
      lightSrc: `${dir}/url-extract-light.png`,
      darkSrc: `${dir}/url-extract-dark.png`,
    },
    {
      id: 'article-reader',
      label: 'Essay & Live Cards',
      shortLabel: 'Essay',
      caption: 'Calm CJKE reading measure with side TOC; inline <touched-work-card> embeds live-hydrate on render to reflect the author\'s latest tier, status, source badges, and personal cover overlay.',
      urlLabel: 'touched.page/articles/steam-vndb-bangumi',
      lightSrc: `${dir}/article-reader-light.png`,
      darkSrc: `${dir}/article-reader-dark.png`,
    },
    {
      id: 'work-edit-meta',
      label: 'Media Overlay',
      shortLabel: 'Overlay',
      caption: 'Work Editor Tab 3 (Media): must-own-to-edit personal overrides for title, category, subtype, creator, release year, 48×72 multi-source cover picker, and personal NSFW mode—keeping global WorkDB clean.',
      urlLabel: 'touched.page/@maren/works/k7m4p9x2/edit?tab=media',
      lightSrc: `${dir}/work-edit-meta-light.png`,
      darkSrc: `${dir}/work-edit-meta-dark.png`,
    },
    {
      id: 'mobile-app',
      label: 'Mobile Library',
      shortLabel: 'Mobile',
      caption: 'Native-feel mobile shell: floating liquid-glass bottom dock with 0ms soft-nav skeletons, symmetric 36px toolbar, borderless hairline list with pure monochrome lock icons, and zero web footer.',
      urlLabel: 'touched.page/@maren?tab=library',
      lightSrc: `${dir}/mobile-app-light.png`,
      darkSrc: `${dir}/mobile-app-dark.png`,
      mobile: true,
    },
    {
      id: 'mobile-topic-tier',
      label: 'Mobile Topic Tier',
      shortLabel: 'Mob. Tier',
      caption: 'Mobile /t/:id?view=tier renders a 3-column poster gallery with top glass tier pills, 2×2 safe mosaic, and instant List | Tier switching.',
      urlLabel: 'touched.page/t/t8r4m6x2?view=tier',
      lightSrc: `${dir}/mobile-topic-tier-light.png`,
      darkSrc: `${dir}/mobile-topic-tier-dark.png`,
      mobile: true,
    },
    {
      id: 'mobile-share',
      label: 'Mobile /share Capture',
      shortLabel: 'Mob. Share',
      caption: 'Mobile PWA /share (and Android ACTION_SEND) auto-extracts title, cover, creator, and year via catalog.touched.page for 1-tap tiering and saving.',
      urlLabel: 'touched.page/share',
      lightSrc: `${dir}/mobile-share-light.png`,
      darkSrc: `${dir}/mobile-share-dark.png`,
      mobile: true,
    },
    {
      id: 'mobile-settings',
      label: 'Mobile Settings',
      shortLabel: 'Settings',
      caption: 'Mobile /settings iOS-style drill-down overview with grouped inset cards and monochrome icons for Profile, Keys & MCP, Data & Protocol, and Account privacy.',
      urlLabel: 'touched.page/settings',
      lightSrc: `${dir}/mobile-settings-light.png`,
      darkSrc: `${dir}/mobile-settings-dark.png`,
      mobile: true,
    },
  ];
});

const activeTab = computed(() => tabs.value.find(t => t.id === activeId.value) ?? tabs.value[0]);
const zoomLabel = computed(() => (props.locale === 'zh' ? '点击放大查看原图' : 'Click to enlarge'));
const closeLabel = computed(() => (props.locale === 'zh' ? '关闭预览' : 'Close preview'));

function updateScrollFade() {
  const el = tabsScroller.value;
  if (!el) return;
  hasMoreRight.value = el.scrollWidth - el.clientWidth - el.scrollLeft > 8;
}

function openLightbox() {
  lightboxOpen.value = true;
}

function closeLightbox() {
  lightboxOpen.value = false;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && lightboxOpen.value) {
    closeLightbox();
  }
}

onMounted(() => {
  updateScrollFade();
  window.addEventListener('resize', updateScrollFade);
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScrollFade);
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div class="tp-showcase">
    <div class="tp-showcase-tabs-wrap" :class="{ 'has-fade': hasMoreRight }">
      <div
        ref="tabsScroller"
        class="tp-showcase-tabs"
        role="tablist"
        :aria-label="locale === 'zh' ? '产品界面预览' : 'Product interface preview'"
        @scroll="updateScrollFade"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          role="tab"
          class="tp-showcase-tab"
          :class="{ 'is-active': tab.id === activeId }"
          :aria-selected="tab.id === activeId"
          @click="activeId = tab.id"
        >
          <svg v-if="tab.id === 'discover'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
          <svg v-else-if="tab.id === 'library'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/></svg>
          <svg v-else-if="tab.id === 'work-detail'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="21" x2="9" y2="10"/></svg>
          <svg v-else-if="tab.id === 'topic-share'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          <svg v-else-if="tab.id === 'tiermaker'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          <svg v-else-if="tab.id === 'catalog-search'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <svg v-else-if="tab.id === 'url-extract'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <svg v-else-if="tab.id === 'article-reader'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <svg v-else-if="tab.id === 'work-edit-meta'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          <svg v-else-if="tab.id === 'mobile-app'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
          <svg v-else-if="tab.id === 'mobile-topic-tier'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
          <svg v-else-if="tab.id === 'mobile-share'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
          <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="11" cy="18" r="2"/></svg>
          <span class="tp-tab-label-full">{{ tab.label }}</span>
          <span class="tp-tab-label-short">{{ tab.shortLabel }}</span>
        </button>
      </div>
    </div>

    <div class="tp-showcase-stage" :class="{ 'is-mobile-stage': activeTab.mobile }">
      <div class="tp-showcase-frame" :class="{ 'is-mobile-frame': activeTab.mobile }">
        <div class="tp-showcase-chrome" aria-hidden="true">
          <div class="tp-chrome-dots">
            <span></span><span></span><span></span>
          </div>
          <div class="tp-chrome-url">{{ activeTab.urlLabel }}</div>
          <div class="tp-chrome-spacer"></div>
        </div>
        <button
          type="button"
          class="tp-showcase-zoom-btn"
          :aria-label="`${activeTab.label} — ${zoomLabel}`"
          :title="zoomLabel"
          @click="openLightbox"
        >
          <img
            :src="activeTab.lightSrc"
            :alt="activeTab.label"
            class="tp-showcase-img tp-only-light-block"
            loading="eager"
            decoding="async"
          />
          <img
            :src="activeTab.darkSrc"
            :alt="activeTab.label"
            class="tp-showcase-img tp-only-dark-block"
            loading="eager"
            decoding="async"
          />
          <span class="tp-zoom-badge" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
          </span>
        </button>
      </div>
    </div>

    <div class="tp-showcase-meta">
      <p class="tp-showcase-caption">{{ activeTab.caption }}</p>
      <span class="tp-showcase-theme-hint">
        <span class="tp-only-light-inline">
          {{ locale === 'zh' ? '浅色实拍 · 顶栏可切碳黑暗色 · 点击放大' : 'Porcelain Light · Toggle top bar for Carbon Dark · Click to zoom' }}
        </span>
        <span class="tp-only-dark-inline">
          {{ locale === 'zh' ? '碳黑暗色实拍 · 顶栏可切瓷白浅色 · 点击放大' : 'Pure Carbon Dark · Toggle top bar for Porcelain Light · Click to zoom' }}
        </span>
      </span>
    </div>

    <Teleport to="body">
      <div
        v-if="lightboxOpen"
        class="tp-lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="activeTab.label"
        @click.self="closeLightbox"
      >
        <div class="tp-lightbox-bar">
          <span class="tp-lightbox-title">{{ activeTab.label }} · {{ activeTab.urlLabel }}</span>
          <button
            type="button"
            class="tp-lightbox-close"
            :aria-label="closeLabel"
            @click="closeLightbox"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="tp-lightbox-body">
          <img
            :src="activeTab.lightSrc"
            :alt="activeTab.label"
            class="tp-lightbox-img tp-only-light-block"
          />
          <img
            :src="activeTab.darkSrc"
            :alt="activeTab.label"
            class="tp-lightbox-img tp-only-dark-block"
          />
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.tp-showcase { margin-top: 8px; }
.tp-showcase-tabs-wrap { position: relative; margin-bottom: 16px; }
.tp-showcase-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.tp-showcase-tab {
  display: inline-flex; align-items: center; gap: 7px; height: 36px; padding: 0 14px; border-radius: 999px;
  font-size: 0.86rem; font-weight: 550; color: var(--vp-c-text-2); background: var(--tp-doc-pill-bg);
  border: 1px solid var(--tp-doc-card-border); cursor: pointer; transition: all 0.16s ease; white-space: nowrap; flex-shrink: 0;
}
.tp-showcase-tab:hover { color: var(--vp-c-text-1); border-color: var(--tp-doc-card-border-hover); }
.tp-showcase-tab.is-active { background: var(--tp-doc-pill-active-bg); color: var(--tp-doc-pill-active-ink); border-color: transparent; box-shadow: 0 8px 20px -6px rgba(37, 99, 235, 0.55); }
.tp-tab-label-short { display: none; }
.tp-showcase-stage { display: flex; justify-content: center; align-items: center; width: 100%; aspect-ratio: 16 / 10.48; border-radius: 18px; background: var(--tp-doc-stage-bg); overflow: hidden; }
.tp-showcase-frame { width: 100%; height: 100%; display: flex; flex-direction: column; border-radius: 16px; overflow: hidden; border: 1px solid var(--tp-doc-frame-bezel); background: var(--vp-c-bg-soft); box-shadow: var(--tp-doc-shadow); }
.tp-showcase-frame.is-mobile-frame { width: auto; height: calc(100% - 20px); max-width: 100%; aspect-ratio: 360 / 700; border-radius: 24px; }
.tp-showcase-frame.is-mobile-frame .tp-showcase-chrome { display: none; }
.tp-showcase-chrome { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 32px; padding: 0 12px; background: var(--tp-doc-frame-bar); border-bottom: 1px solid var(--vp-c-divider); flex-shrink: 0; }
.tp-chrome-dots { display: flex; gap: 5px; flex-shrink: 0; }
.tp-chrome-dots span { width: 8px; height: 8px; border-radius: 50%; background: var(--vp-c-text-3); opacity: 0.35; }
.tp-chrome-url { font-family: var(--vp-font-family-mono); font-size: 0.72rem; color: var(--vp-c-text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.tp-chrome-spacer { width: 34px; flex-shrink: 0; }
.tp-showcase-zoom-btn { position: relative; flex: 1; min-height: 0; width: 100%; padding: 0; margin: 0; border: none; background: transparent; cursor: zoom-in; display: block; overflow: hidden; }
.tp-showcase-img { width: 100%; height: 100%; object-fit: cover; object-position: top center; }
.tp-zoom-badge { position: absolute; right: 10px; bottom: 10px; width: 30px; height: 30px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; background: rgba(9, 9, 11, 0.78); color: #F4F4F5; border: 1px solid rgba(255, 255, 255, 0.18); backdrop-filter: blur(6px); opacity: 0.82; transition: opacity 0.16s ease, transform 0.16s ease; }
.tp-showcase-zoom-btn:hover .tp-zoom-badge, .tp-showcase-zoom-btn:focus-visible .tp-zoom-badge { opacity: 1; transform: scale(1.06); }
.tp-showcase-meta { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 20px; margin-top: 14px; }
.tp-showcase-caption { margin: 0 !important; font-size: 0.92rem; line-height: 1.62; color: var(--vp-c-text-2); max-width: 760px; }
.tp-showcase-theme-hint { font-size: 0.78rem; color: var(--vp-c-text-3); }
@media (max-width: 680px) {
  .tp-showcase-tabs-wrap.has-fade::after { content: ""; position: absolute; top: 0; right: 0; bottom: 0; width: 34px; pointer-events: none; background: linear-gradient(90deg, transparent 0%, var(--vp-c-bg) 92%); }
  .tp-showcase-tabs { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none; padding-bottom: 2px; gap: 6px; }
  .tp-showcase-tabs::-webkit-scrollbar { display: none; }
  .tp-showcase-tab { height: 34px; padding: 0 12px; font-size: 0.82rem; gap: 6px; }
  .tp-tab-label-full { display: none; }
  .tp-tab-label-short { display: inline; }
  .tp-showcase-stage { aspect-ratio: 16 / 11.4; border-radius: 14px; }
  .tp-showcase-frame { border-radius: 14px; }
  .tp-showcase-frame.is-mobile-frame { height: calc(100% - 12px); border-radius: 16px; }
  .tp-showcase-chrome { height: 26px; padding: 0 10px; }
  .tp-chrome-spacer { width: 10px; }
}
</style>
