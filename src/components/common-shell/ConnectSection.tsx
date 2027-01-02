import { useNavigate } from 'react-router-dom';
import steppeImg from '../../assets/common/contact-steppe.jpg';
import desertImg from '../../assets/common/contact-desert.jpg';
import partnersImg from '../../assets/common/partners.png';
import { INSTAGRAM_URL, LINE_URL, SI } from './seed';
import { SIcon } from './ShellIcons';
import { SEED } from '../../design-system';

/**
 * Official accounts. An entry without an address is not shown, so fill in `href`
 * (Facebook / YouTube) once the Taiwanese accounts exist.
 */
const SNS_ALL: { label: string; icon: string; href: string }[] = [
    { label: 'LINE官方帳號', icon: SI.line, href: LINE_URL },
    { label: 'Instagram', icon: SI.instagram, href: INSTAGRAM_URL },
    { label: 'Facebook', icon: SI.share, href: '' },
    { label: '部落格', icon: SI.pen, href: '/travel-guide' },
    { label: 'YouTube', icon: SI.youtube, href: '' },
];
export const SNS_LINKS = SNS_ALL.filter((s) => s.href);

const PARTNER_ALT =
    '合作企業・團體：KIAST、Daims Tech、Dream女性山岳會、Air Visa、韓國交通安全公團、高麗大學安岩醫院、鹽倉監理教會、Pets Go、Vision Missionary Kids、濟州特別自治道、韓國國土交通部';

/**
 * Official SNS, the two contact cards and the partner logo strip that sit above the footer.
 * `compact` is the phone layout.
 */
export function ConnectSection({ compact = false }: { compact?: boolean }) {
    const navigate = useNavigate();
    const ext = (href: string) => href.startsWith('http');

    const cards = [
        {
            img: steppeImg,
            alt: '草原風光',
            title: 'CONTACT US',
            body: compact ? '預約・諮詢\n用LINE輕鬆搞定' : '預約與洽詢，透過Milkyway Mongolia的LINE\n輕鬆快速完成',
            cta: 'LINE諮詢',
            icon: SI.line,
            onClick: () => window.open(LINE_URL, '_blank', 'noopener,noreferrer'),
        },
        {
            img: desertImg,
            alt: '迷你戈壁風景',
            title: '客製化旅行',
            body: compact ? '蒙古旅行的大小安排，\n您還在自己來嗎？' : '蒙古旅行的每個環節，\n您還在一一親自安排嗎？',
            cta: compact ? '查看方案' : '最適合您的客製化旅行',
            icon: '',
            onClick: () => navigate('/custom-estimate'),
        },
    ];

    return (
        <section
            lang="zh-Hant-TW"
            aria-label="社群與聯絡我們"
            style={{ width: '100%', boxSizing: 'border-box', background: SEED.color.gray00, color: SEED.color.gray900, fontFamily: SEED.font, padding: compact ? '36px 0 40px' : '64px 0 72px' }}
        >
            <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 20px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: compact ? 28 : 40 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
                    <h2 style={{ margin: 0, fontSize: compact ? 17 : 20, fontWeight: 700, color: SEED.color.gray900, textAlign: 'center' }}>Milkyway Mongolia 官方社群</h2>
                    <nav aria-label="SNS" style={{ display: 'flex', justifyContent: 'center', gap: 4, width: '100%', maxWidth: 480, margin: '0 auto' }}>
                        {SNS_LINKS.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target={ext(s.href) ? '_blank' : undefined}
                                rel={ext(s.href) ? 'noopener noreferrer' : undefined}
                                onClick={ext(s.href) ? undefined : (e) => { e.preventDefault(); navigate(s.href); }}
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: compact ? 6 : 8, flex: '0 1 96px', minWidth: 0, color: SEED.color.gray700, fontSize: compact ? 11 : 12, whiteSpace: 'nowrap', textDecoration: 'none' }}
                            >
                                <span style={{ width: compact ? 40 : 48, height: compact ? 40 : 48, borderRadius: 9999, background: SEED.color.gray100, color: SEED.color.gray900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <SIcon d={s.icon} size={compact ? 18 : 22} />
                                </span>
                                {s.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <div style={{ display: 'flex', flexWrap: compact ? 'nowrap' : 'wrap', gap: compact ? 10 : 16 }}>
                    {cards.map((c) => (
                        <div
                            key={c.title}
                            style={{ position: 'relative', flex: compact ? '1 1 0' : '1 1 320px', minWidth: 0, height: compact ? 176 : undefined, minHeight: compact ? undefined : 210, borderRadius: SEED.radius.medium, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
                        >
                            <img src={c.img} alt={c.alt} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                            <span style={{ position: 'absolute', inset: 0, background: compact ? 'rgba(23,23,26,0.48)' : 'rgba(23,23,26,0.45)' }} />
                            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: compact ? 6 : 10, padding: compact ? '14px 10px' : '32px 24px', color: SEED.color.gray00 }}>
                                <h3 style={{ margin: 0, fontSize: compact ? 15 : 22, fontWeight: 700, letterSpacing: compact ? undefined : '0.02em', color: SEED.color.gray00, whiteSpace: 'nowrap' }}>{c.title}</h3>
                                <p style={{ margin: 0, fontSize: compact ? 11 : 14, lineHeight: compact ? 1.5 : 1.6, color: 'rgba(255,255,255,0.92)', whiteSpace: 'pre-line' }}>{c.body}</p>
                                <button
                                    type="button"
                                    onClick={c.onClick}
                                    style={{
                                        marginTop: compact ? 6 : 8,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: compact ? 5 : 8,
                                        height: compact ? 32 : 44,
                                        padding: compact ? '0 10px' : '0 16px',
                                        border: '1px solid rgba(255,255,255,0.85)',
                                        borderRadius: compact ? 6 : 8,
                                        background: 'transparent',
                                        color: SEED.color.gray00,
                                        fontFamily: 'inherit',
                                        fontSize: compact ? 12 : c.icon ? 16 : 15,
                                        fontWeight: 700,
                                        whiteSpace: 'nowrap',
                                        cursor: 'pointer',
                                    }}
                                >
                                    {c.icon && <SIcon d={c.icon} size={compact ? 14 : 20} width={compact ? 2 : 1.8} />}
                                    {c.cta}
                                    {!c.icon && <SIcon d={SI.arrowRight} size={compact ? 12 : 16} width={2} />}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    {/* The phone heading drops the brand name (already in the SNS heading above) so it stays on one line. */}
                    <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8, paddingBottom: compact ? 10 : 14, borderBottom: `1px solid ${SEED.color.gray200}`, fontSize: compact ? 17 : 22, fontWeight: 700, color: SEED.color.gray900, whiteSpace: compact ? 'nowrap' : undefined }}>
                        {compact ? '曾使用服務的企業・團體' : '曾使用Milkyway Mongolia服務的企業・團體'}
                        <SIcon d={SI.flag} size={compact ? 18 : 22} width={1.8} style={{ color: SEED.color.mint600 }} />
                    </h2>
                    <div className="sh-partner-wrap" role="region" aria-label="合作企業標誌" style={{ overflow: 'hidden' }}>
                        <div className="sh-partner-track" style={{ display: 'flex', width: 'max-content' }}>
                            <img src={partnersImg} alt={PARTNER_ALT} loading="lazy" style={{ height: compact ? 40 : 64, width: 'auto', display: 'block', paddingRight: compact ? 28 : 48 }} />
                            <img src={partnersImg} alt="" aria-hidden="true" loading="lazy" style={{ height: compact ? 40 : 64, width: 'auto', display: 'block', paddingRight: compact ? 28 : 48 }} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
