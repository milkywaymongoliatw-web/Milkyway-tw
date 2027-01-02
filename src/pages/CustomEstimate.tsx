import React from 'react';

import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { DesktopLayout } from '../components/layout-desktop/DesktopLayout';
import { QuoteLandingDesktop, QuoteLandingMobile } from '../components/estimate-seed/QuoteLanding';

/** /custom-estimate — introduction of the free custom quote; the form itself is /custom-estimate/request. */
export const CustomEstimate: React.FC = () => {
    const isDesktop = useIsDesktop();
    return (
        <>
            <SEO
                title="蒙古私人包團・包車免費報價｜客製化自由行"
                description="只要告訴我們人數、日期與想去的地方，就能免費為您製作蒙古旅遊客製化報價單。附專車與專屬導遊的包團行程，並以電子郵件・LINE 回覆您。"
                keywords="蒙古旅遊 報價,蒙古 客製化,蒙古 包團行程,蒙古 專屬行程"
            />
            {isDesktop ? (
                <DesktopLayout>
                    <QuoteLandingDesktop />
                </DesktopLayout>
            ) : (
                <QuoteLandingMobile />
            )}
        </>
    );
};
