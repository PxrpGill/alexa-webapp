import assert from 'node:assert/strict';
import { test } from 'node:test';

import { SRC } from './alias-hook.mjs';
import { startSeoFixture } from './seo-api-fixture.mjs';

const { server, state, url } = await startSeoFixture();
process.env.API_URL = url;

const { default: sitemap } = await import(`${SRC}/app/sitemap.ts`);
const { PAGE_META } = await import(`${SRC}/shared/config/seo/page-meta.constants.ts`);
const { SITE_URL } = await import(`${SRC}/shared/config/seo/seo.constants.ts`);
const { getSingleNews } = await import(`${SRC}/entities/news/api/get-single-news.ts`);
const { getDetailPromotion } = await import(`${SRC}/entities/promotion/api/get-detail-promotion.ts`);
const { getDetailVacancyBySlug } = await import(`${SRC}/shared/api/get-detail-vacancy.ts`);

test('sitemap полностью генерируется или отклоняет неудачную ревалидацию', async (context) => {
    try {
        await context.test('включает все страницы и категории, отбрасывает невалидные slug и дубликаты', async () => {
            state.articles[2].slug = state.articles[0].slug;
            state.articles[10].slug = '../invalid';
            state.articles[11].slug = undefined;
            state.promotions.push(state.promotions[0]);

            const entries = await sitemap();
            const paths = entries.map(({ url }) => new URL(url).pathname);
            const staticCount = Object.values(PAGE_META).filter((meta) => !meta.isNoIndex).length;

            assert.deepEqual(state.requestedPages, [1, 2, 3]);
            assert.equal(paths.length, staticCount + 11 + 1 + 2);
            assert.equal(paths.length, new Set(paths).size);
            assert.equal(entries[0].url, SITE_URL);
            assert.equal(entries[0].priority, 1);
            assert.ok(entries.every(({ lastModified }) => lastModified === undefined));
            for (const route of ['/blog/test-statya-7', '/blog/test-statya-14', '/akcii/test-akciya', '/vakansii/test-vakansiya-2']) {
                assert.ok(paths.includes(route), route);
            }
            for (const route of ['/letter', '/raspisanievrachej', '/akcii/expired', '/akcii/inactive', '/akcii/future']) {
                assert.ok(!paths.includes(route), route);
            }
        });

        await context.test('повторяет временный сбой на следующей странице и отклоняет неполный sitemap', async (subtest) => {
            subtest.mock.method(console, 'error', () => {});
            state.requestedPages.length = 0;
            state.failPage = 2;
            await assert.rejects(sitemap, (error) => error.response?.status === 503);
            assert.deepEqual(state.requestedPages, [1, 2, 2]);
            state.failPage = undefined;
        });

        await context.test('404 списка отличается от 404 отсутствующей записи', async () => {
            state.failPage = 3;
            state.failStatus = 404;
            await assert.rejects(sitemap, /incomplete blog list/);
            state.failPage = undefined;
            assert.equal(await getSingleNews('missing'), undefined);
            assert.equal(await getDetailPromotion('missing'), undefined);
            assert.equal(await getDetailVacancyBySlug('missing'), undefined);
        });

        await context.test('сбой категории вакансий отклоняет весь sitemap', async () => {
            state.failCategory = 'staff';
            await assert.rejects(sitemap, (error) => error.response?.status === 404);
            state.failCategory = undefined;
        });

        await context.test('успешный пустой API допускает только статические URL', async () => {
            state.articles = [];
            state.promotions = [];
            state.vacancies = [];
            const entries = await sitemap();
            assert.ok(entries.every(({ url }) => PAGE_META[new URL(url).pathname]));
        });
    } finally {
        await new Promise((resolve) => server.close(resolve));
    }
});
