import { Hono } from 'hono';
import { sendEmail, baseLayout, CUSTOMER_REPLY_TO } from '../../lib/mailer';
import { readInvoice } from '../../lib/reservationInvoice';
import { cronAllowed, escapeHtml, MAIL_FOOTER, sendOnce, taipeiDay, testBookingChecker, type DailyMailEnv } from '../../lib/dailyMail';

const app = new Hono<{ Bindings: DailyMailEnv }>();
const DAY_MS = 24 * 60 * 60 * 1000;

/** 「2027-01-02 03:04:05」(DB 기본값, UTC) 과 ISO 시각을 모두 읽는다 */
const utcTime = (value: unknown) => {
    const raw = String(value || '');
    return Date.parse(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(raw) ? `${raw.replace(' ', 'T')}Z` : raw);
};

function tplPaymentReminder(data: { customerName: string; reservationNumber: string; productName: string; depositAmount: number }) {
    return baseLayout(`
<div class="header">
  <h1>Milkyway Mongolia</h1>
  <p>訂金付款提醒</p>
</div>
<div class="body">
  <p class="greeting">${escapeHtml(data.customerName)} 貴賓</p>
  <p>感謝您的預訂。<br>我們尚未確認到您的訂金付款。</p>
  <div class="card">
    <div class="card-row"><span class="label">預訂編號</span><span class="value" style="color:#1eb496;font-size:18px;font-weight:800;">${escapeHtml(data.reservationNumber)}</span></div>
    <div class="card-row"><span class="label">行程名稱</span><span class="value">${escapeHtml(data.productName)}</span></div>
    <div class="card-row"><span class="label">訂金（PayPal）</span><span class="value" style="color:#1eb496;">NT$${Math.round(data.depositAmount).toLocaleString('en-US')}</span></div>
  </div>
  <div class="highlight">
    PayPal帳單已寄送至此電子郵件地址，請開啟該郵件完成付款。<br>
    若找不到帳單，請查看<strong>垃圾郵件匣</strong>，或由下方的預訂頁面付款。<br><br>
    若您已完成付款，請忽略此信。
  </div>
  <p style="font-size:14px;color:#4a6b64;">尾款請於抵達蒙古後，以新台幣現金支付給導遊。</p>
  <p style="font-size:14px;color:#4a6b64;">
    如有任何疑問，請來信 <a href="mailto:milkywaymongoliatw@gmail.com" style="color:#1eb496;">milkywaymongoliatw@gmail.com</a> 與我們聯絡。
  </p>
  <div style="text-align:center;"><a class="btn" href="https://milkywaymongolia-tw.com/mypage/reservations">查看預訂</a></div>
</div>${MAIL_FOOTER}`);
}

// POST /api/cron/payment-reminder — 예약하고 하루가 지나도 예약금이 들어오지 않은 고객에게 한 번
app.post('/', async (c) => {
    if (!(await cronAllowed(c.env, c.req.header('Authorization')))) return c.json({ error: 'Unauthorized' }, 401);

    const today = taipeiDay(new Date().toISOString());
    const isTest = await testBookingChecker(c.env);
    const { results } = await c.env.DB.prepare(`
        SELECT * FROM reservations
        WHERE status = 'pending_payment' AND COALESCE(deposit_status, 'unpaid') <> 'paid'
          AND COALESCE(deposit_amount, 0) > 0 AND TRIM(COALESCE(customer_email, '')) <> ''
    `).all<Record<string, any>>();

    let sent = 0;
    let skipped = 0;
    const errors: string[] = [];
    for (const r of results || []) {
        const created = utcTime(r.created_at);
        const start = taipeiDay(r.start_date);
        const waiting = Number.isFinite(created) && Date.now() - created >= DAY_MS;
        // 청구서가 아직 안 나간 예약 · 이미 출발한 예약 · 시험 예약에는 보내지 않는다
        if (!waiting || !readInvoice(r) || (start && start <= today) || isTest(r as any)) { skipped++; continue; }
        try {
            const result = await sendOnce(c.env.DB, r.id, 'reminder', ['payment_confirmed'], () => sendEmail(
                c.env.RESEND_API_KEY,
                String(r.customer_email).trim(),
                `【訂金付款提醒】${r.product_name || '蒙古行程'} | Milkyway Mongolia`,
                tplPaymentReminder({
                    customerName: r.customer_name || '旅客',
                    reservationNumber: r.reservation_number || String(r.id).slice(0, 8).toUpperCase(),
                    productName: r.product_name || '蒙古行程',
                    depositAmount: Number(r.deposit_amount) || 0,
                }),
                { replyTo: CUSTOMER_REPLY_TO },
            ));
            if (result === 'sent') sent++; else skipped++;
        } catch (e) {
            errors.push(`${r.reservation_number || r.id}: ${e instanceof Error ? e.message : e}`.slice(0, 200));
        }
    }
    return c.json({ success: errors.length === 0, date: today, sent, skipped, errors });
});

export default app;
