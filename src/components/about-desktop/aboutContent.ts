import heroImg from '../../assets/about/about-hero.webp';
import nightImg from '../../assets/about/about-night.webp';
import point1Img from '../../assets/about/about-point-1.webp';
import point2Img from '../../assets/about/about-point-2.webp';
import point3Img from '../../assets/about/about-point-3.webp';
import team1Img from '../../assets/about/about-team-1.webp';
import team2Img from '../../assets/about/about-team-2.webp';
import team3Img from '../../assets/about/about-team-3.webp';

/**
 * 会社案内 (/about) — copy and data shared by the PC and mobile screens.
 * The Japanese text is the owner's company introduction, kept verbatim from the
 * Claude Design source; do not reword it.
 */

export interface AboutImage {
    src: string;
    alt: string;
    /** Intrinsic size of the file, so the browser can reserve the box before it loads. */
    width: number;
    height: number;
}

export const ABOUT_HERO_IMAGE: AboutImage = {
    src: heroImg,
    alt: '在成吉思汗騎馬雕像前擺姿勢合影的蒙古旅遊團員',
    width: 680,
    height: 382,
};

export const ABOUT_BAND_IMAGE: AboutImage = {
    src: nightImg,
    alt: '蒙古草原與森林間並排的傳統住居蒙古包',
    width: 1200,
    height: 801,
};

export const ABOUT_COPY = {
    heroEyebrow: 'ABOUT US',
    heroLines: ['蒙古當地的旅行社', '「Milkyway Mongolia」'],
    scrollHint: 'SCROLL',
    kicker: '蒙古銀河｜蒙古當地的旅行社',
    philosophyGhost: 'PHILOSOPHY',
    philosophyTitle: '#旅遊理念是？',
    philosophyBody: [
        '不只是單純觀光，而是用全身感受蒙古大自然的特別體驗。',
        '讓您暫離疲憊的日常，在蒙古的大自然中發現全新的自己。',
    ],
    bandText:
        '只有當地人才知道、最有蒙古味的景點與套裝行程，搭配貼近旅客感受的行程安排，為您提供別處沒有的旅遊規劃。',
    valuesTitle: '#旅遊價值觀是？',
    valuesBody: '我們將旅客的安全與便利放在第一位，為了讓您獲得最高的滿意度而全力以赴。',
    promiseEyebrow: 'OUR PROMISE',
    promiseTitle: '我們的3大堅持',
    ctaEyebrow: 'CUSTOM TOUR',
    /** One entry per phrase, so a narrow box breaks the heading at the comma. */
    ctaTitle: ['專屬於您的蒙古之旅，', '與當地團隊一起規劃'],
    ctaQuote: '報價',
    ctaTours: '查看行程',
    ctaLine: 'LINE諮詢',
} as const;

/** Decorative words of the flowing band under the hero (hidden from assistive tech). */
export const ABOUT_MARQUEE = ['MONGOLIA', 'MILKY WAY', 'NOMAD', 'STEPPE', 'GOBI', 'STARLIGHT'] as const;

export interface AboutMember {
    no: string;
    name: string;
    role: string;
    image: AboutImage;
}

export const ABOUT_TEAM: AboutMember[] = [
    { no: '01', name: 'Bilguun', role: '代表', image: { src: team1Img, alt: '代表 Bilguun', width: 776, height: 764 } },
    { no: '02', name: 'Gantuu', role: '副代表', image: { src: team2Img, alt: '副代表 Gantuu', width: 768, height: 776 } },
    { no: '03', name: 'Bolor', role: '旅遊設計師', image: { src: team3Img, alt: '旅遊設計師 Bolor', width: 776, height: 437 } },
];

export interface AboutPoint {
    no: string;
    /** Heading, one entry per rising line. */
    title: string[];
    body: string[];
    image: AboutImage;
    /** PC: photo on the right, wiped in from the right edge. */
    flip: boolean;
}

export const ABOUT_POINTS: AboutPoint[] = [
    {
        no: '01',
        title: ['蒙古旅遊行程，', '就該由蒙古人來規劃。'],
        body: [
            '我們是由畢業於韓國飯店管理系、定居蒙古的代表與副代表一家人創立的蒙古旅行社！',
            '只有當地人才知道、最有蒙古味的景點，搭配貼近旅客感受的行程安排，為您規劃獨一無二的旅程。',
        ],
        image: { src: point1Img, alt: '在蒙古草原享受騎馬行程的旅客', width: 1080, height: 1080 },
        flip: false,
    },
    {
        no: '02',
        title: ['實惠的價格最重要。'],
        body: [
            '我們是完全由當地人經營的旅行社，省去大型旅行社的中間環節，減輕旅客不必要的手續費負擔。',
            '旅行就該是純粹的旅行。NO購物、NO自費項目，旅途中不會產生額外的自費費用。',
        ],
        image: { src: point2Img, alt: '用計算機計算旅遊費用的情景', width: 1128, height: 752 },
        flip: true,
    },
    {
        no: '03',
        title: ['關於蒙古旅遊，', '我們要打破刻板印象。'],
        body: [
            '和牧民一起騎馬！住進傳統住居蒙古包！體驗這一切的同時！連飯店度假也能一次滿足！',
            '旅程以傳統蒙古包體驗、乾淨有質感的住宿、舒適的車輛，以及清爽美味的餐廳為主！',
        ],
        image: { src: point3Img, alt: '乾淨寬敞的飯店客房', width: 1128, height: 750 },
        flip: false,
    },
];

export interface AboutStar {
    left: number;
    top: number;
    size: number;
    /** Twinkle duration / start offset in seconds. */
    duration: number;
    delay: number;
}

/** The 16 twinkling dots over the hero photo (same positions and timing as the design). */
export const ABOUT_STARS: AboutStar[] = Array.from({ length: 16 }, (_, i) => ({
    left: (11 + i * 37) % 100,
    top: (7 + i * 53) % 70,
    size: 2 + (i % 3),
    duration: 2.4 + (i % 4) * 0.7,
    delay: Number((i * 0.37).toFixed(2)),
}));
