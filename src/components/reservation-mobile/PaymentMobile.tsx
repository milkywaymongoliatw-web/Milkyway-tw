import { useNavigate } from 'react-router-dom';
import { DEPOSIT_POLICY } from '../../constants/company';
import { MobileShell } from '../mobile/MobileShell';
import {
    AgreeBox, BkButton, BottomBarM, Bullets, CancelPolicy, CloseBarButton, CustomerFields, LineButton, PayPalLine, SectionM, StepperM,
    TourHeadM, TripRows,
} from '../reservation-shared/BookingParts';
import {
    BK_CANCEL_NOTES, BK_CSS, BK_FLOW, BK_PAY_NOTES, BK_RED, balanceOf, bareName, durationLabel, packageLabelOf,
    DEPOSIT_GROUP_NOTE, totalNoteOf, tripRows, useRegionName, yenJa, type CustomerInfo, type PaymentStepProps,
} from '../reservation-shared/bookingShared';
import { SEED } from '../../design-system';
import { productPath } from '../../lib/tourPath';

/**
 * STEP 2 on mobile (Claude Design: BookingM2) — the chosen trip, the customer form, the amounts,
 * the PayPal deposit and the cancel rule. Validation and submit live in src/pages/Payment.tsx.
 */
export function PaymentMobile(props: PaymentStepProps) {
    const {
        product, nights, days, priceBreakdown, customerInfo, setCustomerInfo, memo, setMemo,
        agreeToTerms, setAgreeToTerms, isProcessing, fieldError, onFieldEdit, onSubmit, onBack,
    } = props;
    const navigate = useNavigate();
    const region = useRegionName(product.category);
    const length = durationLabel(nights, days, product.duration);
    const rows = tripRows(props);
    const totalNote = totalNoteOf(props);
    const balance = balanceOf(priceBreakdown);
    const depNote = priceBreakdown.deposit > 0 ? DEPOSIT_GROUP_NOTE : '';
    const hasDeposit = priceBreakdown.deposit > 0;
    const err = (f: string) => (fieldError?.field === f ? fieldError.msg : undefined);
    const set = (k: keyof CustomerInfo, v: string) => {
        setCustomerInfo({ ...customerInfo, [k]: v });
        onFieldEdit(k);
    };
    const button = isProcessing
        ? <BkButton disabled>送出中…</BkButton>
        : agreeToTerms
            ? <BkButton onClick={onSubmit}>送出預約</BkButton>
            : <BkButton disabled style={{ padding: '0 8px', fontSize: 13, whiteSpace: 'nowrap' }}>需同意條款</BkButton>;

    return (
        <MobileShell
            title="立即預約"
            onBack={onBack}
            barActions={<CloseBarButton onClick={() => navigate(product.id ? productPath(product.id) : '/')} />}
            footer={false}
            bottomBar={(
                <BottomBarM
                    caption={hasDeposit ? <><strong style={{ color: SEED.color.gray900 }}>現在支付</strong> · 訂金</> : '團費總額'}
                    amount={yenJa(hasDeposit ? priceBreakdown.deposit : priceBreakdown.total)}
                    button={button}
                    error={err('form')}
                />
            )}
        >
            <style>{BK_CSS}</style>
            <div lang="zh-Hant-TW" style={{ background: SEED.color.gray00, color: SEED.color.gray900 }}>
                <TourHeadM image={product.mainImages?.[0]} name={bareName(product.name)} meta={[packageLabelOf(product), region, length].filter(Boolean).join(' · ')} />
                <StepperM step={2} />

                <SectionM
                    n={1}
                    title="已選擇的旅程內容"
                    right={<button type="button" onClick={onBack} style={{ flex: 'none', border: 'none', background: 'transparent', padding: 0, fontFamily: 'inherit', fontSize: 13, color: SEED.color.gray700, textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer' }}>變更</button>}
                >
                    <TripRows compact rows={rows} />
                    {err('date') && <p role="alert" style={{ margin: '10px 0 0', fontSize: 12, color: BK_RED }}>{err('date')}</p>}
                </SectionM>

                <SectionM n={2} title="預約人資料" sub="英文姓名請依護照上的拼寫填寫">
                    <CustomerFields pc={false} info={customerInfo} onChange={set} memo={memo} onMemo={setMemo} error={err} />
                </SectionM>

                <SectionM n={3} title="付款金額">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, paddingBottom: hasDeposit ? 14 : 0, borderBottom: hasDeposit ? `1px solid ${SEED.color.gray100}` : 'none' }}>
                        <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <span style={{ fontSize: 14, color: SEED.color.gray700 }}>團費總額</span>
                            {totalNote && <span style={{ fontSize: 12, color: SEED.color.gray600 }}>{totalNote}</span>}
                        </span>
                        <span style={{ fontSize: 17, fontWeight: 700, color: SEED.color.gray900, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{yenJa(priceBreakdown.total)}</span>
                    </div>
                    {hasDeposit && (
                        <>
                            <div style={{ marginTop: 14, padding: '14px 16px', borderRadius: 8, background: SEED.color.gray50, border: `1px solid ${SEED.color.gray200}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                                <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <span style={{ fontSize: 14, fontWeight: 700, color: SEED.color.gray900 }}>現在需支付的訂金</span>
                                    <span style={{ fontSize: 11, color: SEED.color.gray600 }}>PayPal{depNote && ` · ${depNote}`}</span>
                                </span>
                                <span style={{ fontSize: 20, fontWeight: 700, color: SEED.color.mint600, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{yenJa(priceBreakdown.deposit)}</span>
                            </div>
                            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                                <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <span style={{ fontSize: 14, color: SEED.color.gray700 }}>當地支付的尾款</span>
                                    <span style={{ fontSize: 12, color: SEED.color.gray600 }}>抵達蒙古後，以新台幣現金付給導遊</span>
                                </span>
                                <span style={{ fontSize: 15, fontWeight: 700, color: SEED.color.gray900, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{yenJa(balance)}</span>
                            </div>
                        </>
                    )}
                </SectionM>

                <SectionM n={4} title="訂金付款方式" sub="送出預約後，請以 PayPal 支付訂金。專人確認後，將以電子郵件通知您預約成立。">
                    <div style={{ border: `1px solid ${SEED.color.gray200}`, borderRadius: 8, overflow: 'hidden' }}>
                        <div style={{ padding: 16, background: SEED.color.gray50 }}>
                            <PayPalLine small />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px' }}>
                            <span style={{ fontSize: 13, color: SEED.color.gray700 }}>應付訂金</span>
                            <span style={{ fontSize: 19, fontWeight: 700, color: SEED.color.mint600, fontVariantNumeric: 'tabular-nums' }}>{yenJa(priceBreakdown.deposit)}</span>
                        </div>
                    </div>
                    <ol aria-label="辦理流程" style={{ margin: '16px 0 0', padding: '14px 16px', borderRadius: 8, background: SEED.color.gray50, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {BK_FLOW.map((t, i) => (
                            <li key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: SEED.color.gray900 }}>
                                <span style={{ flex: 'none', width: 20, height: 20, borderRadius: 9999, background: i === 0 ? SEED.color.gray900 : SEED.color.gray00, color: i === 0 ? SEED.color.gray00 : SEED.color.gray700, border: i === 0 ? 'none' : `1.5px solid ${SEED.color.gray200}`, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>{i + 1}</span>
                                {t}
                            </li>
                        ))}
                    </ol>
                    <div style={{ marginTop: 14 }}>
                        <Bullets compact items={BK_PAY_NOTES} />
                    </div>
                    <LineButton label="付款問題請洽 LINE" height={44} style={{ marginTop: 14, fontSize: 13 }} />
                </SectionM>

                <SectionM n={5} title="取消規定" last>
                    <CancelPolicy compact policy={DEPOSIT_POLICY} />
                    <div style={{ marginTop: 12 }}>
                        <Bullets compact items={BK_CANCEL_NOTES} />
                    </div>
                    <div style={{ marginTop: 18 }}>
                        <AgreeBox compact on={agreeToTerms} onToggle={() => { setAgreeToTerms(!agreeToTerms); onFieldEdit('terms'); }} error={err('terms')} />
                    </div>
                </SectionM>
            </div>
        </MobileShell>
    );
}
