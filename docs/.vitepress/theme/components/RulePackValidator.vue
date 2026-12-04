<script setup lang="ts">
import { computed, ref } from 'vue';
import { testUrlAgainstRules, validateRulePack, type ValidatedRuleBadge } from '../utils/rule-validator';
import { badgeMonogramFontSize, DEFAULT_PREVIEW_BADGE, hasIconicGlyph } from '../utils/badge-preview';
import { RULE_PRESETS } from '../utils/presets';

const props = defineProps<{
  locale?: 'en' | 'zh';
}>();

const isZh = computed(() => props.locale === 'zh');
const activePreset = ref<'multisite' | 'indiebook' | 'unsafe'>('multisite');
const ruleInput = ref(RULE_PRESETS.multisite.json);
const sampleUrl = ref(RULE_PRESETS.multisite.sampleUrl);
const copiedPr = ref(false);

const validation = computed(() => validateRulePack(ruleInput.value, isZh.value ? 'zh' : 'en'));
const matchResult = computed(() => testUrlAgainstRules(sampleUrl.value, validation.value.rules, isZh.value ? 'zh' : 'en'));
const previewBadges = computed(() =>
  validation.value.rules.map(r => ({
    id: r.id,
    name: r.name,
    namespace: r.namespace,
    badge: r.badge ?? DEFAULT_PREVIEW_BADGE,
    custom: Boolean(r.badge),
  })),
);

function badgeMeta(badge: ValidatedRuleBadge) {
  return {
    iconic: hasIconicGlyph(badge),
    fontSize: badgeMonogramFontSize(badge.label),
    letterSpacing: badge.label.length >= 3 ? '-0.4' : '-0.2',
  };
}

const prSnippet = computed(() => {
  const meta = validation.value.packMeta;
  const rules = validation.value.rules;
  const sites = [...new Set(rules.map(r => r.name))];
  const categories = [...new Set(rules.map(r => r.category))];
  const author = meta?.author || 'your-github-handle';
  const id = meta?.id || 'my-community-pack';
  return JSON.stringify(
    {
      id,
      name: meta?.name || 'My Site Rules',
      description: meta?.description || 'Declarative capture rules for touched.page.',
      author,
      repository: `https://github.com/${author}/${id}`,
      packUrl: `https://raw.githubusercontent.com/${author}/${id}/main/rules.json`,
      sites: sites.length ? sites : ['Example Site'],
      categories: categories.length ? categories : ['book'],
      tags: ['community'],
      license: 'Apache-2.0',
      version: meta?.version || '1.2.0',
    },
    null,
    2,
  );
});

function selectPreset(key: 'multisite' | 'indiebook' | 'unsafe') {
  activePreset.value = key;
  ruleInput.value = RULE_PRESETS[key].json;
  sampleUrl.value = RULE_PRESETS[key].sampleUrl;
  copiedPr.value = false;
}

async function copyPrSnippet() {
  try {
    await navigator.clipboard.writeText(prSnippet.value);
    copiedPr.value = true;
    setTimeout(() => { copiedPr.value = false; }, 1800);
  } catch (err) {
    copiedPr.value = Boolean(err && false);
  }
}
</script>

<template>
  <div class="tp-tool-shell" data-rulepack-validator>
    <div class="tp-tool-head">
      <div class="tp-tool-presets" role="group" :aria-label="isZh ? '规则包预设' : 'Rule pack presets'">
        <button type="button" class="tp-tool-pill" :class="{ 'is-active': activePreset === 'multisite' }" data-rule-preset="multisite" @click="selectPreset('multisite')">
          {{ isZh ? 'Steam + Bangumi（v1.2.0 含徽标）' : 'Steam + Bangumi (v1.2.0 Badges)' }}
        </button>
        <button type="button" class="tp-tool-pill" :class="{ 'is-active': activePreset === 'indiebook' }" data-rule-preset="indiebook" @click="selectPreset('indiebook')">
          {{ isZh ? '自定义独立书站模板' : 'Custom Indie Book Site' }}
        </button>
        <button type="button" class="tp-tool-pill is-warn" :class="{ 'is-active': activePreset === 'unsafe' }" data-rule-preset="unsafe" @click="selectPreset('unsafe')">
          {{ isZh ? '危险规则与徽标拦截演示' : 'Unsafe Rule & Badge (Demo)' }}
        </button>
      </div>

      <div class="tp-url-test-row">
        <input
          v-model="sampleUrl"
          type="url"
          class="tp-tool-input"
          data-rule-url-input
          :placeholder="isZh ? '粘贴样本作品页 URL 测试匹配与 ID 提取' : 'Paste a sample work URL to test matching & ID extraction'"
          :aria-label="isZh ? '测试作品页 URL' : 'Sample work URL'"
        />
        <div class="tp-sample-chips">
          <button
            v-for="u in RULE_PRESETS[activePreset].samples"
            :key="u"
            type="button"
            class="tp-sample-chip"
            @click="sampleUrl = u"
          >
            {{ u.replace(/^https?:\/\//, '').slice(0, 34) }}
          </button>
        </div>
      </div>
    </div>

    <div class="tp-tool-grid">
      <div class="tp-tool-pane">
        <div class="tp-pane-label">
          <span>site-rules.json</span>
          <span class="tp-pane-meta">{{ (validation.byteLength / 1024).toFixed(1) }} KB / 512 KB</span>
        </div>
        <textarea
          v-model="ruleInput"
          class="tp-tool-textarea"
          spellcheck="false"
          rows="19"
          :aria-label="isZh ? '可编辑站点规则包 JSON' : 'Editable site-rules JSON'"
        ></textarea>
      </div>

      <div class="tp-tool-pane">
        <div class="tp-pane-label">
          <span>{{ isZh ? '安全校验、徽标预览与 URL 测试' : 'Security Check, Badge Preview & Matcher' }}</span>
          <span class="tp-status-badge" :class="validation.valid ? 'is-ok' : 'is-err'" data-rule-status-badge>
            {{ validation.valid
              ? (isZh ? `安全通过 · ${validation.rules.length} 条规则` : `Safe & Valid · ${validation.rules.length} rule(s)`)
              : (isZh ? `已拦截 · ${validation.diagnostics.length} 项违规` : `Blocked · ${validation.diagnostics.length} issue(s)`) }}
          </span>
        </div>

        <ul v-if="validation.diagnostics.length > 0" class="tp-diag-list" data-rule-diagnostics>
          <li v-for="(d, idx) in validation.diagnostics" :key="idx" class="tp-diag-item is-err">
            <code>{{ d.path }}</code>
            <span>{{ d.message }}</span>
          </li>
        </ul>
        <div v-else class="tp-diag-ok">
          {{ isZh ? '与 extension-store CI 同源校验通过：零远程 JS、无 ReDoS、显式主机名、安全 badge 徽标与 JSON-LD 路径。' : 'Matches extension-store CI checks: zero remote JS, ReDoS-safe regex, concrete hosts, safe declarative badge, and safe JSON-LD.' }}
        </div>

        <div v-if="previewBadges.length > 0" class="tp-badge-preview-box" data-rule-badge-preview>
          <div class="tp-match-title">{{ isZh ? '声明式圆形平台徽标实时预览' : 'Live Declarative Circular Badge Preview' }}</div>
          <div class="tp-badge-preview-row">
            <div v-for="entry in previewBadges" :key="entry.id" class="tp-badge-chip">
              <svg v-if="entry.badge.icon === 'steam'" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="12" :fill="entry.badge.bg" />
                <path :fill="entry.badge.fg" d="M15.907 4.386c-2.496 0-4.524 2.029-4.524 4.524v.059l-2.861 4.142c-.063-.002-.125-.006-.188-.006-.709 0-1.367.219-1.912.59L.022 11.037C-.007 11.355 0 14.12 0 14.12l5.048 2.084c.315 1.554 1.696 2.727 3.331 2.727 1.875 0 3.39-1.521 3.39-3.396 0-.054-.004-.107-.004-.159l4.076-2.911h.105c2.494 0 4.524-2.028 4.524-4.525s-2.03-4.527-4.524-4.527zm-8.367 13.824l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012zm8.4-6.288c-1.665 0-3.015-1.35-3.015-3.015 0-1.662 1.35-3.015 3.015-3.015 1.662 0 3.015 1.353 3.015 3.015 0 1.665-1.352 3.015-3.015 3.015zm0-5.28c-1.252 0-2.265 1.014-2.265 2.266 0 1.251 1.012 2.265 2.265 2.265 1.249 0 2.266-1.014 2.266-2.265 0-1.252-1.017-2.266-2.266-2.266z" />
              </svg>
              <svg v-else-if="entry.badge.icon === 'bangumi'" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" :fill="entry.badge.bg" />
                <path d="M11.5 6.8L14.6 10h2.8l3.1-3.2" fill="none" :stroke="entry.badge.fg" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="7" y="10" width="18" height="14" rx="4.2" :fill="entry.badge.fg" />
                <rect x="9.5" y="12.4" width="13" height="9.2" rx="2.4" :fill="entry.badge.bg" />
                <rect x="12.2" y="14.6" width="1.8" height="3.6" rx="0.9" :fill="entry.badge.fg" />
                <rect x="18" y="14.6" width="1.8" height="3.6" rx="0.9" :fill="entry.badge.fg" />
              </svg>
              <svg v-else-if="entry.badge.icon === 'douban'" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" :fill="entry.badge.bg" />
                <g :fill="entry.badge.fg" transform="translate(5.8, 5.8) scale(0.85)">
                  <path d="M15.64 15.72l-.912 3.168H9.216l-.984-3.168h7.408zM21.6 3.6v2.4H2.4V3.6h19.2zm-2.184 4.104v7.992H18l-.888 3.192h4.488V21.6H2.4v-2.712h4.608l-.984-3.192H4.584V7.704h14.832zm-2.808 2.4H7.392v3.192h9.216v-3.192z" />
                </g>
              </svg>
              <svg v-else-if="badgeMeta(entry.badge).iconic && entry.badge.icon === 'globe'" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" :fill="entry.badge.bg" />
                <circle cx="16" cy="16" r="9" fill="none" :stroke="entry.badge.fg" stroke-width="1.8" />
                <path d="M7.6 13h16.8M7.6 19h16.8M16 7a14 14 0 0 1 0 18M16 7a14 14 0 0 0 0 18" fill="none" :stroke="entry.badge.fg" stroke-width="1.6" />
              </svg>
              <svg v-else width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" :fill="entry.badge.bg" />
                <text x="16" y="16.5" text-anchor="middle" dominant-baseline="central" :fill="entry.badge.fg" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" :font-size="badgeMeta(entry.badge).fontSize" font-weight="800" :letter-spacing="badgeMeta(entry.badge).letterSpacing">{{ entry.badge.label }}</text>
              </svg>
              <div class="tp-badge-chip-meta">
                <strong>{{ entry.namespace }}</strong>
                <span>{{ entry.badge.label }} · {{ entry.badge.bg }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="tp-match-box" :class="matchResult.matched ? 'is-matched' : 'is-miss'" data-url-match-result>
          <div class="tp-match-title">{{ isZh ? '样本 URL 匹配结果' : 'Sample URL Match Result' }}</div>
          <template v-if="matchResult.matched">
            <div class="tp-match-kv"><span>{{ isZh ? '命中规则' : 'Matched Rule' }}</span><code>{{ matchResult.ruleId }}</code></div>
            <div class="tp-match-kv"><span>{{ isZh ? '提取来源键' : 'Source Key' }}</span><code data-extracted-source-key>{{ matchResult.sourceKey }}</code></div>
            <div class="tp-match-kv"><span>{{ isZh ? '目标媒介' : 'Category' }}</span><code>{{ matchResult.category }}</code></div>
            <div class="tp-match-kv"><span>{{ isZh ? '标准链接' : 'Canonical' }}</span><code>{{ matchResult.canonicalUrl }}</code></div>
          </template>
          <p v-else class="tp-match-miss">{{ matchResult.reason }}</p>
        </div>

        <div class="tp-pr-box">
          <div class="tp-pane-label">
            <span>{{ isZh ? 'extension-store registry.json PR 片段' : 'extension-store registry.json PR Snippet' }}</span>
            <button type="button" class="tp-copy-pr-btn" data-copy-pr-btn @click="copyPrSnippet">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span>{{ copiedPr ? (isZh ? '已复制' : 'Copied') : (isZh ? '复制 JSON' : 'Copy JSON') }}</span>
            </button>
          </div>
          <pre class="tp-pr-pre"><code>{{ prSnippet }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>
