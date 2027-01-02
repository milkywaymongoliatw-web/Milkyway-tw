import { Hono } from 'hono';
import { sendEmail, baseLayout, CUSTOMER_REPLY_TO } from '../../lib/mailer';
import { addDays, cronAllowed, escapeHtml, MAIL_FOOTER, sendOnce, taipeiDay, testBookingChecker, type DailyMailEnv } from '../../lib/dailyMail';

const app = new Hono<{ Bindings: DailyMailEnv }>();
const SITE_URL = 'https://milkywaymongolia-tw.com';
/** 끝난 지 이보다 오래된 여행에는 늦게 보내지 않는다 */
const MAX_AGE_DAYS = 30;

function formatDate(value: string) {
    const matched = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!matched) return value || '-';
    return `${Number(matched[1])}年${Number(matched[2])}月${Number(matched[3])}日`;
}

function reviewRequestTemplate(data: {
    customerName: string;
    reservationNumber: string;
    productName: string;
    endDate: string;
    reviewUrl: string;
}) {
    const customerName = escapeHtml(data.customerName);
    const reservationNumber = escapeHtml(data.reservationNumber);
    const productName = escapeHtml(data.productName);
    const endDate = escapeHtml(data.endDate);
    const reviewUrl = escapeHtml(data.reviewUrl);

    return baseLayout(`
<div class="header">
  <h1>Milkyway Mongolia</h1>
  <p>歡迎分享您的旅行心得</p>
</div>
<div class="body">
  <p class="greeting">${customerName} 貴賓</p>
  <p>衷心感謝您這次選擇Milkyway Mongolia。<br>這趟蒙古之旅，您還滿意嗎？</p>
  <div class="card">
    <div class="card-row"><span class="label">預訂編號</span><span class="value">${reservationNumber}</span></div>
    <div class="card-row"><span class="label">行程名稱</span><span class="value">${productName}</span></div>
    <div class="card-row"><span class="label">旅行結束日</span><span class="value">${endDate}</span></div>
  </div>
  <p>為了提升服務品質，也讓之後出發的旅客有所參考，誠摯邀請您分享旅行心得。</p>
  <div style="text-align:center;">
    <a class="btn" href="${reviewUrl}">撰寫旅遊評價</a>
  </div>
  <p style="font-size:13px;color:#6b8f88;">發表評價需使用Google帳號登入。開啟連結後，系統會自動選取您這次的預訂。</p>
</div>${MAIL_FOOTER}`);
}

// POST /api/cron/review-request — 여행이 끝난 다음 날(대만 날짜) 한 번
// 하루를 거른 경우에도 다음 실행 때 이어서 보낸다.
app.post('/', async (c) => {
    if (!(await cronAllowed(c.env, c.req.header('Authorization')))) return c.json({ error: 'Unauthorized' }, 401);

    const today = taipeiDay(new Date().toISOString());
    const oldest = addDays(today, -MAX_AGE_DAYS);
    const isTest = await testBookingChecker(c.env);
    const { results } = await c.env.DB.prepare(`
        SELECT id, reservation_number, product_name, customer_name, customer_email, end_date
        FROM reservations
        WHERE status IN ('confirmed', 'paid', 'completed')
          AND TRIM(COALESCE(customer_email, '')) <> '' AND end_date IS NOT NULL
        ORDER BY end_date ASC
    `).all<Record<string, any>>();

    let sent = 0;
    let skipped = 0;
    const errors: string[] = [];
    for (const r of results || []) {
        const end = taipeiDay(r.end_date);
        if (!end || end >= today || end < oldest || isTest(r as any)) { skipped++; continue; }
        const reviewUrl = `${SITE_URL}/reviews/write?reservationId=${encodeURIComponent(r.id)}`;
        try {
            const result = await sendOnce(c.env.DB, r.id, 'review_request', ['review_submitted'], () => sendEmail(
                c.env.RESEND_API_KEY,
                String(r.customer_email).trim(),
                `【這趟旅程還滿意嗎？】${r.product_name || '蒙古行程'} | Milkyway Mongolia`,
                reviewRequestTemplate({
                    customerName: r.customer_name || '旅客',
                    reservationNumber: r.reservation_number || String(r.id).slice(0, 8).toUpperCase(),
                    productName: r.product_name || '蒙古行程',
                    endDate: formatDate(end),
                    reviewUrl,
                }),
                { replyTo: CUSTOMER_REPLY_TO },
            ), { reviewUrl });
            if (result === 'sent') sent++; else skipped++;
        } catch (e) {
            errors.push(`${r.reservation_number || r.id}: ${e instanceof Error ? e.message : e}`.slice(0, 200));
        }
    }
    return c.json({ success: errors.length === 0, date: today, sent, skipped, errors });
});

export default app;
