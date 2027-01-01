import React from 'react';

import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { DesktopLayout } from '../components/layout-desktop/DesktopLayout';
import { QuoteFormDesktop, QuoteFormMobile } from '../components/estimate-seed/QuoteForm';

/** /custom-estimate/request — the quote request form (?area=central,gobi preselects areas). */
export const CustomEstimateRequest: React.FC = () => {
    const isDesktop = useIsDesktop();
    return (
        <>
            <SEO
                title="報價申請表單｜蒙古旅遊客製化"
                description="蒙古旅遊客製化報價申請表單，3分鐘即可填寫完成。"
                canonical="/custom-estimate"
            />
            {isDesktop ? (
                <DesktopLayout>
                    <QuoteFormDesktop />
                </DesktopLayout>
            ) : (
                <QuoteFormMobile />
            )}
        </>
    );
};
