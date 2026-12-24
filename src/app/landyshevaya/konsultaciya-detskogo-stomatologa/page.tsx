import type { Metadata } from 'next';

import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import PediatricDentalConsultationPage from '@/views/pediatric-dental-consultation-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
    SITE_NAVIGATION.landyshevayaServices['konsultaciya-detskogo-stomatologa']
);

export default function PediatricDentalConsultation() {
    return (
        <PageFrame
            route={
                SITE_NAVIGATION.landyshevayaServices[
                    'konsultaciya-detskogo-stomatologa'
                ]
            }
        >
            <PediatricDentalConsultationPage />
        </PageFrame>
    );
}
