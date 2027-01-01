import { useState } from 'react';
import { Chip, DepositNote, MIcon, MyButton, MyCard, MyCardHead, MyEmpty, MyLoading, MyMobileFrame, MyPcFrame, PillTabs, Thumb } from './MyParts';
import { BOOKING_LABEL, BOOKING_TABS, MI, bookingState, ddayText, tripDates, useMyGo, useMyModel, yenText, type BookingState, type MyModel } from './mySeed';
import { SEED } from '../../design-system';

/** 予約履歴 (Claude Design: MyBookings / MyBookingsMobile). */
export function MyBookings({ pc }: { pc: boolean }) {
    const m = useMyModel();
    const go = useMyGo();
    const [tab, setTab] = useState<BookingState | 'all'>('all');
    const items = m.bookings.map((r) => ({ r, st: bookingState(r, m.today) }));
    const shown = items.filter((x) => tab === 'all' || x.st === tab);
    const tabs = BOOKING_TABS.map(([key, label]) => ({ key, label: !pc && key === 'conf' ? '預約確定' : label, count: key === 'all' ? items.length : items.filter((x) => x.st === key).length }));
    const loading = m.reservations.isPending;

    const list = loading ? <MyLoading /> : (
        <div style={pc ? { marginTop: 8 } : { padding: '0 20px' }}>
            {shown.map(({ r, st }) => <BookingRow key={r.id} m={m} id={r.id} st={st} pc={pc} />)}
            {shown.length === 0 && (
                items.length === 0 ? (
                    <MyEmpty pc={pc} d={MI.bookings} title="目前還沒有預約的旅程" text="看看蒙古行程，規劃您的第一趟旅程吧。" action={{ label: '查看行程', onClick: () => go('/products') }} />
                ) : (
                    <div style={{ padding: pc ? '40px 20px' : '48px 0', textAlign: 'center', fontSize: 14, color: SEED.color.gray600 }}>沒有此狀態的預約。</div>
                )
            )}
        </div>
    );

    if (pc) {
        return (
            <MyPcFrame m={m} current="bookings">
                <MyCard pad="24px">
                    <MyCardHead title="預約紀錄" count={loading ? undefined : items.length} sub="預約狀態、付款與旅遊文件，可在各筆預約的詳情頁查看。" />
                    {items.length > 0 && <PillTabs pc label="預約狀態" items={tabs} value={tab} onChange={setTab} />}
                    {list}
                </MyCard>
            </MyPcFrame>
        );
    }
    return (
        <MyMobileFrame m={m} title="預約紀錄">
            {items.length > 0 && <PillTabs pc={false} label="預約狀態" items={tabs} value={tab} onChange={setTab} />}
            {list}
        </MyMobileFrame>
    );
}

function BookingRow({ m, id, st, pc }: { m: MyModel; id: string; st: BookingState; pc: boolean }) {
    const go = useMyGo();
    const r = m.bookings.find((x) => x.id === id)!;
    const path = `/mypage/reservations/${r.id}`;
    const dd = st === 'wait' || st === 'conf' ? ddayText(r, m.today) : '';
    const ddColor = st === 'wait' ? SEED.color.mint600 : SEED.color.gray500;
    const meta = [tripDates(r.start, r.end, pc), r.travelers > 0 ? `大人${r.travelers}人` : ''].filter(Boolean).join(' · ');
    const photo = m.photoOf(r.productId);
    const faded = st === 'done' || st === 'cancel';
    const pay = st === 'wait' && r.deposit > 0 && (
        <DepositNote amount={yenText(r.deposit)} pc={pc}>
            <MyButton size={pc ? 'small' : 'medium'} full={!pc} onClick={() => go(path)}>以 PayPal 付款</MyButton>
        </DepositNote>
    );

    if (pc) {
        return (
            <article style={{ padding: '20px 0', borderTop: `1px solid ${SEED.color.gray100}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <span style={{ opacity: faded ? 0.6 : 1 }}>
                        <Thumb src={photo} alt={r.productName} w={88} h={88} r={8} />
                    </span>
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <Chip label={BOOKING_LABEL[st]} tone={st} />
                            {r.number && <span style={{ fontSize: 12, color: SEED.color.gray500 }}>預訂編號 {r.number}</span>}
                        </span>
                        <a href={path} onClick={(e) => { e.preventDefault(); go(path); }} style={{ fontSize: 16, fontWeight: 700, color: SEED.color.gray900, textDecoration: 'none', lineHeight: 1.4 }}>{r.productName}</a>
                        <span style={{ fontSize: 13, color: SEED.color.gray600 }}>{meta}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
                        {dd && (
                            <span style={{ textAlign: 'right' }}>
                                {st !== 'done' && <span style={{ display: 'block', fontSize: 11, color: SEED.color.gray600 }}>距離出發</span>}
                                <strong style={{ display: 'block', fontSize: st === 'done' ? 14 : 18, color: ddColor }}>{dd}</strong>
                            </span>
                        )}
                        <a
                            href={path}
                            aria-label={`${r.productName}的預約詳情`}
                            onClick={(e) => { e.preventDefault(); go(path); }}
                            style={{ width: 36, height: 36, borderRadius: '50%', border: `1px solid ${SEED.color.gray200}`, color: SEED.color.gray700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <MIcon d={MI.chevron} size={16} />
                        </a>
                    </div>
                </div>
                {pay}
            </article>
        );
    }
    return (
        <article style={{ padding: '18px 0', borderBottom: `1px solid ${SEED.color.gray100}` }}>
            <a href={path} onClick={(e) => { e.preventDefault(); go(path); }} style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                <span style={{ opacity: faded ? 0.6 : 1 }}>
                    <Thumb src={photo} alt={r.productName} w={72} h={72} r={6} />
                </span>
                <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Chip label={BOOKING_LABEL[st]} tone={st} small />
                        {dd && <strong style={{ fontSize: 12, color: ddColor }}>{dd}</strong>}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: SEED.color.gray900, lineHeight: 1.4 }}>{r.productName}</span>
                    <span style={{ fontSize: 12, color: SEED.color.gray600 }}>{meta}</span>
                </span>
                <MIcon d={MI.chevron} size={16} color={SEED.color.gray400} />
            </a>
            {pay}
        </article>
    );
}
