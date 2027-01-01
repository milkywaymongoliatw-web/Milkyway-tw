import { CATEGORY_SEO } from './categorySeo';
import type { PlayItem, PointItem, SpotItem, ThemeShot, ThemeTour, WhiteTheme } from './whiteTheme';

/**
 * 乗馬テーマページ(/theme/horse-riding)の文と写真 — 강토의 시안 「몽골 테마 소개 화이트 버전」 그대로(2026-12-22).
 * 화면(src/components/theme-white/ThemeWhite.tsx)과 서버가 미리 그려 두는 HTML(functions/lib/preRender.ts)이 같이 쓴다.
 * 줄바꿈(\n)은 시안의 줄바꿈이다. 지도는 상품 일정에 있는 곳만 — 시안의 オルホン渓谷 · ツェツェルレグ · ホスタイ는 뺐다(강토, 2026-12-22). 일정 · 숙소 · 가격은 상품과 맞춰 봤다.
 */
export const HORSE_HERO = {
    title: '馳騁大草原 騎馬之旅',
    sub: '從馬背上，遇見最真實的蒙古',
    shots: [
        { img: 'grazing', alt: '在森林前草原上吃草的馬群', pos: '36% center', posM: '38% center' },
        { img: 'lakeside', alt: '騎馬行進於庫蘇古爾湖畔小徑的旅客', pos: '40% 100%', posM: '30% center' },
        { img: 'gorge', alt: '聚集於約林峽谷的馬群', pos: '60% 100%', posM: '66% center' },
        { img: 'central/horses', alt: '在蒙古包前吃草的特勒吉馬匹', pos: '80% 100%', posM: '88% center' },
    ] as ThemeShot[],
};

export const HORSE_POINTS = {
    brand: 'Milkyway Mongolia',
    title: '帶您騎蒙古馬',
    sub: '蒙古騎馬之旅特色',
    items: [
        { tag: '初體驗', h: '第一次騎馬\n也從基礎慢慢來', t: ['從與馬互動和騎乘的', '練習開始'], img: 'waving', alt: '在馬背上揮手的旅客', pos: '70% 62%' },
        { tag: '馬伕', h: '與熟悉路線的\n馬伕同行', t: ['跟著當地馬伕的指示，', '慢慢前進'], img: 'gorge', alt: '在峽谷等候、已上鞍的馬匹', pos: '62% 88%' },
        { tag: '包團', h: '前方、身旁，\n都是自己人', t: ['不與其他團體併團', '專屬包團行程'], img: 'trail', alt: '只有自己人穿越草原的騎馬之旅', pos: '78% 58%' },
        { tag: '湖畔', h: '從馬背上\n眺望森林與湖泊', t: ['沿著水邊慢慢前進'], img: 'mountain', alt: '以山與湖為背景騎馬的旅客', pos: '64% 62%' },
    ] as PointItem[],
};

export const HORSE_SPOTS = {
    en: 'Horse Riding',
    title: '與馬相遇的地方',
    mapAlt: '描繪蒙古4個能與馬相遇地點的立體地圖',
    items: [
        { name: '特勒吉國家公園', lead: '漫步於岩山腳下的草原與河邊。', more: '從烏蘭巴托車程約1小時30分鐘。距離近，短天數也能享受騎馬。', img: 'trail', alt: '騎馬行進於草原小徑的旅客', pos: '70% 62%' },
        { name: '庫蘇古爾湖畔', lead: '在清澈湖泊與針葉林之間前行。', more: '沿著湖畔小徑慢慢走。從馬背上望去，湖面更顯遼闊。', img: 'lakeside', alt: '騎馬行進於庫蘇古爾湖畔小徑的旅客', pos: '22% 92%' },
        { name: '約林峽谷', lead: '穿行於陡峭岩壁之間。', more: '戈壁之旅中遇見的清涼峽谷，已上鞍的馬匹就在入口等候。', img: 'gorge', alt: '聚集於約林峽谷的馬群', pos: '66% 90%' },
        { name: '中央省草原', lead: '穿過林道、渡過河流前行。', more: '騎馬之旅第3天，是約22km的騎馬縱走。從馬背上細細品味野花盛開的草原。', img: '/api/images/product-details/1775014314664_j7vmwhx43.webp', alt: '騎馬行進於野花盛開草原的旅客', pos: 'center 60%' },
    ] as SpotItem[],
};

export const HORSE_PLAYS = {
    eyebrow: '從相遇到道別',
    title: '與馬共度的一天',
    label: '騎馬體驗',
    items: [
        { h: '向馬兒打招呼', t: '從左前方輕輕靠近，\n先打聲招呼', img: 'khuvsgul/horses', alt: '已上鞍等候的馬匹', pos: '62% 70%' },
        { h: '練習使用韁繩', t: '喊聲「啾」就出發，\n拉韁繩就停下', img: 'orkhon', alt: '手握韁繩行進於草原的旅客', pos: '52% 62%' },
        { h: '穿越草原', t: '排成一列，\n悠閒前行', img: 'trail', alt: '行進於草原小徑的騎馬旅客', pos: '78% 62%' },
        { h: '沿河而行', t: '聽著潺潺水聲，\n走上河畔小徑', img: 'river', alt: '沿著清流騎馬前行的人們', pos: '30% 72%' },
        { h: '與馬小憩', t: '馬兒吃草時，\n我們也歇口氣', img: 'lookover', alt: '在俯瞰河流的山丘上吃草的馬群', pos: '36% 100%' },
        { h: '目送馬兒離去', t: '向馬伕與踏上歸途的馬兒\n說聲謝謝', img: 'leading', alt: '牽著韁繩帶馬前行的馬伕', pos: '60% 62%' },
    ] as PlayItem[],
};

export const HORSE_TOURS = {
    eyebrow: '附專屬導遊與專車',
    title: '享受騎馬的行程',
    note: '依您的人數與日程量身提案，報價完全免費。',
    cta: '免費索取報價',
    /** price 는 시안의 금액. 화면에서는 상품에 저장된 금액이 있으면 그것을 쓴다. */
    feature: { id: 'prod-1775007433482', tags: ['騎馬專門', '5天4夜'], h: '蒙古騎馬之旅', text: '從學習與馬互動開始，隔天展開\n穿越森林小徑與河流的22km騎馬縱走。', stay: '入住四星級飯店・豪華蒙古包・度假小屋', price: 119000, img: '/img/covers/horse-fence.webp' } as ThemeTour,
    /** 乗馬カテゴリー(horse-riding-tour)의 상품만 올린다(강토, 2026-12-22). 새로 올린 상품은 이 제목 아래에 저절로 나온다. */
    listTitle: '其他騎馬行程',
    items: [] as ThemeTour[],
};

export const HORSE_GALLERY: WhiteTheme['gallery'] = [
    {
        eyebrow: '與馬共生的國度',
        title: '無論身在草原何處，\n都能遇見馬',
        text: '湖畔吃草的馬、花田裡的小馬，\n還有越過山丘的牧民。',
        wideFirst: true,
        cols: [
            [
                { img: 'grazing', alt: '在森林前草原上吃草的馬群', pos: '34% 80%', h: [330, 175] },
                { img: 'foal', alt: '在花田裡依偎母馬的小馬', pos: '40% 60%', h: [300, 159] },
                { img: 'hill-rider', alt: '騎馬越過山丘的牧民', pos: '35% center', h: [290, 154] },
            ],
            [
                { img: 'central/horses', alt: '在蒙古包前吃草的馬', pos: '100% 82%', h: [286, 151] },
                { img: 'caravan', alt: '行經森林山腳的馬隊', pos: '50% 56%', h: [197, 104] },
                { img: 'lasso', alt: '手持套馬桿策馬奔馳的牧民', pos: '80% 45%', h: [207, 110] },
                { img: 'khuvsgul/grazing', alt: '在波光粼粼的湖畔吃草的馬', pos: '52% center', h: [216, 115] },
            ],
        ],
    },
    {
        eyebrow: '生活在草原上的人們',
        title: '馬，\n就像家人一樣',
        text: '無論大人小孩都會騎馬，\n牧民在馬背上看顧牲畜。',
        wideFirst: false,
        cols: [
            [
                { img: 'child', alt: '在蒙古包前草原騎馬的孩子', pos: 'center 45%', h: [240, 127] },
                { img: 'deel-rider', alt: '身穿蒙古袍騎馬的牧民', pos: '48% 70%', h: [360, 191] },
                { img: 'leaning-boy', alt: '倚靠著上鞍馬匹的少年', pos: '50% 70%', h: [230, 122] },
            ],
            [
                { img: 'central/herder', alt: '騎馬趕羊的牧民', pos: '30% 60%', h: [427, 227] },
                { img: 'family', alt: '並肩騎馬的一家人', pos: '36% 60%', h: [417, 221] },
            ],
        ],
    },
];

export const HORSE_THEME: WhiteTheme = {
    dir: 'horse',
    anchor: 'horse-tours',
    hero: HORSE_HERO,
    points: HORSE_POINTS,
    spots: HORSE_SPOTS,
    plays: HORSE_PLAYS,
    tours: HORSE_TOURS,
    gallery: HORSE_GALLERY,
    guide: CATEGORY_SEO['horse-riding-tour'],
    end: { tours: '查看行程', line: 'LINE諮詢' },
};
