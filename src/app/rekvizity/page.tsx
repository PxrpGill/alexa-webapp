import type { Metadata } from 'next';

import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import DetailsPage from '@/views/details-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(SITE_NAVIGATION.rekvizity);

export default function Details() {
    return (
        <PageFrame route={SITE_NAVIGATION.rekvizity}>
            <DetailsPage />
        </PageFrame>
    );
}
