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
        caption: '纯净碳黑画廊（#09090B）与瓷白亮色（#F4F5F8）双态自适应：白盒标出「共同 11 部 · 5 部同为「夯」」，流顶提供一键关闭个性化开关，右栏「按作品找同好」。',
        urlLabel: 'touched.page/?tab=recommended',
        lightSrc: `${dir}/discover-light.png`,
        darkSrc: `${dir}/discover-dark.png`,
      },
      {
        id: 'library',
        label: '个人媒体库',
        shortLabel: '媒体库',
        caption: 'Playnite 左侧目录树 + Emby 右侧氛围舞台：内置 Simple Icons 官方 Steam / Bangumi 与几何 VN 来源圆标，私密条目只显示纯净单色锁头，归档沉底隔离。',
        urlLabel: 'touched.page/@chenmo?tab=library',
        lightSrc: `${dir}/library-light.png`,
        darkSrc: `${dir}/library-dark.png`,
      },
      {
        id: 'work-detail',
        label: '作品详情页',
        shortLabel: '作品页',
        caption: 'Hero 常驻顶部 + 下方「评价 | 随笔」双 Tab，支持无刷新「同频优先 | 最新 | 最热」三态排序与默认 2 列卡片式 / 多行列表切换，评价永久禁评防出警。',
        urlLabel: 'touched.page/works/k7m4p9x2',
        lightSrc: `${dir}/work-detail-light.png`,
        darkSrc: `${dir}/work-detail-dark.png`,
      },
      {
        id: 'topic-share',
        label: '分享主题（/t/:id）',
        shortLabel: '分享主题',
        caption: '歌单式独立分享页：2×2 安全封面拼接、无刷新切换「列表 / 排榜」、80×120 曲目单，并支持公开 / 仅凭链接 / 私密三态可见性。',
        urlLabel: 'touched.page/t/t8r4m6x2',
        lightSrc: `${dir}/topic-share-light.png`,
        darkSrc: `${dir}/topic-share-dark.png`,
      },
      {
        id: 'catalog-search',
        label: '站内目录搜索',
        shortLabel: '搜目录',
        caption: '站内直搜官方开放目录（Bangumi / Steam / VNDB / Apple Music / Google Books，可选 TMDB / IGDB）：4 层韧性保护、两级封面回退，一键懒写入 WorkDB 入库。',
        urlLabel: 'touched.page/works/search',
        lightSrc: `${dir}/catalog-search-light.png`,
        darkSrc: `${dir}/catalog-search-dark.png`,
      },
      {
        id: 'tiermaker',
        label: '五档排榜',
        shortLabel: '排榜',
        caption: '用主观五档（夯 · 顶级 · 人上人 · NPC · 拉完了）替代大众均分，支持全局与单主题独立排榜、海报高度缩放与高清海报导出。',
        urlLabel: 'touched.page/@chenmo?tab=library&view=tiermaker',
        lightSrc: `${dir}/tiermaker-light.png`,
        darkSrc: `${dir}/tiermaker-dark.png`,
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
      caption: 'Pure Carbon Gallery Dark (#09090B) and Porcelain Light (#F4F5F8): white-box overlap ("11 shared · 5 both rated S"), 1-tap Personalized off-switch, and right discovery rail.',
      urlLabel: 'touched.page/?tab=recommended',
      lightSrc: `${dir}/discover-light.png`,
      darkSrc: `${dir}/discover-dark.png`,
    },
    {
      id: 'library',
      label: 'Personal Library',
      shortLabel: 'Library',
      caption: 'Playnite-style left tree paired with an Emby ambient stage: official Simple Icons Steam & Bangumi badges, geometric VN monogram, pure monochrome lock icon for private items, and isolated Archive footer.',
      urlLabel: 'touched.page/@maren?tab=library',
      lightSrc: `${dir}/library-light.png`,
      darkSrc: `${dir}/library-dark.png`,
    },
    {
      id: 'work-detail',
      label: 'Work Detail',
      shortLabel: 'Work',
      caption: 'Pinned hero with Reviews | Posts dual tabs, zero-flash For You | Latest | Top sorting, 2-column card grid / list switch, official source badges, and non-commentable reviews.',
      urlLabel: 'touched.page/works/k7m4p9x2',
      lightSrc: `${dir}/work-detail-light.png`,
      darkSrc: `${dir}/work-detail-dark.png`,
    },
    {
      id: 'topic-share',
      label: 'Shareable Topic',
      shortLabel: 'Topic',
      caption: 'Playlist-style /t/:id page with a 2×2 safe-cover mosaic, zero-reload List | Tier toggle, 80×120 tracklist rows, and Public / Unlisted / Private visibility.',
      urlLabel: 'touched.page/t/t8r4m6x2',
      lightSrc: `${dir}/topic-share-light.png`,
      darkSrc: `${dir}/topic-share-dark.png`,
    },
    {
      id: 'catalog-search',
      label: 'Catalog Search',
      shortLabel: 'Catalog',
      caption: 'In-app federated official-API search across Bangumi, Steam, VNDB, Apple Music, and Google Books (plus optional TMDB / IGDB), with 4-layer resilience, 2-step cover fallback, and 1-click lazy materialization.',
      urlLabel: 'touched.page/works/search',
      lightSrc: `${dir}/catalog-search-light.png`,
      darkSrc: `${dir}/catalog-search-dark.png`,
    },
    {
      id: 'tiermaker',
      label: 'TierMaker Board',
      shortLabel: 'TierMaker',
      caption: 'Subjective 5-tier ranking (S · A · B · C · D) replaces global averages. Rank globally or inside any custom topic, zoom posters smoothly, and export PNG charts.',
      urlLabel: 'touched.page/@maren?tab=library&view=tiermaker',
      lightSrc: `${dir}/tiermaker-light.png`,
      darkSrc: `${dir}/tiermaker-dark.png`,
    },
    {
      id: 'mobile-app',
      label: 'Mobile App Shell',
      shortLabel: 'Mobile',
      caption: 'Native-feel mobile shell: floating liquid-glass bottom dock with 0ms soft-nav skeletons, symmetric 36px toolbar, borderless hairline list with pure monochrome lock icons, and zero web footer.',
      urlLabel: 'touched.page/@maren?tab=library',
      lightSrc: `${dir}/mobile-app-light.png`,
      darkSrc: `${dir}/mobile-app-dark.png`,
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
          <svg v-else-if="tab.id === 'catalog-search'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <svg v-else-if="tab.id === 'tiermaker'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          <svg v-else-if="tab.id === 'mobile-app'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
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
.tp-showcase-frame.is-mobile-frame { width: auto; height: calc(100% - 20px); max-width: 100%; aspect-ratio: 390 / 844; border-radius: 24px; }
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
