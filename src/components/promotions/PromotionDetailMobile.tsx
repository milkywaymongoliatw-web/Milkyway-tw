import { useWishlist } from '../../hooks/useWishlist';
import { BoxButton, BoxButtonLink, SEED } from '../../design-system';
import { discountPct, useHomeReviews } from '../home-desktop/homeDesktopData';
import { useGo } from '../home-mobile/homeMobileData';
import { MagazineQuoteCta } from '../magazine-mobile/MagazineQuoteCta';
import { MEmpty, MLoading } from '../mobile/mobileUi';
import { TourCard } from '../tour-card/TourCard';
import { TOUR_ROWS } from '../tour-card/tourRows';
import { PromoHero } from './PromoHero';
import type { PromotionDetailView } from './promotionsData';

/** Mobile 旅行企画展 detail: the promotion's card as a hero, then its tours in the tour-list grid. */
export function PromotionDetailMobile({ view }: { view: PromotionDetailView }) {
    const go = useGo();
    const { stats } = useHomeReviews();
    const wishlist = useWishlist();
    const { item, tours, isLoading, toursLoading } = view;

    const open = (path: string) => {
        go(path);
        window.scrollTo(0, 0);
    };

    if (isLoading) return <MLoading />;

    if (!item) {
        return (
            <div style={{ padding: '24px 16px 36px' }}>
                <MEmpty text="找不到您要的主題企劃，該企劃可能已結束公開。" action={{ label: '前往旅遊主題企劃列表', onClick: () => open('/promotions') }} />
            </div>
        );
    }

    return (
        <div style={{ color: SEED.color.gray900 }}>
            <section style={{ padding: '16px 16px 0' }}>
                <PromoHero item={item} />
            </section>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, padding: '26px 16px 0' }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, lineHeight: 1.4 }}>此主題企劃的行程</h2>
                {!toursLoading && tours.length > 0 && (
                    <span style={{ flexShrink: 0, fontSize: 13, color: SEED.color.gray600, whiteSpace: 'nowrap' }}>
                        <strong style={{ fontSize: 15, fontWeight: 700, color: SEED.color.gray900 }}>{tours.length}</strong> 則
                    </span>
                )}
            </div>

            {toursLoading ? (
                <MLoading />
            ) : tours.length > 0 ? (
                <div style={{ ...TOUR_ROWS, padding: '18px 16px 0' }}>
                    {tours.map((p, i) => (
                        <TourCard key={p.id} p={p} row sizes="124px" off={discountPct(p)} eager={i < 2} stat={stats[p.id]} fav={wishlist.has(p.id)} onFav={() => wishlist.toggle(p)} />
                    ))}
                </div>
            ) : (
                <div style={{ margin: '18px 16px 0', padding: '40px 20px', borderRadius: 8, background: SEED.color.gray50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center' }}>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>此主題企劃的行程正在準備中。</span>
                    <span style={{ fontSize: 13, lineHeight: 1.7, color: SEED.color.gray600 }}>您可以看看其他行程，或依需求索取報價。</span>
                    <div style={{ alignSelf: 'stretch', display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 8, marginTop: 8 }}>
                        <BoxButton size="medium" variant="outlined" onClick={() => open('/products')}>查看行程</BoxButton>
                        <BoxButton size="medium" onClick={() => open('/custom-estimate')}>報價</BoxButton>
                    </div>
                </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'center', padding: '28px 16px 20px' }}>
                <BoxButtonLink
                    href="/promotions"
                    onClick={(e) => { e.preventDefault(); open('/promotions'); }}
                    size="medium"
                    variant="outlined"
                >
                    前往旅遊主題企劃列表
                </BoxButtonLink>
            </div>

            {/* The empty state already offers the quote button. */}
            {tours.length > 0 && <MagazineQuoteCta />}
        </div>
    );
}
