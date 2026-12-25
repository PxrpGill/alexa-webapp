import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getEmployees } from '@/entities/employee/api/get-employees';
import { buildDoctorsJsonLd } from '@/entities/employee/models/doctors-json-ld';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import JsonLd from '@/shared/ui/json-ld';
import DoctorsPage from '@/views/doctors-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(SITE_NAVIGATION.vrachi);

export default async function Doctors() {
    const doctors = await getEmployees();
    if (!doctors) notFound();

    const doctorsJsonLd = buildDoctorsJsonLd(doctors);

    return (
        <PageFrame route={SITE_NAVIGATION.vrachi}>
            {doctorsJsonLd && <JsonLd value={doctorsJsonLd} />}
            <DoctorsPage doctors={doctors} />
        </PageFrame>
    );
}
