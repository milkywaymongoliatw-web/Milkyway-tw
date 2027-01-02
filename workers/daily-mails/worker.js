/**
 * 대만 사이트의 자동 메일을 매일 한 번 부르는 작은 프로그램 (Cloudflare Worker, 이름 milkyway-tw-daily).
 * 시간 예약: 0 2 * * *  (= 매일 10:00 대만 시각)   연결: DB = milkyway-tw-db
 *
 * 저장된 비밀 값은 없다. 부를 때마다 일회용 통행증을 만들어 DB 에 해시만 남기고, 사이트가 확인하면서 지운다
 * (functions/lib/dailyMail.ts 의 cronAllowed). 결과는 settings 의 private_daily_mail_last 에 남는다.
 * 관리자용 매일 요약(daily-digest)은 부르지 않는다.
 */
const SITE = 'https://milkyway-tw.pages.dev';
const JOBS = ['payment-reminder', 'review-request'];

const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');

async function call(env, job) {
  const pass = hex(crypto.getRandomValues(new Uint8Array(32)));
  const hash = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pass)));
  await env.DB.prepare('DELETE FROM cron_pass WHERE created_at < ?').bind(Date.now() - 600000).run();
  await env.DB.prepare('INSERT INTO cron_pass (hash, created_at) VALUES (?, ?)').bind(hash, Date.now()).run();
  const res = await fetch(`${SITE}/api/cron/${job}`, { method: 'POST', headers: { Authorization: `Bearer ${pass}` } });
  return { status: res.status, body: (await res.text()).slice(0, 1000) };
}

async function run(env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS cron_pass (hash TEXT PRIMARY KEY, created_at INTEGER NOT NULL)').run();
  const out = { at: new Date().toISOString() };
  for (const job of JOBS) {
    try { out[job] = await call(env, job); } catch (e) { out[job] = { error: String(e).slice(0, 300) }; }
  }
  await env.DB.prepare("INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES ('private_daily_mail_last', ?, datetime('now'))")
    .bind(JSON.stringify(out)).run();
}

export default {
  async scheduled(_event, env, ctx) { ctx.waitUntil(run(env)); },
  async fetch() { return new Response('Not found', { status: 404 }); },
};
