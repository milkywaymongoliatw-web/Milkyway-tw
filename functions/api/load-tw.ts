import data from '../lib/twStart.json';

/** 처음 한 번만 쓰는 상품 자료 넣기. 이미 있는 줄은 건드리지 않는다(INSERT OR IGNORE). 다 넣은 뒤 이 파일은 지운다. */
const SIZE = 35;
export const onRequestGet = async ({ env, request }: { env: { DB: any }; request: Request }) => {
    const part = Number(new URL(request.url).searchParams.get('part') || 0);
    const { tables, rows } = data as unknown as { tables: string[]; rows: [string, Record<string, unknown>][] };
    const run = part === 0
        ? tables.map((s) => env.DB.prepare(s))
        : rows.slice((part - 1) * SIZE, part * SIZE).map(([t, r]) => {
            const k = Object.keys(r);
            return env.DB.prepare(`INSERT OR IGNORE INTO ${t} (${k.join(',')}) VALUES (${k.map(() => '?').join(',')})`).bind(...Object.values(r));
        });
    if (run.length) await env.DB.batch(run);
    return Response.json({ part, done: run.length, parts: Math.ceil(rows.length / SIZE) });
};
