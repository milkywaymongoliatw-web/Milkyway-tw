import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { DesktopLayout } from '../components/layout-desktop/DesktopLayout';
import { MobileShell } from '../components/mobile/MobileShell';
import { MEmpty } from '../components/mobile/mobileUi';
import { BoxButton, SEED } from '../design-system';

const MESSAGE = '找不到您要的頁面，可能已移動或刪除。';

/**
 * Screen for paths the app has no route for (old-site addresses, typos). The page function
 * answers these with HTTP 404 + noindex; this is what people see after the app loads.
 */
export const NotFound: React.FC = () => {
    const isDesktop = useIsDesktop();
    const navigate = useNavigate();
    const seo = <SEO title="找不到頁面" description={MESSAGE} robots="noindex" />;

    if (isDesktop) {
        return (
            <DesktopLayout>
                {seo}
                <section style={{ maxWidth: 1200, margin: '0 auto', padding: '120px 24px 160px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
                    <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: SEED.color.gray900 }}>找不到頁面</h1>
                    <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: SEED.color.gray600 }}>{MESSAGE}</p>
                    <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                        <BoxButton size="large" onClick={() => navigate('/')}>前往首頁</BoxButton>
                        <BoxButton size="large" variant="tertiary" onClick={() => navigate('/products')}>前往行程一覽</BoxButton>
                    </div>
                </section>
            </DesktopLayout>
        );
    }

    return (
        <MobileShell title="找不到頁面">
            {seo}
            <div style={{ padding: '24px 16px 36px' }}>
                <MEmpty text={MESSAGE} action={{ label: '前往首頁', onClick: () => navigate('/') }} />
            </div>
        </MobileShell>
    );
};
