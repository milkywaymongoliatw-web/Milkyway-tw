import { useRef, type CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileShell } from '../mobile/MobileShell';
import { MPhoto } from '../mobile/mobileUi';
import { Crumbs, MIcon } from '../mypage-seed/MyParts';
import { REVIEW_COMPANIONS, REVIEW_HIGHLIGHTS, REVIEW_TITLE_MAX } from '../../constants/reviewTags';
import { FormSection } from './ReviewParts';
import { FALLBACK_PHOTOS, HIGHLIGHT_ICON, RI, RV, STAR_PATH, useOpen } from './reviewSeed';
import { PHOTO_MAX, RATE_LABELS, REVIEW_MAX, REVIEW_MIN, tripRange, useReviewWrite, type ReviewWriteModel } from './useReviewWrite';
import { SEED } from '../../design-system';

/** 口コミを書く (Claude Design: ReviewWrite / ReviewWriteMobile). */
export function ReviewWriteView({ pc }: { pc: boolean }) {
    const navigate = useNavigate();
    const w = useReviewWrite();
    const back = () => (window.history.length > 1 ? navigate(-1) : navigate('/reviews'));

    if (pc) {
        return (
            <main lang="zh-Hant-TW" style={{ background: SEED.color.gray00, fontFamily: SEED.font, color: SEED.color.gray900 }}>
                <div style={{ maxWidth: 1120, margin: '0 auto', padding: '20px 32px 104px', boxSizing: 'border-box' }}>
                    <Crumbs items={[{ label: '首頁', path: '/' }, { label: '旅客評價', path: '/reviews' }, { label: '撰寫評價' }]} />
                    {w.done ? <Done w={w} pc /> : (
                        <>
                            <h1 style={{ margin: '24px 0 6px', fontSize: 34, fontWeight: 700, letterSpacing: -0.5, color: SEED.color.gray900 }}>撰寫評價</h1>
                            <p style={{ margin: '0 0 36px', fontSize: 15, color: SEED.color.gray600 }}>歡迎分享您在蒙古的旅途故事，這會為即將出發的旅客帶來很大的幫助。</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 56px', alignItems: 'flex-start' }}>
                                <form onSubmit={(e) => e.preventDefault()} style={{ flex: '1 1 560px', minWidth: 0, maxWidth: 720 }}>
                                    <Fields w={w} pc />
                                </form>
                                <aside style={{ flex: '0 1 320px', minWidth: 280, position: 'sticky', top: 96, padding: 24, borderRadius: SEED.radius.medium, border: `1px solid ${SEED.color.gray200}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18 }}>
                                    <Subject w={w} />
                                    <div style={{ height: 1, background: SEED.color.gray100 }} />
                                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: SEED.color.gray900 }}>發布檢查清單</p>
                                    <Checklist w={w} />
                                    <SubmitButton w={w} />
                                    {w.error && <p role="alert" style={errText}>{w.error}</p>}
                                    <p style={{ margin: '-6px 0 0', fontSize: 12, lineHeight: 1.6, color: SEED.color.gray500 }}>已發布的評價，可在會員中心 › 我的評價中查看與刪除。</p>
                                </aside>
                            </div>
                        </>
                    )}
                </div>
            </main>
        );
    }

    return (
        <MobileShell
            title="撰寫評價"
            onBack={back}
            footer={false}
            bottomBar={w.done ? undefined : (
                <div style={{ position: 'sticky', bottom: 0, zIndex: 30, background: SEED.color.gray00, borderTop: `1px solid ${SEED.color.gray200}`, padding: '10px 16px calc(10px + env(safe-area-inset-bottom))' }}>
                    {w.error && <p role="alert" style={{ ...errText, margin: '0 0 8px' }}>{w.error}</p>}
                    <SubmitButton w={w} />
                </div>
            )}
        >
            <div lang="zh-Hant-TW" style={{ background: SEED.color.gray00, fontFamily: SEED.font, color: SEED.color.gray900 }}>
                {w.done ? <Done w={w} pc={false} /> : (
                    <div style={{ padding: '20px 20px 32px' }}>
                        <p style={{ margin: '0 0 28px', fontSize: 14, lineHeight: 1.7, color: SEED.color.gray600 }}>歡迎分享您在蒙古的旅途故事，這會為即將出發的旅客帶來很大的幫助。</p>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <Fields w={w} pc={false} />
                        </form>
                        <div style={{ marginTop: 32, padding: 18, borderRadius: SEED.radius.medium, background: SEED.color.gray50, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: SEED.color.gray900 }}>發布檢查清單</p>
                            <Checklist w={w} />
                            <p style={{ margin: '4px 0 0', fontSize: 12, lineHeight: 1.6, color: SEED.color.gray500 }}>已發布的評價，可在會員中心 › 我的評價中查看與刪除。</p>
                        </div>
                    </div>
                )}
            </div>
        </MobileShell>
    );
}

function Fields({ w, pc }: { w: ReviewWriteModel; pc: boolean }) {
    const fileRef = useRef<HTMLInputElement>(null);
    const nBook = w.bookings?.length ?? 0;
    const full = w.images.length + w.uploading >= PHOTO_MAX;
    const longEnough = w.bodyLen >= REVIEW_MIN;

    return (
        <>
            <FormSection first pc={pc} title="參加的行程">
                <div role="tablist" aria-label="行程選擇方式" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', padding: 4, borderRadius: SEED.radius.medium, background: SEED.color.gray100, marginBottom: 12 }}>
                    {([['reservation', `從預約中選擇（${nBook}筆）`], ['pick', '直接選擇行程']] as const).map(([k, label]) => {
                        const on = w.src === k;
                        return (
                            <button key={k} type="button" role="tab" aria-selected={on} onClick={() => w.setSrc(k)} style={{ height: 40, border: 0, borderRadius: 9, background: on ? SEED.color.gray00 : 'transparent', color: on ? SEED.color.gray900 : SEED.color.gray600, fontFamily: 'inherit', fontSize: pc ? 14 : 13, fontWeight: 700, boxShadow: on ? '0 1px 4px rgba(0,0,0,0.1)' : 'none', cursor: 'pointer' }}>
                                {label}
                            </button>
                        );
                    })}
                </div>
                {w.src === 'reservation' ? (
                    w.bookings === null ? (
                        <p style={{ margin: 0, padding: '18px 0', fontSize: 14, color: SEED.color.gray500 }}>正在確認您的預約…</p>
                    ) : nBook === 0 ? (
                        <div style={{ padding: '18px 18px', borderRadius: SEED.radius.medium, background: SEED.color.gray50, fontSize: 14, lineHeight: 1.7, color: SEED.color.gray600 }}>
                            目前還沒有已完成旅程的預約。<br />您可以從「直接選擇行程」發布評價。
                        </div>
                    ) : (
                        <div role="radiogroup" aria-label="預訂" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {w.bookings.map((b) => {
                                const on = b.id === w.reservationId;
                                const img = w.tours.find((t) => t.id === b.productId)?.image;
                                return (
                                    <button key={b.id} type="button" role="radio" aria-checked={on} onClick={() => w.setReservationId(b.id)} style={{ width: '100%', padding: 14, borderRadius: SEED.radius.medium, border: on ? `1.5px solid ${SEED.color.mint500}` : `1px solid ${SEED.color.gray200}`, background: on ? RV.pale : SEED.color.gray00, fontFamily: 'inherit', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', boxSizing: 'border-box' }}>
                                        <span style={{ position: 'relative', flex: 'none', width: pc ? 64 : 56, height: pc ? 64 : 56, borderRadius: SEED.radius.medium, overflow: 'hidden', background: SEED.color.gray100 }}>
                                            <MPhoto src={img || FALLBACK_PHOTOS[0]} alt="" sizes="128px" />
                                        </span>
                                        <span style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                                            <span style={{ fontSize: 12, fontWeight: 700, color: RV.green }}>預訂</span>
                                            <strong style={{ fontSize: pc ? 16 : 15, color: SEED.color.gray900, lineHeight: 1.4 }}>{b.productName}</strong>
                                            <span style={{ fontSize: 13, color: SEED.color.gray600, fontVariantNumeric: 'tabular-nums' }}>{tripRange(b.startDate, b.endDate)}</span>
                                        </span>
                                        <span aria-hidden="true" style={{ flex: 'none', width: 24, height: 24, borderRadius: 9999, background: on ? SEED.color.primary : SEED.color.gray00, border: on ? 0 : `1.5px solid ${SEED.color.gray300}`, boxSizing: 'border-box', color: SEED.color.onPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            {on && <MIcon d={RI.check} size={14} width={2.6} />}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    )
                ) : (
                    <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <span style={{ fontSize: 13, color: SEED.color.gray600 }}>請選擇參加的行程</span>
                        <span style={{ position: 'relative', display: 'block' }}>
                            <select value={w.productId} onChange={(e) => w.setProductId(e.target.value)} style={{ width: '100%', height: 48, padding: '0 40px 0 12px', borderRadius: SEED.radius.medium, border: `1px solid ${SEED.color.gray300}`, background: SEED.color.gray00, fontFamily: 'inherit', fontSize: 15, color: w.productId ? SEED.color.gray900 : SEED.color.gray500, WebkitAppearance: 'none', appearance: 'none', boxSizing: 'border-box' }}>
                                <option value="">選擇行程</option>
                                {w.tours.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                            </select>
                            <MIcon d="M6 9l6 6 6-6" size={16} width={2} style={{ position: 'absolute', right: 14, top: 16, pointerEvents: 'none' }} />
                        </span>
                    </label>
                )}
            </FormSection>

            <FormSection pc={pc} title="這次的旅程您覺得如何？" note="請點選星星評分。">
                <div style={{ padding: '24px 16px', borderRadius: SEED.radius.medium, background: SEED.color.gray50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                    <div role="radiogroup" aria-label="評分" style={{ display: 'flex', gap: pc ? 6 : 2 }}>
                        {[1, 2, 3, 4, 5].map((n) => (
                            <button key={n} type="button" role="radio" aria-checked={n === w.rating} aria-label={`${n}顆星`} onClick={() => w.setRating(n)} style={{ width: 48, height: 48, padding: 0, border: 0, background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width={pc ? 44 : 40} height={pc ? 44 : 40} viewBox="0 0 24 24" aria-hidden="true">
                                    <path d={STAR_PATH} fill={n <= w.rating ? SEED.color.mint500 : SEED.color.gray00} stroke={n <= w.rating ? SEED.color.mint500 : SEED.color.gray300} strokeWidth="1" />
                                </svg>
                            </button>
                        ))}
                    </div>
                    <strong style={{ fontSize: 16, color: w.rating ? RV.deep : SEED.color.gray500 }}>{RATE_LABELS[w.rating]}</strong>
                </div>
            </FormSection>

            <FormSection pc={pc} title="您和誰一起旅行？" note="請選擇一項，不選也沒關係。">
                <div role="group" aria-label="同行者" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {REVIEW_COMPANIONS.map((c) => {
                        const on = w.companion === c;
                        return (
                            <button key={c} type="button" aria-pressed={on} onClick={() => w.setCompanion(on ? '' : c)} style={{ height: 40, padding: '0 14px', borderRadius: 9999, border: `1px solid ${on ? SEED.color.mint500 : SEED.color.gray300}`, background: on ? RV.mint : SEED.color.gray00, color: on ? RV.deep : SEED.color.gray800, fontFamily: 'inherit', fontSize: 14, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                                {on && <MIcon d={RI.check} size={14} width={2.6} />}
                                {c}
                            </button>
                        );
                    })}
                </div>
            </FormSection>

            <FormSection pc={pc} title="您喜歡哪些地方？" note="可複選，不選也沒關係。">
                <div role="group" aria-label="喜歡的地方" style={{ display: 'grid', gridTemplateColumns: `repeat(${pc ? 6 : 3}, 1fr)`, gap: pc ? 10 : 8 }}>
                    {REVIEW_HIGHLIGHTS.map((h) => {
                        const on = w.highlights.includes(h.key);
                        return (
                            <button key={h.key} type="button" aria-pressed={on} aria-label={h.label} onClick={() => w.toggleHighlight(h.key)} style={{ position: 'relative', minHeight: pc ? 112 : 100, padding: '16px 6px 14px', borderRadius: SEED.radius.medium, border: `1.5px solid ${on ? SEED.color.mint500 : SEED.color.gray200}`, background: on ? RV.pale : SEED.color.gray00, color: on ? RV.deep : SEED.color.gray800, fontFamily: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer', boxSizing: 'border-box' }}>
                                <MIcon d={HIGHLIGHT_ICON[h.key]} size={28} width={1.6} color={on ? RV.green : SEED.color.gray500} />
                                <span style={{ fontSize: 13, lineHeight: 1.35, fontWeight: 700, textAlign: 'center', wordBreak: 'keep-all', whiteSpace: 'pre-line' }}>{h.short}</span>
                                {on && (
                                    <span aria-hidden="true" style={{ position: 'absolute', top: 8, right: 8, width: 18, height: 18, borderRadius: 9999, background: SEED.color.primary, color: SEED.color.onPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <MIcon d={RI.check} size={11} width={3} />
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </FormSection>

            <FormSection pc={pc} title="照片" side={<span style={{ fontSize: 13, color: SEED.color.gray500, fontVariantNumeric: 'tabular-nums' }}><strong style={{ color: RV.green }}>{w.images.length}</strong>/{PHOTO_MAX}</span>}>
                <input ref={fileRef} type="file" accept="image/*" multiple onChange={w.addPhotos} style={{ display: 'none' }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {!full && (
                        <button type="button" onClick={() => fileRef.current?.click()} style={{ ...tile, border: `1.5px dashed ${SEED.color.gray300}`, background: SEED.color.gray00, color: SEED.color.gray600, fontFamily: 'inherit', fontSize: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer' }}>
                            <MIcon d={RI.camera} size={24} />
                            新增照片
                        </button>
                    )}
                    {w.images.map((src, i) => (
                        <span key={src + i} style={{ ...tile, position: 'relative', overflow: 'hidden', background: SEED.color.gray100 }}>
                            <MPhoto src={src} alt={`要上傳的照片${i + 1}`} sizes="192px" />
                            <button type="button" aria-label="刪除照片" onClick={() => w.removeImage(i)} style={{ position: 'absolute', top: 4, right: 4, width: 28, height: 28, padding: 0, border: 0, borderRadius: 9999, background: 'rgba(15,17,20,0.7)', color: SEED.color.gray00, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                <MIcon d={RI.close} size={14} width={2.2} />
                            </button>
                        </span>
                    ))}
                    {Array.from({ length: w.uploading }, (_, i) => (
                        <span key={`up-${i}`} role="status" aria-label="上傳中" style={{ ...tile, background: SEED.color.gray100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: SEED.color.gray500 }}>
                            上傳中…
                        </span>
                    ))}
                </div>
                <p style={{ margin: '10px 0 0', fontSize: 12, color: SEED.color.gray500 }}>最多可上傳{PHOTO_MAX}張照片。</p>
            </FormSection>

            <FormSection pc={pc} title="詳細評價">
                <input
                    type="text"
                    value={w.title}
                    onChange={(e) => w.setTitle(e.target.value)}
                    aria-label="評價標題"
                    placeholder="標題（選填）"
                    maxLength={REVIEW_TITLE_MAX}
                    style={{ width: '100%', height: 50, padding: '0 16px', borderRadius: SEED.radius.medium, border: `1px solid ${SEED.color.gray300}`, fontFamily: 'inherit', fontSize: 15, color: SEED.color.gray900, outline: 'none', marginBottom: 10, boxSizing: 'border-box' }}
                />
                <textarea
                    rows={8}
                    value={w.body}
                    onChange={(e) => w.setBody(e.target.value)}
                    aria-label="詳細評價"
                    maxLength={REVIEW_MAX}
                    placeholder="歡迎分享您在蒙古的珍貴回憶。天氣、導遊、住宿、餐點等，什麼都可以寫。"
                    style={{ width: '100%', padding: '14px 16px', borderRadius: SEED.radius.medium, border: `1px solid ${SEED.color.gray300}`, fontFamily: 'inherit', fontSize: 15, lineHeight: 1.7, color: SEED.color.gray900, resize: 'vertical', outline: 'none', boxSizing: 'border-box', display: 'block' }}
                />
                <p style={{ margin: '8px 0 0', display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 12 }}>
                    <span style={{ color: longEnough ? RV.green : SEED.color.gray500 }}>
                        {longEnough ? '謝謝您！內容已經很充實了。' : `請至少填寫${REVIEW_MIN}個字（${w.bodyLen}/${REVIEW_MIN}）`}
                    </span>
                    <span style={{ flex: 'none', color: SEED.color.gray500, fontVariantNumeric: 'tabular-nums' }}>{w.body.length} / {REVIEW_MAX}</span>
                </p>
            </FormSection>
        </>
    );
}

function Subject({ w }: { w: ReviewWriteModel }) {
    const s = w.subject;
    return (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ position: 'relative', flex: 'none', width: 52, height: 52, borderRadius: SEED.radius.medium, overflow: 'hidden', background: SEED.color.gray100 }}>
                {s && <MPhoto src={s.image || FALLBACK_PHOTOS[0]} alt="" sizes="104px" />}
            </span>
            <span style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <strong style={{ fontSize: 15, lineHeight: 1.4, color: s ? SEED.color.gray900 : SEED.color.gray500 }}>{s ? s.name : '請選擇行程'}</strong>
                {s?.dates && <span style={{ fontSize: 12, color: SEED.color.gray600, fontVariantNumeric: 'tabular-nums' }}>{s.dates}</span>}
            </span>
        </div>
    );
}

function Checklist({ w }: { w: ReviewWriteModel }) {
    return (
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {w.checks.map((k) => (
                <li key={k.label} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: k.ok ? SEED.color.gray900 : SEED.color.gray500 }}>
                    <span aria-hidden="true" style={{ flex: 'none', width: 22, height: 22, borderRadius: 9999, background: k.ok ? SEED.color.primary : SEED.color.gray300, color: k.ok ? SEED.color.onPrimary : SEED.color.gray00, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <MIcon d={RI.check} size={13} width={2.8} />
                    </span>
                    {k.label}
                    <span style={srOnly}>{k.ok ? '（完成）' : '（未完成）'}</span>
                </li>
            ))}
        </ul>
    );
}

function SubmitButton({ w }: { w: ReviewWriteModel }) {
    return (
        <button
            type="button"
            onClick={w.submit}
            aria-disabled={!w.ready}
            style={{ width: '100%', height: 54, border: 0, borderRadius: SEED.radius.medium, background: w.ready ? SEED.color.primary : SEED.color.gray200, color: w.ready ? SEED.color.onPrimary : SEED.color.gray500, fontFamily: 'inherit', fontSize: 16, fontWeight: 700, cursor: w.ready ? 'pointer' : 'default' }}
        >
            {w.submitting ? '發布中…' : w.uploading ? '照片上傳中…' : '發布'}
        </button>
    );
}

function Done({ w, pc }: { w: ReviewWriteModel; pc: boolean }) {
    const open = useOpen();
    const path = w.doneId ? `/reviews/${w.doneId}` : '/reviews';
    return (
        <div role="status" style={{ maxWidth: 520, margin: '0 auto', padding: pc ? '96px 0 40px' : '72px 24px 64px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: 9999, background: RV.mint, color: RV.green, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MIcon d={RI.check} size={32} width={2.4} />
            </span>
            <h1 style={{ margin: '22px 0 0', fontSize: pc ? 28 : 22, fontWeight: 700, color: SEED.color.gray900 }}>評價已發布</h1>
            <p style={{ margin: '10px 0 0', fontSize: 15, lineHeight: 1.7, color: SEED.color.gray600 }}>謝謝您分享這麼棒的故事！<br />這會為即將出發的旅客帶來很大的幫助。</p>
            <div style={{ marginTop: 28, width: '100%', maxWidth: 340, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <a href={path} onClick={open(path)} style={{ ...cta, background: SEED.color.primary, color: SEED.color.onPrimary }}>{w.doneId ? '查看已發布的評價' : '查看評價列表'}</a>
                <a href="/mypage/reviews" onClick={open('/mypage/reviews')} style={{ ...cta, background: SEED.color.gray00, color: SEED.color.gray900, border: `1px solid ${SEED.color.gray300}` }}>我的評價</a>
            </div>
        </div>
    );
}

const tile: CSSProperties = { width: 96, height: 96, borderRadius: SEED.radius.medium, boxSizing: 'border-box', flex: 'none' };
const cta: CSSProperties = { height: 52, borderRadius: SEED.radius.medium, boxSizing: 'border-box', fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' };
const errText: CSSProperties = { margin: 0, fontSize: 13, lineHeight: 1.6, color: SEED.color.danger };
const srOnly: CSSProperties = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' };
