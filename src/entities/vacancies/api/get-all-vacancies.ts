import { cache } from 'react';

import { isRouteSlug } from '@/shared/helpers/is-route-slug';

import type { VacanciesByCategoryType } from '../types/vacancies-list.types';
import type { VacancyCardProps } from '../types/vacancy-card.types';

import { getVacanciesByCategory } from './get-vacancies-by-category';

/**
 * Собирает все опубликованные вакансии по категориям: один запрос за списком
 * категорий плюс по запросу на категорию. Вызывается только на сервере при
 * пререндере, поэтому N+1 отрабатывает раз в окно ревалидации.
 */
export const getAllVacancies = cache(
    async (strict = false): Promise<VacanciesByCategoryType> => {
        const root = await getVacanciesByCategory(undefined, strict);
        if (
            strict &&
            (!Array.isArray(root.categories) ||
                !Number.isSafeInteger(root.total))
        ) {
            throw new Error('Invalid vacancy list response');
        }

        const categories = root.categories ?? [];
        const total = root.total ?? 0;

        if (!categories.length) {
            if (strict && total !== 0)
                throw new Error('Vacancy categories missing');
            return { categories: [], vacanciesByCategory: {}, total };
        }

        const responses = await Promise.all(
            categories.map((category) =>
                getVacanciesByCategory(category.slug, strict)
            )
        );

        if (
            strict &&
            (responses.some(
                (response) =>
                    response.total !== total || !Array.isArray(response.results)
            ) ||
                responses.reduce(
                    (count, response) =>
                        count + (response.results?.length ?? 0),
                    0
                ) !== total)
        ) {
            throw new Error('Vacancy list changed during collection');
        }

        const vacanciesByCategory = Object.fromEntries(
            categories.map((category, index) => [
                category.slug,
                responses[index]?.results ?? [],
            ])
        );

        return { categories, vacanciesByCategory, total };
    }
);

/**
 * Плоский список всех вакансий без дублей — для generateStaticParams,
 * sitemap. Одна вакансия может попадать
 * в несколько категорий, поэтому дедуп по slug обязателен.
 */
export const getAllVacancyCards = cache(
    async (strict = false): Promise<Array<VacancyCardProps>> => {
        const { categories, vacanciesByCategory } =
            await getAllVacancies(strict);

        const seenSlugs = new Set<string>();
        const cards: Array<VacancyCardProps> = [];

        for (const category of categories) {
            for (const vacancy of vacanciesByCategory[category.slug] ?? []) {
                if (
                    !vacancy.slug ||
                    (strict && !isRouteSlug(vacancy.slug)) ||
                    seenSlugs.has(vacancy.slug)
                )
                    continue;

                seenSlugs.add(vacancy.slug);
                cards.push(vacancy);
            }
        }

        return cards;
    }
);
