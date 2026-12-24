import { SRC } from './checks/alias-hook.mjs';

const { PAGE_META } = await import(`${SRC}/shared/config/seo/page-meta.constants.ts`);

export const STATIC_ROUTES = Object.keys(PAGE_META);
export const NOINDEX_ROUTES = new Set(
    STATIC_ROUTES.filter((route) => PAGE_META[route].isNoIndex)
);
export const DYNAMIC_SECTIONS = ['/blog', '/akcii', '/vakansii'];

/** Динамические URL для Lighthouse. Полную карту обходит check-metadata. */
export async function getAllRoutes(base) {
    const response = await fetch(`${base}/sitemap.xml`, { redirect: 'manual' });
    if (response.status !== 200) throw new Error(`sitemap.xml: HTTP ${response.status}`);

    const xml = await response.text();
    const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) =>
        new URL(url).pathname
    );
    const dynamic = DYNAMIC_SECTIONS.flatMap((section) =>
        paths.find((path) => path.startsWith(`${section}/`)) ?? []
    );

    return [...STATIC_ROUTES, ...dynamic];
}

export const ROUTES = STATIC_ROUTES;
