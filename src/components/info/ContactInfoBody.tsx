import { useNavigate } from 'react-router-dom';
import { BRAND_WITH_ZH, COMPANY_INFO } from '../../constants/company';
import { SEED } from '../../design-system';
import { Ico } from '../mobile/mobileUi';
import { ContactPanel } from '../support-mobile/ContactMobile';

const ARROW = 'M5 12h14M13 6l6 6-6 6';
const SHEET = 'M4 4h16v16H4zM8 9h8M8 13h8M8 17h5';

// Only facts that are registered in constants/company.ts (the same ones the footer shows).
const FACTS: Array<[string, string]> = [
    ['品牌名稱', BRAND_WITH_ZH],
    ['公司名稱', COMPANY_INFO.nameLegal],
    ['地址（蒙古總公司）', COMPANY_INFO.addressJa],
    ['電話', `${COMPANY_INFO.phoneKR} / ${COMPANY_INFO.phoneSecondary}`],
    ['觀光事業登記編號', COMPANY_INFO.tourRegistrationNumber],
];

/** PC お問い合わせ body (Claude Design: Info "isContact"): the live contact panel, the quote card and company facts. */
export function ContactInfoBody() {
    const navigate = useNavigate();
    const toQuote = () => {
        navigate('/custom-estimate');
        window.scrollTo(0, 0);
    };

    return (
        <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ContactPanel />

            <button
                type="button"
                className="sd-reset-btn sd-focus"
                onClick={toQuote}
                style={{
                    display: 'flex', alignItems: 'center', gap: 16, padding: '20px 22px', borderRadius: SEED.radius.medium,
                    background: SEED.color.mint50, border: `1px solid ${SEED.color.mint100}`, textAlign: 'left', color: SEED.color.gray900, cursor: 'pointer',
                }}
            >
                <span style={{ flex: 'none', width: 44, height: 44, borderRadius: SEED.radius.medium, background: SEED.color.gray00, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Ico d={SHEET} size={22} color={SEED.color.mint700} />
                </span>
                <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontSize: 17, fontWeight: 700 }}>報價需求</span>
                    <span style={{ fontSize: 13, lineHeight: 1.7, color: SEED.color.gray700 }}>
                        只要告訴我們人數・期間・預算・想去的地點，我們將在24小時內提供客製化報價。
                    </span>
                </span>
                <span style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, fontWeight: 700, color: SEED.color.mint800 }}>
                    送出需求
                    <Ico d={ARROW} size={16} color={SEED.color.mint800} width={2} />
                </span>
            </button>

            <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', padding: '4px 24px', border: `1px solid ${SEED.color.gray200}`, borderRadius: SEED.radius.medium }}>
                {FACTS.map(([k, v]) => (
                    <div key={k} style={{ display: 'grid', gridTemplateColumns: '170px minmax(0,1fr)', gap: 16, padding: '16px 0', borderBottom: `1px solid ${SEED.color.gray100}`, fontSize: 14, lineHeight: 1.7 }}>
                        <dt style={{ fontWeight: 700, color: SEED.color.gray600 }}>{k}</dt>
                        <dd style={{ margin: 0, color: SEED.color.gray900, overflowWrap: 'anywhere' }}>{v}</dd>
                    </div>
                ))}
                <div style={{ display: 'grid', gridTemplateColumns: '170px minmax(0,1fr)', gap: 16, padding: '16px 0', fontSize: 14, lineHeight: 1.7 }}>
                    <dt style={{ fontWeight: 700, color: SEED.color.gray600 }}>電子郵件</dt>
                    <dd style={{ margin: 0, overflowWrap: 'anywhere' }}>
                        <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: SEED.color.mint700, fontWeight: 700 }}>{COMPANY_INFO.email}</a>
                    </dd>
                </div>
            </dl>
        </div>
    );
}
