// Milkyway Mongolia — company-wide constants used in legal documents.
// Change here to update across all contracts.

export const COMPANY_INFO = {
    nameJa: 'Milkyway Mongolia',
    nameEn: 'Milkyway Mongolia',
    nameZh: '蒙古銀河',                   // 中文名稱 — 영문 이름 옆에 함께 적는다
    nameLegal: 'Mongolia Milky Way（SUUN ZAM）',  // 商号（登録名）
    phoneKR: '+976-9594-5838',
    phoneMGL: '976-9594-5838',
    phoneSecondary: '+976-8010-7766',     // 現地オフィス第2連絡先
    representative: 'DAVAASUREN BOLOR',  // 担当者 (代理)
    ceo: 'DAVAASUREN BILGUUN',           // 代表者
    registrationNumber: '9011640064',     // 事業者登録番号
    tourRegistrationNumber: '6124313',    // 観光事業登録番号
    registrationNote: 'Сүүнзам трэйд',
    addressJa: '烏蘭巴托市 巴彥郭勒區 第13分區 DACO中心 3樓 306室',
    email: 'milkywaymongoliatw@gmail.com',
    website: 'milkywaymongolia-tw.com',
    stampImage: '/stamp.png',             // place the stamp image at public/stamp.png
};

/** 영문 이름과 중국어 이름을 함께 적을 때 */
export const BRAND_WITH_ZH = `${COMPANY_INFO.nameEn} ${COMPANY_INFO.nameZh}`;

// 대만 외교부 영사사무국 안내 기준 대표처 — 確定日程表の海外安全情報で使用
export const EMBASSY_INFO = {
    nameJa: '駐蒙古代表處（駐烏蘭巴托台北貿易經濟代表處）',
    addressJa: '3F, Taiwan Center, Tourist Street No.38, Chingeltei District, Ulaanbaatar, Mongolia',
    phone: '+976-11-328705',              // 代表電話
    emergencyPhone: '+976-9909-1213',     // 緊急（24時間）
};

// 現地緊急通報先 — モンゴル国内
export const LOCAL_EMERGENCY: Array<{ label: string; number: string }> = [
    { label: '警察', number: '102' },
    { label: '消防', number: '101' },
    { label: '救護車', number: '103' },
    { label: '災害・緊急', number: '105' },
];

/** 예전 템플릿 기본값이던 예시 번호 — 실제로 연결되지 않는다. 저장된 문서에 남아 있다. */
const SAMPLE_EMERGENCY_PHONE = '+976-80-1234-5678';

/** 저장된 현지 비상 연락처. 예시 번호가 저장돼 있으면 회사 번호로 바꿔 보여 준다(저장된 문서는 고치지 않음). */
export const resolveEmergencyPhone = (saved: unknown): string => {
    const value = typeof saved === 'string' ? saved.trim() : '';
    return value === SAMPLE_EMERGENCY_PHONE ? COMPANY_INFO.phoneSecondary : value;
};

/** 저장된 템플릿에 남은 일본 사이트 메일 주소는 대만 연락 메일로 바꿔 보여 준다(저장된 문서는 고치지 않음). */
export const resolveContactEmail = (saved: unknown): string => {
    const value = typeof saved === 'string' ? saved.trim() : '';
    return !value || /@mongolryokou\.com$/i.test(value) ? COMPANY_INFO.email : value;
};

/** 予約金は宿泊施設の前払金に充てるため、キャンセル時も返金しない（オーナー方針）。 */
export const DEPOSIT_POLICY = '訂金將用於預付飯店及住宿設施的費用，因此若取消行程，訂金將全額不予退還，敬請事先了解。';

/**
 * 予約金は人数にかかわらず 1組（1予約）NT$4,100（オーナー方針 2026-12-11 — 예전에는 상품 요금표의 1인 예약금 × 인원）。
 * 旅行代金の合計がそれより少ないときは合計まで。合計がなければ 0。
 */
export const DEPOSIT_PER_GROUP = 4100;

export const groupDeposit = (total: number): number => {
    const t = Math.round(Number(total) || 0);
    return t > 0 ? Math.min(DEPOSIT_PER_GROUP, t) : 0;
};

export interface CancellationRow {
    period: string;
    fee: string;
}

/**
 * 契約書のキャンセル規定（オーナー方針 2026-10）。予約金は宿泊施設の前払金のため返金不可、
 * 残金は現地でお支払いいただくため、旅行開始前のキャンセルでは発生しない。
 */
export const CONTRACT_CANCELLATION_ROWS: CancellationRow[] = [
    { period: '訂金', fee: '無論何時取消，恕不退款' },
    { period: '尾款（當地付款）', fee: '於旅行開始前取消時，無需支付' },
    { period: '旅行開始後取消・中途脫隊', fee: '恕不退款' },
];

/** Default tables earlier versions seeded templates with: the percentage table, then the one that still listed a bank-transferred balance. */
const LEGACY_CANCELLATION_TABLES: CancellationRow[][] = [
    [
        { period: '30天～15天前', fee: '團費的10%' },
        { period: '14天～8天前', fee: '團費的20%' },
        { period: '7天～3天前', fee: '團費的30%' },
        { period: '2天前～當天', fee: '團費的50%' },
        { period: '未事先聯絡即缺席', fee: '團費的100%' },
    ],
    [
        { period: '訂金', fee: '無論何時取消，恕不退款' },
        { period: '尾款（當地付款）', fee: '於旅行開始前取消時，無需支付' },
        { period: '尾款（已事先匯款）', fee: '於旅行開始前取消時，全額退款（匯款手續費由旅客負擔）' },
        { period: '旅行開始後取消・中途脫隊', fee: '恕不退款' },
    ],
];

/**
 * Saved templates carry a copy of whatever the default table was when they were saved.
 * An untouched copy of an earlier default table is replaced by the current rules; a table the
 * admin edited is kept as is.
 */
export const resolveCancellationRows = (rows: unknown): CancellationRow[] => {
    if (!Array.isArray(rows) || rows.length === 0) return CONTRACT_CANCELLATION_ROWS;
    const list = rows as CancellationRow[];
    const untouchedLegacy = LEGACY_CANCELLATION_TABLES.some((legacy) => list.length === legacy.length
        && list.every((r, i) => r?.period === legacy[i].period && r?.fee === legacy[i].fee));
    return untouchedLegacy ? CONTRACT_CANCELLATION_ROWS : list;
};

/**
 * 予約金のお支払い方法。予約金は PayPal でのみお受けし、銀行口座のご案内は行わない（オーナー方針 2026-10）。
 * Templates saved while the default was still a bank transfer fall back to it as well.
 */
export const DEPOSIT_PAYMENT_METHOD = 'PayPal';

export const resolveDepositMethod = (saved: unknown): string => {
    const value = typeof saved === 'string' ? saved.trim() : '';
    return !value || value === '銀行匯款' ? DEPOSIT_PAYMENT_METHOD : value;
};

export const CONTRACT_NOTICES = [
    '旅行期間若因旅客本人過失而發生事故，旅行社概不負任何責任及損害賠償責任，敬請事先了解。',
    '旅行期間可能因天候狀況或都市塞車等因素變更套裝行程，屆時將由當地導遊判斷並為您安排。',
    '騎馬體驗與騎駱駝體驗各包含1次，若想追加體驗，可於當地另行付費參加。此外，若追加參觀博物館或各類文化設施，可能需另付門票費用。',
    DEPOSIT_POLICY,
    '尾款請於當地以新台幣（現金）支付。',
];

export const PRIVACY_NOTICES = [
    '蒐集及利用目的：住宿預約及開立訂金現金收據',
    '蒐集及利用項目：姓名、手機號碼',
    '保存及利用期間：處理完成後保存3個月',
    '僅在您同意蒐集及利用個人資料時，才需填寫聯絡方式。若不同意，則無需填寫，但我們將無法開立現金收據。',
];

export const OTHER_NOTICES = [
    '如有其他通知事項，將另行告知旅客。',
    '本契約書自訂金入帳時起生效。',
    '追加加購項目（充氣床等）請先確認是否可預約，並於出發7天前至官網＞Check Point＞加購商品提出申請，同時與我們聯絡。',
];
