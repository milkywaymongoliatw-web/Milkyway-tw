/**
 * 견적서·확정일정표 공통 문구 (디자인 시안 「Japan version」 그대로) — 모든 고객 문서에 같은 내용.
 * 회사 소개·숙소·차량·식사 안내·안전 수칙·인허가처럼 고객마다 바뀌지 않는 부분.
 */

export const C = {
    ink: '#123B3A',
    mint: '#00A88B',
    mintDeep: '#007F75',
    mintBright: '#06C4A0',
    mintSoft: '#6CE3CC',
    mintPale: '#8CE9D8',
    mintBg: '#E8FAF5',
    mintLine: '#BFF1E7',
    paper: '#F7FAF9',
    gray: '#F0F5F4',
    line: '#DDEBE7',
    sub: '#5F7674',
    body: '#3F5856',
    mute: '#8A9E9B',
    faint: '#B6C7C3',
    red: '#E5484D',
    grad: 'linear-gradient(160deg,#007F75 0%,#06C4A0 100%)',
    gradText: 'linear-gradient(165deg,#007F75 0%,#06C4A0 60%,#6CE3CC 100%)',
};

export const COMPANY = {
    mnRegNo: '9011640064',
    mnRegName: 'SUUNZAM',
    krRegNo: '730-54-00614',
    krRegName: 'HELLO BOLOR',
    instagram: 'milkyway.mongolia_tw',
    site: 'milkywaymongolia-tw.com',
};

export const TEAM = [
    {
        role: '導遊', en: 'GUIDE', dark: true,
        icon: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4.4 3.6-8 8-8s8 3.6 8 8M17 4.5l1.5 1.5L21 3.5',
        lines: [['全程由專屬導遊隨行。', '皆為完成專業導遊資格培訓的可靠專家。'], ['由經驗豐富的工作人員', '協助您的旅程，溝通無須擔心。']],
    },
    {
        role: '司機', en: 'DRIVER', dark: false,
        icon: 'M3 13l2-6h14l2 6v5H3zM3 13h18M7 18v2M17 18v2M7 15.5h.01M17 15.5h.01',
        lines: [['即使在沒有道路也沒有路標的蒙古崎嶇荒路，也能準確找出最佳路線，', '越野路段也能安心、安全行駛。'], ['行駛中遇到突發狀況也能沉著應對，具備當場立即', '維修車輛的技術。'], ['從出發前的全面檢查到洗車，皆依嚴格的內部手冊執行，', '讓車輛維持最佳狀態。']],
    },
];

export const TEAM_ASSIGN = [
    { big: '2～4人', area: '中部行程', who: '司機兼導遊 1人' },
    { big: '5人+', area: '中部行程', who: '導遊 + 司機' },
    { big: '人數不限', area: '戈壁 · 庫蘇古爾', who: '導遊 + 司機 (2人1組)' },
];

export const ACT_RULES: Array<[string, boolean]> = [
    ['是否參加活動可自由決定。若不想參加，請事先告知導遊。', false],
    ['未遵從導遊指示而發生的事故，旅行社恕不負責。', true],
    ['為防範體驗中發生事故，請務必投保海外旅行保險。', false],
];

export const RIDE_TIPS = [
    '騎馬或騎駱駝時，請務必從左側上去。蒙古的馬受過訓練，習慣人從左側靠近，若從另一側靠近，馬可能會受驚或抗拒。',
    '馬天生膽小，在馬旁邊驚慌或大聲喊叫都很危險。',
    '請勿從馬的後方靠近或站在馬的後方，務必隨時保持2m以上的距離。從後方靠近時，馬可能會感到威脅而踢人。',
];

/** 인허가 — 사진은 src/assets/certs/cert-1*.png … cert-5*.png 를 넣으면 자동으로 표시 */
export const CERTS = [
    { t: '法人登記證明書', d: '正式登記於蒙古政府的當地法人' },
    { t: '旅行業登記證', d: '蒙古觀光協會（MTO）正式登錄' },
    { t: '旅行業保證保險', d: '已投保保障旅客的賠償責任保險' },
    { t: '韓國 商業登記證', d: '於韓國正式辦理商業登記' },
    { t: '韓國 通訊販賣業申報證', d: '已正式申報線上銷售' },
];
export const CERT_TAGS = ['商業登記', '觀光事業登記', '旅行業保證保險', '設立當地法人', 'MATA 正式登錄'];

/** 아이콘 path */
export const IC = {
    check: 'M5 12l5 5 9-10',
    x: 'M7 7l10 10M17 7L7 17',
    shield: 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM9 12l2 2 4-4',
    pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
    chev: 'M6 9l6 6 6-6',
    left: 'M15 5l-7 7 7 7',
    right: 'M9 5l7 7-7 7',
    info: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 8h.01M11 12h1v4h1',
    card: 'M4 7h16v11H4zM4 11h16M8 15h3',
    plus: 'M12 5v14M5 12h14',
    memo: 'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3',
    home: 'M3 20V10l9-6 9 6v10M9 20v-6h6v6',
    fork: 'M7 3v8a3 3 0 006 0V3M10 3v18M17 3c-1.7 0-3 2.2-3 5s1.3 4 3 4v9',
    horse: 'M5 20v-5l3-6 4-2 3 2 2 5-2 1-2-3-2 2v6M14 5l2-2',
    camel: 'M3 20v-6l2-4h3l2-3 2 3h2l2-3 2 3 3 2v8M8 20v-4M16 20v-4',
    doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
    chat: 'M12 4C7 4 3 7.1 3 11c0 2.4 1.6 4.6 4 5.8L6 20l3.6-2.2c.8.1 1.6.2 2.4.2 5 0 9-3.1 9-7s-4-7-9-7z',
    insta: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 16a4 4 0 100-8 4 4 0 000 8zM17.5 6.5h.01',
    arrowUp: 'M7 17L17 7M9 7h8v8',
    warn: 'M12 7v6M12 17h.01',
    print: 'M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z',
};
