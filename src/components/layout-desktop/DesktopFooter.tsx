import type { CSSProperties } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ConnectSection, SNS_LINKS } from '../common-shell/ConnectSection';
import { FOOTER_THEMES, LINE_URL, PHONE_HQ } from '../common-shell/seed';
import { KoreaFlag, MongoliaFlag, SIcon } from '../common-shell/ShellIcons';
import { SEED } from '../../design-system';

interface FooterLink {
    label: string;
    path?: string;
    href?: string;
}

const COLS: { h: string; items: FooterLink[] }[] = [
    {
        h: '行程・旅遊商品',
        items: [
            { label: '蒙古旅遊情報', path: '/travel-guide' },
            { label: '行程一覽', path: '/products' },
        ],
    },
    { h: '依主題搜尋', items: FOOTER_THEMES },
    {
        h: '預約・使用',
        items: [
            { label: '索取報價', path: '/custom-estimate' },
            { label: '徵旅伴', path: '/travel-mates' },
            { label: '預約流程', path: '/booking-flow' },
            { label: '查詢預約紀錄', path: '/mypage/reservations' },
        ],
    },
    {
        h: '公司資訊',
        items: [
            { label: '公司簡介', path: '/about' },
            { label: '旅客評價', path: '/reviews' },
            { label: '常見問題', path: '/faq' },
            { label: '透過LINE聯絡', href: LINE_URL },
        ],
    },
];

const SEP = <span aria-hidden="true" style={{ color: SEED.color.gray300, margin: '0 6px' }}>|</span>;

/** PC site footer (Claude Design 「홈·공통」). The home page also gets the SNS / contact band above it. */
export function DesktopFooter() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    // The SNS / contact band: home and the tour detail (Claude Design 「홈·공통」).
    const isHome = pathname === '/' || /^\/products\/[^/]+\/?$/.test(pathname);

    const link = (l: FooterLink, style: CSSProperties) =>
        l.href ? (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="sh-link" style={style}>{l.label}</a>
        ) : (
            <a key={l.label} href={l.path} onClick={(e) => { e.preventDefault(); if (l.path) { navigate(l.path); window.scrollTo(0, 0); } }} className="sh-link" style={style}>{l.label}</a>
        );

    return (
        <>
            {isHome && <ConnectSection />}
            <footer lang="zh-Hant-TW" style={{ width: '100%', boxSizing: 'border-box', background: SEED.color.gray00, color: SEED.color.gray900, fontFamily: SEED.font, borderTop: isHome ? 'none' : `1px solid ${SEED.color.gray200}` }}>
                <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 32px', boxSizing: 'border-box' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 32, padding: '48px 0 36px' }}>
                        <div style={{ flex: '1 1 300px', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 14 }}>
                            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: SEED.color.gray900 }}>客服說明</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 15, lineHeight: 1.6, color: SEED.color.gray900 }}>
                                <p style={{ margin: 0 }}>
                                    LINE諮詢{' '}
                                    <a href={LINE_URL} target="_blank" rel="noopener noreferrer" style={{ color: SEED.color.gray900, fontWeight: 700, textDecoration: 'none' }}>官方帳號</a>
                                </p>
                                <p style={{ margin: 0 }}>急需諮詢請洽LINE官方帳號</p>
                                <p style={{ margin: 0 }}>蒙古總公司 {PHONE_HQ}</p>
                            </div>
                            <a
                                href="/contact"
                                onClick={(e) => { e.preventDefault(); navigate('/contact'); }}
                                style={{ alignSelf: 'flex-start', marginTop: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 140, height: 44, padding: '0 20px', border: `1px solid ${SEED.color.gray300}`, borderRadius: SEED.radius.medium, color: SEED.color.gray900, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}
                            >
                                客服中心
                            </a>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px clamp(18px, calc(4vw - 23px), 40px)' }}>
                            {COLS.map((c) => (
                                <div key={c.h} style={{ flex: '0 0 136px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                                    <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: SEED.color.gray700 }}>{c.h}</h3>
                                    {c.items.map((l) => link(l, { color: SEED.color.gray700, fontSize: 14, textDecoration: 'none' }))}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '18px 0', borderTop: `1px solid ${SEED.color.gray200}` }}>
                        <nav aria-label="條款" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 28px', fontSize: 14 }}>
                            {link({ label: '使用條款', path: '/terms-of-service' }, { color: SEED.color.gray700, textDecoration: 'none' })}
                            {link({ label: '隱私權政策', path: '/privacy-policy' }, { color: SEED.color.gray900, fontWeight: 700, textDecoration: 'none' })}
                            {link({ label: '取消・退款政策', path: '/terms-of-service' }, { color: SEED.color.gray700, textDecoration: 'none' })}
                        </nav>
                        <nav aria-label="SNS" style={{ display: 'flex', gap: 4 }}>
                            {SNS_LINKS.map((s) => {
                                const ext = s.href.startsWith('http');
                                return (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        aria-label={s.label}
                                        target={ext ? '_blank' : undefined}
                                        rel={ext ? 'noopener noreferrer' : undefined}
                                        onClick={ext ? undefined : (e) => { e.preventDefault(); navigate(s.href); }}
                                        className="sh-link"
                                        style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', color: SEED.color.gray500 }}
                                    >
                                        <SIcon d={s.icon} size={22} />
                                    </a>
                                );
                            })}
                        </nav>
                    </div>

                    <div style={{ padding: '6px 0 48px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 12, lineHeight: 1.8, color: SEED.color.gray600 }}>
                            <div>
                                <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: SEED.color.gray700 }}>
                                    <MongoliaFlag height={9} />蒙古總公司
                                </p>
                                <p style={{ margin: 0 }}>
                                    品牌名稱 Milkyway Mongolia 蒙古銀河{SEP}公司名稱 Mongolia Milky Way（SUUN ZAM）{SEP}代表人 Davaasuren Bilguun{SEP}營業登記編號 9011640064{SEP}觀光業登記編號 6124313
                                </p>
                                <p style={{ margin: 0 }}>
                                    地址 烏蘭巴托市巴彥郭勒區第13分區 DACO中心3樓306號{SEP}電話 +976 9594 5838 · +976 8010 7766
                                </p>
                            </div>
                            <div>
                                <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: SEED.color.gray700 }}>
                                    <KoreaFlag height={9} />韓國代理商
                                </p>
                                <p style={{ margin: 0 }}>
                                    公司名稱 Hello Bolor{SEP}代表人 Davaasuren Bolor{SEP}營業登記編號 730-54-00614{SEP}通訊販賣業申報編號 第2022-首爾中浪-1776號
                                </p>
                                <p style={{ margin: 0 }}>
                                    電子郵件 milkywaymongoliatw@gmail.com{SEP}聯絡我們{' '}
                                    <a href={LINE_URL} target="_blank" rel="noopener noreferrer" style={{ color: SEED.color.gray700, fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}>LINE官方帳號</a>
                                </p>
                            </div>
                            <p style={{ margin: 0, color: SEED.color.gray500 }}>© 2026 Mongolia Milky Way. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
