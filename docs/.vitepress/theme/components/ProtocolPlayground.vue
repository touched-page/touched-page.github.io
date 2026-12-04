<script setup lang="ts">
import { computed, ref } from 'vue';
import { validateTouchedProtocol } from '../utils/protocol-validator';
import { PROTOCOL_PRESETS } from '../utils/presets';

const props = defineProps<{
  locale?: 'en' | 'zh';
}>();

const isZh = computed(() => props.locale === 'zh');
const activePreset = ref<'valid' | 'minimal' | 'broken'>('valid');
const jsonInput = ref(PROTOCOL_PRESETS.valid);
const liveUrl = ref('');
const fetching = ref(false);
const fetchStatus = ref('');

const result = computed(() => validateTouchedProtocol(jsonInput.value, isZh.value ? 'zh' : 'en'));

function selectPreset(key: 'valid' | 'minimal' | 'broken') {
  activePreset.value = key;
  jsonInput.value = PROTOCOL_PRESETS[key];
  fetchStatus.value = '';
}

async function fetchLiveNode() {
  const raw = liveUrl.value.trim();
  if (!raw) return;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch (err) {
    fetchStatus.value = err instanceof Error
      ? (isZh.value ? '请输入完整的 https:// 节点地址' : 'Enter a valid https:// node URL')
      : 'Invalid URL';
    return;
  }
  const isLocal = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
  if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && isLocal)) {
    fetchStatus.value = isZh.value ? '仅支持 https://（或本机 http://localhost）' : 'Only https:// (or local http://localhost) URLs are allowed';
    return;
  }
  fetching.value = true;
  fetchStatus.value = isZh.value ? '正在通过浏览器 CORS 直连拉取...' : 'Fetching directly via browser CORS...';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(parsed.href, { mode: 'cors', credentials: 'omit', signal: controller.signal });
    if (!res.ok) {
      fetchStatus.value = isZh.value ? `远端返回 HTTP ${res.status}` : `Remote returned HTTP ${res.status}`;
      return;
    }
    const text = await res.text();
    try {
      jsonInput.value = JSON.stringify(JSON.parse(text), null, 2);
    } catch (parseErr) {
      jsonInput.value = text;
      fetchStatus.value = parseErr instanceof Error
        ? (isZh.value ? '已获取响应，但内容不是合法 JSON' : 'Fetched response, but payload is not valid JSON')
        : 'Invalid JSON';
      return;
    }
    fetchStatus.value = isZh.value ? `已成功拉取 ${parsed.host}（零后端代理）` : `Fetched ${parsed.host} directly over CORS`;
  } catch (err) {
    const aborted = err instanceof DOMException && err.name === 'AbortError';
    fetchStatus.value = aborted
      ? (isZh.value ? '请求超时（5 秒）' : 'Request timed out (5s)')
      : (isZh.value
          ? 'CORS 拉取失败：请确认目标返回 Access-Control-Allow-Origin: * 且网络可达'
          : 'CORS fetch failed: confirm target serves Access-Control-Allow-Origin: * and is reachable');
  } finally {
    clearTimeout(timer);
    fetching.value = false;
  }
}
</script>

<template>
  <div class="tp-tool-shell" data-protocol-playground>
    <div class="tp-tool-head">
      <div class="tp-tool-presets" role="group" :aria-label="isZh ? '协议示例预设' : 'Protocol presets'">
        <button type="button" class="tp-tool-pill" :class="{ 'is-active': activePreset === 'valid' }" data-preset="valid" @click="selectPreset('valid')">
          {{ isZh ? '完整跨媒介示例' : 'Valid Cross-Medium Feed' }}
        </button>
        <button type="button" class="tp-tool-pill" :class="{ 'is-active': activePreset === 'minimal' }" data-preset="minimal" @click="selectPreset('minimal')">
          {{ isZh ? '极简静态节点' : 'Minimal Static Node' }}
        </button>
        <button type="button" class="tp-tool-pill is-warn" :class="{ 'is-active': activePreset === 'broken' }" data-preset="broken" @click="selectPreset('broken')">
          {{ isZh ? '错误与隐私泄漏演示' : 'Broken Feed (Demo)' }}
        </button>
      </div>

      <form class="tp-tool-fetch-bar" @submit.prevent="fetchLiveNode">
        <input
          v-model="liveUrl"
          type="url"
          class="tp-tool-input"
          :placeholder="isZh ? '可选：粘贴 https://.../touched.json 浏览器直连检验' : 'Optional: paste https://.../touched.json to fetch via CORS'"
          :aria-label="isZh ? '在线节点 URL' : 'Live touched.json URL'"
        />
        <button type="submit" class="tp-tool-btn" :disabled="fetching || !liveUrl.trim()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
          <span>{{ fetching ? (isZh ? '拉取中' : 'Fetching') : (isZh ? '直连拉取' : 'Fetch URL') }}</span>
        </button>
      </form>
      <p v-if="fetchStatus" class="tp-tool-status-note">{{ fetchStatus }}</p>
    </div>

    <div class="tp-tool-grid">
      <div class="tp-tool-pane">
        <div class="tp-pane-label">
          <span>touched.json</span>
          <span class="tp-pane-meta">{{ jsonInput.length }} chars</span>
        </div>
        <textarea
          v-model="jsonInput"
          class="tp-tool-textarea"
          spellcheck="false"
          rows="16"
          :aria-label="isZh ? '可编辑 touched.json 载荷' : 'Editable touched.json payload'"
        ></textarea>
      </div>

      <div class="tp-tool-pane">
        <div class="tp-pane-label">
          <span>{{ isZh ? '实时校验与客户端渲染预览' : 'Live Validation & Client Preview' }}</span>
          <span class="tp-status-badge" :class="result.valid ? 'is-ok' : 'is-err'" data-validation-badge>
            {{ result.valid
              ? (isZh ? `通过 · ${result.counts.reviews} 评价 / ${result.counts.posts} 随笔` : `Valid · ${result.counts.reviews} reviews / ${result.counts.posts} posts`)
              : (isZh ? `未通过 · ${result.diagnostics.filter(d => d.level === 'error').length} 项错误` : `Invalid · ${result.diagnostics.filter(d => d.level === 'error').length} error(s)`) }}
          </span>
        </div>

        <ul v-if="result.diagnostics.length > 0" class="tp-diag-list" data-diagnostics-list>
          <li v-for="(d, idx) in result.diagnostics" :key="idx" class="tp-diag-item" :class="d.level === 'error' ? 'is-err' : 'is-warn'">
            <code>{{ d.path }}</code>
            <span>{{ d.message }}</span>
          </li>
        </ul>
        <div v-else class="tp-diag-ok">
          {{ isZh ? '全部格式、来源键与隐私检查均已通过。' : 'All schema, source-key, and privacy checks passed.' }}
        </div>

        <div v-if="result.cards.length > 0" class="tp-preview-stack" data-preview-cards>
          <div v-if="result.profile" class="tp-preview-profile">
            <strong>{{ result.profile.displayName }}</strong>
            <span>@{{ result.profile.handle }}</span>
          </div>
          <article v-for="card in result.cards" :key="card.id" class="tp-preview-card">
            <div class="tp-preview-top">
              <span class="tp-preview-kind">{{ card.kind === 'review' ? (isZh ? '评价' : 'Review') : (isZh ? '随笔' : 'Post') }}</span>
              <span v-if="card.tierLabel" class="tp-preview-tier">{{ card.tierLabel }}</span>
              <span v-if="card.statusText" class="tp-preview-chip">{{ card.statusText }}</span>
              <span v-if="card.isNsfw" class="tp-preview-nsfw">NSFW · {{ isZh ? '浏览器本地模糊' : 'Browser Blur' }}</span>
            </div>
            <div class="tp-preview-title">{{ card.title }}</div>
            <p v-if="card.note" class="tp-preview-note">{{ card.note }}</p>
            <div class="tp-preview-foot">
              <span v-if="card.subtitle">{{ card.subtitle }}</span>
              <code v-for="key in card.sourceKeys" :key="key" class="tp-source-key">{{ key }}</code>
            </div>
          </article>
        </div>
      </div>
    </div>
  </div>
</template>
