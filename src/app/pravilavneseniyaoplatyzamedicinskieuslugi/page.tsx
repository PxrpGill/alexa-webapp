import type { Metadata } from 'next';

import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import RulesforPaymentforMedicalServicesPage from '@/views/rules-for-payment-for-medical-services';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
    SITE_NAVIGATION.pravilavneseniyaoplatyzamedicinskieuslugi
);

export default function RulesforPaymentforMedicalServices() {
    return (
        <PageFrame
            route={SITE_NAVIGATION.pravilavneseniyaoplatyzamedicinskieuslugi}
        >
            <RulesforPaymentforMedicalServicesPage />
        </PageFrame>
    );
}
