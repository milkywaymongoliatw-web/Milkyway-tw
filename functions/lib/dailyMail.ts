import { adminEmailOf } from './adminMail';

/**
 * 매일 한 번 저절로 나가는 고객 메일(예약금 안내 · 후기 부탁)의 공통 규칙.
 * 부르는 쪽: workers/daily-mails (Cloudflare Worker 의 시간 예약, 매일 10:00 대만 시각).
 */
export interface DailyMailEnv {
    DB: D1Database;
    RESEND_API_KEY: string;
    ADMIN_EMAIL?: string;
    CRON_SECRET?: string;
}

const sha256 = async (text: string) =>
    Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))))
        .map((b) => b.toString(16).padStart(2, '0')).join('');

/** 통행증 유효 시간 */
const PASS_TTL_MS = 5 * 60 * 1000;

/**
 * 부를 수 있는 쪽인지 확인한다. 둘 중 하나면 통과.
 * 1) CRON_SECRET 이 설정돼 있고 값이 같을 때
 * 2) 시간 예약 Worker 가 같은 DB 의 cron_pass 표에 방금 남긴 일회용 통행증일 때
 *    (DB 에는 해시만 있고, 한 번 쓰면 지워진다 — 저장해 둘 비밀 값이 필요 없다)
 */
export async function cronAllowed(env: DailyMailEnv, authorization: string | undefined): Promise<boolean> {
    const token = /^Bearer (.{20,200})$/.exec(authorization || '')?.[1];
    if (!token) return false;
    const hash = await sha256(token);
    if (env.CRON_SECRET && hash === await sha256(env.CRON_SECRET)) return true;
    try {
        const used = await env.DB.prepare('DELETE FROM cron_pass WHERE hash = ? AND created_at > ?')
            .bind(hash, Date.now() - PASS_TTL_MS).run();
        return used.meta.changes === 1;
    } catch {
        return false; // 표가 아직 없음
    }
}

export interface MailRow {
    id: string;
    customer_name: string | null;
    customer_email: string | null;
}

const TEST_WORD = /(^|[^a-z])test([^a-z]|$)|測試|测试|테스트|テスト/i;

/** 관리자 · 회사 메일로 만든 예약과 「테스트」라고 적은 예약은 시험 예약으로 본다 */
export async function testBookingChecker(env: DailyMailEnv): Promise<(row: MailRow) => boolean> {
    const own = new Set(['milkywaymongoliatw@gmail.com', adminEmailOf(env).toLowerCase()].filter(Boolean));
    const admins = await env.DB.prepare("SELECT email FROM users WHERE role = 'admin' AND email IS NOT NULL").all<{ email: string }>();
    for (const a of admins.results || []) own.add(a.email.trim().toLowerCase());
    return (row) => {
        const email = String(row.customer_email || '').trim().toLowerCase();
        return own.has(email) || /@example\.(com|org|net)$/.test(email)
            || TEST_WORD.test(String(row.customer_name || '')) || TEST_WORD.test(email.split('@')[0]);
    };
}

const EVENTS = "json_each(CASE WHEN json_valid(history) AND json_type(history) = 'array' THEN history ELSE '[]' END)";
const MAX_FAILURES = 5;

/**
 * 예약마다 한 번만 보낸다.
 * 보내기 전에 「보내는 중」을 기록에 덧붙이고(이미 있으면 그만둠), 메일 회사가 분명히 거절했을 때만 다음 날 다시 시도한다.
 * 나갔는지 알 수 없는 경우에는 두 번 보내지 않도록 다시 보내지 않는다.
 */
export async function sendOnce(
    db: D1Database,
    id: string,
    kind: string,
    stopTypes: string[],
    send: () => Promise<unknown>,
    extra: Record<string, unknown> = {},
): Promise<'sent' | 'skipped'> {
    const [started, done, failed] = [`${kind}_processing`, `${kind}_sent`, `${kind}_failed`];
    const append = (entry: Record<string, unknown>) =>
        `json_insert(CASE WHEN json_valid(history) AND json_type(history) = 'array' THEN history ELSE '[]' END, '$[#]', json('${JSON.stringify(entry).replaceAll("'", "''")}'))`;
    const count = (type: string) => `(SELECT COUNT(*) FROM ${EVENTS} WHERE json_extract(value, '$.type') = '${type}')`;
    const now = () => new Date().toISOString();
    const stops = [done, ...stopTypes].map((t) => `'${t}'`).join(',');

    const claim = await db.prepare(`
        UPDATE reservations SET history = ${append({ type: started, date: now() })}
        WHERE id = ?
          AND NOT EXISTS (SELECT 1 FROM ${EVENTS} WHERE json_extract(value, '$.type') IN (${stops}))
          AND ${count(started)} <= ${count(failed)}
          AND ${count(failed)} < ${MAX_FAILURES}
    `).bind(id).run();
    if (!claim.meta.changes) return 'skipped';

    try {
        await send();
    } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        if (reason.startsWith('Resend error')) {
            await db.prepare(`UPDATE reservations SET history = ${append({ type: failed, date: now() })} WHERE id = ?`).bind(id).run();
        }
        throw error;
    }
    await db.prepare(`UPDATE reservations SET history = ${append({ type: done, date: now(), ...extra })} WHERE id = ?`).bind(id).run();
    return 'sent';
}

/** 저장된 날짜(「YYYY-MM-DD」 또는 ISO 시각) → 대만 날짜 「YYYY-MM-DD」. 못 읽으면 빈 값 */
export const taipeiDay = (value: unknown): string => {
    const raw = String(value || '');
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    const d = new Date(raw);
    return raw && !Number.isNaN(d.getTime()) ? new Date(d.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10) : '';
};

export const addDays = (day: string, n: number) =>
    new Date(Date.parse(`${day}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);

export const escapeHtml = (value: string) => value
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');

export const MAIL_FOOTER = `
<div class="footer">
  Milkyway Mongolia 蒙古銀河<br>
  <a href="https://milkywaymongolia-tw.com">milkywaymongolia-tw.com</a> |
  <a href="mailto:milkywaymongoliatw@gmail.com">milkywaymongoliatw@gmail.com</a> |
  <a href="https://www.instagram.com/milkyway.mongolia_tw/">Instagram</a>
</div>`;
