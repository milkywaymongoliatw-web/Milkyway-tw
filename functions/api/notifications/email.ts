import { Hono } from 'hono';
import { createNotification } from './index';
import { getSessionUser } from '../../lib/userAuth';
import { sendAdminEmail } from '../../lib/adminMail';
import { recordQuoteMailResult } from '../../lib/quoteTracking';
import { readReservationHistory, recordCustomerMailFailure } from '../../lib/historyLog';

interface Env {
    DB: any;
    RESEND_API_KEY: string;
    ADMIN_EMAIL: string;
}

const app = new Hono<{ Bindings: Env }>();

const FROM = 'Milkyway Mongolia <noreply@milkywaymongolia-tw.com>';
const SITE_URL = 'https://milkywaymongolia-tw.com';
const CONTACT_EMAIL = 'milkywaymongoliatw@gmail.com';

async function sendEmail(apiKey: string, to: string | string[], subject: string, html: string) {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            from: FROM,
            to: Array.isArray(to) ? to : [to],
            subject,
            html,
            reply_to: CONTACT_EMAIL,
        }),
    });

    if (!res.ok) {
        const err = await res.text();
        throw new Error(`Resend error: ${err}`);
    }

    return res.json();
}

function escapeHtml(value: unknown) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function money(value: unknown) {
    if (value === null || value === undefined || value === '') return '-';
    if (typeof value === 'number') return `NT$${value.toLocaleString('zh-TW')}`;
    return escapeHtml(value);
}

function fieldRows(rows: Array<[string, unknown]>) {
    return rows
        .filter(([, value]) => value !== undefined && value !== null && value !== '')
        .map(([label, value]) => `
            <tr>
                <th>${escapeHtml(label)}</th>
                <td>${escapeHtml(value)}</td>
            </tr>
        `)
        .join('');
}

function cta(label: string, url: string) {
    return `
        <div class="cta-wrap">
            <a class="btn" href="${escapeHtml(url)}">${escapeHtml(label)}</a>
            <p class="url-note">若無法開啟，請複製此連結：<br><span>${escapeHtml(url)}</span></p>
        </div>
    `;
}

function baseLayout(preheader: string, content: string) {
    return `<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Milkyway Mongolia</title>
<style>
  body{margin:0;padding:0;background:#f3f7f6;color:#102522;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang TC","Microsoft JhengHei",sans-serif;line-height:1.65;}
  .preheader{display:none!important;visibility:hidden;opacity:0;color:transparent;height:0;width:0;overflow:hidden;}
  .wrap{max-width:640px;margin:28px auto;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(15,118,110,.12);}
  .header{background:#0f766e;padding:30px 34px;color:#fff;}
  .brand{font-size:13px;letter-spacing:.18em;text-transform:uppercase;opacity:.82;margin:0 0 8px;}
  .header h1{font-size:22px;line-height:1.35;margin:0;font-weight:800;}
  .body{padding:34px;}
  .lead{font-size:16px;font-weight:700;margin:0 0 14px;color:#102522;}
  p{font-size:14px;margin:0 0 16px;color:#365a55;}
  .notice{background:#ecfdf9;border:1px solid #c8eee5;border-radius:14px;padding:16px 18px;margin:22px 0;color:#234d47;font-size:14px;}
  .panel{border:1px solid #e4eeeb;border-radius:14px;overflow:hidden;margin:22px 0;background:#fbfefd;}
  .panel-title{margin:0;padding:13px 16px;background:#f2faf8;color:#0f766e;font-size:13px;font-weight:800;letter-spacing:.04em;}
  table{width:100%;border-collapse:collapse;}
  th,td{font-size:14px;padding:12px 16px;border-top:1px solid #e4eeeb;vertical-align:top;}
  th{width:34%;text-align:left;color:#6b817d;font-weight:700;background:#fbfefd;}
  td{color:#122d29;font-weight:650;text-align:right;}
  .steps{padding-left:18px;margin:10px 0 0;color:#365a55;font-size:14px;}
  .steps li{margin:6px 0;}
  .cta-wrap{text-align:center;margin:28px 0 20px;}
  .btn{display:inline-block;background:#0f766e;color:#fff!important;text-decoration:none;border-radius:12px;padding:14px 28px;font-size:15px;font-weight:800;}
  .url-note{font-size:12px;color:#78918d;margin-top:10px;word-break:break-all;}
  .url-note span{color:#0f766e;}
  .footer{background:#f7faf9;padding:22px 34px;text-align:center;font-size:12px;color:#6b817d;}
  .footer a{color:#0f766e;text-decoration:none;font-weight:700;}
  @media(max-width:680px){.wrap{margin:0;border-radius:0}.header,.body,.footer{padding-left:22px;padding-right:22px}th,td{display:block;width:auto;text-align:left}td{padding-top:0;border-top:none}th{padding-bottom:4px}}
</style>
</head>
<body>
<div class="preheader">${escapeHtml(preheader)}</div>
<div class="wrap">${content}</div>
</body>
</html>`;
}

function footer() {
    return `
        <div class="footer">
            Milkyway Mongolia / Mongolia Milky Way Travel<br>
            <a href="${SITE_URL}">milkywaymongolia-tw.com</a> · <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> · <a href="https://www.instagram.com/milkyway.mongolia_tw/">Instagram</a>
        </div>
    `;
}

export function tplReservationRequested(data: any) {
    return baseLayout('已收到您的預訂申請。以下為您說明訂金付款方式。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>已收到您的預訂申請</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 貴賓</p>
  <p>衷心感謝您向Milkyway Mongolia提出預訂申請。專人確認內容後，將為您說明訂金付款方式與後續流程。</p>
  <div class="panel">
    <p class="panel-title">預訂內容</p>
    <table>${fieldRows([
        ['預訂編號', data.reservationId || data.reservationNumber],
        ['行程名稱', data.productName],
        ['訂金', money(data.depositAmount)],
        ['當地預計付款金額', money(data.localAmount)],
    ])}</table>
  </div>
  <div class="notice">
    <strong>後續流程</strong>
    <ol class="steps">
      <li>PayPal帳單將另以電子郵件寄送。</li>
      <li>確認收到訂金後，即開始安排行程。</li>
      <li>將依序提供確定行程表、契約書與導遊資訊。</li>
    </ol>
  </div>
  ${cta('查看預訂狀況', `${SITE_URL}/mypage/reservations${data.reservationDbId ? `/${data.reservationDbId}` : ''}`)}
</div>
${footer()}`);
}

export function tplPaymentConfirmed(data: any) {
    return baseLayout('已確認收到您的訂金。以下為您說明後續安排。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>已確認收到您的訂金</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 貴賓</p>
  <p>已確認您的訂金付款，謝謝您。我們將陸續為您進行當地的旅遊安排。</p>
  <div class="panel">
    <p class="panel-title">付款內容</p>
    <table>${fieldRows([
        ['預訂編號', data.reservationNumber || data.reservationId],
        ['行程名稱', data.productName],
        ['已付金額', money(data.paymentAmount)],
        ['當地預計付款金額', money(data.balanceAmount)],
    ])}</table>
  </div>
  <div class="notice">
    <strong>後續流程</strong>
    <ol class="steps">
      <li>將進行住宿、車輛、導遊等當地安排。</li>
      <li>將依序提供確定行程表與國外旅遊契約書。</li>
      <li>尾款的付款方式與期限，將於出發前另行通知。</li>
    </ol>
  </div>
  ${cta('查看預訂狀況', `${SITE_URL}/mypage/reservations${data.reservationDbId ? `/${data.reservationDbId}` : ''}`)}
</div>
${footer()}`);
}

/** 예약 확정 안내 — 관리자가 직접 확정하면서 「메일 보내기」를 골랐을 때만 나간다 (functions/lib/customerMail.ts) */
export function tplReservationConfirmed(data: any) {
    const steps = [
        ...(data.depositPaid ? [] : ['若您尚未支付訂金，請透過PayPal帳單完成付款。']),
        ...(data.docsSent ? [] : ['確定行程表與國外旅遊契約書將另以電子郵件寄送。']),
        '請於國外旅遊契約書頁面填寫參加者資料與航班資訊。',
        '尾款請於抵達蒙古後，以新台幣現金支付給導遊。',
    ];
    return baseLayout('您的預訂已確認。請查看預訂內容與後續流程。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>您的預訂已確認</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 貴賓</p>
  <p>衷心感謝您選擇Milkyway Mongolia。${data.depositPaid ? '訂金已確認入帳，' : ''}我們已依下列內容為您確認預訂。</p>
  <div class="panel">
    <p class="panel-title">您的預訂內容</p>
    <table>${fieldRows([
        ['預訂編號', data.reservationNumber],
        ['行程名稱', data.productName],
        ['旅行期間', data.travelDates],
        ['人數', data.people],
        ['團費總額', data.totalAmount ? money(data.totalAmount) : ''],
        [data.depositPaid ? '訂金（已付款）' : '訂金', data.depositAmount ? money(data.depositAmount) : ''],
        ['當地付款金額', data.balanceAmount ? money(data.balanceAmount) : ''],
    ])}</table>
  </div>
  <div class="notice">
    <strong>後續流程</strong>
    <ol class="steps">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>
  </div>
  <p>如有任何疑問或需求，請直接回覆此郵件。</p>
  ${cta('查看預訂內容', `${SITE_URL}/mypage/reservations${data.reservationDbId ? `/${data.reservationDbId}` : ''}`)}
</div>
${footer()}`);
}

/** 계약서 작성 요청 — 관리자가 「작성 요청」을 눌렀을 때만 나간다 */
export function tplContractReminder(data: any) {
    return baseLayout('敬請填寫國外旅遊契約書。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>國外旅遊契約書填寫通知</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 貴賓</p>
  <p>先前寄送給您的國外旅遊契約書，目前尚未確認到您的填寫內容。為了順利進行旅遊安排，請您於方便時透過下方頁面填寫。</p>
  <div class="panel">
    <p class="panel-title">旅遊資訊</p>
    <table>${fieldRows([
        ['預訂編號', data.reservationNumber],
        ['行程名稱', data.productName],
        ['旅行期間', data.travelDates],
    ])}</table>
  </div>
  <div class="notice">
    <strong>需填寫的內容</strong>
    <ol class="steps">
      <li>所有參加者的姓名（與護照相同）、出生年月日、性別、電話號碼</li>
      <li>往返航班資訊</li>
      <li>確認契約內容並簽名</li>
    </ol>
  </div>
  <p>若您尚未確定機票，請先填寫航班以外的項目，確定後再從同一頁面補填。若您已完成填寫，請忽略此郵件，敬請見諒。</p>
  ${cta('填寫契約書', `${SITE_URL}/documents/contract/${data.reservationDbId || ''}`)}
</div>
${footer()}`);
}

/** 고객이 계약서를 작성했다는 관리자 알림 — 여권 정보는 메일에 넣지 않고 관리자 화면에서 본다 */
export function tplAdminContractSubmitted(data: any) {
    return baseLayout('고객이 여행 계약서를 작성했습니다.', `
<div class="header">
  <p class="brand">Admin Notice</p>
  <h1>${data.updated ? '고객이 계약서 내용을 고쳤습니다' : '고객이 계약서를 작성했습니다'}</h1>
</div>
<div class="body">
  <p>여행자 정보와 항공편을 관리자 화면에서 확인해 주세요.</p>
  <div class="panel">
    <p class="panel-title">예약 정보</p>
    <table>${fieldRows([
        ['예약번호', data.reservationNumber],
        ['고객명', data.customerName],
        ['상품', data.productName],
        ['도착편', data.arrival],
        ['출발편', data.departure],
    ])}</table>
  </div>
  ${cta('예약 열기', `${SITE_URL}/admin/reservations?open=${data.reservationDbId || ''}`)}
</div>
${footer()}`);
}

function tplAdminNewReservation(data: any) {
    return baseLayout('收到新的預訂。請至管理後台確認內容。', `
<div class="header">
  <p class="brand">Admin Notice</p>
  <h1>收到新的預訂</h1>
</div>
<div class="body">
  <p>請至管理後台確認預訂內容，並更新PayPal帳單與安排狀況。</p>
  <div class="panel">
    <p class="panel-title">預訂資訊</p>
    <table>${fieldRows([
        ['預訂編號', data.reservationId || data.reservationNumber],
        ['旅客姓名', data.customerName],
        ['行程名稱', data.productName],
        ['電子郵件', data.customerEmail],
        ['電話號碼', data.customerPhone],
        ['訂金', money(data.depositAmount)],
    ])}</table>
  </div>
  ${cta('開啟管理後台', `${SITE_URL}/admin/reservations`)}
</div>
${footer()}`);
}

function tplQuoteReceived(data: any) {
    return baseLayout('已收到您的報價需求。專人將與您聯絡。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>已收到您的報價需求</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 貴賓</p>
  <p>專人確認您的需求後，通常會在24小時內與您聯絡。我們將依您的日期、人數與預算，提供最適合的方案。</p>
  <div class="panel">
    <p class="panel-title">諮詢內容</p>
    <table>${fieldRows([
        ['內容', data.productName || data.destination || '客製化旅遊諮詢'],
    ])}</table>
  </div>
  ${cta('前往會員中心', `${SITE_URL}/mypage/estimates`)}
</div>
${footer()}`);
}

function tplAdminNewQuote(data: any) {
    return baseLayout('收到新的報價諮詢。', `
<div class="header">
  <p class="brand">Admin Notice</p>
  <h1>收到新的報價諮詢</h1>
</div>
<div class="body">
  <div class="panel">
    <p class="panel-title">諮詢者資訊</p>
    <table>${fieldRows([
        ['旅客姓名', data.customerName],
        ['電子郵件', data.customerEmail],
        ['電話號碼', data.customerPhone],
        ['內容', data.productName || data.destination],
    ])}</table>
  </div>
  ${cta('開啟報價管理', `${SITE_URL}/admin/quotes`)}
</div>
${footer()}`);
}

function tplGuideAssigned(data: any) {
    // 숙소만 정해졌을 때는 가이드가 정해졌다고 쓰지 않는다
    const guide = !!data.guideName;
    return baseLayout(guide ? '為您提供負責導遊與住宿資訊。' : '為您提供住宿資訊。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>${guide ? '負責導遊・住宿通知' : '住宿通知'}</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 您好</p>
  <p>${guide ? '您旅程的負責導遊及當地安排資訊' : '您旅程的住宿'}已確定，特此通知您。若有出發前需確認的事項，專人將另行與您聯絡。</p>
  <div class="panel">
    <p class="panel-title">${guide ? '負責人員資訊' : '旅遊資訊'}</p>
    <table>${fieldRows([
        ['行程名稱', data.productName],
        ['負責導遊', data.guideName],
        ['導遊聯絡方式', data.guidePhone],
    ])}</table>
  </div>
  ${cta('查看預訂詳情', `${SITE_URL}/mypage/reservations${data.reservationDbId ? `/${data.reservationDbId}` : ''}`)}
</div>
${footer()}`);
}

function tplEstimateCompleted(data: any) {
    return baseLayout('您的報價已完成。請查看內容。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>您的報價已完成</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 貴賓</p>
  <p>我們已依您的需求準備好蒙古旅遊方案報價。請查看內容，如有疑問或想調整的地方，歡迎直接回覆。</p>
  <div class="panel">
    <p class="panel-title">報價概要</p>
    <table>${fieldRows([
        ['目的地', data.destination],
        ['總金額', money(data.totalAmount)],
    ])}</table>
  </div>
  ${data.adminNote ? `<div class="notice"><strong>專人備註</strong><br>${escapeHtml(data.adminNote).replace(/\n/g, '<br>')}</div>` : ''}
  ${cta('查看報價・旅遊行程', `${SITE_URL}/estimate/${data.quoteId || data.reservationId || ''}`)}
  ${data.estimateUrl ? `<p style="text-align:center;margin-top:8px"><a href="${escapeHtml(data.estimateUrl)}" style="color:#0f766e;font-size:13px">外部報價單(PDF/資料)請點此</a></p>` : ''}
</div>
${footer()}`);
}

function tplContractReady(data: any) {
    // 보안: 링크는 UUID(reservationDbId)로 — 추측 가능한 예약번호(reservationId=MNxxx)는 URL에 쓰지 않음
    const url = data.contractUrl || `${SITE_URL}/documents/contract/${data.reservationDbId || ''}`;
    return baseLayout('國外旅遊契約書已備妥。請查看內容。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>國外旅遊契約書通知</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 貴賓</p>
  <p>國外旅遊契約書已備妥。請確認旅遊條件、旅客資料與付款內容。如需修改，請回覆此郵件。</p>
  <div class="panel">
    <p class="panel-title">契約書資訊</p>
    <table>${fieldRows([
        ['行程名稱', data.productName],
        ['旅行期間', data.travelDates],
        ['預訂編號', data.reservationNumber || data.reservationId],
    ])}</table>
  </div>
  <div class="notice">確認收到訂金後，將依契約內容進行當地安排。</div>
  ${cta('查看契約書', url)}
</div>
${footer()}`);
}

function tplItineraryReady(data: any) {
    // 보안: 링크는 UUID(reservationDbId)로 — 추측 가능한 예약번호(reservationId=MNxxx)는 URL에 쓰지 않음
    const url = data.itineraryUrl || `${SITE_URL}/documents/itinerary/${data.reservationDbId || ''}`;
    return baseLayout('確定行程表已備妥。請確認集合時間、住宿與行程。', `
<div class="header">
  <p class="brand">Milkyway Mongolia</p>
  <h1>確定行程表通知</h1>
</div>
<div class="body">
  <p class="lead">${escapeHtml(data.customerName || '旅客')} 貴賓</p>
  <p>您的旅遊確定行程表已備妥。請確認每日行程、住宿與負責導遊資訊。</p>
  <div class="panel">
    <p class="panel-title">旅遊資訊</p>
    <table>${fieldRows([
        ['行程名稱', data.productName],
        ['旅行期間', data.travelDates],
        ['預訂編號', data.reservationNumber || data.reservationId],
    ])}</table>
  </div>
  <div class="notice">
    <strong>出發前請確認</strong>
    <ol class="steps">
      <li>請確認集合時間、航班資訊與住宿是否有誤。</li>
      <li>視天候與道路狀況，當地可能以安全為優先調整順序。</li>
      <li>如需變更或有任何疑問，請於出發前聯絡專人。</li>
    </ol>
  </div>
  ${cta('查看行程表', url)}
</div>
${footer()}`);
}

/** 예약에 딸린 메일 종류 → 실패 기록에 남길 이름 */
const RESERVATION_MAIL: Record<string, string> = {
    RESERVATION_REQUESTED: 'request', ITINERARY_READY: 'itinerary', CONTRACT_READY: 'contract', GUIDE_ASSIGNED: 'guide',
};

// How long after a booking / quote request its own confirmation mail may be requested.
const CONFIRMATION_WINDOW = '-30 minutes';

type Recipient = { to: string; data: Record<string, unknown> };

// Customer-triggered mails are rebuilt from the stored row, so the recipient and the
// contents are never taken from the request. Returns null when the caller has no
// matching booking / quote of their own.
async function reservationRecipient(db: any, userId: string, reservationDbId: unknown): Promise<Recipient | null> {
    if (typeof reservationDbId !== 'string' || !reservationDbId) return null;
    const row = await db.prepare(
        // A missing or unreadable timestamp must not cost the customer their confirmation.
        `SELECT * FROM reservations WHERE id = ? AND user_id = ?
         AND (datetime(created_at) IS NULL OR datetime(created_at) >= datetime('now', ?))`
    ).bind(reservationDbId, userId, CONFIRMATION_WINDOW).first();
    if (!row || !row.customer_email) return null;
    return {
        to: String(row.customer_email),
        data: {
            customerName: row.customer_name,
            productName: row.product_name,
            reservationId: row.reservation_number || `TW-${String(row.id).slice(0, 8).toUpperCase()}`,
            reservationDbId: row.id,
            depositAmount: Number(row.deposit_amount) || 0,
            localAmount: Number(row.balance_amount) || 0,
            customerPhone: row.customer_phone,
            userId,
        },
    };
}

async function quoteRecipient(db: any, to: unknown): Promise<Recipient | null> {
    if (typeof to !== 'string' || !to.trim()) return null;
    const row = await db.prepare(
        `SELECT * FROM quotes WHERE lower(email) = lower(?) AND datetime(created_at) >= datetime('now', ?)
         ORDER BY created_at DESC LIMIT 1`
    ).bind(to.trim(), CONFIRMATION_WINDOW).first();
    if (!row) return null;
    return {
        to: String(row.email),
        data: {
            customerName: row.name,
            productName: `蒙古客製化旅遊 (${row.period || '未定'})`,
            customerPhone: row.phone,
        },
    };
}

// POST /api/notifications/email
// - Admins: every template, any recipient (documents, estimates, guide assignment…).
// - Everyone else: only the confirmation of their own fresh booking (signed in) or
//   quote request (guests too), sent to the address stored with it.
app.post('/', async (c) => {
    try {
        const body = await c.req.json();
        const type = body.type;
        let to = body.to;
        let data = body.data && typeof body.data === 'object' ? body.data : {};

        const sessionUser = await getSessionUser(c);
        if (sessionUser?.role !== 'admin') {
            let recipient: Recipient | null = null;
            if (type === 'RESERVATION_REQUESTED') {
                if (!sessionUser) return c.json({ error: 'Unauthorized' }, 401);
                recipient = await reservationRecipient(c.env.DB, sessionUser.id, data.reservationDbId);
            } else if (type === 'QUOTE_RECEIVED') {
                recipient = await quoteRecipient(c.env.DB, to);
            } else {
                return sessionUser ? c.json({ error: 'Forbidden' }, 403) : c.json({ error: 'Unauthorized' }, 401);
            }
            if (!recipient) return c.json({ error: 'Forbidden' }, 403);
            to = recipient.to;
            data = recipient.data;
        }

        const apiKey = c.env.RESEND_API_KEY;

        // 이메일 키가 없어도 인앱 알림은 계속 생성해야 하므로 여기서 중단하지 않음
        if (!apiKey) {
            console.error('RESEND_API_KEY not set — skipping email, in-app notification만 생성');
        }

        let subject = '';
        let html = '';
        let adminSubject = '';
        let adminHtml = '';

        switch (type) {
            case 'RESERVATION_REQUESTED':
                subject = `【已收到預約】感謝您報名${data.productName || '蒙古旅行'} | Milkyway Mongolia`;
                html = tplReservationRequested(data);
                adminSubject = `【新預訂】${data.customerName || '旅客'} - ${data.productName || '行程'}`;
                adminHtml = tplAdminNewReservation({ ...data, customerEmail: to });
                break;

            case 'PAYMENT_CONFIRMED':
                subject = `【入帳確認】已收到${data.productName || '蒙古旅行'}的訂金 | Milkyway Mongolia`;
                html = tplPaymentConfirmed(data);
                break;

            case 'QUOTE_RECEIVED':
                subject = '【報價受理】感謝您的諮詢 | Milkyway Mongolia';
                html = tplQuoteReceived(data);
                adminSubject = `【新報價需求】${data.customerName || '旅客'}`;
                adminHtml = tplAdminNewQuote({ ...data, customerEmail: to });
                break;

            case 'GUIDE_ASSIGNED':
                subject = `【${data.guideName ? '負責導遊已確定' : '住宿通知'}】${data.productName || '旅程'}的當地安排資訊 | Milkyway Mongolia`;
                html = tplGuideAssigned(data);
                break;

            case 'ESTIMATE_COMPLETED':
                subject = '【報價完成】請查看您的蒙古旅遊方案 | Milkyway Mongolia';
                html = tplEstimateCompleted(data);
                break;

            case 'ITINERARY_READY':
                subject = `【確定行程表】${data.productName || '旅程'}的通知 | Milkyway Mongolia`;
                html = tplItineraryReady(data);
                break;

            case 'CONTRACT_READY':
                subject = `【國外旅遊契約書】${data.productName || '旅程'}的通知 | Milkyway Mongolia`;
                html = tplContractReady(data);
                break;

            default:
                return c.json({ error: `Unknown email type: ${type}` }, 400);
        }

        // 메일이 실제로 나갔는지 — 실패해도 인앱 알림은 만들고, 결과만 정확히 알려 준다
        let emailed = false;
        let emailError = '';
        if (apiKey) {
            try {
                await sendEmail(apiKey, to, subject, html);
                emailed = true;
            } catch (mailErr: any) {
                emailError = String(mailErr?.message || mailErr).slice(0, 300);
                console.error('Email send failed (continuing to create in-app notification):', mailErr);
            }
        } else {
            emailError = 'RESEND_API_KEY not set';
        }

        // 예약 메일이 나가지 않았으면 그 예약의 처리 이력에 남긴다 — 관리자가 보고 다시 보낼 수 있게
        let history: unknown;
        const mailKind = RESERVATION_MAIL[type];
        if (!emailed && mailKind && data.reservationDbId && c.env.DB) {
            const reservationDbId = String(data.reservationDbId);
            await recordCustomerMailFailure(c.env.DB, reservationDbId, mailKind, emailError);
            if (sessionUser?.role === 'admin') history = await readReservationHistory(c.env.DB, reservationDbId).catch(() => undefined);
        }

        // 견적 메일 — 실제로 나갔을 때만 견적을 「발송됨」으로 바꾼다 (이 종류는 관리자만 보낼 수 있다)
        let quoteStatus: string | null = null;
        if (type === 'ESTIMATE_COMPLETED' && data.quoteId) {
            try {
                quoteStatus = await recordQuoteMailResult(c.env.DB, String(data.quoteId), emailed, emailError);
            } catch (recordErr) {
                console.error('Quote send result was not recorded:', recordErr);
            }
        }

        const targetUserId = data.userId || data.user_id;
        // 견적은 메일이 나가지 않았으면 아직 보내지 않은 상태라 「お見積りが完成しました」 알림도 만들지 않는다
        if (targetUserId && c.env.DB && (type !== 'ESTIMATE_COMPLETED' || emailed)) {
            const inAppTitle = subject.replace(/\s*\|\s*Milkyway Mongolia\s*$/, '');
            const inAppMessage =
                type === 'ITINERARY_READY' ? '確定行程表已備妥。請查看內容。' :
                type === 'CONTRACT_READY' ? '國外旅遊契約書已備妥。請查看內容。' :
                type === 'GUIDE_ASSIGNED' ? (data.guideName ? '已提供負責導遊與當地安排資訊。' : '已提供住宿資訊。') :
                type === 'RESERVATION_REQUESTED' ? '已收到您的預訂申請。' :
                type === 'PAYMENT_CONFIRMED' ? '已確認收到您的訂金，我們將開始進行當地安排。' :
                type === 'QUOTE_RECEIVED' ? '已收到您的報價需求。' :
                type === 'ESTIMATE_COMPLETED' ? '您的報價已完成。請查看內容。' : '';
            const link =
                type === 'ITINERARY_READY' ? (data.reservationDbId ? `/mypage/reservations/${data.reservationDbId}` : `/documents/itinerary/${data.reservationId || ''}`) :
                type === 'CONTRACT_READY' ? (data.reservationDbId ? `/mypage/reservations/${data.reservationDbId}` : `/documents/contract/${data.reservationId || ''}`) :
                type === 'ESTIMATE_COMPLETED' ? `/estimate/${data.quoteId || data.reservationId || ''}` :
                type === 'GUIDE_ASSIGNED' || type === 'RESERVATION_REQUESTED' || type === 'PAYMENT_CONFIRMED' ? (data.reservationDbId ? `/mypage/reservations/${data.reservationDbId}` : '/mypage/reservations') :
                type === 'QUOTE_RECEIVED' ? '/mypage/estimates' : undefined;

            await createNotification(c.env.DB, {
                userId: targetUserId,
                type: 'reservation',
                title: inAppTitle,
                message: inAppMessage,
                link,
            });
        }

        // 관리자 알림 — 받는 주소는 adminMail.ts, 실패하면 관리자 대시보드에 기록이 남는다
        if (adminSubject && adminHtml) {
            await sendAdminEmail(c.env, type === 'QUOTE_RECEIVED' ? '새 견적 요청' : '새 예약', adminSubject, adminHtml);
        }

        return c.json({ success: true, emailed, emailError: emailError || undefined, quoteStatus: quoteStatus || undefined, history });
    } catch (e: any) {
        console.error('Email send error:', e);
        return c.json({ error: e.message || 'Failed to send email' }, 500);
    }
});

export default app;
