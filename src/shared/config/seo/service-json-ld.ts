import { CLINIC_REGION } from '@/shared/config/clinic-contacts';
import { LANDYSHEVAYA_NAVIGATION } from '@/shared/config/site-navigation';
import { canonicalUrl } from '@/shared/helpers/canonical-url';

import { BRANCH_IDS } from './organization';
import { PAGE_META } from './page-meta.constants';
import type { SiteRoute } from './types';

const serviceRoutes: ReadonlySet<SiteRoute> = new Set(
    Object.values(LANDYSHEVAYA_NAVIGATION.landyshevayaServices)
);

export function buildServiceJsonLd(route: SiteRoute) {
    if (!serviceRoutes.has(route)) return;
    const url = canonicalUrl(route);
    const { title, description } = PAGE_META[route];

    return {
        '@context': 'https://schema.org',
        '@id': `${url}#service`,
        '@type': 'Service',
        name: title,
        description,
        url,
        provider: { '@id': BRANCH_IDS.landyshevaya },
        areaServed: { '@type': 'AdministrativeArea', name: CLINIC_REGION },
    };
}
