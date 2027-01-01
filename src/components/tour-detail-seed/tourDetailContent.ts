import type { TourNotices } from '../../types/product';

/*
 * 注意事項 copy of the tour detail (Claude Design 「홈·공통」 TourDetail / TourDetailMobile).
 * The default text: a tour can carry its own (product.notices, edited in the admin product form).
 */

export const NOTICE_DEPOSIT =
    '預約後如取消，訂金恕不退還。訂金將用於預付飯店、蒙古包等住宿設施費用，因此不論何時取消均無法退款，敬請事先了解。';
export const NOTICE_DEPOSIT_STRONG = '不論何時取消，訂金均不退還';

/** ツアーのご案内 */
export const NOTICE_GUIDE = [
    '本網站刊載的行程不包含海外旅遊保險，建議您務必自行投保。',
    '在蒙古，移動與觀光所需時間可能因天候（下雨等）、路況（路面損壞等）及旅客的遊覽方式而有很大差異。所標示的時間僅供參考。',
    '因未遵從導遊引導或安全指示而發生的事故，本公司可能無法處理或賠償。',
    '每日抵達營地後及晚餐後為自由時間。自由時間內發生的事故可能無法處理，請務必注意自身安全。',
    '晚餐後為導遊的下班時間，也是各自的私人時間。此外，在營地內請遵守禮儀，避免過度飲酒或喧嘩而影響其他旅客。',
    '免費提供的物品，在7～8月旺季可能有部分無法供應。屆時恕不另行補償或退款，敬請事先了解。',
    '萬一發生無法預期的車輛故障，本公司將盡速安排替代車輛。但由於蒙古移動距離非常長，等候替代車輛抵達可能需要一些時間。',
    '體驗騎馬或騎駱駝時，請避免驚嚇動物的舉動。體驗過程中請務必握緊把手或韁繩，並遵從當地工作人員的指示。',
    '參加體驗活動前，請充分了解可能發生的事故與注意事項，並簽署同意書後再參加。',
    '請先投保海外旅遊保險再參加行程。建議加購可涵蓋騎馬、騎駱駝等體驗活動事故的附加條款。',
];

export const STAY_LEAD_STRONG = 'Milkyway Mongolia的超值方案入住一般蒙古包，全包套裝則入住豪華蒙古包。';
export const STAY_LEAD =
    '不過，蒙古各地區的住宿設備有所差異，有些地區沒有豪華蒙古包。遇此情況，將安排入住一般蒙古包。';

export type StayKey = 'stdGer' | 'premGer' | 'hotel3' | 'hotel4';

export interface StayType {
    key: StayKey;
    name: string;
    plan: string;
    /** 電源 / シャワー / トイレ / 暖房 */
    facts: [string, string][];
}

export const STAY_TYPES: StayType[] = [
    { key: 'stdGer', name: '一般蒙古包', plan: '超值方案', facts: [['電源', '可使用'], ['淋浴', '有熱水 / 戶外共用'], ['洗手間', '坐式馬桶 / 戶外共用'], ['暖氣', '以柴爐取暖']] },
    { key: 'premGer', name: '豪華蒙古包', plan: '全包套裝', facts: [['電源', '可使用'], ['淋浴', '有熱水 / 戶外共用'], ['洗手間', '坐式馬桶 / 戶外共用'], ['暖氣', '設備齊全']] },
    { key: 'hotel3', name: '二～三星級飯店', plan: '超值方案', facts: [['電源', '可使用'], ['淋浴', '可於飯店客房內使用'], ['洗手間', '飯店客房內設備齊全'], ['暖氣', '設備齊全']] },
    { key: 'hotel4', name: '四星級飯店', plan: '全包套裝', facts: [['電源', '可使用'], ['淋浴', '可於飯店客房內使用'], ['洗手間', '飯店客房內設備齊全'], ['暖氣', '設備齊全']] },
];

export const ANIMAL_NOTES = [
    '騎駱駝、騎馬體驗時，請特別小心墜落事故。為確保安全，請務必遵從導遊指示，避免突然的動作或危險行為。',
    '騎乘動物前及體驗開始前，請務必確認裝備狀態。特別是拍照時，請留意避免突然的動作，以免驚嚇動物。',
];

export const NOTICE_CLOSING = '全體工作人員將用心服務，讓您享有安全又愉快的行程';

// ───────────────────────── editable notices ─────────────────────────

/** The 注意事項 shown when a tour has none of its own (the admin can load these as a starting point). */
export const DEFAULT_NOTICES: TourNotices = {
    sections: [
        { title: '訂金取消規定', body: NOTICE_DEPOSIT, highlight: NOTICE_DEPOSIT_STRONG },
        { title: '行程說明', body: NOTICE_GUIDE.join('\n') },
        { title: '蒙古包營地住宿說明', body: `**${STAY_LEAD_STRONG}** ${STAY_LEAD}`, stayTable: true },
        { title: '動物體驗說明', body: ANIMAL_NOTES.join('\n') },
    ],
    closing: NOTICE_CLOSING,
};

/** Drops empty sections and trims text; null when nothing is left (the tour then shows the defaults). */
export function cleanNotices(n: TourNotices | null | undefined): TourNotices | null {
    const sections = (n?.sections ?? [])
        .map((s) => ({
            title: (s.title || '').trim(),
            body: (s.body || '').split('\n').map((l) => l.trim()).filter(Boolean).join('\n'),
            ...(s.highlight?.trim() ? { highlight: s.highlight.trim() } : {}),
            ...(s.stayTable ? { stayTable: true } : {}),
        }))
        .filter((s) => s.title || s.body || s.highlight);
    if (sections.length === 0) return null;
    const closing = (n?.closing || '').trim();
    return { sections, ...(closing ? { closing } : {}) };
}

/** The tour's own 注意事項, or the common ones (admin-edited, commonContent.ts), or the built-in defaults. */
export const resolveNotices = (n: TourNotices | null | undefined, common?: TourNotices | null): TourNotices => cleanNotices(n) ?? common ?? DEFAULT_NOTICES;

/** A long bullet list shows this many lines before 「すべて見る」. */
export const NOTICE_LINES_SHOWN = 4;
