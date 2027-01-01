import React, { type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { DesktopLayout } from '../components/layout-desktop/DesktopLayout';
import { MobileShell } from '../components/mobile/MobileShell';
import { useGuideData, type GuideItem } from '../components/guide-seed/guideData';
import { GUIDE_ROUTES, guidePath } from '../components/guide-seed/guideTheme';
import { GuideHome } from '../components/guide-seed/GuideHome';
import { GuideListView } from '../components/guide-seed/GuideListView';
import { BlogListView } from '../components/guide-seed/BlogListView';

const SITE = 'https://milkywaymongolia-tw.com';

/** CollectionPage + BreadcrumbList (+ ItemList when articles are given) for a guide index page. */
function collectionLd(path: string, name: string, description: string, crumbs: Array<{ name: string; path: string }>, items?: GuideItem[]) {
    const ld: object[] = [
        {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${name} | Milkyway Mongolia`,
            description,
            url: `${SITE}${path}`,
            inLanguage: 'zh-Hant-TW',
            isPartOf: { '@type': 'WebSite', name: 'Milkyway Mongolia', url: SITE },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [{ name: '首頁', path: '/' }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE}${c.path}` })),
        },
    ];
    if (items?.length) {
        ld.push({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name,
            itemListElement: items.slice(0, 30).map((m, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${guidePath(m)}`, name: m.title })),
        });
    }
    return ld;
}

/** Desktop frame or mobile shell around a guide screen. */
function GuideFrame({ title, back, children }: { title: string; back?: string; children: (pc: boolean) => ReactNode }) {
    const pc = useIsDesktop();
    const navigate = useNavigate();
    if (pc) return <DesktopLayout>{children(true)}</DesktopLayout>;
    return <MobileShell title={title} onBack={back ? () => navigate(back) : undefined}>{children(false)}</MobileShell>;
}

const GUIDE_DESC = '規劃蒙古旅遊的實用情報。為您整理旅遊小提示、各地區看點、當地工作人員的體驗記與銀河月曆。';

/** /travel-guide — 旅行ガイド トップ. */
export const TravelGuide: React.FC = () => {
    const { all } = useGuideData();
    return (
        <>
            <SEO
                title="蒙古旅遊情報"
                description={GUIDE_DESC}
                keywords="蒙古旅遊情報, 蒙古旅遊 準備, 蒙古 觀光, 庫蘇古爾, 戈壁沙漠, 銀河"
                canonical={GUIDE_ROUTES.home}
                structuredData={collectionLd(GUIDE_ROUTES.home, '蒙古旅遊情報', GUIDE_DESC, [{ name: '旅遊情報', path: GUIDE_ROUTES.home }], all)}
            />
            <GuideFrame title="旅遊情報">{(pc) => <GuideHome pc={pc} />}</GuideFrame>
        </>
    );
};

/** /travel-guide/list — すべてのガイド（検索・絞り込み）. */
export const TravelGuideList: React.FC = () => {
    const { all } = useGuideData();
    const desc = '蒙古旅遊情報與旅遊文章一覽。可依關鍵字搜尋或分類尋找文章。';
    return (
        <>
            <SEO
                title="旅遊情報文章列表"
                description={desc}
                keywords="蒙古旅遊 文章, 蒙古旅遊情報 列表"
                canonical={GUIDE_ROUTES.list}
                structuredData={collectionLd(GUIDE_ROUTES.list, '旅遊情報文章列表', desc, [{ name: '旅遊情報', path: GUIDE_ROUTES.home }, { name: '文章列表', path: GUIDE_ROUTES.list }], all)}
            />
            <GuideFrame title="旅遊情報一覽" back={GUIDE_ROUTES.home}>{(pc) => <GuideListView pc={pc} />}</GuideFrame>
        </>
    );
};

/** /travel-guide/magazine — 旅行マガジン（現地スタッフの体験記）. */
export const TravelMagazine: React.FC = () => {
    const { blogs } = useGuideData();
    const desc = '由蒙古當地旅行社工作人員撰寫的庫蘇古爾・戈壁沙漠・烏蘭巴托體驗記與旅遊小撇步。';
    return (
        <>
            <SEO
                title="旅遊情報 | Milkyway Mongolia"
                description={desc}
                keywords="蒙古旅遊 體驗記, 庫蘇古爾 遊記, 戈壁沙漠 行程 體驗, 烏蘭巴托 自由行"
                canonical={GUIDE_ROUTES.magazine}
                structuredData={collectionLd(GUIDE_ROUTES.magazine, '旅遊情報誌', desc, [{ name: '旅遊情報', path: GUIDE_ROUTES.home }, { name: '旅遊情報誌', path: GUIDE_ROUTES.magazine }], blogs)}
            />
            <GuideFrame title="旅遊情報誌" back={GUIDE_ROUTES.home}>{(pc) => <BlogListView pc={pc} />}</GuideFrame>
        </>
    );
};

