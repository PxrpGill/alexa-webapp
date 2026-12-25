import { ORGANIZATION_ID } from '@/shared/config/seo/organization';
import { normalizeMetaText } from '@/shared/helpers/normalize-meta-text';
import { seoImage } from '@/shared/helpers/seo-image';

import type { EmployeeCardProps } from '../types/employee-card.types';

export function buildDoctorsJsonLd(doctors: readonly EmployeeCardProps[]) {
    const graph = doctors.flatMap(({ fullname, position, poster }) => {
        const name = normalizeMetaText(fullname);
        if (!name) return [];

        return [
            {
                '@type': 'Person',
                name,
                jobTitle: normalizeMetaText(position),
                image: seoImage(poster),
                worksFor: { '@id': ORGANIZATION_ID },
            },
        ];
    });

    if (!graph.length) return undefined;

    return {
        '@context': 'https://schema.org',
        '@graph': graph,
    };
}
