import type { TourKind } from '../../../lib/tourKind';

/*
 * 투어 타입 비교(TourTypes.tsx)의 글과 사진 — 강토 시안 「일본어 상품 3종 안내」 탭형(2026-12-28, 비교표를 넣은 판)을 그대로 옮긴 것. 문구는 여기서만 고친다.
 * 사진은 public/img/types/<이름>-400 · 600 · 800.webp (시안에서 보이는 부분만 378:320 으로 잘라 둠).
 */
export interface TourTypeRow {
    label: string;
    value: string;
    /** 다른 타입과 달라지는 점 — 초록 글씨 */
    mark?: boolean;
}
export interface TourTypePanel {
    kind: TourKind;
    /** 탭 아이콘(PC 에만) */
    icon: string;
    photos: { src: string; alt: string; tag?: string }[];
    /** 큰 제목 두 줄: [가는 글씨, 굵은 글씨] */
    title: [string, string];
    text: string;
    rows: TourTypeRow[];
}

export const TYPES_HEAD = { light: '哪一種適合您？', bold: '3種行程類型', sub: '差別在於第一天的安排與住宿。' };
/** 탭 위의 한눈 비교표 — 칸은 TOUR_TYPES 순서(풀패키지 · 실속형 · 실투어). mark = 달라지는 점(초록) */
export const TYPES_TABLE: { label: string; cells: [string, string, string]; mark: number }[] = [
    { label: '第一天', cells: ['在飯店休息', '在飯店休息', '立即出發'], mark: 2 },
    { label: '市區飯店', cells: ['四星級', '三星級', '無'], mark: 1 },
    { label: '外地住宿', cells: ['豪華蒙古包※', '一般蒙古包', '依地區而定'], mark: 1 },
];
export const TYPES_SAME = { text: '餐食・專屬導遊・專車 ', bold: '3種類型全部包含' };
export const TYPES_NOTES = [
    '※ 在沒有豪華蒙古包的地區，將入住一般蒙古包等當地住宿。',
    // 시안에 없던 줄 — 실투어는 오전 8～10시면 공항에서 만나 바로 출발(강토, 2026-12-28)
    '※ 當地出發行程若搭乘早上8點～10點抵達的航班，可在機場會合後立即出發。',
    // 시안에 없던 줄 — 에르데네트 호텔 등급(강토, 2026-12-28)
    '※ 額爾登特的飯店，全包套裝為三星級，超值方案為二星級。',
];
export const TYPES_NOW = '您目前瀏覽的商品';
export const typesGo = (label: string) => `查看此路線的${label}`;

export const TOUR_TYPES: TourTypePanel[] = [
    {
        kind: 'full',
        icon: 'M12 1.800l3.100 6.500 7.100 1-5.200 4.900 1.300 7.100L12 17.900l-6.300 3.400L7 14.200 1.800 9.300l7.100-1z',
        photos: [{ src: 'full-hotel', alt: '四星級飯店客房', tag: '四星級飯店' }, { src: 'full-ger', alt: '附洗手間的豪華蒙古包內部', tag: '豪華蒙古包' }],
        title: ['第一天在飯店休息，', '隔天出發'],
        text: '從機場接機到飯店、外地住宿與送機，全程交給我們安排的方案。抵達當天充分休息，到了外地也入住附淋浴與洗手間的蒙古包。',
        rows: [
            { label: '第一天', value: '機場接機後，於飯店休息' },
            { label: '市區飯店', value: '四星級' },
            { label: '外地住宿', value: '豪華蒙古包※' },
            { label: '推薦', value: '想舒適旅行的您' },
        ],
    },
    {
        kind: 'value',
        icon: 'M10.200 4h3.600v1.600c4 .5 7.200 2.200 8.800 4.300.3.500 0 1-.6 1H2c-.6 0-.9-.5-.6-1 1.600-2.100 4.800-3.800 8.800-4.300zM3 12h7v8H3.700A.7.7 0 0 1 3 19.300zM14 12h7v7.300a.7.7 0 0 1-.7.7H14z',
        photos: [{ src: 'value-ger-horse', alt: '岩山腳下的一般蒙古包與馬', tag: '一般蒙古包' }, { src: 'value-ger-inside', alt: '有床鋪與木格牆的一般蒙古包內部', tag: '一般蒙古包室內' }],
        title: ['行程不變，', '只有住宿更實惠'],
        text: '造訪地點與日程和全包套裝相同，透過調整飯店與蒙古包等級來節省費用的方案。一般蒙古包的淋浴與洗手間為共用。',
        rows: [
            { label: '第一天', value: '機場接機後，於飯店休息' },
            { label: '市區飯店', value: '三星級', mark: true },
            { label: '外地住宿', value: '以一般蒙古包為主', mark: true },
            { label: '推薦', value: '想節省費用的您' },
        ],
    },
    {
        kind: 'local',
        icon: 'M12 1.500a8 8 0 0 0-8 8c0 5.700 8 13 8 13s8-7.300 8-13a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z',
        photos: [{ src: 'local-camel', alt: '在沙漠騎駱駝的旅客' }, { src: 'local-ger', alt: '附木造露台的豪華蒙古包', tag: '豪華蒙古包' }],
        title: ['會合當天，', '立即出發'],
        // 단어 결합 문자(U+2060)로 「最終日」 이 줄 끝에서 나뉘지 않게(시안의 white-space:nowrap)
        text: '第一天不入住飯店，直接前往景點的方案。我們會到機場或您的住宿地點迎接，最⁠後一⁠天送您至機場或市區住宿。',
        rows: [
            { label: '第一天', value: '在機場或住宿地點會合，立即出發', mark: true },
            { label: '市區飯店', value: '第一天無住宿' },
            { label: '外地住宿', value: '依地區入住豪華或一般蒙古包' },
            { label: '推薦', value: '想立刻展開旅程的您' },
        ],
    },
];
