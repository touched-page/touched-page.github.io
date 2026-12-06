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
        caption: '深浅双色自适应的跨媒介动态流，清楚标出「共同 9 部 · 6 部同为「夯」」等推荐原因，顶部随时可一键关闭个性化，右侧支持按作品找同好。',
        urlLabel: 'touched.page/?tab=recommended',
        lightSrc: `${dir}/discover-light.png`,
        darkSrc: `${dir}/discover-dark.png`,
      },
      {
        id: 'library',
        label: '个人媒体库',
        shortLabel: '媒体库',
        caption: '左侧按评价、主题或时间快速分组，右侧安静浏览封面、状态、标签与多平台链接；私密条目以单色锁标区分，归档区单独收起在底部。',
        urlLabel: 'touched.page/@chenmo?tab=library',
        lightSrc: `${dir}/library-light.png`,
        darkSrc: `${dir}/library-dark.png`,
      },
      {
        id: 'work-detail',
        label: '作品详情页',
        shortLabel: '作品页',
        caption: '顶部展示作品信息与社区常用标签，下方在评价与随笔之间自由切换，支持按同频优先、最新或最热排序，评价不设评论区避免争吵。',
        urlLabel: 'touched.page/works/k7m4p9x2',
        lightSrc: `${dir}/work-detail-light.png`,
        darkSrc: `${dir}/work-detail-dark.png`,
      },
      {
        id: 'topic-share',
        label: '分享主题（排榜）',
        shortLabel: '分享主题',
        caption: '歌单式主题分享页，自动生成安全封面拼接，支持在列表与排榜墙之间即时切换，并可按公开、仅凭链接或私密控制访问范围。',
        urlLabel: 'touched.page/t/t8r4m6x2?view=tier',
        lightSrc: `${dir}/topic-share-light.png`,
        darkSrc: `${dir}/topic-share-dark.png`,
      },
      {
        id: 'tiermaker',
        label: '五档排榜',
        shortLabel: '排榜',
        caption: '把整座个人库或任意主题清单放进五档排榜墙里拖拽整理，悬停封面可查看短评与状态，也支持导出清晰海报。',
        urlLabel: 'touched.page/@chenmo?tab=library&view=tiermaker',
        lightSrc: `${dir}/tiermaker-light.png`,
        darkSrc: `${dir}/tiermaker-dark.png`,
      },
      {
        id: 'catalog-search',
        label: '站内目录搜索',
        shortLabel: '搜目录',
        caption: '无需先装扩展，在站内就能同时检索多个公开游戏、影视、动画、书籍与音乐目录，一键入库或关联到已有条目。',
        urlLabel: 'touched.page/works/search',
        lightSrc: `${dir}/catalog-search-light.png`,
        darkSrc: `${dir}/catalog-search-dark.png`,
      },
      {
        id: 'url-extract',
        label: '粘贴链接直收',
        shortLabel: '链接直收',
        caption: '把起点、豆瓣、Steam、Bangumi、TMDB 或播客链接直接贴进搜索框，自动读取标题、封面、作者与年份，无需手动逐项填写。',
        urlLabel: 'touched.page/works/search',
        lightSrc: `${dir}/url-extract-light.png`,
        darkSrc: `${dir}/url-extract-dark.png`,
      },
      {
        id: 'article-reader',
        label: '随笔与作品卡片',
        shortLabel: '随笔阅读',
        caption: '安静舒适的长文阅读与侧栏目录；正文里嵌入的作品卡片会自动同步你最新的档位、状态与封面，改分后无需回去重改旧文。',
        urlLabel: 'touched.page/articles/steam-vndb-bangumi',
        lightSrc: `${dir}/article-reader-light.png`,
        darkSrc: `${dir}/article-reader-dark.png`,
      },
      {
        id: 'work-edit-meta',
        label: '个人封面与信息定制',
        shortLabel: '自定义信息',
        caption: '为你库里的作品单独定制显示标题、作者、年份、成熟内容标记或从多个来源中挑选喜欢的封面，只影响你自己的空间，不干扰他人。',
        urlLabel: 'touched.page/@chenmo/works/k7m4p9x2/edit?tab=media',
        lightSrc: `${dir}/work-edit-meta-light.png`,
        darkSrc: `${dir}/work-edit-meta-dark.png`,
      },
      {
        id: 'mobile-app',
        label: '手机端媒体库',
        shortLabel: '手机库',
        caption: '专为手机屏幕设计的单行工具栏、无外框细线列表与底部悬浮胶囊导航，单手也能顺畅翻阅自己的书影音游记录。',
        urlLabel: 'touched.page/@chenmo?tab=library',
        lightSrc: `${dir}/mobile-app-light.png`,
        darkSrc: `${dir}/mobile-app-dark.png`,
        mobile: true,
      },
      {
        id: 'mobile-topic-tier',
        label: '手机端主题排榜',
        shortLabel: '手机排榜',
        caption: '手机查看主题排榜时自动切为三列海报墙与顶部档位筛选，支持列表与排榜一键切换，小屏浏览同样清楚。',
        urlLabel: 'touched.page/t/t8r4m6x2?view=tier',
        lightSrc: `${dir}/mobile-topic-tier-light.png`,
        darkSrc: `${dir}/mobile-topic-tier-dark.png`,
        mobile: true,
      },
      {
        id: 'mobile-share',
        label: '手机端快速分享入库',
        shortLabel: '手机分享',
        caption: '手机浏览器和 touched 客户端共用的快收页面：粘贴或从其他 App 分享链接后自动识别作品信息，几秒内选档入库。',
        urlLabel: 'touched.page/share',
        lightSrc: `${dir}/mobile-share-light.png`,
        darkSrc: `${dir}/mobile-share-dark.png`,
        mobile: true,
      },
      {
        id: 'mobile-settings',
        label: '手机端设置',
        shortLabel: '手机设置',
        caption: '分组清晰的手机设置总览，按资料与评价、扩展与密钥、数据备份与隐私偏好分区管理，点选进入对应子页。',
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
      caption: 'Cross-medium stream in dark and light themes that explains every suggestion clearly ("9 shared · 6 both rated S"), with a one-tap switch to turn personalization off.',
      urlLabel: 'touched.page/?tab=recommended',
      lightSrc: `${dir}/discover-light.png`,
      darkSrc: `${dir}/discover-dark.png`,
    },
    {
      id: 'library',
      label: 'Personal Library',
      shortLabel: 'Library',
      caption: 'Browse your collection by tier, topic, or date on the left while reading covers, notes, tags, and platform links on the right, with private items locked and archive kept out of sight.',
      urlLabel: 'touched.page/@maren?tab=library',
      lightSrc: `${dir}/library-light.png`,
      darkSrc: `${dir}/library-dark.png`,
    },
    {
      id: 'work-detail',
      label: 'Work Detail',
      shortLabel: 'Work',
      caption: 'Work header with community tags above switchable Reviews and Posts tabs, instant sorting by taste match, latest, or top, and calm reviews without comment piles.',
      urlLabel: 'touched.page/works/k7m4p9x2',
      lightSrc: `${dir}/work-detail-light.png`,
      darkSrc: `${dir}/work-detail-dark.png`,
    },
    {
      id: 'topic-share',
      label: 'Shareable Topic (Tier)',
      shortLabel: 'Topic',
      caption: 'Playlist-style topic page with an automatic cover collage, instant List and Tier view switching, hover details, and Public, Unlisted, or Private sharing.',
      urlLabel: 'touched.page/t/t8r4m6x2?view=tier',
      lightSrc: `${dir}/topic-share-light.png`,
      darkSrc: `${dir}/topic-share-dark.png`,
    },
    {
      id: 'tiermaker',
      label: 'TierMaker Board',
      shortLabel: 'TierMaker',
      caption: 'Rank your entire library or any custom topic across five subjective tiers with drag-and-drop, quick hover notes, cover zoom, and poster export.',
      urlLabel: 'touched.page/@maren?tab=library&view=tiermaker',
      lightSrc: `${dir}/tiermaker-light.png`,
      darkSrc: `${dir}/tiermaker-dark.png`,
    },
    {
      id: 'catalog-search',
      label: 'Catalog Search',
      shortLabel: 'Search',
      caption: 'Search public game, film, anime, book, and music catalogs right inside the app without installing an extension, then add or link works in one click.',
      urlLabel: 'touched.page/works/search',
      lightSrc: `${dir}/catalog-search-light.png`,
      darkSrc: `${dir}/catalog-search-dark.png`,
    },
    {
      id: 'url-extract',
      label: 'Link-Paste Capture',
      shortLabel: 'Link Paste',
      caption: 'Paste a link from Steam, Goodreads, Qidian, TMDB, Bangumi, or a podcast feed into search to prefill title, cover, creator, and year automatically.',
      urlLabel: 'touched.page/works/search',
      lightSrc: `${dir}/url-extract-light.png`,
      darkSrc: `${dir}/url-extract-dark.png`,
    },
    {
      id: 'article-reader',
      label: 'Essay & Work Cards',
      shortLabel: 'Essay',
      caption: 'Clean long-form reading with a side table of contents; embedded work cards automatically reflect your latest rating, status, and custom cover.',
      urlLabel: 'touched.page/articles/steam-vndb-bangumi',
      lightSrc: `${dir}/article-reader-light.png`,
      darkSrc: `${dir}/article-reader-dark.png`,
    },
    {
      id: 'work-edit-meta',
      label: 'Custom Cover & Details',
      shortLabel: 'Customize',
      caption: 'Customize the display title, creator, year, mature-content flag, or pick your favorite edition cover for items in your own library without changing shared public data.',
      urlLabel: 'touched.page/@maren/works/k7m4p9x2/edit?tab=media',
      lightSrc: `${dir}/work-edit-meta-light.png`,
      darkSrc: `${dir}/work-edit-meta-dark.png`,
    },
    {
      id: 'mobile-app',
      label: 'Mobile Library',
      shortLabel: 'Mobile',
      caption: 'Built for phones with a floating bottom bar, compact single-row toolbar, clean hairline rows, and private lock icons.',
      urlLabel: 'touched.page/@maren?tab=library',
      lightSrc: `${dir}/mobile-app-light.png`,
      darkSrc: `${dir}/mobile-app-dark.png`,
      mobile: true,
    },
    {
      id: 'mobile-topic-tier',
      label: 'Mobile Topic Tier',
      shortLabel: 'Mob. Tier',
      caption: 'Shareable topics adapt to a three-column poster gallery on mobile with quick tier pills and instant List or Tier switching.',
      urlLabel: 'touched.page/t/t8r4m6x2?view=tier',
      lightSrc: `${dir}/mobile-topic-tier-light.png`,
      darkSrc: `${dir}/mobile-topic-tier-dark.png`,
      mobile: true,
    },
    {
      id: 'mobile-share',
      label: 'Mobile Quick Share',
      shortLabel: 'Mob. Share',
      caption: 'Share a link from mobile browsers or the touched app straight to /share to prefill work details and rate in seconds.',
      urlLabel: 'touched.page/share',
      lightSrc: `${dir}/mobile-share-light.png`,
      darkSrc: `${dir}/mobile-share-dark.png`,
      mobile: true,
    },
    {
      id: 'mobile-settings',
      label: 'Mobile Settings',
      shortLabel: 'Settings',
      caption: 'Clean grouped settings menu on mobile organizing profile, API keys and MCP, exports and subscriptions, and privacy preferences.',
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
          {{ locale === 'zh' ? '浅色界面 · 顶栏可切换深色 · 点击放大' : 'Light theme · Toggle top bar for dark · Click to enlarge' }}
        </span>
        <span class="tp-only-dark-inline">
          {{ locale === 'zh' ? '深色界面 · 顶栏可切换浅色 · 点击放大' : 'Dark theme · Toggle top bar for light · Click to enlarge' }}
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
