export const BADGE_ICON_KEYS = [
  'steam',
  'bangumi',
  'douban',
  'bilibili',
  'vndb',
  'tmdb',
  'qidian',
  'weread',
  'dlsite',
  'fanza',
  'spotify',
  'netease',
  'game',
  'film',
  'book',
  'music',
  'globe',
] as const;

export type BadgeIconKey = (typeof BADGE_ICON_KEYS)[number];
export const BADGE_ICON_SET = new Set<string>(BADGE_ICON_KEYS);
export const BADGE_LABEL_RE = /^[A-Za-z0-9.+]{1,3}$/;
export const BADGE_HEX_RE = /^#[0-9A-Fa-f]{6}$/;
export const BADGE_ALLOWED_KEYS = new Set(['label', 'bg', 'fg', 'icon']);

export interface ValidatedRuleBadge {
  label: string;
  bg: string;
  fg: string;
  icon?: BadgeIconKey;
}

export const DEFAULT_PREVIEW_BADGE: ValidatedRuleBadge = {
  label: 'WEB',
  bg: '#334155',
  fg: '#FFFFFF',
  icon: 'globe',
};

export interface BadgeGlyphSpec {
  viewBox: string;
  paths: Array<{ tag: 'path' | 'rect' | 'circle'; attrs: Record<string, string> }>;
}

const GLYPH_DEFS: Partial<Record<BadgeIconKey, { viewBox: string; mode: 'iconic' }>> = {
  steam: { viewBox: '0 0 24 24', mode: 'iconic' },
  douban: { viewBox: '0 0 32 32', mode: 'iconic' },
  bangumi: { viewBox: '0 0 32 32', mode: 'iconic' },
  vndb: { viewBox: '0 0 32 32', mode: 'iconic' },
  bilibili: { viewBox: '0 0 32 32', mode: 'iconic' },
  spotify: { viewBox: '0 0 32 32', mode: 'iconic' },
  netease: { viewBox: '0 0 32 32', mode: 'iconic' },
  globe: { viewBox: '0 0 32 32', mode: 'iconic' },
};

export function hasIconicGlyph(badge: ValidatedRuleBadge): boolean {
  if (!badge.icon) return false;
  if (badge.icon === 'globe') return badge.label === 'WEB';
  return Boolean(GLYPH_DEFS[badge.icon]);
}

export function badgeMonogramFontSize(label: string): string {
  return label.length >= 3 ? '9.5' : label.length === 2 ? '11.5' : '13';
}
