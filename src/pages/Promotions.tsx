import React from 'react';
import { SEO } from '../components/seo/SEO';
import { SEO_CONSTANTS } from '../constants/seo';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { DesktopLayout } from '../components/layout-desktop/DesktopLayout';
import { MobileShell } from '../components/mobile/MobileShell';
import { PromotionsDesktop } from '../components/promotions/PromotionsDesktop';
import { PromotionsMobile } from '../components/promotions/PromotionsMobile';

const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首頁', item: `${SEO_CONSTANTS.SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: '旅遊主題企劃', item: `${SEO_CONSTANTS.SITE_URL}/promotions` },
    ],
};

export const Promotions: React.FC = () => {
    const isDesktop = useIsDesktop();

    const seo = (
        <SEO
            title="旅遊主題企劃｜蒙古旅遊精選專題・優惠活動"
            description="蒙古旅遊專題與優惠活動一次看。戈壁沙漠・騎馬・中央蒙古等，依主題挑選您喜歡的蒙古行程專題。"
            canonical="/promotions"
            structuredData={breadcrumbLd}
        />
    );

    if (isDesktop) {
        return (
            <>
                {seo}
                <DesktopLayout>
                    <PromotionsDesktop />
                </DesktopLayout>
            </>
        );
    }

    return (
        <>
            {seo}
            <MobileShell title="旅遊主題企劃">
                <PromotionsMobile />
            </MobileShell>
        </>
    );
};
