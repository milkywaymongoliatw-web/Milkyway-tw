import list from '../lib/twPhotos.json';

/** 처음 한 번만 쓰는 사진 복사(일본 사이트 공개 사진 → 대만 창고). 이미 있는 사진은 건너뛴다. 끝나면 이 파일은 지운다. */
const SIZE = 40;
export const onRequestGet = async ({ env, request }: { env: { BUCKET: any }; request: Request }) => {
    const part = Number(new URL(request.url).searchParams.get('part') || 0);
    const todo = (list as string[]).slice(part * SIZE, (part + 1) * SIZE);
    const out = { part, parts: Math.ceil(list.length / SIZE), have: 0, copied: 0, failed: [] as string[] };
    const one = async (path: string) => {
        if (await env.BUCKET.head(path)) { out.have++; return; }
        const res = await fetch('https://mongolryokou.com/api/images/' + path);
        const type = res.headers.get('content-type') || '';
        if (!res.ok || !/^(image|video)\//.test(type)) { out.failed.push(`${path} ${res.status}`); return; }
        await env.BUCKET.put(path, await res.arrayBuffer(), { httpMetadata: { contentType: type } });
        out.copied++;
    };
    for (let i = 0; i < todo.length; i += 5) await Promise.all(todo.slice(i, i + 5).map((p) => one(p).catch((e) => { out.failed.push(`${p} ${e}`); })));
    return Response.json(out);
};
