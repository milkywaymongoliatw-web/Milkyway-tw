import type { SceneDay } from '../../scenes/types';
import type { DesignTemplateField } from '../../types';
import type { CourseDay, PlaceCard } from './facts';
import photoFile from './regionPhotos.json';

/**
 * 고비사막 · 홉스굴 · 승마 — 중앙몽골 공통 상세(pc.json · mobile.json)와 같은 배치에 글 · 사진 · 지도만 지역에 맞게 바꾼다(2026-12-23 오너 요청).
 *   고비    = 아티팩트 「고비사막 공통 (일본어)」 페이지의 글 · 사진 · 지도 그대로(상품마다 다른 방문지 · 숙소만 일정에서)
 *   홉스굴  = 고비와 같은 방식. 숙소(고급 게르 · 일반 게르) · 현지 출발 · 식사 · 체험은 상품 일정에서 가려낸다
 *   승마    = 일정에 장면이 없어 정해 둔 코스(RIDING_DAYS)를 쓴다
 * swaps 의 앞 글은 두 보드에 똑같이 들어 있어야 한다 — 시안 보드를 고치면 scripts/check-region-text.mjs 로 확인할 것.
 */
export type RegionId = 'gobi' | 'khuvsgul' | 'riding';
type Side = 'left' | 'right' | 'top' | 'bottom';
interface Stop { label: string[]; at: [number, number]; side: Side }
interface Activity { img: string; title: string; text: string }
/** 사진 칸 바꾸기: 설명(alt) · 사진 위치 */
interface Slot { alt?: string; pos?: string; key?: string }
export interface RegionView {
    days: CourseDay[];
    general: string;
    luxury: string;
    hotel: boolean;
    /** 첫날 호텔이 3성급인 상품(실속형) — 시안의 4성급 호텔 사진 · 이름을 쓰지 않는다 */
    hotel3?: boolean;
    opening: string;
    lead: string[];
    placesTitle: string;
    places: PlaceCard[];
    activities: Activity[];
    map: { view: string; stops: { stop: Stop; num: string }[]; path: [number, number][] };
    swaps: [string, string][];
    slots: Record<string, Slot>;
    /** 코스 목록의 동그라미 — 고비 시안은 숫자만 */
    plainNumber: boolean;
}

const IMG = '/img/region/';
/* ── 지역마다 다른 사진 칸 기본값 ── */
const GOBI: Record<string, string> = {
    ph_9884aa: '/img/central/common/8087c2-1080.webp',
    ph_8087c2: `${IMG}gobi-yol-walk-1400.webp`,
    ph_2ea288_brand: `${IMG}gobi-camp-1400.webp`,
    route_bg: `${IMG}gobi-route-1400.webp`,
    closing: `${IMG}gobi-closing-1400.webp`,
    r_baga: `${IMG}gobi-baga-1400.webp`,
    r_yolyn: `${IMG}gobi-yolyn-1400.webp`,
    r_khongor: `${IMG}gobi-khongor-1400.webp`,
    r_bayanzag: `${IMG}gobi-bayanzag-1400.webp`,
    r_redcliff: `${IMG}gobi-redcliff-1400.webp`,
    r_suvarga: `${IMG}gobi-suvarga-1400.webp`,
    r_camel: `${IMG}gobi-camel-1400.webp`,
    r_sled: `${IMG}gobi-sled-1080.webp`,
    r_horses: `${IMG}gobi-horses-1400.webp`,
    r_stroll: `${IMG}gobi-stroll-1400.webp`,
    r_duneroad: `${IMG}gobi-duneroad-1400.webp`,
    moment1: `${IMG}gobi-lookout-1400.webp`,
    moment2: `${IMG}gobi-valley-1400.webp`,
    moment4: `${IMG}gobi-bayanzag-1400.webp`,
    moment7: `${IMG}gobi-ice-1400.webp`,
    moment8: `${IMG}gobi-clifftop-1333.webp`,
    moment10: `${IMG}gobi-sunset-1400.webp`,
};
const KHUVSGUL: Record<string, string> = {
    ph_9884aa: `${IMG}khuvsgul-flags-1400.webp`,
    ph_8087c2: `${IMG}khuvsgul-herd-1400.webp`,
    ph_2ea288_brand: `${IMG}khuvsgul-woodland-1400.webp`,
    ph_542bc9: `${IMG}khuvsgul-main-milkyway-1200.webp`,
    route_bg: `${IMG}khuvsgul-taiga-1354.webp`,
    closing: `${IMG}khuvsgul-flowers-1200.webp`,
    r_khushuur: '/api/images/designs/centralcommon/512594b3-16bdc714.webp',
    r_erdenet: `${IMG}khuvsgul-erdenet-palace-wide-1290.webp`,
    r_ub: '/api/images/designs/central/dd74beb9-bf21e900.webp',
    r_lake: `${IMG}khuvsgul-clearwater-1400.webp`,
    r_lake2: `${IMG}khuvsgul-hill-1400.webp`,
    r_terkhiin: `${IMG}khuvsgul-terkh-white-wide-1290.webp`,
    r_khorgo: `${IMG}khuvsgul-terkh-khorgo-wide-1290.webp`,
    r_shine: `${IMG}khuvsgul-shine-river-wide-1290.webp`,
    r_uran: `${IMG}khuvsgul-uran-top-1290.webp`,
    r_uran_in: `${IMG}khuvsgul-uran-crater-wide-1290.webp`,
    r_bulgan: `${IMG}khuvsgul-uran-valley-860.webp`,
    r_meadow: `${IMG}khuvsgul-river-steppe-860.webp`,
    r_saridag: `${IMG}khuvsgul-saridag-wide-1290.webp`,
    r_ridge: `${IMG}khuvsgul-ridge-1400.webp`,
    r_boat: `${IMG}khuvsgul-boat-1400.webp`,
    r_kayak: `${IMG}khuvsgul-kayak-560.webp`,
    r_riding: `${IMG}khuvsgul-horses-1350.webp`,
    r_reindeer: `${IMG}khuvsgul-reindeer-1349.webp`,
    r_fire: `${IMG}khuvsgul-fire-1400.webp`,
    moment1: `${IMG}khuvsgul-reindeer-pair-1400.webp`,
    moment2: `${IMG}khuvsgul-shore-718.webp`,
    moment3: `${IMG}khuvsgul-walk-1350.webp`,
    moment4: `${IMG}khuvsgul-grazing-1400.webp`,
    moment5: `${IMG}khuvsgul-tents-1350.webp`,
    moment6: `${IMG}khuvsgul-saddle-1350.webp`,
    moment7: `${IMG}khuvsgul-horses-1350.webp`,
    moment8: `${IMG}khuvsgul-rock-1253.webp`,
    moment10: `${IMG}khuvsgul-taiga-1354.webp`,
};
const RIDING: Record<string, string> = {
    ph_9884aa: `${IMG}riding-waving-900.webp`,
    ph_8087c2: `${IMG}riding-trail-1100.webp`,
    ph_2ea288_brand: `${IMG}steppe-gers-1400.webp`,
    ph_542bc9: `${IMG}khuvsgul-main-milkyway-1200.webp`,
    route_bg: `${IMG}riding-grazing-1400.webp`,
    closing: `${IMG}riding-family-1400.webp`,
    r_river: `${IMG}riding-river-1400.webp`,
    r_steppe: `${IMG}riding-orkhon-1400.webp`,
    r_leading: `${IMG}riding-leading-1400.webp`,
    moment3: `${IMG}riding-deel-rider-1400.webp`,
    moment5: `${IMG}sunset-trees-1400.webp`,
    moment6: `${IMG}riding-foal-1400.webp`,
};
export const REGION_PHOTOS: Record<RegionId, Record<string, string>> = { gobi: GOBI, khuvsgul: KHUVSGUL, riding: RIDING };
/** 상품별 표지 — 중앙몽골 4개까지 17개 상품이 모두 다른 사진(2026-12-23 오너 요청) */
export const COVERS = photoFile.covers as Record<string, string>;
export const coversOf = (ids: string[]): Record<string, Record<string, string>> => Object.fromEntries(ids.map((id) => [id, { cover: COVERS[id] }]));

/** 중앙몽골 사진 칸 목록 → 지역 목록: 바뀐 기본값 + 지역에만 있는 칸, 그 지역에서 쓰지 않는 칸은 뺀다 */
const UNUSED = ['ph_f22cfc', 'ph_3d70d0', 'ph_4dad1f', 'ph_320f32', 'ph_43e510', 'ph_1c2e0b', 'ph_statue'];
const USES: Record<RegionId, string[]> = {
    gobi: [],
    khuvsgul: ['ph_f22cfc', 'ph_4dad1f', 'ph_320f32', 'ph_43e510', 'ph_1c2e0b'],
    riding: ['ph_statue'],
};
export function regionFields(id: RegionId, base: DesignTemplateField[], cover: string): DesignTemplateField[] {
    const own = { ...REGION_PHOTOS[id], cover };
    const kept = base.filter((f) => !UNUSED.includes(f.key) || USES[id].includes(f.key))
        .map((f) => (own[f.key as keyof typeof own] ? { ...f, label: f.key === 'cover' ? '표지 사진' : '사진 — 지역 사진', default: own[f.key as keyof typeof own] } : f));
    const more = Object.keys(own).filter((k) => !base.some((f) => f.key === k))
        .map((k) => ({ ...base[0], key: k, label: `사진 — ${k.replace(/^r_/, '')}`, section: k.endsWith('_brand') ? '브랜드' : '여행지', default: own[k as keyof typeof own] }));
    return [...kept, ...more];
}

/* ── 일정 ── */
interface Day { n: number; id: string; title: string; desc: string; stay: string }
const nights = (days: Day[], kind: RegExp) => {
    const ns = days.filter((d) => kind.test(d.stay)).map((d) => d.n);
    return ns.length ? `第${ns.join('・')}天` : '';
};
const daysOf = (scene: SceneDay[] | null | undefined, sample: Omit<Day, 'n'>[]): Day[] => (scene?.length
    ? scene.map((d) => ({ id: d.sceneId ?? '', title: d.values.title ?? '', desc: d.values.desc ?? '', stay: d.values.stay ?? '' }))
    : sample).map((d, i) => ({ ...d, n: i + 1 }));

/* 지도 좌표(760×450) — routes/autoRoute.ts 의 project() 로 구한 자리. 서로 붙은 곳만 조금 벌림 */
const STOPS: Record<string, Stop> = {
    ub: { label: ['烏蘭巴托'], at: [436, 192], side: 'left' },
    terelj: { label: ['特勒吉'], at: [459, 180], side: 'right' },
    baga: { label: ['巴嘎嘎茲林', '石林'], at: [424.6, 245.9], side: 'left' },
    yolyn: { label: ['約林峽谷'], at: [380.7, 336], side: 'bottom' },
    khongor: { label: ['洪戈爾', '沙丘'], at: [340.1, 327], side: 'left' },
    bayanzag: { label: ['巴彥扎格'], at: [372.5, 314.9], side: 'top' },
    suvarga: { label: ['查干', '蘇瓦爾加'], at: [420.1, 299.2], side: 'right' },
    erdenet: { label: ['額爾登特'], at: [380.5, 154], side: 'top' },
    lake: { label: ['庫蘇古爾湖'], at: [299, 87], side: 'right' },
    elsen: { label: ['迷你戈壁沙漠'], at: [370, 210.9], side: 'bottom' },
    tsenkher: { label: ['曾赫爾溫泉'], at: [327.3, 215.3], side: 'bottom' },
    terkhiin: { label: ['特爾欣', '查干湖'], at: [284.1, 182.1], side: 'bottom' },
    shine: { label: ['新伊德爾'], at: [281, 156.5], side: 'right' },
    bulgan: { label: ['布爾干'], at: [366, 168], side: 'bottom' },
    uran: { label: ['烏蘭', '陶勒蓋火山'], at: [349, 155.5], side: 'left' },
    saridag: { label: ['霍里多爾', '薩里達格'], at: [284, 104], side: 'bottom' },
    statue: { label: ['成吉思汗雕像'], at: [456.5, 197.5], side: 'bottom' },
};
/** 장면 → 지도에 찍는 곳. 뒤에 ~ 가 붙은 곳은 지나가기만(번호 없음) */
const AT: Record<string, string[]> = {
    'central-ulaanbaatar': ['ub'], 'central-terelj': ['terelj'],
    'gobi-baga-gazriin': ['baga'], 'gobi-yolyn-am': ['yolyn'], 'gobi-khongoryn-els': ['khongor'], 'gobi-bayanzag': ['bayanzag'],
    'gobi-bayanzag-tsagaan': ['bayanzag', 'suvarga'], 'gobi-tsagaan-suvarga': ['suvarga'],
    'cs-khuvsgul-erdenet': ['erdenet'], 'cs-khuvsgul-erdenet-return': ['erdenet'], 'cs-khuvsgul-erdenet-train': ['erdenet'], 'cs-khuvsgul-reindeer-train': ['erdenet'],
    'cs-khuvsgul-lake-kayak': ['lake'], 'cs-khuvsgul-boat-riding': ['lake'], 'cs-khuvsgul-lake-boat': ['lake'], 'cs-khuvsgul-riding-khorkhog': ['lake'],
    'cs-khuvsgul-terelj-arrive': ['terelj'], 'cs-khuvsgul-terelj-day': ['terelj'], 'cs-khuvsgul-ub-return': ['ub'],
    'cs-khuvsgul-train-terelj-airport': ['ub~', 'terelj'],
    'cs-khuvsgul-elsen-arrive': ['elsen'], 'cs-khuvsgul-elsen-tsenkher': ['elsen', 'tsenkher'], 'central-tsenkher': ['tsenkher'],
    'cs-khuvsgul-terkhiin': ['terkhiin'], 'cs-khuvsgul-shine-ider': ['shine'],
    'cs-khuvsgul-bulgan-arrive': ['bulgan'], 'cs-khuvsgul-bulgan-uran': ['uran'], 'cs-khuvsgul-uran-buusiilei': ['uran'], 'cs-khuvsgul-khoridol-saridag': ['saridag'],
};
function mapOf(days: Day[], view: string, startUb: boolean): RegionView['map'] {
    // 온천 코스는 아래에 첸헤르 온천 이름이 있어 미니고비 이름을 오른쪽에
    const stopOf = (p: string): Stop => (p === 'elsen' && days.some((d) => AT[d.id]?.includes('tsenkher')) ? { ...STOPS[p], side: 'right' } : STOPS[p]);
    const seq = days.flatMap((d) => {
        const ps = AT[d.id] ?? (/ウランバートル|烏蘭巴托/.test(d.title) ? ['ub'] : []);
        return ps.map((p) => ({ p: p.replace('~', ''), n: p.endsWith('~') ? 0 : d.n }));
    });
    if (startUb) seq.unshift({ p: 'ub', n: 0 });
    const ids = [...new Set(seq.map((s) => s.p))];
    const stops = ids.map((p) => ({
        stop: stopOf(p),
        num: [...new Set(seq.filter((s) => s.p === p && s.n).map((s) => s.n))].join('・') || '起',
    }));
    return { view, stops, path: seq.filter((s, i) => i === 0 || s.p !== seq[i - 1].p).map((s) => STOPS[s.p].at) };
}

/* ── 모든 지역 공통 ── */
/** 게르 안 샤워가 없는 상품(일반 게르만) */
const NO_LUX: [string, string][] = [
    ['附淋浴與洗手間，<br>入住豪華蒙古包', '在旅客營地體驗<br>傳統蒙古包住宿'],
    ['身在草原中央，也有熱水淋浴。<br>不必擔心上廁所，安心入睡。', '在能感受牧民生活的傳統蒙古包，<br>只和自己的團隊同住。'],
    ['冷水澡和簡易廁所', '和陌生人同住一間'],
    ['擔心熱水與廁所', '擔心與人併房'],
    ['豪華蒙古包內就有<br>', '移動與住宿<br>'],
    ['熱水淋浴與坐式馬桶', '都只有您的團隊'],
    ['附淋浴的蒙古包、您團隊專屬的專車，', '傳統蒙古包、您團隊專屬的專車，'],
    ['data-on="b"', 'data-on="a"'],
];
/** 홉스굴만 고급 게르인 現地発着ツアー — 모든 밤에 샤워가 있다고 읽히지 않게 */
const LAKE_LUX: [string, string][] = [
    ['附淋浴與洗手間，<br>入住豪華蒙古包', '在庫蘇古爾湖<br>入住豪華蒙古包或木屋'],
    ['身在草原中央，也有熱水淋浴。<br>不必擔心上廁所，安心入睡。', '湖畔的豪華蒙古包，附淋浴與洗手間。<br>讓您好好消除移動的疲勞。'],
    ...NO_LUX.slice(2, 7),
];
const NO_SHABU: [string, string][] = [['涮涮鍋', '蒙古炸肉餅（Khuushuur）'], ['羊肉與蔬菜的清爽滋味', '蒙古式炸餃']];
const GEN_NOTE = '※ 曾赫爾溫泉等沒有豪華蒙古包的地區，<br>將入住一般蒙古包或木造小屋。';
const UB_DAY = { text: '在機場與導遊會合，於市區飯店好好休息。', img: 'ph_7db729', pos: '50% 40%' };
const AIRPORT_DAY = { title: '成吉思汗機場', text: '早餐後前往機場，為旅程畫下句點。', img: 'ph_1024ad', pos: '60% 60%' };
const COVER_TINT: [string, string] = ['rgba(0,26,42,.46) 36%,rgba(0,26,42,.18) 52%', 'rgba(0,26,42,.62) 34%,rgba(0,26,42,.34) 52%'];
const REVIEW: [string, string] = ['摘錄、翻譯自韓國官網的中央蒙古旅客評價', '摘錄、翻譯自韓國官網的中央蒙古行程旅客評價'];
const TERELJ_CARD: PlaceCard = { title: '特勒吉國家公園', text: '烏龜岩與草原、河流風光', img: 'ph_601ef6', pos: '50% 50%' };

/* ── 고비 ── */
const GOBI_AT: Record<string, { text: string; img: string; pos: string }> = {
    'gobi-baga-gazriin': { text: '漫步花崗岩岩山，享受營火與星空。', img: 'r_baga', pos: '50% 50%' },
    'gobi-yolyn-am': { text: '以騎馬與徒步探索「鷹谷」，晚餐享用石頭燜羊肉（Khorkhog）。', img: 'r_yolyn', pos: '40% 80%' },
    'gobi-khongoryn-els': { text: '在大沙丘騎雙峰駱駝、玩滑沙。', img: 'r_khongor', pos: '50% 50%' },
    'gobi-bayanzag': { text: '漫步於夕陽下紅得像燃燒的斷崖。', img: 'r_bayanzag', pos: '60% 50%' },
    'gobi-bayanzag-tsagaan': { text: '漫步紅色斷崖，再前往如大峽谷般的白色斷崖谷地。', img: 'r_suvarga', pos: '50% 60%' },
    'gobi-tsagaan-suvarga': { text: '漫步如大峽谷般的白色斷崖谷地。', img: 'r_suvarga', pos: '50% 60%' },
    'central-terelj': { text: '走訪烏龜岩與阿里亞巴爾寺，在草原上騎馬。', img: 'ph_601ef6', pos: '50% 50%' },
};
const GOBI_CARDS: [string, PlaceCard][] = [
    ['khongor', { title: '洪戈爾沙丘', text: '長約100km、最高達300m的沙丘', img: 'r_khongor', pos: '50% 60%' }],
    ['yolyn', { title: '約林峽谷', text: '夏天仍有殘冰的「鷹谷」', img: 'r_yolyn', pos: '50% 70%' }],
    ['bayanzag', { title: '巴彥扎格', text: '夕陽映照下如火燃燒的斷崖', img: 'r_redcliff', pos: '50% 50%' }],
    ['suvarga', { title: '查干蘇瓦爾加', text: '被譽為「蒙古大峽谷」的白色斷崖', img: 'r_suvarga', pos: '50% 60%' }],
    ['baga', { title: '巴嘎嘎茲林石林', text: '矗立草原的花崗岩', img: 'r_baga', pos: '50% 50%' }],
    ['terelj', TERELJ_CARD],
];
const scenes = (list: [string, string, string][]) => list.map(([id, title, stay]) => ({ id, title, desc: '', stay }));
const GOBI_SAMPLE = scenes([
    ['central-ulaanbaatar', '烏蘭巴托', '四星級飯店'], ['gobi-baga-gazriin', '巴嘎嘎茲林石林', '一般蒙古包'], ['gobi-yolyn-am', '約林峽谷', '豪華蒙古包'],
    ['gobi-khongoryn-els', '洪戈爾沙丘', '豪華蒙古包'], ['gobi-bayanzag', '巴彥扎格', '豪華蒙古包'], ['central-terelj', '特勒吉國家公園', '豪華蒙古包'], ['central-airport', '機場', ''],
]);
function gobi(scene: SceneDay[] | null | undefined): RegionView {
    const src = daysOf(scene, GOBI_SAMPLE);
    const visits = new Set(src.flatMap((d) => AT[d.id] ?? []));
    const days = src.map((d): CourseDay => {
        const base = { n: d.n, place: null, stay: d.stay };
        if (d.id === 'central-airport') return { ...base, ...AIRPORT_DAY };
        if (d.n === 1) return { ...base, title: d.title, ...UB_DAY };
        const at = GOBI_AT[d.id];
        return { ...base, title: d.title, text: at?.text ?? '市區觀光與購物，晚餐享用涮涮鍋。', img: at?.img ?? 'ph_7db729', pos: at?.pos ?? '50% 40%' };
    });
    return {
        days, general: '巴嘎嘎茲林石林', luxury: '戈壁的旅客營地', hotel: true,
        opening: '從峽谷到沙漠，',
        lead: ['從峽谷騎馬，到沙丘騎駱駝。', '依序走訪岩山、峽谷、沙漠與紅色斷崖。'],
        placesTitle: '沙丘、峽谷，還有紅色斷崖',
        places: GOBI_CARDS.filter(([p]) => visits.has(p)).map(([, c]) => c),
        activities: [
            { img: 'r_camel', title: '騎駱駝漫遊', text: '與雙峰駱駝悠閒同行' },
            { img: 'r_sled', title: '滑沙', text: '從大沙丘一路滑下' },
            { img: 'r_horses', title: '峽谷騎馬', text: '騎馬走進「鷹谷」' },
            { img: 'r_stroll', title: '夕陽漫步', text: '染上橘紅色的時刻' },
            { img: 'ph_379453', title: '營火', text: '在星空下圍著營火' },
        ],
        map: mapOf(src, '235 146 338 222', false),
        swaps: [
            COVER_TINT, REVIEW,
            ['MILKY WAY SUMMER ADVENTURE', 'MILKY WAY GOBI ADVENTURE'], ['Milkyway Mongolia夏季之旅', 'Milkyway Mongolia戈壁之旅'],
            ['中央蒙古<br>', '戈壁沙漠<br>'], ['NEW SUMMER ROUTE', 'GOBI ROUTE'], ['夏季路線一目了然', '戈壁路線一目了然'],
            ['在中央蒙古遇見的風景', '在戈壁沙漠遇見的風景'],
            ['rgba(0,40,36,.7),rgba(0,40,36,.58) 55%,rgba(0,40,36,.7)', 'rgba(0,40,36,.74),rgba(0,40,36,.56) 55%,rgba(0,40,36,.5)'],
            [GEN_NOTE, '※ 巴嘎嘎茲林石林入住一般蒙古包。'],
        ],
        slots: {
            ph_9884aa: { alt: '在沙丘騎駱駝揮手的團體', pos: '50% 74%' }, ph_8087c2: { alt: '走向約林峽谷的旅客', pos: '50% 82%' },
            ph_2ea288_brand: { alt: '沙丘腳下的蒙古包', pos: '70% 88%' }, route_bg: { pos: '50% 60%' }, closing: { alt: '雲層下遼闊的洪戈爾沙丘', pos: '50% 50%' },
            moment1: { alt: '站在巴彥扎格斷崖上的旅客', pos: '24% 60%' }, moment2: { alt: '走在綠色谷地的旅客' }, moment4: { alt: '藍天下的巴彥扎格', pos: '40% 60%' },
            moment7: { alt: '約林峽谷的冰', pos: '78% 50%' }, // 절벽 사진은 차강 소브라가 — 그곳에 가지 않는 상품은 모래언덕 길
            moment8: visits.has('suvarga') ? { alt: '在斷崖邊高舉雙手的旅客', pos: '50% 34%' } : { key: 'r_duneroad', alt: '通往沙丘的草原小路', pos: '50% 60%' }, moment10: { alt: '佇立晚霞前的兩人', pos: '40% 60%' },
        },
        plainNumber: true,
    };
}

/* ── 홉스굴 ── */
const KH_IMG: Record<string, [string, string]> = {
    'cs-khuvsgul-erdenet': ['r_erdenet', '50% 60%'], 'cs-khuvsgul-erdenet-return': ['r_meadow', '50% 60%'], 'cs-khuvsgul-erdenet-train': ['r_erdenet', '50% 60%'], 'cs-khuvsgul-reindeer-train': ['r_reindeer', '70% 60%'],
    'cs-khuvsgul-lake-kayak': ['r_lake', '50% 50%'], 'cs-khuvsgul-boat-riding': ['r_boat', '50% 60%'], 'cs-khuvsgul-lake-boat': ['r_boat', '50% 60%'], 'cs-khuvsgul-riding-khorkhog': ['r_riding', '50% 60%'],
    'cs-khuvsgul-terelj-arrive': ['ph_601ef6', '50% 50%'], 'cs-khuvsgul-terelj-day': ['ph_601ef6', '50% 50%'], 'cs-khuvsgul-train-terelj-airport': ['ph_601ef6', '50% 50%'],
    'cs-khuvsgul-ub-return': ['r_ub', '50% 60%'], 'cs-khuvsgul-elsen-arrive': ['ph_43e510', '60% 60%'], 'cs-khuvsgul-elsen-tsenkher': ['ph_1c2e0b', '50% 60%'], 'central-tsenkher': ['ph_f22cfc', '50% 70%'],
    'cs-khuvsgul-terkhiin': ['r_terkhiin', '50% 60%'], 'cs-khuvsgul-shine-ider': ['r_shine', '50% 60%'], 'cs-khuvsgul-bulgan-arrive': ['r_bulgan', '50% 60%'], 'cs-khuvsgul-bulgan-uran': ['r_uran', '50% 60%'],
    'cs-khuvsgul-uran-buusiilei': ['r_uran', '50% 60%'], 'cs-khuvsgul-buusiilei-trek': ['r_meadow', '50% 60%'], 'cs-khuvsgul-khoridol-saridag': ['r_saridag', '50% 50%'],
};
const KH_CARD: Record<string, PlaceCard> = {
    lake: { title: '庫蘇古爾湖', text: '被譽為「蒙古藍珍珠」的清澈湖泊', img: 'r_lake2', pos: '50% 60%' },
    reindeer: { title: '馴鹿牧民', text: '在森林與馴鹿共同生活的人們', img: 'r_reindeer', pos: '78% 50%' },
    terelj: TERELJ_CARD,
    erdenet: { title: '額爾登特', text: '與銅礦山一同成長的北方城市', img: 'r_erdenet', pos: '50% 60%' },
    elsen: { title: '迷你戈壁沙漠', text: '艾森塔薩爾海的沙丘', img: 'ph_320f32', pos: '50% 60%' },
    tsenkher: { title: '曾赫爾溫泉', text: '森林裡的天然溫泉', img: 'ph_4dad1f', pos: '50% 60%' },
    terkhiin: { title: '特爾欣查干湖', text: '火山噴發造就的白湖', img: 'r_terkhiin', pos: '50% 60%' },
    shine: { title: '新伊德爾', text: '依傍草原與河流的小村莊', img: 'r_shine', pos: '50% 60%' },
    uran: { title: '烏蘭陶勒蓋火山', text: '沉睡的草原火山', img: 'r_uran', pos: '50% 80%' },
    saridag: { title: '霍里多勒薩里達格', text: '國家保護的北方山脈', img: 'r_saridag', pos: '50% 50%' },
};
const KH_DO: Record<string, Activity> = {
    kayak: { img: 'r_kayak', title: '獨木舟', text: '悠遊清澈湖面' },
    boat: { img: 'r_boat', title: '湖上遊船', text: '迎著湖風' },
    riding: { img: 'r_riding', title: '湖畔騎馬', text: '騎馬走過湖邊草原' },
    reindeer: { img: 'ph_8087c2', title: '拜訪馴鹿牧民', text: '拜訪與馴鹿共同生活的家庭' },
    fire: { img: 'r_fire', title: '營火', text: '湖畔之夜圍著營火' },
    camel: { img: 'ph_1c2e0b', title: '騎駱駝', text: '沿著沙漠悠閒漫步' },
    hotspring: { img: 'ph_4dad1f', title: '森林溫泉', text: '在天然溫泉暖身的夜晚' },
    khorgo: { img: 'r_khorgo', title: '火山健行', text: '登上霍爾戈火山頂' },
    uran: { img: 'r_uran_in', title: '火山健行', text: '走向烏蘭陶勒蓋火山口' },
    trek: { img: 'r_ridge', title: '秘境健行', text: '走進霍里多勒薩里達格山脈' },
};
interface Kind { opening: string; does: string; via: string; title: string; cards: string[]; act: string[]; view: string }
const KH_KIND: Record<'lake' | 'mini' | 'hotspring' | 'trek', Kind> = {
    lake: { opening: '從藍色湖泊到草原，', does: '從湖上獨木舟與遊船、湖畔騎馬，到拜訪馴鹿牧民。', via: '額爾登特、庫蘇古爾湖、特勒吉', title: '湖泊、森林，還有草原', cards: ['lake', 'reindeer', 'terelj', 'erdenet'], act: ['kayak', 'boat', 'riding', 'reindeer', 'fire'], view: '262 52 246 161.6' },
    mini: { opening: '從沙漠到藍色湖泊，', does: '從沙丘駱駝、火山健行，到湖上獨木舟與騎馬。', via: '迷你戈壁、烏蘭陶勒蓋火山、庫蘇古爾湖、特勒吉', title: '沙丘、火山，還有藍色湖泊', cards: ['lake', 'elsen', 'uran', 'terelj'], act: ['camel', 'uran', 'kayak', 'riding', 'reindeer'], view: '252 66 258 169.5' },
    hotspring: { opening: '從溫泉到藍色湖泊，', does: '從森林天然溫泉、火山健行，到湖上遊船與騎馬。', via: '曾赫爾溫泉、特爾欣查干湖、庫蘇古爾湖、特勒吉', title: '溫泉、火山，還有藍色湖泊', cards: ['lake', 'terkhiin', 'tsenkher', 'elsen', 'shine', 'terelj'], act: ['camel', 'hotspring', 'khorgo', 'boat', 'riding'], view: '243 63 268 176' },
    trek: { opening: '從火山到藍色湖泊，', does: '從火山與山脈健行，到湖上獨木舟與騎馬。', via: '烏蘭陶勒蓋火山、霍里多勒薩里達格、庫蘇古爾湖、特勒吉', title: '火山、山脈，還有藍色湖泊', cards: ['lake', 'uran', 'saridag', 'terelj'], act: ['uran', 'trek', 'kayak', 'riding', 'reindeer'], view: '252 52 258 169.5' },
};
const KH_SAMPLE = scenes([
    ['central-ulaanbaatar', '烏蘭巴托', '四星級飯店'], ['cs-khuvsgul-erdenet', '額爾登特', '四星級飯店'], ['cs-khuvsgul-lake-kayak', '庫蘇古爾湖', '豪華蒙古包'],
    ['cs-khuvsgul-boat-riding', '庫蘇古爾湖', '豪華蒙古包'], ['cs-khuvsgul-erdenet-return', '額爾登特', '四星級飯店'], ['cs-khuvsgul-terelj-arrive', '特勒吉國家公園', '豪華蒙古包'], ['central-airport', '機場', ''],
]);
function khuvsgul(scene: SceneDay[] | null | undefined): RegionView {
    const src = daysOf(scene, KH_SAMPLE);
    const has = (id: string) => src.some((d) => d.id === id);
    const visits = new Set(src.flatMap((d) => AT[d.id] ?? []));
    const kind = KH_KIND[visits.has('tsenkher') ? 'hotspring' : visits.has('saridag') ? 'trek' : visits.has('elsen') ? 'mini' : 'lake'];
    // 1일차 아침에 출발하는 상품(공항 픽업 · 첫날 호텔 없음, 돌아오는 밤은 밤기차)
    const local = !has('central-ulaanbaatar');
    const khorkhog = has('cs-khuvsgul-terelj-arrive') || has('cs-khuvsgul-terelj-day') || has('cs-khuvsgul-riding-khorkhog');
    const shabu = !local || has('cs-khuvsgul-ub-return'); // 공항 픽업 상품은 도착일 저녁이 샤브샤브(19시까지 도착)
    const hotel3 = src.some((d) => d.id === 'central-ulaanbaatar' && /3つ星|三星級/.test(d.stay));
    const luxury = nights(src, /高級ゲル|豪華蒙古包/);
    const hotels = src.filter((d) => /エルデネト|額爾登特/.test(d.title) && /ホテル|飯店/.test(d.stay));
    const ubBack = src.find((d) => d.id === 'cs-khuvsgul-ub-return' && /ホテル|飯店/.test(d.stay));
    const stays = [src.some((d) => /丸太ロッジ|原木小屋/.test(d.stay)) && '原木小屋', src.some((d) => /テント|帳篷/.test(d.stay)) && '帳篷'].filter(Boolean) as string[];
    // 現地発着ツアー — 홉스굴은 고급 게르 또는 목조 로지, 다른 지역은 일반 게르 · 통나무집
    const mixed = local && !!luxury;
    const days = src.map((d): CourseDay => {
        const base = { n: d.n, place: null, stay: d.stay };
        if (d.id === 'central-airport' || d.id === 'cs-khuvsgul-hotel-airport') return { ...base, ...AIRPORT_DAY };
        if (d.id === 'central-ulaanbaatar') return { ...base, title: d.title, ...UB_DAY, ...(hotel3 ? { img: 'r_ub', pos: '50% 60%' } : {}) };
        const [img, pos] = KH_IMG[d.id] ?? ['r_meadow', '50% 60%'];
        return { ...base, title: d.title, text: d.desc, img, pos };
    });
    const note = local
        ? `※ 第1天早上9點～10點，導遊會前往接您。<br>請於前一天抵達烏蘭巴托。<br>${mixed ? `${luxury}在庫蘇古爾湖入住豪華蒙古包或木屋。<br>` : ''}${stays.length ? `部分日期入住${stays.join('或')}，` : ''}第${src.find((d) => /夜行列車|夜車/.test(d.stay))?.n ?? ''}天晚上${stays.length ? '<br>' : ''}從額爾登特搭夜車返回烏蘭巴托。`
        : hotels.length ? `※ 額爾登特位於市區，第${hotels.map((d) => d.n).join('・')}天<br>入住市區的${hotels[0].stay}。${ubBack ? `<br>第${ubBack.n}天入住烏蘭巴托的${ubBack.stay}。` : ''}` : '';
    const swaps: [string, string][] = [
        COVER_TINT, REVIEW,
        ['MILKY WAY SUMMER ADVENTURE', 'MILKY WAY KHUVSGUL ADVENTURE'], ['Milkyway Mongolia夏季之旅', 'Milkyway Mongolia湖泊之旅'],
        ['中央蒙古<br>', '庫蘇古爾湖<br>'], ['NEW SUMMER ROUTE', 'KHUVSGUL ROUTE'], ['夏季路線一目了然', '前往湖泊的路線一目了然'],
        ['在中央蒙古遇見的風景', '在蒙古北部遇見的風景'],
    ];
    swaps.push([GEN_NOTE, note]);
    if (!luxury) swaps.push(...NO_LUX);
    if (mixed) swaps.push(...LAKE_LUX);
    if (!shabu) swaps.push(...NO_SHABU);
    if (!khorkhog) {
        swaps.push(['牧民款待貴客的料理。<br>以燒熱的石頭燜蒸羊肉與馬鈴薯。', '將剁碎的羊肉或牛肉以麵皮包起，<br>蒸熟而成的蒙古經典料理。'],
            ['行程特別餐', '蒙古經典'], ['石頭燜羊肉（Khorkhog）', '蒙古肉包（Buuz）']);
    }
    if (local) swaps.push(['住宿、餐食、機場接送<br>', '住宿、餐食、專車<br>'], ['來回1次免費', '最後一天送機1次免費']);
    return {
        days, general: nights(src, /一般ゲル|一般蒙古包/), luxury, hotel: !local, hotel3,
        opening: kind.opening, lead: [kind.does, `${src.length}天走遍${kind.via}。`],
        placesTitle: kind.title, places: kind.cards.map((c) => KH_CARD[c]), activities: kind.act.map((a) => KH_DO[a]),
        map: mapOf(src, kind.view, local),
        swaps,
        slots: {
            ph_9884aa: { alt: '庫蘇古爾湖的碼頭', pos: '50% 60%' }, ph_8087c2: { alt: '走向馴鹿群的旅客與導遊', pos: '50% 60%' },
            ph_2ea288_brand: { alt: '森林環抱的庫蘇古爾湖', pos: '50% 60%' }, ph_542bc9: { alt: '蒙古包上方的銀河' }, route_bg: { pos: '50% 60%' }, closing: { alt: '花朵盛開的北方山巒', pos: '50% 60%' },
            moment1: { alt: '馴鹿母子', pos: '40% 60%' }, moment2: { alt: '庫蘇古爾湖岸' }, moment3: { alt: '與馴鹿共同生活的家庭' }, moment4: { alt: '在湖畔吃草的馬', pos: '70% 60%' },
            moment5: { alt: '山腳下的帳篷與馬', pos: '50% 80%' }, moment6: { alt: '照料馴鹿的人', pos: '40% 50%' }, moment7: { alt: '在湖畔等候的馬', pos: '50% 60%' },
            moment8: { alt: '航行湖上的船', pos: '20% 60%' }, moment10: { alt: '針葉林與庫蘇古爾湖' },
            ph_61fab9: { pos: '50% 50%' },
            ...(luxury ? {} : { ph_0c9e2b: { key: 'ph_0a25a4', alt: '草原上的一般蒙古包', pos: '60% 100%' }, ph_96ac93: { key: 'ph_c0d412', alt: '夜晚的蒙古包營地' } }),
            ...(khorkhog ? {} : { ph_f0787b: { key: 'ph_61fab9', alt: '蒙古式蒸餃：蒙古肉包（Buuz）' } }),
            ...(shabu ? {} : { ph_48b669: { key: 'r_khushuur', alt: '蒙古炸肉餅（Khuushuur）' } }),
        },
        plainNumber: false,
    };
}

/* ── 승마 ── */
const RIDING_DAYS: Omit<Day, 'n'>[] = [
    { id: 'central-ulaanbaatar', title: '烏蘭巴托', desc: UB_DAY.text, stay: '四星級飯店' },
    { id: 'central-terelj', title: '特勒吉國家公園', desc: '從騎馬練習開始，前往草原與河邊，也走訪烏龜岩與阿里亞巴爾寺。', stay: '豪華蒙古包' },
    { id: '', title: '中央省', desc: '穿越林道與河流的22km騎馬縱走。晚餐享用石頭燜羊肉（Khorkhog）。', stay: '木造度假小屋' },
    { id: 'riding-ub', title: '烏蘭巴托', desc: '參觀成吉思汗騎馬雕像與市區，晚餐享用涮涮鍋。', stay: '四星級飯店' },
    { id: 'central-airport', title: '機場', desc: '', stay: '' },
];
AT['riding-ub'] = ['statue', 'ub'];
function riding(): RegionView {
    const src = daysOf(null, RIDING_DAYS);
    const img: [string, string][] = [['ph_7db729', '50% 40%'], ['ph_9884aa', '50% 70%'], ['r_river', '50% 60%'], ['ph_statue', '50% 40%'], ['ph_1024ad', '60% 60%']];
    return {
        days: src.map((d, i) => (i === src.length - 1 ? { n: d.n, place: null, stay: '', ...AIRPORT_DAY } : { n: d.n, place: null, title: d.title, text: d.desc, stay: d.stay, img: img[i][0], pos: img[i][1] })),
        general: '', luxury: nights(src, /高級ゲル|豪華蒙古包/), hotel: true,
        opening: '從草原到河邊，',
        lead: ['初學者從練習開始，2天盡情馳騁馬背。', '5天走遍特勒吉、中央省、烏蘭巴托。'],
        placesTitle: '草原、河流，還有烏龜岩',
        places: [TERELJ_CARD, { title: '中央省', text: '沿著林道與河流的騎馬路線', img: 'ph_8087c2', pos: '50% 60%' }, { title: '成吉思汗雕像', text: '高約40m的巨大騎馬雕像', img: 'ph_statue', pos: '50% 40%' }],
        activities: [
            { img: 'r_steppe', title: '草原騎馬', text: '與馬兒同行無垠草原' },
            { img: 'r_river', title: '騎馬渡河', text: '穿越林道與河流22km' },
            { img: 'r_leading', title: '騎馬練習', text: '先暖身，更安心' },
            { img: 'ph_f0787b', title: '石頭燜羊肉（Khorkhog）晚餐', text: '用熱石燜蒸的牧民風味' },
            { img: 'ph_c0d412', title: '觀星', text: '營地之夜滿天星斗' },
        ],
        map: mapOf(src, '387 152 120 78.8', false),
        swaps: [
            COVER_TINT, REVIEW,
            ['MILKY WAY SUMMER ADVENTURE', 'MILKY WAY HORSE RIDING'], ['Milkyway Mongolia夏季之旅', 'Milkyway Mongolia騎馬之旅'],
            ['中央蒙古<br>', '蒙古騎馬<br>'], ['NEW SUMMER ROUTE', 'HORSE RIDING ROUTE'], ['夏季路線一目了然', '騎馬路線一目了然'],
            ['在中央蒙古遇見的風景', '騎馬旅程中遇見的風景'],
[GEN_NOTE, '※ 第3天於中央省（烏蘭巴托近郊的省份），<br>入住木造度假小屋。'],
        ],
        slots: {
            ph_9884aa: { alt: '在草原騎馬揮手的團體', pos: '50% 74%' }, ph_8087c2: { alt: '與導遊同行草原的騎馬團體', pos: '50% 60%' },
            ph_2ea288_brand: { alt: '草原上成排的蒙古包', pos: '80% 50%' }, ph_542bc9: { alt: '蒙古包上方的銀河' }, route_bg: { pos: '50% 60%' }, closing: { alt: '騎馬走過草原的兩人', pos: '50% 70%' },
            moment3: { alt: '身穿民族服飾騎馬的人', pos: '40% 60%' }, moment5: { alt: '被晚霞染紅的天空', pos: '50% 45%' }, moment6: { alt: '在花海草原吃草的馬兒親子' },
        },
        plainNumber: false,
    };
}

export function regionView(id: RegionId, days: SceneDay[] | null | undefined): RegionView {
    return id === 'gobi' ? gobi(days) : id === 'khuvsgul' ? khuvsgul(days) : riding();
}

/* ── 지도(고비 시안 모양 — 확대한 만큼 동그라미 · 글자도 작게) ── */
export function regionMap({ map }: RegionView, variant: 'pc' | 'mobile'): string {
    const k = Number(map.view.split(' ')[2]) / 338;
    const s = variant === 'pc' ? { r: 7.6, num: 8, f: 10.5, gap: 4, dash: [1, 5], cls: 'dasha' } : { r: 8.6, num: 9.5, f: 12, gap: 4, dash: [1, 7.5], cls: 'dashb' };
    const x = (n: number) => +(n * k).toFixed(2);
    // 갔던 길로 돌아오는 구간은 선이 겹치지 않게 살짝 휜다
    const seen = new Set<string>();
    const line = `M${map.path[0].join()}` + map.path.slice(1).map((q, i) => {
        const p = map.path[i];
        const back = seen.has(`${q}|${p}`);
        seen.add(`${p}|${q}`);
        const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
        return back ? `Q${((p[0] + q[0]) / 2 + dy * 0.16).toFixed(1)},${((p[1] + q[1]) / 2 - dx * 0.16).toFixed(1)},${q.join()}` : `L${q.join()}`;
    }).join('');
    const marks = map.stops.map(({ stop, num }) => {
        const off = x(s.r + s.gap);
        const n = stop.label.length;
        const wide = num.length > 1 && num !== '起' ? x(num.length * s.num * 0.36 + 3) : 0;
        const [tx, ty, anchor] = stop.side === 'left' ? [-off - wide, 0, 'end'] : stop.side === 'right' ? [off + wide, 0, 'start']
            : [0, (stop.side === 'top' ? -1 : 1) * x(s.r * 2 + 0.6), 'middle'];
        const first = n === 1 ? 0 : stop.side === 'bottom' ? 0 : stop.side === 'top' ? -1.15 : -0.6;
        const text = n === 1 ? stop.label[0] : stop.label.map((t, i) => `<tspan x="${tx}" dy="${i ? 1.15 : first}em">${t}</tspan>`).join('');
        const r = x(s.r);
        const dot = wide ? `<rect x="${-r - wide}" y="${-r}" width="${(r + wide) * 2}" height="${r * 2}" rx="${r}"` : `<circle r="${r}"`;
        return `<g transform="translate(${stop.at.join()})"><text x="${tx}" y="${ty}" font-size="${x(s.f)}" font-weight="800" fill="#111315" paint-order="stroke" stroke="#fff" stroke-width="${x(3)}" stroke-linejoin="round" dominant-baseline="central" text-anchor="${anchor}">${text}</text>`
            + `${dot} fill="#fff" stroke="#029F85" stroke-width="${x(1.5)}"/><text font-size="${x(s.num)}" font-weight="900" fill="#02705E" text-anchor="middle" dominant-baseline="central">${num}</text></g>`;
    });
    return `<path fill="none" stroke="#06C4A0" stroke-opacity=".2" stroke-width="${x(3)}" d="${line}"/>`
        + `<path class="${s.cls}" fill="none" stroke="#029F85" stroke-width="${x(1.7)}" stroke-linecap="round" stroke-dasharray="${s.dash.map(x).join(' ')}" d="${line}"/>${marks.join('')}`;
}

/* 고비 시안의 코스 목록 — 숫자만 든 작은 동그라미. 앞 = 중앙몽골 시안의 줄, 뒤 = 고비 시안의 줄 */
export const PLAIN_ROW: Record<'pc' | 'mobile', [string, string][]> = {
    pc: [['grid-template-columns:92px 1fr 160px; gap:24px', 'grid-template-columns:72px 1fr 160px; gap:26px'], ['top:92px; bottom:-40px', 'top:72px; bottom:-34px'], ['width:92px; height:92px', 'width:72px; height:72px'],
        ['font-size:23px; font-weight:800; letter-spacing:-0.03em', "font-family:Montserrat,NotoTC,'Noto Sans TC','PingFang TC','Microsoft JhengHei',Pretendard,sans-serif; font-size:27px; font-weight:800"], ['第{{n}}天', '{{n}}']],
    mobile: [['grid-template-columns:50px 1fr 78px; gap:11px', 'grid-template-columns:42px 1fr 78px; gap:12px'], ['top:50px; bottom:-24px', 'top:42px; bottom:-22px'], ['width:50px; height:50px', 'width:42px; height:42px'],
        ['font-size:14px; font-weight:800; letter-spacing:-0.03em', "font-family:Montserrat,NotoTC,'Noto Sans TC','PingFang TC','Microsoft JhengHei',Pretendard,sans-serif; font-size:16px; font-weight:800"], ['第{{n}}天', '{{n}}']],
};
/** 고비 시안의 코스 카드 자리 */
export const PLAIN_CARD: Record<'pc' | 'mobile', [string, string]> = { pc: ['margin-top:170px', 'margin-top:130px'], mobile: ['margin-top:84px', 'margin-top:64px'] };
export const PLAIN_GAP = { pc: 34, mobile: 22 } as const;
/** 체험 칸 — 시안 보드에 든 다섯 칸(사진 칸 · 제목 · 한 줄)을 순서대로 지역 것으로 */
export const BASE_ACTIVITIES: [string, string, string][] = [
    ['ph_1c2e0b', '騎駱駝', '沿著沙漠悠閒漫步'], ['ph_43e510', '滑沙', '從沙丘一路滑下'], ['ph_9884aa', '草原騎馬', '與馬兒同行無垠草原'],
    ['ph_d19f63', '拜訪牧民蒙古包', '熱茶與閒話家常'], ['ph_379453', '營火', '最後一夜圍著營火'],
];
