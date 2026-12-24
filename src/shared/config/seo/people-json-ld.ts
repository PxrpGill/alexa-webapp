import { GLOBAL_EMPLOYEES } from '@/shared/config/global-constants.constants';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { canonicalUrl } from '@/shared/helpers/canonical-url';
import { normalizeMetaText } from '@/shared/helpers/normalize-meta-text';
import { seoImage } from '@/shared/helpers/seo-image';

import { ORGANIZATION_ID } from './organization';

export const DOCTORS_JSON_LD = {
    '@context': 'https://schema.org',
    '@graph': Object.entries(GLOBAL_EMPLOYEES).flatMap(([key, doctor]) => {
        const name = normalizeMetaText(doctor.fullname);
        if (!name) return [];
        return [
            {
                '@id': `${canonicalUrl(SITE_NAVIGATION.vrachi)}#${key}`,
                '@type': 'Person',
                name,
                jobTitle: normalizeMetaText(doctor.position),
                image: seoImage(doctor.poster),
                worksFor: { '@id': ORGANIZATION_ID },
            },
        ];
    }),
};
