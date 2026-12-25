import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import PediatricDentalConsultationPage from "@/views/pediatric-dental-consultation-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices["konsultaciya-detskogo-stomatologa"],
);

export default async function PediatricDentalConsultation() {
	const [promotions, doctors] = await Promise.all([
		getAllPromotions(
			RELATION_SLUGS.landyshevaya.konsultaciyaDetskogoStomatologa,
		),
		getEmployees(RELATION_SLUGS.landyshevaya.konsultaciyaDetskogoStomatologa),
	]);

	return (
		<PageFrame
			route={
				SITE_NAVIGATION.landyshevayaServices[
					"konsultaciya-detskogo-stomatologa"
				]
			}
		>
			<PediatricDentalConsultationPage
				initialPromotions={promotions}
				initialDoctors={doctors}
			/>
		</PageFrame>
	);
}
