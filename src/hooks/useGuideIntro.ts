import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

export interface GuideIntro {
    title: string;
    body: string;
    chips: string[];
}

export const DEFAULT_GUIDE_INTRO: GuideIntro = {
    title: '專屬導遊陪同',
    body: '所有導遊皆取得日本語能力試驗N1。深諳蒙古的自然與文化，站在旅客的角度細心為您介紹。',
    chips: ['已取得 N1', '10年以上經驗', '當地導遊'],
};

/**
 * Fetches the site-wide guide intro card content (settings key: `guide_intro`).
 *
 * Admin can edit this once via the settings page and the new copy appears on
 * every product detail (both mobile and PC). Falls back to a sensible default
 * if the setting is missing or unreadable.
 */
export function useGuideIntro(): GuideIntro {
    const { data } = useQuery<GuideIntro>({
        queryKey: ['settings', 'guide_intro'],
        queryFn: async () => {
            try {
                const res = await api.settings.get('guide_intro');
                // settings.get returns { key, value } where value is JSON string or object.
                const raw = res?.value ?? res;
                let parsed: Partial<GuideIntro> = {};
                if (typeof raw === 'string') {
                    try { parsed = JSON.parse(raw); } catch { /* keep default */ }
                } else if (raw && typeof raw === 'object') {
                    parsed = raw as Partial<GuideIntro>;
                }
                return {
                    title: parsed.title || DEFAULT_GUIDE_INTRO.title,
                    body: parsed.body || DEFAULT_GUIDE_INTRO.body,
                    chips: Array.isArray(parsed.chips) && parsed.chips.length > 0
                        ? parsed.chips
                        : DEFAULT_GUIDE_INTRO.chips,
                };
            } catch {
                return DEFAULT_GUIDE_INTRO;
            }
        },
        staleTime: 1000 * 60 * 30, // 30 min cache — guide intro rarely changes
    });
    return data ?? DEFAULT_GUIDE_INTRO;
}
