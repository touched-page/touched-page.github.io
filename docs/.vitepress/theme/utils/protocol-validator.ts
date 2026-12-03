export interface Diagnostic {
  level: 'error' | 'warning';
  path: string;
  message: string;
}

export interface PreviewCard {
  kind: 'review' | 'post';
  id: string;
  title: string;
  subtitle: string;
  tierLabel?: string;
  rating?: number | null;
  statusText?: string;
  note?: string;
  isNsfw: boolean;
  sourceKeys: string[];
  updatedAt: string;
}

export interface ProtocolValidationResult {
  valid: boolean;
  diagnostics: Diagnostic[];
  profile: { handle: string; displayName: string; bio: string } | null;
  cards: PreviewCard[];
  counts: { reviews: number; posts: number; nsfw: number };
}

const ADULT_NS = new Set(['erogamescape', 'fanza', 'getchu', 'dlsite']);
const NS_RE = /^[a-z0-9][a-z0-9_-]{0,59}$/i;
const FORBIDDEN_PRIVACY_KEYS = new Set([
  'email', 'notificationemail', 'password', 'passwordhash',
  'oauth', 'oauthaccounts', 'token', 'accesstoken', 'refreshtoken',
  'apikey', 'apikeys', 'mutes',
]);

function isSafeHttpUrl(raw: unknown): boolean {
  if (typeof raw !== 'string' || !raw.trim()) return false;
  try {
    const u = new URL(raw);
    return (u.protocol === 'https:' || u.protocol === 'http:') && !u.username && !u.password;
  } catch (err) {
    return Boolean(err && false);
  }
}

function scanPrivacyLeaks(node: unknown, path: string, out: Diagnostic[], isZh: boolean): void {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    node.forEach((item, idx) => scanPrivacyLeaks(item, `${path}[${idx}]`, out, isZh));
    return;
  }
  for (const [key, val] of Object.entries(node as Record<string, unknown>)) {
    const childPath = path ? `${path}.${key}` : key;
    const lower = key.toLowerCase();
    if (FORBIDDEN_PRIVACY_KEYS.has(lower)) {
      out.push({
        level: 'error',
        path: childPath,
        message: isZh
          ? `检测到敏感私密字段「${key}」：公开 touched.json 严禁输出邮箱、凭据或静音数据`
          : `Private field "${key}" leaked: public touched.json must never expose emails, tokens, or mutes`,
      });
    }
    if (lower === 'visibility' && val === 'private') {
      out.push({
        level: 'error',
        path: childPath,
        message: isZh ? '禁止输出 visibility="private" 的私密条目' : 'Private items (visibility: "private") must not appear in public touched.json',
      });
    }
    if (lower === 'systemlist' && val === 'archive') {
      out.push({
        level: 'error',
        path: childPath,
        message: isZh ? '禁止输出 systemList="archive" 的归档条目' : 'Archived items (systemList: "archive") must stay strictly private',
      });
    }
    scanPrivacyLeaks(val, childPath, out, isZh);
  }
}

export function validateTouchedProtocol(rawText: string, locale: 'en' | 'zh'): ProtocolValidationResult {
  const isZh = locale === 'zh';
  const diagnostics: Diagnostic[] = [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Invalid JSON';
    return {
      valid: false,
      diagnostics: [{ level: 'error', path: '$', message: isZh ? `JSON 解析失败：${reason}` : `JSON parse error: ${reason}` }],
      profile: null,
      cards: [],
      counts: { reviews: 0, posts: 0, nsfw: 0 },
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      valid: false,
      diagnostics: [{ level: 'error', path: '$', message: isZh ? '根节点必须是 JSON 对象' : 'Root value must be a JSON object' }],
      profile: null,
      cards: [],
      counts: { reviews: 0, posts: 0, nsfw: 0 },
    };
  }

  const root = parsed as Record<string, unknown>;
  scanPrivacyLeaks(root, '$', diagnostics, isZh);

  if (root.protocol !== 'touched.page/v1') {
    diagnostics.push({
      level: 'error',
      path: '$.protocol',
      message: isZh
        ? `protocol 必须等于 "touched.page/v1"（当前值：${JSON.stringify(root.protocol)}）`
        : `protocol must equal "touched.page/v1" (received ${JSON.stringify(root.protocol)})`,
    });
  }

  if (root.generatedAt !== undefined && (typeof root.generatedAt !== 'string' || Number.isNaN(Date.parse(root.generatedAt)))) {
    diagnostics.push({
      level: 'warning',
      path: '$.generatedAt',
      message: isZh ? '建议提供合法的 ISO-8601 时间戳' : 'Provide a valid ISO-8601 timestamp for generatedAt',
    });
  }

  const rawProfile = root.profile && typeof root.profile === 'object' && !Array.isArray(root.profile)
    ? (root.profile as Record<string, unknown>)
    : null;
  let profile: { handle: string; displayName: string; bio: string } | null = null;
  if (!rawProfile) {
    diagnostics.push({ level: 'error', path: '$.profile', message: isZh ? '缺少必填的 profile 对象' : 'Missing required profile object' });
  } else {
    const handle = typeof rawProfile.handle === 'string' ? rawProfile.handle.trim() : '';
    if (!handle || !/^[a-z0-9][a-z0-9_-]{0,63}$/i.test(handle)) {
      diagnostics.push({
        level: 'error',
        path: '$.profile.handle',
        message: isZh ? 'profile.handle 必须是非空字母数字标识' : 'profile.handle must be a non-empty alphanumeric handle',
      });
    }
    const displayName = typeof rawProfile.displayName === 'string' && rawProfile.displayName.trim()
      ? rawProfile.displayName.trim()
      : handle || 'reader';
    const bio = typeof rawProfile.bio === 'string' ? rawProfile.bio.trim() : '';
    profile = { handle: handle || 'reader', displayName, bio };
    for (const urlField of ['spaceUrl', 'rssUrl', 'touchedJsonUrl', 'blogUrl'] as const) {
      if (rawProfile[urlField] !== undefined && rawProfile[urlField] !== '' && !isSafeHttpUrl(rawProfile[urlField])) {
        diagnostics.push({
          level: 'error',
          path: `$.profile.${urlField}`,
          message: isZh ? `${urlField} 必须是安全的 http(s):// 地址` : `${urlField} must be a clean http(s):// URL`,
        });
      }
    }
  }

  const cards: PreviewCard[] = [];
  let reviewCount = 0;
  let postCount = 0;
  let nsfwCount = 0;

  if (!Array.isArray(root.reviews)) {
    diagnostics.push({ level: 'error', path: '$.reviews', message: isZh ? 'reviews 必须是数组（无评价时可传 []）' : 'reviews must be an array (use [] if empty)' });
  } else {
    root.reviews.forEach((raw, idx) => {
      const p = `$.reviews[${idx}]`;
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        diagnostics.push({ level: 'error', path: p, message: isZh ? '评价条目必须是对象' : 'Review item must be an object' });
        return;
      }
      const item = raw as Record<string, unknown>;
      const rating = item.rating;
      const validRating = rating === null || rating === undefined || (typeof rating === 'number' && Number.isInteger(rating) && rating >= 1 && rating <= 5);
      if (!validRating) {
        diagnostics.push({ level: 'error', path: `${p}.rating`, message: isZh ? 'rating 必须是 1..5 整数或 null' : 'rating must be an integer 1..5 or null' });
      }
      const note = typeof item.note === 'string' ? item.note.trim() : '';
      if (rating === null || rating === undefined) {
        diagnostics.push({ level: 'warning', path: p, message: isZh ? '公开评价必须包含 1..5 档位评分；未打分条目会被节点公开输出忽略' : 'Public reviews strictly require a 1..5 rating; unrated items are omitted from official feeds' });
      }
      if (item.contentWarning !== undefined && item.contentWarning !== 'nsfw') {
        diagnostics.push({ level: 'error', path: `${p}.contentWarning`, message: isZh ? 'NIP-36 contentWarning 仅支持 "nsfw"（安全条目请省略）' : 'contentWarning only accepts "nsfw" (omit on safe items)' });
      }
      const work = item.work && typeof item.work === 'object' && !Array.isArray(item.work)
        ? (item.work as Record<string, unknown>)
        : null;
      if (!work || typeof work.title !== 'string' || !work.title.trim()) {
        diagnostics.push({ level: 'error', path: `${p}.work.title`, message: isZh ? '缺少作品标题 work.title' : 'Missing required work.title' });
        return;
      }
      const sourceKeys: string[] = [];
      let hasAdultSource = false;
      if (Array.isArray(work.sources)) {
        work.sources.forEach((srcRaw, sIdx) => {
          const sp = `${p}.work.sources[${sIdx}]`;
          const s = srcRaw && typeof srcRaw === 'object' ? (srcRaw as Record<string, unknown>) : null;
          if (!s || typeof s.namespace !== 'string' || !NS_RE.test(s.namespace)) {
            diagnostics.push({ level: 'error', path: `${sp}.namespace`, message: isZh ? '无效的来源 namespace' : 'Invalid source namespace' });
            return;
          }
          if (typeof s.externalId !== 'string' || !s.externalId.trim()) {
            diagnostics.push({ level: 'error', path: `${sp}.externalId`, message: isZh ? '缺少来源 externalId' : 'Missing source externalId' });
            return;
          }
          if (s.canonicalUrl !== undefined && !isSafeHttpUrl(s.canonicalUrl)) {
            diagnostics.push({ level: 'error', path: `${sp}.canonicalUrl`, message: isZh ? 'canonicalUrl 必须是 http(s):// 链接' : 'canonicalUrl must be an http(s):// URL' });
          }
          if (ADULT_NS.has(s.namespace.toLowerCase())) hasAdultSource = true;
          sourceKeys.push(`${s.namespace}:${s.externalId}`);
        });
      }
      const isNsfw = item.contentWarning === 'nsfw' || hasAdultSource;
      if (hasAdultSource && item.contentWarning !== 'nsfw') {
        diagnostics.push({ level: 'warning', path: `${p}.contentWarning`, message: isZh ? '检测到成人站点来源，建议显式补充 "contentWarning": "nsfw"' : 'Adult source namespace detected; emit "contentWarning": "nsfw" explicitly' });
      }
      reviewCount += 1;
      if (isNsfw) nsfwCount += 1;
      cards.push({
        kind: 'review',
        id: String(item.id || `rev-${idx}`),
        title: work.title.trim(),
        subtitle: [work.category, work.creator, work.releaseYear].filter(Boolean).join(' · '),
        tierLabel: typeof item.tierLabel === 'string' && item.tierLabel.trim()
          ? item.tierLabel.trim()
          : (typeof rating === 'number' && rating >= 1 && rating <= 5 ? String(rating) : undefined),
        rating: typeof rating === 'number' ? rating : null,
        statusText: typeof item.statusText === 'string' ? item.statusText.trim() : '',
        note,
        isNsfw,
        sourceKeys,
        updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt.slice(0, 10) : '',
      });
    });
  }

  if (root.posts !== undefined && !Array.isArray(root.posts)) {
    diagnostics.push({ level: 'error', path: '$.posts', message: isZh ? 'posts 必须是数组' : 'posts must be an array' });
  } else if (Array.isArray(root.posts)) {
    root.posts.forEach((raw, idx) => {
      const p = `$.posts[${idx}]`;
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        diagnostics.push({ level: 'error', path: p, message: isZh ? '随笔条目必须是对象' : 'Post item must be an object' });
        return;
      }
      const post = raw as Record<string, unknown>;
      if (typeof post.title !== 'string' || !post.title.trim()) {
        diagnostics.push({ level: 'error', path: `${p}.title`, message: isZh ? '随笔必须包含标题 post.title' : 'Post must include a non-empty title' });
        return;
      }
      if (post.url !== undefined && !isSafeHttpUrl(post.url)) {
        diagnostics.push({ level: 'error', path: `${p}.url`, message: isZh ? 'post.url 必须是安全的 http(s):// 地址' : 'post.url must be an http(s):// URL' });
      }
      if (post.contentWarning !== undefined && post.contentWarning !== 'nsfw') {
        diagnostics.push({ level: 'error', path: `${p}.contentWarning`, message: isZh ? 'contentWarning 仅接受 "nsfw"' : 'contentWarning only accepts "nsfw"' });
      }
      const isNsfw = post.contentWarning === 'nsfw';
      postCount += 1;
      if (isNsfw) nsfwCount += 1;
      cards.push({
        kind: 'post',
        id: String(post.id || post.slug || `post-${idx}`),
        title: post.title.trim(),
        subtitle: typeof post.slug === 'string' ? `/${post.slug}` : '',
        note: typeof post.summary === 'string' ? post.summary.trim() : '',
        isNsfw,
        sourceKeys: Array.isArray(post.workSources)
          ? post.workSources
              .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
              .map(s => `${String(s.namespace || '')}:${String(s.externalId || '')}`)
              .filter(k => !k.startsWith(':') && !k.endsWith(':'))
          : [],
        updatedAt: typeof post.publishedAt === 'string' ? post.publishedAt.slice(0, 10) : '',
      });
    });
  }

  return {
    valid: diagnostics.every(d => d.level !== 'error'),
    diagnostics,
    profile,
    cards,
    counts: { reviews: reviewCount, posts: postCount, nsfw: nsfwCount },
  };
}
