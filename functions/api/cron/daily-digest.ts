import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { reservations } from '../../../src/db/schema/reservations';
import { eq, and, like } from 'drizzle-orm';
import { sendEmail, baseLayout } from '../../lib/mailer';
import { adminEmailOf } from '../../lib/adminMail';

interface Env {
    DB: D1Database;
    RESEND_API_KEY: string;
    ADMIN_EMAIL: string;
    CRON_SECRET: string;
}

const app = new Hono<{ Bindings: Env }>();

function tplDailyDigest(data: {
    date: string;
    departures: any[];
    unpaid: any[];
    newToday: any[];
}) {
    const fmt = (n: number) => n.toLocaleString();

    const departureRows = data.departures.length
        ? data.departures.map(r => `
    <tr>
      <td style="color:#1eb496;font-weight:700;">${r.reservationNumber || '-'}</td>
      <td>${r.customerName || '-'}</td>
      <td>${r.productName || '-'}</td>
      <td>${r.travelers || 1}人</td>
    </tr>`).join('')
        : '<tr><td colspan="4" style="color:#9ca3af;text-align:center;">今日無出發</td></tr>';

    const unpaidRows = data.unpaid.length
        ? data.unpaid.map(r => `
    <tr>
      <td style="color:#ef4444;font-weight:700;">${r.reservationNumber || '-'}</td>
      <td>${r.customerName || '-'}</td>
      <td>${r.productName || '-'}</td>
      <td style="color:#ef4444;">NT$${fmt(r.depositAmount || 0)}</td>
    </tr>`).join('')
        : '<tr><td colspan="4" style="color:#9ca3af;text-align:center;">沒有未付款項 ✅</td></tr>';

    const newRows = data.newToday.length
        ? data.newToday.map(r => `
    <tr>
      <td style="color:#1eb496;font-weight:700;">${r.reservationNumber || '-'}</td>
      <td>${r.customerName || '-'}</td>
      <td>${r.productName || '-'}</td>
      <td>NT$${fmt(r.totalPrice || 0)}</td>
    </tr>`).join('')
        : '<tr><td colspan="4" style="color:#9ca3af;text-align:center;">今日無新預訂</td></tr>';

    return baseLayout(`
<div class="header">
  <h1>📊 每日報告</h1>
  <p>${data.date} | Milkyway Mongolia</p>
</div>
<div class="body">
  <p class="greeting">早安，以下是今日的預訂狀況。</p>

  <h3 style="color:#1a2e2a;margin-top:28px;margin-bottom:8px;">✈️ 今日出發 (${data.departures.length}件)</h3>
  <table>
    <tr><th>預訂編號</th><th>旅客</th><th>行程</th><th>人數</th></tr>
    ${departureRows}
  </table>

  <h3 style="color:#1a2e2a;margin-top:28px;margin-bottom:8px;">⚠️ 未付款預訂 (${data.unpaid.length}件)</h3>
  <table>
    <tr><th>預訂編號</th><th>旅客</th><th>行程</th><th>訂金</th></tr>
    ${unpaidRows}
  </table>

  <h3 style="color:#1a2e2a;margin-top:28px;margin-bottom:8px;">🆕 今日新預訂 (${data.newToday.length}件)</h3>
  <table>
    <tr><th>預訂編號</th><th>旅客</th><th>行程</th><th>合計</th></tr>
    ${newRows}
  </table>

  <a class="btn" href="https://milkywaymongolia-tw.com/admin/reservations" style="margin-top:28px;">開啟管理後台</a>
</div>
<div class="footer">Milkyway Mongolia 管理系統 | 自動發送郵件</div>`);
}

// POST /api/cron/daily-digest
app.post('/', async (c) => {
    const auth = c.req.header('Authorization');
    if (!c.env.CRON_SECRET || auth !== `Bearer ${c.env.CRON_SECRET}`) {
        return c.json({ error: 'Unauthorized' }, 401);
    }

    const db = drizzle(c.env.DB);
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    const [departures, unpaid, newToday] = await Promise.all([
        db.select().from(reservations).where(like(reservations.startDate, `${today}%`)).all(),
        db.select().from(reservations).where(eq(reservations.status, 'pending_payment')).all(),
        db.select().from(reservations).where(like(reservations.createdAt, `${today}%`)).all(),
    ]);

    const adminEmail = adminEmailOf(c.env);
    const dateLabel = new Date().toLocaleDateString('zh-TW', {
        year: 'numeric', month: 'long', day: 'numeric', weekday: 'short',
    });

    await sendEmail(
        c.env.RESEND_API_KEY,
        adminEmail,
        `【每日報告】${today} 的預訂狀況 | Milkyway Mongolia`,
        tplDailyDigest({ date: dateLabel, departures, unpaid, newToday }),
    );

    return c.json({
        success: true,
        departures: departures.length,
        unpaid: unpaid.length,
        newToday: newToday.length,
    });
});

export default app;