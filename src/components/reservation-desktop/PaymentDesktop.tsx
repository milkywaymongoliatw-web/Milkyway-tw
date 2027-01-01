import { DEPOSIT_POLICY } from '../../constants/company';
import { SIcon } from '../common-shell/ShellIcons';
import {
    AgreeBox, AsideRow, BkButton, BookingPagePC, Bullets, CancelPolicy, CustomerFields, LineButton, PayPalLine, PayTotals, PcColumns,
    SectionPC, SummaryCardPC, TripRows,
} from '../reservation-shared/BookingParts';
import {
    BI, BK_CANCEL_NOTES, BK_CSS, BK_FLOW, BK_PAY_NOTES, BK_RED, balanceOf, bareName, durationLabel, DEPOSIT_GROUP_NOTE,
    summaryChips, totalNoteOf, tripRows, useRegionName, yenJa, type CustomerInfo, type PaymentStepProps,
} from '../reservation-shared/bookingShared';
import { SEED } from '../../design-system';

/**
 * STEP 2 on PC (Claude Design: Booking2) — the chosen trip, the customer form, the amounts,
 * how the deposit is paid (PayPal) and the cancel rule. Validation and submit live in src/pages/Payment.tsx.
 */
export function PaymentDesktop(props: PaymentStepProps) {
    const {
        product, nights, days, priceBreakdown, customerInfo, setCustomerInfo, memo, setMemo,
        agreeToTerms, setAgreeToTerms, isProcessing, fieldError, onFieldEdit, onSubmit, onBack,
    } = props;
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

    const main = (
        <>
            <SectionPC
                n={1}
                title="已選擇的旅程內容"
                right={<button type="button" onClick={onBack} style={{ border: 'none', background: 'transparent', padding: 0, fontFamily: 'inherit', fontSize: 13, color: SEED.color.gray700, textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer' }}>變更</button>}
            >
                <TripRows rows={rows} />
                {err('date') && <p role="alert" style={{ margin: '10px 0 0', fontSize: 12, color: BK_RED }}>{err('date')}</p>}
            </SectionPC>

            <SectionPC n={2} title="預約人資料" sub="用於確認預約及在當地與您聯絡。英文姓名請依護照上的拼寫填寫。">
                <CustomerFields pc info={customerInfo} onChange={set} memo={memo} onMemo={setMemo} error={err} />
            </SectionPC>

            <SectionPC n={3} title="付款金額">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingBottom: hasDeposit ? 16 : 0, borderBottom: hasDeposit ? `1px solid ${SEED.color.gray100}` : 'none' }}>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ fontSize: 15, color: SEED.color.gray700 }}>團費總額</span>
                        {totalNote && <span style={{ fontSize: 12, color: SEED.color.gray600 }}>{totalNote}</span>}
                    </span>
                    <span style={{ fontSize: 20, fontWeight: 700, color: SEED.color.gray900, fontVariantNumeric: 'tabular-nums' }}>{yenJa(priceBreakdown.total)}</span>
                </div>
                {hasDeposit && (
                    <>
                        <div style={{ marginTop: 16, padding: '18px 20px', borderRadius: 8, background: SEED.color.gray50, border: `1px solid ${SEED.color.gray200}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                            <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 700, color: SEED.color.gray900 }}>
                                    現在需支付的訂金
                                    <span style={{ height: 22, padding: '0 8px', borderRadius: 9999, background: SEED.color.gray900, color: SEED.color.gray00, fontSize: 11, fontWeight: 700, display: 'inline-flex', alignItems: 'center' }}>PayPal</span>
                                </span>
                                {depNote && <span style={{ fontSize: 12, color: SEED.color.gray600 }}>{depNote}</span>}
                            </span>
                            <span style={{ fontSize: 26, fontWeight: 700, color: SEED.color.mint600, fontVariantNumeric: 'tabular-nums' }}>{yenJa(priceBreakdown.deposit)}</span>
                        </div>
                        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                            <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <span style={{ fontSize: 15, color: SEED.color.gray700 }}>當地支付的尾款</span>
                                <span style={{ fontSize: 12, color: SEED.color.gray600 }}>旅行期間以新台幣現金付給負責導遊</span>
                            </span>
                            <span style={{ fontSize: 17, fontWeight: 700, color: SEED.color.gray900, fontVariantNumeric: 'tabular-nums' }}>{yenJa(balance)}</span>
                        </div>
                    </>
                )}
            </SectionPC>

            <SectionPC n={4} title="訂金付款方式">
                <div style={{ border: `1px solid ${SEED.color.gray200}`, borderRadius: 8, overflow: 'hidden' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '20px 20px 16px' }}>
                        <span style={{ flex: 'none', width: 40, height: 40, borderRadius: 8, background: SEED.color.gray50, color: SEED.color.gray900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <SIcon d={BI.card} size={20} width={1.6} />
                        </span>
                        <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <span style={{ fontSize: 16, fontWeight: 700, color: SEED.color.gray900 }}>PayPal</span>
                            <span style={{ fontSize: 13, lineHeight: 1.6, color: SEED.color.gray600 }}>
                                送出預約後，請以 PayPal 支付訂金。
                                <br />
                                專人確認付款後，將以電子郵件通知您預約成立。
                            </span>
                        </span>
                    </div>
                    <div style={{ margin: '0 20px', padding: '18px 20px', borderRadius: 8, background: SEED.color.gray50 }}>
                        <PayPalLine />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 18px' }}>
                        <span style={{ fontSize: 14, color: SEED.color.gray700 }}>應付訂金</span>
                        <span style={{ fontSize: 20, fontWeight: 700, color: SEED.color.mint600, fontVariantNumeric: 'tabular-nums' }}>{yenJa(priceBreakdown.deposit)}</span>
                    </div>
                </div>
                {/* .bk-flow in BK_CSS turns this row into a list when the column is narrow (1024px window). */}
                <div className="bk-flowwrap" style={{ marginTop: 14 }}>
                <ol aria-label="辦理流程" className="bk-flow" style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', gap: 6 }}>
                    {BK_FLOW.map((t, i) => (
                        <li key={t} style={{ display: 'contents' }}>
                            {i > 0 && <span aria-hidden="true" className="bk-flow-arrow" style={{ flex: 'none', alignSelf: 'center', color: SEED.color.gray400, display: 'flex' }}><SIcon d={BI.next} size={16} width={1.8} /></span>}
                            <span className="bk-flow-step" style={{ flex: '1 1 0', minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 48, padding: '6px 12px', boxSizing: 'border-box', borderRadius: 8, background: SEED.color.gray50 }}>
                                <span style={{ flex: 'none', width: 22, height: 22, borderRadius: 9999, background: i === 0 ? SEED.color.gray900 : SEED.color.gray00, color: i === 0 ? SEED.color.gray00 : SEED.color.gray700, border: i === 0 ? 'none' : `1.5px solid ${SEED.color.gray200}`, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>{i + 1}</span>
                                <span style={{ fontSize: 13, fontWeight: 700, color: SEED.color.gray900, whiteSpace: 'nowrap' }}>{t}</span>
                            </span>
                        </li>
                    ))}
                </ol>
                </div>
                <div style={{ marginTop: 14, padding: '18px 20px', borderRadius: 8, background: SEED.color.gray50 }}>
                    <p style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 700, color: SEED.color.gray900 }}>
                        <SIcon d={BI.info} size={16} width={1.8} />
                        付款注意事項
                    </p>
                    <Bullets items={BK_PAY_NOTES} color={SEED.color.gray700} />
                    <div style={{ marginTop: 14, padding: '12px 12px 12px 16px', borderRadius: 8, background: SEED.color.gray00, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                        <span style={{ fontSize: 13, color: SEED.color.gray700 }}>付款相關問題，歡迎透過 LINE 詢問。</span>
                        <LineButton label="透過LINE聯絡" height={38} style={{ borderRadius: 9999, fontSize: 13 }} />
                    </div>
                </div>
            </SectionPC>

            <SectionPC n={5} title="取消規定">
                <CancelPolicy policy={DEPOSIT_POLICY} />
                <div style={{ marginTop: 14 }}>
                    <Bullets items={BK_CANCEL_NOTES} />
                </div>
            </SectionPC>

            <AgreeBox on={agreeToTerms} onToggle={() => { setAgreeToTerms(!agreeToTerms); onFieldEdit('terms'); }} error={err('terms')} />
        </>
    );

    const aside = (
        <SummaryCardPC
            image={product.mainImages?.[0]}
            name={bareName(product.name)}
            chips={summaryChips(product, region, length)}
            rows={rows.map((r) => <AsideRow key={r.k} icon={r.icon} k={r.k} v={r.v} sub={r.sub} />)}
            totals={<PayTotals total={priceBreakdown.total} totalNote={totalNote} deposit={priceBreakdown.deposit} balance={balance} />}
        >
            {err('form') && <p role="alert" style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: BK_RED }}>{err('form')}</p>}
            {isProcessing ? (
                <BkButton disabled>送出中…</BkButton>
            ) : agreeToTerms ? (
                <BkButton onClick={onSubmit}>送出預約</BkButton>
            ) : (
                <BkButton disabled>請先同意條款</BkButton>
            )}
            <p style={{ margin: 0, textAlign: 'center', fontSize: 12, color: SEED.color.gray600 }}>
                {hasDeposit ? '送出預約後，我們會寄送 PayPal 付款連結' : '送出預約後，將由專人與您聯絡'}
            </p>
        </SummaryCardPC>
    );

    return (
        <BookingPagePC
            step={2}
            title="確認預約人資料・付款"
            sub="請填寫預約人資料，並確認訂金付款方式。"
            productName={product.name}
            productId={product.id}
            onBack={onBack}
            backLabel="上一步"
        >
            <style>{BK_CSS}</style>
            <PcColumns main={main} aside={aside} />
        </BookingPagePC>
    );
}
