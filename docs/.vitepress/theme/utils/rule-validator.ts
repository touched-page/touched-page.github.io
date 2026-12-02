import type { Diagnostic } from './protocol-validator';
import {
  BADGE_ALLOWED_KEYS,
  BADGE_HEX_RE,
  BADGE_ICON_KEYS,
  BADGE_ICON_SET,
  BADGE_LABEL_RE,
  type BadgeIconKey,
  type ValidatedRuleBadge,
} from './badge-preview';

export { BADGE_ICON_KEYS, type BadgeIconKey, type ValidatedRuleBadge };

const RULE_PROTOCOL = 'touched.page/site-rules/v1';
const MAX_PACK_BYTES = 512 * 1024;
const MAX_RULES_PER_PACK = 100;
const MAX_HOSTS_PER_RULE = 20;
const MAX_EXTRACTOR_STEPS = 12;
const MAX_REGEX_LENGTH = 200;
const ID_RE = /^[a-z0-9][a-z0-9._-]{0,99}$/i;
const NS_RE = /^[a-z0-9][a-z0-9_-]{0,59}$/i;
const VALID_CATEGORIES = new Set(['game', 'book', 'video', 'music', 'other']);
const VALID_EXTERNAL_ID_FROM = new Set(['path', 'query', 'selector', 'meta']);
const REMOTE_JS_RE = /(?:^|\s|["'`])(?:javascript:|data:text\/javascript|<script\b|\beval\s*\(|\bnew\s+Function\b)/i;

function quantifierAt(pattern: string, start: number) {
  const token = pattern[start];
  if (token === '+' || token === '*') return { length: 1, repeats: true, unbounded: true, variable: true, max: 0 };
  if (token === '?') return { length: 1, repeats: false, unbounded: false, variable: true, max: 1 };
  if (token !== '{') return undefined;
  const match = /^\{(\d+)(?:,(\d*))?\}/.exec(pattern.slice(start));
  if (!match) return undefined;
  const unbounded = match[2] === '';
  const max = Number(match[2] ?? match[1]);
  return { length: match[0].length, repeats: unbounded || max > 1, unbounded, variable: unbounded || max !== Number(match[1]), max };
}

function disjointLiteralPrefixes(branches: string[]): boolean {
  const prefixes: string[] = [];
  for (const branch of branches) {
    const prefix = /^[-A-Za-z0-9_/:]+/.exec(branch)?.[0];
    if (!prefix || prefixes.some(other => prefix.startsWith(other) || other.startsWith(prefix))) return false;
    prefixes.push(prefix);
  }
  return true;
}

export function validateSafeRegex(pattern: unknown): string | null {
  if (typeof pattern !== 'string' || !pattern || pattern.length > MAX_REGEX_LENGTH) return 'invalid regex length (1..200 chars)';
  const groups: Array<{ branchStart: number; branches: string[]; hasQuantifier: boolean; hasNestedAlternation: boolean }> = [];
  let inClass = false;
  let wildcardEnd = -1;
  let variableRepeats = 0;
  let backtrackingChoices = 0;
  for (let i = 0; i < pattern.length; i += 1) {
    const token = pattern[i];
    const current = groups[groups.length - 1];
    if (token === '\\') {
      if (!inClass && /^(?:[1-9]|k<)/.test(pattern.slice(i + 1))) return 'regex backreferences are disallowed';
      i += 1;
      continue;
    }
    if (inClass) { if (token === ']') inClass = false; continue; }
    if (token === '[') { inClass = true; continue; }
    if (token === '(') {
      const prefix = /^\(\?(?::|[=!]|<[=!]|<[^>]+>)/.exec(pattern.slice(i));
      groups.push({ branchStart: i + (prefix?.[0].length ?? 1), branches: [], hasQuantifier: false, hasNestedAlternation: false });
      if (prefix) i += prefix[0].length - 1;
      continue;
    }
    if (token === '|') {
      backtrackingChoices += 1;
      if (current) { current.branches.push(pattern.slice(current.branchStart, i)); current.branchStart = i + 1; }
      continue;
    }
    if (token === ')' && current) {
      groups.pop();
      const next = quantifierAt(pattern, i + 1);
      if (next?.repeats) {
        if (current.hasQuantifier) return 'nested regex quantifiers (ReDoS risk) are disallowed';
        if (current.hasNestedAlternation || (current.branches.length && !disjointLiteralPrefixes([...current.branches, pattern.slice(current.branchStart, i)]))) {
          return 'overlapping repeated regex alternatives are disallowed';
        }
      }
      const parent = groups[groups.length - 1];
      if (parent) {
        parent.hasQuantifier ||= current.hasQuantifier;
        parent.hasNestedAlternation ||= current.hasNestedAlternation || current.branches.length > 0;
      }
      continue;
    }
    if (token === '.') {
      const next = quantifierAt(pattern, i + 1);
      if (next?.unbounded) {
        if (wildcardEnd === i) return 'consecutive unbounded wildcards are disallowed';
        wildcardEnd = i + 1 + next.length;
        if (pattern[wildcardEnd] === '?') wildcardEnd += 1;
      }
    }
    const q = quantifierAt(pattern, i);
    if (q) {
      if (current) current.hasQuantifier = true;
      if (q.variable && q.repeats) variableRepeats += 1;
      if (q.variable && !q.repeats) backtrackingChoices += 1;
      if (q.max > 4096 || variableRepeats > 2 || backtrackingChoices > 12) return 'regex complexity exceeds safety limit';
      i += q.length - 1;
      if (pattern[i + 1] === '?') i += 1;
    }
  }
  if (backtrackingChoices > 12) return 'regex complexity exceeds safety limit';
  try {
    // eslint-disable-next-line no-new
    new RegExp(pattern);
  } catch (err) {
    return err instanceof Error ? `invalid regex syntax (${err.message})` : 'invalid regex syntax';
  }
  return null;
}

function isValidHost(host: unknown): boolean {
  if (typeof host !== 'string' || host === '*' || host === '<all_urls>') return false;
  const domain = host.startsWith('*.') ? host.slice(2) : host;
  if (!domain || domain.length > 253 || /\s/.test(domain)) return false;
  const labels = domain.split('.');
  return labels.length >= 2 && /^[a-z]{2,63}$/i.test(labels[labels.length - 1])
    && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

function isSafeJsonLdPath(path: unknown): boolean {
  return typeof path === 'string' && path.length > 0 && path.length <= 200 && !/[^A-Za-z0-9_@$.[\]-]/.test(path)
    && !path.split(/[.\[\]]/).some(seg => ['__proto__', 'constructor', 'prototype'].includes(seg));
}

export interface ValidatedRule {
  id: string;
  name: string;
  namespace: string;
  hosts: string[];
  pathPattern: string;
  category: string;
  subtype?: string;
  canonicalUrlTemplate?: string;
  badge?: ValidatedRuleBadge;
  externalId: { from: string; pattern?: string; group?: number; param?: string };
}

export interface RulePackValidationResult {
  valid: boolean;
  byteLength: number;
  diagnostics: Diagnostic[];
  packMeta: { id: string; name: string; description: string; version: string; author: string } | null;
  rules: ValidatedRule[];
}

export function validateRulePack(rawText: string, locale: 'en' | 'zh'): RulePackValidationResult {
  const isZh = locale === 'zh';
  const byteLength = new TextEncoder().encode(rawText).length;
  const diagnostics: Diagnostic[] = [];

  if (byteLength > MAX_PACK_BYTES) {
    diagnostics.push({ level: 'error', path: '$', message: isZh ? `规则包超出 512 KB 限制（当前 ${byteLength} 字节）` : `Pack exceeds 512 KB limit (${byteLength} bytes)` });
  }
  if (REMOTE_JS_RE.test(rawText)) {
    diagnostics.push({
      level: 'error',
      path: '$',
      message: isZh
        ? '检测到禁止的脚本或动态代码模式（<script> / javascript: / eval / new Function）'
        : 'Forbidden remote JavaScript or eval pattern detected (<script> / javascript: / eval / new Function)',
    });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Invalid JSON';
    diagnostics.push({ level: 'error', path: '$', message: isZh ? `JSON 解析失败：${reason}` : `JSON parse error: ${reason}` });
    return { valid: false, byteLength, diagnostics, packMeta: null, rules: [] };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    diagnostics.push({ level: 'error', path: '$', message: isZh ? '根节点必须是对象' : 'Root must be a JSON object' });
    return { valid: false, byteLength, diagnostics, packMeta: null, rules: [] };
  }

  const pack = parsed as Record<string, unknown>;
  if (pack.protocol !== RULE_PROTOCOL) diagnostics.push({ level: 'error', path: '$.protocol', message: isZh ? `protocol 必须等于 "${RULE_PROTOCOL}"` : `protocol must equal "${RULE_PROTOCOL}"` });
  if (typeof pack.id !== 'string' || !ID_RE.test(pack.id)) diagnostics.push({ level: 'error', path: '$.id', message: isZh ? '缺少合法的包标识 id' : 'Invalid or missing pack id' });
  if (typeof pack.name !== 'string' || !pack.name.trim()) diagnostics.push({ level: 'error', path: '$.name', message: isZh ? '缺少包名称 name' : 'pack.name is required' });
  if (typeof pack.version !== 'string' || !pack.version.trim()) diagnostics.push({ level: 'error', path: '$.version', message: isZh ? '缺少版本号 version' : 'pack.version is required' });

  const validRules: ValidatedRule[] = [];
  if (!Array.isArray(pack.rules) || pack.rules.length < 1 || pack.rules.length > MAX_RULES_PER_PACK) {
    diagnostics.push({ level: 'error', path: '$.rules', message: isZh ? `rules 必须包含 1..${MAX_RULES_PER_PACK} 条规则` : `rules must contain 1..${MAX_RULES_PER_PACK} entries` });
  } else {
    const seenIds = new Set<string>();
    pack.rules.forEach((rawRule, idx) => {
      const p = `$.rules[${idx}]`;
      if (!rawRule || typeof rawRule !== 'object' || Array.isArray(rawRule)) {
        diagnostics.push({ level: 'error', path: p, message: isZh ? '规则项必须是对象' : 'Rule entry must be an object' });
        return;
      }
      const r = rawRule as Record<string, unknown>;
      let ruleOk = true;
      if (typeof r.id !== 'string' || !ID_RE.test(r.id)) {
        diagnostics.push({ level: 'error', path: `${p}.id`, message: isZh ? '无效的 rule.id' : 'Invalid rule.id' });
        ruleOk = false;
      } else if (seenIds.has(r.id)) {
        diagnostics.push({ level: 'error', path: `${p}.id`, message: isZh ? `重复的 rule.id: ${r.id}` : `Duplicate rule.id: ${r.id}` });
        ruleOk = false;
      } else {
        seenIds.add(r.id);
      }

      if (typeof r.namespace !== 'string' || !NS_RE.test(r.namespace)) {
        diagnostics.push({ level: 'error', path: `${p}.namespace`, message: isZh ? '无效的 namespace' : 'Invalid namespace' });
        ruleOk = false;
      }
      if (!Array.isArray(r.hosts) || r.hosts.length < 1 || r.hosts.length > MAX_HOSTS_PER_RULE || !r.hosts.every(isValidHost)) {
        diagnostics.push({ level: 'error', path: `${p}.hosts`, message: isZh ? 'hosts 必须列出具体主机名（严禁 <all_urls> 或裸 * 通配符）' : 'hosts must list concrete hostnames (no <all_urls> or bare *)' });
        ruleOk = false;
      }
      const pathErr = validateSafeRegex(r.pathPattern);
      if (pathErr) {
        diagnostics.push({ level: 'error', path: `${p}.pathPattern`, message: pathErr });
        ruleOk = false;
      }
      if (typeof r.category !== 'string' || !VALID_CATEGORIES.has(r.category)) {
        diagnostics.push({ level: 'error', path: `${p}.category`, message: isZh ? 'category 必须为 game / book / video / music / other' : 'category must be game / book / video / music / other' });
        ruleOk = false;
      }
      if (r.canonicalUrlTemplate !== undefined && !/^https?:\/\//.test(String(r.canonicalUrlTemplate))) {
        diagnostics.push({ level: 'error', path: `${p}.canonicalUrlTemplate`, message: isZh ? 'canonicalUrlTemplate 必须以 http(s):// 开头' : 'canonicalUrlTemplate must start with http(s)://' });
      }
      let validatedBadge: ValidatedRuleBadge | undefined;
      if (r.badge !== undefined) {
        if (!r.badge || typeof r.badge !== 'object' || Array.isArray(r.badge)) {
          diagnostics.push({ level: 'error', path: `${p}.badge`, message: isZh ? 'badge 必须是声明式对象 { label, bg, fg, icon? }' : 'badge must be a declarative object { label, bg, fg, icon? }' });
          ruleOk = false;
        } else {
          const b = r.badge as Record<string, unknown>;
          let badgeOk = true;
          for (const key of Object.keys(b)) {
            if (!BADGE_ALLOWED_KEYS.has(key)) {
              diagnostics.push({ level: 'error', path: `${p}.badge.${key}`, message: isZh ? `不允许的 badge 字段 "${key}"（严禁注入自定义 SVG/HTML/URL）` : `Unknown badge field "${key}" (raw SVG/HTML/URL fields are forbidden)` });
              badgeOk = false;
            }
          }
          if (typeof b.label !== 'string' || !BADGE_LABEL_RE.test(b.label)) {
            diagnostics.push({ level: 'error', path: `${p}.badge.label`, message: isZh ? 'badge.label 必须为 1–3 位 ASCII 字符（A-Z, a-z, 0-9, ., +）' : 'badge.label must be 1-3 ASCII chars (A-Z, a-z, 0-9, ., +)' });
            badgeOk = false;
          }
          if (typeof b.bg !== 'string' || !BADGE_HEX_RE.test(b.bg)) {
            diagnostics.push({ level: 'error', path: `${p}.badge.bg`, message: isZh ? 'badge.bg 必须为 6 位十六进制颜色（如 #132E53）' : 'badge.bg must be a 6-digit hex color (e.g. #132E53)' });
            badgeOk = false;
          }
          if (typeof b.fg !== 'string' || !BADGE_HEX_RE.test(b.fg)) {
            diagnostics.push({ level: 'error', path: `${p}.badge.fg`, message: isZh ? 'badge.fg 必须为 6 位十六进制颜色（如 #FFFFFF）' : 'badge.fg must be a 6-digit hex color (e.g. #FFFFFF)' });
            badgeOk = false;
          }
          if (b.icon !== undefined && (typeof b.icon !== 'string' || !BADGE_ICON_SET.has(b.icon))) {
            diagnostics.push({ level: 'error', path: `${p}.badge.icon`, message: isZh ? `badge.icon 必须来自 17 个白名单内置图标键（如 steam / bangumi / book / globe）` : `badge.icon must be one of the 17 allowlisted icon keys (e.g. steam, bangumi, book, globe)` });
            badgeOk = false;
          }
          if (badgeOk) {
            validatedBadge = {
              label: b.label as string,
              bg: b.bg as string,
              fg: b.fg as string,
              ...(typeof b.icon === 'string' ? { icon: b.icon as BadgeIconKey } : {}),
            };
          } else {
            ruleOk = false;
          }
        }
      }
      const ext = r.externalId && typeof r.externalId === 'object' ? (r.externalId as Record<string, unknown>) : null;
      if (!ext || typeof ext.from !== 'string' || !VALID_EXTERNAL_ID_FROM.has(ext.from)) {
        diagnostics.push({ level: 'error', path: `${p}.externalId.from`, message: isZh ? 'externalId.from 必须为 path / query / selector / meta' : 'externalId.from must be path / query / selector / meta' });
        ruleOk = false;
      } else if (ext.pattern !== undefined) {
        const extErr = validateSafeRegex(ext.pattern);
        if (extErr) {
          diagnostics.push({ level: 'error', path: `${p}.externalId.pattern`, message: extErr });
          ruleOk = false;
        }
      }
      const extract = r.extract && typeof r.extract === 'object' ? (r.extract as Record<string, unknown>) : null;
      if (!extract || !Array.isArray(extract.title) || extract.title.length < 1) {
        diagnostics.push({ level: 'error', path: `${p}.extract.title`, message: isZh ? 'extract.title 不能为空数组' : 'extract.title must be a non-empty array' });
      } else {
        for (const field of ['title', 'originalTitle', 'localizedTitles', 'cover', 'creator', 'releaseYear', 'subtype']) {
          const steps = extract[field];
          if (steps === undefined) continue;
          if (!Array.isArray(steps) || steps.length > MAX_EXTRACTOR_STEPS) {
            diagnostics.push({ level: 'error', path: `${p}.extract.${field}`, message: isZh ? `提取步骤不能超过 ${MAX_EXTRACTOR_STEPS} 项` : `At most ${MAX_EXTRACTOR_STEPS} extractor steps allowed` });
            continue;
          }
          steps.forEach((stepRaw, sIdx) => {
            const st = stepRaw && typeof stepRaw === 'object' ? (stepRaw as Record<string, unknown>) : null;
            if (!st || (!st.selector && !st.jsonLdPath)) diagnostics.push({ level: 'error', path: `${p}.extract.${field}[${sIdx}]`, message: isZh ? '每步必须提供 selector 或 jsonLdPath' : 'Each step requires selector or jsonLdPath' });
            if (st?.jsonLdPath !== undefined && !isSafeJsonLdPath(st.jsonLdPath)) diagnostics.push({ level: 'error', path: `${p}.extract.${field}[${sIdx}].jsonLdPath`, message: isZh ? '不安全的 jsonLdPath（禁止原型键）' : 'Unsafe jsonLdPath (prototype keys forbidden)' });
            if (st?.regex !== undefined) {
              const stepErr = validateSafeRegex(st.regex);
              if (stepErr) diagnostics.push({ level: 'error', path: `${p}.extract.${field}[${sIdx}].regex`, message: stepErr });
            }
          });
        }
      }

      if (ruleOk && ext) {
        validRules.push({
          id: String(r.id),
          name: typeof r.name === 'string' && r.name.trim() ? r.name.trim() : String(r.id),
          namespace: String(r.namespace),
          hosts: r.hosts as string[],
          pathPattern: String(r.pathPattern),
          category: String(r.category),
          subtype: typeof r.subtype === 'string' ? r.subtype : undefined,
          canonicalUrlTemplate: typeof r.canonicalUrlTemplate === 'string' ? r.canonicalUrlTemplate : undefined,
          badge: validatedBadge,
          externalId: {
            from: String(ext.from),
            pattern: typeof ext.pattern === 'string' ? ext.pattern : undefined,
            group: typeof ext.group === 'number' ? ext.group : undefined,
            param: typeof ext.param === 'string' ? ext.param : undefined,
          },
        });
      }
    });
  }

  return {
    valid: diagnostics.every(d => d.level !== 'error'),
    byteLength,
    diagnostics,
    packMeta: {
      id: typeof pack.id === 'string' ? pack.id : 'my-community-pack',
      name: typeof pack.name === 'string' ? pack.name : 'My Site Rules',
      description: typeof pack.description === 'string' ? pack.description : 'Declarative capture rules for touched.page.',
      version: typeof pack.version === 'string' ? pack.version : '1.0.0',
      author: typeof pack.author === 'string' ? pack.author : 'your-github-handle',
    },
    rules: validRules,
  };
}

export interface UrlMatchResult {
  matched: boolean;
  ruleId?: string;
  ruleName?: string;
  sourceKey?: string;
  externalId?: string;
  category?: string;
  canonicalUrl?: string;
  badge?: ValidatedRuleBadge;
  reason?: string;
}

function hostMatches(hostname: string, pattern: string): boolean {
  const h = hostname.toLowerCase();
  const p = pattern.toLowerCase();
  return p.startsWith('*.') ? h.endsWith(p.slice(1)) && h.length > p.length - 1 : h === p;
}

export function testUrlAgainstRules(sampleUrl: string, rules: ValidatedRule[], locale: 'en' | 'zh'): UrlMatchResult {
  const isZh = locale === 'zh';
  let parsed: URL;
  try {
    parsed = new URL(sampleUrl.trim());
  } catch (err) {
    return {
      matched: false,
      reason: err instanceof Error
        ? (isZh ? '请输入完整的 https:// 作品页 URL' : 'Enter a full https:// work page URL')
        : 'Invalid URL',
    };
  }
  for (const rule of rules) {
    if (!rule.hosts.some(h => hostMatches(parsed.hostname, h))) continue;
    const pathMatch = new RegExp(rule.pathPattern).exec(parsed.pathname);
    if (!pathMatch) continue;

    let externalId = '';
    if (rule.externalId.from === 'path') {
      const m = rule.externalId.pattern ? new RegExp(rule.externalId.pattern).exec(parsed.pathname) : pathMatch;
      externalId = m?.[rule.externalId.group ?? 1] || '';
    } else if (rule.externalId.from === 'query' && rule.externalId.param) {
      externalId = parsed.searchParams.get(rule.externalId.param) || '';
    } else {
      externalId = '(extracted from DOM/meta on live page)';
    }

    const mappedCategory = rule.category === 'video' ? 'screen' : rule.category === 'music' ? 'audio' : rule.category;
    const canonicalUrl = rule.canonicalUrlTemplate
      ? rule.canonicalUrlTemplate
          .replace('{id}', externalId)
          .replace('{host}', parsed.hostname)
          .replace('$1', pathMatch[1] || externalId)
      : parsed.origin + parsed.pathname;

    return {
      matched: true,
      ruleId: rule.id,
      ruleName: rule.name,
      externalId: externalId || '(missing)',
      sourceKey: externalId && !externalId.startsWith('(') ? `${rule.namespace}:${externalId}` : `${rule.namespace}:<dom-id>`,
      category: rule.subtype ? `${mappedCategory} · ${rule.subtype}` : mappedCategory,
      canonicalUrl,
      badge: rule.badge,
    };
  }
  return {
    matched: false,
    reason: isZh
      ? `没有已通过校验的规则匹配主机 ${parsed.hostname} 与路径 ${parsed.pathname}`
      : `No validated rule matched host ${parsed.hostname} and path ${parsed.pathname}`,
  };
}
