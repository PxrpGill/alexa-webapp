import { canonicalUrl } from '@/shared/helpers/canonical-url';
import { normalizeMetaText } from '@/shared/helpers/normalize-meta-text';

import { BREADCRUMB_NAMES } from './breadcrumb-names';
import { PAGE_META } from './page-meta.constants';
import type { Breadcrumb, SiteRoute } from './types';

export function buildBreadcrumbs(
    route?: SiteRoute,
    current?: Breadcrumb
): Breadcrumb[] {
    const home = { path: '/', name: 'Главная' };
    if (!route || route === '/') return [home];

    const name =
        normalizeMetaText(BREADCRUMB_NAMES.get(route)) ??
        PAGE_META[route].title;
    const items = [home, { path: route, name }];
    if (current) items.push(current);
    return items;
}

export function buildBreadcrumbJsonLd(items: Breadcrumb[]) {
    const current = items.at(-1);
    if (!current || items.length < 2) return;

    return {
        '@context': 'https://schema.org',
        '@id': `${canonicalUrl(current.path)}#breadcrumbs`,
        '@type': 'BreadcrumbList',
        itemListElement: items.map(({ path, name }, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name,
            item: canonicalUrl(path),
        })),
    };
}
