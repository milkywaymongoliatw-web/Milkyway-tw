import React from 'react';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { DesktopLayout } from '../components/layout-desktop/DesktopLayout';
import { TravelMatesDesktop } from '../components/mates-desktop/TravelMatesDesktop';
import { TravelMatesMobile } from '../components/mates-mobile/TravelMatesMobile';
import { SEO } from '../components/seo/SEO';

export const TravelMates: React.FC = () => {
    const isDesktop = useIsDesktop();
    const breadcrumbLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: '首頁', item: 'https://milkywaymongolia-tw.com/' },
            { '@type': 'ListItem', position: 2, name: '徵旅伴', item: 'https://milkywaymongolia-tw.com/travel-mates' },
        ],
    };

    return (
        <>
            <SEO
                title="蒙古旅遊徵旅伴"
                description="在這裡可以徵求、搜尋一起享受蒙古旅遊的旅伴。依旅行日期、地區與旅遊風格，找到合適的夥伴吧。"
                canonical="/travel-mates"
                structuredData={breadcrumbLd}
            />
            {isDesktop ? (
            <DesktopLayout>
                <TravelMatesDesktop />
            </DesktopLayout>
            ) : <TravelMatesMobile />}
        </>
    );
};
