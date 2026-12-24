import { SRC } from './alias-hook.mjs';

const [{ API_URLS }, { NEWS_PER_PAGE }, { isRouteSlug }] = await Promise.all([
    import(`${SRC}/shared/api/api-urls.ts`),
    import(`${SRC}/entities/news/api/get-all-news.ts`),
    import(`${SRC}/shared/helpers/is-route-slug.ts`),
]);

export async function getPublicSeoInventory(apiBase) {
    async function read(path, query = {}) {
        const url = new URL(path, apiBase);
        url.search = new URLSearchParams(query);
        const response = await fetch(url, { redirect: 'manual' });
        if (response.status !== 200) {
            throw new Error(`${url.pathname}${url.search}: API HTTP ${response.status}`);
        }
        return response.json();
    }

    const [blog, promotions, vacancies] = await Promise.all([
        read(API_URLS.getAllBlogs, { allPages: true }),
        read(API_URLS.getAllPromotions),
        read(API_URLS.getAvailableVacancies),
    ]);
    if (
        !Array.isArray(blog.items) || blog.pagination?.total !== blog.items.length ||
        !Array.isArray(promotions) || !Array.isArray(vacancies.categories) ||
        !Number.isSafeInteger(vacancies.total)
    ) {
        throw new Error('Некорректный ответ API при сверке sitemap');
    }

    const categoryLists = await Promise.all(
        vacancies.categories.map(({ slug }) => read(API_URLS.getAvailableVacancies, { category: slug }))
    );
    const jobCards = categoryLists.flatMap(({ results }) => results);
    if (jobCards.length !== vacancies.total) throw new Error('API вернул неполный список вакансий');

    const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Moscow' });
    const dynamicPaths = [
        ...blog.items.filter(({ slug }) => isRouteSlug(slug)).map(({ slug }) => `/blog/${slug}`),
        ...promotions.filter(({ slug, is_active, starts_at, ends_at }) =>
            isRouteSlug(slug) && is_active && starts_at && starts_at <= today && (!ends_at || ends_at >= today)
        ).map(({ slug }) => `/akcii/${slug}`),
        ...jobCards.filter(({ slug }) => isRouteSlug(slug)).map(({ slug }) => `/vakansii/${slug}`),
    ];

    const blogPages = new Map();
    for (let index = 0; index < blog.items.length; index += NEWS_PER_PAGE) {
        const page = index / NEWS_PER_PAGE + 1;
        blogPages.set(page, blog.items.slice(index, index + NEWS_PER_PAGE).filter(({ slug, title }) =>
            isRouteSlug(slug) && title
        ).map(({ slug }) => `/blog/${slug}`));
    }
    if (!blogPages.size) blogPages.set(1, []);

    return { dynamicPaths, blogPages };
}
