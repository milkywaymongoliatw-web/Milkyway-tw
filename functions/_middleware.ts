import { SEO_CONSTANTS } from '../src/constants/seo';
import { isPrivatePath } from '../src/lib/pageSeo';

/**
 * 검색에 나오는 주소는 milkywaymongolia-tw.com 하나뿐(2027-01-02 공개).
 * 시험 주소(*.pages.dev)는 통째로, 본 주소에서는 관리자 · 로그인 · 마이페이지 · 예약 · 고객 문서만 noindex.
 */
const MAIN_HOST = new URL(SEO_CONSTANTS.SITE_URL).hostname;

export const onRequest: PagesFunction = async (context) => {
    const response = await context.next();
    const { hostname, pathname } = new URL(context.request.url);
    if (hostname === MAIN_HOST && !isPrivatePath(pathname)) return response;
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
};
