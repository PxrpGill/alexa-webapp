import type { MetadataRoute } from 'next';

import { getAllPublishedNews } from '@/entities/news/api/get-all-published-news';
import { getIndexablePromotions } from '@/entities/promotion/api/get-indexable-promotions';
import { getAllVacancyCards } from '@/entities/vacancies/api/get-all-vacancies';
import { PAGE_META } from '@/shared/config/seo/page-meta.constants';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { canonicalUrl } from '@/shared/helpers/canonical-url';

// Общий expireTime равен часу. Более ранняя ревалидация позволяет
// отдавать предыдущую карту, пока Next обновляет её в фоне.
export const revalidate = 900;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [news, promotions, vacancies] = await Promise.all([
        getAllPublishedNews(),
        getIndexablePromotions(),
        getAllVacancyCards(true),
    ]);
    const entries = new Map<string, MetadataRoute.Sitemap[number]>();
    const add = (path: string, priority: number) => {
        const url = canonicalUrl(path);
        entries.set(url, { url, priority });
    };

    for (const [route, metadata] of Object.entries(PAGE_META)) {
        if (!metadata.isNoIndex) add(route, route === '/' ? 1 : 0.7);
    }

    for (const { slug } of news) add(`${SITE_NAVIGATION.blog}/${slug}`, 0.5);
    for (const { slug } of promotions)
        add(`${SITE_NAVIGATION.akcii}/${slug}`, 0.5);
    for (const { slug } of vacancies)
        add(`${SITE_NAVIGATION.vakansii}/${slug}`, 0.5);

    return [...entries.values()];
}
