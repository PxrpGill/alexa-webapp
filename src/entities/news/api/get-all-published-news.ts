import { cache } from 'react';

import { isRouteSlug } from '@/shared/helpers/is-route-slug';

import type { GetAllNewsResponseType } from '../types/news.types';
import type { NewsCardProps } from '../types/news-card.types';

import { getAllNews, NEWS_PER_PAGE } from './get-all-news';

export const assertNewsPage = (data: GetAllNewsResponseType | undefined) => {
    const pagination = data?.pagination;

    if (
        !data ||
        !Array.isArray(data.items) ||
        !pagination ||
        !Number.isSafeInteger(pagination.page) ||
        pagination.page < 1 ||
        pagination.perPage !== NEWS_PER_PAGE ||
        !Number.isSafeInteger(pagination.total) ||
        pagination.total < 0 ||
        pagination.totalPages !==
            Math.max(1, Math.ceil(pagination.total / NEWS_PER_PAGE)) ||
        pagination.page > pagination.totalPages ||
        data.items.length !==
            Math.min(
                NEWS_PER_PAGE,
                pagination.total - (pagination.page - 1) * NEWS_PER_PAGE
            )
    ) {
        throw new Error('Invalid or incomplete blog list response');
    }

    return { items: data.items, pagination };
};

export const getAllPublishedNews = cache(async () => {
    const first = assertNewsPage(await getAllNews());
    if (first.pagination.page !== 1) {
        throw new Error('Blog list did not return its first page');
    }

    const { total, totalPages } = first.pagination;
    const itemsBySlug = new Map<string, NewsCardProps & { slug: string }>();

    const collect = (items: NewsCardProps[]) => {
        for (const item of items) {
            if (isRouteSlug(item.slug) && !itemsBySlug.has(item.slug)) {
                itemsBySlug.set(item.slug, { ...item, slug: item.slug });
            }
        }
    };

    collect(first.items);
    for (let page = 2; page <= totalPages; page++) {
        const response = assertNewsPage(await getAllNews({ page }));
        if (
            response.pagination.page !== page ||
            response.pagination.total !== total
        ) {
            throw new Error('Blog pagination changed during collection');
        }
        collect(response.items);
    }

    return [...itemsBySlug.values()];
});
