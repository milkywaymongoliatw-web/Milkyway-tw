import type { PlayItem, PointItem, SpotItem, ThemeShot, ThemeTour, WhiteTheme } from './whiteTheme';

/**
 * フブスグル湖テーマページ(/theme/khuvsgul)の文と写真 — 강토의 시안 「몽골 테마 소개 화이트 버전」 그대로(2026-12-22).
 * 화면(src/components/theme-white/ThemeWhite.tsx)과 서버가 미리 그려 두는 HTML(functions/lib/preRender.ts)이 같이 쓴다.
 * 줄바꿈(\n)은 시안의 줄바꿈이다. 디자인은 시안과 똑같이 두고, 상품 내용과 다른 문구만 상품에 맞췄다
 * (숙소 · 승마 안내 · 보트 · 트레킹). 모델 코스는 홉스굴 상품 전부(강토, 2026-12-22).
 * 갤러리의 전망대 · 강 사진은 강토가 보낸 순록 사진 2장으로 바꿨다(2026-12-22).
 */
export const KH_HERO = {
    /** 제목은 그림 글자라 읽어 주는 이름으로만 쓴다 */
    title: '母親之海 庫蘇古爾湖',
    sub: '針葉林與草原交會，蒙古最北端的湖泊',
    shots: [
        { img: 'hill', alt: '從草原山丘俯瞰的庫蘇古爾湖', pos: 'center 70%' },
        { img: 'boat', alt: '以森林山巒為背景、行駛於湖面的船', pos: '26% center', posM: '27% center' },
        { img: 'woodland', alt: '在森林彼端展開的庫蘇古爾湖', pos: '40% center', posM: '30% center' },
        { img: 'clearwater', alt: '清澈見底的庫蘇古爾湖', pos: '30% center' },
    ] as ThemeShot[],
};

export const KH_POINTS = {
    brand: 'Milkyway Mongolia',
    title: '深受青睞的理由',
    sub: '庫蘇古爾湖 專屬包團行程特色',
    items: [
        { tag: '房間', h: '淋浴也安心的\n飯店與蒙古包住宿', t: ['湖畔入住淋浴完善的營地，', '也有四星級飯店住宿'], img: 'gerroom', alt: '豪華蒙古包室內' },
        { tag: '包團', h: '不併車，\n只有自己人的專車', t: ['配合人數安排車輛，', '並由專屬導遊陪同'], img: 'car', alt: '車窗外展開的蒙古景色' },
        { tag: '騎馬', h: '從馬背上眺望\n湖泊與針葉林', t: ['第一次騎馬也能', '在馬伕帶領下悠閒享受'], img: 'taiga', alt: '針葉林與庫蘇古爾湖', pos: '20% center' },
        { tag: '星空', h: '沒有一絲燈光的夜晚\n繁星灑落頭頂', t: ['第10年的當地團隊精選', '帶您前往銀河觀賞點'], img: 'stars', alt: '蒙古包上方的銀河' },
    ] as PointItem[],
};

export const KH_SPOTS = {
    en: 'Khuvsgul Lake',
    title: '庫蘇古爾湖看點',
    mapAlt: '描繪庫蘇古爾湖與5大看點的立體地圖',
    items: [
        { name: '哈特嘎勒', lead: '位於湖泊南端的小村落。\n庫蘇古爾湖之旅由此展開。', more: '穿過村落，湖泊隨即映入眼簾。\n也可以搭船遊湖。', img: 'flags', alt: '懸掛蒙古國旗的船隻往來於庫蘇古爾湖', pos: '60% center' },
        { name: '詹海觀景台', lead: '登上森林山丘後，\n翡翠色湖泊盡收眼底。', more: '淺灘是翡翠色，深處是濃郁的藍。\n試著將落葉松林與湖泊收進同一張照片。', img: 'woodland', alt: '在森林彼端展開的庫蘇古爾湖', pos: '30% center' },
        { name: '湖畔蒙古包營地', lead: '入住湖泊正前方的蒙古包。\n清晨可在水邊悠閒散步。', more: '白天欣賞湖水色彩，夜晚享受蒙古包上方的遼闊星空。', img: 'shore', alt: '藍天下的庫蘇古爾湖畔', pos: 'center 88%' },
        { name: '查坦族村落', lead: '與馴鹿共同生活的查坦族村落。\n近距離認識帳篷住居與馴鹿。', more: '也可以穿上傳統服飾拍照留念。\n行程已包含此參訪。', img: 'saddle', alt: '為馴鹿上鞍的查坦族人', pos: '45% center' },
        { name: '許願岩', lead: '搭船前往的岩石島嶼。\n據說能讓願望成真。', more: '前往島嶼途中，還能欣賞清澈湖水\n與陡峭岩壁。', img: 'rock', alt: '行經白色岩石島旁的船', pos: '20% center' },
    ] as SpotItem[],
};

export const KH_PLAYS = {
    eyebrow: '森林、湖泊與星空',
    title: '庫蘇古爾湖的樂趣體驗',
    label: '庫蘇古爾湖體驗',
    items: [
        { h: '遊船', t: '搭船遊湖，\n從水上欣賞森林與山巒', img: 'boat', alt: '行駛湖上的遊船', pos: 'center 75%', posM: '34% center' },
        { h: '湖上獨木舟', t: '在清澈見底的水面\n悠閒划槳', img: 'kayak', alt: '湖上的獨木舟' },
        { h: '湖畔騎馬', t: '隨著馬背輕晃，\n走過水邊與林間小徑', img: 'horses', alt: '在湖畔等候的騎乘用馬', pos: '68% 80%', posM: '62% 90%' },
        { h: '與馴鹿相遇', t: '探訪與馴鹿\n共同生活的牧民', img: 'reindeer', alt: '湖畔的馴鹿', pos: '70% center', posM: '82% center' },
        { h: '營火與銀河', t: '圍著營火，\n仰望滿天繁星', img: 'fire', alt: '圍著營火的人們' },
    ] as PlayItem[],
};

export const KH_TOURS = {
    eyebrow: '日程與路線皆可自由調整',
    title: '庫蘇古爾湖 經典路線',
    note: '費用依人數與日程提供報價，報價完全免費。',
    cta: '免費索取報價',
    /** 홉스굴 상품 전부 — 상품 목록(/products)과 같은 순서. 배지는 상품 정보에서 읽는다. img 는 시안에 사진이 있던 2개만, 나머지는 상품 대표 사진. */
    items: [
        { id: 'prod-1797916000001', tags: ['專屬包團', '7天6夜'], h: '庫蘇古爾湖與\n大自然之旅', route: ['烏蘭巴托', '額爾登特', '庫蘇古爾湖', '額爾登特', '特勒吉'], stay: '入住豪華蒙古包・飯店', img: 'https://mongolia-milkyway.com/api/images/products/709f4605-cb75-42a8-beb8-f1d1e28fef3e_v1_1123x794_320-640-960.webp' },
        { id: 'prod-1797916000002', tags: ['專屬包團', '7天6夜'], h: '庫蘇古爾湖與\n大自然之旅', route: ['烏蘭巴托', '額爾登特', '庫蘇古爾湖', '額爾登特', '特勒吉'], stay: '入住一般蒙古包・飯店' },
        { id: 'prod-1797916000003', tags: ['專屬包團', '8天7夜'], h: '庫蘇古爾湖＆\n特勒吉之旅', route: ['烏蘭巴托', '特勒吉', '額爾登特', '庫蘇古爾湖', '額爾登特', '烏蘭巴托'], stay: '入住豪華蒙古包・飯店', img: 'https://mongolia-milkyway.com/api/images/products/e7f1b579-b962-4261-848a-eeb8e33b3853_v1_1920x1275_320-640-960-1280.webp' },
        { id: 'prod-1797916000004', tags: ['專屬包團', '8天7夜'], h: '庫蘇古爾湖＆\n特勒吉之旅', route: ['烏蘭巴托', '特勒吉', '額爾登特', '庫蘇古爾湖', '額爾登特', '烏蘭巴托'], stay: '入住一般蒙古包・飯店' },
    ] as ThemeTour[],
};

export const KH_GALLERY: WhiteTheme['gallery'] = [
    {
        eyebrow: '清澈湖水與針葉林草原',
        title: 'Milkyway Mongolia 帶您看見\n與眾不同的藍，庫蘇古爾湖',
        text: '清澈見底的湖水，與馬兒吃草的湖畔草原。\n淺灘染成翡翠色，深處則是濃郁的藍。',
        wideFirst: true,
        cols: [
            [
                { img: 'clearwater', alt: '清澈見底的庫蘇古爾湖', h: [480, 254] },
                { img: 'flags', alt: '懸掛蒙古國旗的船與庫蘇古爾湖', pos: '62% center', h: [280, 148] },
                { img: 'ice', alt: '殘留春冰的庫蘇古爾湖畔', h: [340, 180] },
                { img: 'woodland', alt: '在森林彼端展開的庫蘇古爾湖', h: [300, 160] },
            ],
            [
                { img: 'meadow-fence', alt: '湖畔草原與木柵欄', h: [230, 122] },
                { img: 'shore', alt: '藍天下的庫蘇古爾湖畔', pos: 'center 80%', h: [440, 233] },
                { img: 'grazing', alt: '在湖畔草原吃草的馬群', pos: '60% 100%', h: [210, 111] },
                { img: 'reindeer-lakeside', alt: '佇立於湖畔森林的白色馴鹿', pos: '52% 60%', h: [256, 136] },
                { img: 'reindeer-pair', alt: '站在草原上的2頭馴鹿與查坦族帳篷', pos: '35% center', h: [250, 118] },
            ],
        ],
    },
    {
        eyebrow: '針葉林中的牧民',
        title: '去見見與馴鹿\n共同生活的查坦族',
        text: '在森林中飼養馴鹿、住在帳篷裡的人們。\n可近距離欣賞有白色馴鹿與犛牛的草原。',
        wideFirst: false,
        cols: [
            [
                { img: 'white', alt: '漫步水邊的白色馴鹿', pos: '70% center', h: [250, 118] },
                { img: 'tents', alt: '查坦族的帳篷與馬', pos: '47% 90%', h: [400, 212] },
                { img: 'herd', alt: '在草原上看顧馴鹿群的人們', pos: '32% center', h: [366, 194] },
            ],
            [
                { img: 'saddle', alt: '為馴鹿上鞍的查坦族人', h: [480, 254] },
                { img: 'walk', alt: '牽著馴鹿行走的查坦族人', h: [290, 154] },
                { img: 'yak', alt: '木圍欄旁的犛牛與牧民', pos: '45% center', h: [246, 130] },
            ],
        ],
    },
];

export const KH_END = { tours: '查看經典路線', line: 'LINE諮詢' };

export const KH_THEME: WhiteTheme = {
    dir: 'khuvsgul',
    anchor: 'hovs-tours',
    hero: KH_HERO,
    points: KH_POINTS,
    spots: KH_SPOTS,
    plays: KH_PLAYS,
    tours: KH_TOURS,
    gallery: KH_GALLERY,
    end: KH_END,
};
