import React from 'react';
import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { InfoLayoutDesktop } from '../components/info/InfoLayoutDesktop';
import { InfoLayoutMobile } from '../components/info/InfoLayoutMobile';
import { GuideApplyForm } from '../components/info/GuideApplyForm';

export const GuideApply: React.FC = () => {
    const isDesktop = useIsDesktop();
    const seo = (
        <SEO
            title="招募導遊"
            description="這是 Milkyway Mongolia（蒙古旅遊・蒙古行程專業當地旅行社）的導遊登錄申請頁面，可申請登錄成為蒙古旅遊的認證導遊。"
            canonical="/guide-apply"
        />
    );

    if (isDesktop) {
        return (
            <>
                {seo}
                <InfoLayoutDesktop page="guideRecruit">
                    <GuideApplyForm />
                </InfoLayoutDesktop>
            </>
        );
    }

    return (
        <>
            {seo}
            <InfoLayoutMobile page="guideRecruit">
                <GuideApplyForm compact />
            </InfoLayoutMobile>
        </>
    );
};
