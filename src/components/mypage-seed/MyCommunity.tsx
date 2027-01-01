import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { useToast } from '../ui/Toast';
import type { MyMatePost, MyReview } from '../mypage-desktop/useMyPageData';
import { Chip, MIcon, MyButton, MyCard, MyCardHead, MyEmpty, MyLoading, MyMobileFrame, MyPcFrame, PillTabs, Thumb } from './MyParts';
import { MI, shortDay, tripDates, useMyGo, useMyModel, type MyModel } from './mySeed';
import { SEED, TextButton } from '../../design-system';

type MateTab = 'all' | 'open' | 'closed';

/** 旅仲間募集の投稿 (Claude Design: MyMates / MyMatesMobile). */
export function MyMates({ pc }: { pc: boolean }) {
    const m = useMyModel();
    const go = useMyGo();
    const queryClient = useQueryClient();
    const { showToast } = useToast();
    const [tab, setTab] = useState<MateTab>('all');
    const posts = m.mates.data ?? [];
    const loading = m.mates.isPending;
    const isClosed = (p: MyMatePost) => p.status === 'closed';
    const shown = posts.filter((p) => tab === 'all' || (tab === 'closed') === isClosed(p));
    const tabs = ([['all', '全部'], ['open', '招募中'], ['closed', '招募結束']] as Array<[MateTab, string]>).map(([key, label]) => ({
        key, label, count: key === 'all' ? posts.length : posts.filter((p) => (key === 'closed') === isClosed(p)).length,
    }));
    const key = ['myPage', 'mates', m.me?.id];

    const toggleStatus = async (p: MyMatePost) => {
        const status = isClosed(p) ? 'recruiting' : 'closed';
        try {
            await api.travelMates.update(p.id, { status });
            queryClient.setQueryData<MyMatePost[]>(key, (cur = []) => cur.map((x) => (x.id === p.id ? { ...x, status } : x)));
        } catch (e) {
            console.error('Travel mate status update failed:', e);
            showToast('error', '變更徵伴狀態失敗。');
        }
    };
    const remove = async (p: MyMatePost) => {
        if (!window.confirm('確定要刪除這則貼文嗎？')) return;
        try {
            await api.travelMates.delete(p.id);
            queryClient.setQueryData<MyMatePost[]>(key, (cur = []) => cur.filter((x) => x.id !== p.id));
        } catch (e) {
            console.error('Travel mate delete failed:', e);
            showToast('error', '刪除貼文失敗。');
        }
    };

    const write = () => go('/travel-mates/write');
    const body = loading ? <MyLoading /> : shown.length === 0 ? (
        <MyEmpty
            pc={pc}
            d={MI.mates}
            title={tab === 'all' ? '目前還沒有貼文' : tab === 'open' ? '沒有徵伴中的貼文' : '沒有已結束徵伴的貼文'}
            text={pc ? '發布日期與地區，就能找到計畫相同旅程的人。' : <>發布日期與地區，就能找到<br />計畫相同旅程的人。</>}
            action={{ label: '新增貼文', onClick: write, d: MI.plus }}
        />
    ) : (
        <div style={pc ? { marginTop: 8 } : { padding: '0 20px' }}>
            {shown.map((p) => <MateRow key={p.id} p={p} pc={pc} onToggle={() => toggleStatus(p)} onRemove={() => remove(p)} />)}
        </div>
    );

    if (pc) {
        return (
            <MyPcFrame m={m} current="mates">
                <MyCard>
                    <MyCardHead
                        title="徵旅伴貼文"
                        count={loading ? undefined : posts.length}
                        sub="徵求一起旅行的夥伴，分攤車輛與導遊費用吧。"
                        action={
                            <MyButton variant="tertiary" size="small" onClick={write} style={{ height: 40, padding: '0 16px', fontSize: 14 }}>
                                <MIcon d={MI.plus} size={16} width={2} />
                                新增貼文
                            </MyButton>
                        }
                    />
                    <PillTabs pc label="徵伴狀態" items={tabs} value={tab} onChange={setTab} />
                    {body}
                </MyCard>
            </MyPcFrame>
        );
    }
    return (
        <MyMobileFrame m={m} title="徵旅伴貼文">
            <PillTabs pc={false} label="徵伴狀態" items={tabs} value={tab} onChange={setTab} />
            {body}
        </MyMobileFrame>
    );
}

function MateRow({ p, pc, onToggle, onRemove }: { p: MyMatePost; pc: boolean; onToggle: () => void; onRemove: () => void }) {
    const go = useMyGo();
    const closed = p.status === 'closed';
    const path = `/travel-mates/${p.id}`;
    const dates = p.start ? tripDates(p.start, p.end) : p.duration;
    const meta = [
        dates,
        p.capacity > 0 ? `參加 ${p.joined}/${p.capacity}人` : '',
        `留言 ${p.comments}則`,
    ].filter(Boolean).join(' · ');
    const small = { height: 32, padding: '0 12px', fontSize: 12 };
    return (
        <article style={{ padding: pc ? '20px 0' : '18px 0', borderTop: pc ? `1px solid ${SEED.color.gray100}` : 'none', borderBottom: pc ? 'none' : `1px solid ${SEED.color.gray100}`, display: 'flex', flexDirection: pc ? 'row' : 'column', alignItems: pc ? 'center' : 'stretch', gap: pc ? 18 : 12 }}>
            <a href={path} onClick={(e) => { e.preventDefault(); go(path); }} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6, textDecoration: 'none' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Chip label={closed ? '招募結束' : '招募中'} tone={closed ? 'done' : 'conf'} small={!pc} />
                    {p.region && <span style={{ fontSize: 12, color: SEED.color.gray500 }}>{p.region}</span>}
                </span>
                <span style={{ fontSize: pc ? 16 : 15, fontWeight: 700, lineHeight: 1.4, color: closed ? SEED.color.gray600 : SEED.color.gray900 }}>{p.title}</span>
                <span style={{ fontSize: pc ? 13 : 12, color: SEED.color.gray600 }}>{meta}</span>
            </a>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                <MyButton variant="tertiary" size="small" onClick={onToggle} style={small}>{closed ? '重新開放徵伴' : '截止徵伴'}</MyButton>
                <MyButton variant="tertiary" size="small" onClick={onRemove} style={{ ...small, color: SEED.color.gray600 }}>刪除</MyButton>
            </div>
        </article>
    );
}

/** わたしの口コミ (Claude Design: MyReviews / MyReviewsMobile). */
export function MyReviews({ pc }: { pc: boolean }) {
    const m = useMyModel();
    const go = useMyGo();
    const queryClient = useQueryClient();
    const { showToast } = useToast();
    const reviews = m.reviews.data ?? [];
    const loading = m.reviews.isPending || m.reservations.isPending;

    const remove = async (r: MyReview) => {
        if (!window.confirm('確定要刪除這則評價嗎？')) return;
        try {
            await api.reviews.delete(r.id);
            queryClient.setQueryData<MyReview[]>(['myPage', 'reviews', m.me?.id], (cur = []) => cur.filter((x) => x.id !== r.id));
        } catch (e) {
            console.error('Review delete failed:', e);
            showToast('error', '刪除評價失敗。');
        }
    };

    const can = m.reviewable.length > 0 && (
        <div style={pc ? { marginTop: 24 } : { padding: 20, borderBottom: `8px solid ${SEED.color.gray50}` }}>
            <p style={{ margin: '0 0 12px', fontSize: pc ? 14 : 15, fontWeight: 700 }}>
                可撰寫的評價 <span style={{ color: SEED.color.gray500 }}>{m.reviewable.length}</span>
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {m.reviewable.map((r) => {
                    const write = () => go(`/reviews/write?reservationId=${encodeURIComponent(r.id)}`);
                    const photo = m.photoOf(r.productId);
                    return pc ? (
                        <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, borderRadius: 8, border: `1px solid ${SEED.color.gray200}` }}>
                            <Thumb src={photo} alt={r.productName} w={72} h={72} r={6} />
                            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                                <span><Chip label="旅行完成" tone="done" /></span>
                                <span style={{ fontSize: 16, fontWeight: 700, color: SEED.color.gray900 }}>{r.productName}</span>
                                <span style={{ fontSize: 13, color: SEED.color.gray600 }}>{tripDates(r.start, r.end)}</span>
                            </div>
                            <MyButton onClick={write} style={{ height: 40 }}>撰寫評價</MyButton>
                        </div>
                    ) : (
                        <div key={r.id} style={{ padding: 14, borderRadius: 8, border: `1px solid ${SEED.color.gray200}` }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <Thumb src={photo} alt={r.productName} w={60} h={60} r={6} />
                                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                                    <span style={{ fontSize: 11, color: SEED.color.gray500 }}>旅行完成</span>
                                    <span style={{ fontSize: 15, fontWeight: 700, color: SEED.color.gray900, lineHeight: 1.4 }}>{r.productName}</span>
                                    <span style={{ fontSize: 12, color: SEED.color.gray600 }}>{tripDates(r.start, r.end)}</span>
                                </div>
                            </div>
                            <MyButton full onClick={write} style={{ marginTop: 12 }}>撰寫評價</MyButton>
                        </div>
                    );
                })}
            </div>
        </div>
    );

    const posted = (
        <div style={pc ? { marginTop: 28 } : { padding: '20px 20px 0' }}>
            <p style={{ margin: 0, fontSize: pc ? 14 : 15, fontWeight: 700 }}>
                已發布的評價 <span style={{ color: SEED.color.gray500 }}>{reviews.length}</span>
            </p>
            {reviews.length === 0 ? (
                <MyEmpty
                    pc={pc}
                    d={MI.star}
                    title="您還沒有寫過評價"
                    text={pc ? '分享您的旅途回憶，能為其他旅客帶來很大的幫助。' : <>分享您的旅途回憶，<br />能為其他旅客帶來很大的幫助。</>}
                    action={{ label: '撰寫評價', onClick: () => go('/reviews/write') }}
                />
            ) : (
                <div>{reviews.map((r) => <ReviewRow key={r.id} r={r} m={m} pc={pc} onRemove={() => remove(r)} />)}</div>
            )}
        </div>
    );

    if (pc) {
        return (
            <MyPcFrame m={m} current="reviews">
                <MyCard>
                    <MyCardHead title="我的評價" sub="歡迎分享您參加行程的感想。" />
                    {loading ? <MyLoading /> : (
                        <>
                            {can}
                            {posted}
                        </>
                    )}
                </MyCard>
            </MyPcFrame>
        );
    }
    return (
        <MyMobileFrame m={m} title="我的評價">
            {loading ? <MyLoading /> : (
                <>
                    {can}
                    {posted}
                </>
            )}
        </MyMobileFrame>
    );
}

function Stars({ n }: { n: number }) {
    return (
        <span aria-label={`滿分5分，獲得${n}分`} style={{ display: 'inline-flex', gap: 1 }}>
            {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={MI.star} fill={i <= n ? SEED.color.gray900 : SEED.color.gray200} />
                </svg>
            ))}
        </span>
    );
}

function ReviewRow({ r, m, pc, onRemove }: { r: MyReview; m: MyModel; pc: boolean; onRemove: () => void }) {
    const go = useMyGo();
    const path = `/reviews/${r.id}`;
    const photo = r.images[0] || m.photoOf(r.productId);
    return (
        <article style={{ display: 'flex', gap: pc ? 16 : 12, padding: pc ? '18px 0' : '16px 0', borderBottom: `1px solid ${SEED.color.gray100}` }}>
            <a href={path} onClick={(e) => { e.preventDefault(); go(path); }} aria-hidden="true" tabIndex={-1}>
                <Thumb src={photo} alt={r.productName} w={pc ? 72 : 60} h={pc ? 72 : 60} r={6} />
            </a>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Stars n={r.rating} />
                    {r.createdAt && <span style={{ fontSize: 12, color: SEED.color.gray500 }}>{shortDay(r.createdAt)}發布</span>}
                </span>
                <a href={path} onClick={(e) => { e.preventDefault(); go(path); }} style={{ fontSize: pc ? 15 : 14, fontWeight: 700, color: SEED.color.gray900, textDecoration: 'none', lineHeight: 1.4 }}>{r.productName}</a>
                {r.content && (
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: SEED.color.gray700, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{r.content}</p>
                )}
                <span style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 2, fontSize: 12, color: SEED.color.gray600 }}>
                    {r.helpful > 0 && <span>有幫助 {r.helpful}</span>}
                    <TextButton size="small" variant="secondary-low" onClick={onRemove}>刪除</TextButton>
                </span>
            </div>
        </article>
    );
}
