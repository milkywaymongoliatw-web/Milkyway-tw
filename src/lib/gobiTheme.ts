import type { PlayItem, PointItem, SpotItem, ThemeShot, ThemeTour, WhiteTheme } from './whiteTheme';

/**
 * ゴビ砂漠テーマページ(/theme/gobi)の文と写真 — 강토의 시안 「몽골 테마 소개 화이트 버전」 그대로(2026-12-22).
 * 화면(src/components/theme-white/ThemeWhite.tsx)과 서버가 미리 그려 두는 HTML(functions/lib/preRender.ts)이 같이 쓴다.
 * 줄바꿈(\n)은 시안의 줄바꿈이다. 일정 · 숙소 · 가격은 고비 상품과 맞춘다 — 가는 상품이 없는 イフ・ガズリーン・チョロー 는 뺐다(2026-12-24).
 */
export const GOBI_HERO = {
    /** 제목은 그림 글자라 읽어 주는 이름으로만 쓴다 */
    title: '無垠沙海 戈壁沙漠',
    sub: '紅色斷崖與大沙丘，前往星光灑落的蒙古南方',
    shots: [
        { img: 'dune', alt: '風雕琢出的戈壁沙漠沙丘', posM: '38% center' },
        { img: 'caravan', alt: '行經巴彥扎格紅色斷崖彼端的駱駝隊伍', pos: '60% center', posM: '52% center' },
        { img: 'sunset', alt: '眺望戈壁沙漠夕陽的兩位旅客', pos: '40% center', posM: '38% center' },
        { img: 'milkyway', alt: '沙丘上空展開的銀河', pos: '58% center', posM: '56% center' },
    ] as ThemeShot[],
};

export const GOBI_POINTS = {
    brand: 'Milkyway Mongolia',
    title: '帶您遊戈壁沙漠',
    sub: '戈壁沙漠 專屬包團行程特色',
    items: [
        { tag: '駱駝', h: '隨著駱駝輕晃，\n穿越沙海', t: ['在沙丘腳下，', '隨駱駝的步伐慢慢前行'], img: 'camel', alt: '行走於戈壁沙漠的雙峰駱駝', pos: '35% 88%' },
        { tag: '房間', h: '即使身在沙漠中央，\n也有舒適的蒙古包', t: ['以豪華蒙古包為主，', '第一天入住四星級飯店'], img: 'gerroom', alt: '豪華蒙古包室內' },
        { tag: '包團', h: '遙遠的沙漠之路，\n也有自己人的專車', t: ['全程由專車與', '專屬導遊陪同'], img: 'car', alt: '行駛於約林峽谷的車輛', pos: '32% 75%' },
        { tag: '星空', h: '沒有燈光的沙漠，\n繁星灑落頭頂', t: ['第10年的當地團隊精選', '帶您前往銀河觀賞點'], img: 'nightger', alt: '從蒙古包前仰望的銀河' },
    ] as PointItem[],
};

export const GOBI_SPOTS = {
    en: 'Gobi Desert',
    title: '戈壁沙漠看點',
    mapAlt: '描繪戈壁沙漠5大看點的立體地圖',
    items: [
        { name: '洪戈爾沙丘', lead: '長約100km，最高達300m，是蒙古首屈一指的大沙丘。', more: '風吹過時，沙粒會發出聲響，因此又稱「鳴沙丘」。稜線最美的時刻，就在黃昏。', img: 'khongor', alt: '綿延無盡的洪戈爾沙丘', pos: '40% center' },
        { name: '巴彥扎格', lead: '沐浴在夕陽下，宛如燃燒般火紅的斷崖。', more: '又稱「火焰崖」，也以世界首次發現恐龍蛋化石之地而聞名。', img: 'cliff', alt: '藍天映襯下的巴彥扎格紅色斷崖', pos: '60% center' },
        { name: '約林峽谷', lead: '以夏季仍留有冰層而聞名的峽谷。', more: '冰涼小溪流過陡峭岩壁之間，是沙漠之旅中意想不到的清涼。', img: 'ice', alt: '殘留冰層的約林峽谷', pos: '50% 60%' },
        { name: '查干蘇瓦爾加', lead: '由遠古時代的海底大地形成的斷崖。', more: '紅、橘、白色地層層層堆疊，遠看宛如一座古老城牆。', img: 'strata', alt: '色彩繽紛地層交疊的查干蘇瓦爾加', pos: '80% center' },
        { name: '巴嘎嘎茲林石林', lead: '聳立於草原中央的花崗岩山。', more: '漫步於歷經漫長歲月風蝕的岩石之間，還有洞窟與湧泉。', img: 'baga', alt: '從岩石上眺望草原的旅客', pos: '55% center' },
    ] as SpotItem[],
};

export const GOBI_PLAYS = {
    eyebrow: '在沙上，在星空下',
    title: '戈壁沙漠的樂趣體驗',
    label: '戈壁沙漠體驗',
    items: [
        { h: '滑沙', t: '從沙丘頂端\n一口氣滑下', img: 'sled', alt: '抱著滑沙板登上沙丘的旅客', pos: '50% 62%' },
        { h: '騎駱駝健行', t: '騎上雙峰駱駝\n漫步沙丘腳下', img: 'trek', alt: '在晚霞中前行的駱駝與旅客', pos: '50% 85%' },
        { h: '攀登大沙丘', t: '站上稜線，\n眼前盡是沙漠', img: 'ridge', alt: '沿著沙丘稜線攀登的人們', pos: '85% center' },
        { h: '火焰崖夕陽', t: '在夕陽西下的巴彥扎格\n悠閒漫步', img: 'stroll', alt: '在晚霞中漫步的旅客', pos: '60% center' },
        { h: '峽谷健行', t: '漫步隱身沙漠的\n翠綠山谷', img: 'valley', alt: '漫步約林峽谷的旅客', pos: '15% 90%' },
        { h: '沙漠銀河', t: '坐在蒙古包前，\n仰望星空的夜晚', img: 'gers', alt: '銀河下的蒙古包' },
    ] as PlayItem[],
};

const STAY = '以豪華蒙古包為主・入住四星級飯店';

export const GOBI_TOURS = {
    eyebrow: '全程附專車與專屬導遊',
    title: '戈壁沙漠行程',
    note: '依您的人數與日程量身提案，報價完全免費。',
    cta: '免費索取報價',
    /** price 는 시안의 금액. 화면에서는 상품에 저장된 금액이 있으면 그것을 쓴다. */
    items: [
        { id: 'prod-1780986540559', tags: ['戈壁沙漠', '7天6夜'], h: '戈壁沙漠 含市區觀光', route: ['巴嘎嘎茲林石林', '約林峽谷', '洪戈爾沙丘', '巴彥扎格', '查干蘇瓦爾加', '烏蘭巴托'], stay: STAY, price: 109000, img: '/api/images/products/1796819148627_aywp6v38r.webp' },
        { id: 'prod-1779090515350', tags: ['戈壁沙漠', '8天7夜'], h: '蒙古·戈壁沙漠', route: ['查干蘇瓦爾加', '巴彥扎格', '洪戈爾沙丘', '約林峽谷', '巴嘎嘎茲林石林', '特勒吉國家公園'], stay: STAY, price: 168000, img: '/api/images/products/1796819585215_pui97o2si.webp' },
    ] as ThemeTour[],
};

const GOBI_DAY: WhiteTheme['gallery'][number] = {
    wideFirst: true,
    eyebrow: '沙與岩石構成的絕景',
    title: '時時刻刻\n變換色彩的戈壁沙漠',
    text: '清晨是金黃沙丘，黃昏是火紅斷崖。\n一天之中，大地的色彩不斷變化。',
    cols: [
        [
            { img: 'khongor', alt: '染成金黃的洪戈爾沙丘', pos: '30% center', h: [430, 228] },
            { img: 'redcliff', alt: '無盡延伸的巴彥扎格紅色斷崖', h: [300, 159] },
            { img: 'pinkstrata', alt: '淡紅與赤紅交融的地層', pos: '30% center', h: [340, 180] },
            { img: 'gercamp', alt: '沙丘腳下的蒙古包與駱駝', pos: '35% 78%', h: [300, 159] },
        ],
        [
            { img: 'suvarga', alt: '藍天下的查干蘇瓦爾加', pos: '60% center', h: [228, 121] },
            { img: 'clifftop', alt: '在斷崖邊張開雙臂的旅客', pos: 'center 30%', h: [445, 236] },
            { img: 'whitedune', alt: '閃耀白光的沙丘', pos: 'center 80%', h: [228, 121] },
            { img: 'sandplay', alt: '在沙丘上玩樂的旅客', pos: '55% 60%', h: [247, 131] },
            { img: 'rocks', alt: '風雕琢出的花崗岩山', pos: '70% center', h: [208, 109] },
        ],
    ],
};

const GOBI_NIGHT: WhiteTheme['gallery'][number] = {
    wideFirst: false,
    eyebrow: '日落後的樂趣',
    title: '沙漠的夜晚，\n沐浴在星光之中',
    text: '火紅晚霞靜靜消逝後，\n銀河便現身沙丘之上。',
    cols: [
        [
            { img: 'sunset', alt: '背對夕陽佇立的兩位旅客', pos: '40% center', h: [260, 138] },
            { img: 'gers', alt: '銀河下的蒙古包', h: [400, 212] },
            { img: 'trek', alt: '晚霞中的騎駱駝體驗', pos: '50% 80%', h: [300, 159] },
        ],
        [
            { img: 'milkyway', alt: '沙丘上的銀河', pos: '56% center', h: [568, 302] },
            { img: 'nightger', alt: '從蒙古包前仰望的銀河', h: [406, 215] },
        ],
    ],
};

export const GOBI_END = { tours: '查看行程', line: 'LINE諮詢' };

export const GOBI_THEME: WhiteTheme = {
    dir: 'gobi',
    anchor: 'gobi-tours',
    hero: GOBI_HERO,
    points: GOBI_POINTS,
    spots: GOBI_SPOTS,
    plays: GOBI_PLAYS,
    tours: GOBI_TOURS,
    gallery: [GOBI_DAY, GOBI_NIGHT],
    end: GOBI_END,
};
