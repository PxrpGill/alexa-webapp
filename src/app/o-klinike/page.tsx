import type { Metadata } from 'next';

import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import AboutUsPage from '@/views/about-us-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(SITE_NAVIGATION['o-klinike']);

export default function AboutUs() {
    return (
        <PageFrame route={SITE_NAVIGATION['o-klinike']}>
            <AboutUsPage />
        </PageFrame>
    );
}
