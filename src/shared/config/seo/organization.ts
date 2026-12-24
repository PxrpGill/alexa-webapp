import {
    BRANCH_CONTACTS,
    CLINIC_EMAIL,
    CLINIC_REGION,
} from '@/shared/config/clinic-contacts';
import { canonicalUrl } from '@/shared/helpers/canonical-url';
import { normalizeMetaText } from '@/shared/helpers/normalize-meta-text';

import { SITE_NAME, SITE_URL } from './seo.constants';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BRANCH_IDS = {
    landyshevaya: `${SITE_URL}/#filial-landyshevaya`,
    volkova: `${SITE_URL}/#filial-volkova`,
};

const branchAddress = ({
    locality,
    title,
}: (typeof BRANCH_CONTACTS)[keyof typeof BRANCH_CONTACTS]) => ({
    '@type': 'PostalAddress',
    addressCountry: 'RU',
    addressRegion: CLINIC_REGION,
    addressLocality:
        locality === 'Поселок Янтарный' ? 'посёлок Янтарный' : locality,
    streetAddress: normalizeMetaText(title),
});

const departments = Object.entries(BRANCH_IDS).map(([key, id]) => {
    const branch = BRANCH_CONTACTS[key as keyof typeof BRANCH_CONTACTS];
    const hours = [
        branch.weekdayHours,
        ...(branch.saturdayHours ? [branch.saturdayHours] : []),
    ];

    return {
        '@id': id,
        '@type': 'Dentist',
        name: `${SITE_NAME} — ${normalizeMetaText(branch.title)}`,
        url: canonicalUrl(branch.path),
        telephone: branch.phone,
        parentOrganization: { '@id': ORGANIZATION_ID },
        address: branchAddress(branch),
        geo: {
            '@type': 'GeoCoordinates',
            latitude: branch.cords[0],
            longitude: branch.cords[1],
        },
        openingHoursSpecification: hours.map((schedule) => ({
            '@type': 'OpeningHoursSpecification',
            ...schedule,
        })),
    };
});

export const ORGANIZATION_JSON_LD = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@id': ORGANIZATION_ID,
            '@type': 'Dentist',
            name: SITE_NAME,
            legalName: 'Общество с ограниченной ответственностью «Алекса»',
            url: SITE_URL,
            email: CLINIC_EMAIL,
            telephone: BRANCH_CONTACTS.landyshevaya.phone,
            taxID: '6161055650',
            identifier: {
                '@type': 'PropertyValue',
                name: 'ОГРН',
                value: '1096193002597',
            },
            address: {
                ...branchAddress(BRANCH_CONTACTS.volkova),
                postalCode: '344092',
            },
            department: departments.map(({ '@id': id }) => ({ '@id': id })),
        },
        ...departments,
        {
            '@id': WEBSITE_ID,
            '@type': 'WebSite',
            name: SITE_NAME,
            url: SITE_URL,
            inLanguage: 'ru-RU',
            publisher: { '@id': ORGANIZATION_ID },
        },
    ],
};
