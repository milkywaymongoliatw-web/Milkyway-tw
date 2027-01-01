import starryGer from '../../assets/quote/why-starry-ger.jpg';
import dunes from '../../assets/quote/hero-dunes.jpg';
import lake from '../../assets/quote/lake.jpg';
import steppeRide from '../../assets/quote/steppe-ride.jpg';
import gerCamp from '../../assets/quote/why-ger-camp.jpg';
import whiteStupa from '../../assets/quote/why-white-stupa.jpg';
import gerRiver from '../../assets/quote/ger-river.jpg';
import sunsetCamel from '../../assets/quote/why-sunset-camel.jpg';
import { LINE_URL } from '../common-shell/seed';

/* Photos and banners of the travel guide screens. */

/** Hero collage (PC) — our own photos. */
export const HERO_PHOTOS = [starryGer, lake, dunes, steppeRide];
export const HERO_MOBILE = starryGer;
export const MAGAZINE_HERO = gerCamp;

/** 「よく検索されるテーマ」: each runs a search on the guide screens. */
export const THEMES: Array<{ word: string; img: string }> = [
    { word: '銀河', img: starryGer },
    { word: '戈壁沙漠', img: dunes },
    { word: '庫蘇古爾', img: lake },
    { word: '蒙古包', img: gerCamp },
    { word: '騎馬', img: steppeRide },
    { word: '烏蘭巴托', img: whiteStupa },
];

/** Rotating banner at the bottom of the guide home. */
export type CtaKind = 'quote' | 'stars' | 'chat';
export const CTAS: Array<{ k: CtaKind; t: string; tags: string; img: string; href: string; external?: boolean }> = [
    { k: 'quote', t: '報價諮詢免費\n請告訴我們\n您希望的日期與人數', tags: '#專人諮詢OK #客製化', img: gerRiver, href: '/custom-estimate' },
    { k: 'stars', t: '繁星灑落，\n走進蒙古的夜晚\n查看銀河行程', tags: '#銀河 #住蒙古包 #大自然', img: starryGer, href: `/products?q=${encodeURIComponent('銀河')}` },
    { k: 'chat', t: '有問題請用LINE詢問\n由專人\n為您解答', tags: '#LINE諮詢 #專人服務', img: sunsetCamel, href: LINE_URL, external: true },
];
