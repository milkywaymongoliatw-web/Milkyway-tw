/**
 * テーマ別ページ(/theme/<slug>) — 2026-12-17 SEO.
 * 「星空」「テレルジ」のように目的・地名で探す人の受け皿。ツアーと記事は手で選ぶ(DB は変えない)。
 * 서버(functions/[[path]].ts · sitemap.xml.ts)와 화면(src/pages/ThemePage.tsx)이 같이 쓴다.
 */
import { CATEGORY_SEO } from './categorySeo';
import { CENTRAL_HERO, CENTRAL_POINTS, CENTRAL_TOURS } from './centralTheme';
import { GOBI_HERO, GOBI_POINTS, GOBI_TOURS } from './gobiTheme';
import { HORSE_HERO, HORSE_POINTS, HORSE_TOURS } from './horseTheme';
import { KH_HERO, KH_POINTS, KH_TOURS } from './khuvsgulTheme';

export interface TourTheme {
    slug: string;
    /** 短い呼び名(パンくず・他テーマへのリンク) */
    label: string;
    h1: string;
    /** <title>(「 | Milkyway Mongolia」は付けない) */
    title: string;
    /** meta description */
    description: string;
    lead: string;
    points: Array<{ h: string; t: string }>;
    productIds: string[];
    /** 関連記事(マガジンの英語スラッグ。スラッグのない記事は ID) */
    articles: string[];
    /** ツアーがないテーマの案内 */
    noTourNote?: string;
}

export const TOUR_THEMES: TourTheme[] = [
    {
        slug: 'milky-way',
        label: '星空・銀河',
        h1: '在蒙古觀賞星空・銀河的行程',
        title: '蒙古星空・銀河行程｜蒙古包外的滿天繁星',
        description: '在蒙古國的草原與沙漠，清晰觀賞銀河的蒙古星空行程。6～9月的新月前後是最佳觀賞期。專屬導遊隨行，含全部餐食與蒙古包住宿。同時介紹最佳觀賞日曆與拍攝技巧。',
        lead: '在城市燈光照不到的草原與沙漠，入夜後銀河就在蒙古包外展開。空氣乾燥清澈的蒙古，是觀星之旅的理想去處。',
        points: [
            { h: '最佳觀賞期為6～9月的新月前後', t: '選擇月光較弱的夜晚，銀河看得最清楚。挑選日程時，請參考日曆文章。' },
            { h: '入住蒙古包，夜晚直接走進星空', t: '每個行程都入住草原或沙漠的蒙古包營地。晚餐後只要走到戶外，就是滿天繁星。' },
            { h: '想看沙漠星空，就去戈壁', t: '遠離人煙的戈壁沙漠，繁星一路綿延至地平線。推薦給天數較充裕的您。' },
        ],
        productIds: [
            'prod-1771904050522', 'prod-1773292439567', 'prod-1772687629599', 'prod-1774837755080',
            'prod-1780986540559', 'prod-1779090515350',
        ],
        articles: ['how-to-see-milky-way-mongolia', 'milky-way-calendar-2026-summer', 'mongolia-photography-drone-guide'],
    },
    {
        slug: 'terelj',
        label: '特勒吉',
        h1: '前往特勒吉國家公園的蒙古行程',
        title: '特勒吉國家公園旅遊｜蒙古包住宿・騎馬・烏龜岩',
        description: '造訪鄰近烏蘭巴托的特勒吉國家公園的蒙古行程。與專屬導遊一同走訪烏龜岩、阿里亞巴爾寺，體驗草原騎馬與蒙古包住宿。有不同天數的行程可供選擇。',
        lead: '特勒吉國家公園可從烏蘭巴托乘車前往，是最容易親近的大自然。奇岩連綿的山間草原遼闊，短天數也能遇見道地的蒙古風景。',
        points: [
            { h: '烏龜岩與阿里亞巴爾寺', t: '龜形巨岩與建於山坡上的寺院，是特勒吉的代表看點。' },
            { h: '第一次也能騎的草原騎馬', t: '由專屬導遊隨行，第一次騎馬也安心。' },
            { h: '短假期也方便前往', t: '4天3夜起可供選擇，也有在戈壁沙漠行程最後順道造訪的方案。' },
        ],
        productIds: [
            'prod-1771904050522', 'prod-1773292439567', 'prod-1772687629599', 'prod-1774837755080',
            'prod-1775007433482', 'prod-1783405016600', 'prod-1779090515350',
        ],
        articles: ['terelj-national-park-guide', 'terelj-mini-gobi-5-days', 'mongolia-trekking-hiking-guide'],
    },
    {
        slug: 'khuvsgul',
        label: '庫蘇古爾湖',
        h1: KH_HERO.title,
        title: '庫蘇古爾湖旅遊行程｜湖畔蒙古包・馴鹿・騎馬',
        description: '前往蒙古國北部庫蘇古爾湖的私人包團行程。從湖畔蒙古包住宿、與馴鹿共同生活的牧民、遊船與獨木舟，到夜空銀河。由專屬導遊與專車帶您暢遊，可依天數選擇行程。',
        lead: KH_HERO.sub,
        points: KH_POINTS.items.map((p) => ({ h: p.h.replace('\n', ''), t: p.t.join('') })),
        productIds: KH_TOURS.items.map((t) => t.id),
        articles: ['khuvsgul-trip-1-mini-gobi-orkhon', 'khuvsgul-trip-2-tsenkher-hot-spring', 'khuvsgul-trip-3-lake-ger-reindeer'],
        noTourNote: '庫蘇古爾湖之旅可依您希望的日程與人數規劃行程。歡迎先從免費報價開始諮詢。',
    },
    {
        // カテゴリーページ(/category/gobi-desert)の代わりも務める — 「ゴビ砂漠ツアー」で探す人もここへ来る(categoryThemes.ts)
        slug: 'gobi',
        label: '戈壁沙漠',
        h1: GOBI_HERO.title,
        title: '戈壁沙漠旅遊行程｜洪戈爾沙丘・巴彥扎格・約林峽谷',
        description: '由專屬導遊與專車帶您暢遊的戈壁沙漠行程與看點介紹。以地圖與照片介紹洪戈爾沙丘、紅色斷崖巴彥扎格、殘留冰層的約林峽谷與查干蘇瓦爾加。還有騎駱駝、滑沙與銀河之夜。',
        lead: GOBI_HERO.sub,
        points: GOBI_POINTS.items.map((p) => ({ h: p.h.replace('\n', ''), t: p.t.join('') })),
        productIds: GOBI_TOURS.items.map((t) => t.id),
        articles: ['gobi-desert-tour-guide', 'gobi-desert-tour-day1-2-tsagaan-suvarga'],
    },
    {
        // カテゴリーページ(/category/central-mongolia)の代わりも務める(categoryThemes.ts)
        slug: 'central-mongolia',
        label: '中央蒙古',
        h1: CENTRAL_HERO.title,
        title: '中央蒙古旅遊行程｜哈拉和林・曾赫爾溫泉・特勒吉',
        description: '由專屬導遊與專車帶您暢遊的中央蒙古行程與看點介紹。以地圖與照片介紹森林露天溫泉曾赫爾溫泉、古都哈拉和林的額爾德尼召寺、迷你戈壁艾森塔薩爾海與特勒吉國家公園。',
        lead: CENTRAL_HERO.sub,
        points: CENTRAL_POINTS.items.map((p) => ({ h: p.h.replace('\n', ''), t: p.t.join('') })),
        productIds: CENTRAL_TOURS.items.map((t) => t.id),
        articles: ['karakoram-central-mongolia-guide', 'mongolia-hot-springs-tsenkher-guide', 'terelj-national-park-guide'],
    },
    {
        // カテゴリーページ(/category/horse-riding-tour)の代わりも務める。検索で狙う「モンゴル乗馬旅行」の文言はそのまま引き継ぐ
        slug: 'horse-riding',
        label: '騎馬',
        h1: HORSE_HERO.title,
        title: CATEGORY_SEO['horse-riding-tour'].title,
        description: CATEGORY_SEO['horse-riding-tour'].description,
        lead: HORSE_HERO.sub,
        points: HORSE_POINTS.items.map((p) => ({ h: p.h.replace('\n', ''), t: p.t.join('') })),
        productIds: [HORSE_TOURS.feature, ...HORSE_TOURS.items].map((t) => t.id),
        articles: ['mongolia-horse-riding-guide', 'terelj-national-park-guide', 'terelj-mini-gobi-5-days'],
    },
    {
        slug: 'naadam',
        label: '那達慕大會',
        h1: '配合那達慕大會的蒙古旅行',
        title: '那達慕大會旅遊行程｜賽馬・摔跤・射箭',
        description: '每年7月11日～13日舉行的蒙古最大慶典「那達慕」。為您介紹賽馬・摔跤・射箭的看點，以及配合慶典的行程安排方式。那達慕期間的行程通常於2個月前截止報名。',
        lead: '那達慕是每年7月11日～13日舉行的蒙古最大慶典。期間進行賽馬・摔跤・射箭的「男子三項競技」，也已列入聯合國教科文組織無形文化遺產。',
        points: [
            { h: '一次欣賞三項競技', t: '孩子們騎乘的草原賽馬、身穿傳統服飾對戰的摔跤，以及較量準度的射箭，每一項都精彩可期。' },
            { h: '請盡早預約', t: '那達慕期間的行程通常於2個月前截止報名。計畫7月旅行的您，請盡早與我們洽詢。' },
            { h: '與草原之旅結合', t: '在慶典前後安排草原蒙古包住宿或騎馬，就能完整享受夏日蒙古。' },
        ],
        productIds: [],
        articles: ['naadam-festival-mongolia-guide', 'mongolia-best-season'],
        noTourNote: '配合那達慕的旅程，可依您希望的日程與人數規劃行程。歡迎先從免費報價開始諮詢。',
    },
    {
        slug: 'winter',
        label: '冬季蒙古',
        h1: '冬季蒙古旅行',
        title: '蒙古冬天旅遊｜冰上慶典・雪原・蒙古新年',
        description: '10～4月的冬季蒙古旅行。白雪覆蓋的草原、結冰湖面上的慶典、蒙古農曆新年「白月」。同時介紹如何因應可能低於−20℃的冬季穿著與活動安排。',
        lead: '白雪覆蓋的草原、結冰的河流、澄澈的藍天。在冬季蒙古，能遇見與夏天截然不同的景色與寧靜。旅客較少，也是冬季獨有的特色。',
        points: [
            { h: '冬季行程為10～4月', t: '最低氣溫有時會低於−20℃。需準備厚羽絨衣、防寒靴等完善的禦寒裝備。' },
            { h: '冬季限定活動', t: '1～2月左右有蒙古農曆新年「白月」，3月上旬則在北部的庫蘇古爾湖舉行冰上慶典(日期每年不同)。' },
            { h: '依您的需求規劃', t: '天數與目的地都會妥善安排，讓不習慣寒冷的您也不會太吃力。' },
        ],
        productIds: [],
        articles: ['mongolia-winter-travel-guide', 'mongolia-best-season'],
        noTourNote: '冬季旅程可依您希望的日程與人數規劃行程。歡迎先從免費報價開始諮詢。',
    },
];

export const themePath = (slug: string) => `/theme/${slug}`;
export const findTheme = (slug: string | undefined) => TOUR_THEMES.find((t) => t.slug === slug);
