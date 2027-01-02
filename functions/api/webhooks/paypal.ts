import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { reservations } from '../../../src/db/schema/reservations';
import { eq } from 'drizzle-orm';
import { sendEmail, CUSTOMER_REPLY_TO } from '../../lib/mailer';
import { reservationNumberFromInvoice } from '../../lib/recordNumbers';
import { createNotification } from '../notifications/index';
import { tplPaymentConfirmed } from '../notifications/email';
import { depositMailSent } from '../../../src/lib/customerMail';

interface Env {
    DB: D1Database;
    PAYPAL_CLIENT_ID: string;
    PAYPAL_SECRET_KEY: string;
    PAYPAL_WEBHOOK_ID: string;
    PAYPAL_ENVIRONMENT?: string;
    RESEND_API_KEY: string;
}

const PAYPAL_LIVE_API = 'https://api-m.paypal.com';
const PAYPAL_SANDBOX_API = 'https://api-m.sandbox.paypal.com';

function getPayPalApi(environment?: string): string {
    return environment?.toLowerCase() === 'sandbox'
        ? PAYPAL_SANDBOX_API
        : PAYPAL_LIVE_API;
}

async function getAccessToken(apiBase: string, clientId: string, secret: string): Promise<string> {
    const res = await fetch(`${apiBase}/v1/oauth2/token`, {
        method: 'POST',
        headers: {
            Authorization: `Basic ${btoa(`${clientId}:${secret}`)}`,
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'grant_type=client_credentials',
    });
    if (!res.ok) throw new Error(`PayPal auth failed: ${await res.text()}`);
    const data: any = await res.json();
    return data.access_token;
}

async function verifyWebhookSignature(
    apiBase: string,
    token: string,
    webhookId: string,
    headers: Record<string, string>,
    body: any,
): Promise<boolean> {
    try {
        const res = await fetch(`${apiBase}/v1/notifications/verify-webhook-signature`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                auth_algo: headers['paypal-auth-algo'],
                cert_url: headers['paypal-cert-url'],
                transmission_id: headers['paypal-transmission-id'],
                transmission_sig: headers['paypal-transmission-sig'],
                transmission_time: headers['paypal-transmission-time'],
                webhook_id: webhookId,
                webhook_event: body,
            }),
        });
        if (!res.ok) return false;
        const result: any = await res.json();
        return result.verification_status === 'SUCCESS';
    } catch {
        return false;
    }
}

// PayPal Invoicing webhooks carry the invoice number in several different
// places depending on the API version and event. Read every known location.
function readInvoiceNumber(resource: any): string {
    const candidates = [
        resource?.detail?.invoice_number,
        resource?.invoice_number,
        resource?.invoice?.detail?.invoice_number,
        resource?.invoice?.number,
        resource?.invoice?.invoice_number,
        resource?.number,
    ];
    for (const value of candidates) {
        if (typeof value === 'string' && value.trim()) return value.trim();
    }
    return '';
}

// INVOICING.INVOICE.PAID is also sent for partial or pending payments, which
// must not confirm a reservation.
function isFullyPaidInvoice(resource: any): boolean {
    const status = resource?.status ?? resource?.invoice?.status;
    if (typeof status !== 'string' || !status.trim()) return true;
    const normalized = status.trim().toUpperCase();
    return normalized !== 'PARTIALLY_PAID' && normalized !== 'PAYMENT_PENDING';
}

// Amount actually paid, read from every location PayPal is known to use.
function readPaymentAmount(resource: any): number | undefined {
    const candidates = [
        resource?.amount?.value,
        resource?.payments?.[0]?.amount?.value,
        resource?.payment_amount?.value,
        resource?.detail?.payment_amount?.value,
        resource?.invoice?.paid_amount?.paypal?.value,
    ];
    for (const value of candidates) {
        const amount = Number(value);
        if (Number.isFinite(amount) && amount > 0) return amount;
    }
    return undefined;
}

const app = new Hono<{ Bindings: Env }>();

// POST /api/webhooks/paypal
app.post('/', async (c) => {
    const rawBody = await c.req.text();
    let event: any;
    try {
        event = JSON.parse(rawBody);
    } catch {
        return c.json({ error: 'Invalid JSON' }, 400);
    }

    // Every event must carry a valid PayPal signature. Without the webhook id
    // nothing can be verified, so nothing is accepted (PayPal retries later).
    if (!c.env.PAYPAL_WEBHOOK_ID) {
        console.error('[PayPal Webhook] PAYPAL_WEBHOOK_ID is not set; event refused');
        return c.json({ error: 'Webhook is not configured' }, 503);
    }
    {
        const headers: Record<string, string> = {
            'paypal-auth-algo': c.req.header('paypal-auth-algo') || '',
            'paypal-cert-url': c.req.header('paypal-cert-url') || '',
            'paypal-transmission-id': c.req.header('paypal-transmission-id') || '',
            'paypal-transmission-sig': c.req.header('paypal-transmission-sig') || '',
            'paypal-transmission-time': c.req.header('paypal-transmission-time') || '',
        };

        // Our own PayPal sign-in failing (keys wrong, PayPal down) is not a bad
        // signature: answer 503 so PayPal sends the event again later.
        const apiBase = getPayPalApi(c.env.PAYPAL_ENVIRONMENT);
        let token = '';
        try {
            token = await getAccessToken(apiBase, c.env.PAYPAL_CLIENT_ID, c.env.PAYPAL_SECRET_KEY);
        } catch (e) {
            console.error('[PayPal Webhook] PayPal sign-in failed', e);
        }
        if (!token) return c.json({ error: 'PayPal sign-in failed' }, 503);

        const valid = await verifyWebhookSignature(
            apiBase,
            token,
            c.env.PAYPAL_WEBHOOK_ID,
            headers,
            event,
        );

        if (!valid) {
            console.error('[PayPal Webhook] Signature verification failed');
            return c.json({ error: 'Signature verification failed' }, 401);
        }
    }

    const eventType: string = event.event_type || '';

    // Invoice payment completed → confirm reservation
    // INVOICING.INVOICE.PAID is the event PayPal actually sends for a paid
    // invoice; INVOICES.PAYMENT.COMPLETED is kept for backwards compatibility.
    if (eventType === 'INVOICING.INVOICE.PAID' || eventType === 'INVOICES.PAYMENT.COMPLETED') {
        const resource = event.resource || {};

        if (!isFullyPaidInvoice(resource)) {
            console.log(`[PayPal Webhook] Skipped ${eventType} with status ${resource?.status ?? resource?.invoice?.status}`);
            return c.json({ received: true, note: 'invoice not fully paid' });
        }

        const invoiceNumber: string = readInvoiceNumber(resource);
        if (!invoiceNumber) {
            console.warn(`[PayPal Webhook] No invoice number found in ${eventType}: ${JSON.stringify(resource).slice(0, 500)}`);
            return c.json({ received: true, note: 'no invoice_number' });
        }

        // The PayPal account is shared with the Japanese site (MN###). Only
        // Taiwan numbers (TW###, optionally with the duplicate-recovery suffix)
        // belong to this site; anything else is acknowledged and ignored.
        const reservationNumber = reservationNumberFromInvoice(invoiceNumber);
        if (!reservationNumber) {
            console.log(`[PayPal Webhook] Ignored ${eventType}: not a booking number of this site`);
            return c.json({ received: true, note: 'not a booking of this site' });
        }

        const db = drizzle(c.env.DB);
        const reservation = await db
            .select()
            .from(reservations)
            .where(eq(reservations.reservationNumber, reservationNumber))
            .get();

        if (reservation) {
            let history: any[] = [];
            try {
                history = reservation.history ? JSON.parse(reservation.history) : [];
            } catch {
                history = [];
            }

            if (event.id && history.some((item) => item.type === 'payment_confirmation_email_sent' && item.eventId === event.id)) {
                return c.json({ received: true, note: 'duplicate event' });
            }

            const confirmedAt = new Date().toISOString();
            const paymentAlreadyRecorded = event.id
                ? history.some((item) => item.type === 'payment_confirmed' && item.eventId === event.id)
                : false;
            if (!paymentAlreadyRecorded) {
                history.push({
                    type: 'payment_confirmed',
                    date: confirmedAt,
                    source: 'paypal_webhook',
                    eventId: event.id,
                });
            }

            await db
                .update(reservations)
                .set({
                    status: 'confirmed',
                    depositStatus: 'paid',
                    history: JSON.stringify(history),
                })
                .where(eq(reservations.id, reservation.id))
                .run();

            console.log(`[PayPal Webhook] Confirmed reservation ${invoiceNumber}`);

            const paymentAmount = readPaymentAmount(resource) ?? (reservation.depositAmount || 0);

            // 관리자가 직접 확정하면서 입금 확인 메일을 이미 보냈으면 같은 메일을 또 보내지 않는다
            if (!depositMailSent(history)) try {
                if (!c.env.RESEND_API_KEY) {
                    throw new Error('RESEND_API_KEY not set');
                }
                if (!reservation.customerEmail) {
                    throw new Error('Customer email is missing');
                }

                await sendEmail(
                    c.env.RESEND_API_KEY,
                    reservation.customerEmail,
                    `【入帳確認】已收到${reservation.productName || '蒙古旅行'}的訂金 | Milkyway Mongolia`,
                    tplPaymentConfirmed({
                        customerName: reservation.customerName,
                        reservationNumber: reservation.reservationNumber || invoiceNumber,
                        reservationId: reservation.reservationNumber || invoiceNumber,
                        reservationDbId: reservation.id,
                        productName: reservation.productName,
                        paymentAmount,
                        balanceAmount: reservation.balanceAmount || 0,
                    }),
                    { replyTo: CUSTOMER_REPLY_TO },
                );

                history.push({
                    type: 'payment_confirmation_email_sent',
                    date: new Date().toISOString(),
                    recipient: reservation.customerEmail,
                    eventId: event.id,
                });
            } catch (emailError: any) {
                console.error(`[PayPal Webhook] Payment confirmation email failed for ${invoiceNumber}:`, emailError);
                history.push({
                    type: 'payment_confirmation_email_failed',
                    date: new Date().toISOString(),
                    reason: emailError?.message || String(emailError),
                    eventId: event.id,
                });
            }

            if (reservation.userId) {
                await createNotification(c.env.DB, {
                    userId: reservation.userId,
                    type: 'reservation',
                    title: '已確認收到您的訂金',
                    message: '已確認收到您的訂金，我們將開始進行當地安排。',
                    link: `/mypage/reservations/${reservation.id}`,
                });
            }

            try {
                await db
                    .update(reservations)
                    .set({ history: JSON.stringify(history) })
                    .where(eq(reservations.id, reservation.id))
                    .run();
            } catch (historyError) {
                console.error(`[PayPal Webhook] Failed to record notification history for ${invoiceNumber}:`, historyError);
            }
        } else {
            console.warn(`[PayPal Webhook] Reservation not found for invoice ${invoiceNumber}`);
        }
    }

    return c.json({ received: true });
});

export default app;
