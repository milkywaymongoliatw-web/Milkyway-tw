import { SEO_CONSTANTS } from '../src/constants/seo';

/** 본 주소만 연다. /api 는 막지 않는다 — 구글이 화면을 그릴 때 상품과 사진을 여기서 받는다. */
export const onRequestGet: PagesFunction = (context) => {
    const open = new URL(context.request.url).hostname === new URL(SEO_CONSTANTS.SITE_URL).hostname;
    const body = open
        ? `User-agent: *\nAllow: /\n\nSitemap: ${SEO_CONSTANTS.SITE_URL}/sitemap.xml\n`
        : 'User-agent: *\nDisallow: /\n';
    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
};
