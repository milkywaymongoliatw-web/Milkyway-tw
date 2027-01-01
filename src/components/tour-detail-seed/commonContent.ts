import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import type { ProductFAQ, TourNotices } from '../../types/product';
import { cleanNotices, DEFAULT_NOTICES } from './tourDetailContent';

/*
 * 모든 상품이 같이 쓰는 FAQ · 유의사항(상품에 따로 쓴 것이 없을 때 고객 화면에 나오는 것).
 *   FAQ      = /api/tour-faqs (faqs 표 'tour-common' — 관리자 FAQ 관리 「상품 공통 FAQ」 탭과 같은 데이터), 비면 아래 기본 문구
 *   유의사항 = settings 의 common_notices (JSON TourNotices), 비면 tourDetailContent 의 DEFAULT_NOTICES
 * 관리자 상품 편집 「상세 정보」 탭에서 공통으로 고칠 수 있음(ProductFaqEditor · ProductNoticeEditor).
 */

export const COMMON_NOTICES_KEY = 'common_notices';
export const COMMON_NOTICES_QUERY = ['commonNotices'] as const;
export const COMMON_FAQS_QUERY = ['tourFaqs'] as const;

/** 공통 FAQ 를 한 번도 저장하지 않았을 때(또는 비웠을 때) 나오는 기본 문구 */
export const DEFAULT_PRODUCT_FAQS: ProductFAQ[] = [
    { q: '出發前需要準備什麼？', a: '需要準備國際線機票、護照 (效期6個月以上) 與蒙古簽證。本公司也可協助申請簽證。由於溫差大，不分季節都務必攜帶外套。' },
    { q: '請問取消規定為何？', a: '訂金將用於預付飯店及住宿設施費用，因此取消行程時恕不退還。如需取消或變更日程，請儘早透過LINE或電子郵件與我們聯絡。' },
    { q: '入住蒙古包有提供寢具嗎？', a: '所有蒙古包營地皆備有床鋪、床墊、毛毯與毛巾。冬季另提供電熱毯。' },
    { q: '一個人也可以參加嗎？', a: '當然可以。單人參加需加收 NT$3,700 (單人房差額)。也歡迎利用徵旅伴留言板。' },
    { q: '可以配合食物過敏需求嗎？', a: '只要事先告知，我們會針對食物過敏或宗教飲食限制個別安排。也可提供素食、純素餐點。' },
    { q: '當地的通訊方式？', a: '烏蘭巴托市區全面支援4G。戈壁與特勒吉部分地區訊號較弱。導遊持有衛星電話，可進行緊急聯絡。' },
];

/** 공통 FAQ — stored: 저장된 것(없으면 빈 배열), items: 고객 화면에 나오는 것 */
export function useCommonFaqs(): { stored: ProductFAQ[]; items: ProductFAQ[]; isDefault: boolean; loading: boolean } {
    const { data, isLoading } = useQuery({
        queryKey: COMMON_FAQS_QUERY,
        staleTime: 1000 * 60 * 5,
        queryFn: async () => {
            try {
                const rows = await api.tourFaqs.list();
                return Array.isArray(rows) ? rows.map((r): ProductFAQ => ({ q: r.question, a: r.answer })) : [];
            } catch (e) {
                console.error('tour-faqs fetch failed:', e);
                return [] as ProductFAQ[];
            }
        },
    });
    const stored = data ?? [];
    return { stored, items: stored.length > 0 ? stored : DEFAULT_PRODUCT_FAQS, isDefault: stored.length === 0, loading: isLoading };
}

export function parseCommonNotices(raw: unknown): TourNotices | null {
    if (typeof raw !== 'string' || !raw.trim()) return null;
    try {
        return cleanNotices(JSON.parse(raw) as TourNotices);
    } catch {
        return null;
    }
}

/** 공통 유의사항 — notices: 고객 화면에 나오는 것, isDefault: 아직 저장하지 않아 코드의 기본 문구 */
export function useCommonNotices(): { notices: TourNotices; isDefault: boolean; loading: boolean } {
    const { data, isLoading } = useQuery({
        queryKey: COMMON_NOTICES_QUERY,
        staleTime: 1000 * 60 * 5,
        queryFn: async () => {
            try {
                const res = await api.settings.get(COMMON_NOTICES_KEY);
                return parseCommonNotices(res?.value);
            } catch (e) {
                console.error('common notices fetch failed:', e);
                return null;
            }
        },
    });
    return { notices: data ?? DEFAULT_NOTICES, isDefault: !data, loading: isLoading };
}

/** 고객 화면에 나가는 글에 한글이 섞였는지 (공통 저장 전에 막음 — 고객 화면에 한국어 금지) */
export const hasHangul = (s: string) => /[ㄱ-ㆎ가-힣]/.test(s);
