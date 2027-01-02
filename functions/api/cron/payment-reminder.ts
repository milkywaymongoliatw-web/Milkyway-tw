import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { reservations } from '../../../src/db/schema/reservations';
import { eq, and, lt } from 'drizzle-orm';
import { sendEmail, baseLayout, CUSTOMER_REPLY_TO } from '../../lib/mailer';

interface Env {
    DB: D1Database;
    RESEND_API_KEY: string;
    ADMIN_EMAIL: string;
    CRON_SECRET: string;
}

const app = new Hono<{ Bindings: Env }>();

function tplPaymentReminder(data: { customerName: string; reservationNumber: string; productName: string; depositAmount: number }) {
    return baseLayout(`
<div class="header">
  <h1>🐴 Milkyway Mongolia</h1>
  <p>付款提醒</p>
</div>
<div class="body">
  <p class="greeting">${data.customerName} 貴賓</p>
  <p>感謝您的預訂。<br>我們尚未確認到您的訂金付款。</p>
  <div class="card">
    <div class="card-row"><span class="label">預訂編號</span><span class="value" style="color:#1eb496;font-size:18px;font-weight:800;">${data.reservationNumber}</span></div>
    <div class="card-row"><span class="label">行程名稱</span><span class="value">${data.productName}</span></div>
    <div class="card-row"><span class="label">訂金（PayPal）</span><span class="value" style="color:#1eb496;">NT$${data.depositAmount.toLocaleString()}</span></div>
  </div>
  <div class="alert">
    <strong>⚠️ 付款期限即將到期</strong><br><br>
    PayPal帳單已寄送至此電子郵件地址。<br>
    請查看電子郵件，並<strong>於期限內完成付款</strong>，謝謝您。<br><br>
    若找不到郵件，也請查看 <strong>垃圾郵件匣</strong> 。
  </div>
  <p style="font-size:14px;color:#4a6b64;">
    如有任何疑問，請來信 <a href="mailto:milkywaymongoliatw@gmail.com" style="color:#1eb496;">milkywaymongoliatw@gmail.com</a> 與我們聯絡。
  </p>
  <a class="btn" href="https://milkywaymongolia-tw.com/mypage/reservations">查看預訂</a>
</div>
<div class="footer">
  <a href="https://milkywaymongolia-tw.com">milkywaymongolia-tw.com</a> |
  <a href="mailto:milkywaymongoliatw@gmail.com">milkywaymongoliatw@gmail.com</a> |
  <a href="https://www.instagram.com/milkyway.mongolia_tw/">Instagram</a>
</div>`);
}

// POST /api/cron/payment-reminder
// Called by external cron service (e.g. cron-job.org) with Authorization: Bearer <CRON_SECRET>
app.post('/', async (c) => {
    const auth = c.req.header('Authorization');
    if (!c.env.CRON_SECRET || auth !== `Bearer ${c.env.CRON_SECRET}`) {
        return c.json({ error: 'Unauthorized' }, 401);
    }

    const db = drizzle(c.env.DB);
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const pending = await db
        .select()
        .from(reservations)
        .where(and(eq(reservations.status, 'pending_payment'), lt(reservations.createdAt, cutoff)))
        .all();

    let sent = 0;
    const errors: string[] = [];

    for (const r of pending) {
        if (!r.customerEmail) continue;

        const history: any[] = r.history ? JSON.parse(r.history) : [];
        if (history.some((h) => h.type === 'reminder_sent')) continue;

        try {
            await sendEmail(
                c.env.RESEND_API_KEY,
                r.customerEmail,
                `【付款提醒】${r.productName || '行程'} 訂金確認 | Milkyway Mongolia`,
                tplPaymentReminder({
                    customerName: r.customerName || '旅客',
                    reservationNumber: r.reservationNumber || r.id.slice(0, 8).toUpperCase(),
                    productName: r.productName || '行程',
                    depositAmount: r.depositAmount || 0,
                }),
                { replyTo: CUSTOMER_REPLY_TO },
            );

            history.push({ type: 'reminder_sent', date: new Date().toISOString() });
            await db
                .update(reservations)
                .set({ history: JSON.stringify(history) })
                .where(eq(reservations.id, r.id))
                .run();

            sent++;
        } catch (e: any) {
            errors.push(`${r.id}: ${e.message}`);
        }
    }

    return c.json({ success: true, sent, skipped: pending.length - sent - errors.length, errors });
});

export default app;