import { KIND_LABEL, tourKind } from './tourKind';

/**
 * 화면별 검색 제목 · 설명 — 화면(SEO.tsx)과 서버 첫 HTML(functions/[[path]].ts)이 같은 글을 쓴다.
 * 한 화면에 대만 여행자가 찾는 말 하나씩(2027-01-02). 사실은 사이트에 이미 적힌 것만 쓴다. 제목 뒤 「 | Milkyway Mongolia」 는 자동.
 */
export interface PageSeo { title: string; description: string; h1: string }

export const PAGE_SEO: Record<string, PageSeo> = {
    '/': {
        title: '蒙古旅遊行程推薦｜蒙古當地旅行社私人包團',
        description: '蒙古國（外蒙古）旅遊找當地旅行社直接安排。戈壁沙漠、庫蘇古爾湖、特勒吉、蒙古騎馬與蒙古包住宿，4天到8天行程皆為私人包團，專屬導遊與專車隨行，含餐食、住宿與機場接送。',
        h1: '蒙古旅遊・蒙古行程，交給蒙古當地旅行社 Milkyway Mongolia',
    },
    '/products': {
        title: '蒙古行程一覽｜4～8天行程費用與天數比較',
        description: '依地區、天數與費用比較蒙古國（外蒙古）行程：中央蒙古、戈壁沙漠、庫蘇古爾湖、騎馬與健行。全部為私人包團，團費以新台幣標示，含住宿、餐食、專車與專屬導遊。',
        h1: '蒙古行程一覽',
    },
    '/custom-estimate': {
        title: '蒙古私人包團・包車免費報價｜客製化自由行',
        description: '想要蒙古自由行，又不想煩惱交通與語言？告訴我們人數、日期與想去的地方，免費為您製作附專車與專屬導遊的客製化蒙古行程報價單。',
        h1: '蒙古私人包團・包車免費報價',
    },
    '/travel-guide': {
        title: '蒙古旅遊攻略｜景點・季節・行前準備',
        description: '蒙古的大自然、遊牧文化、推薦景點與攜帶物品清單等，蒙古旅行前值得了解的資訊一次整理給您。',
        h1: '蒙古旅遊情報',
    },
    '/travel-guide/list': {
        title: '蒙古旅遊文章一覽',
        description: '蒙古旅遊情報與旅遊文章一覽。可依關鍵字搜尋或分類尋找文章。',
        h1: '旅遊情報文章一覽',
    },
    '/travel-guide/magazine': {
        title: '蒙古旅遊體驗記｜庫蘇古爾・戈壁・烏蘭巴托',
        description: '由蒙古當地旅行社工作人員撰寫的庫蘇古爾湖、戈壁沙漠與烏蘭巴托體驗記與旅遊小撇步。',
        h1: '蒙古旅遊雜誌',
    },
    '/faq': {
        title: '蒙古旅遊常見問題｜簽證・換匯・蒙古包・治安',
        description: '蒙古旅遊行前常見問題：台灣旅客的簽證、要帶多少現金、如何換匯、SIM卡與電壓、蒙古包種類與注意事項、餐食內容、海外旅遊保險與當地治安，由蒙古當地旅行社回答。',
        h1: '蒙古旅遊常見問題',
    },
    '/reviews': {
        title: '蒙古旅遊評價｜旅客心得',
        description: '參加 Milkyway Mongolia 蒙古行程旅客的真實評價。歡迎參考實際體驗，挑選適合您的行程。',
        h1: '旅客的蒙古旅行評價',
    },
    '/travel-mates': {
        title: '蒙古旅遊徵旅伴｜一個人也能找同伴',
        description: '徵求・搜尋蒙古旅遊旅伴。一個人旅行也能依日期、地區與旅遊風格找到旅伴，一起享受蒙古之旅。',
        h1: '徵旅伴',
    },
    '/promotions': {
        title: '蒙古旅遊精選專題・優惠活動',
        description: '蒙古旅遊專題與優惠活動一次看。戈壁沙漠・騎馬・中央蒙古等，依主題挑選您喜歡的蒙古行程專題。',
        h1: '旅遊主題企劃',
    },
    '/booking-flow': {
        title: '蒙古行程預約流程｜報價到出發5個步驟',
        description: '為您介紹蒙古行程的預約流程。從挑選行程、免費報價，到支付訂金、行前通知與出發，分5個步驟說明。',
        h1: '預約流程',
    },
    '/contact': {
        title: '聯絡我們｜蒙古旅遊諮詢',
        description: '聯絡 Milkyway Mongolia（蒙古當地旅行社）。預約、付款與行程內容相關問題，由專人透過 LINE 與電子郵件為您解答。',
        h1: '聯絡我們',
    },
    '/about': {
        title: '蒙古當地旅行社｜公司介紹',
        description: '蒙古國（外蒙古）當地旅行社 Milkyway Mongolia，是定居蒙古的代表與副代表共同創立的家族經營旅行社，於烏蘭巴托設有辦公室，直接安排貼近旅客需求的蒙古包團行程。',
        h1: '蒙古當地的旅行社 Milkyway Mongolia',
    },
    '/category/cat-1783395913935': {
        title: '蒙古健行・徒步行程｜4天3夜草原與山林',
        description: '蒙古健行行程：悠閒漫步遼闊草原，也能挑戰山路，從新手到進階者都能參加的4天3夜專屬包團。專屬導遊隨行，含住宿與餐食。',
        h1: '蒙古健行',
    },
    '/terms-of-service': { title: '使用條款', description: 'Milkyway Mongolia 的使用條款。', h1: '使用條款' },
    '/privacy-policy': { title: '隱私權政策', description: 'Milkyway Mongolia 的隱私權政策（個人資料保護方針）。', h1: '隱私權政策' },
    '/login': { title: '會員登入', description: '登入 Milkyway Mongolia 會員，查詢預約與報價。', h1: '會員登入' },
};

export const BRAND = ' | Milkyway Mongolia';

/** 검색에 나오면 안 되는 화면(관리자 · 로그인 · 마이페이지 · 예약 · 고객 문서) */
const PRIVATE = /^\/(admin|login|mypage|my-booking|chats|documents|estimate|estimate-complete|guide|guide-register|reservation|reservation-complete|reservation-status|payment|dev)(\/|$)|^\/(reviews|travel-mates)\/write$|^\/custom-estimate\/request$/;
export const isPrivatePath = (path: string): boolean => PRIVATE.test(path);

interface SeoProduct { name?: string | null; duration?: string | null; category?: string | null; description?: string | null; packageType?: string | null; package_type?: string | null; tags?: unknown }

/** 이름이 같은 상품(4일 · 5일, 전 패키지 · 알뜰)이 서로 다른 제목이 되게 날짜 · 지역 · 구분을 붙인다 */
export function productSeoTitle(p: SeoProduct): string {
    const name = String(p.name ?? '').trim();
    const days = String(p.duration ?? '').trim();
    const head = days && !name.includes(days) ? `${name} ${days}` : name;
    const area = String(p.category ?? '').trim().replace(/^蒙古[·・]/, '');
    let tags: unknown = p.tags;
    if (typeof tags === 'string') { try { tags = JSON.parse(tags); } catch { tags = []; } }
    const kind = tourKind({ packageType: p.packageType ?? p.package_type, tags });
    const tail = [area && !name.includes(area) ? `${area}行程` : '蒙古行程', kind ? KIND_LABEL[kind] : ''].filter(Boolean).join('・');
    return tail ? `${head}｜${tail}` : head;
}

/** 상품 설명의 첫머리만(이모지 · 줄바꿈 정리, 검색 결과에 보이는 길이) */
export function productSeoDescription(p: SeoProduct, fallback: string): string {
    const name = String(p.name ?? '').trim();
    const text = String(p.description ?? '').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').split(/\n/).map((s) => s.trim()).filter((s) => s && s !== name).join('').replace(/\s+/g, ' ').trim();
    if (!text) return fallback;
    const days = String(p.duration ?? '').trim();
    const full = days && !text.slice(0, 40).includes(days) ? `${name.includes(days) ? name : `${name}${days}`}。${text}` : text;
    if (full.length <= 120) return full;
    const cut = full.slice(0, 120);
    const end = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('！'));
    return end > 50 ? cut.slice(0, end + 1) : `${cut.slice(0, 118)}…`;
}
