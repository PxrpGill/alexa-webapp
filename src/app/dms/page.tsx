import type { Metadata } from 'next';

import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import DMSPage from '@/views/dms-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(SITE_NAVIGATION.dms);

export default function DMS() {
    return (
        <PageFrame route={SITE_NAVIGATION.dms}>
            <DMSPage />
        </PageFrame>
    );
}
