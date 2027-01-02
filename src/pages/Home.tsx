import React from 'react';
import { useTranslation } from 'react-i18next';
import { SEO } from '../components/seo/SEO';
import { useHomeData } from '../hooks/useHomeData';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { HomeDesktop } from '../components/home-desktop/HomeDesktop';
import { HomeMobile } from '../components/home-mobile/HomeMobile';

export const Home: React.FC = () => {
    const { data, isLoading, error } = useHomeData();
    // The tour list itself failed (not just an empty catalogue): say so instead of 「掲載中のツアーはありません」.
    const loadFailed = !!error && data.products.length === 0;
    const { t } = useTranslation();
    const isDesktop = useIsDesktop();

    const seo = (
        <SEO
            title={t('home.seo_title')}
            description={t('home.seo_description')}
            keywords={t('home.seo_keywords')}
            canonical="/"
            structuredData={[
                {
                    "@context": "https://schema.org",
                    "@type": "TravelAgency",
                    "@id": "https://milkywaymongolia-tw.com/#organization",
                    "name": "Milkyway Mongolia",
                    "alternateName": ["蒙古銀河", "Mongolia Milky Way"],
                    "image": "https://milkywaymongolia-tw.com/og-image.jpg",
                    "url": "https://milkywaymongolia-tw.com",
                    "email": "milkywaymongoliatw@gmail.com",
                    "address": {
                        "@type": "PostalAddress",
                        "addressCountry": "MN",
                        "addressLocality": "Ulaanbaatar"
                    },
                    "description": t('home.seo_description'),
                    "priceRange": "$$",
                    "areaServed": "TW",
                    "sameAs": ["https://www.instagram.com/milkyway.mongolia_tw/"]
                },
                {
                    "@context": "https://schema.org",
                    "@type": "WebSite",
                    "@id": "https://milkywaymongolia-tw.com/#website",
                    "url": "https://milkywaymongolia-tw.com",
                    "name": "Milkyway Mongolia",
                    "alternateName": "蒙古銀河",
                    "publisher": { "@id": "https://milkywaymongolia-tw.com/#organization" },
                    "inLanguage": "zh-Hant-TW",
                    "potentialAction": {
                        "@type": "SearchAction",
                        "target": {
                            "@type": "EntryPoint",
                            "urlTemplate": "https://milkywaymongolia-tw.com/products?q={search_term_string}"
                        },
                        "query-input": "required name=search_term_string"
                    }
                }
            ]}
        />
    );

    // ====== DESKTOP RENDER ======
    if (isDesktop) {
        return (
            <>
                {seo}
                <HomeDesktop data={data} isLoading={isLoading} loadFailed={loadFailed} />
            </>
        );
    }

    // ====== MOBILE RENDER ======
    return (
        <>
            {seo}

            {/* SEO: H1 + Intro (Visually hidden but available for crawlers and screen readers) */}
            <section className="sr-only">
                <h1>專營蒙古行程・蒙古旅行的當地旅行社</h1>
                <p>
                    Milkyway Mongolia提供專屬導遊隨行的安心蒙古行程。騎馬之旅、戈壁沙漠、特勒吉國家公園等多元方案，任您選擇。
                </p>
            </section>

            <HomeMobile data={data} isLoading={isLoading} loadFailed={loadFailed} />
        </>
    );
};
