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
        caption: '右侧 80×120 海报与白盒品味交集直接标明「共同 4 部 · 2 部同为「夯」」，右栏「按作品找同好」，NSFW 封面默认本地模糊且不经服务端代理缓存。',
        urlLabel: 'touched.page/?tab=recommended',
        lightSrc: `${dir}/discover-light.png`,
        darkSrc: `${dir}/discover-dark.png`,
      },
      {
        id: 'library',
        label: '个人媒体库',
        shortLabel: '媒体库',
        caption: '游戏、动画、书籍与唱片归于同一套工作台：左侧五档分类树与主题筛选，右侧阅读舞台展示已认证平台圆形徽标、摘录评语、自定义标签与关联随笔。',
        urlLabel: 'touched.page/@lin?tab=library',
        lightSrc: `${dir}/library-light.png`,
        darkSrc: `${dir}/library-dark.png`,
      },
      {
        id: 'topic-share',
        label: '分享主题（/t/:id）',
        shortLabel: '分享主题',
        caption: '歌单式可分享主题页：2×2 安全封面拼接、无刷新切换「列表 / 排榜」、80×120 作品曲目单，并支持公开 / 仅凭链接 / 私密三态可见性。',
        urlLabel: 'touched.page/t/k9p4m2x7',
        lightSrc: `${dir}/topic-share-light.png`,
        darkSrc: `${dir}/topic-share-dark.png`,
      },
      {
        id: 'tiermaker',
        label: '五档排榜',
        shortLabel: '排榜',
        caption: '用主观五档（夯 · 顶级 · 人上人 · NPC · 拉完了）替代全局均分，支持全局排榜与单主题排榜，并可一键导出高清海报。',
        urlLabel: 'touched.page/@lin?tab=library&view=tiermaker',
        lightSrc: `${dir}/tiermaker-light.png`,
        darkSrc: `${dir}/tiermaker-dark.png`,
      },
      {
        id: 'mobile',
        label: '移动端与筛选',
        shortLabel: '手机端',
        caption: '单行 36px 对称工具栏配合毛玻璃筛选弹层，访客模式可一键切「共同品味 / 未看宝藏」，底部悬浮液态玻璃导航（TA · 随笔 · 库）。',
        urlLabel: 'touched.page/@aki?tab=library',
        lightSrc: `${dir}/mobile-feed-light.png`,
        darkSrc: `${dir}/mobile-feed-dark.png`,
        mobile: true,
      },
      {
        id: 'node',
        label: '自建节点（touched-node）',
        shortLabel: '自部署',
        caption: '单容器 Docker + 嵌入式 PGlite 独立运行，数据与密钥完全本地自治；随时可在 /cloud 双向桥接云端账号并开启独立节点直连。',
        urlLabel: 'library.lin.example/cloud',
        lightSrc: `${dir}/node-cloud-light.png`,
        darkSrc: `${dir}/node-cloud-dark.png`,
      },
    ];
  }
  return [
    {
      id: 'discover',
      label: 'Discover (For You)',
      shortLabel: 'Discover',
      caption: 'Right-aligned 80×120 posters with white-box overlap ("4 shared · 2 both rated S") instead of black-box engagement scores. Right rail surfaces people by work; NSFW covers blur locally with zero server proxying.',
      urlLabel: 'touched.page/?tab=recommended',
      lightSrc: `${dir}/discover-light.png`,
      darkSrc: `${dir}/discover-dark.png`,
    },
    {
      id: 'library',
      label: 'Personal Library',
      shortLabel: 'Library',
      caption: 'Games, anime, books, and records in one workbench: 5-tier tree and glass filters on the left; verified circular source badges, pull-quote review, tags, and related posts on the right.',
      urlLabel: 'touched.page/@lin?tab=library',
      lightSrc: `${dir}/library-light.png`,
      darkSrc: `${dir}/library-dark.png`,
    },
    {
      id: 'topic-share',
      label: 'Shareable Topic (/t/:id)',
      shortLabel: 'Topic',
      caption: 'Playlist-style shareable topic page with a 2×2 safe-cover mosaic, instant List | Tier toggle, 80×120 tracklist rows, and Public / Unlisted / Private visibility control.',
      urlLabel: 'touched.page/t/k9p4m2x7',
      lightSrc: `${dir}/topic-share-light.png`,
      darkSrc: `${dir}/topic-share-dark.png`,
    },
    {
      id: 'tiermaker',
      label: 'TierMaker Board',
      shortLabel: 'TierMaker',
      caption: 'Subjective 5-tier ranking (S · A · B · C · D) replaces flat 0–10 averages. Rank globally or inside any custom topic, then export a high-DPI poster.',
      urlLabel: 'touched.page/@lin?tab=library&view=tiermaker',
      lightSrc: `${dir}/tiermaker-light.png`,
      darkSrc: `${dir}/tiermaker-dark.png`,
    },
    {
      id: 'mobile',
      label: 'Mobile & Glass Filter',
      shortLabel: 'Mobile',
      caption: 'Symmetric 36px toolbar and glass filter popover across topics, tiers, media types, Taste Match (Shared Taste / Unseen Gems), and tags—paired with the Them · Posts · Library floating dock.',
      urlLabel: 'touched.page/@aki?tab=library',
      lightSrc: `${dir}/mobile-feed-light.png`,
      darkSrc: `${dir}/mobile-feed-dark.png`,
      mobile: true,
    },
    {
      id: 'node',
      label: 'Self-Hosted (touched-node)',
      shortLabel: 'Self-Host',
      caption: 'Single-container Docker backed by embedded PGlite. Run offline forever, or link a free cloud account at /cloud for WorkDB sync and opt-in Direct Node Pull.',
      urlLabel: 'library.lin.example/cloud',
      lightSrc: `${dir}/node-cloud-light.png`,
      darkSrc: `${dir}/node-cloud-dark.png`,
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
          <svg v-else-if="tab.id === 'topic-share'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          <svg v-else-if="tab.id === 'tiermaker'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          <svg v-else-if="tab.id === 'mobile'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
          <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/></svg>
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
          {{ locale === 'zh' ? '浅色截图 · 顶栏可切深色 · 点击图片放大' : 'Light capture · Toggle top bar for Dark · Tap to zoom' }}
        </span>
        <span class="tp-only-dark-inline">
          {{ locale === 'zh' ? '深色截图 · 顶栏可切浅色 · 点击图片放大' : 'Dark capture · Toggle top bar for Light · Tap to zoom' }}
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
.tp-showcase-frame.is-mobile-frame { width: auto; height: calc(100% - 20px); max-width: 100%; aspect-ratio: 1 / 2; border-radius: 24px; }
.tp-showcase-frame.is-mobile-frame .tp-showcase-chrome { display: none; }
.tp-showcase-chrome { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 32px; padding: 0 12px; background: var(--tp-doc-frame-bar); border-bottom: 1px solid var(--vp-c-divider); flex-shrink: 0; }
.tp-chrome-dots { display: flex; gap: 5px; flex-shrink: 0; }
.tp-chrome-dots span { width: 8px; height: 8px; border-radius: 50%; background: var(--vp-c-text-3); opacity: 0.35; }
.tp-chrome-url { font-family: var(--vp-font-family-mono); font-size: 0.72rem; color: var(--vp-c-text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.tp-chrome-spacer { width: 34px; flex-shrink: 0; }
.tp-showcase-zoom-btn { position: relative; flex: 1; min-height: 0; width: 100%; padding: 0; margin: 0; border: none; background: transparent; cursor: zoom-in; display: block; overflow: hidden; }
.tp-showcase-img { width: 100%; height: 100%; object-fit: cover; object-position: top center; }
.tp-zoom-badge { position: absolute; right: 10px; bottom: 10px; width: 30px; height: 30px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; background: rgba(15, 23, 42, 0.72); color: #F8FAFC; border: 1px solid rgba(255, 255, 255, 0.2); backdrop-filter: blur(6px); opacity: 0.82; transition: opacity 0.16s ease, transform 0.16s ease; }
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
