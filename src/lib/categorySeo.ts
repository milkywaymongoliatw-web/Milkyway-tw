/**
 * カテゴリーページ(/category/:slug)の検索向け文言。DBのカテゴリー文言は見せ方用なので、
 * 検索で狙う言葉はここでコードとして持つ。画面(CategoryPage)とサーバー(functions/[[path]].ts)が同じ文を使う。
 * 事実はツアー説明・カテゴリー説明・記事にあるものだけ。
 */
export interface CategorySeo {
    /** <title> の前半(" | Milkyway Mongolia" は自動で付く) */
    title: string;
    description: string;
    /** ページ下の案内ブロックの見出し */
    heading: string;
    lead: string;
    points: Array<{ h: string; t: string }>;
    articlesHeading: string;
    /** 旅行ガイド記事の slug */
    articles: string[];
}

export const CATEGORY_SEO: Record<string, CategorySeo> = {
    'horse-riding-tour': {
        title: '蒙古騎馬行程5天4夜｜草原騎馬・牧民蒙古包・新手可參加',
        description: '策馬奔馳蒙古大草原的騎馬之旅・騎馬行程。入住牧民的蒙古包，夜晚仰望滿天星空。專屬導遊隨行，第一次騎馬也安心。含餐食・住宿・接送，烏蘭巴托往返的5天4夜。',
        heading: '蒙古騎馬之旅的玩法',
        lead: '騎上馬背，走進綿延至地平線的草原。蒙古騎馬之旅，是最貼近牧民生活的旅行方式。身為當地旅行社，我們準備了第一次騎馬也能盡興的行程。',
        points: [
            { h: '第一次騎馬，也有專屬導遊隨行', t: '從上馬到如何讓馬前進，專屬導遊都會在一旁協助。沒有經驗也能安心參加。' },
            { h: '入住牧民的蒙古包，夜賞星空', t: '白天騎馬穿越草原，夜晚入住蒙古包。沒有城市燈光的草原上，滿天星空在眼前展開。' },
            { h: '含餐食・住宿・接送的5天4夜', t: '行程由烏蘭巴托往返，餐食、住宿、接送全部包含在團費中。日程與人數也可與我們討論調整。' },
        ],
        articlesHeading: '騎馬之旅行前必讀旅遊情報',
        articles: ['mongolia-horse-riding-guide', 'terelj-national-park-guide', 'terelj-mini-gobi-5-days'],
    },
};

export const findCategorySeo = (slug: string | undefined): CategorySeo | undefined => (slug ? CATEGORY_SEO[slug] : undefined);
