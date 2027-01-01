/**
 * ご予約の流れ — the five steps shown on /booking-flow and mirrored in its HowTo JSON-LD.
 * Every statement follows what the booking / payment screens and notification mails actually do
 * (quote form, Payment, ReservationComplete, functions/api/reservations.ts, notifications/email.ts).
 * Keep it in sync when those change.
 */
export interface BookingFlowStep {
    title: string;
    text: string;
    /** Timing chip under the step. */
    when: string;
}

export const BOOKING_FLOW_STEPS: BookingFlowStep[] = [
    {
        title: '選擇行程・索取報價',
        text: '您可以直接挑選行程商品，或透過報價表單告訴我們人數、天數、預算與想去的地方。報價完全免費。',
        when: '隨時',
    },
    {
        title: '行程規劃提案',
        text: '若您索取報價，專人確認內容後，將寄送為您量身規劃的客製化報價。若直接預約行程商品，則不需要此步驟。',
        when: '24小時內',
    },
    {
        title: '預約・支付訂金',
        text: '行程決定後，請於網站提出預約（需以 Google 帳號登入）。申請完成後，我們會將 PayPal 帳單寄至您填寫的電子郵件信箱，請點選信中連結，以信用卡等方式支付訂金。訂金不分人數，每組 NT$4,100，您也可以在預約畫面確認。完成付款後，預約即正式成立。訂金將用於預付飯店及住宿設施的費用，因此即使取消也無法退還。若未能在期限內確認付款，預約可能會被取消。',
        when: '帳單所載期限內',
    },
    {
        title: '行前通知',
        text: '確認款項入帳後，我們會著手安排住宿、車輛、導遊等當地事宜，並陸續以電子郵件寄送確定行程表、國外旅遊契約書與負責導遊的資訊。您也可以在會員中心查看預約狀況。如有任何問題，歡迎透過 LINE 或線上聊天與我們聯絡。',
        when: '確認入帳後陸續通知',
    },
    {
        title: '出發前往蒙古',
        text: '請依照確定行程表，盡情享受旅程。若有需在當地支付的尾款，請於旅行當天直接交給導遊。付款方式的詳細內容，會在出發前再次通知您。',
        when: '旅行當天',
    },
];
