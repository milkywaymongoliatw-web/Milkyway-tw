import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SIcon } from '../common-shell/ShellIcons';
import { MobileShell } from '../mobile/MobileShell';
import { BkButton, BottomBarM, CloseBarButton, PayTotals, SectionM, StepperM, TourHeadM } from '../reservation-shared/BookingParts';
import { CounterM, OptionList, PickedRange, RateList, SeedCalendar, TierGridM } from '../reservation-shared/BookingPickers';
import {
    BI, BK_CSS, addDays, balanceOf, bareName, durationLabel, findOption, packageLabelOf, sortTiers, useRegionName, yenJa,
    type ReservationStepProps,
} from '../reservation-shared/bookingShared';
import { SEED } from '../../design-system';
import { productPath } from '../../lib/tourPath';

/**
 * STEP 1 on mobile (Claude Design: BookingM1) — departure date, head count, options and the amount,
 * with 「次へ」 in the sticky bottom bar. State lives in src/pages/Reservation.tsx.
 */
export function ReservationMobile({
    product, parsedDuration, selectedStartDate, setSelectedStartDate, totalPeople, setTotalPeople,
    selectedAccomId, setSelectedAccomId, selectedVehicleId, setSelectedVehicleId, baseOption, priceBreakdown, onNext,
}: ReservationStepProps) {
    const navigate = useNavigate();
    const [ratesOpen, setRatesOpen] = useState(false);
    const tiers = useMemo(() => sortTiers(product.pricingOptions), [product.pricingOptions]);
    const accommodations = product.accommodationOptions ?? [];
    const vehicles = product.vehicleOptions ?? [];
    const nights = Math.max(0, parsedDuration.nights);
    const length = durationLabel(nights, parsedDuration.days, product.duration);
    const endDate = selectedStartDate && nights > 0 ? addDays(selectedStartDate, nights) : null;
    const ready = !!selectedStartDate;
    const region = useRegionName(product.category);
    const per = baseOption?.pricePerPerson ?? 0;
    const hasSurcharge = !!(findOption(accommodations, selectedAccomId)?.priceModifier || findOption(vehicles, selectedVehicleId)?.priceModifier);
    const min = tiers[0]?.people;
    const max = tiers[tiers.length - 1]?.people;
    const groupSaves = tiers.length > 1 && tiers[tiers.length - 1].pricePerPerson < tiers[0].pricePerPerson;
    const hasDeposit = priceBreakdown.deposit > 0;
    const tourPath = product.id ? productPath(product.id) : '/products';
    // Back from STEP 1 returns to the tour page (also when the booking URL was opened directly).
    const back = () => {
        if (window.history.length > 1) navigate(-1);
        else navigate(tourPath);
    };
    let n = 2;

    return (
        <MobileShell
            title="立即預約"
            onBack={back}
            barActions={<CloseBarButton onClick={() => navigate(tourPath)} />}
            footer={false}
            bottomBar={(
                <BottomBarM
                    caption={hasDeposit ? <><strong style={{ color: SEED.color.gray900 }}>現在支付</strong> · 訂金（每組）</> : `團費總計（大人 ${totalPeople}人）`}
                    amount={yenJa(hasDeposit ? priceBreakdown.deposit : priceBreakdown.total)}
                    button={ready ? <BkButton onClick={onNext}>下一張</BkButton> : <BkButton disabled>選擇日期</BkButton>}
                />
            )}
        >
            <style>{BK_CSS}</style>
            <div lang="zh-Hant-TW" style={{ background: SEED.color.gray00, color: SEED.color.gray900 }}>
                <TourHeadM image={product.mainImages?.[0]} name={bareName(product.name)} meta={[packageLabelOf(product), region, length].filter(Boolean).join(' · ')} />
                <StepperM step={1} />

                <SectionM n={1} title="出發日" sub={nights > 0 ? '選擇出發日後，回程日會自動帶入' : '請選擇出發日'}>
                    <SeedCalendar pc={false} value={selectedStartDate} onChange={setSelectedStartDate} nights={nights} />
                    {selectedStartDate && <PickedRange pc={false} start={selectedStartDate} end={endDate} length={length} onReset={() => setSelectedStartDate(null)} />}
                </SectionM>

                <SectionM
                    n={2}
                    title="人數"
                    sub={tiers.length > 0 ? [`${min}～${max}人`, groupSaves && '人數越多越優惠'].filter(Boolean).join(' · ') : undefined}
                    right={tiers.length > 1 ? <CounterM tiers={tiers} people={totalPeople} onPick={setTotalPeople} /> : undefined}
                >
                    {tiers.length > 1 && <TierGridM tiers={tiers} people={totalPeople} onPick={setTotalPeople} />}
                    {per > 0 && (
                        <div style={{ marginTop: 12, borderRadius: 8, background: SEED.color.gray50, overflow: 'hidden' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '12px 14px' }}>
                                <span style={{ fontSize: 13, color: SEED.color.gray700 }}>
                                    {totalPeople}人同行時每人 <strong style={{ color: SEED.color.gray900, fontVariantNumeric: 'tabular-nums' }}>{yenJa(per)}</strong>
                                </span>
                                {tiers.length > 1 && (
                                    <button type="button" onClick={() => setRatesOpen(!ratesOpen)} aria-expanded={ratesOpen} style={{ flex: 'none', height: 30, padding: '0 8px 0 10px', border: `1px solid ${SEED.color.gray200}`, borderRadius: 9999, background: SEED.color.gray00, fontFamily: 'inherit', fontSize: 12, fontWeight: 700, color: SEED.color.gray900, display: 'inline-flex', alignItems: 'center', gap: 2, cursor: 'pointer' }}>
                                        價目表
                                        <SIcon d={ratesOpen ? BI.up : BI.down} size={14} width={2} />
                                    </button>
                                )}
                            </div>
                            {ratesOpen && (
                                <div style={{ padding: '0 10px 10px' }}>
                                    <RateList compact tiers={tiers} people={totalPeople} onPick={setTotalPeople} />
                                </div>
                            )}
                        </div>
                    )}
                    {tiers.length === 0 && <p style={{ margin: 0, fontSize: 13, color: SEED.color.gray600 }}>此行程的費用採報價方式提供。</p>}
                    <p style={{ margin: '10px 0 0', fontSize: 12, color: SEED.color.gray600 }}>
                        {max ? `${max + 1}人以上的團體，請透過 ` : '團體旅遊請透過 '}
                        <a href="/custom-estimate" onClick={(e) => { e.preventDefault(); navigate('/custom-estimate'); }} style={{ color: SEED.color.gray900, fontWeight: 700 }}>報價</a>
                        與我們洽詢。
                    </p>
                </SectionM>

                {accommodations.length > 0 && (
                    <SectionM n={++n} title="住宿選項" sub="請選擇您想要的住宿類型">
                        <OptionList pc={false} label="住宿選項" options={accommodations} selectedId={selectedAccomId} onSelect={setSelectedAccomId} />
                    </SectionM>
                )}
                {vehicles.length > 0 && (
                    <SectionM n={++n} title="車輛選項" sub="依參加人數安排最合適的車輛">
                        <OptionList pc={false} label="車輛選項" options={vehicles} selectedId={selectedVehicleId} onSelect={setSelectedVehicleId} />
                    </SectionM>
                )}

                <SectionM n={++n} title="付款金額" sub={hasDeposit ? '現在只需支付訂金，尾款於當地以新台幣現金支付' : undefined} last>
                    <PayTotals
                        compact
                        total={priceBreakdown.total}
                        totalNote={per ? `${yenJa(per)} × ${totalPeople}人${hasSurcharge ? ' ＋ 加購項目' : ''}` : undefined}
                        deposit={priceBreakdown.deposit}
                        balance={balanceOf(priceBreakdown)}
                    />
                    {hasDeposit && (
                        <p style={{ margin: '12px 0 0', display: 'flex', gap: 6, fontSize: 12, lineHeight: '18px', color: SEED.color.gray600 }}>
                            <span style={{ flex: 'none', height: 18, display: 'flex', alignItems: 'center' }}><SIcon d={BI.info} size={14} width={1.8} /></span>
                            <span>訂金將用於預付住宿設施的費用，因此取消時恕不退還。</span>
                        </p>
                    )}
                </SectionM>
            </div>
        </MobileShell>
    );
}
