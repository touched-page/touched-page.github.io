<script setup lang="ts">
const props = defineProps<{
  locale?: 'en' | 'zh';
}>();
const isZh = props.locale === 'zh';
</script>

<template>
  <div class="tp-arch-wrap">
    <!-- Desktop 4-Stage Topology (> 680px) -->
    <svg
      viewBox="0 0 960 300"
      class="tp-arch-svg tp-arch-desktop"
      role="img"
      :aria-label="isZh ? 'touched.page 四层架构与开放协议拓扑图' : 'touched.page 4-layer architecture and open protocol topology'"
    >
      <!-- Column headers -->
      <text x="115" y="26" text-anchor="middle" class="tp-arch-head">{{ isZh ? '1. 采集层' : '1. CAPTURE' }}</text>
      <text x="355" y="26" text-anchor="middle" class="tp-arch-head accent">{{ isZh ? '2. 节点与存储层' : '2. NODE LAYER' }}</text>
      <text x="595" y="26" text-anchor="middle" class="tp-arch-head">{{ isZh ? '3. 开放协议层' : '3. OPEN PROTOCOL' }}</text>
      <text x="840" y="26" text-anchor="middle" class="tp-arch-head">{{ isZh ? '4. 消费与分发层' : '4. CONSUMPTION' }}</text>

      <!-- Connecting arrows -->
      <line x1="212" y1="98" x2="254" y2="98" stroke="#2563EB" stroke-width="2" />
      <polygon points="251,93 260,98 251,103" fill="#2563EB" />
      <line x1="212" y1="202" x2="254" y2="202" stroke="#2563EB" stroke-width="2" />
      <polygon points="251,197 260,202 251,207" fill="#2563EB" />

      <line x1="452" y1="98" x2="494" y2="98" stroke="#2563EB" stroke-width="2" />
      <polygon points="491,93 500,98 491,103" fill="#2563EB" />
      <line x1="452" y1="202" x2="494" y2="202" stroke="#2563EB" stroke-width="2" />
      <polygon points="491,197 500,202 491,207" fill="#2563EB" />

      <line x1="692" y1="98" x2="734" y2="98" stroke="#059669" stroke-width="2" stroke-dasharray="5 4" />
      <polygon points="731,93 740,98 731,103" fill="#059669" />
      <line x1="692" y1="202" x2="734" y2="202" stroke="#2563EB" stroke-width="2" />
      <polygon points="731,197 740,202 731,207" fill="#2563EB" />

      <!-- Optional Cloud Bridge vertical connector -->
      <line x1="355" y1="142" x2="355" y2="162" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="4 3" />

      <!-- Col 1: Capture -->
      <g transform="translate(18, 56)">
        <rect width="194" height="84" rx="12" class="tp-arch-box accent" />
        <text x="14" y="28" class="tp-arch-title">catalog-edge (AGPL-3.0)</text>
        <text x="14" y="48" class="tp-arch-sub">{{ isZh ? 'URL 直收 · 15 免密钥源' : 'URL-paste & 15 keyless APIs' }}</text>
        <text x="14" y="66" class="tp-arch-sub">{{ isZh ? '84 认证源 · PWA /share' : '84 verified sources · /share' }}</text>
      </g>
      <g transform="translate(18, 162)">
        <rect width="194" height="84" rx="12" class="tp-arch-box" />
        <text x="14" y="28" class="tp-arch-title">extension · android</text>
        <text x="14" y="48" class="tp-arch-sub">{{ isZh ? '可选一键收录 · CF 墙兜底' : 'Optional MV3 · CF-wall fallback' }}</text>
        <text x="14" y="66" class="tp-arch-sub">{{ isZh ? 'site-rules/v1 · ACTION_SEND' : 'site-rules/v1 · ACTION_SEND' }}</text>
      </g>

      <!-- Col 2: Nodes -->
      <g transform="translate(260, 56)">
        <rect width="192" height="84" rx="12" class="tp-arch-box accent" />
        <text x="14" y="28" class="tp-arch-title">touched-node (AGPL-3.0)</text>
        <text x="14" y="48" class="tp-arch-sub">{{ isZh ? '单容器 PGlite / PG' : 'Single-container PGlite / PG' }}</text>
        <text x="14" y="66" class="tp-arch-sub">{{ isZh ? '离线自治 · 可选云桥接' : 'Offline-first · /cloud sync' }}</text>
      </g>
      <g transform="translate(260, 162)">
        <rect width="192" height="84" rx="12" class="tp-arch-box" />
        <text x="14" y="28" class="tp-arch-title">touched.page Cloud</text>
        <text x="14" y="48" class="tp-arch-sub">{{ isZh ? '多用户白盒品味发现' : 'Multi-user taste discovery' }}</text>
        <text x="14" y="66" class="tp-arch-sub">{{ isZh ? '跨平台 WorkDB 聚合' : 'Shared WorkDB aggregation' }}</text>
      </g>

      <!-- Col 3: Open Protocol -->
      <g transform="translate(500, 56)">
        <rect width="192" height="84" rx="12" class="tp-arch-box accent" />
        <text x="14" y="28" class="tp-arch-title">touched.json v1</text>
        <text x="14" y="48" class="tp-arch-sub">{{ isZh ? 'CORS * 公开空间协议' : 'CORS * public JSON feed' }}</text>
        <text x="14" y="66" class="tp-arch-sub">{{ isZh ? 'NIP-36 NSFW 分离' : 'NIP-36 NSFW separation' }}</text>
      </g>
      <g transform="translate(500, 162)">
        <rect width="192" height="84" rx="12" class="tp-arch-box" />
        <text x="14" y="28" class="tp-arch-title">backup/v1 & OPML</text>
        <text x="14" y="48" class="tp-arch-sub">{{ isZh ? '全量备份与幂等恢复' : 'Full export & idempotent import' }}</text>
        <text x="14" y="66" class="tp-arch-sub">{{ isZh ? '标准 RSS / 作用域 API' : 'Standard RSS & scoped API' }}</text>
      </g>

      <!-- Col 4: Consumption -->
      <g transform="translate(740, 56)">
        <rect width="202" height="84" rx="12" class="tp-arch-box" />
        <text x="14" y="28" class="tp-arch-title">{{ isZh ? '浏览器节点直连 · MCP' : 'Direct Pull · MCP' }}</text>
        <text x="14" y="48" class="tp-arch-sub">{{ isZh ? '零 SSRF 跨节点订阅' : 'Zero-SSRF CORS peer pull' }}</text>
        <text x="14" y="66" class="tp-arch-sub">{{ isZh ? '/mcp + stdio 接入 AI' : '/mcp + stdio AI clients' }}</text>
      </g>
      <g transform="translate(740, 162)">
        <rect width="202" height="84" rx="12" class="tp-arch-box" />
        <text x="14" y="28" class="tp-arch-title">touched-frontend</text>
        <text x="14" y="48" class="tp-arch-sub">{{ isZh ? 'Vercel 零数据库博客' : 'Zero-DB Vercel template' }}</text>
        <text x="14" y="66" class="tp-arch-sub">&lt;touched-work-card&gt; · RSS</text>
      </g>

      <text x="480" y="282" text-anchor="middle" class="tp-arch-foot">
        {{ isZh ? '全链路围绕 namespace:externalId 作品来源键与稳定随笔 slug 对齐，零平台锁定' : 'Canonical namespace:externalId work keys + stable post slugs unify all four layers with zero lock-in' }}
      </text>
    </svg>

    <!-- Mobile Vertical 4-Stage Topology (<= 680px) -->
    <svg
      viewBox="0 0 316 446"
      class="tp-arch-svg tp-arch-mobile"
      role="img"
      :aria-label="isZh ? 'touched.page 四层架构移动端拓扑' : 'touched.page 4-layer mobile architecture topology'"
    >
      <!-- Stage 1 -->
      <text x="158" y="16" text-anchor="middle" class="tp-arch-head">{{ isZh ? '1. 采集层' : '1. CAPTURE LAYER' }}</text>
      <g transform="translate(10, 24)">
        <rect width="296" height="62" rx="12" class="tp-arch-box" />
        <text x="14" y="25" class="tp-arch-mob-title">catalog-edge (AGPL-3.0) · /share</text>
        <text x="14" y="46" class="tp-arch-mob-sub">{{ isZh ? '84 源链接直收、15 免密钥源与可选扩展/Android' : '84-source URL extract, 15 keyless APIs & optional MV3' }}</text>
      </g>

      <line x1="158" y1="88" x2="158" y2="112" stroke="#2563EB" stroke-width="2.2" />
      <polygon points="153,109 163,109 158,117" fill="#2563EB" />

      <!-- Stage 2 -->
      <text x="158" y="132" text-anchor="middle" class="tp-arch-head accent">{{ isZh ? '2. 节点与存储层' : '2. NODE LAYER' }}</text>
      <g transform="translate(10, 140)">
        <rect width="296" height="72" rx="12" class="tp-arch-box accent" />
        <text x="14" y="25" class="tp-arch-mob-title">touched-node (AGPL-3.0) ⇄ touched.page</text>
        <text x="14" y="45" class="tp-arch-mob-sub">{{ isZh ? '单容器 PGlite/PG 离线自治，或主站跨媒介发现' : 'Self-hosted PGlite/PG or hosted hub' }}</text>
        <text x="14" y="61" class="tp-arch-mob-sub">{{ isZh ? '可选 /cloud 双向桥接同步' : 'Optional /cloud bidirectional sync' }}</text>
      </g>

      <line x1="158" y1="214" x2="158" y2="238" stroke="#2563EB" stroke-width="2.2" />
      <polygon points="153,235 163,235 158,243" fill="#2563EB" />

      <!-- Stage 3 -->
      <text x="158" y="258" text-anchor="middle" class="tp-arch-head">{{ isZh ? '3. 开放协议层' : '3. OPEN PROTOCOL LAYER' }}</text>
      <g transform="translate(10, 266)">
        <rect width="296" height="62" rx="12" class="tp-arch-box" />
        <text x="14" y="25" class="tp-arch-mob-title">touched.json v1 · OPML · backup/v1</text>
        <text x="14" y="46" class="tp-arch-mob-sub">{{ isZh ? 'CORS * 公开读取、NIP-36 NSFW 与幂等迁移' : 'CORS * JSON, NIP-36 NSFW & full backup' }}</text>
      </g>

      <line x1="158" y1="330" x2="158" y2="354" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 4" />
      <polygon points="153,351 163,351 158,359" fill="#059669" />

      <!-- Stage 4 -->
      <text x="158" y="374" text-anchor="middle" class="tp-arch-head">{{ isZh ? '4. 消费与分发层' : '4. CONSUMPTION LAYER' }}</text>
      <g transform="translate(10, 382)">
        <rect width="296" height="58" rx="12" class="tp-arch-box" />
        <text x="14" y="24" class="tp-arch-mob-title">{{ isZh ? '节点直连 · MCP · touched-frontend' : 'Direct Pull · MCP · frontend' }}</text>
        <text x="14" y="44" class="tp-arch-mob-sub">{{ isZh ? '零 SSRF 阅读、AI 工具与 <touched-work-card>' : 'Zero-SSRF pull, AI tools & work cards' }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.tp-arch-wrap {
  margin: 18px 0 24px;
  background: var(--tp-doc-card-bg);
  border: 1px solid var(--tp-doc-card-border);
  border-radius: 16px;
  padding: 16px 14px;
  box-shadow: var(--tp-doc-shadow);
  overflow: hidden;
}

.tp-arch-svg {
  width: 100%;
  height: auto;
  display: block;
}

.tp-arch-mobile {
  display: none;
}

.tp-arch-head {
  fill: var(--vp-c-text-3);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.tp-arch-head.accent {
  fill: var(--vp-c-brand-1);
}

.tp-arch-box {
  fill: var(--vp-c-bg-soft);
  stroke: var(--tp-doc-card-border);
  stroke-width: 1.25;
}

.tp-arch-box.accent {
  stroke: var(--vp-c-brand-1);
  stroke-opacity: 0.65;
  stroke-width: 1.5;
}

.tp-arch-title {
  fill: var(--vp-c-text-1);
  font-size: 12.2px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
}

.tp-arch-sub {
  fill: var(--vp-c-text-2);
  font-size: 11px;
}

.tp-arch-mob-title {
  fill: var(--vp-c-text-1);
  font-size: 11px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
}

.tp-arch-mob-sub {
  fill: var(--vp-c-text-2);
  font-size: 10.2px;
}

.tp-arch-foot {
  fill: var(--vp-c-text-3);
  font-size: 11.5px;
}

@media (max-width: 680px) {
  .tp-arch-wrap {
    padding: 14px 10px;
  }
  .tp-arch-desktop {
    display: none;
  }
  .tp-arch-mobile {
    display: block;
  }
}
</style>
