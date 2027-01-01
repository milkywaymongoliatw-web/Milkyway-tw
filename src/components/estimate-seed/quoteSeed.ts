import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { sendNotificationEmail } from '../../lib/email';
import { EXC_OPTS, INC_OPTS } from '../../constants/quoteOptions';
import camelImg from '../../assets/quote/camel.jpg';
import lakeImg from '../../assets/quote/lake.jpg';
import steppeRideImg from '../../assets/quote/steppe-ride.jpg';
import gerRocksImg from '../../assets/quote/ger-rocks.jpg';
import horseHerdImg from '../../assets/quote/horse-herd.jpg';
import gerRiverImg from '../../assets/quote/ger-river.jpg';
import heroCamelLineImg from '../../assets/quote/hero-camel-line.jpg';
import heroCamelGrassImg from '../../assets/quote/hero-camel-grass.jpg';
import heroCamelRiderImg from '../../assets/quote/hero-camel-rider.jpg';
import heroDunesImg from '../../assets/quote/hero-dunes.jpg';
import erdeneZuuImg from '../../assets/quote/region-erdene-zuu.jpg';
import gobiCamelImg from '../../assets/quote/region-gobi-camel.jpg';
import horseTrekImg from '../../assets/quote/region-horse-trek.jpg';
import whiteStupaImg from '../../assets/quote/why-white-stupa.jpg';
import starryGerImg from '../../assets/quote/why-starry-ger.jpg';
import caravanImg from '../../assets/quote/why-caravan.jpg';
import deelImg from '../../assets/quote/why-deel.jpg';
import gerCampImg from '../../assets/quote/why-ger-camp.jpg';
import sunsetCamelImg from '../../assets/quote/why-sunset-camel.jpg';
import chinggisImg from '../../assets/quote/feature-chinggis.jpg';
import sheepImg from '../../assets/quote/feature-sheep.jpg';
import turtleRockImg from '../../assets/quote/feature-turtle-rock.jpg';

/*
 * Data side of the custom-quote pages (Claude Design 「홈·공통」 QuoteLanding / Quote / QuoteDone,
 * PC and mobile): areas, form options, the request state and how it is saved.
 * The request goes into the existing quote columns, so the admin screens need no change:
 *   destination ← areas (+ places), travel_types ← companions + experiences,
 *   accommodations ← city stay + ger grade, vehicle ← car, headcount ← adults / children / infants,
 *   additional_request ← wishes + flight times + LINE ID.
 */

export const Q_PHOTOS = {
    camel: camelImg, steppeRide: steppeRideImg, gerRocks: gerRocksImg, horseHerd: horseHerdImg, gerRiver: gerRiverImg,
    heroCamelLine: heroCamelLineImg, heroCamelGrass: heroCamelGrassImg, heroCamelRider: heroCamelRiderImg, heroDunes: heroDunesImg,
    chinggis: chinggisImg, sheep: sheepImg, turtleRock: turtleRockImg,
};

export type RegionKey = 'central' | 'gobi' | 'khuvsgul' | 'trek';

/** A place inside an area; `keys` find its photo among the admin tourist spots. */
export interface QuoteSpot {
    label: string;
    keys: string[];
}

export interface QuoteRegion {
    key: RegionKey;
    /** Form card title. */
    label: string;
    /** Landing circle label and summary wording. */
    short: string;
    /** Wording saved in quotes.destination (the same names the old form used). */
    dest: string;
    badge: string;
    desc: string;
    img: string;
    spots: QuoteSpot[];
    note?: string;
}

export const Q_REGIONS: QuoteRegion[] = [
    {
        key: 'central', label: '中央蒙古行程', short: '中央蒙古', dest: '中央蒙古', badge: '人氣No.1',
        desc: '草原騎馬加上溫泉。移動距離短，可悠閒遊覽的路線', img: erdeneZuuImg,
        spots: [
            { label: '特勒吉國家公園', keys: ['特勒吉'] },
            { label: '成吉思汗騎馬雕像', keys: ['成吉思汗騎馬雕像', '騎馬雕像'] },
            { label: '胡斯台國家公園', keys: ['胡斯台'] },
            { label: '艾森塔薩爾海', keys: ['艾森'] },
            { label: '哈拉和林', keys: ['哈拉和林', '哈拉和林'] },
            { label: '鄂爾渾瀑布', keys: ['鄂爾渾'] },
            { label: '曾赫爾溫泉', keys: ['曾赫爾'] },
            { label: '烏吉湖', keys: ['烏吉'] },
        ],
    },
    {
        key: 'gobi', label: '戈壁沙漠行程', short: '戈壁沙漠', dest: '戈壁沙漠', badge: '銀河觀賞勝地',
        desc: '傾瀉而下的銀河與巨大沙丘', img: gobiCamelImg,
        spots: [
            { label: '洪戈爾沙丘', keys: ['洪戈爾'] },
            { label: '約林峽谷', keys: ['約林'] },
            { label: '巴彥扎格', keys: ['巴彥扎格'] },
            { label: '查干蘇瓦爾加', keys: ['查干蘇瓦爾加'] },
            { label: '巴嘎嘎茲林石林', keys: ['巴嘎嘎茲林'] },
            { label: '翁金寺遺址', keys: ['翁金'] },
            { label: '赫爾門察布', keys: ['赫爾門'] },
        ],
    },
    {
        key: 'khuvsgul', label: '庫蘇古爾行程', short: '庫蘇古爾', dest: '庫蘇古爾湖', badge: '夏季避暑',
        desc: '有「蒙古的瑞士」之稱的湛藍湖泊與針葉林', img: lakeImg,
        spots: [
            { label: '庫蘇古爾湖', keys: ['庫蘇古爾湖', '庫蘇古爾'] },
            { label: '哈特嘎勒', keys: ['哈特嘎勒'] },
            { label: '木倫', keys: ['木倫'] },
            { label: '拜訪查坦族', keys: ['查坦族'] },
        ],
        note: '建議住宿5晚以上。最終移動路線將由專人調整。',
    },
    {
        key: 'trek', label: '蒙古・健行行程', short: '騎馬・健行', dest: '騎馬・健行', badge: '戶外活動',
        desc: '用自己的雙腳走過草原與山林。可依體力安排的路線', img: horseTrekImg, spots: [],
    },
];

const regionByKey = (k: string) => Q_REGIONS.find((r) => r.key === k);

/** `?area=central,gobi` from the landing page → the areas it picked. */
export const parseAreas = (v: string | null): RegionKey[] =>
    (v || '').split(',').filter((k): k is RegionKey => !!regionByKey(k));

export const WHO_OPTS = ['蜜月旅行', '家庭旅遊', '好友旅行', '一個人旅行', '孝親旅遊', '團體・研習旅遊'];
export const EXP_OPTS = ['悠閒・療癒', '攝影・銀河', '騎馬・戶外活動', '健行', '文化・歷史', '祕境探險'];
export const CITY_OPTS = ['飯店（五星級）', '飯店（四星級）', '民宿', '不拘'];
export const GER_OPTS = ['豪華旅客蒙古包', '一般旅客蒙古包', '不拘'];
export const CAR_OPTS: [string, string][] = [
    ['Furgon（6人座）', '限乘6人'],
    ['Starex（6人座）', '限乘6人'],
    ['Land Cruiser（4人座）', '限乘4人'],
    ['Delica（6人座）', '限乘6人'],
    ['大型巴士（25人座）', '限乘25人'],
    ['不拘', '依人數安排'],
];
export const FLIGHT_YES = '是，已開票';
export const FLIGHT_OPTS = [FLIGHT_YES, '否，尚未開票'];

export const carTip = (total: number) =>
    total <= 4
        ? `推薦${total}人搭乘：Land Cruiser（4人座）。最終車輛將由專人依行李量與道路狀況調整。`
        : total <= 6
            ? `推薦${total}人搭乘：6人座車輛。最終車輛將由專人依行李量與道路狀況調整。`
            : `推薦${total}人搭乘：大型巴士。最終車輛將由專人調整。`;

/** The eight form sections, in order: anchor id, progress name, heading and its sub line. */
export const Q_SECTIONS = [
    { id: 'q-region', name: '想去的地點', title: '想去的地點', sub: '選擇地區 · 可複選' },
    { id: 'q-date', name: '旅行期間', title: '旅行期間', sub: '蒙古入境日與返國日' },
    { id: 'q-people', name: '參加人數', title: '參加人數', sub: '大人1人以上' },
    { id: 'q-style', name: '旅遊風格', title: '旅遊風格', sub: '同行者與旅遊喜好' },
    { id: 'q-stay', name: '住宿・車輛', title: '住宿・車輛', sub: '市區住宿 · 蒙古包等級 · 車輛' },
    { id: 'q-flight', name: '機票', title: '機票', sub: '是否已開票' },
    { id: 'q-contact', name: '聯絡方式', title: '聯絡方式', sub: '報價單寄送處' },
    { id: 'q-agree', name: '同意', title: '需求・同意', sub: '確認並索取' },
] as const;

/** The three steps shown on the landing page and above the form. */
export const Q_FLOW = [
    { title: '填寫索取表單', sub: '3分鐘完成' },
    { title: '客製化報價單', sub: '24小時內透過電子郵件・LINE' },
    { title: '討論後確定', sub: '調整行程・費用' },
];

/** Landing 「…が特別な理由」 tabs. */
export const WHY_TABS = [
    {
        key: 'car', label: '專車', desc: '從機場接機到送機，全程只有我們自己搭乘',
        cards: [{ img: deelImg, alt: '穿著蒙古袍漫步額爾德尼召寺的旅客', title: '只有我們搭乘的專車' }, { img: sunsetCamelImg, alt: '騎駱駝走過晚霞沙漠的旅客', title: '長途移動也舒適' }],
    },
    {
        key: 'plan', label: '自由的行程', desc: '想去的地點與停留時間，都能依我們的步調安排',
        cards: [{ img: whiteStupaImg, alt: '眺望戈壁大地比出愛心的旅客', title: '在喜歡的地方慢慢停留' }, { img: gerCampImg, alt: '在蒙古包營地草原上放鬆的旅客', title: '也安排悠閒休息的日子' }],
    },
    {
        key: 'guide', label: '當地導遊', desc: '熟悉當地的導遊，從頭到尾陪伴您',
        cards: [{ img: caravanImg, alt: '騎駱駝走過沙丘的一家人', title: '體驗也注重安全' }, { img: starryGerImg, alt: '滿天星空與蒙古包', title: '一路陪您到星空最美的時刻' }],
    },
];

/** Examples of what a quote lists, from the same choices the staff picks in the quote editor. */
const pickOpts = (opts: Array<[string, string]>, names: string[]) => opts.map(([ja]) => ja).filter((ja) => names.includes(ja));
export const INC_SAMPLE = pickOpts(INC_OPTS, ['全程住宿', '全程餐食', '機場接送', '全程 專車', '專屬司機', '專屬專業導遊', '景點・表演門票']);
export const EXC_SAMPLE = pickOpts(EXC_OPTS, ['來回機票', '海外旅遊保險', '個人費用', '自費項目費用', '導遊・司機小費', '單人房差價']);

/* ------------------------------------------------------------------ request state */

export interface QuoteDraft {
    regions: RegionKey[];
    spots: string[];
    delegate: boolean;
    start: string;
    end: string;
    adult: number;
    child: number;
    infant: number;
    who: string;
    exp: string[];
    city: string;
    ger: string;
    car: string;
    airTicket: string;
    flightIn: string;
    flightOut: string;
    name: string;
    phone: string;
    email: string;
    lineId: string;
    memo: string;
    agree: boolean;
}

const BLANK: QuoteDraft = {
    regions: [], spots: [], delegate: false, start: '', end: '', adult: 2, child: 0, infant: 0,
    who: '', exp: [], city: '', ger: '', car: '', airTicket: '', flightIn: '', flightOut: '',
    name: '', phone: '', email: '', lineId: '', memo: '', agree: false,
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneOk = (v: string) => /^[0-9+\-\s()]+$/.test(v.trim()) && v.replace(/\D/g, '').length >= 8;

/** 2027-08-01 → 2027.8.1 */
export const dotDate = (v: string) => {
    const [y, m, d] = v.split('-').map(Number);
    return y && m && d ? `${y}.${m}.${d}` : v;
};
/** 2027-08-01T14:30 → 2027.8.1 14:30 */
const dotDateTime = (v: string) => {
    const [date, time] = v.split('T');
    return `${dotDate(date)}${time ? ` ${time}` : ''}`;
};

export const peopleText = (f: Pick<QuoteDraft, 'adult' | 'child' | 'infant'>, sep = ' · ') =>
    [`大人 ${f.adult}`, f.child ? `兒童 ${f.child}` : '', f.infant ? `幼兒 ${f.infant}` : ''].filter(Boolean).join(sep);

const spotsOf = (f: QuoteDraft, r: QuoteRegion) => r.spots.map((s) => s.label).filter((l) => f.spots.includes(l));

/** 「中央モンゴル（テレルジ国立公園、オルホンの滝） · ゴビ砂漠」 */
const areaText = (f: QuoteDraft, labelOf: (r: QuoteRegion) => string, joiner: string) =>
    f.regions
        .map((k) => regionByKey(k))
        .filter((r): r is QuoteRegion => !!r)
        .map((r) => {
            const s = spotsOf(f, r);
            return s.length ? `${labelOf(r)}（${s.join('、')}）` : labelOf(r);
        })
        .join(joiner);

/** Saved quote row, also handed to the done screen. */
export function buildQuotePayload(f: QuoteDraft, userId: string | null) {
    const flightLine = f.airTicket === FLIGHT_YES
        ? `【機票】已開票 — 抵達蒙古 ${dotDateTime(f.flightIn)} / 離開蒙古 ${dotDateTime(f.flightOut)}`
        : f.airTicket ? '【機票】未開票' : '';
    return {
        user_id: userId,
        type: 'personal',
        status: 'new',
        name: f.name.trim(),
        phone: f.phone.trim(),
        email: f.email.trim(),
        destination: f.delegate ? '由旅行社安排（旅行社提供建議）' : areaText(f, (r) => r.dest, ', '),
        period: `${f.start} ~ ${f.end}`,
        headcount: [`大人 ${f.adult}人`, f.child ? `兒童 ${f.child}人` : '', f.infant ? `幼兒 ${f.infant}人` : ''].filter(Boolean).join(', '),
        travel_types: [f.who, ...f.exp].filter(Boolean),
        accommodations: [f.city ? `市區: ${f.city}` : '', f.ger ? `蒙古包: ${f.ger}` : ''].filter(Boolean),
        vehicle: f.car,
        additional_request: [f.memo.trim(), flightLine, f.lineId.trim() ? `【LINE ID】${f.lineId.trim()}` : ''].filter(Boolean).join('\n\n'),
        created_at: new Date().toISOString(),
    };
}

export type SavedQuote = ReturnType<typeof buildQuotePayload> & { id: string };

interface Me {
    id?: string;
    name?: string;
    email?: string;
    role?: string;
}

/** The signed-in customer (null for guests). */
function useMe() {
    return useQuery<Me | null>({
        queryKey: ['quote-me'],
        staleTime: 1000 * 60 * 5,
        queryFn: async () => (await api.auth.me().catch(() => null)) || null,
    });
}

/** Latest earlier quote of the signed-in customer, for 「以前のお見積もりを見る」. */
export function usePrevQuote() {
    const { data: me } = useMe();
    const { data } = useQuery<{ id: string; date: string } | null>({
        queryKey: ['quote-prev', me?.id],
        enabled: !!me?.id && me.role !== 'admin',
        staleTime: 1000 * 60 * 5,
        queryFn: async () => {
            const rows = await api.quotes.list().catch(() => []);
            const q = Array.isArray(rows) ? rows[0] : null;
            if (!q?.id) return null;
            const at = new Date(q.created_at || q.createdAt || '');
            return { id: String(q.id), date: Number.isNaN(at.getTime()) ? '' : `${at.getMonth() + 1}月${at.getDate()}日` };
        },
    });
    return data ?? null;
}

/** State, progress and submission of the request form (PC and mobile share it). */
export function useQuoteRequest(initialAreas: RegionKey[]) {
    const [f, setF] = useState<QuoteDraft>(() => ({ ...BLANK, regions: initialAreas }));
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');
    const { data: me } = useMe();

    // Fill the contact fields from the account once, without overwriting what was typed.
    useEffect(() => {
        if (!me || me.role === 'admin') return;
        setF((p) => ({ ...p, name: p.name || me.name || '', email: p.email || me.email || '' }));
    }, [me]);

    const set = <K extends keyof QuoteDraft>(k: K, v: QuoteDraft[K]) => setF((p) => ({ ...p, [k]: v }));

    const toggleRegion = (k: RegionKey) =>
        setF((p) => {
            if (p.regions.includes(k)) {
                const gone = new Set(regionByKey(k)?.spots.map((s) => s.label));
                return { ...p, regions: p.regions.filter((x) => x !== k), spots: p.spots.filter((s) => !gone.has(s)) };
            }
            return { ...p, regions: [...p.regions, k], delegate: false };
        });
    const toggleSpot = (label: string) =>
        setF((p) => ({ ...p, spots: p.spots.includes(label) ? p.spots.filter((x) => x !== label) : [...p.spots, label] }));
    const toggleDelegate = () => setF((p) => (p.delegate ? { ...p, delegate: false } : { ...p, delegate: true, regions: [], spots: [] }));
    const toggleExp = (v: string) => setF((p) => ({ ...p, exp: p.exp.includes(v) ? p.exp.filter((x) => x !== v) : [...p.exp, v] }));

    const derived = useMemo(() => {
        const total = f.adult + f.child + f.infant;
        const dateBad = !!(f.start && f.end && f.end < f.start);
        const emailBad = !!f.email.trim() && !EMAIL_RE.test(f.email.trim());
        const phoneBad = !!f.phone.trim() && !phoneOk(f.phone);
        const flightBad = !!(f.flightIn && f.flightOut && f.flightOut < f.flightIn);
        const done = [
            f.regions.length > 0 || f.delegate,
            !!(f.start && f.end) && !dateBad,
            f.adult >= 1,
            !!f.who,
            !!(f.city && f.ger && f.car),
            f.airTicket === FLIGHT_YES ? !!(f.flightIn && f.flightOut) && !flightBad : !!f.airTicket,
            !!f.name.trim() && phoneOk(f.phone) && EMAIL_RE.test(f.email.trim()),
            f.agree,
        ];
        const doneCount = done.filter(Boolean).length;
        const firstLeft = done.findIndex((d) => !d);
        const areas = areaText(f, (r) => r.short, ' · ');
        const period = f.start && f.end && !dateBad ? `${dotDate(f.start)} ~ ${dotDate(f.end)}` : '';
        const flightShort = f.airTicket ? (f.airTicket === FLIGHT_YES ? '已開票' : '未開票') : '';
        const tour = f.delegate ? '旅行社推薦' : f.regions.map((k) => regionByKey(k)?.short).join(' · ');
        return {
            total,
            dateBad,
            emailBad,
            phoneBad,
            flightBad,
            done,
            doneCount,
            ready: doneCount === done.length,
            firstLeft,
            leftNames: Q_SECTIONS.filter((_, i) => !done[i]).map((s) => s.name),
            carTip: carTip(total),
            headline: f.delegate ? '由旅行社選擇地區' : areas || '想去哪裡呢？',
            hasHeadline: f.delegate || f.regions.length > 0,
            subline: `${period || '日期未定'} · ${peopleText(f)}`,
            tiles: [
                { label: '旅遊風格', value: f.who, href: 'q-style' },
                { label: '體驗', value: f.exp.join('、'), href: 'q-style' },
                { label: '市區住宿', value: f.city, href: 'q-stay' },
                { label: '蒙古包等級', value: f.ger, href: 'q-stay' },
                { label: '車輛', value: f.car, href: 'q-stay' },
                { label: '機票', value: flightShort, href: 'q-flight' },
            ],
            receipt: [
                { k: '行程', v: tour || '-' },
                ...(f.spots.length ? [{ k: '想去的景點', v: f.spots.join('、') }] : []),
                { k: '旅行期間', v: period || '-' },
                { k: '人數', v: peopleText(f) },
                { k: '同行者', v: f.who || '-' },
                { k: '體驗', v: f.exp.join('、') || '-' },
                { k: '市區住宿', v: f.city || '-' },
                { k: '蒙古包等級', v: f.ger || '-' },
                { k: '車輛', v: f.car || '-' },
                { k: '機票', v: flightShort || '-' },
                { k: '申請人', v: f.name.trim() || '-' },
                { k: '聯絡方式', v: f.phone.trim() || '-' },
            ],
        };
    }, [f]);

    /** Saves the request and sends the confirmation mail; resolves with the saved row (+ id). */
    const submit = async (): Promise<SavedQuote | null> => {
        if (!derived.ready || sending) return null;
        setSending(true);
        setError('');
        try {
            const payload = buildQuotePayload(f, me?.id || null);
            const data: { id?: string } = await api.quotes.create(payload);
            try {
                await sendNotificationEmail(payload.email, 'QUOTE_RECEIVED', {
                    customerName: payload.name,
                    productName: `蒙古客製化旅遊 (${payload.period})`,
                });
            } catch {
                // the confirmation mail is not essential
            }
            return { id: data?.id || '', ...payload };
        } catch {
            setError('傳送失敗。請確認網路連線後再試一次。');
            return null;
        } finally {
            setSending(false);
        }
    };

    return { f, set, toggleRegion, toggleSpot, toggleDelegate, toggleExp, sending, error, submit, ...derived };
}

export type QuoteRequest = ReturnType<typeof useQuoteRequest>;

/** Today as YYYY-MM-DD (earliest selectable travel date). */
export const todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
