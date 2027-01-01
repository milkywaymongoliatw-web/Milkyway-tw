import { sendEmail, CUSTOMER_REPLY_TO } from './mailer';
import { appendReservationHistory, readReservationHistory, recordCustomerMailFailure } from './historyLog';
import { tplContractReminder, tplPaymentConfirmed, tplReservationConfirmed, tplReservationRequested } from '../api/notifications/email';
import { createNotification } from '../api/notifications/index';
import { autoMailPending, confirmMailSent, contractFilled, type HistoryEntry } from '../../src/lib/customerMail';

/** 관리자가 눌렀을 때만 나가는 메일 — 받는 주소와 내용은 저장된 예약에서만 가져온다 */
export type AdminMailKind = 'confirm' | 'contract_reminder' | 'request';
export const ADMIN_MAIL_KINDS: readonly string[] = ['confirm', 'contract_reminder', 'request'];

export interface CustomerMailResult {
    emailed: boolean;
    /** 보내지 않은 이유 — already · pending · filled · not_sent · no_email · not_confirmed · not_pending · not_found · failed */
    skipped?: string;
    history: HistoryEntry[];
}

/** 저장된 날짜(「YYYY-MM-DD」 또는 예전 ISO 시각) → 일본 날짜 「2027年5月1日」 */
export const jpDay = (value: unknown): string => {
    const raw = String(value || '');
    let day = raw.slice(0, 10);
    if (raw.includes('T')) {
        const d = new Date(raw);
        if (!Number.isNaN(d.getTime())) day = new Date(d.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);
    }
    const m = day.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[1]}年${Number(m[2])}月${Number(m[3])}日` : '';
};

const parse = (v: unknown) => { try { return v ? JSON.parse(String(v)) : null; } catch { return null; } };

export async function sendCustomerMail(
    env: { DB: D1Database; RESEND_API_KEY?: string },
    reservationId: string,
    kind: AdminMailKind,
): Promise<CustomerMailResult> {
    const db = env.DB;
    const row = await db.prepare('SELECT * FROM reservations WHERE id = ?').bind(reservationId).first<Record<string, any>>();
    if (!row) return { emailed: false, skipped: 'not_found', history: [] };
    const history = await readReservationHistory(db, reservationId);
    const skip = (skipped: string): CustomerMailResult => ({ emailed: false, skipped, history });

    const to = String(row.customer_email || '').trim();
    if (!to) return skip('no_email');

    const deposit = Number(row.deposit_amount) || 0;
    const total = Number(row.total_price) || 0;
    const balance = Number(row.balance_amount) || Math.max(0, total - deposit);
    const depositPaid = row.deposit_status === 'paid';
    const product = row.product_name || '蒙古旅行';
    const start = jpDay(row.start_date);
    const end = jpDay(row.end_date);
    const data = {
        customerName: row.customer_name,
        productName: row.product_name,
        reservationNumber: row.reservation_number,
        reservationId: row.reservation_number,
        reservationDbId: row.id,
        travelDates: start && end ? `${start} ～ ${end}` : start,
        people: Number(row.travelers) > 0 ? `${Number(row.travelers)}人` : '',
        totalAmount: total,
        depositAmount: deposit,
        balanceAmount: balance,
        localAmount: balance,
        depositPaid,
        docsSent: !!row.itinerary_url && !!row.contract_url,
    };

    let subject = '';
    let html = '';
    let done: HistoryEntry;
    let notice: { title: string; message: string; link: string } | null = null;
    const now = () => new Date().toISOString();

    if (kind === 'confirm') {
        if (confirmMailSent(history)) return skip('already');
        if (autoMailPending(history, Date.now())) return skip('pending');
        const booked = ['confirmed', 'paid', 'completed'].includes(String(row.status));
        if (booked) {
            subject = `【預約確認】您的${product}預約已確定 | Milkyway Mongolia`;
            html = tplReservationConfirmed(data);
        } else if (depositPaid) {
            subject = `【入帳確認】已收到${product}的訂金 | Milkyway Mongolia`;
            html = tplPaymentConfirmed({ ...data, paymentAmount: deposit });
            notice = { title: '已確認收到您的訂金', message: '已確認收到您的訂金，我們將開始進行當地安排。', link: `/mypage/reservations/${row.id}` };
        } else {
            return skip('not_confirmed');
        }
        done = {
            type: 'confirmation_email_sent', depositPaid,
            description: booked ? '已寄出預約確定通知信。' : '已寄出入帳確認信。',
        };
    } else if (kind === 'contract_reminder') {
        if (contractFilled(parse(row.contract_data))) return skip('filled');
        if (!row.contract_url) return skip('not_sent');
        subject = `【敬請填寫】${product}的國外旅遊契約書 | Milkyway Mongolia`;
        html = tplContractReminder(data);
        done = { type: 'contract_reminder', description: '已寄出國外旅遊契約書填寫通知信。' };
        notice = { title: '國外旅遊契約書填寫通知', message: '敬請填寫國外旅遊契約書。', link: `/documents/contract/${row.id}` };
    } else {
        if (row.status !== 'pending_payment') return skip('not_pending');
        subject = `【已收到預約】感謝您報名${product} | Milkyway Mongolia`;
        html = tplReservationRequested(data);
        done = { type: 'request_email_sent', description: '已寄出預約受理通知信。' };
    }

    try {
        if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY not set');
        await sendEmail(env.RESEND_API_KEY, to, subject, html, { replyTo: CUSTOMER_REPLY_TO });
    } catch (e) {
        console.error(`[customerMail] ${kind} failed`, e);
        await recordCustomerMailFailure(db, reservationId, kind, e instanceof Error ? e.message : String(e));
        return { emailed: false, skipped: 'failed', history: await readReservationHistory(db, reservationId) };
    }
    await appendReservationHistory(db, reservationId, { ...done, timestamp: now() });
    if (notice && row.user_id) await createNotification(db, { userId: String(row.user_id), type: 'reservation', ...notice });
    return { emailed: true, history: await readReservationHistory(db, reservationId) };
}
