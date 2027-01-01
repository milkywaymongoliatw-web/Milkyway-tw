/**
 * Optional answers on the review form (Claude Design: ReviewWrite).
 * Shared by the form and the reviews API, which stores only values from these lists.
 */
export const REVIEW_COMPANIONS = ['家庭旅遊', '孝親旅遊', '親子旅遊', '情侶旅遊', '好友旅行', '一個人旅行'] as const;

export const REVIEW_HIGHLIGHTS = [
    { key: 'food', label: '當地料理美味', short: '料理\n美味' },
    { key: 'price', label: '價格實惠', short: '價格\n實惠' },
    { key: 'plan', label: '行程充實', short: '行程\n充實' },
    { key: 'lodging', label: '房間乾淨', short: '房間\n乾淨' },
    { key: 'guide', label: '導遊親切又細心', short: '導遊\n親切' },
    { key: 'view', label: '景色優美', short: '景色\n優美' },
] as const;

export type ReviewHighlightKey = (typeof REVIEW_HIGHLIGHTS)[number] extends { key: infer K } ? K : never;

/** Longest reviewer-written title. */
export const REVIEW_TITLE_MAX = 40;

/** Keeps only a known companion label. */
export function cleanCompanion(value: unknown): string {
    return typeof value === 'string' && (REVIEW_COMPANIONS as readonly string[]).includes(value) ? value : '';
}

/** Keeps known highlight keys, in list order, without repeats. */
export function cleanHighlights(value: unknown): ReviewHighlightKey[] {
    const picked = Array.isArray(value) ? value : [];
    return REVIEW_HIGHLIGHTS.map((h) => h.key).filter((k) => picked.includes(k));
}
