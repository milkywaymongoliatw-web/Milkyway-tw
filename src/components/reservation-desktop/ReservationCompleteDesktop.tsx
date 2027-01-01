import { useNavigate } from 'react-router-dom';
import { SIcon } from '../common-shell/ShellIcons';
import { BkButton, BookingPagePC, LineButton, PayPalLine, Thumb } from '../reservation-shared/BookingParts';
import { PayButton, ProgressPC } from '../reservation-shared/BookingDone';
import { BI, balanceOf, bareName, yenJa, type CompleteStepProps } from '../reservation-shared/bookingShared';
import { SEED } from '../../design-system';

/**
 * お申込み完了 on PC (Claude Design: Booking3) — reservation number, the four-step progress,
 * the PayPal deposit button and the booking summary.
 */
export function ReservationCompleteDesktop(props: CompleteStepProps) {
    const { productName, image, period, people, reservationNo, total, deposit } = props;
    const navigate = useNavigate();
    const name = bareName(productName);
    const balance = balanceOf({ total, deposit, local: 0 });
    const hasDeposit = deposit > 0;

    const line = (k: string, sub: string, v: string, green?: boolean, last?: boolean) => (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, padding: last ? '12px 0 0' : '12px 0', borderBottom: last ? 'none' : `1px solid ${SEED.color.gray100}` }}>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <span style={{ fontSize: 13, color: SEED.color.gray600 }}>{k}</span>
                {sub && <span style={{ fontSize: 11, color: SEED.color.gray500 }}>{sub}</span>}
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: green ? SEED.color.mint600 : SEED.color.gray900, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{v}</span>
        </div>
    );

    return (
        <BookingPagePC step={3} title="申請完成" sub={hasDeposit ? '確認收到訂金後，預約即成立。' : '專人確認內容後，將與您聯絡。'} productName={productName}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <section style={{ background: SEED.color.gray00, border: `1px solid ${SEED.color.gray200}`, borderRadius: 8, padding: '36px 40px 32px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
                        <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                            <span style={{ flex: 'none', width: 52, height: 52, borderRadius: 8, background: SEED.color.gray50, color: SEED.color.mint500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <SIcon d={BI.check} size={28} width={2.4} />
                            </span>
                            <div>
                                <h2 style={{ margin: '0 0 8px', fontSize: 26, fontWeight: 700, color: SEED.color.gray900 }}>您的預約申請已完成</h2>
                                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: SEED.color.gray600 }}>
                                    可於會員中心查看預約內容。
                                    {hasDeposit && (
                                        <>
                                            <br />
                                            以 PayPal 支付訂金後，經專人確認，<strong style={{ color: SEED.color.gray900 }}>預約即成立</strong>。
                                        </>
                                    )}
                                </p>
                            </div>
                        </div>
                        {reservationNo && (
                            <div style={{ flex: 'none', textAlign: 'right' }}>
                                <span style={{ display: 'block', fontSize: 12, color: SEED.color.gray600 }}>預訂編號</span>
                                <strong style={{ display: 'block', marginTop: 4, fontSize: 18, letterSpacing: '0.04em', color: SEED.color.gray900 }}>{reservationNo}</strong>
                            </div>
                        )}
                    </div>
                    <ProgressPC paid={props.payState === 'paid'} />
                </section>

                <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ flex: '1 1 auto', minWidth: 0 }}>
                        <section style={{ background: SEED.color.gray00, border: `1px solid ${SEED.color.gray200}`, borderRadius: 8, overflow: 'hidden' }}>
                            <div style={{ padding: '28px 32px 0' }}>
                                <span style={{ display: 'inline-flex', height: 24, padding: '0 10px', borderRadius: 9999, background: SEED.color.gray50, color: SEED.color.gray900, fontSize: 12, fontWeight: 700, alignItems: 'center' }}>下一步</span>
                                <h2 style={{ margin: '12px 0 4px', fontSize: 20, fontWeight: 700, color: SEED.color.gray900 }}>{hasDeposit ? '請支付訂金' : '請等候專人與您聯絡'}</h2>
                                <p style={{ margin: 0, fontSize: 14, color: SEED.color.gray600 }}>
                                    {hasDeposit ? '請點選下方按鈕以 PayPal 付款，也可使用信用卡。' : '我們會確認預約內容，並以電子郵件通知您。'}
                                </p>
                            </div>
                            {hasDeposit && (
                                <>
                                    <div style={{ margin: '24px 32px 0', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingBottom: 20, borderBottom: `1px dashed ${SEED.color.gray200}` }}>
                                        <span style={{ fontSize: 14, color: SEED.color.gray700 }}>應付訂金 <span style={{ color: SEED.color.gray500 }}>· PayPal</span></span>
                                        <span style={{ fontSize: 32, fontWeight: 700, color: SEED.color.mint600, fontVariantNumeric: 'tabular-nums' }}>{yenJa(deposit)}</span>
                                    </div>
                                    <div style={{ margin: '20px 32px 0', padding: '20px 22px', borderRadius: 8, background: SEED.color.gray50 }}>
                                        <PayPalLine />
                                        <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.6, color: SEED.color.gray700 }}>付款連結也已寄至您註冊的電子郵件信箱。</p>
                                    </div>
                                    <p style={{ margin: '14px 32px 0', fontSize: 12, lineHeight: 1.6, color: SEED.color.gray500 }}>
                                        若未能在期限內確認付款，預約可能會被取消。確認付款後，將以電子郵件寄送預約成立通知。
                                    </p>
                                </>
                            )}
                            <div style={{ padding: '24px 32px 28px', display: 'flex', gap: 10 }}>
                                {hasDeposit ? (
                                    <PayButton url={props.payUrl} state={props.payState} />
                                ) : (
                                    <BkButton onClick={() => navigate('/mypage/reservations')}>在會員中心查看預約</BkButton>
                                )}
                            </div>
                        </section>
                    </div>

                    <aside aria-label="申請內容" style={{ flex: '0 0 360px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <section style={{ background: SEED.color.gray00, border: `1px solid ${SEED.color.gray200}`, borderRadius: 8, padding: '20px 22px' }}>
                            <h2 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 700, color: SEED.color.gray900 }}>申請內容</h2>
                            <div style={{ display: 'flex', gap: 12, paddingBottom: 16, borderBottom: `1px solid ${SEED.color.gray100}` }}>
                                <Thumb src={image} size={64} radius={6} alt={name} />
                                <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                                    <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.4, color: SEED.color.gray900 }}>{name}</span>
                                    <span style={{ display: 'flex', flexDirection: 'column', gap: 2, fontSize: 12, color: SEED.color.gray600 }}>
                                        {period && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><SIcon d={BI.calendar} size={13} width={1.6} />{period}</span>}
                                        {people > 0 && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><SIcon d={BI.people} size={13} width={1.6} />大人 {people}人</span>}
                                    </span>
                                </span>
                            </div>
                            {line('團費總額', '', yenJa(total), false, !hasDeposit)}
                            {hasDeposit && line('訂金', 'PayPal · 現在付款', yenJa(deposit), true)}
                            {hasDeposit && line('當地支付的尾款', '旅行期間以新台幣現金付給導遊', yenJa(balance), false, true)}
                        </section>
                        <BkButton variant="tertiary" onClick={() => navigate('/')}>回首頁</BkButton>
                        <LineButton label="透過 LINE 詢問" />
                    </aside>
                </div>
            </div>
        </BookingPagePC>
    );
}
