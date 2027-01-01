import React from 'react';
import { SEO } from '../components/seo/SEO';
import { SEO_CONSTANTS } from '../constants/seo';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { InfoLayoutDesktop } from '../components/info/InfoLayoutDesktop';
import { InfoLayoutMobile } from '../components/info/InfoLayoutMobile';
import { BookingFlowBody } from '../components/info/BookingFlowBody';
import { BOOKING_FLOW_STEPS } from '../components/info/bookingFlow';

const PAGE_URL = `${SEO_CONSTANTS.SITE_URL}/booking-flow`;

const structuredData = [
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: '首頁', item: `${SEO_CONSTANTS.SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: '預約流程', item: PAGE_URL },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: '蒙古旅遊・蒙古行程預約流程',
        description: '從挑選行程、索取報價、支付訂金、行前通知到出發的完整流程。',
        inLanguage: 'zh-Hant-TW',
        url: PAGE_URL,
        step: BOOKING_FLOW_STEPS.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.title,
            text: s.text,
        })),
    },
];

export const BookingFlow: React.FC = () => {
    const isDesktop = useIsDesktop();
    const seo = (
        <SEO
            title="預約流程"
            description="為您介紹蒙古旅遊・蒙古行程的預約流程。從挑選行程、免費報價，到以 PayPal 帳單支付訂金、行前通知與出發，分5個步驟說明。"
            canonical="/booking-flow"
            structuredData={structuredData}
        />
    );

    if (isDesktop) {
        return (
            <>
                {seo}
                <InfoLayoutDesktop page="bookingFlow">
                    <div style={{ maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <BookingFlowBody />
                    </div>
                </InfoLayoutDesktop>
            </>
        );
    }

    return (
        <>
            {seo}
            <InfoLayoutMobile page="bookingFlow">
                <BookingFlowBody compact />
            </InfoLayoutMobile>
        </>
    );
};
