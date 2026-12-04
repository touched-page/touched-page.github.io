<script setup lang="ts">
const props = defineProps<{
  locale?: 'en' | 'zh';
}>();
const isZh = props.locale === 'zh';
</script>

<template>
  <div class="tp-bipartite-wrap">
    <!-- Desktop horizontal bipartite diagram (> 680px) -->
    <svg
      viewBox="0 0 960 320"
      class="tp-bipartite-svg tp-bipartite-desktop"
      role="img"
      :aria-label="isZh ? '人 ⇄ 作品 跨媒介二分图示意' : 'People <-> Works cross-medium bipartite exchange diagram'"
    >
      <defs>
        <linearGradient id="tpBlueEdge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.78" />
          <stop offset="100%" stop-color="#60A5FA" stop-opacity="0.78" />
        </linearGradient>
        <linearGradient id="tpRoseEdge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#E11D48" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#2563EB" stop-opacity="0.80" />
        </linearGradient>
      </defs>

      <text x="150" y="34" text-anchor="middle" class="tp-svg-col-label">
        {{ isZh ? '跨媒介作品（共同锚点）' : 'WORKS ACROSS MEDIA' }}
      </text>
      <text x="485" y="34" text-anchor="middle" class="tp-svg-col-label accent">
        {{ isZh ? '品味交集 · 双向发现' : 'TASTE OVERLAP · MUTUAL CURRENCY' }}
      </text>
      <text x="815" y="34" text-anchor="middle" class="tp-svg-col-label">
        {{ isZh ? '独立节点与同好' : 'KINDRED PEOPLE & NODES' }}
      </text>

      <path d="M 284 92 C 398 92, 438 112, 692 112" class="tp-edge primary" />
      <path d="M 284 92 C 414 92, 438 212, 692 212" class="tp-edge" />
      <path d="M 284 156 C 406 156, 444 112, 692 112" class="tp-edge primary" />
      <path d="M 284 220 C 406 220, 444 112, 692 112" class="tp-edge subtle" />
      <path d="M 284 220 C 406 220, 444 212, 692 212" class="tp-edge primary" />
      <path d="M 284 284 C 424 284, 464 212, 692 212" class="tp-edge discovery" stroke-dasharray="6 5" />

      <rect x="374" y="132" width="222" height="58" rx="14" class="tp-center-pill" />
      <text x="485" y="157" text-anchor="middle" class="tp-center-title">
        {{ isZh ? '共同 3 部 · 2 部同为「夯」' : '3 Shared · 2 Both Top Tier' }}
      </text>
      <text x="485" y="177" text-anchor="middle" class="tp-center-sub">
        {{ isZh ? '由作品发现人 → 由人发现跨媒介作品' : 'Works reveal people -> People reveal new media' }}
      </text>

      <g transform="translate(18, 66)">
        <rect width="266" height="50" rx="12" class="tp-node-box" />
        <rect x="12" y="15" width="48" height="20" rx="6" class="tp-tag game" />
        <text x="36" y="29" text-anchor="middle" class="tp-tag-text">{{ isZh ? '游戏' : 'GAME' }}</text>
        <text x="72" y="30" class="tp-node-title">{{ isZh ? '极乐迪斯科' : 'Disco Elysium' }}</text>
      </g>

      <g transform="translate(18, 130)">
        <rect width="266" height="50" rx="12" class="tp-node-box" />
        <rect x="12" y="15" width="48" height="20" rx="6" class="tp-tag screen" />
        <text x="36" y="29" text-anchor="middle" class="tp-tag-text">{{ isZh ? '动画' : 'ANIME' }}</text>
        <text x="72" y="30" class="tp-node-title">{{ isZh ? '葬送的芙莉莲' : 'Frieren' }}</text>
      </g>

      <g transform="translate(18, 194)">
        <rect width="266" height="50" rx="12" class="tp-node-box" />
        <rect x="12" y="15" width="48" height="20" rx="6" class="tp-tag book" />
        <text x="36" y="29" text-anchor="middle" class="tp-tag-text">{{ isZh ? '书籍' : 'BOOK' }}</text>
        <text x="72" y="30" class="tp-node-title">{{ isZh ? '看不见的城市' : 'Invisible Cities' }}</text>
      </g>

      <g transform="translate(18, 258)">
        <rect width="266" height="50" rx="12" class="tp-node-box discovery" />
        <rect x="12" y="15" width="48" height="20" rx="6" class="tp-tag audio" />
        <text x="36" y="29" text-anchor="middle" class="tp-tag-text">{{ isZh ? '唱片' : 'AUDIO' }}</text>
        <text x="72" y="30" class="tp-node-title">{{ isZh ? 'Modal Soul（跨媒介发现）' : 'Modal Soul (Discovered)' }}</text>
      </g>

      <g transform="translate(692, 74)">
        <rect width="250" height="76" rx="14" class="tp-node-box person" />
        <circle cx="34" cy="38" r="16" class="tp-avatar blue" />
        <text x="34" y="43" text-anchor="middle" class="tp-avatar-txt">{{ isZh ? '秋' : 'A' }}</text>
        <text x="62" y="33" class="tp-node-title">{{ isZh ? '@aki · 秋分' : '@aki · Touched Cloud' }}</text>
        <text x="62" y="53" class="tp-node-sub">{{ isZh ? '托管于 touched.page' : 'Reviews + essays on Cloud' }}</text>
      </g>

      <g transform="translate(692, 174)">
        <rect width="250" height="76" rx="14" class="tp-node-box person" />
        <circle cx="34" cy="38" r="16" class="tp-avatar emerald" />
        <text x="34" y="43" text-anchor="middle" class="tp-avatar-txt">{{ isZh ? '潮' : 'M' }}</text>
        <text x="62" y="33" class="tp-node-title">{{ isZh ? '@mori · 独立节点' : '@mori · Self-Hosted Node' }}</text>
        <text x="62" y="53" class="tp-node-sub">{{ isZh ? '直连 mori.example/touched.json' : 'Self-hosted touched.json feed' }}</text>
      </g>
    </svg>

    <!-- Mobile vertical loop diagram (<= 680px, fits 360px cleanly with zero clipping) -->
    <svg
      viewBox="0 0 316 492"
      class="tp-bipartite-svg tp-bipartite-mobile"
      role="img"
      :aria-label="isZh ? '人 ⇄ 作品 跨媒介双向发现流程' : 'People <-> Works cross-medium discovery flow'"
    >
      <defs>
        <linearGradient id="tpMobBlue" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.85" />
          <stop offset="100%" stop-color="#60A5FA" stop-opacity="0.85" />
        </linearGradient>
        <linearGradient id="tpMobRose" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.85" />
          <stop offset="100%" stop-color="#E11D48" stop-opacity="0.85" />
        </linearGradient>
      </defs>

      <!-- Step 1: Works Across Media -->
      <text x="158" y="18" text-anchor="middle" class="tp-mob-label">
        {{ isZh ? '1. 跨媒介作品（共同锚点）' : '1. WORKS ACROSS MEDIA' }}
      </text>

      <g transform="translate(8, 28)">
        <rect width="144" height="44" rx="10" class="tp-node-box" />
        <rect x="8" y="13" width="40" height="18" rx="5" class="tp-tag game" />
        <text x="28" y="25.5" text-anchor="middle" class="tp-mob-tag-txt">{{ isZh ? '游戏' : 'GAME' }}</text>
        <text x="54" y="26.5" class="tp-mob-title">{{ isZh ? '极乐迪斯科' : 'Disco Elysium' }}</text>
      </g>

      <g transform="translate(164, 28)">
        <rect width="144" height="44" rx="10" class="tp-node-box" />
        <rect x="8" y="13" width="40" height="18" rx="5" class="tp-tag screen" />
        <text x="28" y="25.5" text-anchor="middle" class="tp-mob-tag-txt">{{ isZh ? '动画' : 'ANIME' }}</text>
        <text x="54" y="26.5" class="tp-mob-title">{{ isZh ? '葬送的芙莉莲' : 'Frieren' }}</text>
      </g>

      <g transform="translate(56, 80)">
        <rect width="204" height="42" rx="10" class="tp-node-box" />
        <rect x="10" y="12" width="42" height="18" rx="5" class="tp-tag book" />
        <text x="31" y="24.5" text-anchor="middle" class="tp-mob-tag-txt">{{ isZh ? '书籍' : 'BOOK' }}</text>
        <text x="60" y="25.5" class="tp-mob-title">{{ isZh ? '看不见的城市' : 'Invisible Cities' }}</text>
      </g>

      <!-- Arrow 1 -> 2 -->
      <line x1="158" y1="124" x2="158" y2="151" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" />
      <polygon points="153,148 163,148 158,156" fill="#2563EB" />

      <!-- Step 2: Taste Overlap -->
      <rect x="20" y="158" width="276" height="62" rx="14" class="tp-center-pill" />
      <text x="158" y="182" text-anchor="middle" class="tp-center-title">
        {{ isZh ? '共同 3 部 · 2 部同为「夯」' : '3 Shared · 2 Both Top Tier' }}
      </text>
      <text x="158" y="204" text-anchor="middle" class="tp-center-sub">
        {{ isZh ? '由作品发现人 → 再由人发现跨媒介作品' : 'Works reveal people -> People reveal new media' }}
      </text>

      <!-- Arrow 2 -> 3 -->
      <line x1="158" y1="222" x2="158" y2="249" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" />
      <polygon points="153,246 163,246 158,254" fill="#2563EB" />

      <!-- Step 3: Kindred People & Nodes -->
      <text x="158" y="272" text-anchor="middle" class="tp-mob-label">
        {{ isZh ? '2. 独立节点与同好' : '2. KINDRED PEOPLE & NODES' }}
      </text>

      <g transform="translate(14, 282)">
        <rect width="288" height="54" rx="12" class="tp-node-box" />
        <circle cx="28" cy="27" r="14" class="tp-avatar blue" />
        <text x="28" y="31.5" text-anchor="middle" class="tp-avatar-txt">{{ isZh ? '秋' : 'A' }}</text>
        <text x="52" y="24" class="tp-mob-title">{{ isZh ? '@aki · 秋分' : '@aki · Touched Cloud' }}</text>
        <text x="52" y="41" class="tp-mob-sub">{{ isZh ? '托管于 touched.page 主站' : 'Reviews & essays on Cloud' }}</text>
      </g>

      <g transform="translate(14, 344)">
        <rect width="288" height="54" rx="12" class="tp-node-box" />
        <circle cx="28" cy="27" r="14" class="tp-avatar emerald" />
        <text x="28" y="31.5" text-anchor="middle" class="tp-avatar-txt">{{ isZh ? '潮' : 'M' }}</text>
        <text x="52" y="24" class="tp-mob-title">{{ isZh ? '@mori · 自建独立节点' : '@mori · Self-Hosted Node' }}</text>
        <text x="52" y="41" class="tp-mob-sub">{{ isZh ? '浏览器直连 touched.json' : 'Self-hosted touched.json feed' }}</text>
      </g>

      <!-- Arrow 3 -> 4 (Dashed Discovery) -->
      <line x1="158" y1="400" x2="158" y2="427" stroke="#E11D48" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round" />
      <polygon points="153,424 163,424 158,432" fill="#E11D48" />

      <!-- Step 4: Cross-Medium Discovery -->
      <g transform="translate(14, 434)">
        <rect width="288" height="50" rx="12" class="tp-node-box discovery" />
        <rect x="12" y="15" width="46" height="20" rx="6" class="tp-tag audio" />
        <text x="35" y="28.5" text-anchor="middle" class="tp-mob-tag-txt">{{ isZh ? '唱片' : 'AUDIO' }}</text>
        <text x="68" y="29.5" class="tp-mob-title">{{ isZh ? 'Modal Soul（跨媒介新发现）' : 'Modal Soul (Discovered)' }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.tp-bipartite-wrap {
  background: var(--tp-doc-card-bg);
  border: 1px solid var(--tp-doc-card-border);
  border-radius: 18px;
  padding: 18px 16px;
  box-shadow: var(--tp-doc-shadow);
  overflow: hidden;
}

.tp-bipartite-svg {
  width: 100%;
  height: auto;
  display: block;
}

.tp-bipartite-mobile {
  display: none;
}

.tp-svg-col-label,
.tp-mob-label {
  fill: var(--vp-c-text-3);
  font-size: 11.5px;
  font-weight: 650;
  letter-spacing: 0.05em;
}

.tp-svg-col-label.accent {
  fill: var(--vp-c-brand-1);
}

.tp-edge {
  fill: none;
  stroke: var(--vp-c-text-3);
  stroke-opacity: 0.30;
  stroke-width: 1.75;
}

.tp-edge.primary {
  stroke: url(#tpBlueEdge);
  stroke-opacity: 0.88;
  stroke-width: 2.2;
}

.tp-edge.discovery {
  stroke: url(#tpRoseEdge);
  stroke-opacity: 0.92;
  stroke-width: 2.2;
}

.tp-node-box {
  fill: var(--vp-c-bg-soft);
  stroke: var(--tp-doc-card-border);
  stroke-width: 1.25;
}

.tp-node-box.discovery {
  stroke: var(--vp-c-brand-1);
  stroke-opacity: 0.72;
  stroke-width: 1.5;
}

.tp-center-pill {
  fill: var(--vp-c-bg-soft);
  stroke: var(--vp-c-brand-1);
  stroke-opacity: 0.52;
  stroke-width: 1.4;
}

.tp-center-title {
  fill: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 700;
}

.tp-center-sub {
  fill: var(--vp-c-text-2);
  font-size: 11px;
}

.tp-node-title {
  fill: var(--vp-c-text-1);
  font-size: 13.5px;
  font-weight: 600;
}

.tp-node-sub {
  fill: var(--vp-c-text-2);
  font-size: 11.5px;
}

.tp-mob-title {
  fill: var(--vp-c-text-1);
  font-size: 12.2px;
  font-weight: 650;
}

.tp-mob-sub {
  fill: var(--vp-c-text-2);
  font-size: 10.8px;
}

.tp-tag.game { fill: rgba(37, 99, 235, 0.14); }
.tp-tag.screen { fill: rgba(217, 119, 6, 0.15); }
.tp-tag.book { fill: rgba(5, 150, 105, 0.14); }
.tp-tag.audio { fill: rgba(225, 29, 72, 0.14); }

.tp-tag-text,
.tp-mob-tag-txt {
  fill: var(--vp-c-text-1);
  font-size: 10px;
  font-weight: 700;
}

.tp-avatar.blue { fill: #2563EB; }
.tp-avatar.emerald { fill: #059669; }
.tp-avatar-txt {
  fill: #FFFFFF;
  font-size: 12.5px;
  font-weight: 700;
}

@media (max-width: 680px) {
  .tp-bipartite-wrap {
    padding: 14px 10px;
    border-radius: 14px;
  }

  .tp-bipartite-desktop {
    display: none;
  }

  .tp-bipartite-mobile {
    display: block;
  }
}
</style>
