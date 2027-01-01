import React, { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { SEO } from '../components/seo/SEO';
import { InfoLayoutDesktop } from '../components/info/InfoLayoutDesktop';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { FaqMobile, FaqPanel, type FaqCategory, type FaqItem } from '../components/support-mobile/FaqMobile';

interface RawFaqCategory { id: string; name: string; is_active?: number | boolean }
interface RawFaq { id: string; question: string; answer: string; category?: string; is_active?: number | boolean; view_count?: number }

export const FAQPage: React.FC = () => {
    const isDesktop = useIsDesktop();
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<FaqCategory[]>([]);
    const [faqs, setFaqs] = useState<FaqItem[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            // Loaded independently: the questions must still show when the category list is unavailable.
            const [catRes, faqRes] = await Promise.allSettled([api.faqCategories.list(), api.faqs.list()]);
            const items: FaqItem[] = faqRes.status === 'fulfilled' && Array.isArray(faqRes.value)
                ? (faqRes.value as RawFaq[]).filter((f) => f.is_active).map((f) => ({ id: f.id, question: f.question, answer: f.answer, category: f.category || '', viewCount: f.view_count || 0 }))
                : [];
            if (faqRes.status === 'rejected') console.error('Error fetching FAQ data:', faqRes.reason);
            const used = new Set(items.map((f) => f.category).filter(Boolean));
            const fromApi: FaqCategory[] = catRes.status === 'fulfilled' && Array.isArray(catRes.value)
                ? (catRes.value as RawFaqCategory[]).filter((c) => c.is_active).map((c) => ({ id: c.id, name: c.name }))
                : [];
            // Without a category list, group by the categories the questions themselves carry.
            const cats = fromApi.length > 0 ? fromApi : [...used].map((name) => ({ id: name, name }));
            setFaqs(items);
            setCategories(cats.length > 1 ? cats : []);
            setLoading(false);
        };
        fetchData();
    }, []);

    // Build FAQPage structured data from loaded FAQs (only when data exists)
    const faqStructuredData = faqs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.slice(0, 20).map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    } : undefined;

    const seo = (
        <SEO
            title="常見問題（FAQ）"
            description="蒙古旅遊常見問題與解答。從預訂方式、行程內容、攜帶物品、簽證到付款・取消等，為您解答蒙古行程的各種疑問。"
            keywords="蒙古旅遊FAQ, 蒙古行程問題, 蒙古旅遊準備, 蒙古簽證, 旅行社常見問題"
            canonical="/faq"
            structuredData={faqStructuredData}
        />
    );

    if (!isDesktop) {
        return (
            <>
                {seo}
                <FaqMobile faqs={faqs} categories={categories} loading={loading} />
            </>
        );
    }

    // PC: the same panel as the body of the Info layout.
    return (
        <InfoLayoutDesktop page="faqList" heading="蒙古旅遊常見問題">
            {seo}
            <div style={{ maxWidth: 760 }}>
                <FaqPanel faqs={faqs} categories={categories} loading={loading} bare />
            </div>
        </InfoLayoutDesktop>
    );
};
