import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SIcon } from '../common-shell/ShellIcons';
import { AsideRow, BkButton, BookingPagePC, PayTotals, PcColumns, SectionPC, SummaryCardPC } from '../reservation-shared/BookingParts';
import { OptionList, PickedRange, RateList, RateNote, SeedCalendar, TierGridPC } from '../reservation-shared/BookingPickers';
import {
    BI, BK_CSS, addDays, balanceOf, bareName, durationLabel, findOption, fmtShort, optionPriceLabel, periodShort, sortTiers, summaryChips,
    useRegionName, yenJa, type ReservationStepProps,
} from '../reservation-shared/bookingShared';
import { SEED } from '../../design-system';
import { productPath } from '../../lib/tourPath';

/**
 * STEP 1 on PC (Claude Design: Booking) — departure date, head count and any options, with the sticky summary.
 * All state lives in src/pages/Reservation.tsx so PC and mobile share one data flow.
 */
export function ReservationDesktop({
    product, parsedDuration, selectedStartDate, setSelectedStartDate, totalPeople, setTotalPeople,
    selectedAccomId, setSelectedAccomId, selectedVehicleId, setSelectedVehicleId, baseOption, priceBreakdown, onNext,
}: ReservationStepProps) {
    const navigate = useNavigate();
    const [tipOpen, setTipOpen] = useState(false);
    const [tipSeen, setTipSeen] = useState(false);
    const tiers = useMemo(() => sortTiers(product.pricingOptions), [product.pricingOptions]);
    const accommodations = product.accommodationOptions ?? [];
    const vehicles = product.vehicleOptions ?? [];
    const nights = Math.max(0, parsedDuration.nights);
    const length = durationLabel(nights, parsedDuration.days, product.duration);
    const endDate = selectedStartDate && nights > 0 ? addDays(selectedStartDate, nights) : null;
    const ready = !!selectedStartDate;
    const region = useRegionName(product.category);
    const name = bareName(product.name);
    const per = baseOption?.pricePerPerson ?? 0;
    const accom = findOption(accommodations, selectedAccomId);
    const vehicle = findOption(vehicles, selectedVehicleId);
    const hasSurcharge = !!(accom?.priceModifier || vehicle?.priceModifier);
    const min = tiers[0]?.people;
    const max = tiers[tiers.length - 1]?.people;
    const groupSaves = tiers.length > 1 && tiers[tiers.length - 1].pricePerPerson < tiers[0].pricePerPerson;
    const back = () => navigate(product.id ? productPath(product.id) : '/products');
    const openTip = () => {
        setTipOpen(true);
        setTipSeen(true);
    };

    const rateChip = tiers.length > 1 && (
        <button
            type="button"
            className={tipSeen ? undefined : 'tip-hint'}
            aria-label="查看各人數費用"
            aria-expanded={tipOpen}
            onClick={() => (tipOpen ? setTipOpen(false) : openTip())}
            onMouseEnter={openTip}
            style={{ height: 30, padding: '0 12px', border: 'none', borderRadius: 9999, background: SEED.color.gray100, color: SEED.color.gray700, fontFamily: 'inherit', fontSize: 13, fontWeight: 400, display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
        >
            <SIcon d={BI.coin} size={15} width={1.6} />
            依人數計費
        </button>
    );

    const main = (
        <>
            <SectionPC n={1} title="選擇出發日" sub={nights > 0 ? `${length}的旅程。選擇出發日後，回程日會自動帶入。` : '請選擇出發日。'}>
                <SeedCalendar pc value={selectedStartDate} onChange={setSelectedStartDate} nights={nights} />
                {selectedStartDate && <PickedRange pc start={selectedStartDate} end={endDate} length={nights > 0 ? length : ''} onReset={() => setSelectedStartDate(null)} />}
            </SectionPC>

            <div style={{ position: 'relative' }} onMouseLeave={() => setTipOpen(false)}>
                <SectionPC
                    n={2}
                    title="選擇人數"
                    right={rateChip}
                    sub={tiers.length > 0 ? [groupSaves && '人數越多，每人費用越優惠', `${min}人起即可預約`].filter(Boolean).join(' · ') : undefined}
                >
                    {tiers.length > 0 ? (
                        <TierGridPC tiers={tiers} people={totalPeople} onPick={setTotalPeople} />
                    ) : (
                        <p style={{ margin: 0, fontSize: 14, color: SEED.color.gray600 }}>此行程的費用採報價方式提供。</p>
                    )}
                    <p style={{ margin: '14px 0 0', fontSize: 12, color: SEED.color.gray600 }}>
                        {max ? `${max + 1}人以上的團體，請透過 ` : '團體旅遊請透過 '}
                        <a href="/custom-estimate" onClick={(e) => { e.preventDefault(); navigate('/custom-estimate'); }} style={{ color: SEED.color.gray900, fontWeight: 700 }}>報價</a>
                        與我們洽詢。
                    </p>
                </SectionPC>
                {tipOpen && tiers.length > 1 && (
                    <div role="dialog" aria-label="依人數計費" style={{ position: 'absolute', right: 32, width: 360, top: 72, zIndex: 30, background: SEED.color.gray00, border: `1px solid ${SEED.color.gray200}`, borderRadius: 8, boxShadow: '0 16px 40px rgba(0,0,0,0.12)', padding: '18px 18px 16px', boxSizing: 'border-box' }}>
                        <span aria-hidden="true" style={{ position: 'absolute', right: 56, top: -6, width: 10, height: 10, background: SEED.color.gray00, borderLeft: `1px solid ${SEED.color.gray200}`, borderTop: `1px solid ${SEED.color.gray200}`, transform: 'rotate(45deg)' }} />
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 14 }}>
                            <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <span style={{ fontSize: 15, fontWeight: 700, color: SEED.color.gray900 }}>各人數的每人費用</span>
                                {groupSaves && <span style={{ fontSize: 12, color: SEED.color.gray600 }}>同行人數越多越划算</span>}
                            </span>
                            <button type="button" aria-label="關閉" onClick={() => setTipOpen(false)} style={{ flex: 'none', width: 28, height: 28, margin: '-4px -6px 0 0', border: 'none', background: 'transparent', color: SEED.color.gray600, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
                                <SIcon d={BI.close} size={18} width={1.8} />
                            </button>
                        </div>
                        <RateList tiers={tiers} people={totalPeople} onPick={setTotalPeople} />
                        <RateNote deposit={priceBreakdown.deposit} />
                    </div>
                )}
            </div>

            {accommodations.length > 0 && (
                <SectionPC n={3} title="住宿選項" sub="請選擇您想要的住宿類型。">
                    <OptionList pc label="住宿選項" options={accommodations} selectedId={selectedAccomId} onSelect={setSelectedAccomId} />
                </SectionPC>
            )}
            {vehicles.length > 0 && (
                <SectionPC n={accommodations.length > 0 ? 4 : 3} title="車輛選項" sub="依參加人數安排最合適的車輛。">
                    <OptionList pc label="車輛選項" options={vehicles} selectedId={selectedVehicleId} onSelect={setSelectedVehicleId} />
                </SectionPC>
            )}
        </>
    );

    const aside = (
        <SummaryCardPC
            image={product.mainImages?.[0]}
            name={name}
            chips={summaryChips(product, region, length)}
            rows={(
                <>
                    <AsideRow
                        icon={BI.calendar}
                        k="旅行期間"
                        v={selectedStartDate ? (endDate ? periodShort(selectedStartDate, endDate) : fmtShort(selectedStartDate)) : '請選擇出發日'}
                        sub={selectedStartDate && nights > 0 ? length : undefined}
                        muted={!selectedStartDate}
                    />
                    <AsideRow icon={BI.people} k="人數" v={`大人 ${totalPeople}人`} sub={per ? `每人 ${yenJa(per)}` : undefined} />
                    {accom && <AsideRow icon={BI.stay} k="住宿" v={accom.name} sub={optionPriceLabel(accom.priceModifier, accom.isDefault)} />}
                    {vehicle && <AsideRow icon={BI.car} k="車輛" v={vehicle.name} sub={optionPriceLabel(vehicle.priceModifier, vehicle.isDefault)} />}
                </>
            )}
            totals={(
                <PayTotals
                    total={priceBreakdown.total}
                    totalNote={per ? `${yenJa(per)} × ${totalPeople}人${hasSurcharge ? ' ＋ 加購項目' : ''}` : undefined}
                    deposit={priceBreakdown.deposit}
                    balance={balanceOf(priceBreakdown)}
                />
            )}
        >
            {ready ? (
                <BkButton onClick={onNext}>
                    下一步 · 填寫預約人資料
                    <SIcon d={BI.arrow} size={18} width={2} />
                </BkButton>
            ) : (
                <BkButton disabled>請選擇出發日</BkButton>
            )}
            {priceBreakdown.deposit > 0 && <p style={{ margin: 0, textAlign: 'center', fontSize: 12, color: SEED.color.gray600 }}>取消時訂金恕不退還</p>}
        </SummaryCardPC>
    );

    return (
        <BookingPagePC
            step={1}
            title="立即預約"
            sub="選擇出發日與人數後，會立即計算付款金額。"
            productName={product.name}
            productId={product.id}
            onBack={back}
            backLabel="返回行程"
        >
            <style>{BK_CSS}</style>
            <PcColumns main={main} aside={aside} />
        </BookingPagePC>
    );
}
