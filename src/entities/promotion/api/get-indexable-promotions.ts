import { cache } from 'react';

import { isRouteSlug } from '@/shared/helpers/is-route-slug';

import type { PromotionCardProps } from '../types/promotion-card.types';

import { getAllPromotions } from './get-all-promotions';

export const getIndexablePromotions = cache(async () => {
    const promotions = await getAllPromotions();
    if (!Array.isArray(promotions))
        throw new Error('Promotion list unavailable');

    const today = new Date().toLocaleDateString('sv-SE', {
        timeZone: 'Europe/Moscow',
    });
    const bySlug = new Map<string, PromotionCardProps & { slug: string }>();

    for (const promotion of promotions) {
        const { slug, is_active, starts_at, ends_at } = promotion;
        if (
            isRouteSlug(slug) &&
            is_active &&
            starts_at &&
            starts_at <= today &&
            (!ends_at || ends_at >= today)
        ) {
            bySlug.set(slug, { ...promotion, slug });
        }
    }

    return [...bySlug.values()];
});
