import React from 'react';
import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { InfoLayoutDesktop } from '../components/info/InfoLayoutDesktop';
import { ContactInfoBody } from '../components/info/ContactInfoBody';
import { ContactMobile } from '../components/support-mobile/ContactMobile';

export const Contact: React.FC = () => {
    const isDesktop = useIsDesktop();
    const seo = (
        <SEO
            title="聯絡我們"
            description="聯絡 Milkyway Mongolia（蒙古旅遊・蒙古行程專業當地旅行社）。預約、付款與行程內容相關問題，由專人透過 LINE、線上聊天與電子郵件為您解答。"
            canonical="/contact"
        />
    );

    // PC: the live contact panel as the body of the Info layout.
    if (isDesktop) {
        return (
            <InfoLayoutDesktop page="contactUs">
                {seo}
                <ContactInfoBody />
            </InfoLayoutDesktop>
        );
    }

    return (
        <>
            {seo}
            <ContactMobile />
        </>
    );
};
