import type { PropsWithChildren } from 'react';

import {
    buildBreadcrumbJsonLd,
    buildBreadcrumbs,
} from '@/shared/config/seo/breadcrumbs';
import { PAGE_META } from '@/shared/config/seo/page-meta.constants';
import { buildServiceJsonLd } from '@/shared/config/seo/service-json-ld';
import type { Breadcrumb, SiteRoute } from '@/shared/config/seo/types';
import JsonLd from '@/shared/ui/json-ld';

import PageChrome from '../page-chrome';

export default function PageFrame({
    children,
    route,
    current,
}: PropsWithChildren<{ route?: SiteRoute; current?: Breadcrumb }>) {
    const breadcrumbs = buildBreadcrumbs(route, current);
    const breadcrumbSchema =
        route && !PAGE_META[route].isNoIndex
            ? buildBreadcrumbJsonLd(breadcrumbs)
            : undefined;
    const service = route ? buildServiceJsonLd(route) : undefined;

    return (
        <PageChrome breadcrumbs={breadcrumbs}>
            {breadcrumbSchema && <JsonLd value={breadcrumbSchema} />}
            {service && <JsonLd value={service} />}
            {children}
        </PageChrome>
    );
}
