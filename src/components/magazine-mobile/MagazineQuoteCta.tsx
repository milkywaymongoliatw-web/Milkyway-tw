import { useNavigate } from 'react-router-dom';
import { BoxButtonLink, SEED } from '../../design-system';

/** "CUSTOM TOUR" card that closes the mobile magazine list and article screens. */
export function MagazineQuoteCta() {
    const navigate = useNavigate();
    return (
        <section style={{ margin: '8px 16px 0', borderRadius: 8, padding: '24px 20px', background: SEED.color.mint50, display: 'flex', flexDirection: 'column', gap: 10, color: SEED.color.gray900 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', color: SEED.color.mint700 }}>CUSTOM TOUR</span>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700, lineHeight: 1.45 }}>1分鐘送出需求，打造您的專屬行程</h2>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: SEED.color.gray600 }}>專人將於24小時內回覆，報價完全免費。</p>
            <BoxButtonLink
                href="/custom-estimate"
                onClick={(e) => { e.preventDefault(); navigate('/custom-estimate'); window.scrollTo(0, 0); }}
                size="large"
                fullWidth
                style={{ marginTop: 6 }}
            >
                報價
            </BoxButtonLink>
        </section>
    );
}
