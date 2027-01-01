import { useNavigate } from 'react-router-dom';
import { SIcon } from '../common-shell/ShellIcons';
import { MobileShell } from '../mobile/MobileShell';
import { BkButton, CloseBarButton, LineButton, PayPalLine, StepperM, Thumb } from '../reservation-shared/BookingParts';
import { PayButton, ProgressM } from '../reservation-shared/BookingDone';
import { BI, balanceOf, bareName, yenJa, type CompleteStepProps } from '../reservation-shared/bookingShared';
import { SEED } from '../../design-system';

/**
 * お申込み完了 on mobile (Claude Design: BookingM3) — reservation number, progress, the PayPal deposit
 * (also in the sticky bottom bar) and what was booked.
 */
export function ReservationCompleteMobile(props: CompleteStepProps) {
    const { productName, image, period, people, reservationNo, total, deposit, payUrl, payState } = props;
    const navigate = useNavigate();
    const name = bareName(productName);
    const hasDeposit = deposit > 0;
    const balance = balanceOf({ total, deposit, local: 0 });
    const home = () => navigate('/');
    const band = { padding: '24px 20px', borderBottom: `8px solid ${SEED.color.gray50}` } as const;

    const line = (k: string, sub: string, v: string, green?: boolean, last?: boolean) => (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, padding: '12px 0', borderBottom: last ? 'none' : `1px solid ${SEED.color.gray100}` }}>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <span style={{ fontSize: 13, color: SEED.color.gray700 }}>{k}</span>
                {sub && <span style={{ fontSize: 11, color: SEED.color.gray500 }}>{sub}</span>}
            </span>
            <span style={{ fontSize: 15, fontWeight: 700, color: green ? SEED.color.mint600 : SEED.color.gray900, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{v}</span>
        </div>
    );

    return (
        <MobileShell
            title="申請完成"
            onBack={home}
            barActions={<CloseBarButton onClick={home} />}
            footer={false}
            bottomBar={hasDeposit && payState !== 'paid' ? (
                <div style={{ position: 'sticky', bottom: 0, zIndex: 30, background: SEED.color.gray00, borderTop: `1px solid ${SEED.color.gray200}`, padding: '10px 16px calc(14px + env(safe-area-inset-bottom))' }}>
                    <PayButton url={payUrl} state={payState} />
                </div>
            ) : undefined}
        >
            <div lang="zh-Hant-TW" style={{ background: SEED.color.gray00, color: SEED.color.gray900 }}>
                <StepperM step={3} />

                <section style={{ ...band, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                    <span style={{ width: 56, height: 56, borderRadius: 9999, background: SEED.color.gray50, color: SEED.color.mint500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <SIcon d={BI.check} size={28} width={2.4} />
                    </span>
                    <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.4 }}>您的預約申請<br />已完成</h1>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: SEED.color.gray600 }}>
                        可於會員中心查看預約內容。
                        {hasDeposit && '以 PayPal 支付訂金，經專人確認後，預約即成立。'}
                    </p>
                    {reservationNo && (
                        <span style={{ height: 32, padding: '0 14px', borderRadius: 9999, background: SEED.color.gray50, display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12, color: SEED.color.gray600 }}>
                            預訂編號
                            <strong style={{ fontSize: 14, letterSpacing: '0.04em', color: SEED.color.gray900 }}>{reservationNo}</strong>
                        </span>
                    )}
                    <div style={{ alignSelf: 'stretch', marginTop: 8, padding: '16px 16px 14px', borderRadius: 8, border: `1px solid ${SEED.color.gray200}`, textAlign: 'left' }}>
                        <ProgressM paid={payState === 'paid'} />
                    </div>
                </section>

                {hasDeposit && (
                    <section style={band}>
                        <span style={{ display: 'inline-flex', height: 24, padding: '0 10px', borderRadius: 9999, background: SEED.color.gray50, color: SEED.color.gray900, fontSize: 12, fontWeight: 700, alignItems: 'center' }}>下一步</span>
                        <h2 style={{ margin: '10px 0 4px', fontSize: 17, fontWeight: 700 }}>請支付訂金</h2>
                        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: SEED.color.gray600 }}>請點選下方按鈕以 PayPal 付款，也可使用信用卡。</p>
                        <div style={{ marginTop: 16, padding: 16, borderRadius: 8, background: SEED.color.gray50 }}>
                            <PayPalLine small />
                            <p style={{ margin: '8px 0 0', fontSize: 12, lineHeight: 1.6, color: SEED.color.gray700 }}>付款連結也已寄至您註冊的電子郵件信箱。</p>
                        </div>
                        <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
                            <span style={{ fontSize: 13, color: SEED.color.gray700 }}>應付訂金</span>
                            <span style={{ fontSize: 24, fontWeight: 700, color: SEED.color.mint600, fontVariantNumeric: 'tabular-nums' }}>{yenJa(deposit)}</span>
                        </div>
                        <p style={{ margin: '10px 0 0', fontSize: 12, lineHeight: 1.6, color: SEED.color.gray500 }}>
                            若未能在期限內確認付款，預約可能會被取消。確認付款後，將以電子郵件寄送預約成立通知。
                        </p>
                    </section>
                )}

                <section style={{ padding: '24px 20px 32px' }}>
                    <h2 style={{ margin: '0 0 14px', fontSize: 17, fontWeight: 700 }}>申請內容</h2>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', paddingBottom: 14, borderBottom: `1px solid ${SEED.color.gray100}` }}>
                        <Thumb src={image} size={56} radius={6} alt={name} />
                        <span style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
                            <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.4 }}>{name}</span>
                            <span style={{ fontSize: 12, color: SEED.color.gray600 }}>{[period, people > 0 && `大人 ${people}人`].filter(Boolean).join(' · ')}</span>
                        </span>
                    </div>
                    {line('團費總額', '', yenJa(total), false, !hasDeposit)}
                    {hasDeposit && line('訂金', 'PayPal · 現在付款', yenJa(deposit), true)}
                    {hasDeposit && line('當地支付的尾款', '旅行期間以新台幣現金付給導遊', yenJa(balance), false, true)}
                    <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                        <BkButton variant="tertiary" onClick={home} style={{ height: 48, fontSize: 14 }}>回首頁</BkButton>
                        <LineButton label="透過LINE聯絡" height={48} style={{ fontSize: 13 }} />
                    </div>
                    {!hasDeposit && (
                        <BkButton onClick={() => navigate('/mypage/reservations')} style={{ marginTop: 8 }}>在會員中心查看預約</BkButton>
                    )}
                </section>
            </div>
        </MobileShell>
    );
}
