/**
 * The six ご利用案内 / 会社情報 pages that share the Info layout
 * (Claude Design: "Info Header" + "Info Nav"). Order = navigation order.
 */

export type InfoKey = 'bookingFlow' | 'faqList' | 'termsDoc' | 'privacyDoc' | 'guideRecruit' | 'contactUs';

export const INFO_GROUPS = ['使用說明', '公司資訊'] as const;
export type InfoGroup = (typeof INFO_GROUPS)[number];

export interface InfoEntry {
    key: InfoKey;
    path: string;
    group: InfoGroup;
    /** English eyebrow above the title. */
    en: string;
    title: string;
    lead: string;
}

export const INFO_PAGES: InfoEntry[] = [
    { key: 'bookingFlow', path: '/booking-flow', group: '使用說明', en: 'BOOKING FLOW', title: '預約流程', lead: '從諮詢到出發，由專人全程協助您。' },
    { key: 'faqList', path: '/faq', group: '使用說明', en: 'FAQ', title: '常見問題', lead: '為您整理旅客最常詢問的問題。' },
    { key: 'termsDoc', path: '/terms-of-service', group: '使用說明', en: 'TERMS OF SERVICE', title: '使用條款', lead: '使用 Milkyway Mongolia 服務時適用的條款。' },
    { key: 'privacyDoc', path: '/privacy-policy', group: '使用說明', en: 'PRIVACY POLICY', title: '隱私權政策', lead: '說明我們如何處理您的個人資料。' },
    { key: 'guideRecruit', path: '/guide-apply', group: '公司資訊', en: 'RECRUIT', title: '招募導遊', lead: '可申請登錄成為蒙古旅遊的認證導遊。' },
    { key: 'contactUs', path: '/contact', group: '公司資訊', en: 'CONTACT', title: '聯絡我們', lead: '歡迎隨時諮詢旅遊相關問題，專人將於24小時內回覆您。' },
];

export const infoEntry = (key: InfoKey): InfoEntry => INFO_PAGES.find((p) => p.key === key) ?? INFO_PAGES[0];

/** The entry whose route matches the current location; falls back to the page's own key. */
export const activeInfoKey = (pathname: string, fallback: InfoKey): InfoKey => {
    const path = pathname.replace(/\/+$/, '') || '/';
    return INFO_PAGES.find((p) => p.path === path)?.key ?? fallback;
};
