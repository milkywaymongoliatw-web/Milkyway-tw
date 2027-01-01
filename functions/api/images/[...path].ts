import { Hono } from 'hono';

type Env = {
    BUCKET: any;
};

/**
 * 처음 옮겨 온 상품 · 배너 사진은 일본 사이트(같은 회사)의 공개 사진이다. 우리 창고(R2)에 아직 없으면
 * 거기서 한 번만 읽어 와 저장한다(읽기만 함). 공개 사진 폴더만 허용한다.
 */
const SOURCE = 'https://mongolryokou.com/api/images/';
const PUBLIC_FOLDERS = /^(banners|categories|products|product-details|tourist-spots|hotels|accommodations|designs|design-spots|day-scenes|magazines)\/[\w./-]+$/;

async function copyFromSource(bucket: any, path: string, later: (p: Promise<unknown>) => void): Promise<Response | null> {
    if (!PUBLIC_FOLDERS.test(path) || path.includes('..')) return null;
    const res = await fetch(SOURCE + path);
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !/^(image|video)\//.test(type)) return null;
    const body = await res.arrayBuffer();
    later(bucket.put(path, body, { httpMetadata: { contentType: type } }));
    return new Response(body, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=31536000', 'X-Content-Type-Options': 'nosniff' } });
}

const app = new Hono<{ Bindings: Env }>();

app.get('/*', async (c) => {
    // The path will be something like `/api/images/banners/1234.webp`
    // We can extract the relative path from the request URL
    const url = new URL(c.req.url);
    const path = url.pathname.replace('/api/images/', '');

    if (!path) {
        return c.json({ error: 'No image path provided' }, 400);
    }

    // private/ 아래(고객 서명 영수증 등)는 공개하지 않는다 — 관리자 전용 라우트로만(functions/lib/balanceReceipts.ts)
    if (/^private(\/|%2f)/i.test(path) || /(^|\/)\.\.(\/|$)/.test(path)) {
        return c.json({ error: 'Image not found' }, 404);
    }

    if (!c.env.BUCKET) {
        return c.json({ error: 'Storage not configured properly' }, 500);
    }

    try {
        const object = await c.env.BUCKET.get(path);

        if (!object) {
            const copied = await copyFromSource(c.env.BUCKET, path, (p) => c.executionCtx.waitUntil(p));
            return copied ?? c.json({ error: 'Image not found' }, 404);
        }

        const headers = new Headers();
        object.writeHttpMetadata(headers);
        headers.set('etag', object.httpEtag);
        // Add cache control for better performance
        headers.set('Cache-Control', 'public, max-age=31536000');
        // Serve uploads strictly as the type they were stored with.
        headers.set('X-Content-Type-Options', 'nosniff');

        return new Response(object.body, {
            headers,
        });
    } catch (e: any) {
        console.error('API Images Error:', e);
        return c.json({ error: 'Failed to fetch image' }, 500);
    }
});

export default app;
