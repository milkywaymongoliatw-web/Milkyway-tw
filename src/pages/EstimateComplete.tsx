import React from 'react';
import { useLocation } from 'react-router-dom';

import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { DesktopLayout } from '../components/layout-desktop/DesktopLayout';
import { MobileShell } from '../components/mobile/MobileShell';
import { QuoteDoneView } from '../components/estimate-seed/QuoteDone';

/** /estimate-complete — shown after the quote request is sent; the saved request comes as router state. */
export const EstimateComplete: React.FC = () => {
    const isDesktop = useIsDesktop();
    const estimate = (useLocation().state || {}) as { id?: string };
    return (
        <>
            <SEO title="報價申請完成" description="已收到您的報價申請。" robots="noindex, nofollow" />
            {isDesktop ? (
                <DesktopLayout>
                    <QuoteDoneView pc estimate={estimate} />
                </DesktopLayout>
            ) : (
                <MobileShell title="需求已送出">
                    <QuoteDoneView pc={false} estimate={estimate} />
                </MobileShell>
            )}
        </>
    );
};
