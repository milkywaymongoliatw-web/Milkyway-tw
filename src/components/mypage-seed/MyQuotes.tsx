import { useState } from 'react';
import type { MyQuote } from '../mypage-desktop/useMyPageData';
import { Chip, MIcon, MyButton, MyCard, MyCardHead, MyEmpty, MyLoading, MyMobileFrame, MyPcFrame, PillTabs, Thumb } from './MyParts';
import { MI, QUOTE_STEPS, QUOTE_TABS, quoteLabel, quotePeriod, quotePath, quotePhoto, quoteState, quoteStep, quoteTitle, shortDay, useMyGo, useMyModel, yenText, type QuoteState } from './mySeed';
import { SEED } from '../../design-system';

/** お見積もり履歴 (Claude Design: MyQuotes / MyQuotesMobile). Each request opens its quote page. */
export function MyQuotes({ pc }: { pc: boolean }) {
    const m = useMyModel();
    const go = useMyGo();
    const [tab, setTab] = useState<QuoteState | 'all'>('all');
    const items = m.quotes;
    const shown = items.filter((q) => tab === 'all' || quoteState(q.status) === tab);
    const tabs = QUOTE_TABS.map(([key, label]) => ({ key, label, count: key === 'all' ? items.length : items.filter((q) => quoteState(q.status) === key).length }));
    const loading = m.quotesQuery.isPending;
    const empty = (
        <MyEmpty
            pc={pc}
            d={MI.doc}
            title={tab === 'all' ? '目前還沒有報價申請' : '沒有此狀態的報價'}
            text={pc ? '只要告訴我們日期、人數與想去的地方，24小時內就會寄送報價單給您。' : <>只要告訴我們日期、人數與想去的地方，<br />24小時內就會寄送報價單給您。</>}
            action={{ label: '索取報價', onClick: () => go('/custom-estimate') }}
        />
    );
    const list = loading ? <MyLoading /> : shown.length ? (
        <div style={pc ? { marginTop: 8 } : { padding: '0 20px' }}>
            {shown.map((q) => <QuoteRow key={q.id} q={q} pc={pc} />)}
        </div>
    ) : empty;

    if (pc) {
        return (
            <MyPcFrame m={m} current="quotes">
                <MyCard pad="28px 28px 12px">
                    <MyCardHead
                        title="報價紀錄"
                        count={loading ? undefined : items.length}
                        sub="可查看您的報價申請與收到的報價單。"
                        action={
                            <MyButton variant="tertiary" size="small" onClick={() => go('/custom-estimate')} style={{ height: 40, padding: '0 16px', fontSize: 14 }}>
                                <MIcon d={MI.plus} size={16} width={2} />
                                索取新報價
                            </MyButton>
                        }
                    />
                    {items.length > 0 && <PillTabs pc label="報價狀態" items={tabs} value={tab} onChange={setTab} />}
                    {list}
                </MyCard>
            </MyPcFrame>
        );
    }
    return (
        <MyMobileFrame m={m} title="報價紀錄">
            {items.length > 0 && <PillTabs pc={false} label="報價狀態" items={tabs} value={tab} onChange={setTab} />}
            {list}
        </MyMobileFrame>
    );
}

function Steps({ status, pc }: { status: string; pc: boolean }) {
    const at = quoteStep(status);
    return (
        <ol aria-label="報價進度" style={{ margin: pc ? '16px 0 0' : '12px 0 0', padding: 0, listStyle: 'none', display: 'flex', gap: pc ? 6 : 4 }}>
            {QUOTE_STEPS.map((label, i) => (
                <li key={label} aria-current={i === at ? true : undefined} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: pc ? 6 : 5 }}>
                    <span style={{ height: 3, borderRadius: 9999, background: i <= at ? SEED.color.gray900 : SEED.color.gray200 }} />
                    <span style={{ fontSize: pc ? 12 : 11, lineHeight: 1.3, fontWeight: i === at ? 700 : 400, color: i <= at ? SEED.color.gray900 : SEED.color.gray400 }}>{label}</span>
                </li>
            ))}
        </ol>
    );
}

/** What the right column (PC) / gray box (phone) says for each state. */
function amountOf(q: MyQuote) {
    const st = quoteState(q.status);
    if (st === 'arrived') return { label: '報價金額', value: q.price > 0 ? yenText(q.price) : '請確認報價單', accent: q.price > 0 };
    if (st === 'writing') return { label: '送達報價單', value: '24小時內', accent: false };
    if (st === 'booked') return { label: '預訂', value: q.price > 0 ? yenText(q.price) : '已預約', accent: false };
    return null;
}

function QuoteRow({ q, pc }: { q: MyQuote; pc: boolean }) {
    const go = useMyGo();
    const st = quoteState(q.status);
    const photo = quotePhoto(q);
    const path = quotePath(q);
    const title = quoteTitle(q);
    const meta = [quotePeriod(q.period), q.headcount].filter(Boolean).join(' · ');
    const amt = amountOf(q);
    const tone = st === 'arrived' ? 'arrived' : st === 'cancel' ? 'cancel' : 'plain';
    const open = (e?: { preventDefault: () => void }) => {
        e?.preventDefault();
        go(path);
    };

    if (pc) {
        return (
            <article style={{ padding: '22px 0', borderTop: `1px solid ${SEED.color.gray100}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <a href={path} onClick={open} aria-hidden="true" tabIndex={-1}>
                        <Thumb src={photo.src} alt={photo.alt} w={88} h={88} r={8} />
                    </a>
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <Chip label={quoteLabel(q.status)} tone={tone} />
                            {q.createdAt && <span style={{ fontSize: 12, color: SEED.color.gray500 }}>{shortDay(q.createdAt)}申請</span>}
                        </span>
                        <a href={path} onClick={open} style={{ fontSize: 16, fontWeight: 700, color: SEED.color.gray900, textDecoration: 'none', lineHeight: 1.4 }}>{title}</a>
                        {meta && <span style={{ fontSize: 13, color: SEED.color.gray600 }}>{meta}</span>}
                    </div>
                    <div style={{ width: 200, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, textAlign: 'right' }}>
                        {amt && (
                            <span>
                                <span style={{ display: 'block', fontSize: 11, color: SEED.color.gray600 }}>{amt.label}</span>
                                <strong style={{ display: 'block', fontSize: amt.value.length > 12 ? 13 : 18, color: amt.accent ? SEED.color.mint600 : SEED.color.gray900 }}>{amt.value}</strong>
                            </span>
                        )}
                        {st === 'arrived' && <MyButton size="small" onClick={() => go(path)}>查看報價單</MyButton>}
                        {st === 'writing' && <MyButton size="small" variant="tertiary" onClick={() => go(path)}>查看申請內容</MyButton>}
                        {st === 'booked' && <MyButton size="small" variant="tertiary" onClick={() => go('/mypage/reservations')}>查看預約紀錄</MyButton>}
                    </div>
                </div>
                {st !== 'cancel' && <Steps status={q.status} pc />}
            </article>
        );
    }
    return (
        <article style={{ padding: '18px 0', borderBottom: `1px solid ${SEED.color.gray100}` }}>
            <a href={path} onClick={open} style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                <Thumb src={photo.src} alt={photo.alt} w={72} h={72} r={6} />
                <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Chip label={quoteLabel(q.status)} tone={tone} small />
                        {q.createdAt && <span style={{ fontSize: 11, color: SEED.color.gray500 }}>{shortDay(q.createdAt)}申請</span>}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: SEED.color.gray900, lineHeight: 1.4 }}>{title}</span>
                    {meta && <span style={{ fontSize: 12, color: SEED.color.gray600 }}>{meta}</span>}
                </span>
                <MIcon d={MI.chevron} size={16} color={SEED.color.gray400} />
            </a>
            {amt && (
                <div style={{ marginTop: 12, padding: '12px 14px', borderRadius: 8, background: SEED.color.gray50, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <span style={{ fontSize: 12, color: SEED.color.gray600 }}>{amt.label}</span>
                    <strong style={{ fontSize: amt.value.length > 12 ? 13 : 15, color: amt.accent ? SEED.color.mint600 : SEED.color.gray900 }}>{amt.value}</strong>
                </div>
            )}
            {st !== 'cancel' && <Steps status={q.status} pc={false} />}
        </article>
    );
}
