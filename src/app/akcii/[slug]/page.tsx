import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import { getDetailPromotion } from '@/entities/promotion/api/get-detail-promotion';
import { getIndexablePromotions } from '@/entities/promotion/api/get-indexable-promotions';
import { META_DESCRIPTION_MAX_LENGTH } from '@/shared/config/seo/seo.constants';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import { isRouteSlug } from '@/shared/helpers/is-route-slug';
import { normalizeMetaText } from '@/shared/helpers/normalize-meta-text';
import { describeOgImage, seoImage } from '@/shared/helpers/seo-image';
import DetailPromotionPage from '@/views/detail-promotion-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

type DetailPromotionProps = { params: Promise<{ slug: string }> };
const route = SITE_NAVIGATION.akcii;

export const revalidate = 60;

export async function generateStaticParams() {
    return (await getIndexablePromotions()).map(({ slug }) => ({ slug }));
}

const loadPromotion = cache(async (slug: string) => {
    if (!isRouteSlug(slug)) notFound();
    const promotion = await getDetailPromotion(slug);
    if (!promotion) notFound();

    const title =
        normalizeMetaText(promotion.hero.title) ?? slug.replace(/[-_]+/g, ' ');
    const description =
        normalizeMetaText(
            promotion.hero.description,
            META_DESCRIPTION_MAX_LENGTH
        ) ??
        normalizeMetaText(
            promotion.detail?.content ?? promotion.detail_content,
            META_DESCRIPTION_MAX_LENGTH
        ) ??
        `${title} — условия акции стоматологии «Алекса».`;

    return { promotion, title, description, path: `${route}/${slug}` };
});

export async function generateMetadata({
    params,
}: DetailPromotionProps): Promise<Metadata> {
    const { slug } = await params;
    const { promotion, title, description, path } = await loadPromotion(slug);
    return buildMetadata(route, {
        url: path,
        title,
        description,
        openGraphImage: describeOgImage(seoImage(promotion.hero.banner), title),
    });
}

export default async function DetailPromotion({
    params,
}: DetailPromotionProps) {
    const { slug } = await params;
    const { promotion, title, path } = await loadPromotion(slug);

    return (
        <PageFrame route={route} current={{ path, name: title }}>
            <DetailPromotionPage
                {...promotion}
                hero={{
                    ...promotion.hero,
                    title: normalizeMetaText(promotion.hero.title)
                        ? promotion.hero.title
                        : title,
                }}
            />
        </PageFrame>
    );
}
