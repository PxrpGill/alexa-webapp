import type { Metadata } from 'next';

import { DOCTORS_JSON_LD } from '@/shared/config/seo/people-json-ld';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import JsonLd from '@/shared/ui/json-ld';
import DoctorsPage from '@/views/doctors-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(SITE_NAVIGATION.vrachi);

export default function Doctors() {
    return (
        <PageFrame route={SITE_NAVIGATION.vrachi}>
            <JsonLd value={DOCTORS_JSON_LD} />
            <DoctorsPage />
        </PageFrame>
    );
}
