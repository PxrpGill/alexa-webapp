import { once } from 'node:events';
import { createServer } from 'node:http';

export const fixtureArticles = Array.from({ length: 14 }, (_, index) => {
    const number = index + 1;
    return {
        slug: `test-statya-${number}`,
        title: `Тестовая статья №${number}`,
        description: `Материал №${number} для проверки раздела блога и серверной пагинации.`,
        publishDate: '2025-01-15T00:00:00Z',
        content: number === 7
            ? '<h1>Заголовок из CMS</h1><p>Первый раздел</p><h1>Следующий раздел</h1>'
            : '<h2>Первый раздел</h2><p>Текст тестовой статьи.</p>',
    };
});

const promotions = [
    { slug: 'test-akciya', starts_at: '2000-01-01', ends_at: null, is_active: true },
    { slug: 'expired', starts_at: '2000-01-01', ends_at: '2001-01-01', is_active: true },
    { slug: 'future', starts_at: '2999-01-01', ends_at: null, is_active: true },
    { slug: 'inactive', starts_at: '2000-01-01', ends_at: null, is_active: false },
    { slug: 'a/b', starts_at: '2000-01-01', ends_at: null, is_active: true },
];
const categories = [{ slug: 'doctors', name: 'Врачи' }, { slug: 'staff', name: 'Команда' }];
const vacancies = categories.map(({ slug }, index) => ({
    slug: `test-vakansiya-${index + 1}`,
    vacancy_name: `Тестовая вакансия №${index + 1}`,
    description: `Проверка условий и отклика на вакансию №${index + 1}.`,
    branch: 'landyshevaya',
    category: slug,
}));

export async function startSeoFixture(port = 0) {
    const state = {
        articles: structuredClone(fixtureArticles),
        promotions: promotions.map((item) => ({
            ...item,
            title: 'Тестовая акция',
            description: 'Проверка доступности и условий акции.',
        })),
        vacancies: structuredClone(vacancies),
        failPage: undefined,
        failStatus: 503,
        failCategory: undefined,
        requestedPages: [],
    };

    const server = createServer((request, response) => {
        const { pathname, searchParams } = new URL(request.url, 'http://127.0.0.1');
        const reply = (data, status = 200) => response.writeHead(status, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
        }).end(JSON.stringify(data));
        const missing = () => reply({ detail: 'Not found' }, 404);

        if (pathname === '/api/v1/blog') {
            const requested = Number(searchParams.get('page') ?? 1);
            state.requestedPages.push(requested);
            if (state.failPage === requested) return reply({}, state.failStatus);
            const total = state.articles.length;
            if (searchParams.get('allPages') === 'true') {
                return reply({ items: state.articles, pagination: { total, page: 1, totalPages: 1, perPage: Math.max(1, total) } });
            }
            const perPage = Number(searchParams.get('perPage') ?? 6);
            const totalPages = Math.max(1, Math.ceil(total / perPage));
            const page = Math.min(requested, totalPages);
            const index = (page - 1) * perPage;
            return reply({ items: state.articles.slice(index, index + perPage), pagination: { total, page, totalPages, perPage } });
        }

        if (pathname.startsWith('/api/v1/blog/')) {
            const article = state.articles.find(({ slug }) => pathname === `/api/v1/blog/${slug}`);
            return article ? reply(article) : missing();
        }
        if (pathname === '/api/v1/promotions') return reply(state.promotions);
        if (pathname === '/api/v1/promotions/test-akciya') {
            return reply({ slug: 'test-akciya', hero: state.promotions[0] });
        }
        if (pathname === '/api/v1/vacancies') {
            const category = searchParams.get('category') ?? categories[0].slug;
            if (category === state.failCategory) return reply({}, state.failStatus);

            return reply({
                categories: categories.filter(({ slug }) => state.vacancies.some((item) => item.category === slug)),
                total: state.vacancies.length,
                results: state.vacancies.filter((item) => item.category === category),
            });
        }
        if (pathname.startsWith('/api/v1/vacancies/')) {
            const vacancy = state.vacancies.find(({ slug }) => pathname === `/api/v1/vacancies/${slug}`);
            return vacancy ? reply({ slug: vacancy.slug, hero: vacancy }) : missing();
        }
        if (pathname === '/api/v1/stories') return reply({ groups: [] });
        return missing();
    }).listen(port, '127.0.0.1');

    await once(server, 'listening');
    return { server, state, url: `http://127.0.0.1:${server.address().port}` };
}

if (import.meta.main) {
    const { state, url } = await startSeoFixture(Number(process.argv[2] ?? 3110));
    process.on('SIGUSR2', () => {
        state.failPage = state.failPage === undefined ? 2 : undefined;
        console.log(state.failPage ? 'Сбой API блога на странице 2 включён' : 'API блога восстановлен');
    });
    console.log(url);
}
