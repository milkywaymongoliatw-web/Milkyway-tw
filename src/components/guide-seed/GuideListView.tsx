import { useState, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Crumbs, MIcon, MyLoading } from '../mypage-seed/MyParts';
import { guideTabs, matchesQuery, useGuideData, type GuideItem } from './guideData';
import { GLink, GuideSearch, LineTabs, Pic } from './GuideParts';
import { G, GI, GUIDE_CSS, guidePath } from './guideTheme';
import { SEED } from '../../design-system';

const PER_PAGE = 12;
const MAGAZINE_TAB = '__magazine';
type Sort = 'new' | 'old' | 'title';

/** ガイド一覧 (Claude Design: GuideList / GuideListMobile) — guides and magazine posts, searchable. */
export function GuideListView({ pc }: { pc: boolean }) {
    const [params, setParams] = useSearchParams();
    const q = params.get('q') || '';
    const { loading, all, guides, blogs, categories } = useGuideData();
    const [tab, setTab] = useState('all');
    const [sort, setSort] = useState<Sort>('new');
    const [grid, setGrid] = useState(true);
    const [page, setPage] = useState(1);

    const base = guideTabs(guides, categories);
    const pool = all.filter((g) => matchesQuery(g, q));
    const tabs = [
        { key: 'all', label: '全部', count: pool.length },
        ...base.slice(1).map((t) => ({ ...t, count: pool.filter((g) => !g.blog && g.cat === t.key).length })),
        ...(blogs.length ? [{ key: MAGAZINE_TAB, label: '旅遊情報誌', count: pool.filter((g) => g.blog).length }] : []),
    ];
    const list = pool
        .filter((g) => tab === 'all' || (tab === MAGAZINE_TAB ? !!g.blog : !g.blog && g.cat === tab))
        .sort((a, b) => (sort === 'title' ? a.title.localeCompare(b.title, 'zh-TW') : sort === 'old' ? a.time - b.time : b.time - a.time));
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    const cur = Math.min(page, pages);
    const shown = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

    const setQ = (v: string) => {
        const next = new URLSearchParams(params);
        if (v) next.set('q', v); else next.delete('q');
        setParams(next, { replace: true });
        setPage(1);
    };
    const goPage = (p: number) => { setPage(p); document.getElementById('l-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const reset = () => { setQ(''); setTab('all'); };

    const toggle = (on: boolean): CSSProperties => ({
        width: 40, height: 40, padding: 0, border: 'none', borderRadius: 9999, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: on ? SEED.color.gray900 : 'transparent', color: on ? SEED.color.gray00 : SEED.color.gray600,
    });
    const pageBtn = (on: boolean, disabled?: boolean): CSSProperties => ({
        minWidth: 40, height: 40, padding: '0 6px', borderRadius: 9999, border: `1px solid ${on ? SEED.color.gray900 : SEED.color.gray300}`, background: on ? SEED.color.gray900 : SEED.color.gray00,
        color: on ? SEED.color.gray00 : disabled ? SEED.color.gray400 : SEED.color.gray900, fontFamily: 'inherit', fontSize: 14, fontWeight: 700, cursor: disabled ? 'default' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    });
    const meta = (a: GuideItem) => [a.date, a.author].filter(Boolean).join(' · ');

    return (
        <main style={{ background: SEED.color.gray00, paddingBottom: pc ? 104 : 48 }}>
            <style>{GUIDE_CSS}</style>
            <section aria-labelledby="l-title" style={pc ? { maxWidth: 1120, margin: '0 auto', padding: '20px 32px 0', boxSizing: 'border-box' } : { padding: '16px 20px 0' }}>
                {pc && <Crumbs items={[{ label: '首頁', path: '/' }, { label: '旅遊情報', path: '/travel-guide' }, { label: '旅遊情報一覽' }]} />}
                <div style={{ marginTop: pc ? 24 : 0, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: pc ? 24 : 16 }}>
                    <div>
                        <h1 id="l-title" style={{ margin: '0 0 8px', fontSize: pc ? 40 : 26, fontWeight: 700, letterSpacing: pc ? -0.6 : -0.4, color: SEED.color.gray900 }}>旅遊情報一覽</h1>
                        <p style={{ margin: 0, fontSize: pc ? 16 : 14, lineHeight: 1.6, color: SEED.color.gray600 }}>為您整理蒙古旅行前值得了解的資訊。</p>
                    </div>
                    <div style={{ flex: pc ? '0 1 400px' : '1 1 100%' }}>
                        <GuideSearch key={q} pc={pc} initial={q} onSearch={setQ} placeholder="以標題或關鍵字搜尋" />
                    </div>
                </div>
            </section>

            <div style={pc ? { maxWidth: 1120, margin: '32px auto 0', padding: '0 32px', boxSizing: 'border-box' } : { padding: '20px 20px 0' }}>
                <LineTabs items={tabs} value={tab} onChange={(k) => { setTab(k); setPage(1); }} pc={pc} label="旅遊指南分類" />
            </div>

            <section id="l-list" aria-label="旅遊情報一覽" style={pc ? { maxWidth: 1120, margin: '0 auto', padding: '24px 32px 0', boxSizing: 'border-box', scrollMarginTop: 96 } : { padding: '16px 20px 0', scrollMarginTop: 120 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: pc ? 24 : 16 }}>
                    <p style={{ margin: 0, fontSize: pc ? 15 : 14, color: SEED.color.gray600 }}>
                        {q && <span style={{ color: SEED.color.gray900, fontWeight: 700 }}>「{q}」 </span>}
                        <strong style={{ color: SEED.color.gray900 }}>{list.length}</strong>篇文章
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <select aria-label="排序" value={sort} onChange={(e) => { setSort(e.target.value as Sort); setPage(1); }}
                            style={{ height: 40, padding: '0 12px', borderRadius: SEED.radius.medium, border: `1px solid ${SEED.color.gray300}`, background: SEED.color.gray00, fontFamily: 'inherit', fontSize: 14, color: SEED.color.gray900 }}>
                            <option value="new">由新到舊</option>
                            <option value="old">由舊到新</option>
                            <option value="title">依標題排序</option>
                        </select>
                        {pc && (
                            <span style={{ display: 'flex', padding: 2, borderRadius: 9999, border: `1px solid ${SEED.color.gray200}` }}>
                                <button type="button" aria-label="以卡片檢視" aria-pressed={grid} onClick={() => setGrid(true)} style={toggle(grid)}><MIcon d={GI.grid} size={18} width={1.8} /></button>
                                <button type="button" aria-label="以列表檢視" aria-pressed={!grid} onClick={() => setGrid(false)} style={toggle(!grid)}><MIcon d={GI.list} size={18} width={1.8} /></button>
                            </span>
                        )}
                    </div>
                </div>

                {loading ? <MyLoading /> : shown.length === 0 ? (
                    <div style={{ padding: pc ? '56px 20px' : '40px 16px', borderRadius: SEED.radius.medium, background: SEED.color.gray50, textAlign: 'center' }}>
                        <p style={{ margin: '0 0 6px', fontSize: pc ? 16 : 15, fontWeight: 700, color: SEED.color.gray900 }}>{q ? `找不到符合「${q}」的文章` : '此分類的文章準備中'}</p>
                        <p style={{ margin: '0 0 18px', fontSize: 14, color: SEED.color.gray600 }}>請試試其他分類或關鍵字。</p>
                        <button type="button" onClick={reset} style={{ height: 44, padding: '0 18px', borderRadius: 9999, border: `1px solid ${SEED.color.gray300}`, background: SEED.color.gray00, fontFamily: 'inherit', fontSize: 14, fontWeight: 700, color: SEED.color.gray900, cursor: 'pointer' }}>查看全部文章</button>
                    </div>
                ) : pc && grid ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '40px 24px' }}>
                        {shown.map((a) => (
                            <GLink key={a.id} to={guidePath(a)} style={{ display: 'flex', flexDirection: 'column', gap: 10, color: SEED.color.gray900 }}>
                                <span style={{ position: 'relative', display: 'block', aspectRatio: '16 / 10', borderRadius: SEED.radius.medium, overflow: 'hidden', background: SEED.color.gray100, marginBottom: 6 }}>
                                    <Pic src={a.img} alt={a.alt} sizes="360px" />
                                </span>
                                <span style={{ fontSize: 13, fontWeight: 700, color: G.green }}>{a.cat}</span>
                                <span style={{ fontSize: 19, lineHeight: 1.4, fontWeight: 700, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{a.title}</span>
                                {a.sub && <span style={{ fontSize: 14, lineHeight: 1.6, color: SEED.color.gray600, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{a.sub}</span>}
                                <span style={{ fontSize: 13, color: SEED.color.gray500 }}>{meta(a)}</span>
                            </GLink>
                        ))}
                    </div>
                ) : (
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', borderTop: `1px solid ${SEED.color.gray200}` }}>
                        {shown.map((a) => (
                            <li key={a.id} style={{ borderBottom: `1px solid ${SEED.color.gray200}` }}>
                                <GLink to={guidePath(a)} style={{ display: 'flex', alignItems: 'center', gap: pc ? 24 : 14, padding: pc ? '20px 0' : '16px 0', color: SEED.color.gray900 }}>
                                    <span style={{ position: 'relative', flex: 'none', width: pc ? 200 : 104, height: pc ? 132 : 78, borderRadius: SEED.radius.medium, overflow: 'hidden', background: SEED.color.gray100 }}>
                                        <Pic src={a.img} alt={a.alt} sizes={pc ? '400px' : '210px'} />
                                    </span>
                                    <span style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', gap: pc ? 6 : 4 }}>
                                        <span style={{ fontSize: 12, fontWeight: 700, color: G.green }}>{a.cat}</span>
                                        <span style={{ fontSize: pc ? 18 : 15, lineHeight: 1.4, fontWeight: 700, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{a.title}</span>
                                        {pc && a.sub && <span style={{ fontSize: 14, lineHeight: 1.6, color: SEED.color.gray600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.sub}</span>}
                                        <span style={{ fontSize: 12, color: SEED.color.gray500 }}>{meta(a)}</span>
                                    </span>
                                    {pc && <span aria-hidden="true" style={{ flex: 'none', color: SEED.color.gray400 }}><MIcon d={GI.chevron} size={20} width={1.8} /></span>}
                                </GLink>
                            </li>
                        ))}
                    </ul>
                )}

                {pages > 1 && (
                    <nav aria-label="頁" style={{ marginTop: pc ? 48 : 32, display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <button type="button" aria-label="上一頁" disabled={cur <= 1} onClick={() => goPage(cur - 1)} style={pageBtn(false, cur <= 1)}><MIcon d={GI.back} size={16} width={2} /></button>
                        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                            <button key={p} type="button" aria-current={p === cur ? 'page' : undefined} onClick={() => goPage(p)} style={pageBtn(p === cur)}>{p}</button>
                        ))}
                        <button type="button" aria-label="下一頁" disabled={cur >= pages} onClick={() => goPage(cur + 1)} style={pageBtn(false, cur >= pages)}><MIcon d={GI.chevron} size={16} width={2} /></button>
                    </nav>
                )}
            </section>
        </main>
    );
}
