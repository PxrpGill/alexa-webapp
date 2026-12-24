// Запуск из корня репозитория после pnpm -C src build и pnpm -C src start.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

import { DYNAMIC_SECTIONS, NOINDEX_ROUTES, STATIC_ROUTES } from './routes.mjs';
import { getPublicSeoInventory } from './checks/public-api.mjs';
import { SRC } from './checks/alias-hook.mjs';

const [{ SITE_URL }, { canonicalUrl }] = await Promise.all([
    import(`${SRC}/shared/config/seo/seo.constants.ts`),
    import(`${SRC}/shared/helpers/canonical-url.ts`),
]);

const requireFromSrc = createRequire(new URL('../src/package.json', import.meta.url));
const { parse } = await import(pathToFileURL(requireFromSrc.resolve('parse5')).href);

const BASE = (process.env.BASE_URL ?? 'http://127.0.0.1:3000').replace(/\/$/, '');
const API_BASE = process.env.API_BASE_URL ?? process.env.API_URL ?? 'http://127.0.0.1:8000';
const WEB_ORIGIN = new URL(SITE_URL).origin;
const problems = [];
const titles = new Map();
const descriptions = new Map();
const imageUrls = new Set();
const documents = new Map();
const mediaWithGenericType = [];

function* elements(node) {
    if (node.tagName) yield node;
    for (const child of node.childNodes ?? []) yield* elements(child);
}
const attr = (node, name) => node?.attrs?.find((item) => item.name === name)?.value;
const text = (node) => [node?.value ?? '', ...(node?.childNodes ?? []).map(text)].join('');
const clean = (value) => value.replace(/\s+/g, ' ').trim();
const read = (path) => fetch(new URL(path, BASE), {
    redirect: 'manual',
    headers: { 'User-Agent': 'Bingbot' },
    signal: AbortSignal.timeout(30000),
});

const ensure = (condition, route, message) => {
    if (!condition) problems.push(`${route} — ${message}`);
};

function checkUnique(map, route, value, label) {
    if (!value) return;
    const key = clean(value).toLocaleLowerCase('ru');
    if (map.has(key)) problems.push(`${route} — ${label} дублирует ${map.get(key)}`);
    else map.set(key, route);
}

function checkSchema(route, nodes, expectedCanonical) {
    const data = nodes.filter((node) =>
        node.tagName === 'script' && attr(node, 'type') === 'application/ld+json'
    );
    const ids = new Set();
    const types = new Set();

    for (const script of data) {
        try {
            const json = JSON.parse(text(script));
            if (!json || json['@context'] !== 'https://schema.org') throw new Error('нет контекста Schema.org');

            for (const entry of json['@graph'] ?? [json]) {
                const type = entry['@type'];
                if (!type) throw new Error('нет @type');
                types.add(type);
                const id = entry['@id'];
                ensure(id && URL.canParse(id) && !ids.has(id), route, `некорректный или повторный @id ${id}`);
                ids.add(id);

                if (type === 'BreadcrumbList') {
                    const visible = nodes.find((node) => node.tagName === 'nav' && attr(node, 'aria-label') === 'Хлебные крошки');
                    const labels = visible?.childNodes?.filter((node) => node.tagName === 'span') ?? [];
                    const items = entry.itemListElement;
                    ensure(Array.isArray(items) && items.length === labels.length, route, 'число видимых крошек отличается от JSON-LD');
                    (items ?? []).forEach((item, index) => {
                        const target = labels[index]?.childNodes?.find((child) =>
                            child.tagName === 'a' || attr(child, 'aria-current') === 'page'
                        );
                        const href = attr(target, 'href');
                        const url = href ? canonicalUrl(href) : expectedCanonical;
                        ensure(
                            item.position === index + 1 && item.name === clean(text(target)) && item.item === url,
                            route,
                            `крошка ${index + 1} отличается от видимой`
                        );
                    });
                }

                if (type === 'Article') {
                    ensure(entry.headline && entry.url === expectedCanonical && entry.mainEntityOfPage?.['@id'] === expectedCanonical && entry.publisher?.['@id'], route, 'неполный Article');
                }

                if (type === 'Service') {
                    ensure(entry.name && entry.description && entry.url === expectedCanonical && entry.provider?.['@id'] && entry.areaServed?.name, route, 'неполный Service');
                }

                if (type === 'Dentist' || type === 'WebSite' || type === 'Person') {
                    ensure(Boolean(entry.name), route, `отсутствует название ${type}`);
                }
            }
        } catch (error) {
            problems.push(`${route} — невалидный JSON-LD: ${error.message}`);
        }
    }

    ensure(types.has('Dentist') && types.has('WebSite'), route, 'нет данных клиники или WebSite');
    if (route !== '/' && !NOINDEX_ROUTES.has(route)) ensure(types.has('BreadcrumbList'), route, 'нет BreadcrumbList');
    if (route.startsWith('/blog/')) ensure(types.has('Article'), route, 'нет Article');
    if (route.startsWith('/landyshevaya/')) ensure(types.has('Service'), route, 'нет Service');
    if (route === '/vrachi') ensure(types.has('Person'), route, 'нет Person');
}

async function checkPage(route, sitemapPaths) {
    const response = await read(route);
    ensure(response.status === 200, route, `HTTP ${response.status}`);
    if (response.status !== 200) return;

    const nodes = [...elements(parse(await response.text()))];
    documents.set(route, nodes);
    const meta = (field, key) => {
        const match = nodes.find((node) => node.tagName === 'meta' && attr(node, field) === key);
        return clean(attr(match, 'content') ?? '');
    };
    const link = (rel) => attr(nodes.find((node) => node.tagName === 'link' && attr(node, 'rel') === rel), 'href');
    const title = clean(text(nodes.find((node) => node.tagName === 'title')));
    const description = meta('name', 'description');
    const canonical = link('canonical');
    const ogUrl = meta('property', 'og:url');
    const image = meta('property', 'og:image');
    const robots = `${meta('name', 'robots')},${meta('name', 'googlebot')},${response.headers.get('x-robots-tag') ?? ''}`;
    const isNoIndex = /\bnoindex\b/i.test(robots);
    const expectedCanonical = canonicalUrl(route);
    const main = nodes.filter((node) => node.tagName === 'main');
    const headings = nodes.filter((node) => node.tagName === 'h1');
    const heading = clean(text(headings[0]));

    ensure(title && !/^(?:алекса|главная)$/i.test(title), route, 'нет содержательного title');
    ensure(description, route, 'нет description');
    ensure(canonical === expectedCanonical, route, `canonical ${canonical ?? 'отсутствует'}, ожидается ${expectedCanonical}`);
    ensure(ogUrl === canonical, route, 'og:url отличается от canonical');
    ensure(meta('property', 'og:title'), route, 'нет og:title');
    ensure(URL.canParse(image), route, 'нет абсолютного og:image');
    if (URL.canParse(image)) imageUrls.add(image);
    ensure(isNoIndex === NOINDEX_ROUTES.has(route), route, 'неожиданные правила индексации');
    if (isNoIndex) {
        ensure(!sitemapPaths.has(route), route, 'страница с noindex присутствует в sitemap');
        ensure(/\bfollow\b/i.test(robots) && !/\bnofollow\b/i.test(robots), route, 'ожидается noindex, follow');
    }
    ensure(main.length === 1, route, `найдено main: ${main.length}`);
    if (!isNoIndex) {
        ensure(headings.length === 1 && heading && !/^(?:алекса|главная|\d+)$/i.test(heading), route, `нет единственного содержательного H1: ${heading}`);
    }
    if (!isNoIndex && main.length === 1) {
        const headingNodes = [...elements(main[0])].filter((node) => /^h[1-6]$/.test(node.tagName));
        let level = 1;
        for (const node of headingNodes) {
            const next = Number(node.tagName[1]);
            ensure(next <= level + 1, route, `пропуск уровня H${level} → H${next}: ${clean(text(node)).slice(0, 100)}`);
            level = next;
        }
    }
    ensure(!/&(?:[a-z]+|#\d+|#x[0-9a-f]+);/i.test(`${title} ${description}`), route, 'HTML-сущности остались в метаданных');
    checkUnique(titles, route, title, 'title');
    checkUnique(descriptions, route, description, 'description');
    checkSchema(route, nodes, expectedCanonical);
    console.log(`${route} — HTTP 200`);
}

const [sitemap, robots, inventory] = await Promise.all([
    read('/sitemap.xml'),
    read('/robots.txt'),
    getPublicSeoInventory(API_BASE),
]);
ensure(sitemap.status === 200, '/sitemap.xml', `HTTP ${sitemap.status}`);
ensure(robots.status === 200, '/robots.txt', `HTTP ${robots.status}`);
const xml = [...elements(parse(await sitemap.text()))];
const sitemapPaths = new Set();
const sitemapUrls = new Set();
for (const loc of xml.filter((node) => node.tagName === 'loc')) {
    const value = clean(text(loc));
    ensure(URL.canParse(value), '/sitemap.xml', `невалидный URL ${value}`);
    if (!URL.canParse(value)) continue;
    const url = new URL(value);
    const route = url.pathname + url.search;
    ensure(url.origin === WEB_ORIGIN && value === canonicalUrl(route), '/sitemap.xml', `URL вне canonical ${value}`);
    ensure(!sitemapUrls.has(value) && !sitemapPaths.has(route), '/sitemap.xml', `дубликат ${value}`);
    sitemapUrls.add(value);
    sitemapPaths.add(route);
}
const expectedPaths = new Set([
    ...STATIC_ROUTES.filter((route) => !NOINDEX_ROUTES.has(route)),
    ...inventory.dynamicPaths,
]);
for (const path of expectedPaths) ensure(sitemapPaths.has(path), '/sitemap.xml', `нет ${path}`);
for (const path of sitemapPaths) ensure(expectedPaths.has(path), '/sitemap.xml', `лишний маршрут ${path}`);

const robotsText = await robots.text();
ensure(robotsText.includes(`Sitemap: ${canonicalUrl('/sitemap.xml')}`), '/robots.txt', 'отсутствует URL sitemap');
const disallowed = [...robotsText.matchAll(/^Disallow:\s*(\S+)/gim)].map(([, path]) => path);
ensure(disallowed.length === 1 && disallowed[0] === '/api/', '/robots.txt', 'ожидается запрет только для /api/');

const blogRoutes = [...inventory.blogPages.keys()].filter((page) => page > 1).map((page) => `/blog?page=${page}`);
const routes = new Set([...STATIC_ROUTES, ...expectedPaths, ...sitemapPaths, ...blogRoutes]);
for (const route of routes) await checkPage(route, sitemapPaths);

for (const [page, expectedArticles] of inventory.blogPages) {
    const route = page === 1 ? '/blog' : `/blog?page=${page}`;
    const nodes = documents.get(route) ?? [];
    const main = nodes.find((node) => node.tagName === 'main');
    const links = main ? [...elements(main)].filter((node) => node.tagName === 'a') : [];
    const articleLinks = links.filter((node) => attr(node, 'href')?.startsWith('/blog/'));
    ensure(articleLinks.every((node) => clean(text(node))), route, 'у ссылки статьи нет названия');
    ensure(
        JSON.stringify(articleLinks.map((node) => attr(node, 'href'))) === JSON.stringify([...new Set(expectedArticles)]),
        route,
        'серверная выдача статей не соответствует странице API'
    );
    const previous = page === 2 ? '/blog' : `/blog?page=${page - 1}`;
    ensure(page === 1 || links.some((node) => attr(node, 'rel') === 'prev' && attr(node, 'href') === previous), route, 'нет ссылки на предыдущую страницу');
    ensure(page === inventory.blogPages.size || links.some((node) => attr(node, 'rel') === 'next' && attr(node, 'href') === `/blog?page=${page + 1}`), route, 'нет ссылки на следующую страницу');
}

const redirect = await read('/blog?page=1');
ensure(redirect.status === 308 && redirect.headers.get('location') === '/blog', '/blog?page=1', 'ожидается 308 на /blog');
for (const route of [
    '/raspisanievrachej',
    '/blog?page=',
    '/blog?page=0',
    '/blog?page=-1',
    '/blog?page=01',
    '/blog?page=1.5',
    '/blog?page=2&page=3',
    '/blog?page=9007199254740992',
    `/blog?page=${inventory.blogPages.size + 1}`,
    ...DYNAMIC_SECTIONS.map((section) => `${section}/__seo-missing-example__`),
]) {
    const response = await read(route);
    ensure(response.status === 404, route, `ожидается 404, получен ${response.status}`);
}
for (const image of imageUrls) {
    const url = new URL(image);
    if (url.origin !== WEB_ORIGIN) continue;
    const response = await read(url.pathname + url.search);
    const mediaType = response.headers.get('content-type');
    if (response.status === 200 && mediaType === 'application/octet-stream') {
        const reader = response.body?.getReader();
        const header = Buffer.from((await reader?.read())?.value ?? []);
        await reader?.cancel();
        const isImage = header.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) ||
            header.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex')) ||
            /^GIF8[79]a$/.test(header.toString('ascii', 0, 6)) ||
            (header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP') ||
            (header.toString('ascii', 4, 8) === 'ftyp' && ['avif', 'avis'].includes(header.toString('ascii', 8, 12)));
        ensure(isImage, url.pathname, 'og:image не содержит распознаваемое изображение');
        if (isImage) mediaWithGenericType.push(url.pathname);
    } else {
        ensure(response.status === 200 && mediaType?.startsWith('image/'), url.pathname, `og:image недоступно (HTTP ${response.status})`);
        await response.body?.cancel();
    }
}

for (const path of mediaWithGenericType) {
    console.warn(`${path} — API отдал изображение с Content-Type application/octet-stream.`);
}

if (problems.length) {
    console.error(problems.join('\n'));
    process.exitCode = 1;
} else {
    console.log(`SEO-проверки пройдены: ${routes.size} страниц, ${sitemapPaths.size} URL в sitemap.`);
}
