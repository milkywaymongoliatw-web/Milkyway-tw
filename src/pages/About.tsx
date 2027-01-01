import React from 'react';
import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { AboutDesktop } from '../components/about-desktop/AboutDesktop';
import { AboutMobile } from '../components/about-mobile/AboutMobile';

// Social share (og:image) picture: the former full-length company introduction image.
// The page itself is now built from src/assets/about/* (see components/about-desktop).
const DETAIL_IMAGE = '/assets/about/detail.jpg';

export const About: React.FC = () => {
    // <Layout> in App.tsx already supplies the PC / mobile shell; only the content differs here.
    const isDesktop = useIsDesktop();
    const structuredData = [
        {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: '公司介紹 | Milkyway Mongolia',
            url: 'https://milkywaymongolia-tw.com/about',
            inLanguage: 'zh-Hant-TW',
            mainEntity: {
                '@type': 'TravelAgency',
                name: 'Milkyway Mongolia',
                alternateName: ['Milkyway Mongolia', 'Milkyway Mongolia'],
                url: 'https://milkywaymongolia-tw.com',
                logo: 'https://milkywaymongolia-tw.com/favicon.png',
                founder: [
                    { '@type': 'Person', name: 'Bilguun', jobTitle: '代表' },
                    { '@type': 'Person', name: 'Gantuu', jobTitle: '副代表' },
                ],
                employee: [
                    { '@type': 'Person', name: 'Bolor', jobTitle: '旅遊設計師' },
                ],
                areaServed: { '@type': 'Country', name: '蒙古' },
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: '巴彥珠爾赫區 13棟 DACO中心 3樓 306室',
                    addressLocality: '烏蘭巴托',
                    addressCountry: 'MN',
                },
            },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: '首頁', item: 'https://milkywaymongolia-tw.com/' },
                { '@type': 'ListItem', position: 2, name: '公司介紹', item: 'https://milkywaymongolia-tw.com/about' },
            ],
        },
    ];

    return (
        <>
            <SEO
                title="公司介紹｜蒙古當地旅行社"
                description="蒙古當地旅行社「Milkyway Mongolia」，是由在韓國取得飯店經營學系學位、定居蒙古的代表與副代表共同創立的家族經營蒙古旅行社。以在地人獨有的視角，搭配貼近旅客感受的行程，用實惠的價格帶給您獨一無二的旅程。"
                canonical="/about"
                image={DETAIL_IMAGE}
                structuredData={structuredData}
            />

            {isDesktop ? <AboutDesktop /> : <AboutMobile />}
        </>
    );
};
