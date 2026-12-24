import type { Metadata } from 'next';

import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import TreatmentInDreamPage from '@/views/treatment-in-dream';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
    SITE_NAVIGATION.landyshevayaServices['lechenie-vo-sne-vz']
);

export default function TreatmentInDream() {
    return (
        <PageFrame
            route={SITE_NAVIGATION.landyshevayaServices['lechenie-vo-sne-vz']}
        >
            <TreatmentInDreamPage />
        </PageFrame>
    );
}
