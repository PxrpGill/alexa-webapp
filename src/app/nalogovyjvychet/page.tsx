import type { Metadata } from 'next';

import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import TaxDeducationPage from '@/views/tax-deducation-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
    SITE_NAVIGATION.nalogovyjvychet
);

export default function TaxDeducation() {
    return (
        <PageFrame route={SITE_NAVIGATION.nalogovyjvychet}>
            <TaxDeducationPage />
        </PageFrame>
    );
}
