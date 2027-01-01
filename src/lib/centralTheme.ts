import type { PlayItem, PointItem, SpotItem, ThemeShot, ThemeTour, WhiteTheme } from './whiteTheme';

/**
 * 中央モンゴルテーマページ(/theme/central-mongolia)の文と写真 — 강토의 시안 「몽골 테마 소개 화이트 버전」 그대로(2026-12-22).
 * 화면(src/components/theme-white/ThemeWhite.tsx)과 서버가 미리 그려 두는 HTML(functions/lib/preRender.ts)이 같이 쓴다.
 * 줄바꿈(\n)은 시안의 줄바꿈이다. 지도 · 사진은 상품 일정에 있는 곳만 — 시안의 オルホン滝 · オギー湖는 뺐다(강토, 2026-12-22). 일정 · 숙소 · 가격은 상품과 맞춰 봤다.
 */
const STAY = '入住四星級飯店・豪華蒙古包';

export const CENTRAL_HERO = {
    title: '微風吹拂的大草原 中央蒙古',
    sub: '走訪溫泉、沙丘與古都的草原之旅',
    shots: [
        { img: 'steppe', alt: '特勒吉草原上的白色蒙古包與馬', pos: '50% 100%', posM: '62% center' },
        { img: 'flock', alt: '渡河的羊群與牧民的蒙古包', pos: '60% center', posM: '66% center' },
        { img: 'turtle-rock', alt: '特勒吉的岩山與草原上的蒙古包', pos: '30% center', posM: '20% center' },
        { img: 'stupas', alt: '額爾德尼召寺在草原上成排矗立的白色佛塔', pos: '40% 88%', posM: '42% center' },
    ] as ThemeShot[],
};

export const CENTRAL_POINTS = {
    brand: 'Milkyway Mongolia',
    title: '帶您遊中央蒙古',
    sub: '中央蒙古 專屬包團行程特色',
    items: [
        { tag: '溫泉', h: '在森林露天溫泉，\n洗去旅途疲憊', t: ['湧出約87℃的泉源', '曾赫爾溫泉'], img: 'hotspring', alt: '森林與草原之間的曾赫爾溫泉', pos: '62% 55%' },
        { tag: '房間', h: '淋浴也安心，\n草原上的豪華蒙古包', t: ['蒙古包內附淋浴與洗手間。', '溫泉區為一般蒙古包'], img: 'luxury-ger', alt: '附木造露台的豪華蒙古包', pos: '62% center' },
        { tag: '包團', h: '綿延不絕的道路，\n只有自己人的專車', t: ['全程由專車與', '專屬導遊陪同'], img: 'van', alt: '只有自己人搭乘的專車', pos: 'center 54%' },
        { tag: '星空', h: '推開蒙古包的門，\n繁星灑落頭頂', t: ['第10年的當地團隊精選', '帶您前往銀河觀賞點'], img: 'gobi/gers', alt: '銀河下的蒙古包', pos: 'center 60%' },
    ] as PointItem[],
};

export const CENTRAL_SPOTS = {
    en: 'Central Mongolia',
    title: '中央蒙古看點',
    mapAlt: '描繪中央蒙古4大看點的立體地圖',
    items: [
        { name: '曾赫爾溫泉', lead: '湧現於森林環繞山谷中的天然溫泉。', more: '約87℃的泉源湧流不絕。悠閒浸泡露天溫泉，舒緩長途移動的疲勞。', img: 'tsenkher', alt: '熱氣蒸騰的曾赫爾溫泉', pos: '40% 60%' },
        { name: '哈拉和林', lead: '13世紀蒙古帝國定都於此的古都。', more: '建於1586年的額爾德尼召寺，由108座白色佛塔環繞。', img: 'temple-gate', alt: '額爾德尼召寺的正門與紅色圍牆', pos: '50% 60%' },
        { name: '艾森塔薩爾海', lead: '草原與沙漠相鄰的「迷你戈壁」。', more: '全長約80km的沙丘地帶。不必遠赴南方的戈壁，也能體驗騎駱駝與滑沙。', img: 'camels', alt: '行經沙丘前的駱駝隊伍', pos: '45% center' },
        { name: '特勒吉國家公園', lead: '岩山、草原與清流交織而成的國家公園。', more: '從烏蘭巴托車程約1小時30分鐘，一併走訪烏龜岩與阿里亞巴爾寺。', img: 'turtle-rock', alt: '烏龜岩與草原上的蒙古包', pos: '0% 40%' },
    ] as SpotItem[],
};

export const CENTRAL_PLAYS = {
    eyebrow: '馳騁、泡湯、換裝',
    title: '大草原上的樂趣體驗',
    label: '中央蒙古體驗',
    items: [
        { h: '草原騎馬', t: '隨著馬背輕晃\n悠遊草原', img: 'riders', alt: '騎馬行進於草原小徑的旅客', pos: '60% 70%' },
        { h: '露天溫泉', t: '感受森林微風\n在暖湯中放鬆', img: 'tsenkher', alt: '熱氣蒸騰的曾赫爾溫泉', pos: '30% 65%' },
        { h: '走訪烏龜岩', t: '前往需抬頭仰望的\n巨大龜形岩石', img: 'turtle-rock', alt: '特勒吉國家公園的烏龜岩', pos: '0% 30%' },
        { h: '傳統服飾蒙古袍', t: '換上蒙古袍，\n漫步古都', img: 'deel', alt: '身穿蒙古袍漫步寺院的旅客', pos: 'center 45%' },
        { h: '騎駱駝', t: '與雙峰駱駝同遊\n迷你戈壁的沙丘', img: 'camels', alt: '行經沙丘前的駱駝隊伍', pos: '50% 80%' },
        { h: '牧民生活', t: '走訪蒙古包，\n感受牧民日常', img: 'nomad', alt: '在蒙古包前照顧小山羊的牧民', pos: 'center 55%' },
    ] as PlayItem[],
};

export const CENTRAL_TOURS = {
    eyebrow: '全程附專車與專屬導遊',
    title: '中央蒙古行程',
    note: '依您的人數與日程量身提案，報價完全免費。',
    cta: '免費索取報價',
    /** price 는 시안의 금액. 화면에서는 상품에 저장된 금액이 있으면 그것을 쓴다. */
    items: [
        { id: 'prod-1771904050522', tags: ['中央蒙古', '4天3夜'], h: '銀河大自然暢遊之旅', route: ['烏蘭巴托', '艾森塔薩爾海', '特勒吉國家公園'], stay: STAY, price: 89000, img: '/img/covers/milkyway-ger.webp' },
        { id: 'prod-1772687629599', tags: ['中央蒙古', '5天4夜'], h: '銀河沙漠＆溫泉暢遊之旅', route: ['烏蘭巴托', '曾赫爾溫泉', '艾森塔薩爾海', '特勒吉國家公園'], stay: `${STAY}（其中1晚為一般蒙古包）`, price: 119000, img: '/img/covers/camel-dunes.webp' },
        { id: 'prod-1773292439567', tags: ['中央蒙古', '5天4夜'], h: '銀河大自然暢遊之旅', route: ['烏蘭巴托', '艾森塔薩爾海', '哈拉和林', '特勒吉國家公園'], stay: STAY, price: 130000, img: '/img/covers/yak-camp.webp' },
        { id: 'prod-1774837755080', tags: ['中央蒙古', '6天5夜'], h: '銀河沙漠＆溫泉暢遊之旅', route: ['烏蘭巴托', '哈拉和林', '曾赫爾溫泉', '艾森塔薩爾海', '特勒吉國家公園'], stay: `${STAY}（其中1晚為一般蒙古包）`, price: 126000, img: '/img/covers/ger-valley.webp' },
    ] as ThemeTour[],
};

export const CENTRAL_GALLERY: WhiteTheme['gallery'] = [
    {
        eyebrow: '馬與羊迎接您的大地',
        title: '越往前行，\n草原越遼闊',
        text: '車窗外掠過羊群。\n越過山丘，河流、寺院與岩山一一現身。',
        wideFirst: true,
        cols: [
            [
                { img: 'horses', alt: '在蒙古包前吃草的特勒吉馬匹', pos: '70% 80%', h: [400, 212] },
                { img: 'steppe-walk', alt: '走在草原上的牧民', pos: '50% 80%', h: [270, 143] },
                { img: 'erdene-zuu', alt: '藍瓦優美的額爾德尼召寺殿堂', h: [390, 207] },
            ],
            [
                { img: 'ger-camp', alt: '森林山腳草原上成排的蒙古包', pos: '50% 84%', h: [234, 124] },
                { img: 'mother-child', alt: '騎馬行進於草原的牧民母子', pos: '50% 58%', h: [254, 134] },
                { img: 'white-sand', alt: '閃耀白光的迷你戈壁沙丘', pos: 'center 70%', h: [305, 161] },
                { img: 'resting', alt: '在林邊休憩的馬兒', pos: '52% center', h: [253, 135] },
            ],
        ],
    },
    {
        eyebrow: '白晝悠長的草原傍晚',
        title: '晚霞過後，\n是滿天星斗的草原',
        text: '結束一天的旅程，在蒙古包前坐下，\n緋紅天空緩緩化為星空。',
        wideFirst: false,
        cols: [
            [
                { img: 'red-sky', alt: '染紅草原的晚霞', pos: '40% center', h: [250, 132] },
                { img: 'dusk-camel', alt: '漫步於黃昏沙丘的駱駝', pos: '72% center', h: [260, 138] },
                { img: 'gobi/gers', alt: '銀河下的蒙古包', h: [340, 180] },
            ],
            [
                { img: 'herder', alt: '黃昏時趕羊的牧民', pos: '40% 60%', h: [437, 232] },
                { img: 'gobi/nightger', alt: '從蒙古包前仰望的銀河', h: [427, 226] },
            ],
        ],
    },
];

export const CENTRAL_THEME: WhiteTheme = {
    dir: 'central',
    anchor: 'central-tours',
    hero: CENTRAL_HERO,
    points: CENTRAL_POINTS,
    spots: CENTRAL_SPOTS,
    plays: CENTRAL_PLAYS,
    tours: CENTRAL_TOURS,
    gallery: CENTRAL_GALLERY,
    end: { tours: '查看行程', line: 'LINE諮詢' },
};
