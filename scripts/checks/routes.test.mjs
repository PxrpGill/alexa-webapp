import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';

import { NOINDEX_ROUTES, STATIC_ROUTES } from '../routes.mjs';
import { SRC } from './alias-hook.mjs';

const { SITE_NAVIGATION } = await import(`${SRC}/shared/config/site-navigation.ts`);
const { parseBlogPage, blogPageUrl } = await import(`${SRC}/shared/config/blog-pagination.ts`);
const { prepareArticleContent } = await import(`${SRC}/shared/helpers/html-content.ts`);
const { toJsonLd } = await import(`${SRC}/shared/helpers/to-json-ld.ts`);

test('реестры совпадают с публичными статическими страницами App Router', () => {
    const routerPages = readdirSync(new URL('../../src/app', import.meta.url), { recursive: true })
        .filter((name) => name.endsWith('page.tsx') && !name.includes('['))
        .map((name) => '/' + name.split('/').slice(0, -1).filter((segment) => !segment.startsWith('(')).join('/'))
        .filter((path) => path !== '/landyshevaya');
    const navigationPages = Object.values(SITE_NAVIGATION).flatMap((route) =>
        typeof route === 'string' ? route : Object.values(route)
    );

    assert.deepEqual([...STATIC_ROUTES].sort(), routerPages.sort());
    assert.deepEqual([...STATIC_ROUTES].sort(), [...new Set(navigationPages)].sort());
    assert.deepEqual([...NOINDEX_ROUTES], ['/letter']);
});

test('URL пагинации и проверка номеров', () => {
    assert.equal(parseBlogPage(undefined), 1);
    assert.equal(parseBlogPage('2'), 2);
    assert.equal(blogPageUrl(1), '/blog');
    assert.equal(blogPageUrl(2), '/blog?page=2');
    for (const param of ['', '0', '-1', '1.5', '01', '9007199254740992', ['1', '2']]) {
        assert.equal(parseBlogPage(param), undefined);
    }
});

test('сохраняет содержательный H1 CMS и исправляет остальные', () => {
    const { html, heading } = prepareArticleContent('<h1> </h1><h1 class="cms">Название&nbsp;статьи</h1><H1>Раздел</H1>');
    assert.equal(heading, 'Название статьи');
    assert.equal(html, '<h2> </h2><h1 class="cms">Название&nbsp;статьи</h1><h2>Раздел</h2>');
    assert.equal(prepareArticleContent('<p>Только текст</p><!-- <h1>Ложный H1</h1> -->').heading, undefined);
});

test('JSON-LD сохраняет текст и не закрывает тег script', () => {
    const entry = { title: '</script><h1>Заголовок</h1>' };
    assert.deepEqual(JSON.parse(toJsonLd(entry)), entry);
    assert.ok(!toJsonLd(entry).includes('<'));
});
